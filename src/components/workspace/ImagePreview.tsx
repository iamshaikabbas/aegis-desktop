import { Image as ImageIcon } from "lucide-react";

interface Props {
  file: File;
}

export default function ImagePreview({
  file,
}: Props) {
  return (
    <div className="rounded-xl border border-zinc-700 bg-[#181826] p-4">

      <div className="mb-3 flex items-center gap-2">
        <ImageIcon
          size={18}
          className="text-violet-400"
        />

        <h3 className="font-semibold">
          Image Preview
        </h3>
      </div>

      <img
        src={URL.createObjectURL(file)}
        alt={file.name}
        className="max-h-96 w-full rounded-lg object-contain"
      />

    </div>
  );
}