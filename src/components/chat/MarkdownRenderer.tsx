import ReactMarkdown from "react-markdown";
import CodeBlock from "./CodeBlock";

interface Props {
  content: string;
}

export default function MarkdownRenderer({
  content,
}: Props) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-zinc-200 prose-strong:text-white prose-li:text-zinc-200 prose-code:text-violet-300 prose-blockquote:border-violet-500 prose-blockquote:text-zinc-300">
      <ReactMarkdown
        components={{
          code({
            inline,
            className,
            children,
          }: any) {
            const match =
              /language-(\w+)/.exec(className || "");

            if (!inline && match) {
              return (
                <CodeBlock
                  language={match[1]}
                  code={String(children).replace(
                    /\n$/,
                    ""
                  )}
                />
              );
            }

            return (
              <code className="rounded bg-zinc-900 px-1.5 py-1 text-violet-300">
                {children}
              </code>
            );
          },

          table(props) {
            return (
              <div className="overflow-x-auto">
                <table
                  className="min-w-full border border-zinc-700"
                  {...props}
                />
              </div>
            );
          },

          th(props) {
            return (
              <th
                className="border border-zinc-700 bg-zinc-800 px-4 py-2"
                {...props}
              />
            );
          },

          td(props) {
            return (
              <td
                className="border border-zinc-700 px-4 py-2"
                {...props}
              />
            );
          },

          blockquote(props) {
            return (
              <blockquote
                className="border-l-4 border-violet-500 pl-4 italic text-zinc-300"
                {...props}
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}