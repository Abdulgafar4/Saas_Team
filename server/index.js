require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { agents } = require('./agents');

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

if (!process.env.GOOGLE_GEMINI_API_KEY) {
  console.warn('GOOGLE_GEMINI_API_KEY is missing. Set it in .env before calling the API.');
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '');

function toGeminiHistory(messages) {
  return messages.map((message) => ({
    role: message.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: message.content }]
  }));
}

app.post('/api/chat', async (req, res) => {
  const { agentKey, messages, context } = req.body;

  if (!agentKey || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Missing agentKey or messages' });
  }

  const agent = agents[agentKey];
  if (!agent) return res.status(404).json({ error: 'Agent not found' });

  const systemPrompt = context
    ? `${agent.system}\n\n## Project Context\n${context}`
    : agent.system;

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-pro-latest',
      systemInstruction: systemPrompt
    });

    const trimmedMessages = messages.slice(-20);
    const history = toGeminiHistory(trimmedMessages.slice(0, -1));
    const lastMessage = trimmedMessages[trimmedMessages.length - 1]?.content || '';

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(lastMessage);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error('Gemini error:', err);
    const status = typeof err?.status === 'number' ? err.status : 500;
    res
      .status(status >= 400 && status < 600 ? status : 500)
      .json({ error: 'AI service unavailable. Please try again.' });
  }
});

app.post('/api/broadcast', async (req, res) => {
  const { message, context, agentKeys } = req.body;
  if (!message) return res.status(400).json({ error: 'Missing message' });

  const targets = (agentKeys && agentKeys.length ? agentKeys : Object.keys(agents)).filter(
    (key) => agents[key]
  );

  const calls = targets.map(async (key) => {
    const agent = agents[key];
    const systemPrompt = context
      ? `${agent.system}\n\n## Project Context\n${context}`
      : agent.system;

    try {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction: systemPrompt
      });

      const result = await model.generateContent(message);
      return { key, reply: result.response.text() };
    } catch (err) {
      return { key, error: err.message };
    }
  });

  const responses = await Promise.all(calls);

  res.json({ responses });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server at http://localhost:${PORT}`));
