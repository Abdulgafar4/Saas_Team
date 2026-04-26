import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ContextPanel from './components/ContextPanel';
import BroadcastPanel from './components/BroadcastPanel';
import EmptyState from './components/EmptyState';
import { agents, agentOrder } from './agents';
import { useStore } from './store';
import { broadcastToAll, chatWithAgent } from './api';
import type { Message, ResponseOptions } from './types';

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function toContextText() {
  const ctx = useStore.getState().projectContext;
  return [
    `Startup Name: ${ctx.name || 'N/A'}`,
    `Description: ${ctx.description || 'N/A'}`,
    `Stage: ${ctx.stage || 'N/A'}`,
    `Tech Stack: ${ctx.techStack || 'N/A'}`,
    `Target Market: ${ctx.targetMarket || 'N/A'}`,
    `Notes: ${ctx.notes || 'N/A'}`
  ].join('\n');
}

function exportMarkdown(fileName: string, body: string) {
  const blob = new Blob([body], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const {
    selectedAgent,
    setSelectedAgent,
    mode,
    setMode,
    histories,
    addMessage,
    clearHistory,
    isLoading,
    setLoading,
    selectedBroadcastAgents,
    toggleBroadcastAgent,
    setBroadcastAgents
  } = useStore();

  const [contextOpen, setContextOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [broadcastResponses, setBroadcastResponses] = useState<
    { key: string; reply?: string; error?: string }[]
  >([]);

  const currentMessages = selectedAgent ? histories[selectedAgent] || [] : [];

  const teamSummary = useMemo(
    () =>
      agentOrder.map((key) => ({
        key,
        ...agents[key],
        count: (histories[key] || []).length,
        preview:
          (histories[key] || [])[(histories[key] || []).length - 1]?.content || 'No messages yet'
      })),
    [histories]
  );

  const sendToAgent = async (agentKey: string, message: string) => {
    setError(null);

    const userMsg: Message = {
      id: makeId(),
      role: 'user',
      content: message,
      agentKey,
      timestamp: Date.now()
    };
    addMessage(agentKey, userMsg);
    setLoading(true);

    try {
      const history = [...(histories[agentKey] || []), userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));
      const reply = await chatWithAgent(agentKey, history, toContextText());
      addMessage(agentKey, {
        id: makeId(),
        role: 'assistant',
        content: reply,
        agentKey,
        timestamp: Date.now()
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDirectSend = async (message: string, _opts: ResponseOptions) => {
    if (!selectedAgent) return;
    await sendToAgent(selectedAgent, message);
  };

  const handleBroadcast = async (message: string) => {
    setError(null);
    setLoading(true);
    try {
      const responses = await broadcastToAll(
        message,
        toContextText(),
        selectedBroadcastAgents.length ? selectedBroadcastAgents : undefined
      );
      setBroadcastResponses(responses);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Broadcast failed');
    } finally {
      setLoading(false);
    }
  };

  const exportBroadcast = () => {
    const lines = ['# Broadcast Report', `Generated: ${new Date().toISOString()}`, ''];
    broadcastResponses.forEach((r) => {
      lines.push(`## ${agents[r.key]?.name || r.key}`);
      lines.push(r.error ? `Error: ${r.error}` : r.reply || 'No response');
      lines.push('');
    });
    exportMarkdown('broadcast-report.md', lines.join('\n'));
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setMode('summary');
      }
      if (e.key === 'Escape') {
        if (contextOpen) setContextOpen(false);
        else setSelectedAgent(null);
      }
      if (!e.metaKey && !e.ctrlKey && !e.altKey && /^[0-9]$/.test(e.key)) {
        const idx = e.key === '0' ? 9 : parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < agentOrder.length && document.activeElement?.tagName !== 'TEXTAREA') {
          setSelectedAgent(agentOrder[idx]);
          setMode('direct');
        }
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [contextOpen, setMode, setSelectedAgent]);

  return (
    <div
      className="app-layout"
      style={{
        display: 'flex',
        height: '100vh',
        background: 'var(--cream)',
        fontFamily: 'var(--font-body)',
        overflow: 'hidden'
      }}
    >
      <Sidebar />

      <main style={{ flex: 1, padding: 20, overflow: 'hidden' }}>
        {error ? (
          <div
            style={{
              border: '1px solid #f4afa5',
              background: '#fff0ee',
              color: '#8f2d20',
              padding: 10,
              borderRadius: 'var(--r-sm)',
              marginBottom: 12
            }}
          >
            {error}
          </div>
        ) : null}

        {mode === 'summary' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {teamSummary.map((agent) => (
              <article key={agent.key} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: 14, background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: agent.bg, color: agent.color, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 11 }}>
                    {agent.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{agent.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{agent.role}</div>
                  </div>
                </div>
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>Messages: {agent.count}</div>
                <div style={{ marginTop: 8, fontSize: 13 }}>{agent.preview.slice(0, 110)}</div>
                <button
                  style={{ marginTop: 10, border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '6px 12px', background: '#fff', cursor: 'pointer' }}
                  onClick={() => {
                    setSelectedAgent(agent.key);
                    setMode('direct');
                  }}
                >
                  Open chat
                </button>
              </article>
            ))}
          </div>
        ) : mode === 'broadcast' ? (
          <BroadcastPanel
            selectedAgents={selectedBroadcastAgents}
            toggleAgent={toggleBroadcastAgent}
            setAgents={setBroadcastAgents}
            responses={broadcastResponses}
            loading={isLoading}
            onBroadcast={handleBroadcast}
            onExport={exportBroadcast}
          />
        ) : selectedAgent ? (
          <ChatWindow
            agentKey={selectedAgent}
            messages={currentMessages}
            loading={isLoading}
            onSend={handleDirectSend}
            onClear={() => clearHistory(selectedAgent)}
            onOpenContext={() => setContextOpen(true)}
            onQuickPrompt={(text) => handleDirectSend(text, { format: 'prose', length: 'detailed', tone: 'pro' })}
          />
        ) : (
          <EmptyState
            onPickAgent={(key) => {
              setSelectedAgent(key);
              setMode('direct');
            }}
            onPrompt={(text) => {
              const key = selectedAgent || 'ceo';
              setSelectedAgent(key);
              setMode('direct');
              void sendToAgent(key, `${text}\n\n[Respond in prose format, detailed length, pro tone]`);
            }}
          />
        )}
      </main>

      <ContextPanel open={contextOpen} onClose={() => setContextOpen(false)} />
    </div>
  );
}
