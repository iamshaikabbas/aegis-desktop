import {
  Brain,
  Cpu,
  Plus,
  Search,
  Settings,
} from "lucide-react";

import { useApp } from "../../context/AppContext";

export default function TopBar() {
  const { activeSession, createSession } = useApp();

  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-[#11111A] px-6">

      {/* Left */}
      <div className="flex items-center gap-5">

        <h2 className="max-w-md truncate text-lg font-semibold">
          {activeSession.title}
        </h2>

        <div className="flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1">
          <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

          <span className="text-xs text-emerald-300">
            Connected
          </span>
        </div>

      </div>

      {/* Center */}
      <div className="flex w-[420px] items-center rounded-xl border border-zinc-700 bg-[#181826] px-4">

        <Search
          size={18}
          className="text-zinc-400"
        />

        <input
          placeholder="Search conversations..."
          className="w-full bg-transparent px-3 py-2 outline-none"
        />

      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        <select className="rounded-lg border border-zinc-700 bg-[#181826] px-3 py-2 text-sm outline-none">

          <option>llama3</option>
          <option>mistral</option>
          <option>deepseek</option>

        </select>

        <button
          onClick={createSession}
          className="rounded-lg bg-violet-600 p-2 transition hover:bg-violet-500"
        >
          <Plus size={18} />
        </button>

        <button className="rounded-lg border border-zinc-700 p-2 transition hover:bg-zinc-800">
          <Brain size={18} />
        </button>

        <button className="rounded-lg border border-zinc-700 p-2 transition hover:bg-zinc-800">
          <Cpu size={18} />
        </button>

        <button className="rounded-lg border border-zinc-700 p-2 transition hover:bg-zinc-800">
          <Settings size={18} />
        </button>

      </div>

    </header>
  );
}