import {
  Database,
  FileText,
} from "lucide-react";

export default function KnowledgePanel() {
  return (
    <div className="h-full border-l border-zinc-800 bg-[#11111A]">

      <div className="border-b border-zinc-800 p-5">

        <div className="flex items-center gap-2">

          <Database className="text-violet-400" />

          <h2 className="font-semibold">
            Knowledge Base
          </h2>

        </div>

      </div>

      <div className="p-5">

        <div className="rounded-xl border border-dashed border-zinc-700 p-6 text-center">

          <FileText
            size={42}
            className="mx-auto mb-4 text-zinc-500"
          />

          <p className="text-zinc-400">

            Drop PDFs, Images, Notes or Code.

          </p>

          <p className="mt-2 text-xs text-zinc-500">

            AEGIS will use them as context.

          </p>

        </div>

      </div>

    </div>
  );
}