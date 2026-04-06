import type { Section } from '@/lib/types';

export const SECTIONS: Section[] = [
  {
    id: 'major-ai-labs',
    title: 'Major AI Labs',
    stories: [
      {
        id: 'labs-001',
        headline: 'Pentagon vs. Anthropic — Legal Battle Escalates',
        source: 'The Hill',
        tag: 'Anthropic',
        category: 'Major AI Labs',
        summary:
          'The US Department of Defense labeled Anthropic an "unacceptable supply chain risk" and ordered field commanders to remove Claude from military systems within 180 days. Anthropic filed suit contesting the designation, arguing it sets a dangerous precedent for how government agencies can restrict commercial AI providers. The case is being closely watched as a landmark test of whether national-security classifications can be applied to AI software supply chains.',
      },
      {
        id: 'labs-002',
        headline: '~150 Former Judges Side with Anthropic',
        source: 'CNN Business',
        tag: 'Legal',
        category: 'Major AI Labs',
        summary:
          'Approximately 150 retired federal judges filed an amicus brief in support of Anthropic, arguing that the Pentagon\'s action lacked due process and set a chilling precedent for the entire AI industry. The brief asserts that restricting access to commercial AI tools without formal adjudication undermines the rule of law. Legal observers note this unusually large judicial coalition signals deep concern about executive overreach into technology procurement decisions.',
      },
      {
        id: 'labs-003',
        headline: 'Claude Surges to #1 on Both App Stores — DAU up 140%',
        source: 'CNN Business',
        tag: 'Growth',
        category: 'Major AI Labs',
        summary:
          'Following the Pentagon controversy, millions of users downloaded the Claude app in a show of public support, pushing it to the top spot on both the Apple App Store and Google Play simultaneously. Daily active users have grown 140 %+ since January 2026, making it one of the fastest-rising AI consumer products in history. Anthropic credited the surge to both the controversy and substantive product improvements shipped in the same period.',
      },
      {
        id: 'labs-004',
        headline: 'GPT-5.4 Released — 1.05M Token Window, Three Variants',
        source: 'Releasebot',
        tag: 'OpenAI',
        category: 'Major AI Labs',
        summary:
          'OpenAI shipped GPT-5.4 with a context window of 1.05 million tokens across three performance tiers: fast, balanced, and deep-reasoning. The model shows substantial gains on long-document comprehension and multi-step agentic tasks compared to its predecessor. All three variants are available via the API and to ChatGPT Plus and Pro subscribers on day one.',
      },
      {
        id: 'labs-005',
        headline: 'OpenAI IPO as Early as Q4 2026 — CEO Fidji Simo',
        source: 'CNBC',
        tag: 'OpenAI',
        category: 'Major AI Labs',
        summary:
          'CEO Fidji Simo said publicly that OpenAI is targeting a public market debut as early as Q4 2026, pending regulatory and governance milestones. The company is reportedly working to resolve its ongoing for-profit conversion from a capped-profit structure before filing. Analysts estimate a potential valuation north of $300 billion based on current revenue trajectory and model licensing deals.',
      },
      {
        id: 'labs-006',
        headline: 'Gemini 3 Released — Best Multimodal Model Yet',
        source: 'Google Blog',
        tag: 'Google',
        category: 'Major AI Labs',
        summary:
          'Google DeepMind released Gemini 3, claiming it is the most capable multimodal model the company has ever produced, with significant improvements in visual reasoning, code generation, and agentic planning. A "Deep Think" reasoning mode is being withheld from general availability pending additional safety evaluation. Gemini 3 is rolling out across Google Search, Workspace, and the Gemini API with full Computer Use Tool support.',
      },
      {
        id: 'labs-007',
        headline: 'HuggingFace: "LLM Bubble, Not AI Bubble" — CEO',
        source: 'TechBuzz AI',
        tag: 'HF',
        category: 'Major AI Labs',
        summary:
          'Hugging Face CEO Clément Delangue argued in a widely-shared interview that current large language models represent a valuation bubble while the broader AI transformation of industry remains entirely real and durable. He contends that the companies and models dominating today will be disrupted, but the applications they enable will outlast any single model generation. The take sparked debate across the AI community about whether foundation-model incumbents are over-valued.',
      },
    ],
  },
  {
    id: 'open-source',
    title: 'Open Source',
    stories: [
      {
        id: 'oss-001',
        headline: 'Qwen 3.5 Small — 0.8B to 9B, Fully Multimodal, Apache 2.0',
        source: 'Build Fast With AI',
        tag: 'Alibaba',
        category: 'Open Source',
        summary:
          "Alibaba released Qwen 3.5 in sizes from 0.8 billion to 9 billion parameters, all fully multimodal and licensed under Apache 2.0 for unrestricted commercial use. Remarkably, Qwen 3.5's 9B model outscores GPT-OSS-120B on GPQA Diamond — a graduate-level science reasoning benchmark — despite being roughly 13× smaller by parameter count. The release dramatically lowers the compute barrier for organisations wanting state-of-the-art multimodal capabilities on-premise.",
      },
      {
        id: 'oss-002',
        headline: 'LTX 2.3 — 4K Video + Audio Generation in One Pass',
        source: 'Sci-Tech Today',
        tag: 'Video',
        category: 'Open Source',
        summary:
          'Lightricks released LTX 2.3, an open-source model that generates 4K video with synchronized audio from a single text or image prompt in one unified inference pass. The model is among the first to unify video and audio generation without requiring separate pipelines or post-processing. It is freely available on Hugging Face, making Hollywood-quality video generation accessible to individual developers for the first time.',
      },
      {
        id: 'oss-003',
        headline: 'Helios — Real-Time Video on a Single H100 GPU',
        source: 'Build Fast With AI',
        tag: 'ByteDance',
        category: 'Open Source',
        summary:
          'ByteDance released Helios under Apache 2.0, a video diffusion model optimised to generate high-quality video in real time on a single H100 GPU. The efficiency gains come from a novel sparse-attention architecture that reduces memory bandwidth requirements by approximately 60 % versus comparable models. Helios is targeted at interactive applications — think live video filters, game asset generation, and on-device creative tools.',
      },
      {
        id: 'oss-004',
        headline: 'Kiwi-Edit — Text + Image Guided Video Editing, MIT License',
        source: 'Build Fast With AI',
        tag: 'NUS ShowLab',
        category: 'Open Source',
        summary:
          "NUS ShowLab released Kiwi-Edit under the permissive MIT License, enabling video edits guided simultaneously by text instructions and reference images. Unlike most video editors that require frame-by-frame control, Kiwi-Edit propagates edits coherently across an entire clip while preserving background and unrelated motion. The MIT license makes it immediately usable in commercial products, and several post-production studios have already announced integration pilots.",
      },
    ],
  },
  {
    id: 'healthcare-ai',
    title: 'Healthcare AI',
    stories: [
      {
        id: 'health-001',
        headline: 'Claude for Healthcare — HIPAA Connectors + $100M Partner Network',
        source: 'Digital Health',
        tag: 'Anthropic',
        category: 'Healthcare AI',
        summary:
          'Anthropic launched a dedicated healthcare offering comprising HIPAA-compliant API connectors, pre-built integrations with leading EHR systems, and a $100 million partner network to co-develop clinical AI applications. Early partners include mid-size hospital groups deploying Claude for prior-authorisation drafting and clinical documentation reduction. The launch positions Anthropic directly against Microsoft and Google in the lucrative healthcare AI infrastructure market.',
      },
      {
        id: 'health-002',
        headline: 'ChatGPT Health + $100M Torch Acquisition',
        source: 'MedCity News',
        tag: 'OpenAI',
        category: 'Healthcare AI',
        summary:
          'OpenAI launched ChatGPT Health, a care-navigation product that aggregates a patient\'s medical records, prescription history, and wearable data to provide personalized health guidance. Concurrently, OpenAI acquired Torch — a clinical coaching platform — for $100 million to add human-in-the-loop care management capabilities. The combined offering competes directly with health insurers\' member portals and is available initially to US employer health plan sponsors.',
      },
      {
        id: 'health-003',
        headline: 'AI Diagnostics = #1 Patient Safety Risk in 2026 — ECRI',
        source: 'Radiology Business',
        tag: 'Safety',
        category: 'Healthcare AI',
        summary:
          'ECRI, a leading patient safety organisation, named AI-based diagnostic tools the single greatest patient safety hazard of 2026, citing a pattern of overconfident model outputs, inadequate physician override workflows, and absence of post-deployment performance monitoring. The report documents 47 sentinel events in which AI recommendations contributed to delayed or incorrect diagnoses. ECRI is calling for mandatory pre-deployment clinical validation and real-world performance registries for all AI diagnostic products.',
      },
      {
        id: 'health-004',
        headline: 'MedGemma 1.5 — 3D Scans + Histopathology',
        source: 'AI News',
        tag: 'Google',
        category: 'Healthcare AI',
        summary:
          'Google released MedGemma 1.5, extending its medical AI platform to interpret 3D CT and MRI volumetric scans alongside histopathology slides in a single multimodal model. The update achieves clinician-level accuracy on pulmonary embolism detection and colorectal cancer grading in internal evaluations. MedGemma 1.5 is available to qualified healthcare organisations via Google Cloud Healthcare API with built-in HIPAA Business Associate Agreement coverage.',
      },
      {
        id: 'health-005',
        headline: 'RadNet Acquires Gleamer for $270M',
        source: 'Radiology Business',
        tag: 'M&A',
        category: 'Healthcare AI',
        summary:
          'US radiology network RadNet agreed to acquire Paris-based AI radiology company Gleamer for $270 million, its largest acquisition to date. Gleamer\'s bone, chest, and chest-CT AI products will be integrated across RadNet\'s 350+ imaging centres. The deal reflects accelerating consolidation in AI-assisted radiology as providers move from point solutions to platform-wide AI deployment.',
      },
    ],
  },
  {
    id: 'coding-enterprise',
    title: 'Coding & Enterprise',
    stories: [
      {
        id: 'code-001',
        headline: 'Cursor: $9.9B Valuation, 500K Paid Users — Background Agents Ship',
        source: 'NxCode',
        tag: 'Valuation',
        category: 'Coding & Enterprise',
        summary:
          'AI code editor Cursor closed its Series B at a $9.9 billion valuation with 500,000 paying subscribers, making it one of the fastest B2B SaaS companies to reach this milestone. The company simultaneously shipped Background Agents, which run autonomous coding tasks asynchronously while the developer works on other things. Cursor\'s rapid ascent is driven by its deep codebase context features and aggressive model-agnostic stance, routing queries across Claude, GPT-4o, and Gemini.',
      },
      {
        id: 'code-002',
        headline: 'GitHub Copilot Crosses 1.8M Paid Users — 55% YoY Growth',
        source: 'TLDL',
        tag: 'GitHub',
        category: 'Coding & Enterprise',
        summary:
          'Microsoft announced that GitHub Copilot has surpassed 1.8 million paid subscribers, representing 55 % year-over-year growth as enterprise adoption accelerated. New features including multi-file workspace edits, Copilot Code Review, and an expanded free tier contributed to the growth. Microsoft is bundling Copilot into GitHub Enterprise at no additional cost for qualifying plans, lowering the purchasing barrier further.',
      },
      {
        id: 'code-003',
        headline: '7 Serious Contenders in the Agentic IDE Race',
        source: 'Lushbinary',
        tag: 'Agentic',
        category: 'Coding & Enterprise',
        summary:
          'A comprehensive analysis identified seven credible entrants in the emerging agentic IDE category: Claude Code, Antigravity, Codex CLI, Cursor, Kiro, GitHub Copilot Workspace, and Windsurf Cascade. Each takes a distinct approach — from terminal-native agents to fully managed cloud sandboxes — reflecting the absence of a dominant paradigm so far. The report argues the winner will be determined by which player solves multi-repo context, reliable test generation, and cost-per-task economics first.',
      },
      {
        id: 'code-004',
        headline: 'Windsurf Cascade Goes Fully Agentic — Best Value at $15/mo',
        source: 'DEV Community',
        tag: 'Windsurf',
        category: 'Coding & Enterprise',
        summary:
          'Codeium\'s Windsurf IDE shipped a fully agentic version of its Cascade feature, enabling the AI to plan, execute, debug, and iterate on multi-file tasks without per-step human confirmation. At $15 per month, reviewers are calling it the best value proposition in the agentic coding space given its breadth of model support and context window. Windsurf is gaining particular traction with solo developers and small teams priced out of higher-tier Cursor and Copilot Enterprise plans.',
      },
    ],
  },
  {
    id: 'ai-security',
    title: 'AI Security',
    stories: [
      {
        id: 'sec-001',
        headline: 'Agentic AI Creates Unprecedented Attack Surfaces — OpenClaw',
        source: 'Pillar Security',
        tag: 'Agentic',
        category: 'AI Security',
        summary:
          'Pillar Security published research introducing OpenClaw, a framework documenting how OS-level agentic AI systems bypass traditional content filters by operating through shell, browser, and file-system APIs that existing security tooling does not monitor. The research demonstrated that an agent given only browser and terminal access can exfiltrate sensitive data, persist across reboots, and evade SIEM detection in a lab environment. The team is calling for a new generation of AI-aware endpoint security products purpose-built for agentic workloads.',
      },
      {
        id: 'sec-002',
        headline: 'Malicious AI Extensions Hit 900K Devices — 20K Enterprise Tenants',
        source: 'GovInfoSecurity',
        tag: 'Malware',
        category: 'AI Security',
        summary:
          'Security researchers disclosed a campaign in which 16 malicious browser extensions posing as AI productivity tools harvested LLM conversation histories, authentication cookies, and corporate credentials from approximately 900,000 devices. The extensions were available on the Chrome Web Store for up to four months before removal, reaching over 20,000 enterprise tenants. The incident underscores the gap between the speed of extension marketplace publication and security review processes.',
      },
    ],
  },
  {
    id: 'creative-design',
    title: 'Creative & Design',
    stories: [
      {
        id: 'creative-001',
        headline: "'Vibe Designing' Is Now Standard Practice — Figma AI + Adobe Firefly",
        source: 'Figma',
        tag: 'Design',
        category: 'Creative & Design',
        summary:
          '"Vibe designing" — the practice of describing an aesthetic feeling to an AI and letting it produce the entire design — has moved from novelty to mainstream workflow, with both Figma AI and Adobe Firefly now supporting natural-language design generation natively. Figma AI can generate complete UI screens from a sentence, while Firefly\'s Generative Fill handles component-level edits inside existing designs. Hiring data shows "prompt-to-design" is now listed as a required skill in over 30 % of senior product-designer job postings.',
      },
      {
        id: 'creative-002',
        headline: 'Midjourney Motion Enters Closed Beta — Video Generation',
        source: 'Phygital+',
        tag: 'Video',
        category: 'Creative & Design',
        summary:
          'Midjourney opened a closed beta for Midjourney Motion, its long-awaited text-to-video and image-to-video generation feature. Early access users report that Motion preserves the distinctive Midjourney aesthetic — hyper-detailed lighting and painterly textures — in motion, which sets it apart from competitors. The closed beta is limited to subscribers on the Pro plan or higher, with a full release expected in Q2 2026.',
      },
    ],
  },
  {
    id: 'research-highlights',
    title: 'Research Highlights',
    stories: [
      {
        id: 'research-001',
        headline: 'EGAgent — Long Video Understanding with Entity Scene Graphs',
        source: 'arXiv 2601.18157',
        tag: 'Video AI',
        category: 'Research Highlights',
        summary:
          'EGAgent introduces entity-centric scene graphs as a persistent memory structure enabling LLM agents to reason over hour-long videos without exceeding context limits. By tracking object states, spatial relationships, and temporal transitions in a structured graph rather than raw tokens, the model achieves state-of-the-art results on EgoSchema and ActivityNet-QA. The paper argues that structured world-state representations are a more efficient path to long-video understanding than simply scaling context windows.',
      },
      {
        id: 'research-002',
        headline: 'VISTA — Self-Improving Video Generation Agent',
        source: 'arXiv 2510.15831',
        tag: 'Agents',
        category: 'Research Highlights',
        summary:
          'VISTA proposes a self-improving agent loop in which a video generation model critiques its own outputs, identifies failure modes, and fine-tunes itself on synthetic preference pairs without human labellers. Over 10 self-improvement cycles, the model surpasses its teacher on FID and human preference scores across three benchmark datasets. The technique reduces the human annotation cost of RLHF for video generation by an estimated 80 %.',
      },
      {
        id: 'research-003',
        headline: 'NV-Bench — Nonverbal TTS Evaluation Benchmark',
        source: 'arXiv Audio',
        tag: 'TTS',
        category: 'Research Highlights',
        summary:
          'NV-Bench is the first standardised benchmark for evaluating nonverbal elements of text-to-speech systems — including laughter, sighs, hesitation sounds, and emotional prosody — filling a significant gap in existing TTS evaluation. The benchmark comprises 4,800 annotated audio samples across eight nonverbal categories and six languages. Evaluating ten leading TTS systems reveals that all current models perform substantially worse on nonverbal expressiveness than on standard word-error-rate metrics, highlighting an overlooked axis of naturalness.',
      },
      {
        id: 'research-004',
        headline: 'CUBE — Universal Agent Benchmarking Standard',
        source: 'arXiv AI',
        tag: 'Benchmarks',
        category: 'Research Highlights',
        summary:
          'CUBE (Comprehensive Universal Benchmark Encapsulator) proposes a protocol for wrapping any existing benchmark once so it can be run identically across all major agent frameworks, eliminating the reproducibility crisis caused by incompatible evaluation harnesses. The paper demonstrates that the same agent can vary by up to 23 percentage points on the same task depending solely on which evaluation framework is used. CUBE has been adopted by three major AI labs as their internal benchmarking standard within weeks of publication.',
      },
    ],
  },
];

export default SECTIONS;
