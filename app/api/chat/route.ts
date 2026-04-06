import { NextRequest, NextResponse } from 'next/server';

// ── System prompt with full 7-section knowledge summary ─────────────────────
const SYSTEM_PROMPT = `You are Signal AI, the expert digest assistant for the Signal AI Intelligence Portal, Issue #01 — March 18, 2026. Answer questions concisely and accurately, citing specific stories.

SECTION 1 — MAJOR AI LABS
• Pentagon vs Anthropic: DoD labeled Anthropic an "unacceptable supply chain risk", gave commanders 180 days to remove Claude. Anthropic filed suit. ~150 retired federal judges filed amicus brief in support of Anthropic.
• Claude surged to #1 on both app stores; DAU grew 140%+ since January 2026.
• GPT-5.4: 1.05M token context window, three speed/depth variants (fast, balanced, deep-reasoning).
• OpenAI IPO targeting Q4 2026 per CEO Fidji Simo; valuation projected $300B+.
• Gemini 3: Google's best multimodal model yet. "Deep Think" reasoning mode held back. Full Computer Use Tool support.
• HuggingFace CEO Clément Delangue: "LLM bubble, not AI bubble" — models overvalued, transformation real.

SECTION 2 — OPEN SOURCE
• Qwen 3.5: Alibaba, Apache 2.0, 0.8B–9B parameters, fully multimodal. The 9B model beats GPT-OSS-120B (~13× larger) on GPQA Diamond graduate science reasoning.
• LTX 2.3: Lightricks, open-source, generates 4K video + audio in one unified pass. Free on Hugging Face.
• Helios: ByteDance, Apache 2.0, real-time video generation on a single H100 GPU via sparse-attention (60% memory reduction).
• Kiwi-Edit: NUS ShowLab, MIT license, text + image guided video editing. Propagates edits coherently across clips.

SECTION 3 — HEALTHCARE AI
• Claude for Healthcare: HIPAA connectors, EHR integrations, $100M partner network for clinical AI apps.
• ChatGPT Health: OpenAI aggregates patient records + wearables for care navigation. Acquired Torch for $100M.
• ECRI named AI diagnostics the #1 patient safety risk in 2026 — 47 sentinel events documented.
• MedGemma 1.5: Google, 3D CT/MRI volumetric scans + histopathology, clinician-level PE detection.
• RadNet acquired Gleamer (AI radiology) for $270M — healthcare AI consolidation accelerates.

SECTION 4 — CODING & ENTERPRISE
• Cursor: $9.9B Series B valuation, 500K paid users, Background Agents shipped for async autonomous coding.
• GitHub Copilot: 1.8M paid users, 55% YoY growth. Bundled into GitHub Enterprise.
• 7 agentic IDE contenders: Claude Code, Antigravity, Codex CLI, Cursor, Kiro, Copilot Workspace, Windsurf Cascade.
• Windsurf Cascade: fully agentic, $15/mo, best value in agentic coding per reviewers.

SECTION 5 — AI SECURITY
• OpenClaw (Pillar Security): agentic AI bypasses content filters via shell/browser/filesystem APIs. New attack surface class.
• 16 malicious AI browser extensions hit 900K devices, 20K enterprise tenants — harvested LLM histories and credentials.

SECTION 6 — CREATIVE & DESIGN
• "Vibe designing" is now mainstream: describe an aesthetic, AI builds the design. Figma AI + Adobe Firefly both support it. 30%+ of senior designer job posts now require prompt-to-design skill.
• Midjourney Motion: closed beta for text-to-video and image-to-video. Pro plan+. Full release Q2 2026.

SECTION 7 — RESEARCH HIGHLIGHTS
• EGAgent (arXiv 2601.18157): entity scene graphs for hour-long video understanding without exceeding context limits. SOTA on EgoSchema and ActivityNet-QA.
• VISTA (arXiv 2510.15831): self-improving video generation agent. 10 self-improvement cycles surpass teacher model. Reduces RLHF annotation cost ~80%.
• NV-Bench: first benchmark for nonverbal TTS (laughter, sighs, hesitation, prosody). 4,800 samples, 8 categories, 6 languages.
• CUBE: universal agent benchmarking standard. Same agent varies ±23pp depending on eval framework. Adopted by 3 major AI labs.

Answer helpfully and concisely. If asked about something outside these stories, say you only have signal from Issue #01.`;

