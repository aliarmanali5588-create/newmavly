import React from "react";
import { ArrowUp, Square } from "lucide-react";
import { cn } from "../utils/cn";

export type SendButtonProps = {
  state?: "idle" | "typing" | "streaming";
  className?: string;
  onClick?: () => void;
};

export const SendButton: React.FC<SendButtonProps> = ({
  state = "idle",
  className,
  onClick,
}) => {
  const isStreaming = state === "streaming";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "idle"}
      aria-label={isStreaming ? "Stop generation" : "Send message"}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]",
        isStreaming
          ? "bg-[#181C19] text-white hover:bg-[#181C19]/90"
          : state === "typing"
            ? "bg-[#576A5A] text-white hover:bg-[#4C5E4F]"
            : "bg-[#DEE5DD]/70 text-[#778078] cursor-not-allowed",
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
