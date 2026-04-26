import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { agents, agentOrder } from '../agents';

interface BroadcastResponse {
  key: string;
  reply?: string;
  error?: string;
}

interface Props {
  selectedAgents: string[];
  toggleAgent: (key: string) => void;
  setAgents: (keys: string[]) => void;
  responses: BroadcastResponse[];
  loading: boolean;
  onBroadcast: (message: string) => void;
  onExport: () => void;
}

export default function BroadcastPanel({
  selectedAgents,
  toggleAgent,
  setAgents,
  responses,
  loading,
  onBroadcast,
  onExport
}: Props) {
  const [input, setInput] = useState('');

  const canSend = input.trim().length > 0 && !loading;
  const selectedSet = useMemo(() => new Set(selectedAgents), [selectedAgents]);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-md)', background: '#fff', padding: 16 }}>
        <textarea
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Broadcast task to selected agents..."
          style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: 12 }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setAgents(agentOrder)} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '6px 12px', background: 'transparent' }}>
              Select all
            </button>
            <button onClick={() => setAgents([])} style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '6px 12px', background: 'transparent' }}>
              Clear
            </button>
          </div>
          <button
            disabled={!canSend}
            onClick={() => {
              onBroadcast(input.trim());
              setInput('');
            }}
            style={{
              border: 'none',
              borderRadius: 'var(--r-pill)',
              padding: '8px 16px',
              background: canSend ? 'var(--lime)' : '#d8d0c0',
              color: 'var(--forest-deep)',
              cursor: canSend ? 'pointer' : 'not-allowed',
              fontWeight: 600
            }}
          >
            Broadcast
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {agentOrder.map((key) => {
            const a = agents[key];
            const checked = selectedSet.has(key);
            return (
              <button
                key={key}
                onClick={() => toggleAgent(key)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  borderRadius: 'var(--r-pill)',
                  border: checked ? 'none' : '1px solid var(--border)',
                  background: checked ? 'var(--lime)' : 'transparent',
                  color: checked ? 'var(--forest-deep)' : 'var(--text-primary)',
                  padding: '7px 12px',
                  cursor: 'pointer'
                }}
              >
                <span style={{ width: 20, height: 20, borderRadius: '50%', background: a.bg, color: a.color, display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700 }}>
                  {a.initials}
                </span>
                {a.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="broadcast-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {(loading && responses.length === 0 ? selectedAgents : responses.map((r) => r.key)).map((entry, i) => {
          const key = typeof entry === 'string' ? entry : entry;
          const response = responses.find((r) => r.key === key);
          const agent = agents[key];
          return (
            <article key={`${key}-${i}`} style={{ borderRadius: 'var(--r-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <header style={{ background: 'var(--forest)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: agent.bg, color: agent.color, display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700 }}>
                  {agent.initials}
                </span>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--text-cream)', fontWeight: 600 }}>{agent.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.6)' }}>{agent.role}</div>
                </div>
              </header>
              <div style={{ background: '#fff', padding: 16, fontSize: 14, lineHeight: 1.7, color: 'var(--text-primary)', minHeight: 80, position: 'relative' }}>
                {loading && !response ? (
                  <div style={{ height: 14, width: '90%', background: 'linear-gradient(90deg, #f8f8f8, #e9ffd0, #f8f8f8)' }} />
                ) : (
                  <>
                    <button
                      onClick={() => navigator.clipboard.writeText(response?.reply || response?.error || '')}
                      style={{ position: 'absolute', right: 10, top: 10, border: '1px solid var(--border)', borderRadius: '50%', width: 28, height: 28, background: '#fff', cursor: 'pointer' }}
                    >
                      <Copy size={14} />
                    </button>
                    {response?.error ? `Error: ${response.error}` : response?.reply || 'No response yet.'}
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          onClick={onExport}
          style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '8px 20px', fontSize: 13, cursor: 'pointer', background: '#fff' }}
        >
          Export all as report
        </button>
      </div>
    </div>
  );
}
