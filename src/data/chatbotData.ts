import companyData from "@/data/companyData";

// Shared chatbot copy and guided flow steps for the floating assistant.
export const chatbotData = {
  company: {
    name: companyData.shortName,
    contactEmail: companyData.contact.email,
    // OLD LOGIC (kept for reference)
    // contactPhone: "+91 98765 43210",
    contactPhone: companyData.contact.salesPhone,
    logoText: "LP",
    address: `${companyData.contact.addressLine1}, ${companyData.contact.city} ${companyData.contact.postalCode}`,
    hours: companyData.contact.businessHours,
  },
  quickReplies: [
    { id: "about", label: "About Company" },
    { id: "services", label: "Services" },
    { id: "technologies", label: "Technologies" },
    { id: "contact", label: "Contact Us" },
    { id: "help", label: "Help" },
  ],
  services: [
    "ServiceNow Solutions",
    "AWS Services",
    "SAP Solutions",
    "Snowflake Solutions",
    "Web Development",
    "AI/ML Solutions",
    "Cloud Services",
    "Business Consulting",
  ],
  responses: {
    welcome:
      "Hello! I'm the LiPru website assistant. I can share company details, explain services, help you reach the team, or collect your project request right here.",
    about:
      "LiPru helps businesses design, build, and scale modern digital products with a focus on clean execution, dependable delivery, and polished customer experiences.",
    services:
      "Our core services include ServiceNow solutions, AWS services, SAP solutions, Snowflake solutions, web development, mobile app development, AI/ML solutions, cloud services, and business consulting for modern businesses.",
    technologies:
      "We work with technologies across frontend, backend, cloud, data, and enterprise platforms. You can jump straight to the technologies page or open a related service from below.",
    contactDetails: `Here are our direct contact details.\nEmail: ${companyData.contact.email}\nPhone: ${companyData.contact.salesPhone}\nAddress: ${companyData.contact.addressLine1}, ${companyData.contact.city} ${companyData.contact.postalCode}\nHours: ${companyData.contact.businessHours}`,
    help:
      "You can use quick replies, open shortcut pages like About, Services, Technologies, and Contact, or start the contact flow to save your requirement locally in this browser.",
    contactIntro:
      "I'll collect your details step by step. Once you confirm, everything will be saved locally in this browser.",
    fallback:
      "I can help with company info, services, support guidance, or collecting your contact request. Try a quick reply below to continue.",
    success: "Your request has been submitted successfully!",
    restart:
      "We've started a fresh chat. You can pick a quick option or begin the contact flow again whenever you're ready.",
  },
  contactFlow: {
    steps: [
      {
        key: "name",
        label: "Name",
        prompt: "What is your name?",
        placeholder: "Enter your full name",
      },
      {
        key: "email",
        label: "Email",
        prompt: "What is your email?",
        placeholder: "Enter your work email",
      },
      {
        key: "phone",
        label: "Phone Number",
        prompt: "What is your phone number?",
        placeholder: "Enter your phone number",
      },
      {
        key: "service",
        label: "Service",
        prompt: "What service are you interested in?",
        placeholder: "Choose or type a service",
      },
      {
        key: "requirement",
        label: "Requirement",
        prompt: "Describe your requirement",
        placeholder: "Tell us about your project or goal",
      },
    ],
  },
} as const;

export type QuickReplyId = (typeof chatbotData.quickReplies)[number]["id"];
export type ContactStepKey = (typeof chatbotData.contactFlow.steps)[number]["key"];
