import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// @ts-ignore
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface Props {
  language: string;
  code: string;
}

export default function CodeBlock({
  language,
  code,
}: Props) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-zinc-700">

      <div className="flex items-center justify-between border-b border-zinc-700 bg-zinc-900 px-4 py-2">

        <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
          {language}
        </span>

        <button
          onClick={copyCode}
          className="flex items-center gap-2 rounded-md px-3 py-1 text-sm transition hover:bg-zinc-700"
        >
          {copied ? (
            <>
              <Check size={15} />
              Copied
            </>
          ) : (
            <>
              <Copy size={15} />
              Copy
            </>
          )}
        </button>

      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        PreTag="div"
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#0f172a",
          padding: "18px",
          fontSize: "14px",
        }}
      >
        {code}
      </SyntaxHighlighter>

    </div>
  );
}