import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Minus, RotateCcw, SendHorizonal, X } from "lucide-react";
import { chatbotData } from "@/data/chatbotData";
import ContactFlowHandler from "@/components/chatbot/ContactFlowHandler";
import MessageBubble from "@/components/chatbot/MessageBubble";
import type { ChatAction, ChatMessage, ContactDraft, ContactFlowState } from "@/components/chatbot/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

type ChatWindowProps = {
  open: boolean;
  messages: ChatMessage[];
  input: string;
  isTyping: boolean;
  flowState: ContactFlowState;
  draft: ContactDraft;
  animatedMessageId: string | null;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onAction: (actionId: ChatAction["id"], label: string) => void;
  onMinimize: () => void;
  onClose: () => void;
  onRestart: () => void;
};

const ChatWindow = ({
  open,
  messages,
  input,
  isTyping,
  flowState,
  draft,
  animatedMessageId,
  onInputChange,
  onSend,
  onAction,
  onMinimize,
  onClose,
  onRestart,
}: ChatWindowProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const viewport = scrollRef.current?.querySelector("[data-radix-scroll-area-viewport]");
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const timeout = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => window.clearTimeout(timeout);
  }, [open, flowState]);

  const quickRepliesVisible = flowState.mode === "idle";
  const placeholder =
    flowState.mode === "collecting"
      ? chatbotData.contactFlow.steps[flowState.stepIndex].placeholder
      : flowState.mode === "review"
        ? "Use Confirm or Edit below"
        : "Type your message here";
  const inputDisabled = flowState.mode === "review";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="flex h-[min(560px,calc(100vh-7rem))] w-[calc(100vw-1.5rem)] max-w-[380px] flex-col overflow-hidden rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,248,255,0.96))] shadow-[0_30px_90px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:h-[min(600px,calc(100vh-8rem))] sm:max-w-[400px]"
        >
          <div className="relative overflow-hidden border-b border-slate-200/80 px-5 pb-4 pt-5">
            <div className="absolute inset-x-10 top-0 h-24 rounded-full bg-[radial-gradient(circle,rgba(80,153,255,0.24),transparent_70%)] blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#0f6fff,#56a7ff)] text-sm font-bold text-white shadow-[0_14px_30px_rgba(15,111,255,0.3)]">
                  {chatbotData.company.logoText}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-slate-900">
                    {chatbotData.company.name} Assistant
                  </h3>
                  <p className="text-sm text-slate-500">{chatbotData.company.subtitle}</p>
                  <p className="mt-1 text-xs font-medium text-[#145dcc]">
                    {chatbotData.company.supportLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onRestart}
                  className="rounded-full bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200"
                  aria-label="Restart chat"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onMinimize}
                  className="rounded-full bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200"
                  aria-label="Minimize chatbot"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200"
                  aria-label="Close chatbot"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <ScrollArea ref={scrollRef} className="min-h-0 flex-1 px-4 py-4">
            <div className="space-y-4 pr-3">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  animateText={message.id === animatedMessageId}
                  onAction={onAction}
                />
              ))}

              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex justify-start"
                  >
                    <div className="rounded-[22px] border border-slate-200 bg-white px-4 py-3 shadow-[0_12px_24px_rgba(15,23,42,0.06)]">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Loader2 className="h-4 w-4 animate-spin text-[#145dcc]" />
                        <div className="flex items-center gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#7db5ff] [animation-delay:-0.24s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#5f9eff] [animation-delay:-0.12s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#3f84ff]" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>

          <div className="border-t border-slate-200/80 bg-white/70 px-4 pb-4 pt-3">
            {quickRepliesVisible && (
              <div className="mb-3 flex flex-wrap gap-2">
                {chatbotData.quickReplies.map((reply) => (
                  <button
                    key={reply.id}
                    type="button"
                    onClick={() => onAction(reply.id, reply.label)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#bad6ff] hover:bg-[#eef6ff] hover:text-[#145dcc]"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>
            )}

            <ContactFlowHandler
              draft={draft}
              flowState={flowState}
              inputValue={input}
              onQuickFill={onInputChange}
              onRestart={onRestart}
            />

            <form
              onSubmit={(event) => {
                event.preventDefault();
                onSend();
              }}
              className="mt-3 flex items-center gap-2"
            >
              <Input
                ref={inputRef}
                value={input}
                onChange={(event) => onInputChange(event.target.value)}
                placeholder={placeholder}
                className="h-12 rounded-[18px] border-slate-200 bg-white text-sm shadow-none focus-visible:ring-[#0f6fff]"
                disabled={inputDisabled}
              />
              <Button
                type="submit"
                size="icon"
                className="h-12 w-12 shrink-0 rounded-[18px] bg-[linear-gradient(135deg,#0f6fff,#48a3ff)] shadow-[0_14px_28px_rgba(15,111,255,0.24)] hover:opacity-95"
                disabled={!input.trim() || inputDisabled}
              >
                <SendHorizonal className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatWindow;
