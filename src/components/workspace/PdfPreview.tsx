import { FileText } from "lucide-react";

interface Props {
  file: File;
}

export default function PdfPreview({
  file,
}: Props) {
  return (
    <div className="rounded-xl border border-zinc-700 bg-[#181826] p-4">

      <div className="mb-4 flex items-center gap-2">
        <FileText
          size={18}
          className="text-red-400"
        />

        <h3 className="font-semibold">
          PDF Preview
        </h3>
      </div>

      <iframe
        src={URL.createObjectURL(file)}
        className="h-[700px] w-full rounded-lg"
      />

    </div>
  );
}