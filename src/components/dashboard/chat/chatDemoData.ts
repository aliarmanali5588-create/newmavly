import type { UIMessage } from 'ai';
import type { QuestionConfig } from '../../agent-elements/question/question-prompt';
import type { MavlyChatConversation, MavlyChatMessage } from './chatTypes';

const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

export const CHAT_WELCOME_SUGGESTIONS = [
  'Help me plan a website',
  'Improve my website design',
  'Suggest a better page structure',
  'Help me refine my brand identity',
] as const;

export const DEMO_CLARIFICATION_QUESTIONS: QuestionConfig[] = [
  {
    kind: 'single',
    title: 'What kind of website are you planning?',
    allowCustom: true,
    customPlaceholder: 'Describe your website type...',
    options: [
      { id: 'saas', label: 'SaaS Website' },
      { id: 'ecommerce', label: 'E-commerce Store' },
      { id: 'portfolio', label: 'Portfolio' },
      { id: 'business', label: 'Business Website' },
    ],
  },
  {
    kind: 'multi',
    title: 'What should your website include?',
    minSelections: 1,
    options: [
      { id: 'hero', label: 'Hero Section' },
      { id: 'features', label: 'Features' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'testimonials', label: 'Testimonials' },
      { id: 'contact', label: 'Contact Form' },
      { id: 'blog', label: 'Blog' },
    ],
  },
  {
    kind: 'text',
    title:
      'Do you have any preferred visual direction or brand guidelines?',
    placeholder:
      'e.g., Porcelain white background, Forest Green accents, DM Sans typography, calm editorial pacing...',
  },
];

function asPart(part: unknown): UIMessage['parts'][number] {
  return part as UIMessage['parts'][number];
}

