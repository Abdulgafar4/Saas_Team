import { Copy, Star } from 'lucide-react';
import type { Message } from '../types';

interface Props {
  message: Message;
  onStar?: (id: string) => void;
  starred?: boolean;
}

export default function MessageBubble({ message, onStar, starred }: Props) {
  const isUser = message.role === 'user';

  const copy = async () => {
    await navigator.clipboard.writeText(message.content);
  };

  return (
    <div className={`group flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`relative max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
          isUser ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-800'
        }`}
      >
        <div className="whitespace-pre-wrap leading-6">{message.content}</div>

        <div className="mt-2 flex items-center justify-between gap-3 text-[11px] opacity-70">
          <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
          {!isUser ? (
            <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
              <button onClick={copy} className="rounded p-1 hover:bg-slate-100" title="Copy message">
                <Copy size={14} />
              </button>
              <button
                onClick={() => onStar?.(message.id)}
                className={`rounded p-1 ${starred ? 'text-amber-500' : 'hover:bg-slate-100'}`}
                title="Save insight"
              >
                <Star size={14} fill={starred ? 'currentColor' : 'none'} />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
