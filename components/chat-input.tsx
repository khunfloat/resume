import { AudioLines, Mic, Plus } from "lucide-react";

type ChatInputProps = {
  className?: string;
};

export function ChatInput({ className = "" }: ChatInputProps) {
  return (
    <div
      className={`
            mx-auto flex items-center gap-4
            rounded-full border border-sidebar-border bg-input h-14 px-2.5
            ${className}`}
    >
      {/* Left icon */}
      <div className="flex justify-center items-center pl-2.5">
        <Plus className="text-white h-6 w-6" />
      </div>

      {/* Fake input */}
      <div
        className="
              flex-1 select-none
              font-light
              text-muted-foreground
              text-md
            "
      >
        Ask anything
      </div>

      {/* Right icons */}
      <Mic className="h-5 w-5" />

      <div className="bg-white rounded-full h-9 w-9 flex justify-center items-center">
        <AudioLines className="text-sidebar h-5 w-5" />
      </div>
    </div>
  );
}
