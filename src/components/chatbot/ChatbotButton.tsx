import Lottie from "lottie-react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import chatbotRobot from "@/data/chatbotRobot.json";

type ChatbotButtonProps = {
  open: boolean;
  onClick: () => void;
};

const ChatbotButton = ({ open, onClick }: ChatbotButtonProps) => (
  <motion.button
    type="button"
    onClick={onClick}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    className="relative flex h-[96px] w-[96px] items-center justify-center overflow-visible rounded-full bg-transparent text-white shadow-none"
    aria-label={open ? "Close chatbot" : "Open chatbot"}
  >
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={open ? "close" : "open"}
        initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.7, rotate: 10 }}
        transition={{ duration: 0.18 }}
        className="relative z-10 flex items-center justify-center"
      >
        {open ? (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f6fff,#48a3ff)] shadow-[0_18px_45px_rgba(18,98,234,0.35)]">
            <X className="h-6 w-6" />
          </span>
        ) : (
          <div
            className="h-[96px] w-[96px] drop-shadow-[0_18px_32px_rgba(91,77,255,0.18)]"
            style={{ filter: "hue-rotate(14deg) saturate(1.25) brightness(1.02)" }}
          >
            <Lottie animationData={chatbotRobot} loop autoplay className="h-full w-full scale-[2.08]" />
          </div>
        )}
      </motion.span>
    </AnimatePresence>
  </motion.button>
);

export default ChatbotButton;
