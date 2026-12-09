import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ChatStatus, UIMessage } from 'ai';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Box,
  History,
  Mic,
  PanelLeftOpen,
  Plus,
  X,
} from 'lucide-react';
import {
  COMPOSER_ACCEPTED_FILES,
  useComposerVoiceInput,
} from '../../ComposerControls';
import { InputBar } from '../../agent-elements/input-bar';
import { MessageList } from '../../agent-elements/message-list';
import type { QuestionAnswer } from '../../agent-elements/question/question-prompt';
import { QuestionTool } from '../../agent-elements/question/question-tool';
import { ThinkingTool } from '../../agent-elements/tools/thinking-tool';
import { ToolRenderer as DefaultToolRenderer } from '../../agent-elements/tools/tool-renderer';
import type { CustomToolRendererProps } from '../../agent-elements/types';
import { demoMavlyChatAdapter } from './chatAdapter';
import {
  CHAT_WELCOME_SUGGESTIONS,
  createInitialDemoConversations,
} from './chatDemoData';
import { ChatHistoryPanel } from './ChatHistoryPanel';
import {
  deriveTitleFromPrompt,
  loadStoredChatState,
  saveStoredChatState,
} from './chatStorage';
import type {
  DraftChatAttachment,
  MavlyChatConversation,
  MavlyChatMessage,
} from './chatTypes';
import { useTheme } from '../../../context/ThemeContext';

const easeMinimal = [0.16, 1, 0.3, 1] as const;
const MAX_CHAT_ATTACHMENTS = 4;
const MAX_CHAT_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const MAX_PERSISTED_DATA_URL_BYTES = 350 * 1024;

const ALLOWED_EXTENSIONS = new Set([
  'png',
  'jpg',
  'jpeg',
  'webp',
  'avif',
  'gif',
  'svg',
  'pdf',
  'txt',
  'md',
  'json',
  'csv',
  'html',
  'css',
  'tsx',
  'ts',
]);

function isSupportedChatFile(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  return ALLOWED_EXTENSIONS.has(ext);
}

function readSmallImageAsDataUrl(file: File): Promise<string | undefined> {
  if (!file.type.startsWith('image/')) return Promise.resolve(undefined);
  if (file.size > MAX_PERSISTED_DATA_URL_BYTES) {
    return Promise.resolve(URL.createObjectURL(file));
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(typeof reader.result === 'string' ? reader.result : undefined);
    };
    reader.onerror = () => resolve(URL.createObjectURL(file));
    reader.readAsDataURL(file);
  });
}

function formatQuestionAnswerSummary(
  answers: Record<number, QuestionAnswer>
): string {
  return Object.keys(answers)
    .map(Number)
    .sort((a, b) => a - b)
    .map((idx) => {
      const ans = answers[idx];
      if (!ans) return `${idx}. Pending`;
      if (ans.kind === 'skip') return `${idx}. Skipped`;
      if (ans.kind === 'text') return `${idx}. ${ans.text || 'Provided'}`;
      const ids = ans.selectedIds?.length ? ans.selectedIds.join(', ') : '';
      const text = ans.text ? (ids ? `${ids} (${ans.text})` : ans.text) : ids;
      return `${idx}. ${text || 'Selected'}`;
    })
    .join('\n');
}

type QuestionToolInputShape = {
  questions?: Array<
    React.ComponentProps<typeof QuestionTool>['part']['input'] extends infer I
      ? I extends { questions: Array<infer Q> }
        ? Q
        : never
      : never
  >;
  questionIndex?: number;
  totalQuestions?: number;
  submitLabel?: string;
  nextLabel?: string;
  skipLabel?: string;
  allowSkip?: boolean;
};

interface MavlyQuestionToolWrapperProps {
  part: {
    type: string;
    toolCallId?: string;
    state?: string;
    input?: unknown;
    output?: unknown;
    result?: unknown;
  };
  convId: string;
  chatStatus?: string;
  onAnswer: (
    convId: string,
    toolCallId: string,
    questionIndex: number,
    totalQuestions: number,
    answer: QuestionAnswer,
    existingAnswers?: Record<number, QuestionAnswer>
  ) => void;
}

