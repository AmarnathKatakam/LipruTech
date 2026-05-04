import type { ContactStepKey } from "@/data/chatbotData";

export type MessageSender = "bot" | "user" | "system";

export type ChatAction =
  | { id: "about" | "services" | "contact" | "help"; label: string }
  | { id: "technologies"; label: string }
  | { id: "confirm-contact"; label: string }
  | { id: "edit-contact"; label: string }
  | { id: "restart-chat"; label: string }
  | { id: "go-home"; label: string }
  | { id: "go-about"; label: string }
  | { id: "go-services"; label: string }
  | { id: "go-technologies"; label: string }
  | { id: "go-contact"; label: string }
  | { id: "go-servicenow"; label: string }
  | { id: "service-web"; label: string }
  | { id: "service-ai"; label: string }
  | { id: "service-cloud"; label: string }
  | { id: "service-business"; label: string }
  | { id: "mailto-contact"; label: string }
  | { id: "call-contact"; label: string };

export type ChatMessage = {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  actions?: ChatAction[];
  highlight?: "info" | "success";
};

export type ContactDraft = Record<ContactStepKey, string>;

export type ContactFlowState =
  | { mode: "idle" }
  | { mode: "collecting"; stepIndex: number; editing: boolean }
  | { mode: "review" };

export type PersistedChatState = {
  messages: ChatMessage[];
  draft: ContactDraft;
  flowState: ContactFlowState;
};
