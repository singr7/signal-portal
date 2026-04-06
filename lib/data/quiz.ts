import type { QuizQuestion } from '@/lib/types';

export const ADULT_QUIZ: QuizQuestion[] = [
  {
    id: 'adult-001',
    question: 'What did the DoD label Anthropic in its legal battle over Claude?',
    options: [
      'A national security asset',
      'An unacceptable supply chain risk',
      'A foreign-owned entity',
      'A dual-use technology provider',
    ],
    answerIndex: 1,
    explanation:
      "DoD labeled Anthropic an 'unacceptable supply chain risk' and gave commanders 180 days to remove Claude from military systems.",
  },
  {
    id: 'adult-002',
    question: "By how much had Claude's daily active users grown since January 2026?",
    options: ['40%+', '80%+', '140%+', '200%+'],
    answerIndex: 2,
    explanation:
      "CNN Business reported Claude's DAU up 140%+ since January, coinciding with the Pentagon controversy and Claude reaching #1 on both app stores.",
  },
  {
    id: 'adult-003',
    question: "Qwen 3.5's 9B model beat a model how many times its size on GPQA Diamond?",
    options: ['5×', '10×', '~13×', '20×'],
    answerIndex: 2,
    explanation:
      "Qwen 3.5's 9B model scored higher than GPT-OSS-120B — roughly 13× its parameter count — on GPQA Diamond science reasoning.",
  },
  {
    id: 'adult-004',
    question: "What was Cursor's valuation at its Series B?",
    options: ['$4.2B', '$6.1B', '$9.9B', '$12.5B'],
    answerIndex: 2,
    explanation:
      'Cursor raised at a $9.9B valuation with 500K paid users and Background Agents shipped.',
  },
  {
    id: 'adult-005',
    question: 'Which paper proposes a universal standard for benchmarking AI agents?',
    options: ['EGAgent', 'VISTA', 'NV-Bench', 'CUBE'],
    answerIndex: 3,
    explanation:
      'CUBE proposes wrapping any benchmark once to run across all agent frameworks — enabling true apples-to-apples comparisons.',
  },
];

export const KIDS_QUIZ: QuizQuestion[] = [
  {
    id: 'kids-001',
    question: 'Why did so many people download Claude after the Pentagon banned it?',
    options: [
      'Because it became free',
      'To support Anthropic and show they disagreed with the ban',
      'Because it got a huge new update',
      'Because it went on sale',
    ],
    answerIndex: 1,
    explanation:
      "Millions downloaded Claude to show their support for Anthropic — pushing it to #1 on both app stores. People used their phones to vote!",
  },
  {
    id: 'kids-002',
    question: 'What can the new free AI tool LTX 2.3 create?',
    options: [
      '3D printed toys',
      '4K videos with sound from text descriptions',
      'AI-generated music albums',
      'Animated comic books',
    ],
    answerIndex: 1,
    explanation:
      'LTX 2.3 takes a text description and generates a proper 4K video complete with audio — all in one go, and free to use!',
  },
  {
    id: 'kids-003',
    question: 'Why is a small AI like Qwen 3.5 beating much bigger models impressive?',
    options: [
      "It's not — bigger is always better",
      "It shows that smarter training matters more than size",
      "It means the big companies are cheating",
      "It proves AI is getting too powerful",
    ],
    answerIndex: 1,
    explanation:
      "Qwen 3.5's tiny 9B model outperforms models with 120 billion parameters by using smarter, more efficient training techniques.",
  },
  {
    id: 'kids-004',
    question: 'What new skill can let you design apps WITHOUT knowing how to code?',
    options: [
      'Vibe designing',
      'Prompt engineering',
      'Data labelling',
      'Web scraping',
    ],
    answerIndex: 0,
    explanation:
      "'Vibe designing' means describing a feeling or style to AI and letting it build the design for you. Great news for creative people!",
  },
  {
    id: 'kids-005',
    question: 'Why are scientists worried about AI being used in hospitals?',
    options: [
      'It costs too much money',
      'AI sometimes makes wrong diagnoses, creating safety risks',
      'It replaces too many doctors',
      'It uses too much electricity',
    ],
    answerIndex: 1,
    explanation:
      'ECRI named AI diagnostic tools the #1 patient safety risk in 2026. AI can be wrong — and in medicine, wrong answers can be dangerous.',
  },
];

export default { ADULT_QUIZ, KIDS_QUIZ };
