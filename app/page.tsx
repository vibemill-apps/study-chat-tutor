"use client";

import { useState, useRef, useEffect } from "react";
import { systemPrompt, starterMessage } from "@/lib/data";
import { ChatBubble } from "@/lib/components/ChatBubble";
import { TypingIndicator } from "@/lib/components/TypingIndicator";
import { SuggestedChips } from "@/lib/components/SuggestedChips";

export default function Home() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: starterMessage },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.onload = () => setReady(true);
    script.onerror = () => setReady(false);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text?: string) => {
    const userMsg = text || input;
    if (!userMsg.trim() || loading) return;

    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      if (!ready) {
        throw new Error("AI engine not loaded yet");
      }

      const replyContent = await (window as any).puter.ai.chat(
        JSON.stringify([
          { role: "system", content: systemPrompt },
          ...newMessages,
        ]),
        { model: "gpt-4o-mini" }
      );

      const reply =
        typeof replyContent === "string"
          ? replyContent
          : replyContent?.message?.content ||
            replyContent?.choices?.[0]?.message?.content ||
            "Hmm, I got interrupted. Could you repeat that?";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply.trim() },
      ]);
    } catch (err: any) {
      console.error(err);
      setError("Sorry, something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{ role: "assistant", content: starterMessage }]);
    setError(null);
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Header */}
      <header className="flex items-center gap-4 px-4 py-4 border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm">
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-lg font-bold shadow-md shadow-emerald-500/30">
          📘
        </div>
        <div className="flex-1">
          <h1 className="text-lg font-semibold leading-tight">StudyMate</h1>
          <p className="text-sm text-slate-400">Your patient TA that remembers what you mess up</p>
        </div>
        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg transition-colors"
        >
          Clear
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-600">
        {messages.map((msg, i) => (
          <ChatBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {loading && <TypingIndicator />}
        {error && (
          <div className="text-center text-red-400 text-sm py-2 px-3 bg-red-900/20 rounded-lg mx-auto max-w-fit">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested chips */}
      <div className="px-4 pb-2">
        <SuggestedChips onSelect={(text) => sendMessage(text)} loading={loading} />
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 border-t border-slate-700 bg-slate-900/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 bg-slate-800 rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-emerald-500/50 transition-all">
          <input
            className="flex-1 bg-transparent outline-none placeholder-slate-500 text-sm py-1.5"
            placeholder="Ask about any topic..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-all"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
// good enough