const MavlyQuestionToolWrapper: React.FC<MavlyQuestionToolWrapperProps> = React.memo(
  ({ part, convId, chatStatus, onAnswer }) => {
    const rawInput = (part.input ?? {}) as QuestionToolInputShape;
    const rawOutput = (part.output ?? {}) as {
      answers?: Record<number, QuestionAnswer>;
    };
    const questions = rawInput.questions ?? [];
    const total = rawInput.totalQuestions ?? questions.length;
    const toolCallId = part.toolCallId ?? 'question-tool';
    const [qIndex, setQIndex] = useState(rawInput.questionIndex ?? 1);

    useEffect(() => {
      setQIndex(rawInput.questionIndex ?? 1);
    }, [convId, toolCallId, rawInput.questionIndex]);

    const enrichedPart = useMemo(
      () => ({
        ...part,
        input: {
          ...rawInput,
          questions,
          questionIndex: qIndex,
          totalQuestions: total,
          onPreviousQuestion: () =>
            setQIndex((prev) => Math.max(1, prev - 1)),
          onNextQuestion: () =>
            setQIndex((prev) => Math.min(total, prev + 1)),
          onSubmitAnswer: (answer: QuestionAnswer) => {
            onAnswer(
              convId,
              toolCallId,
              qIndex,
              total,
              answer,
              rawOutput.answers
            );
          },
        },
      }),
      [
        part,
        rawInput,
        questions,
        qIndex,
        total,
        onAnswer,
        convId,
        toolCallId,
        rawOutput.answers,
      ]
    );

    return (
      <QuestionTool
        part={enrichedPart as React.ComponentProps<typeof QuestionTool>['part']}
        chatStatus={chatStatus}
      />
    );
  }
);
MavlyQuestionToolWrapper.displayName = 'MavlyQuestionToolWrapper';

