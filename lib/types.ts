// ── Digest / Sections ──────────────────────────────────────────────────────
export interface Story {
  id: string;
  headline: string;
  source: string;
  tag: string;
  category: string;
  summary: string; // 3-sentence summary
}

export interface Section {
  id: string;
  title: string;
  stories: Story[];
}

// ── Countries / AI Maturity Index ──────────────────────────────────────────
export interface CountryDimension {
  startups: 0 | 1;
  llms: 0 | 1;
  patents: 0 | 1;
  labs: 0 | 1;
  regulation: 0 | 1;
}

export interface Country {
  id: string;
  flag: string;
  name: string;
  region: string;
  maturity: number;  // 0–5
  ethics: number;    // 0–5
  dims: CountryDimension;
  note: string;
}

// ── Quotes ─────────────────────────────────────────────────────────────────
export interface Quote {
  id: string;
  text: string;
  name: string;
  role: string;
  initials: string;
}

// ── Quiz ───────────────────────────────────────────────────────────────────
export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  answerIndex: number; // 0–3
  explanation: string;
}

// ── Wall ───────────────────────────────────────────────────────────────────
export interface WallItem {
  id: string;
  section: string;
  colorClass: string;
  title: string;
  likes: number;
  heatOpacity: number; // 0–1
}

// ── Chat ───────────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// ── Kids ───────────────────────────────────────────────────────────────────
export interface KidsCard {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  ageRange: string;
  activityType: 'story' | 'quiz' | 'game' | 'explore';
}

// ── Newsletter ─────────────────────────────────────────────────────────────
export interface NewsletterSubscriber {
  email: string;
  name?: string;
  subscribedAt: string;
  preferences: string[];
}
