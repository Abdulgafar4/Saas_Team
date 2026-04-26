import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Send } from 'lucide-react';
import type { ResponseFormat, ResponseLength, ResponseOptions, ResponseTone } from '../types';

interface Props {
  onSend: (message: string, opts: ResponseOptions) => void;
  disabled?: boolean;
}

const pillStyle = (active: boolean): CSSProperties => ({
  border: active ? 'none' : '1px solid var(--border)',
  borderRadius: 'var(--r-pill)',
  padding: '6px 12px',
  fontSize: 12,
  cursor: 'pointer',
  background: active ? 'var(--lime)' : '#fff',
  color: active ? 'var(--forest-deep)' : 'var(--text-muted)',
  fontWeight: 500
});

export default function InputBar({ onSend, disabled }: Props) {
  const [text, setText] = useState('');
  const [length, setLength] = useState<ResponseLength>('detailed');
  const [format, setFormat] = useState<ResponseFormat>('prose');
  const [tone, setTone] = useState<ResponseTone>('pro');

  const canSend = useMemo(() => text.trim().length > 0 && !disabled, [text, disabled]);

  const send = () => {
    if (!canSend) return;
    const opts: ResponseOptions = { length, format, tone };
    const suffix = `\n\n[Respond in ${format} format, ${length} length, ${tone} tone]`;
    onSend(`${text.trim()}${suffix}`, opts);
    setText('');
  };

  return (
    <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        {(['short', 'detailed', 'full'] as const).map((value) => (
          <button key={value} onClick={() => setLength(value)} style={pillStyle(length === value)}>
            {value}
          </button>
        ))}
        <span style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 3px' }} />
        {(['prose', 'bullets', 'steps'] as const).map((value) => (
          <button key={value} onClick={() => setFormat(value)} style={pillStyle(format === value)}>
            {value}
          </button>
        ))}
        <span style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 3px' }} />
        {(['casual', 'pro', 'technical'] as const).map((value) => (
          <button key={value} onClick={() => setTone(value)} style={pillStyle(tone === value)}>
            {value}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative' }}>
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              send();
            }
            if (e.key === 'Escape') {
              setText('');
            }
          }}
          placeholder="Ask your AI teammate..."
          style={{
            width: '100%',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)',
            padding: '12px 56px 12px 16px',
            fontSize: 14,
            resize: 'none',
            background: '#ffffff'
          }}
        />
        <button
          onClick={send}
          disabled={!canSend}
          style={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: 'none',
            cursor: canSend ? 'pointer' : 'not-allowed',
            background: canSend ? 'var(--forest)' : '#b8b4aa',
            color: canSend ? 'var(--lime)' : '#f5f0e8',
            display: 'grid',
            placeItems: 'center'
          }}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