export const DashboardChatPage: React.FC = () => {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const initialState = useMemo(() => loadStoredChatState(), []);
  const [conversations, setConversations] = useState<MavlyChatConversation[]>(
    initialState.conversations
  );
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(initialState.selectedConversationId);
  const [isNewChatDraft, setIsNewChatDraft] = useState(
    initialState.selectedConversationId === null
  );

  const [composerText, setComposerText] = useState('');
  const [is3DMode, setIs3DMode] = useState(false);
  const [chatStatus, setChatStatus] = useState<ChatStatus>('ready');
  const [draftAttachments, setDraftAttachments] = useState<
    DraftChatAttachment[]
  >([]);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const [isDesktopHistoryOpen, setIsDesktopHistoryOpen] = useState(true);
  const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeRunRef = useRef<{ stop: () => void } | null>(null);

  // Persist conversations and selection to localStorage
  useEffect(() => {
    saveStoredChatState({
      conversations,
      selectedConversationId: isNewChatDraft ? null : selectedConversationId,
    });
  }, [conversations, selectedConversationId, isNewChatDraft]);

  // Cleanup active simulated run on unmount
  useEffect(() => {
    return () => {
      activeRunRef.current?.stop();
    };
  }, []);

  const handleAppendTranscript = useCallback((chunk: string) => {
    setComposerText((prev) => {
      const separator = prev.length > 0 && !/\s$/.test(prev) ? ' ' : '';
      return `${prev}${separator}${chunk}`;
    });
  }, []);

  const {
    isListening,
    voiceMessage,
    setVoiceMessage,
    toggleListening,
    stopListening,
  } = useComposerVoiceInput(handleAppendTranscript);

  const activeConversation = useMemo(
    () =>
      isNewChatDraft
        ? null
        : (conversations.find((c) => c.id === selectedConversationId) ?? null),
    [conversations, isNewChatDraft, selectedConversationId]
  );

  const activeMessages: MavlyChatMessage[] = activeConversation?.messages ?? [];

  const handleFilesSelected = useCallback(
    async (fileList: FileList | File[] | null) => {
      if (!fileList || fileList.length === 0) return;
      const incoming = Array.from(fileList);
      const remaining = MAX_CHAT_ATTACHMENTS - draftAttachments.length;

      if (remaining <= 0) {
        setAttachmentError(
          `Maximum of ${MAX_CHAT_ATTACHMENTS} attachments per message.`
        );
        return;
      }

      const nextAdded: DraftChatAttachment[] = [];
      let firstError: string | null = null;

      for (const file of incoming.slice(0, remaining)) {
        if (!isSupportedChatFile(file)) {
          firstError ??= `"${file.name}" is not a supported file type.`;
          continue;
        }
        if (file.size > MAX_CHAT_ATTACHMENT_BYTES) {
          firstError ??= `"${file.name}" exceeds the 5 MB limit.`;
          continue;
        }

        const isImage = file.type.startsWith('image/');
        const url = isImage ? await readSmallImageAsDataUrl(file) : undefined;
        nextAdded.push({
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          filename: file.name,
          size: file.size,
          mimeType: file.type || 'application/octet-stream',
          isImage,
          url,
        });
      }

      if (incoming.length > remaining && !firstError) {
        firstError = `Only ${remaining} more file(s) can be added (max ${MAX_CHAT_ATTACHMENTS}).`;
      }

      if (nextAdded.length > 0) {
        setDraftAttachments((prev) => [...prev, ...nextAdded]);
      }
      setAttachmentError(firstError);
    },
    [draftAttachments.length]
  );

  const handleRemoveAttachment = useCallback((id: string) => {
    setDraftAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.url && target.url.startsWith('blob:')) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter((item) => item.id !== id);
    });
    setAttachmentError(null);
  }, []);

  const handlePasteFiles = useCallback(
    (e: React.ClipboardEvent) => {
      const files = e.clipboardData?.files;
      if (files && files.length > 0) {
        e.preventDefault();
        void handleFilesSelected(files);
      }
    },
    [handleFilesSelected]
  );

  const handleNewChat = useCallback(() => {
    if (chatStatus !== 'ready') {
      activeRunRef.current?.stop();
    }
    setIsNewChatDraft(true);
    setSelectedConversationId(null);
    setComposerText('');
    setDraftAttachments([]);
    setAttachmentError(null);
  }, [chatStatus]);

  const handleSelectConversation = useCallback(
    (id: string) => {
      if (chatStatus !== 'ready') {
        activeRunRef.current?.stop();
      }
      setIsNewChatDraft(false);
      setSelectedConversationId(id);
    },
    [chatStatus]
  );

  const handleDeleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (selectedConversationId === id) {
          if (remaining.length > 0) {
            setSelectedConversationId(remaining[0].id);
            setIsNewChatDraft(false);
          } else {
            setSelectedConversationId(null);
            setIsNewChatDraft(true);
          }
        }
        return remaining;
      });
    },
    [selectedConversationId]
  );

  const handleRestoreDemoConversations = useCallback(() => {
    const demos = createInitialDemoConversations();
    setConversations(demos);
    setSelectedConversationId(demos[0]?.id ?? null);
    setIsNewChatDraft(false);
  }, []);

  const handleSendPrompt = useCallback(
    (rawPrompt: string) => {
      const trimmed = rawPrompt.trim();
      const attachmentsSnapshot = [...draftAttachments];
      if (!trimmed && attachmentsSnapshot.length === 0) return;
      if (chatStatus === 'submitted' || chatStatus === 'streaming') return;

      if (isListening) {
        stopListening();
      }

      const now = Date.now();
      let targetConversationId = activeConversation?.id ?? null;

      if (!targetConversationId) {
        targetConversationId = `conv-${now}-${Math.random().toString(36).slice(2, 6)}`;
        const derivedTitle = deriveTitleFromPrompt(
          trimmed,
          attachmentsSnapshot[0]?.filename
        );
        const newConv: MavlyChatConversation = {
          id: targetConversationId,
          title: derivedTitle,
          messages: [],
          createdAt: now,
          updatedAt: now,
          isDemo: false,
        };
        setConversations((prev) => [newConv, ...prev]);
        setSelectedConversationId(targetConversationId);
        setIsNewChatDraft(false);
      }

      const convId = targetConversationId;
      setComposerText('');
      setDraftAttachments([]);
      setAttachmentError(null);

      const controller = demoMavlyChatAdapter.submitPrompt(
        {
          conversationId: convId,
          prompt: trimmed,
          attachments: attachmentsSnapshot,
          is3DMode,
          existingMessages: activeConversation?.messages ?? [],
        },
        {
          onStatusChange: (nextStatus) => {
            setChatStatus(nextStatus);
          },
          onUserMessageCreated: (userMsg) => {
            setConversations((prev) =>
              prev.map((conv) => {
                if (conv.id !== convId) return conv;
                const isFirstUserMessage = conv.messages.length === 0;
                return {
                  ...conv,
                  title: isFirstUserMessage
                    ? deriveTitleFromPrompt(
                        trimmed,
                        attachmentsSnapshot[0]?.filename
                      )
                    : conv.title,
                  messages: [...conv.messages, userMsg],
                  updatedAt: Date.now(),
                };
              })
            );
          },
          onAssistantMessageCreated: (assistantMsg) => {
            setConversations((prev) =>
              prev.map((conv) =>
                conv.id === convId
                  ? {
                      ...conv,
                      messages: [...conv.messages, assistantMsg],
                      updatedAt: Date.now(),
                    }
                  : conv
              )
            );
          },
          onAssistantMessageUpdated: (updatedAssistantMsg) => {
            setConversations((prev) =>
              prev.map((conv) => {
                if (conv.id !== convId) return conv;
                const exists = conv.messages.some(
                  (m) => m.id === updatedAssistantMsg.id
                );
                return {
                  ...conv,
                  messages: exists
                    ? conv.messages.map((m) =>
                        m.id === updatedAssistantMsg.id
                          ? updatedAssistantMsg
                          : m
                      )
                    : [...conv.messages, updatedAssistantMsg],
                  updatedAt: Date.now(),
                };
              })
            );
          },
          onComplete: () => {
            activeRunRef.current = null;
          },
        }
      );

      activeRunRef.current = controller;
    },
    [
      activeConversation,
      chatStatus,
      draftAttachments,
      is3DMode,
      isListening,
      stopListening,
    ]
  );

  const handleStopGeneration = useCallback(() => {
    activeRunRef.current?.stop();
    activeRunRef.current = null;
    setChatStatus('ready');
  }, []);

  // Track interactive QuestionTool submissions and persist completed answers locally
  const questionAnswersRef = useRef<
    Record<string, Record<number, QuestionAnswer>>
  >({});

  const handleQuestionAnswer = useCallback(
    (
      convId: string,
      toolCallId: string,
      questionIndex: number,
      totalQuestions: number,
      answer: QuestionAnswer,
      existingAnswers?: Record<number, QuestionAnswer>
    ) => {
      const cacheKey = `${convId}:${toolCallId}`;
      const existing =
        questionAnswersRef.current[cacheKey] ?? existingAnswers ?? {};
      const updatedAnswers = {
        ...existing,
        [questionIndex]: answer,
      };
      questionAnswersRef.current[cacheKey] = updatedAnswers;

      const answeredCount = Object.keys(updatedAnswers).length;
      const isComplete = answeredCount >= totalQuestions;

      if (!isComplete) return;

      const followUpMessage: MavlyChatMessage = {
        id: `assistant-q-summary-${Date.now()}`,
        role: 'assistant',
        createdAt: Date.now(),
        metadata: { isDemo: true },
        parts: [
          {
            type: 'text',
            text: [
              'Recorded your preferences locally *(sample demo confirmation)*:',
              '',
              formatQuestionAnswerSummary(updatedAnswers),
              '',
              'You can ask a follow-up question below or continue planning your layout.',
            ].join('\n'),
          } as UIMessage['parts'][number],
        ],
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== convId) return conv;
          const updatedMessages = conv.messages.map((msg) => ({
            ...msg,
            parts: msg.parts.map((part) => {
              const p = part as {
                type?: string;
                toolCallId?: string;
                output?: Record<string, unknown>;
              };
              if (p.type === 'tool-Question' && p.toolCallId === toolCallId) {
                return {
                  ...p,
                  state: 'output-available',
                  output: {
                    ...(p.output ?? {}),
                    answer,
                    answers: updatedAnswers,
                  },
                } as UIMessage['parts'][number];
              }
              return part;
            }),
          }));

          return {
            ...conv,
            messages: [...updatedMessages, followUpMessage],
            updatedAt: Date.now(),
          };
        })
      );
    },
    []
  );

  // Custom ToolRenderer slot binding live QuestionTool persistence + ThinkingTool
  const MavlyToolRenderer = useMemo(() => {
    const convId = activeConversation?.id ?? 'draft';

    const Renderer: React.FC<{
      part: {
        type: string;
        toolCallId?: string;
        state?: string;
        input?: unknown;
        output?: unknown;
        result?: unknown;
      };
      nestedTools?: Array<{
        type: string;
        toolCallId?: string;
        state?: string;
        input?: unknown;
        output?: unknown;
        result?: unknown;
      }>;
      chatStatus?: string;
      toolRenderers?: Record<
        string,
        React.ComponentType<CustomToolRendererProps>
      >;
    }> = ({ part, nestedTools, chatStatus: statusProp, toolRenderers }) => {
      if (part.type === 'tool-Thinking') {
        return <ThinkingTool part={part} />;
      }

      if (part.type === 'tool-Question') {
        return (
          <MavlyQuestionToolWrapper
            part={part}
            convId={convId}
            chatStatus={statusProp}
            onAnswer={handleQuestionAnswer}
          />
        );
      }

      return (
        <DefaultToolRenderer
          part={part}
          nestedTools={nestedTools}
          chatStatus={statusProp}
          toolRenderers={toolRenderers}
        />
      );
    };

    return Renderer;
  }, [activeConversation?.id, handleQuestionAnswer]);

  const attachedImages = useMemo(
    () =>
      draftAttachments
        .filter((a) => a.isImage && a.url)
        .map((a) => ({
          id: a.id,
          filename: a.filename,
          url: a.url as string,
          size: a.size,
        })),
    [draftAttachments]
  );

  const attachedFiles = useMemo(
    () =>
      draftAttachments
        .filter((a) => !a.isImage || !a.url)
        .map((a) => ({
          id: a.id,
          filename: a.filename,
          size: a.size,
        })),
    [draftAttachments]
  );

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.24, ease: easeMinimal }}
      className="flex h-full min-h-0 w-full overflow-hidden bg-[var(--color-background)]"
    >
      {/* A. Conversation History Panel */}
      <ChatHistoryPanel
        conversations={conversations}
        selectedConversationId={selectedConversationId}
        isNewChatDraft={isNewChatDraft}
        isDesktopOpen={isDesktopHistoryOpen}
        isMobileDrawerOpen={isMobileHistoryOpen}
        onCloseDesktop={() => setIsDesktopHistoryOpen(false)}
        onCloseMobileDrawer={() => setIsMobileHistoryOpen(false)}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={handleDeleteConversation}
        onRestoreDemoConversations={handleRestoreDemoConversations}
      />

      {/* B. Active Chat Conversation Panel */}
      <div
        className="flex min-w-0 flex-1 flex-col h-full min-h-0 overflow-hidden bg-[var(--color-background)]"
        onDragOver={(e) => {
          if (e.dataTransfer?.types?.includes('Files')) {
            e.preventDefault();
            setIsDragOver(true);
          }
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (e.dataTransfer?.files?.length) {
            void handleFilesSelected(e.dataTransfer.files);
          }
        }}
      >
        {/* Minimal Chat Header */}
        <header className="flex h-[54px] shrink-0 items-center justify-between gap-2 border-b border-[var(--color-divider)] bg-[var(--color-surface)]/90 px-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            {/* Mobile / Tablet History Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileHistoryOpen(true)}
              aria-label="Open chat history"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] lg:hidden"
            >
              <History className="h-4 w-4" strokeWidth={1.8} />
            </button>

            {/* Desktop Expand History Button when collapsed */}
            {!isDesktopHistoryOpen && (
              <button
                type="button"
                onClick={() => setIsDesktopHistoryOpen(true)}
                aria-label="Expand chat history"
                title="Show chat history"
                className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] lg:flex"
              >
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
              </button>
            )}

            <div className="flex min-w-0 items-center gap-2">
              <img
                src={theme === 'dark' ? '/light.ico' : '/dark.ico'}
                alt="Mavly"
                className="h-4 w-4 shrink-0 object-contain"
              />
              <span className="shrink-0 text-[13.5px] font-semibold text-[var(--color-text-primary)] whitespace-nowrap">
                Mavly Chat
              </span>
              {activeConversation && (
                <>
                  <span aria-hidden="true" className="text-[var(--color-text-muted)]/60">
                    ·
                  </span>
                  <span className="truncate text-[13px] text-[var(--color-text-muted)]">
                    {activeConversation.title}
                  </span>
                  {activeConversation.isDemo && (
                    <>
                      <span
                        aria-hidden="true"
                        className="hidden text-[var(--color-text-muted)]/60 sm:inline"
                      >
                        ·
                      </span>
                      <span className="hidden shrink-0 text-[12px] text-[var(--color-text-muted)] sm:inline">
                        {activeConversation.demoLabel ?? 'Sample'}
                      </span>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[12.5px] font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent-tint-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5 text-[var(--color-accent)]" strokeWidth={2} />
            <span>
              New<span className="hidden min-[380px]:inline"> Chat</span>
            </span>
          </button>
        </header>

        {/* Scrollable Message Thread or Welcome Empty State */}
        {activeMessages.length === 0 ? (
          <motion.div
            key="chat-empty-state"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22, ease: easeMinimal }}
            className="flex flex-1 min-h-0 flex-col items-center justify-center overflow-y-auto overscroll-y-contain px-4 py-6 sm:px-5 sm:py-8"
          >
            <div className="mx-auto w-full max-w-[620px] text-center">
              <h1 className="text-[clamp(1.42rem,2.6vw,2.05rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-text-primary)] text-balance">
                How can Mavly help you today?
              </h1>
              <p className="mx-auto mt-2.5 max-w-[490px] text-[14.5px] leading-[1.6] text-[var(--color-text-secondary)]">
                Ask questions, explore ideas and work through your website
                projects with Mavly.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
                {CHAT_WELCOME_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleSendPrompt(suggestion)}
                    className="group flex min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-left text-[13.5px] font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-accent)]/55 hover:bg-[var(--color-accent-tint-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:px-4 sm:py-3"
                  >
                    <span className="truncate">{suggestion}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] transition-colors duration-150 group-hover:text-[var(--color-accent)]"
                      strokeWidth={1.85}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <MessageList
            key={activeConversation?.id ?? 'active-thread'}
            messages={activeMessages as UIMessage[]}
            status={chatStatus}
            showCopyToolbar={true}
            initialScrollBehavior={activeConversation?.isDemo ? 'top' : 'bottom'}
            slots={{ ToolRenderer: MavlyToolRenderer }}
            className="flex-1 min-h-0 overscroll-y-contain"
          />
        )}

        {/* Fixed-Size Mavly Bottom Composer using Official Agent Elements InputBar */}
        <div className="shrink-0 bg-[var(--color-background)] pt-1 pb-2.5">
          {/* Voice / Attachment Feedback Strip */}
          {(attachmentError || isListening || voiceMessage) && (
            <div className="mx-auto mb-2 max-w-[760px] space-y-1.5 px-3">
              {attachmentError && (
                <div
                  role="alert"
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3 py-1.5 text-[12px] text-[var(--color-danger)]"
                >
                  <span>{attachmentError}</span>
                  <button
                    type="button"
                    onClick={() => setAttachmentError(null)}
                    aria-label="Dismiss attachment error"
                    className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-danger)] hover:opacity-75"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}

              {isListening && (
                <div
                  role="status"
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-tint)] px-3 py-1.5 text-[12px] text-[var(--color-text-primary)]"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--color-accent)]">
                    <Mic className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
                    <span>
                      Listening… speak to dictate into your prompt (click mic
                      to stop).
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={stopListening}
                    className="shrink-0 cursor-pointer rounded px-1.5 py-0.5 text-[11.5px] font-medium text-[var(--color-accent)] hover:bg-[var(--color-surface)]/60 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                  >
                    Stop
                  </button>
                </div>
              )}

              {voiceMessage && !isListening && (
                <div
                  role="status"
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[12px] text-[var(--color-text-secondary)]"
                >
                  <span>{voiceMessage}</span>
                  <button
                    type="button"
                    onClick={() => setVoiceMessage(null)}
                    aria-label="Dismiss voice message"
                    className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={COMPOSER_ACCEPTED_FILES}
            onChange={(e) => {
              void handleFilesSelected(e.target.files);
              e.target.value = '';
            }}
            className="sr-only"
            aria-label="Attach reference files"
          />

          <InputBar
            value={composerText}
            onChange={setComposerText}
            onSend={({ content }: { content: string }) => handleSendPrompt(content)}
            status={chatStatus}
            onStop={handleStopGeneration}
            placeholder="Ask Mavly anything..."
            attachmentIcon="paperclip"
            onAttach={() => fileInputRef.current?.click()}
            attachedImages={attachedImages}
            attachedFiles={attachedFiles}
            onRemoveImage={handleRemoveAttachment}
            onRemoveFile={handleRemoveAttachment}
            onPaste={handlePasteFiles}
            isDragOver={isDragOver}
            className="pb-1"
            leftActions={
              <>
                <button
                  type="button"
                  aria-pressed={isListening}
                  onClick={toggleListening}
                  aria-label={
                    isListening
                      ? 'Stop voice dictation'
                      : 'Start voice dictation'
                  }
                  title={isListening ? 'Stop listening' : 'Voice dictation'}
                  className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    isListening
                      ? 'bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  <Mic className="h-4 w-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  aria-pressed={is3DMode}
                  onClick={() => setIs3DMode((prev) => !prev)}
                  aria-label="Toggle 3D Mode"
                  title="Toggle 3D Mode"
                  className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    is3DMode
                      ? 'border-[var(--color-accent)]/40 bg-[var(--color-accent-tint)] text-[var(--color-accent)]'
                      : 'border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)]/45 hover:bg-[var(--color-surface)]'
                  }`}
                >
                  <Box
                    className={`h-3.5 w-3.5 shrink-0 transition-colors duration-150 ${
                      is3DMode ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                    }`}
                    strokeWidth={1.85}
                  />
                  <span>3D Mode</span>
                </button>
              </>
            }
            rightActions={
              <span className="hidden text-[11px] text-[var(--color-text-muted)] whitespace-nowrap sm:inline">
                Enter to send
              </span>
            }
          />

          <p className="mx-auto max-w-[760px] px-4 text-center text-[11px] text-[var(--color-text-muted)]">
            Frontend demo mode · Sample conversations and local replies stay in
            your browser.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
