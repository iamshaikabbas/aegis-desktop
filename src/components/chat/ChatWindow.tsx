import {
  Bot,
  Sparkles,
  Brain,
  Code2,
  GraduationCap,
} from "lucide-react";
import { useEffect, useRef } from "react";

import { useApp } from "../../context/AppContext";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
  const { activeSession, state } = useApp();

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [activeSession.messages, state.loading]);

  if (activeSession.messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center bg-[#0F1018] p-10">
        <div className="w-full max-w-5xl">

          <div className="mb-10 flex justify-center">
            <div className="rounded-full bg-violet-600 p-6 shadow-[0_0_40px_#7C3AED]">
              <Bot size={56} />
            </div>
          </div>

          <h1 className="mb-3 text-center text-5xl font-bold">
            Welcome to AEGIS
          </h1>

          <p className="mb-12 text-center text-lg text-zinc-400">
            Adaptive Educational & General Intelligence System
          </p>

          <div className="grid gap-5 md:grid-cols-2">

            <button className="rounded-2xl border border-violet-700/30 bg-[#181826] p-6 text-left transition hover:border-violet-500 hover:bg-[#1D1D2E]">
              <div className="mb-4 flex items-center gap-3">
                <Brain className="text-violet-400" />
                <h3 className="font-semibold">Learn Anything</h3>
              </div>

              <p className="text-sm text-zinc-400">
                Explain Binary Search with examples and interview questions.
              </p>
            </button>

            <button className="rounded-2xl border border-violet-700/30 bg-[#181826] p-6 text-left transition hover:border-violet-500 hover:bg-[#1D1D2E]">
              <div className="mb-4 flex items-center gap-3">
                <Code2 className="text-violet-400" />
                <h3 className="font-semibold">Programming</h3>
              </div>

              <p className="text-sm text-zinc-400">
                Build applications, debug code, and generate projects.
              </p>
            </button>

            <button className="rounded-2xl border border-violet-700/30 bg-[#181826] p-6 text-left transition hover:border-violet-500 hover:bg-[#1D1D2E]">
              <div className="mb-4 flex items-center gap-3">
                <GraduationCap className="text-violet-400" />
                <h3 className="font-semibold">
                  Teaching Engine
                </h3>
              </div>

              <p className="text-sm text-zinc-400">
                Step-by-step explanations with structured learning.
              </p>
            </button>

            <button className="rounded-2xl border border-violet-700/30 bg-[#181826] p-6 text-left transition hover:border-violet-500 hover:bg-[#1D1D2E]">
              <div className="mb-4 flex items-center gap-3">
                <Sparkles className="text-violet-400" />
                <h3 className="font-semibold">
                  Research
                </h3>
              </div>

              <p className="text-sm text-zinc-400">
                Analyze topics, summarize documents, and explore ideas.
              </p>
            </button>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#0F1018] px-8 py-6">

      {activeSession.messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
        />
      ))}

      <div ref={bottomRef} />

    </div>
  );
}