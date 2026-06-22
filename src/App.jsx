import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ModelSelector } from './components/ModelSelector';
import { Message } from './components/Message';
import { Composer } from './components/Composer';
import { EmptyState } from './components/EmptyState';
import { useChat } from './hooks/useChat';
import { MODELS } from './lib/constants';

export default function App() {
  const { convos, activeId, activeConvo, streaming, selectConvo, newConvo, sendMessage } = useChat();
  const [model, setModel] = useState(MODELS[0]);
  const threadRef = useRef(null);

  const scrollBottom = () => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight;
  };

  useEffect(() => { setTimeout(scrollBottom, 60); }, [activeId]);
  useEffect(() => { scrollBottom(); }, [convos]);

  const handleSend = useCallback((text) => {
    sendMessage(text, model.id);
  }, [sendMessage, model.id]);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        convos={convos}
        activeId={activeId}
        onSelect={selectConvo}
        onNew={newConvo}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Header */}
        <div style={{
          height: 'var(--header-height)',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 12,
          flexShrink: 0,
          background: 'var(--color-bg)',
        }}>
          <ModelSelector model={model} onSelect={setModel} />
        </div>

        {/* Message thread */}
        <div
          ref={threadRef}
          style={{ flex: 1, overflowY: 'auto', padding: '28px 24px 0' }}
        >
          {!activeConvo || activeConvo.messages.length === 0
            ? <EmptyState onPrompt={handleSend} />
            : (
              <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto', paddingBottom: 20 }}>
                {activeConvo.messages.map((msg, idx) => {
                  const isLast = idx === activeConvo.messages.length - 1;
                  return (
                    <Message
                      key={msg.id}
                      msg={msg}
                      streaming={streaming && isLast && msg.role === 'assistant'}
                    />
                  );
                })}
              </div>
            )
          }
        </div>

        <Composer onSend={handleSend} disabled={streaming} />
      </div>
    </div>
  );
}
