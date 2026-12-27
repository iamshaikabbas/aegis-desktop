import {
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  FileCode,
  File,
  X,
} from "lucide-react";

interface Props {
  file: File;
  onRemove(): void;
}

export default function FilePreview({
  file,
  onRemove,
}: Props) {
  function icon() {
    if (file.type.startsWith("image/")) {
      return (
        <ImageIcon
          size={18}
          className="text-violet-400"
        />
      );
    }

    if (file.type === "application/pdf") {
      return (
        <FileText
          size={18}
          className="text-red-400"
        />
      );
    }

    if (
      file.name.endsWith(".csv") ||
      file.name.endsWith(".xlsx")
    ) {
      return (
        <FileSpreadsheet
          size={18}
          className="text-emerald-400"
        />
      );
    }

    if (
      file.name.endsWith(".py") ||
      file.name.endsWith(".cpp") ||
      file.name.endsWith(".ts") ||
      file.name.endsWith(".tsx") ||
      file.name.endsWith(".js")
    ) {
      return (
        <FileCode
          size={18}
          className="text-cyan-400"
        />
      );
    }

    return (
      <File
        size={18}
        className="text-zinc-400"
      />
    );
  }

  function size() {
    const kb = file.size / 1024;

    if (kb < 1024) {
      return `${kb.toFixed(1)} KB`;
    }

    return `${(kb / 1024).toFixed(2)} MB`;
  }

  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-700 bg-[#11111A] p-3">

      <div className="flex items-center gap-3">

        {icon()}

        <div>

          <p className="max-w-[220px] truncate text-sm font-medium">
            {file.name}
          </p>

          <p className="text-xs text-zinc-500">
            {size()}
          </p>

        </div>

      </div>

      <button
        onClick={onRemove}
        className="rounded-lg p-2 transition hover:bg-zinc-800"
      >
        <X size={16} />
      </button>

    </div>
  );
}