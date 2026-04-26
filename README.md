# SaaS AI Team

Internal-team style AI workspace where users can chat with 10 specialized startup-role agents.

## Stack

- Frontend: React + Vite + TypeScript + Tailwind CSS + Zustand
- Backend: Node.js + Express
- AI: Anthropic Claude API (`claude-sonnet-4-20250514`)

## Quick start

```bash
npm install
cd client && npm install && cd ..

# Update .env with your key
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3001

## Notes

- API key stays server-side via Express proxy.
- Chat history and saved insights persist in localStorage.
- Broadcast supports agent filtering and report export.
# Saas_Team
