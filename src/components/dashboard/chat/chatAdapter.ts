import type { UIMessage } from 'ai';
import { DEMO_CLARIFICATION_QUESTIONS } from './chatDemoData';
import type {
  ChatResponseCallbacks,
  MavlyChatAdapter,
  MavlyChatMessage,
  SubmitChatPromptInput,
} from './chatTypes';

function asPart(part: unknown): UIMessage['parts'][number] {
  return part as UIMessage['parts'][number];
}

function shouldOfferClarifyingQuestions(prompt: string): boolean {
  const lower = prompt.toLowerCase();
  return (
    lower.includes('help me plan a website') ||
    lower.includes('ask me questions') ||
    lower.includes('clarifying questions')
  );
}

function buildDemoAssistantResponse(input: SubmitChatPromptInput): {
  markdown: string;
  includeQuestions: boolean;
} {
  const trimmed = input.prompt.trim();
  const lower = trimmed.toLowerCase();
  const attachmentSummary =
    input.attachments.length > 0
      ? `\n\nAttached references captured locally: ${input.attachments
          .map((a) => `\`${a.filename}\``)
          .join(', ')}.`
      : '';

  const modeNote = input.is3DMode
    ? '\n\n> **3D Mode enabled**: Your prompt has been tagged for 3D-oriented layout planning in this frontend prototype. Live 3D rendering is not connected yet.'
    : '';

  if (shouldOfferClarifyingQuestions(trimmed)) {
    return {
      markdown: `I can help structure your website step by step (frontend demo preview). Answer these quick clarifying prompts below so we can narrow down the layout.${attachmentSummary}${modeNote}`,
      includeQuestions: true,
    };
  }

  if (lower.includes('design') || lower.includes('typography') || lower.includes('brand')) {
    return {
      markdown: [
        'Here is a focused visual refinement checklist based on your note *(frontend demo preview — live AI backend not connected yet)*:',
        '',
        '### Visual Hierarchy & Spacing',
        '- **Primary Surface**: Keep outer sections spacious on Porcelain (`#FAFAF8`) with Pure White (`#FFFFFF`) elevated work surfaces.',
        '- **Accent Restraint**: Reserve Forest Green (`#576A5A`) for primary interactive controls and active states.',
        '- **Type Rhythm**: Keep hero headlines concise with `-0.03em` tracking and body copy around `15px–16px` (`1.6` line-height).',
        attachmentSummary,
        modeNote,
      ]
        .filter(Boolean)
        .join('\n'),
      includeQuestions: false,
    };
  }

  if (lower.includes('structure') || lower.includes('page') || lower.includes('section')) {
    return {
      markdown: [
        'Recommended single-page section cadence *(frontend demo preview — live AI backend not connected yet)*:',
        '',
        '1. **Opening Value & Action** — Clear 1-line headline + immediate interactive entry point.',
        '2. **Mechanism Walkthrough** — Show the actual product flow in 3 structured steps.',
        '3. **Proof & Capabilities** — Concrete feature comparisons without noisy badge clutter.',
        '4. **Transparent Pricing & FAQ** — Clean plan matrix followed by direct conversion.',
        attachmentSummary,
        modeNote,
      ]
        .filter(Boolean)
        .join('\n'),
      includeQuestions: false,
    };
  }

  const topicPreview = trimmed
    ? `regarding **"${trimmed.length > 90 ? `${trimmed.slice(0, 87)}...` : trimmed}"**`
    : 'for your uploaded reference files';

  return {
    markdown: [
      `This is a frontend demonstration reply ${topicPreview} *(live Mavly AI generation is not connected yet)*.`,
      '',
      '### Suggested Next Steps',
      '- **Define the primary audience & goal**: Confirm whether this page prioritizes sign-ups, product exploration, or direct inquiries.',
      '- **Lock core sections**: Hero proposition, structured capabilities, social proof, and a clear closing action.',
      '- **Open in Project Workspace** when you are ready to iterate on layout, palette, and pages.',
      attachmentSummary,
      modeNote,
    ]
      .filter(Boolean)
      .join('\n'),
    includeQuestions: false,
  };
}

