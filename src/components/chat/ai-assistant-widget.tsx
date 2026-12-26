"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Loader2, MessageCircle, Send, Sparkles, X } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const quickQuestions = [
  "Show me electronics under 20,000 BDT",
  "How do I become a seller?",
  "How do payments and reviews work?",
];

function renderMessageText(text: string) {
  const parts = text.split(/(\/listings\/[a-f0-9]+|\/browse)/gi);
  return parts.map((part, index) => {
    if (/^(\/listings\/[a-f0-9]+|\/browse)$/i.test(part)) {
      return (
        <Link
          key={index}
          href={part}
          className="font-semibold text-primary underline underline-offset-2"
        >
          {part}
        </Link>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm HathBodol Assistant. Ask me to find pre-loved items (like price range or location) or ask any question about buying and selling.",
    },
  ]);

  async function sendMessage(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMessage("");
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${apiUrl}/api/v1/chats`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await response.json()) as {
        reply?: string;
        message?: string;
      };
      if (!response.ok || !data.reply) {
        throw new Error(data.message ?? "Could not get a response.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply as string },
      ]);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="flex h-[480px] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-xl bg-white/15">
                <Sparkles aria-hidden="true" size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  HathBodol Assistant
                </p>
                <p className="text-[11px] text-white/80">
                  AI Shopping Helper
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant"
              className="grid size-8 place-items-center rounded-lg text-white/85 transition hover:bg-white/15"
            >
              <X aria-hidden="true" size={17} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#fbfaf6] p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-5 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-[#e8e6dd] bg-white text-foreground"
                  }`}
                >
                  {msg.role === "assistant"
                    ? renderMessageText(msg.text)
                    : msg.text}
                </div>
              </div>
            ))}

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="rounded-full border border-[#e6e3d9] bg-white px-3 py-1.5 text-[11px] font-medium text-[#314136] transition hover:border-primary/40"
                  >
                    {question}
                  </button>
                ))}
              </div>
            ) : null}

            {isLoading ? (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 aria-hidden="true" size={14} className="animate-spin text-primary" />
                <span>Thinking...</span>
              </div>
            ) : null}

            {errorMessage ? (
              <p className="rounded-xl border border-[#ead4cb] bg-[#fbf1ed] px-3 py-2 text-xs text-[#8a3c2b]">
                {errorMessage}
              </p>
            ) : null}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about listings or how it works..."
              maxLength={500}
              className="h-10 min-w-0 flex-1 rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] px-3 text-xs text-foreground outline-none transition focus:border-primary/60 focus:bg-white"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition hover:opacity-95 disabled:opacity-50"
            >
              <Send aria-hidden="true" size={15} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:opacity-95"
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span>Ask AI</span>
        </button>
      )}
    </div>
  );
}

