import React from "react";
import { ArrowUp, Square } from "lucide-react";
import { cn } from "../utils/cn";

export type SendButtonProps = {
  state?: "idle" | "typing" | "streaming";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export const SendButton: React.FC<SendButtonProps> = ({
  state = "idle",
  className,
  onClick,
  disabled,
  "aria-label": ariaLabel,
}) => {
  const isStreaming = state === "streaming";
  const isDisabled = disabled ?? (state === "idle");

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel ?? (isStreaming ? "Stop generation" : "Send message")}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] cursor-pointer",
        isStreaming
          ? "bg-[var(--color-text-primary)] text-[var(--color-background)] hover:opacity-90"
          : state === "typing"
            ? "bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)]"
            : "bg-[var(--color-accent-tint)] text-[var(--color-text-muted)] cursor-not-allowed opacity-60",
        className
      )}
    >
      {isStreaming ? (
        <Square className="h-3.5 w-3.5 fill-current" />
      ) : (
        <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
      )}
    </button>
  );
};