export const demoMavlyChatAdapter: MavlyChatAdapter = {
  submitPrompt(input: SubmitChatPromptInput, callbacks: ChatResponseCallbacks) {
    let stopped = false;
    let completionTimer: number | null = null;
    let streamTimer: number | null = null;

    const now = Date.now();
    const userMessageId = `user-${now}-${Math.random().toString(36).slice(2, 6)}`;
    const assistantMessageId = `assistant-${now}-${Math.random().toString(36).slice(2, 6)}`;
    const thinkingToolId = `thinking-${now}`;

    const userParts: UIMessage['parts'] = [];
    for (const att of input.attachments) {
      userParts.push(
        asPart({
          type: 'file',
          filename: att.filename,
          mimeType: att.mimeType,
          size: att.size,
          url: att.url,
        })
      );
    }

    const displayPrompt = input.prompt.trim();
    if (displayPrompt) {
      userParts.push(
        asPart({
          type: 'text',
          text: displayPrompt,
        })
      );
    }

    const userMessage: MavlyChatMessage = {
      id: userMessageId,
      role: 'user',
      createdAt: now,
      metadata: {
        is3DMode: input.is3DMode,
      },
      parts: userParts,
    };

    callbacks.onUserMessageCreated(userMessage);
    callbacks.onStatusChange('submitted');

    const thinkingInputText = [
      '• Reviewing your request.',
      '• Checking the requested requirements.',
      '• Organizing the response.',
      '• Preparing relevant suggestions.',
    ].join('\n');

    const initialAssistantMessage: MavlyChatMessage = {
      id: assistantMessageId,
      role: 'assistant',
      createdAt: now + 20,
      metadata: {
        is3DMode: input.is3DMode,
        isDemo: true,
      },
      parts: [
        asPart({
          type: 'tool-Thinking',
          toolCallId: thinkingToolId,
          state: 'input-streaming',
          input: {
            thought: thinkingInputText,
          },
        }),
      ],
    };

    streamTimer = window.setTimeout(() => {
      if (stopped) return;
      callbacks.onStatusChange('streaming');
      callbacks.onAssistantMessageCreated(initialAssistantMessage);

      completionTimer = window.setTimeout(() => {
        if (stopped) return;
        const { markdown, includeQuestions } = buildDemoAssistantResponse(input);

        const finalParts: UIMessage['parts'] = [
          asPart({
            type: 'tool-Thinking',
            toolCallId: thinkingToolId,
            state: 'output-available',
            input: {
              thought: thinkingInputText,
            },
          }),
          asPart({
            type: 'text',
            text: markdown,
          }),
        ];

        if (includeQuestions) {
          finalParts.push(
            asPart({
              type: 'tool-Question',
              toolCallId: `question-${now}`,
              state: 'input-available',
              input: {
                questions: DEMO_CLARIFICATION_QUESTIONS,
                submitLabel: 'Send',
                nextLabel: 'Next',
                skipLabel: 'Skip',
                allowSkip: true,
              },
            })
          );
        }

        callbacks.onAssistantMessageUpdated({
          ...initialAssistantMessage,
          parts: finalParts,
        });
        callbacks.onStatusChange('ready');
        callbacks.onComplete();
      }, 900);
    }, 140);

    return {
      stop: () => {
        if (stopped) return;
        stopped = true;
        if (streamTimer !== null) window.clearTimeout(streamTimer);
        if (completionTimer !== null) window.clearTimeout(completionTimer);

        callbacks.onAssistantMessageUpdated({
          ...initialAssistantMessage,
          parts: [
            asPart({
              type: 'tool-Thinking',
              toolCallId: thinkingToolId,
              state: 'output-available',
              input: {
                thought: '• Response preview stopped before completion.',
              },
            }),
            asPart({
              type: 'text',
              text: '*Demo response stopped. You can edit your prompt or send another message.*',
            }),
          ],
        });
        callbacks.onStatusChange('ready');
        callbacks.onComplete();
      },
    };
  },
};
