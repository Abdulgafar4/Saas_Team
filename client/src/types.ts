export type TeamKey = 'leadership' | 'engineering' | 'gtm';

export interface Agent {
  name: string;
  role: string;
  team: TeamKey;
  color: string;
  bg: string;
  initials: string;
  focus: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  agentKey?: string;
  timestamp: number;
  starred?: boolean;
}

export type ChatMode = 'direct' | 'broadcast' | 'summary';

export interface ProjectContext {
  name: string;
  description: string;
  stage: string;
  techStack: string;
  targetMarket: string;
  notes: string;
}

export type ResponseLength = 'short' | 'detailed' | 'full';
export type ResponseFormat = 'prose' | 'bullets' | 'steps';
export type ResponseTone = 'casual' | 'pro' | 'technical';

export interface ResponseOptions {
  length: ResponseLength;
  format: ResponseFormat;
  tone: ResponseTone;
}
