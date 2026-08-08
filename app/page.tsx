
"use client";

import { useState } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { requestAssistantReply } from "./lib/chat-api";
import { autoResizeTextarea } from "./lib/textarea";


export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);

  const handleSend = async () => {
    const message = inputValue.trim();
    if (!message || isSending) {
      return;
    }

    setMessages((current) => [...current, { role: "user", content: message }]);
    setInputValue("");
    setIsSending(true);

    try {
      const reply = await requestAssistantReply(message);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: reply || "I could not generate a response.",
        },
      ]);
    } catch (error) {
      console.error("send message error", error);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleComposerKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-zinc-100">
      <div className="grid min-h-screen ">
        <main className="relative flex min-h-screen flex-col overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_26%),radial-gradient(circle_at_right,_rgba(59,130,246,0.12),_transparent_24%),linear-gradient(180deg,_#141824_0%,_#0f1117_35%,_#0d0f14_100%)]">
          <header className="flex items-center justify-between border-b border-white/8 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div>
              <h1 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                ResumeAI - Your Career Storyteller
              </h1>
            </div>
          </header>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
            <section className="flex flex-1 flex-col justify-center gap-8 pb-8 pt-2">

              <div className="mx-auto w-full max-w-4xl space-y-4">
                {messages.map((message) => (
                  <div
                    key={`${message.role}-${message.content}`}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-3xl px-5 py-4 text-sm leading-7 shadow-lg sm:text-base ${message.role === "user"
                          ? "bg-emerald-400 text-slate-950"
                          : "border border-white/8 bg-white/6 text-zinc-100"
                        }`}
                    >
                      <div className="resume-preview">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.content}
                        </ReactMarkdown>
                      </div>
                      
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="sticky bottom-0 -mx-4 border-t border-white/8 bg-[#0f1117]/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              <div className="mx-auto max-w-4xl rounded-[28px] border border-white/10 bg-white/6 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <div className="flex items-end gap-3 rounded-[22px] border border-white/8 bg-[#10131a] px-4 py-4">
                  <label className="flex flex-1 flex-col gap-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                      Message
                    </span>
                    <textarea
                      className="min-h-12 max-h-60 w-full resize-none overflow-y-auto border-0 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none sm:text-base"
                      placeholder="Ask anything..."
                      rows={1}
                      value={inputValue}
                      onChange={(event) => setInputValue(event.target.value)}
                      onInput={autoResizeTextarea}
                      onKeyDown={handleComposerKeyDown}
                    />
                  </label>
                  <button
                    className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-300"
                    onClick={() => void handleSend()}
                    disabled={isSending || !inputValue.trim()}
                  >
                    {isSending ? "Sending..." : "Send"}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
