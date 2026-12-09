import React from "react";
import { Plus, Paperclip } from "lucide-react";
import { cn } from "../utils/cn";

export type AttachmentButtonProps = {
  icon?: "plus" | "paperclip";
  onClick?: () => void;
  className?: string;
};

export const AttachmentButton: React.FC<AttachmentButtonProps> = ({
  icon = "plus",
  onClick,
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Attach files"
      className={cn(
        "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]",
        className
      )}
    >
      {icon === "paperclip" ? (
        <Paperclip className="h-4 w-4" strokeWidth={1.8} />
      ) : (
        <Plus className="h-4 w-4" strokeWidth={2} />
      )}
    </button>
  );
};
