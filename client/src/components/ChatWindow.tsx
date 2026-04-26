import { Copy } from 'lucide-react';
import { useEffect, useRef } from 'react';
import InputBar from './InputBar';
import { agents, agentSuggestions } from '../agents';
import type { Message, ResponseOptions } from '../types';

interface Props {
  agentKey: string;
  messages: Message[];
  loading: boolean;
  onSend: (message: string, opts: ResponseOptions) => void;
  onClear: () => void;
  onOpenContext: () => void;
  onQuickPrompt: (text: string) => void;
}

function renderRichText(text: string) {
  const parts = text.split('```');
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <pre
          key={index}
          style={{
            background: 'var(--forest-deep)',
            color: 'var(--lime)',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            padding: '12px 16px',
            borderRadius: 'var(--r-sm)',
            overflowX: 'auto',
            margin: '8px 0'
          }}
        >
          <code>{part}</code>
        </pre>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function ChatWindow({
  agentKey,
  messages,
  loading,
  onSend,
  onClear,
  onOpenContext,
  onQuickPrompt
}: Props) {
  const agent = agents[agentKey];
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div
      style={{
        background: 'var(--cream)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        borderRadius: 'var(--r-md)',
        border: '1px solid var(--border)'
      }}
    >
      <header
        style={{
          background: 'var(--forest)',
          color: 'var(--text-cream)',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: agent.bg,
            color: agent.color,
            display: 'grid',
            placeItems: 'center',
            fontWeight: 700,
            fontSize: 12
          }}
        >
          {agent.initials}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{agent.name}</div>
          <div style={{ fontSize: 12, opacity: 0.6 }}>{agent.role}</div>
        </div>
        <button
          onClick={onOpenContext}
          style={{ borderRadius: 'var(--r-pill)', border: '1px solid var(--border-dark)', background: 'transparent', color: 'var(--text-cream)', padding: '6px 12px', cursor: 'pointer' }}
        >
          Set context
        </button>
        <button onClick={onClear} style={{ border: 'none', background: 'transparent', color: 'var(--text-cream)', cursor: 'pointer' }}>
          Clear
        </button>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {messages.length === 0 ? (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', margin: 0, fontSize: 36 }}>
              Start the conversation.
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>Pick a prompt to brief {agent.name} faster.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {(agentSuggestions[agentKey] || []).map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => onQuickPrompt(prompt)}
                  style={{ border: '1px solid var(--border)', borderRadius: 'var(--r-pill)', padding: '10px 14px', background: '#fff', cursor: 'pointer' }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <div key={message.id} style={{ alignSelf: isUser ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                {!isUser ? (
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>{agent.name}</div>
                ) : null}
                <div
                  style={{
                    background: isUser ? 'var(--forest)' : '#fff',
                    color: isUser ? 'var(--text-cream)' : 'var(--text-primary)',
                    border: isUser ? 'none' : '1px solid var(--border)',
                    padding: '12px 16px',
                    borderRadius: isUser ? '18px 18px 4px 18px' : '4px 18px 18px 18px',
                    fontSize: 14,
                    lineHeight: 1.6,
                    position: 'relative'
                  }}
                >
                  {!isUser ? (
                    <button
                      onClick={() => navigator.clipboard.writeText(message.content)}
                      style={{
                        position: 'absolute',
                        top: -12,
                        right: -12,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        border: '1px solid var(--border)',
                        background: '#fff',
                        cursor: 'pointer'
                      }}
                    >
                      <Copy size={14} />
                    </button>
                  ) : null}
                  {renderRichText(message.content)}
                </div>
              </div>
            );
          })
        )}

        {loading ? (
          <div style={{ alignSelf: 'flex-start', background: '#fff', border: '1px solid var(--border)', padding: '12px 16px', borderRadius: '4px 18px 18px 18px', display: 'inline-flex', gap: 6 }}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--lime)',
                  animation: 'dotBounce 1.2s infinite',
                  animationDelay: `${idx * 0.15}s`
                }}
              />
            ))}
          </div>
        ) : null}
        <div ref={bottomRef} />
      </div>

      <InputBar onSend={onSend} disabled={loading} />
    </div>
  );
}
