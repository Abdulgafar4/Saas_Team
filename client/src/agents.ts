import type { Agent, TeamKey } from './types';

export const agents: Record<string, Agent> = {
  ceo: { name: 'Alex', role: 'CEO', team: 'leadership', color: '#534AB7', bg: '#EEEDFE', initials: 'AL', focus: 'Vision, strategy, fundraising, culture' },
  cto: { name: 'Jordan', role: 'CTO', team: 'leadership', color: '#0F6E56', bg: '#E1F5EE', initials: 'JO', focus: 'Architecture, stack, engineering leadership' },
  pm: { name: 'Sam', role: 'Product Manager', team: 'leadership', color: '#185FA5', bg: '#E6F1FB', initials: 'SM', focus: 'Roadmap, PRDs, prioritization' },
  backend: { name: 'Dev', role: 'Backend Engineer', team: 'engineering', color: '#3B6D11', bg: '#EAF3DE', initials: 'BE', focus: 'APIs, databases, system design' },
  frontend: { name: 'Lea', role: 'Frontend Engineer', team: 'engineering', color: '#993556', bg: '#FBEAF0', initials: 'FE', focus: 'React, UI components, performance' },
  devops: { name: 'Kai', role: 'DevOps Engineer', team: 'engineering', color: '#5F5E5A', bg: '#F1EFE8', initials: 'KA', focus: 'CI/CD, cloud infra, monitoring' },
  designer: { name: 'Mia', role: 'Product Designer', team: 'engineering', color: '#854F0B', bg: '#FAEEDA', initials: 'MI', focus: 'UX flows, design systems, user research' },
  growth: { name: 'Chris', role: 'Head of Growth', team: 'gtm', color: '#0F6E56', bg: '#E1F5EE', initials: 'CR', focus: 'SEO, content, paid acquisition' },
  sales: { name: 'Taylor', role: 'Head of Sales', team: 'gtm', color: '#BA7517', bg: '#FAEEDA', initials: 'TY', focus: 'Outbound, demos, pricing, closing' },
  cs: { name: 'Riley', role: 'Customer Success', team: 'gtm', color: '#993C1D', bg: '#FAECE7', initials: 'RI', focus: 'Onboarding, retention, churn reduction' }
};

export const agentOrder = ['ceo', 'cto', 'pm', 'backend', 'frontend', 'devops', 'designer', 'growth', 'sales', 'cs'];

export const teamOrder: { key: TeamKey; label: string }[] = [
  { key: 'leadership', label: 'Leadership' },
  { key: 'engineering', label: 'Engineering' },
  { key: 'gtm', label: 'Go To Market' }
];

export const agentSuggestions: Record<string, string[]> = {
  ceo: ['Write a 30-second investor pitch', 'Define our Q1 OKRs', 'What is our go-to-market?', 'How do we position vs competitors?'],
  cto: ['Review our system architecture', 'Monolith vs microservices?', 'How do we handle auth?', 'What is our ideal tech stack?'],
  pm: ['Write a PRD for user onboarding', 'Prioritize these 5 features', 'Define our MVP scope', 'Write user stories for billing'],
  backend: ['Design our database schema', 'Review this API structure', 'How do we handle multi-tenancy?', 'Set up rate limiting'],
  frontend: ['Build a pricing page component', 'How should we structure state?', 'Review this component architecture', 'Fix this accessibility issue'],
  devops: ['Set up GitHub Actions CI/CD', 'Design our AWS architecture', 'Dockerize our app', 'Set up monitoring and alerts'],
  designer: ['Critique this onboarding flow', 'Design our empty states', 'Review our color contrast', 'How should we handle error states?'],
  growth: ['Write a cold email sequence', 'Plan our SEO strategy', 'Define our ICP', 'Design a referral program'],
  sales: ['Write a demo script', 'Handle the pricing objection', 'Write a follow-up sequence', 'Build a battlecard vs competitor'],
  cs: ['Design onboarding email flow', 'Build a churn playbook', 'Write NPS survey copy', 'Define our health score model']
};
