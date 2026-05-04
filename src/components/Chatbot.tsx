import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { chatbotData } from "@/data/chatbotData";
import ChatbotButton from "@/components/chatbot/ChatbotButton";
import ChatWindow from "@/components/chatbot/ChatWindow";
import type {
  ChatAction,
  ChatMessage,
  ContactDraft,
  ContactFlowState,
  PersistedChatState,
} from "@/components/chatbot/types";

const CHAT_STORAGE_KEY = "lipru-chatbot-state";
const CONTACT_STORAGE_KEY = "lipru-chatbot-submissions";

// Message IDs are lightweight and only need to be unique inside the local chat transcript.
const createMessageId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const createTimestamp = () => new Date().toISOString();

const initialDraft: ContactDraft = {
  name: "",
  email: "",
  phone: "",
  service: "",
  requirement: "",
};

// Quick replies are generated from the shared chatbot content source.
const buildQuickReplyActions = (): ChatAction[] =>
  chatbotData.quickReplies.map((reply) => ({ id: reply.id, label: reply.label }));

const pageShortcutActions: ChatAction[] = [
  { id: "go-about", label: "Open About" },
  { id: "go-services", label: "Open Services" },
  { id: "go-technologies", label: "Open Technologies" },
  { id: "go-contact", label: "Open Contact" },
];

const contactShortcutActions: ChatAction[] = [
  { id: "go-contact", label: "Open Contact Page" },
  { id: "mailto-contact", label: "Email Us" },
  { id: "call-contact", label: "Call Us" },
];

const servicePageActions: ChatAction[] = [
  { id: "go-servicenow", label: "ServiceNow" },
  { id: "service-web", label: "Web Development" },
  { id: "service-ai", label: "AI/ML" },
  { id: "service-cloud", label: "Cloud" },
  { id: "service-business", label: "Consulting" },
  { id: "go-services", label: "All Services" },
];

const createWelcomeMessage = (): ChatMessage => ({
  id: createMessageId(),
  sender: "bot",
  text: chatbotData.responses.welcome,
  timestamp: createTimestamp(),
  actions: buildQuickReplyActions(),
});

const createBotMessage = (
  text: string,
  options?: Partial<Pick<ChatMessage, "actions" | "highlight">>,
): ChatMessage => ({
  id: createMessageId(),
  sender: "bot",
  text,
  timestamp: createTimestamp(),
  ...options,
});

const createUserMessage = (text: string): ChatMessage => ({
  id: createMessageId(),
  sender: "user",
  text,
  timestamp: createTimestamp(),
});

const contactSummaryActions: ChatAction[] = [
  { id: "confirm-contact", label: "Confirm" },
  { id: "edit-contact", label: "Edit" },
];

const serviceActionMap: Record<string, ContactDraft["service"]> = {
  "go-servicenow": "ServiceNow Solutions",
  "service-web": "Web Development",
  "service-ai": "AI/ML Solutions",
  "service-cloud": "Cloud Services",
  "service-business": "Business Consulting",
};

const serviceChipActions: ChatAction[] = [
  { id: "go-servicenow", label: "ServiceNow Solutions" },
  { id: "service-web", label: "Web Development" },
  { id: "service-ai", label: "AI/ML Solutions" },
  { id: "service-cloud", label: "Cloud Services" },
  { id: "service-business", label: "Business Consulting" },
];

const fallbackState = (): PersistedChatState => ({
  messages: [createWelcomeMessage()],
  draft: initialDraft,
  flowState: { mode: "idle" },
});

// Local storage lets the chatbot preserve context across refreshes without backend storage.
const loadPersistedState = (): PersistedChatState => {
  if (typeof window === "undefined") {
    return fallbackState();
  }

  const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
  if (!raw) {
    return fallbackState();
  }

  try {
    const parsed = JSON.parse(raw) as PersistedChatState;
    if (!parsed.messages?.length) {
      return fallbackState();
    }

    return {
      messages: parsed.messages,
      draft: { ...initialDraft, ...parsed.draft },
      flowState: parsed.flowState ?? { mode: "idle" },
    };
  } catch {
    return fallbackState();
  }
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\-\s()]{7,20}$/;

