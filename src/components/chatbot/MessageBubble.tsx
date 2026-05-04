import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CheckCircle2, User2 } from "lucide-react";
import type { ChatAction, ChatMessage } from "@/components/chatbot/types";

type MessageBubbleProps = {
  message: ChatMessage;
  animateText: boolean;
  onAction: (actionId: ChatAction["id"], label: string) => void;
};

const formatTime = (timestamp: string) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const MessageBubble = ({ message, animateText, onAction }: MessageBubbleProps) => {
  const [visibleText, setVisibleText] = useState(animateText ? "" : message.text);

  useEffect(() => {
    if (!animateText) {
      setVisibleText(message.text);
      return;
    }

    let index = 0;
    setVisibleText("");
    const interval = window.setInterval(() => {
      index += 1;
      setVisibleText(message.text.slice(0, index));
      if (index >= message.text.length) {
        window.clearInterval(interval);
      }
    }, 12);

    return () => window.clearInterval(interval);
  }, [animateText, message.text]);

  const bubbleClasses = useMemo(() => {
    if (message.sender === "user") {
      return "bg-[linear-gradient(135deg,#0f6fff,#3291ff)] text-white shadow-[0_14px_35px_rgba(15,111,255,0.26)]";
    }

    if (message.highlight === "success") {
      return "border border-emerald-200 bg-emerald-50 text-emerald-900 shadow-[0_12px_28px_rgba(16,185,129,0.12)]";
    }

    return "border border-slate-200/80 bg-white text-slate-800 shadow-[0_16px_34px_rgba(15,23,42,0.08)]";
  }, [message.highlight, message.sender]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
    >
      <div className={`max-w-[88%] rounded-[24px] px-4 py-3 ${bubbleClasses}`}>
        <div className="flex items-start gap-2.5">
          <span
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              message.sender === "user"
                ? "bg-white/15 text-white"
                : message.highlight === "success"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-[#0f6fff]"
            }`}
          >
            {message.sender === "user" ? (
              <User2 className="h-4 w-4" />
            ) : message.highlight === "success" ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Bot className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="whitespace-pre-line text-sm leading-6">{visibleText}</p>

            <AnimatePresence>
              {message.actions && message.actions.length > 0 && visibleText === message.text && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {message.actions.map((action) => (
                    <button
                      key={`${message.id}-${action.id}`}
                      type="button"
                      onClick={() => onAction(action.id, action.label)}
                      className="rounded-full border border-[#b9d5ff] bg-[#eef6ff] px-3 py-1.5 text-xs font-semibold text-[#145dcc] transition-colors hover:bg-[#dfefff]"
                    >
                      {action.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <p
              className={`mt-2 text-[11px] ${
                message.sender === "user" ? "text-white/75" : "text-slate-400"
              }`}
            >
              {formatTime(message.timestamp)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
