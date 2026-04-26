import type { Agent } from '../types';

interface Props {
  agent: Agent;
  selected?: boolean;
  unread?: boolean;
  onClick?: () => void;
  index?: number;
}

export default function AgentCard({ agent, selected, unread, onClick, index }: Props) {
  return (
    <button
      onClick={onClick}
      className={`group relative w-full overflow-hidden rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ease-smooth ${
        selected
          ? 'border-fuchsia-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]'
          : 'border-fuchsia-100 bg-white/75 hover:border-fuchsia-200 hover:bg-white'
      }`}
    >
      <span
        className="absolute left-0 top-0 h-full w-1 opacity-80"
        style={{ backgroundColor: agent.color }}
      />
      <div className="flex items-center gap-3">
        <div
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-slate-200/80"
          style={{ backgroundColor: agent.bg, color: agent.color }}
        >
          {agent.initials}
          {unread ? <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-rose-500" /> : null}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-slate-800">
            {index !== undefined ? `${index + 1}. ` : ''}
            {agent.name}
          </div>
          <div className="truncate text-xs text-slate-500">{agent.role}</div>
        </div>
        <span className="text-[10px] uppercase tracking-wide text-slate-500 opacity-0 transition group-hover:opacity-100">
          {agent.team}
        </span>
      </div>
    </button>
  );
}
