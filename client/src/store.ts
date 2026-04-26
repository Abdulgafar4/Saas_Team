import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Message, ChatMode, ProjectContext } from './types';

interface AppState {
  selectedAgent: string | null;
  mode: ChatMode;
  histories: Record<string, Message[]>;
  projectContext: ProjectContext;
  isLoading: boolean;
  selectedBroadcastAgents: string[];
  savedMessageIds: string[];

  setSelectedAgent: (key: string | null) => void;
  setMode: (mode: ChatMode) => void;
  addMessage: (agentKey: string, message: Message) => void;
  clearHistory: (agentKey: string) => void;
  clearAllHistories: () => void;
  setProjectContext: (ctx: Partial<ProjectContext>) => void;
  setLoading: (v: boolean) => void;
  toggleBroadcastAgent: (key: string) => void;
  setBroadcastAgents: (keys: string[]) => void;
  toggleSavedMessage: (id: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      selectedAgent: 'ceo',
      mode: 'direct',
      histories: {},
      selectedBroadcastAgents: [],
      savedMessageIds: [],
      isLoading: false,
      projectContext: {
        name: '',
        description: '',
        stage: 'pre-seed',
        techStack: '',
        targetMarket: '',
        notes: ''
      },

      setSelectedAgent: (key) => set({ selectedAgent: key }),
      setMode: (mode) => set({ mode }),
      addMessage: (agentKey, message) =>
        set((s) => ({
          histories: {
            ...s.histories,
            [agentKey]: [...(s.histories[agentKey] || []), message]
          }
        })),
      clearHistory: (agentKey) =>
        set((s) => ({ histories: { ...s.histories, [agentKey]: [] } })),
      clearAllHistories: () => set({ histories: {} }),
      setProjectContext: (ctx) =>
        set((s) => ({ projectContext: { ...s.projectContext, ...ctx } })),
      setLoading: (v) => set({ isLoading: v }),
      toggleBroadcastAgent: (key) =>
        set((s) => ({
          selectedBroadcastAgents: s.selectedBroadcastAgents.includes(key)
            ? s.selectedBroadcastAgents.filter((k) => k !== key)
            : [...s.selectedBroadcastAgents, key]
        })),
      setBroadcastAgents: (keys) => set({ selectedBroadcastAgents: keys }),
      toggleSavedMessage: (id) =>
        set((s) => ({
          savedMessageIds: s.savedMessageIds.includes(id)
            ? s.savedMessageIds.filter((m) => m !== id)
            : [...s.savedMessageIds, id]
        }))
    }),
    { name: 'saas-ai-team-store' }
  )
);
