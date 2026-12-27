import {
  Plus,
  MessageSquare,
  Settings,
  Shield,
  UserCircle2,
} from "lucide-react";

import { useApp } from "../../context/AppContext";

export default function Sidebar() {
  const {
    state,
    createSession,
    switchSession,
  } = useApp();

  const sessions = state.sessions;
  const activeSessionId = state.activeSessionId;

  return (
    <aside className="flex w-72 flex-col border-r border-violet-900/40 bg-[#101018]">

      {/* Logo */}
      <div className="border-b border-violet-900/30 p-6">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 shadow-lg shadow-violet-600/40">
            <Shield size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-widest">
              AEGIS
            </h1>

            <p className="text-xs text-gray-400">
              AI Operating System
            </p>
          </div>

        </div>

      </div>

      {/* New Chat */}
      <div className="p-5">

        <button
          onClick={createSession}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 py-3 font-semibold transition hover:bg-violet-500"
        >
          <Plus size={18} />
          New Chat
        </button>

      </div>

      {/* Sessions */}
      <div className="flex-1 overflow-y-auto px-3">

        <p className="mb-4 px-2 text-xs uppercase tracking-widest text-gray-500">
          Sessions
        </p>

        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => switchSession(session.id)}
            className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 transition ${
              activeSessionId === session.id
                ? "bg-violet-600 text-white"
                : "hover:bg-violet-600/20"
            }`}
          >
            <MessageSquare size={18} />

            <span className="truncate">
              {session.title}
            </span>
          </button>
        ))}

      </div>

      {/* Footer */}
      <div className="border-t border-violet-900/30 p-4">

        <button className="mb-2 flex w-full items-center gap-3 rounded-lg p-3 transition hover:bg-violet-600/20">
          <Settings size={18} />
          Settings
        </button>

        <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#181826] p-3">

          <UserCircle2 size={42} />

          <div>
            <h3 className="font-semibold">
              Abbas Ali
            </h3>

            <p className="text-xs text-gray-400">
              Local Session
            </p>
          </div>

        </div>

      </div>

    </aside>
  );
}