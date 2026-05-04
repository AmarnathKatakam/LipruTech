import { motion } from "framer-motion";
import { Edit3, RotateCcw } from "lucide-react";
import { chatbotData } from "@/data/chatbotData";
import type { ContactDraft, ContactFlowState } from "@/components/chatbot/types";

type ContactFlowHandlerProps = {
  draft: ContactDraft;
  flowState: ContactFlowState;
  inputValue: string;
  onQuickFill: (value: string) => void;
  onRestart: () => void;
};

const ContactFlowHandler = ({
  draft,
  flowState,
  inputValue,
  onQuickFill,
  onRestart,
}: ContactFlowHandlerProps) => {
  if (flowState.mode === "idle") {
    return null;
  }

  if (flowState.mode === "review") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[22px] border border-slate-200 bg-white/90 p-3 shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Submission review
        </p>
        <div className="mt-2 space-y-2 text-sm text-slate-600">
          <p><span className="font-semibold text-slate-800">Name:</span> {draft.name}</p>
          <p><span className="font-semibold text-slate-800">Email:</span> {draft.email}</p>
          <p><span className="font-semibold text-slate-800">Phone:</span> {draft.phone}</p>
          <p><span className="font-semibold text-slate-800">Service:</span> {draft.service}</p>
          <p><span className="font-semibold text-slate-800">Requirement:</span> {draft.requirement}</p>
        </div>
      </motion.div>
    );
  }

  const activeStep = chatbotData.contactFlow.steps[flowState.stepIndex];
  const activeValue = draft[activeStep.key];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      <div className="rounded-[22px] border border-slate-200 bg-white/85 p-3 shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Contact flow
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              Step {flowState.stepIndex + 1} of {chatbotData.contactFlow.steps.length}: {activeStep.label}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {flowState.editing ? "Editing enabled for your existing details." : activeStep.placeholder}
            </p>
          </div>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>

        {(activeValue || inputValue) && (
          <div className="mt-3 rounded-2xl bg-[#f5f9ff] px-3 py-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 font-medium text-[#145dcc]">
              <Edit3 className="h-3.5 w-3.5" />
              Current answer
            </span>
            <p className="mt-1 break-words">{inputValue || activeValue}</p>
          </div>
        )}
      </div>

      {activeStep.key === "service" && (
        <div className="flex flex-wrap gap-2">
          {chatbotData.services.map((service) => (
            <button
              key={service}
              type="button"
              onClick={() => onQuickFill(service)}
              className="rounded-full border border-[#b9d5ff] bg-[#eef6ff] px-3 py-1.5 text-xs font-semibold text-[#145dcc] transition-colors hover:bg-[#dfefff]"
            >
              {service}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ContactFlowHandler;
