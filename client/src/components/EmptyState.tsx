import { agents, teamOrder } from '../agents';

interface Props {
  onPickAgent: (key: string) => void;
  onPrompt: (text: string) => void;
}

const quickIdeas = ['Plan our MVP', 'Review our stack', 'Write a sales email', 'Design onboarding'];

export default function EmptyState({ onPickAgent, onPrompt }: Props) {
  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 'var(--s8)' }}>
      <div style={{ maxWidth: 900, textAlign: 'center' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 48,
            lineHeight: 1.05,
            fontStyle: 'italic',
            margin: 0,
            color: 'var(--forest-deep)'
          }}
        >
          Your AI team,
          <br />
          ready to build.
        </h2>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', marginTop: 12 }}>
          Select a team member or broadcast a task to everyone.
        </p>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          {quickIdeas.map((idea) => (
            <button
              key={idea}
              onClick={() => onPrompt(idea)}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--r-pill)',
                padding: '10px 20px',
                fontSize: 14,
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              {idea}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 34, display: 'grid', gap: 14 }}>
          {teamOrder.map((team) => (
            <div key={team.key}>
              <div
                style={{
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: 'var(--text-muted)',
                  marginBottom: 8
                }}
              >
                {team.label}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                {Object.entries(agents)
                  .filter(([, a]) => a.team === team.key)
                  .map(([key, a]) => (
                    <button
                      key={key}
                      onClick={() => onPickAgent(key)}
                      title={`${a.name} · ${a.role}`}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        border: '1px solid var(--border)',
                        background: a.bg,
                        color: a.color,
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {a.initials}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