export function createInitialDemoConversations(
  nowMs = Date.now()
): MavlyChatConversation[] {
  const saasMessages: MavlyChatMessage[] = [
    {
      id: 'demo-saas-u1',
      role: 'user',
      createdAt: nowMs - 2 * HOUR_MS,
      parts: [
        asPart({
          type: 'text',
          text: 'Outline a clear landing page architecture for a B2B SaaS website with strong pricing clarity.',
        }),
      ],
    },
    {
      id: 'demo-saas-a1',
      role: 'assistant',
      createdAt: nowMs - 2 * HOUR_MS + 1500,
      metadata: { isDemo: true },
      parts: [
        asPart({
          type: 'text',
          text: [
            'Here is a focused landing structure tailored for a B2B SaaS product (sample demo response):',
            '',
            '### 1. Above-the-Fold Value & Product Preview',
            '- **Headline**: State the concrete workflow outcome in 6–9 words.',
            '- **Primary CTA**: One clear action (`Start Free Trial` or `Book Demo`) paired with a calm product frame.',
            '',
            '### 2. Core Workflow Sections',
            '| Section | Purpose | Recommended Height |',
            '| --- | --- | --- |',
            '| Problem & Mechanism | Contrast manual work with the automated flow | Compact split grid |',
            '| Interactive Proof | Show live UI states instead of decorative icons | Single framed canvas |',
            '| Pricing Tiers | 3 transparent columns with monthly/annual toggle | Clean hairline cards |',
            '',
            '### 3. Suggested Pricing Tier Markup',
            '```tsx',
            'export const SAAS_TIERS = [',
            '  { name: "Starter", price: "$24/mo", limit: "Up to 3 active sites" },',
            '  { name: "Growth", price: "$68/mo", limit: "Unlimited custom domains" },',
            '];',
            '```',
            '',
            'Would you like to refine the hero copy or structure the pricing FAQ next?',
          ].join('\n'),
        }),
      ],
    },
  ];

  const typographyMessages: MavlyChatMessage[] = [
    {
      id: 'demo-typo-u1',
      role: 'user',
      createdAt: nowMs - DAY_MS - 3 * HOUR_MS,
      parts: [
        asPart({
          type: 'text',
          text: 'How can I improve website typography readability across desktop and mobile viewports?',
        }),
      ],
    },
    {
      id: 'demo-typo-a1',
      role: 'assistant',
      createdAt: nowMs - DAY_MS - 3 * HOUR_MS + 1800,
      metadata: { isDemo: true },
      parts: [
        asPart({
          type: 'tool-Thinking',
          toolCallId: 'demo-thinking-typo-1',
          state: 'output-available',
          input: {
            thought: [
              '• Reviewing your typography readability request.',
              '• Checking line length, scale hierarchy, and contrast guidelines.',
              '• Organizing practical recommendations for desktop and mobile.',
            ].join('\n'),
          },
        }),
        asPart({
          type: 'text',
          text: [
            'To elevate typography clarity without adding extra visual decoration (sample demo response):',
            '',
            '1. **Keep body measure between 60–72 characters** (`max-w-[66ch]`) so the eye tracks smoothly across paragraphs.',
            '2. **Limit active weights to Regular (400) and SemiBold (600)** so hierarchy relies on scale and spacing rather than heavy bold clutter.',
            '3. **Pair tight display tracking with generous body leading**:',
            '   - Headings: `-0.025em` to `-0.03em` tracking, `1.12` line-height.',
            '   - Body prose: `15px–16px` size, `1.6` line-height.',
            '4. **Enforce `tabular-nums`** on prices, timestamps, and metrics so columns align cleanly.',
          ].join('\n'),
        }),
      ],
    },
  ];

  const questionDemoMessages: MavlyChatMessage[] = [
    {
      id: 'demo-question-u1',
      role: 'user',
      createdAt: nowMs - 3 * DAY_MS,
      parts: [
        asPart({
          type: 'text',
          text: 'Help me plan a new website from scratch and ask me the key discovery questions.',
        }),
      ],
    },
    {
      id: 'demo-question-a1',
      role: 'assistant',
      createdAt: nowMs - 3 * DAY_MS + 1200,
      metadata: { isDemo: true },
      parts: [
        asPart({
          type: 'text',
          text: 'Happy to help scope your project. Answer these quick discovery prompts below so I can tailor the layout structure (sample demo interaction):',
        }),
        asPart({
          type: 'tool-Question',
          toolCallId: 'demo-question-flow-1',
          state: 'input-available',
          input: {
            questions: DEMO_CLARIFICATION_QUESTIONS,
            submitLabel: 'Send',
            nextLabel: 'Next',
            skipLabel: 'Skip',
            allowSkip: true,
          },
        }),
      ],
    },
  ];

  const portfolioMessages: MavlyChatMessage[] = [
    {
      id: 'demo-portfolio-u1',
      role: 'user',
      createdAt: nowMs - 5 * DAY_MS,
      parts: [
        asPart({
          type: 'text',
          text: 'Create a portfolio structure for an independent product designer.',
        }),
      ],
    },
    {
      id: 'demo-portfolio-a1',
      role: 'assistant',
      createdAt: nowMs - 5 * DAY_MS + 1400,
      metadata: { isDemo: true },
      parts: [
        asPart({
          type: 'text',
          text: [
            'A calm, editorial portfolio structure works best when each case study highlights outcomes first (sample demo response):',
            '',
            '- **Intro Strip**: One sentence stating your discipline, current focus, and location.',
            '- **Selected Work (3–4 Projects)**: Large clean thumbnails paired with title, year, and role — avoid crowded tag pills.',
            '- **Experience & Inquiry Footer**: Direct email link and concise availability note.',
          ].join('\n'),
        }),
      ],
    },
  ];

  const ecommerceMessages: MavlyChatMessage[] = [
    {
      id: 'demo-ecom-u1',
      role: 'user',
      createdAt: nowMs - 11 * DAY_MS,
      parts: [
        asPart({
          type: 'text',
          text: 'What are the essential sections for a minimalist e-commerce website?',
        }),
      ],
    },
    {
      id: 'demo-ecom-a1',
      role: 'assistant',
      createdAt: nowMs - 11 * DAY_MS + 1600,
      metadata: { isDemo: true },
      parts: [
        asPart({
          type: 'text',
          text: [
            'For a focused storefront experience (sample demo response):',
            '',
            '1. **Featured Collection Hero**: One seasonal editorial photograph and a direct collection link.',
            '2. **Category Filter Bar + Product Grid**: Clean 3:4 product framing with price and concise material detail.',
            '3. **Provenance & Craft Section**: Short story explaining materials, sizing, and shipping.',
            '4. **Slide-Over Bag Summary**: Fast quantity adjustments without forcing extra page hops.',
          ].join('\n'),
        }),
      ],
    },
  ];

  return [
    {
      id: 'demo-conv-saas',
      title: 'Build a SaaS website',
      messages: saasMessages,
      createdAt: nowMs - 2 * HOUR_MS,
      updatedAt: nowMs - 2 * HOUR_MS + 1500,
      isDemo: true,
      demoLabel: 'Sample',
    },
    {
      id: 'demo-conv-typography',
      title: 'Improve website typography',
      messages: typographyMessages,
      createdAt: nowMs - DAY_MS - 3 * HOUR_MS,
      updatedAt: nowMs - DAY_MS - 3 * HOUR_MS + 1800,
      isDemo: true,
      demoLabel: 'Sample',
    },
    {
      id: 'demo-conv-landing-questions',
      title: 'Design a landing page',
      messages: questionDemoMessages,
      createdAt: nowMs - 3 * DAY_MS,
      updatedAt: nowMs - 3 * DAY_MS + 1200,
      isDemo: true,
      demoLabel: 'Sample',
    },
    {
      id: 'demo-conv-portfolio',
      title: 'Create a portfolio',
      messages: portfolioMessages,
      createdAt: nowMs - 5 * DAY_MS,
      updatedAt: nowMs - 5 * DAY_MS + 1400,
      isDemo: true,
      demoLabel: 'Sample',
    },
    {
      id: 'demo-conv-ecommerce',
      title: 'E-commerce website',
      messages: ecommerceMessages,
      createdAt: nowMs - 11 * DAY_MS,
      updatedAt: nowMs - 11 * DAY_MS + 1600,
      isDemo: true,
      demoLabel: 'Sample',
    },
  ];
}
