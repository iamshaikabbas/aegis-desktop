import { Brain } from "lucide-react";

export default function ContextPanel() {
  return (
    <div className="rounded-xl border border-zinc-700 bg-[#181826] p-4">

      <div className="mb-3 flex items-center gap-2">

        <Brain
          size={18}
          className="text-violet-400"
        />

        <h3 className="font-semibold">
          Active Context
        </h3>

      </div>

      <p className="text-sm text-zinc-400">

        Uploaded files, selected documents,
        notes and workspace context will
        appear here before every prompt.

      </p>

    </div>
  );
}