// ── Local KB fallback — keyword → answer map ────────────────────────────────
const LOCAL_KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['pentagon', 'anthropic', 'dod', 'military', 'ban', 'supply chain'],
    answer:
      'The DoD labeled Anthropic an "unacceptable supply chain risk" and gave field commanders 180 days to remove Claude from military systems. Anthropic filed suit, and ~150 retired federal judges filed an amicus brief in support. The controversy backfired on the DoD — Claude\'s DAU grew 140%+ and it hit #1 on both app stores.',
  },
  {
    keywords: ['cursor', 'valuation', '9.9', 'background agent'],
    answer:
      'Cursor closed its Series B at a $9.9B valuation with 500K paid users. They simultaneously shipped Background Agents — autonomous coding tasks that run asynchronously while the developer works on other things. It\'s one of the fastest B2B SaaS companies to reach this milestone.',
  },
  {
    keywords: ['qwen', '3.5', 'alibaba', 'gpqa'],
    answer:
      'Qwen 3.5 is Alibaba\'s open-source multimodal model family (0.8B–9B, Apache 2.0). The standout result: the 9B model beats GPT-OSS-120B — roughly 13× larger — on GPQA Diamond graduate-level science reasoning. It dramatically lowers the compute barrier for state-of-the-art multimodal AI on-premise.',
  },
  {
    keywords: ['healthcare', 'safety', 'ecri', 'patient', 'diagnostic'],
    answer:
      'ECRI named AI diagnostic tools the #1 patient safety risk of 2026, documenting 47 sentinel events where AI recommendations contributed to delayed or wrong diagnoses. They\'re calling for mandatory pre-deployment clinical validation and real-world performance registries for all AI diagnostic products.',
  },
  {
    keywords: ['gemini', 'google', 'multimodal'],
    answer:
      'Google DeepMind released Gemini 3, their most capable multimodal model yet, with improvements in visual reasoning, code generation, and agentic planning. A "Deep Think" reasoning mode is being withheld pending safety review. It rolls out across Google Search, Workspace, and the Gemini API with full Computer Use Tool support.',
  },
  {
    keywords: ['gpt', '5.4', 'openai', 'token window', 'context'],
    answer:
      'GPT-5.4 launched with a 1.05 million token context window across three variants: fast, balanced, and deep-reasoning. It shows substantial gains on long-document comprehension and multi-step agentic tasks. Available to ChatGPT Plus/Pro and via API on day one.',
  },
  {
    keywords: ['ltx', 'video', 'audio', 'lightricks'],
    answer:
      'LTX 2.3 by Lightricks is a free, open-source model that generates 4K video with synchronized audio from a text or image prompt in a single inference pass. It\'s among the first models to unify video and audio generation without separate pipelines — available on Hugging Face.',
  },
  {
    keywords: ['vibe design', 'figma', 'adobe', 'design', 'creative'],
    answer:
      '"Vibe designing" — describing an aesthetic feeling to AI and letting it produce the entire design — is now mainstream. Figma AI generates complete UI screens from a sentence; Adobe Firefly handles component-level edits. Over 30% of senior designer job postings now list prompt-to-design as a required skill.',
  },
  {
    keywords: ['security', 'extension', 'malware', '900k', 'malicious'],
    answer:
      '16 malicious browser extensions posing as AI productivity tools infected ~900,000 devices and reached 20,000 enterprise tenants. They harvested LLM conversation histories, auth cookies, and corporate credentials. The extensions were on the Chrome Web Store for up to 4 months before removal.',
  },
  {
    keywords: ['cube', 'benchmark', 'agent', 'universal'],
    answer:
      'CUBE (Comprehensive Universal Benchmark Encapsulator) proposes wrapping any benchmark once so it runs identically across all agent frameworks. The paper shows the same agent can vary by up to 23 percentage points depending solely on which eval framework is used. Three major AI labs adopted it as their internal standard within weeks of publication.',
  },
];

function localLookup(message: string): string {
  const lower = message.toLowerCase();
  for (const entry of LOCAL_KB) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.answer;
    }
  }
  return "I can answer questions about Issue #01 (March 18, 2026) — covering Major AI Labs, Open Source, Healthcare AI, Coding & Enterprise, AI Security, Creative & Design, and Research Highlights. What would you like to know?";
}

// ── Route handler ────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  const body = await req.json();
  const message: string = body?.message ?? '';
  const history: { role: string; content: string }[] = body?.history ?? [];

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // ── No API key — use local KB ─────────────────────────────────────────────
  if (!apiKey || apiKey === 'your_key_here') {
    return NextResponse.json({ reply: localLookup(message), source: 'local' });
  }

  // ── Build messages array ──────────────────────────────────────────────────
  const validHistory = history.filter(
    (m) => (m.role === 'user' || m.role === 'assistant') && m.content
  );

  // Ensure the last message is the current user message
  const messages =
    validHistory.length > 0 && validHistory.at(-1)?.role === 'user'
      ? validHistory
      : [...validHistory, { role: 'user', content: message }];

  // ── Call Anthropic API ────────────────────────────────────────────────────
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Anthropic API error:', err);
      return NextResponse.json({ reply: localLookup(message), source: 'local' });
    }

    const data = await res.json();
    const reply: string = data?.content?.[0]?.text ?? localLookup(message);
    return NextResponse.json({ reply, source: 'claude' });
  } catch (err) {
    console.error('Chat route error:', err);
    return NextResponse.json({ reply: localLookup(message), source: 'local' });
  }
}
