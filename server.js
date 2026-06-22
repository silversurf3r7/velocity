import express from 'express';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MODEL_MAP = {
  v35s: 'claude-sonnet-4-6',
  v35h: 'claude-haiku-4-5',
  v3o:  'claude-opus-4-8',
};

app.post('/api/chat', async (req, res) => {
  const { messages, modelId } = req.body;
  const model = MODEL_MAP[modelId] ?? 'claude-sonnet-4-6';

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
  });

  try {
    const stream = client.messages.stream({
      model,
      max_tokens: 2048,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    });

    stream.on('text', (text) => {
      res.write(`data: ${JSON.stringify({ text })}\n\n`);
    });

    await stream.finalMessage();
    res.write('data: [DONE]\n\n');
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
  }

  res.end();
});

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, '0.0.0.0', () => console.log(`Velocity server running on port ${PORT}`));
