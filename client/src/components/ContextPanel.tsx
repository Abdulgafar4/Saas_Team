import { X } from 'lucide-react';
import { useStore } from '../store';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ContextPanel({ open, onClose }: Props) {
  const { projectContext, setProjectContext } = useStore();

  return (
    <aside
      className="context-panel"
      style={{
        position: 'fixed',
        right: 0,
        top: 0,
        bottom: 0,
        width: 320,
        background: 'var(--forest)',
        color: 'var(--text-cream)',
        borderLeft: '1px solid var(--border-dark)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 250ms ease',
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        padding: 18
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 style={{ margin: 0, fontSize: 18 }}>Project Context</h3>
        <button
          onClick={onClose}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-cream)', cursor: 'pointer' }}
          aria-label="Close context panel"
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {[
          { key: 'name', label: 'Startup name', type: 'input' },
          { key: 'description', label: 'One-line description', type: 'input' },
          { key: 'techStack', label: 'Tech stack', type: 'input' },
          { key: 'targetMarket', label: 'Target market', type: 'input' }
        ].map((field) => (
          <label key={field.key} style={{ display: 'grid', gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--lime)' }}>{field.label}</span>
            <input
              value={projectContext[field.key as keyof typeof projectContext] as string}
              onChange={(e) => setProjectContext({ [field.key]: e.target.value })}
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid var(--border-dark)',
                borderRadius: 'var(--r-sm)',
                color: 'var(--text-cream)',
                padding: '10px 12px',
                fontSize: 14,
                width: '100%'
              }}
            />
          </label>
        ))}

        <label style={{ display: 'grid', gap: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--lime)' }}>Stage</span>
          <select
            value={projectContext.stage}
            onChange={(e) => setProjectContext({ stage: e.target.value })}
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid var(--border-dark)',
              borderRadius: 'var(--r-sm)',
              color: 'var(--text-cream)',
              padding: '10px 12px',
              fontSize: 14,
              width: '100%'
            }}
          >
            <option value="idea">Idea</option>
            <option value="pre-seed">Pre-seed</option>
            <option value="seed">Seed</option>
            <option value="series-a">Series A</option>
          </select>
        </label>

        <label style={{ display: 'grid', gap: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--lime)' }}>Free notes</span>
          <textarea
            rows={4}
            value={projectContext.notes}
            onChange={(e) => setProjectContext({ notes: e.target.value })}
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid var(--border-dark)',
              borderRadius: 'var(--r-sm)',
              color: 'var(--text-cream)',
              padding: '10px 12px',
              fontSize: 14,
              width: '100%',
              resize: 'vertical'
            }}
          />
        </label>
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: 'auto',
          width: '100%',
          background: 'var(--lime)',
          color: 'var(--forest-deep)',
          fontWeight: 700,
          borderRadius: 'var(--r-pill)',
          padding: 12,
          border: 'none',
          cursor: 'pointer',
          fontSize: 14
        }}
      >
        Save context
      </button>

      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.6, textAlign: 'center' }}>
        This context is injected into every agent's system prompt.
      </div>
    </aside>
  );
}
