import { Database } from "lucide-react";

interface Props {
  documents: number;
}

export default function KnowledgeStats({
  documents,
}: Props) {
  return (
    <div className="rounded-xl border border-zinc-700 bg-[#181826] p-5">
      <div className="flex items-center gap-3">
        <Database />

        <h3 className="font-semibold">
          Knowledge Base
        </h3>
      </div>

      <p className="mt-4 text-3xl font-bold">
        {documents}
      </p>

      <p className="text-zinc-400">
        Indexed Chunks
      </p>
    </div>
  );
}