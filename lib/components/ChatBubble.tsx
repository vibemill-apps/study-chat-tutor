interface ChatBubbleProps {
  role: string;
  content: string;
}

export function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-emerald-500 text-white rounded-br-md"
            : "bg-slate-700/70 text-slate-100 rounded-bl-md"
        }`}
      >
        {!isUser && (
          <span className="mr-2 text-base">📘</span>
        )}
        {content}
      </div>
    </div>
  );
}
