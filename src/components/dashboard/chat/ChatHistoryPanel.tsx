import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MessageSquare,
  PanelLeftClose,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatRelativeTimestamp,
  groupConversationsByDate,
} from './chatStorage';
import type { MavlyChatConversation } from './chatTypes';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface ChatHistoryPanelProps {
  conversations: MavlyChatConversation[];
  selectedConversationId: string | null;
  isNewChatDraft: boolean;
  isDesktopOpen: boolean;
  isMobileDrawerOpen: boolean;
  onCloseDesktop: () => void;
  onCloseMobileDrawer: () => void;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onRestoreDemoConversations: () => void;
}

export const ChatHistoryPanel: React.FC<ChatHistoryPanelProps> = ({
  conversations,
  selectedConversationId,
  isNewChatDraft,
  isDesktopOpen,
  isMobileDrawerOpen,
  onCloseDesktop,
  onCloseMobileDrawer,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onRestoreDemoConversations,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return conversations;
    return conversations.filter((conv) =>
      conv.title.toLowerCase().includes(trimmed)
    );
  }, [conversations, searchQuery]);

  const grouped = useMemo(
    () => groupConversationsByDate(filteredConversations),
    [filteredConversations]
  );

  const renderPanelContent = (isMobile: boolean) => (
    <div className="flex h-full w-full flex-col bg-[#FFFFFF]">
      {/* Panel Header */}
      <div className="shrink-0 border-b border-[rgba(24,28,25,0.08)] px-3.5 pt-3.5 pb-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#181C19]">
            Chat History
          </h2>

          <div className="flex items-center gap-1">
            {isMobile ? (
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                aria-label="Close chat history"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            ) : (
              <button
                type="button"
                onClick={onCloseDesktop}
                aria-label="Collapse chat history"
                title="Collapse history"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#778078] transition-colors duration-150 hover:bg-[#DEE5DD]/45 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
              >
                <PanelLeftClose className="h-4 w-4" strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>

        {/* New Chat Button */}
        <button
          type="button"
          onClick={() => {
            onNewChat();
            if (isMobile) onCloseMobileDrawer();
          }}
          className={`mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] whitespace-nowrap ${
            isNewChatDraft
              ? 'border-[#576A5A] bg-[#DEE5DD]/55 text-[#181C19]'
              : 'border-[rgba(24,28,25,0.12)] bg-[#FAFAF8] text-[#181C19] hover:border-[#576A5A]/55 hover:bg-[#DEE5DD]/35'
          }`}
        >
          <Plus className="h-3.5 w-3.5 text-[#576A5A]" strokeWidth={2} />
          <span>New Chat</span>
        </button>

        {/* Search Conversations Input */}
        <div className="relative mt-2.5">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#778078]"
            strokeWidth={1.8}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            aria-label="Search conversations"
            className="h-8 w-full rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] pl-8 pr-7 text-[12.5px] text-[#181C19] placeholder:text-[#778078] transition-colors duration-150 focus:border-[#576A5A] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#778078] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Date-Grouped History List */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain px-2.5 py-2">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-3 py-10 text-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[#778078]">
              <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <p className="mt-3 text-[13px] font-semibold text-[#181C19]">
              No conversations yet.
            </p>
            <p className="mt-1 text-[12px] leading-[1.5] text-[#778078]">
              Start a conversation with Mavly to see your history here.
            </p>
            <button
              type="button"
              onClick={onRestoreDemoConversations}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-3 py-1.5 text-[12px] font-medium text-[#576A5A] transition-colors duration-150 hover:border-[#576A5A]/45 hover:bg-[#DEE5DD]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Restore sample history</span>
            </button>
          </div>
        ) : grouped.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-[12.5px] font-medium text-[#424A43]">
              No matching conversations.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-2 cursor-pointer text-[12px] font-medium text-[#576A5A] hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {grouped.map(({ group, items }) => (
              <div key={group}>
                <div className="px-2 pb-1 pt-1 text-[11px] font-medium tracking-[0.05em] uppercase text-[#778078]">
                  {group}
                </div>
                <div className="space-y-0.5">
                  {items.map((conv) => {
                    const isSelected =
                      !isNewChatDraft && conv.id === selectedConversationId;

                    return (
                      <div
                        key={conv.id}
                        className={`group relative flex items-center rounded-lg transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#DEE5DD]/75 text-[#181C19]'
                            : 'text-[#424A43] hover:bg-[#DEE5DD]/35 hover:text-[#181C19]'
                        }`}
                      >
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full bg-[#576A5A]"
                          />
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            onSelectConversation(conv.id);
                            if (isMobile) onCloseMobileDrawer();
                          }}
                          className="flex min-w-0 flex-1 cursor-pointer flex-col px-2.5 py-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] rounded-lg"
                        >
                          <span
                            className={`truncate text-[13px] leading-[1.35] ${
                              isSelected ? 'font-semibold' : 'font-medium'
                            }`}
                          >
                            {conv.title}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#778078] tabular-nums">
                            <span>{formatRelativeTimestamp(conv.updatedAt)}</span>
                            {conv.isDemo && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{conv.demoLabel ?? 'Sample'}</span>
                              </>
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteConversation(conv.id);
                          }}
                          aria-label={`Delete ${conv.title}`}
                          title="Delete conversation"
                          className="mr-1.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-[#778078] opacity-0 transition-opacity duration-150 hover:bg-[#FFFFFF]/70 hover:text-[#181C19] focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] group-hover:opacity-100"
                        >
                          <Trash2 className="h-3 w-3" strokeWidth={1.8} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Internal Conversation History Panel (276px) */}
      <AnimatePresence initial={false}>
        {isDesktopOpen && (
          <motion.aside
            aria-label="Conversation history"
            initial={shouldReduceMotion ? false : { opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 276 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, width: 0 }}
            transition={{ duration: 0.2, ease: easeMinimal }}
            className="hidden h-full shrink-0 overflow-hidden border-r border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] lg:flex"
          >
            <div className="h-full w-[276px] shrink-0">
              {renderPanelContent(false)}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Slide-In Conversation History Drawer */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: easeMinimal }}
              onClick={onCloseMobileDrawer}
              className="fixed inset-0 bg-[#181C19]/25"
            />
            <motion.aside
              aria-label="Conversation history drawer"
              initial={shouldReduceMotion ? false : { x: -290 }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: -290 }}
              transition={{ duration: 0.22, ease: easeMinimal }}
              className="relative z-10 h-full w-[280px] max-w-[85vw] border-r border-[rgba(24,28,25,0.10)] bg-[#FFFFFF]"
            >
              {renderPanelContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
