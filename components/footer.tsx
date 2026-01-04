import { ChatInput } from "./chat-input";

export function Footer() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50">
      {/* gradient fade like ChatGPT */}
      {/* 
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-4" />
      */}

      <div className="bg-background">
        <ChatInput className="w-1/2" />

        <div className="min-h-8 flex items-center justify-center">
          <p className="pb-1 text-xs">
            FloatGPT can make mistakes. Check important info.{" "}
            <span className="underline">See Cookie Preferences</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
