import { useState, useCallback, useRef } from 'react';
import { SAMPLE_CONVOS } from '../lib/constants';

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

export function useChat() {
  const [convos, setConvos] = useState(() => load('vcb-convos') || SAMPLE_CONVOS);
  const [activeId, setActiveId] = useState(() => load('vcb-active') || 'c1');
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef(null);

  const saveConvos = (updated) => {
    setConvos(updated);
    localStorage.setItem('vcb-convos', JSON.stringify(updated));
  };

  const saveActiveId = (id) => {
    setActiveId(id);
    localStorage.setItem('vcb-active', JSON.stringify(id));
  };

  const activeConvo = convos.find(c => c.id === activeId) || null;

  const selectConvo = useCallback((id) => {
    saveActiveId(id);
  }, []);

  const newConvo = useCallback(() => {
    const id = `c${Date.now()}`;
    const newC = { id, title: 'New conversation', ts: Date.now(), messages: [] };
    setConvos(prev => {
      const updated = [newC, ...prev];
      localStorage.setItem('vcb-convos', JSON.stringify(updated));
      return updated;
    });
    saveActiveId(id);
  }, []);

  const sendMessage = useCallback(async (text, modelId) => {
    if (streaming) return;

    const userMsg = { id: `u${Date.now()}`, role: 'user', content: text };
    const aiId = `a${Date.now()}`;
    const aiMsg = { id: aiId, role: 'assistant', content: '' };

    let currentConvos;
    let currentActiveId = activeId;

    setConvos(prev => {
      const existing = prev.find(c => c.id === currentActiveId);
      let updated;
      if (existing && existing.messages.length > 0) {
        updated = prev.map(c =>
          c.id === currentActiveId
            ? { ...c, messages: [...c.messages, userMsg, aiMsg], ts: Date.now() }
            : c
        );
      } else {
        const title = text.length > 42 ? text.slice(0, 40) + '…' : text;
        if (!existing) {
          updated = [{ id: currentActiveId, title, ts: Date.now(), messages: [userMsg, aiMsg] }, ...prev];
        } else {
          updated = prev.map(c =>
            c.id === currentActiveId
              ? { ...c, title, messages: [userMsg, aiMsg], ts: Date.now() }
              : c
          );
        }
      }
      currentConvos = updated;
      localStorage.setItem('vcb-convos', JSON.stringify(updated));
      return updated;
    });

    setStreaming(true);

    const messagesForApi = [
      ...(currentConvos?.find(c => c.id === currentActiveId)?.messages
        .filter(m => m.id !== aiId)
        .map(m => ({ role: m.role, content: m.content })) || []),
    ];

    try {
      const controller = new AbortController();
      abortRef.current = controller;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messagesForApi, modelId }),
        signal: controller.signal,
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const raw = line.slice(6);
          if (raw === '[DONE]') break;
          try {
            const { text, error } = JSON.parse(raw);
            if (error) throw new Error(error);
            if (text) {
              setConvos(prev => {
                const updated = prev.map(c =>
                  c.id === currentActiveId
                    ? { ...c, messages: c.messages.map(m => m.id === aiId ? { ...m, content: m.content + text } : m) }
                    : c
                );
                localStorage.setItem('vcb-convos', JSON.stringify(updated));
                return updated;
              });
            }
          } catch {
            // skip malformed SSE lines
          }
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setConvos(prev => {
          const updated = prev.map(c =>
            c.id === currentActiveId
              ? { ...c, messages: c.messages.map(m => m.id === aiId ? { ...m, content: 'Sorry, something went wrong. Please try again.' } : m) }
              : c
          );
          localStorage.setItem('vcb-convos', JSON.stringify(updated));
          return updated;
        });
      }
    }

    setStreaming(false);
    abortRef.current = null;
  }, [activeId, streaming]);

  return {
    convos,
    activeId,
    activeConvo,
    streaming,
    selectConvo,
    newConvo,
    sendMessage,
  };
}
