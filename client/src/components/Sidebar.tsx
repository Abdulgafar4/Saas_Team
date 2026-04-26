import { agents, teamOrder } from '../agents';
import { useStore } from '../store';

export default function Sidebar() {
  const { selectedAgent, setSelectedAgent, setMode, mode, histories } = useStore();

  return (
    <aside
      className="app-sidebar"
      style={{
        width: 220,
        background: 'var(--forest-deep)',
        borderRight: '1px solid var(--border-dark)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        overflow: 'hidden'
      }}
    >
      <div style={{ padding: '20px 18px 16px', borderBottom: '1px solid var(--border-dark)' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 20,
            color: 'var(--lime)',
            letterSpacing: '-0.5px'
          }}
        >
          AI Team
        </span>
        <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.4)', marginTop: 2 }}>10 agents · Gemini</div>
      </div>

      <div style={{ padding: '12px 12px 8px', display: 'flex', gap: 6 }}>
        {(['direct', 'broadcast', 'summary'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              flex: 1,
              padding: '6px 0',
              borderRadius: 'var(--r-pill)',
              border: 'none',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 500,
              background: mode === m ? 'var(--lime)' : 'rgba(255,255,255,0.06)',
              color: mode === m ? 'var(--forest-deep)' : 'rgba(245,240,232,0.5)',
              transition: 'var(--ease-fast)'
            }}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 8px 12px' }}>
        {teamOrder.map(({ key: teamKey, label }) => (
          <div key={teamKey}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.3)',
                padding: '12px 8px 4px'
              }}
            >
              {label}
            </div>
            {Object.entries(agents)
              .filter(([, a]) => a.team === teamKey)
              .map(([key, a]) => {
                const isActive = selectedAgent === key;
                const msgCount = (histories[key] || []).length;
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedAgent(key)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      borderRadius: 'var(--r-sm)',
                      border: 'none',
                      background: isActive ? 'rgba(200,240,96,0.12)' : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'var(--ease-fast)',
                      marginBottom: 1,
                      outline: 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.background = 'var(--agent-hover)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: isActive ? 'var(--lime)' : a.bg,
                        color: isActive ? 'var(--forest-deep)' : a.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 10,
                        fontWeight: 700,
                        flexShrink: 0,
                        transition: 'var(--ease-fast)'
                      }}
                    >
                      {a.initials}
                    </div>

                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? 'var(--lime)' : 'var(--text-cream)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {a.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'rgba(245,240,232,0.35)' }}>{a.role}</div>
                    </div>

                    {msgCount > 0 ? (
                      <div style={{ fontSize: 10, color: 'rgba(245,240,232,0.3)', flexShrink: 0 }}>
                        {Math.floor(msgCount / 2)}
                      </div>
                    ) : null}
                  </button>
                );
              })}
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--border-dark)',
          fontSize: 11,
          color: 'rgba(245,240,232,0.25)'
        }}
      >
        Powered by Gemini 1.5 Flash
      </div>
    </aside>
  );
}
