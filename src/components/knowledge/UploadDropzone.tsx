import { Upload } from "lucide-react";
import { useRef } from "react";

interface Props {
  onSelect(file: File): void;
}

export default function UploadDropzone({
  onSelect,
}: Props) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        ref={ref}
        hidden
        type="file"
        accept=".pdf,.docx,.txt,.md"
        onChange={(e) => {
          const file = e.target.files?.[0];

          if (file) {
            onSelect(file);
          }
        }}
      />

      <button
        onClick={() => ref.current?.click()}
        className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-600 p-8 transition hover:border-violet-400"
      >
        <Upload size={42} />

        <h3 className="mt-4 text-lg font-semibold">
          Upload Knowledge
        </h3>

        <p className="mt-2 text-sm text-zinc-400">
          PDF • DOCX • TXT • Markdown
        </p>
      </button>
    </>
  );
}