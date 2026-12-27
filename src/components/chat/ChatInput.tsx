import { useRef, useState } from "react";
import {
  SendHorizontal,
  Paperclip,
  Globe,
  Mic,
  Square,
} from "lucide-react";

import { useApp } from "../../context/AppContext";
import FilePreview from "./FilePreview";

export default function ChatInput() {
  const {
    sendMessage,
    stopGeneration,
    state,
  } = useApp();

  const loading = state.loading;
  const generating = state.generating;

  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const fileInput = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;

    setFiles((prev) => [
      ...prev,
      ...Array.from(list),
    ]);
  }

  function removeFile(index: number) {
    setFiles((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  async function submit() {
    if (
      !message.trim() &&
      files.length === 0
    )
      return;

    let prompt = message;

    if (files.length > 0) {
      prompt +=
        "\n\nAttached Files:\n" +
        files
          .map((f) => `• ${f.name}`)
          .join("\n");
    }

    setMessage("");
    setFiles([]);

    await sendMessage(prompt);
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() =>
        setDragging(false)
      }
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        addFiles(e.dataTransfer.files);
      }}
      className={`border-t border-zinc-800 px-6 py-5 transition ${
        dragging
          ? "bg-violet-900/20"
          : "bg-[#11111A]"
      }`}
    >
      <div className="rounded-2xl border border-violet-700/30 bg-[#181826]">

        <input
          ref={fileInput}
          hidden
          multiple
          type="file"
          accept=".pdf,.txt,.md,.csv,.xlsx,.doc,.docx,.png,.jpg,.jpeg,.gif"
          onChange={(e) =>
            addFiles(e.target.files)
          }
        />

        {files.length > 0 && (
          <div className="space-y-2 border-b border-zinc-800 p-4">
            {files.map((file, index) => (
              <FilePreview
                key={index}
                file={file}
                onRemove={() =>
                  removeFile(index)
                }
              />
            ))}
          </div>
        )}

        <textarea
          rows={2}
          value={message}
          disabled={loading}
          placeholder={
            dragging
              ? "Drop files here..."
              : "Ask AEGIS anything..."
          }
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              submit();
            }
          }}
          className="min-h-[70px] w-full resize-none bg-transparent px-5 pt-4 text-white outline-none placeholder:text-zinc-500"
        />

        <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">

          <div className="flex items-center gap-2">

            <button
              onClick={() =>
                fileInput.current?.click()
              }
              className="rounded-lg p-2 transition hover:bg-zinc-700"
            >
              <Paperclip size={18} />
            </button>

            <button className="rounded-lg p-2 transition hover:bg-zinc-700">
              <Globe size={18} />
            </button>

            <button className="rounded-lg p-2 transition hover:bg-zinc-700">
              <Mic size={18} />
            </button>

          </div>

          {generating ? (
            <button
              onClick={stopGeneration}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2 transition hover:bg-red-500"
            >
              <Square size={16} />
              Stop
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2 transition hover:bg-violet-500"
            >
              <SendHorizontal size={18} />
              Send
            </button>
          )}

        </div>

      </div>
    </div>
  );
}