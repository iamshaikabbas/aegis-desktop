import {
  Copy,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

import { useState } from "react";
import { useApp } from "../../context/AppContext";

interface Props {
  text: string;
}

export default function MessageActions({
  text,
}: Props) {
  const { sendMessage, state } = useApp();

  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  async function regenerate() {
    if (state.loading) return;

    await sendMessage(text);
  }

  return (
    <div className="mt-3 flex items-center gap-2 opacity-0 transition duration-200 group-hover:opacity-100">

      <button
        onClick={copy}
        title="Copy"
        className={`rounded-lg p-2 transition ${
          copied
            ? "bg-emerald-600 text-white"
            : "hover:bg-zinc-700"
        }`}
      >
        <Copy size={15} />
      </button>

      <button
        onClick={regenerate}
        disabled={state.loading}
        title="Regenerate"
        className="rounded-lg p-2 transition hover:bg-zinc-700 disabled:opacity-50"
      >
        <RotateCcw
          size={15}
          className={state.loading ? "animate-spin" : ""}
        />
      </button>

      <button
        onClick={() => {
          setLiked(!liked);
          setDisliked(false);
        }}
        title="Good Response"
        className={`rounded-lg p-2 transition ${
          liked
            ? "bg-emerald-600 text-white"
            : "hover:bg-zinc-700"
        }`}
      >
        <ThumbsUp size={15} />
      </button>

      <button
        onClick={() => {
          setDisliked(!disliked);
          setLiked(false);
        }}
        title="Bad Response"
        className={`rounded-lg p-2 transition ${
          disliked
            ? "bg-red-600 text-white"
            : "hover:bg-zinc-700"
        }`}
      >
        <ThumbsDown size={15} />
      </button>

    </div>
  );
}