import { createInitialDemoConversations } from './chatDemoData';
import type {
  ConversationDateGroup,
  MavlyChatConversation,
  MavlyChatMessage,
} from './chatTypes';

const CHAT_STORAGE_KEY = 'mavly.dashboard.chat.state.v1';

interface StoredChatState {
  conversations: MavlyChatConversation[];
  selectedConversationId: string | null;
}

function isValidMessageArray(value: unknown): value is MavlyChatMessage[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as MavlyChatMessage).id === 'string' &&
      ((item as MavlyChatMessage).role === 'user' ||
        (item as MavlyChatMessage).role === 'assistant' ||
        (item as MavlyChatMessage).role === 'system') &&
      Array.isArray((item as MavlyChatMessage).parts)
  );
}

function isValidConversation(value: unknown): value is MavlyChatConversation {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as MavlyChatConversation;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.createdAt === 'number' &&
    typeof candidate.updatedAt === 'number' &&
    isValidMessageArray(candidate.messages)
  );
}

export function loadStoredChatState(): StoredChatState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      const demos = createInitialDemoConversations();
      return {
        conversations: demos,
        selectedConversationId: demos[0]?.id ?? null,
      };
    }

    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) {
      const demos = createInitialDemoConversations();
      const initial: StoredChatState = {
        conversations: demos,
        selectedConversationId: demos[0]?.id ?? null,
      };
      saveStoredChatState(initial);
      return initial;
    }

    const parsed = JSON.parse(raw) as Partial<StoredChatState> | null;
    if (
      !parsed ||
      !Array.isArray(parsed.conversations) ||
      !parsed.conversations.every(isValidConversation)
    ) {
      const demos = createInitialDemoConversations();
      return {
        conversations: demos,
        selectedConversationId: demos[0]?.id ?? null,
      };
    }

    const selectedExists =
      parsed.selectedConversationId === null ||
      parsed.conversations.some((c) => c.id === parsed.selectedConversationId);

    return {
      conversations: parsed.conversations,
      selectedConversationId: selectedExists
        ? (parsed.selectedConversationId ?? null)
        : (parsed.conversations[0]?.id ?? null),
    };
  } catch {
    const demos = createInitialDemoConversations();
    return {
      conversations: demos,
      selectedConversationId: demos[0]?.id ?? null,
    };
  }
}

export function saveStoredChatState(state: StoredChatState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota or private-mode access errors
  }
}

export function deriveTitleFromPrompt(
  prompt: string,
  fallbackAttachmentName?: string
): string {
  const firstLine = prompt
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.length > 0);

  if (!firstLine) {
    if (fallbackAttachmentName) {
      return fallbackAttachmentName.length > 40
        ? `${fallbackAttachmentName.slice(0, 37)}...`
        : fallbackAttachmentName;
    }
    return 'New conversation';
  }

  const normalized = firstLine.replace(/\s+/g, ' ');
  if (normalized.length <= 44) return normalized;

  const sliced = normalized.slice(0, 44);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > 24 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trimEnd()}...`;
}

export function getConversationDateGroup(
  timestamp: number,
  nowMs = Date.now()
): ConversationDateGroup {
  const nowDate = new Date(nowMs);
  const startOfToday = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate()
  ).getTime();
  const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
  const startOfLast7Days = startOfToday - 7 * 24 * 60 * 60 * 1000;

  if (timestamp >= startOfToday) return 'Today';
  if (timestamp >= startOfYesterday) return 'Yesterday';
  if (timestamp >= startOfLast7Days) return 'Previous 7 Days';
  return 'Older';
}

export function groupConversationsByDate(
  conversations: MavlyChatConversation[],
  nowMs = Date.now()
): Array<{ group: ConversationDateGroup; items: MavlyChatConversation[] }> {
  const buckets: Record<ConversationDateGroup, MavlyChatConversation[]> = {
    Today: [],
    Yesterday: [],
    'Previous 7 Days': [],
    Older: [],
  };

  const sorted = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt);

  for (const conv of sorted) {
    const group = getConversationDateGroup(conv.updatedAt, nowMs);
    buckets[group].push(conv);
  }

  const orderedGroups: ConversationDateGroup[] = [
    'Today',
    'Yesterday',
    'Previous 7 Days',
    'Older',
  ];

  return orderedGroups
    .filter((group) => buckets[group].length > 0)
    .map((group) => ({
      group,
      items: buckets[group],
    }));
}

export function formatRelativeTimestamp(
  timestamp: number,
  nowMs = Date.now()
): string {
  const diffMs = Math.max(0, nowMs - timestamp);
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(timestamp));
}
