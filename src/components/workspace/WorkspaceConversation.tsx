import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Folder,
  Sparkles,
} from 'lucide-react';
import {
  COLOR_PALETTE_PRESETS,
  SITE_STRUCTURE_NODES,
  type ColorPalettePreset,
  type PreviewPageId,
  type WorkspaceMessage,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface WorkspaceConversationProps {
  messages: WorkspaceMessage[];
  selectedPalette: ColorPalettePreset;
  onSelectPalette: (palette: ColorPalettePreset) => void;
  activePreviewPage: PreviewPageId;
  onSelectPreviewPage: (page: PreviewPageId) => void;
}

export const WorkspaceConversation: React.FC<WorkspaceConversationProps> = ({
  messages,
  selectedPalette,
  onSelectPalette,
  activePreviewPage,
  onSelectPreviewPage,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef(messages.length);
  const [expandedPages, setExpandedPages] = useState<Record<string, boolean>>({
    home: true,
    about: false,
    services: false,
    contact: false,
  });

  // Scroll to bottom only when a new message is appended
  useEffect(() => {
    if (messages.length > prevCountRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
    prevCountRef.current = messages.length;
  }, [messages.length, shouldReduceMotion]);

  const currentPaletteIndex = Math.max(
    0,
    COLOR_PALETTE_PRESETS.findIndex((p) => p.id === selectedPalette.id)
  );

  const handleCyclePalette = (delta: number) => {
    const nextIdx =
      (currentPaletteIndex + delta + COLOR_PALETTE_PRESETS.length) %
      COLOR_PALETTE_PRESETS.length;
    onSelectPalette(COLOR_PALETTE_PRESETS[nextIdx]);
  };

  const toggleNode = (id: string) => {
    setExpandedPages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      ref={scrollContainerRef}
      className="flex-1 overflow-y-auto overscroll-y-contain px-4 py-5 space-y-5"
    >
      {messages.map((msg) => {
        if (msg.role === 'user') {
          return (
            <motion.div
              key={msg.id}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.24, ease: easeMinimal }}
              className="flex flex-col items-end"
            >
              <div className="max-w-[92%] rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] px-4 py-3 text-[13.5px] leading-[1.55] text-[#181C19]">
                <p>{msg.content}</p>
                {msg.attachmentName && (
                  <span className="mt-2 inline-block rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] px-2 py-0.5 text-[11.5px] text-[#576A5A]">
                    Attached: {msg.attachmentName}
                  </span>
                )}
              </div>
              <span className="mt-1 px-1 text-[11px] text-[#778078]">
                {msg.timestamp}
              </span>
            </motion.div>
          );
        }

        return (
          <motion.div
            key={msg.id}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.26, ease: easeMinimal }}
            className="space-y-4"
          >
            {/* Mavly Assistant Identity + Response */}
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#DEE5DD]/65 text-[#576A5A]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.85} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[12.5px] font-semibold text-[#181C19]">
                    Mavly Assistant
                  </span>
                  <span className="rounded bg-[#FAFAF8] px-1.5 py-0.5 text-[10.5px] font-medium text-[#778078] border border-[rgba(24,28,25,0.08)]">
                    {msg.timestamp}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#424A43]">
                  {msg.content}
                </p>
                {msg.isDemoResponse && (
                  <p className="mt-1.5 text-[11.5px] text-[#778078]">
                    Demo assistant reply · Live AI generation is not connected
                    in this frontend prototype.
                  </p>
                )}
              </div>
            </div>

            {/* Embedded Visual Direction Cards (Initial Assistant Response) */}
            {msg.includesVisualDirection && (
              <div className="space-y-3.5 pl-9">
                {/* C. Color Palette Visualization */}
                <section
                  aria-label="Color palette visualization"
                  className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[12.5px] font-semibold text-[#181C19]">
                        Color Palette
                      </h3>
                      <p className="text-[11.5px] text-[#778078]">
                        {selectedPalette.name} · {currentPaletteIndex + 1} of{' '}
                        {COLOR_PALETTE_PRESETS.length}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleCyclePalette(-1)}
                        aria-label="Previous color palette"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCyclePalette(1)}
                        aria-label="Next color palette"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#424A43] transition-colors duration-150 hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Large Palette Preview Strip */}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selectedPalette.id}
                      initial={shouldReduceMotion ? false : { opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0.5 }}
                      transition={{ duration: 0.18, ease: easeMinimal }}
                      className="mt-3"
                    >
                      <div className="flex h-10 w-full overflow-hidden rounded-lg border border-[rgba(24,28,25,0.10)]">
                        {selectedPalette.swatches.map((swatch) => (
                          <div
                            key={`${selectedPalette.id}-bar-${swatch.label}`}
                            className="flex-1"
                            style={{ backgroundColor: swatch.hex }}
                            title={`${swatch.label}: ${swatch.hex}`}
                          />
                        ))}
                      </div>

                      {/* Individual Color Swatches + Hex Labels */}
                      <div className="mt-3 grid grid-cols-5 gap-1.5">
                        {selectedPalette.swatches.map((swatch) => (
                          <div
                            key={`${selectedPalette.id}-swatch-${swatch.label}`}
                            className="min-w-0 text-center"
                          >
                            <div
                              className="mx-auto h-6 w-full rounded-md border border-[rgba(24,28,25,0.12)]"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <p className="mt-1 truncate text-[10px] font-medium text-[#424A43]">
                              {swatch.label}
                            </p>
                            <p className="truncate font-mono text-[9.5px] text-[#778078]">
                              {swatch.hex}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </section>

                {/* D. Site Structure Hierarchy */}
                <section
                  aria-label="Site structure"
                  className="rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-3.5"
                >
                  <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-2.5">
                    <h3 className="text-[12.5px] font-semibold text-[#181C19]">
                      Site Structure
                    </h3>
                    <span className="text-[11px] text-[#778078]">
                      4 pages · Preview
                    </span>
                  </div>

                  <div className="mt-2 divide-y divide-[rgba(24,28,25,0.06)]">
                    {SITE_STRUCTURE_NODES.map((node) => {
                      const isExpanded = Boolean(expandedPages[node.id]);
                      const isCurrentPage = activePreviewPage === node.id;

                      return (
                        <div key={node.id} className="py-1.5 first:pt-1 last:pb-0">
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => toggleNode(node.id)}
                              className="flex flex-1 cursor-pointer items-center gap-2 rounded-md py-1 text-left text-[12.5px] font-medium text-[#181C19] transition-colors hover:text-[#576A5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                            >
                              {isExpanded ? (
                                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#778078]" />
                              ) : (
                                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#778078]" />
                              )}
                              <Folder
                                className="h-3.5 w-3.5 shrink-0 text-[#576A5A]"
                                strokeWidth={1.8}
                              />
                              <span>{node.title}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onSelectPreviewPage(node.id)}
                              className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                                isCurrentPage
                                  ? 'bg-[#DEE5DD] text-[#576A5A]'
                                  : 'text-[#778078] hover:bg-[#FAFAF8] hover:text-[#181C19]'
                              }`}
                            >
                              {isCurrentPage ? 'Viewing' : 'Preview'}
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.ul
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { height: 0, opacity: 0 }
                                }
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={
                                  shouldReduceMotion
                                    ? undefined
                                    : { height: 0, opacity: 0 }
                                }
                                transition={{ duration: 0.2, ease: easeMinimal }}
                                className="overflow-hidden pl-6 pt-1 space-y-1"
                              >
                                {node.sections.map((sectionName) => (
                                  <li
                                    key={sectionName}
                                    className="flex items-center gap-2 py-0.5 text-[12px] text-[#424A43]"
                                  >
                                    <FileText
                                      className="h-3 w-3 shrink-0 text-[#778078]"
                                      strokeWidth={1.75}
                                    />
                                    <span>{sectionName}</span>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
