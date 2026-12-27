import { FileText } from "lucide-react";

interface Props {
  filename: string;
  chunks: number;
}

export default function KnowledgeFileCard({
  filename,
  chunks,
}: Props) {
  return (
    <div className="rounded-xl border border-zinc-700 bg-[#181826] p-4">
      <div className="flex items-center gap-3">
        <FileText />

        <div>
          <h4 className="font-medium">
            {filename}
          </h4>

          <p className="text-sm text-zinc-400">
            {chunks} chunks
          </p>
        </div>
      </div>
    </div>
  );
}