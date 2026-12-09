import type { ChatStatus, UIMessage } from 'ai';
import type {
  QuestionAnswer,
  QuestionConfig,
} from '../../agent-elements/question/question-prompt';

export type ConversationDateGroup =
  | 'Today'
  | 'Yesterday'
  | 'Previous 7 Days'
  | 'Older';

export interface MavlyThinkingPart {
  type: 'tool-Thinking';
  toolCallId: string;
  state: 'input-streaming' | 'output-available';
  input: {
    thought: string;
  };
}

export interface MavlyQuestionPart {
  type: 'tool-Question';
  toolCallId: string;
  state: 'input-available' | 'output-available';
  input: {
    questions: QuestionConfig[];
    questionIndex?: number;
    totalQuestions?: number;
    submitLabel?: string;
    nextLabel?: string;
    skipLabel?: string;
    allowSkip?: boolean;
  };
  output?: {
    answer?: QuestionAnswer;
    answers?: Record<number, QuestionAnswer>;
  };
}

export interface MavlyChatMessage extends UIMessage {
  createdAt?: number;
  metadata?: {
    is3DMode?: boolean;
    isDemo?: boolean;
  };
}

export interface MavlyChatConversation {
  id: string;
  title: string;
  messages: MavlyChatMessage[];
  createdAt: number;
  updatedAt: number;
  isDemo?: boolean;
  demoLabel?: string;
}

export interface DraftChatAttachment {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
  isImage: boolean;
  url?: string;
}

export interface SubmitChatPromptInput {
  conversationId: string;
  prompt: string;
  attachments: DraftChatAttachment[];
  is3DMode: boolean;
  existingMessages: MavlyChatMessage[];
}

export interface ChatResponseCallbacks {
  onStatusChange: (status: ChatStatus) => void;
  onUserMessageCreated: (message: MavlyChatMessage) => void;
  onAssistantMessageCreated: (message: MavlyChatMessage) => void;
  onAssistantMessageUpdated: (message: MavlyChatMessage) => void;
  onComplete: () => void;
}

/**
 * Isolated chat adapter contract so Mavly's frontend prototype can later
 * swap in a live backend transport without modifying Chat UI components.
 */
export interface MavlyChatAdapter {
  submitPrompt: (
    input: SubmitChatPromptInput,
    callbacks: ChatResponseCallbacks
  ) => { stop: () => void };
}