const buildSummaryText = (draft: ContactDraft) =>
  [
    "Please review your details:",
    `Name: ${draft.name}`,
    `Email: ${draft.email}`,
    `Phone: ${draft.phone}`,
    `Service: ${draft.service}`,
    `Requirement: ${draft.requirement}`,
    "",
    "Confirm or edit your request.",
  ].join("\n");

const Chatbot = () => {
  const navigate = useNavigate();
  const persisted = useMemo(loadPersistedState, []);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(persisted.messages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [draft, setDraft] = useState<ContactDraft>(persisted.draft);
  const [flowState, setFlowState] = useState<ContactFlowState>(persisted.flowState);
  const [animatedMessageId, setAnimatedMessageId] = useState<string | null>(null);

  // Persist conversation state after each meaningful chat update.
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const payload: PersistedChatState = { messages, draft, flowState };
    window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(payload));
  }, [draft, flowState, messages]);

  useEffect(() => {
    if (!animatedMessageId) {
      return;
    }

    const timeout = window.setTimeout(() => setAnimatedMessageId(null), 1200);
    return () => window.clearTimeout(timeout);
  }, [animatedMessageId]);

  useEffect(() => {
    if (flowState.mode !== "collecting" || !flowState.editing) {
      return;
    }

    const step = chatbotData.contactFlow.steps[flowState.stepIndex];
    if (draft[step.key]) {
      setInput(draft[step.key]);
    }
  }, [draft, flowState]);

  const appendMessage = (message: ChatMessage) => {
    setMessages((current) => [...current, message]);
    if (message.sender === "bot") {
      setAnimatedMessageId(message.id);
    }
  };

  const queueBotReply = (message: ChatMessage, callback?: () => void) => {
    // A short typing delay makes the assistant feel conversational without slowing it too much.
    setIsTyping(true);
    window.setTimeout(() => {
      setIsTyping(false);
      appendMessage(message);
      callback?.();
    }, 620);
  };

  const resetChat = () => {
    const welcome = createWelcomeMessage();
    const restart = createBotMessage(chatbotData.responses.restart, {
      actions: buildQuickReplyActions(),
    });
    setMessages([welcome, restart]);
    setDraft(initialDraft);
    setFlowState({ mode: "idle" });
    setInput("");
    setAnimatedMessageId(restart.id);
  };

  const startContactFlow = (editing = false) => {
    if (!editing) {
      setDraft(initialDraft);
    }

    setFlowState({ mode: "collecting", stepIndex: 0, editing });
    queueBotReply(createBotMessage(chatbotData.responses.contactIntro), () => {
      queueBotReply(createBotMessage(chatbotData.contactFlow.steps[0].prompt));
    });
  };

  const moveToNextContactStep = (
    nextDraft: ContactDraft,
    nextStepIndex: number,
    editing: boolean,
  ) => {
    if (nextStepIndex >= chatbotData.contactFlow.steps.length) {
      setFlowState({ mode: "review" });
      queueBotReply(
        createBotMessage(buildSummaryText(nextDraft), {
          actions: contactSummaryActions,
        }),
      );
      return;
    }

    setFlowState({ mode: "collecting", stepIndex: nextStepIndex, editing });
    const step = chatbotData.contactFlow.steps[nextStepIndex];
    queueBotReply(
      createBotMessage(step.prompt, {
        actions: step.key === "service" ? serviceChipActions : undefined,
      }),
    );
  };

  const validateContactValue = (stepIndex: number, value: string) => {
    const step = chatbotData.contactFlow.steps[stepIndex];

    if (!value.trim()) {
      return `${step.label} is required. Please enter it to continue.`;
    }

    if (step.key === "email" && !emailPattern.test(value.trim())) {
      return "Please enter a valid email address.";
    }

    if (
      step.key === "phone" &&
      (!phonePattern.test(value.trim()) ||
        value.replace(/\D/g, "").length < 7 ||
        value.replace(/\D/g, "").length > 15)
    ) {
      return "Please enter a valid phone number with 7 to 15 digits.";
    }

    return null;
  };

  const storeContactSubmission = (submission: ContactDraft) => {
    if (typeof window === "undefined") {
      return;
    }

    const current = window.localStorage.getItem(CONTACT_STORAGE_KEY);
    const submissions = current
      ? (JSON.parse(current) as Array<ContactDraft & { submittedAt: string }>)
      : [];

    submissions.push({
      ...submission,
      submittedAt: createTimestamp(),
    });

    window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(submissions));
  };

  const handleCollectingInput = (rawValue: string) => {
    if (flowState.mode !== "collecting") {
      return;
    }

    const value = rawValue.trim();
    const validationError = validateContactValue(flowState.stepIndex, value);
    if (validationError) {
      setInput("");
      queueBotReply(createBotMessage(validationError));
      return;
    }

    const step = chatbotData.contactFlow.steps[flowState.stepIndex];
    const nextDraft = {
      ...draft,
      [step.key]: value,
    };

    setDraft(nextDraft);
    setInput("");
    moveToNextContactStep(nextDraft, flowState.stepIndex + 1, flowState.editing);
  };

  const handleTextIntent = (rawValue: string) => {
    // Intent matching stays intentionally simple because the project uses fixed website intents.
    const normalized = rawValue.toLowerCase();

    if (
      normalized.includes("about") ||
      normalized.includes("company") ||
      normalized.includes("who are you")
    ) {
      queueBotReply(
        createBotMessage(chatbotData.responses.about, {
          actions: pageShortcutActions,
        }),
      );
      return;
    }

    if (
      normalized.includes("service") ||
      normalized.includes("solution") ||
      normalized.includes("offer")
    ) {
      queueBotReply(
        createBotMessage(chatbotData.responses.services, {
          actions: servicePageActions,
        }),
      );
      return;
    }

    if (normalized.includes("technolog")) {
      queueBotReply(
        createBotMessage(chatbotData.responses.technologies, {
          actions: [
            { id: "go-technologies", label: "Open Technologies" },
            { id: "go-services", label: "Open Services" },
            { id: "go-contact", label: "Open Contact" },
          ],
        }),
      );
      return;
    }

    if (
      normalized.includes("contact") ||
      normalized.includes("quote") ||
      normalized.includes("project")
    ) {
      startContactFlow(false);
      return;
    }

    if (normalized.includes("help")) {
      queueBotReply(
        createBotMessage(chatbotData.responses.help, {
          actions: pageShortcutActions,
        }),
      );
      return;
    }

    if (
      normalized.includes("email") ||
      normalized.includes("phone") ||
      normalized.includes("address") ||
      normalized.includes("office")
    ) {
      queueBotReply(
        createBotMessage(chatbotData.responses.contactDetails, {
          actions: contactShortcutActions,
        }),
      );
      return;
    }

    queueBotReply(
      createBotMessage(chatbotData.responses.fallback, {
        actions: buildQuickReplyActions(),
      }),
    );
  };

  const handleAction = (actionId: ChatAction["id"], label: string) => {
    appendMessage(createUserMessage(label));
    setOpen(true);

    if (actionId === "restart-chat") {
      resetChat();
      return;
    }

    if (actionId in serviceActionMap) {
      const service = serviceActionMap[actionId];

      if (flowState.mode === "collecting") {
        setInput(service);
        return;
      }

      if (actionId === "go-servicenow") {
        navigate("/services/servicenow-solutions");
        setOpen(false);
        return;
      }

      if (actionId === "service-web") {
        navigate("/services/web-development");
        setOpen(false);
        return;
      }

      if (actionId === "service-ai") {
        navigate("/services/ai-ml-solutions");
        setOpen(false);
        return;
      }

      if (actionId === "service-cloud") {
        navigate("/services/cloud-services");
        setOpen(false);
        return;
      }

      if (actionId === "service-business") {
        navigate("/services/business-consulting");
        setOpen(false);
        return;
      }

      return;
    }

    if (actionId === "go-home") {
      navigate("/");
      setOpen(false);
      return;
    }

    if (actionId === "go-about") {
      navigate("/about");
      setOpen(false);
      return;
    }

    if (actionId === "go-services") {
      navigate("/services");
      setOpen(false);
      return;
    }

    if (actionId === "go-technologies") {
      navigate("/technologies");
      setOpen(false);
      return;
    }

    if (actionId === "go-contact") {
      navigate("/contact");
      setOpen(false);
      return;
    }

    if (actionId === "mailto-contact") {
      window.location.href = `mailto:${chatbotData.company.contactEmail}`;
      return;
    }

    if (actionId === "call-contact") {
      window.location.href = `tel:${chatbotData.company.contactPhone.replace(/\s+/g, "")}`;
      return;
    }

    if (actionId === "about") {
      queueBotReply(
        createBotMessage(chatbotData.responses.about, {
          actions: pageShortcutActions,
        }),
      );
      return;
    }

    if (actionId === "services") {
      queueBotReply(
        createBotMessage(chatbotData.responses.services, {
          actions: servicePageActions,
        }),
      );
      return;
    }

    if (actionId === "technologies") {
      queueBotReply(
        createBotMessage(chatbotData.responses.technologies, {
          actions: [
            { id: "go-technologies", label: "Open Technologies" },
            { id: "go-services", label: "Open Services" },
            { id: "go-contact", label: "Open Contact" },
          ],
        }),
      );
      return;
    }

    if (actionId === "help") {
      queueBotReply(
        createBotMessage(chatbotData.responses.help, {
          actions: [
            { id: "go-home", label: "Home" },
            { id: "go-about", label: "About" },
            { id: "go-services", label: "Services" },
            { id: "go-technologies", label: "Technologies" },
            { id: "go-contact", label: "Contact" },
          ],
        }),
      );
      return;
    }

    if (actionId === "contact") {
      startContactFlow(false);
      return;
    }

    if (actionId === "edit-contact") {
      setFlowState({ mode: "collecting", stepIndex: 0, editing: true });
      queueBotReply(
        createBotMessage("No problem. Let's update your details from the beginning."),
        () => {
          queueBotReply(createBotMessage(chatbotData.contactFlow.steps[0].prompt));
        },
      );
      return;
    }

    if (actionId === "confirm-contact") {
      storeContactSubmission(draft);
      setFlowState({ mode: "idle" });
      setDraft(initialDraft);
      queueBotReply(
        createBotMessage(chatbotData.responses.success, {
          highlight: "success",
          actions: [
            ...buildQuickReplyActions(),
            { id: "restart-chat", label: "Restart Chat" },
          ],
        }),
      );
    }
  };

  const sendMessage = () => {
    if (flowState.mode === "review") {
      return;
    }

    const value = input.trim();
    if (!value) {
      return;
    }

    appendMessage(createUserMessage(value));

    if (flowState.mode === "collecting") {
      handleCollectingInput(value);
      return;
    }

    setInput("");
    handleTextIntent(value);
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6 lg:bottom-8 lg:right-8">
      {/* Chatbot Shell */}
      <ChatWindow
        open={open}
        messages={messages}
        input={input}
        isTyping={isTyping}
        flowState={flowState}
        draft={draft}
        animatedMessageId={animatedMessageId}
        onInputChange={setInput}
        onSend={sendMessage}
        onAction={handleAction}
        onMinimize={() => setOpen(false)}
        onClose={() => setOpen(false)}
        onRestart={resetChat}
      />
      <ChatbotButton open={open} onClick={() => setOpen((current) => !current)} />
    </div>
  );
};

export default Chatbot;
