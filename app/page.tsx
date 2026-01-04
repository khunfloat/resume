import { ChatInput } from "@/components/chat-input";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-10 h-full -mt-10">
      {/* title */}
      <div className="w-1/2">
        <h1 className="text-center text-3xl">What can I help with?</h1>
      </div>

      {/* chat input */}
      <ChatInput className="w-1/2" />
    </div>
  );
}
