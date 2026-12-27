import { Bot, User } from "lucide-react";

import type { Message } from "../../types/session";
import MarkdownRenderer from "./MarkdownRenderer";
import MessageActions from "./MessageActions";

interface Props {
  message: Message;
}

export default function MessageBubble({
  message,
}: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`group mb-6 flex items-start gap-4 ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >
      {/* Avatar */}

      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-violet-600"
            : "border border-zinc-700 bg-[#181826]"
        }`}
      >
        {isUser ? (
          <User size={18} />
        ) : (
          <Bot size={18} />
        )}
      </div>

      {/* Message */}

      <div className="max-w-4xl flex-1">

        <div
          className={`overflow-hidden rounded-2xl shadow-lg ${
            isUser
              ? "bg-violet-600 text-white"
              : "border border-zinc-700 bg-[#181826] text-zinc-100"
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap px-5 py-4 leading-7">
              {message.content}
            </div>
          ) : (
            <div className="px-5 py-4">
              <MarkdownRenderer
                content={message.content}
              />
            </div>
          )}
        </div>

        {!isUser && (
          <MessageActions
            text={message.content}
          />
        )}

      </div>
    </div>
  );
}