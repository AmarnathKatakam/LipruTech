import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  Cloud,
  CloudCog,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers3,
  Lock,
  Network,
  SearchCheck,
  Server,
  Settings,
  Shield,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

// Shared content models keep service and technology pages consistent.
export type ServiceDetail = {
  title: string;
  icon: typeof Zap;
  description: string;
  intro: string;
  overview: string[];
  offerings: string[];
  outcomes: string[];
  industries: string[];
};

export type TechnologyItem = {
  name: string;
  category: "Frontend" | "Backend" | "Cloud" | "Tools" | "Data" | "AI/ML";
  color: string;
  short: string;
  description: string;
  useCases: string[];
  logo?: string;
};

// Primary services power the homepage, services listing, detail pages, and footer links.
export const primaryServices: ServiceDetail[] = [
  {
    title: "ServiceNow Solutions",
    icon: Zap,
    description: "End-to-end ServiceNow consulting, implementation, integration, and managed support.",
    intro: "We help enterprises design, deploy, and optimize ServiceNow platforms that connect teams, automate workflows, and improve service delivery at scale.",
    overview: [
      "Platform implementation for ITSM, ITOM, HRSD, CSM, and custom workflows.",
      "Roadmap planning, governance, platform cleanup, and process redesign.",
      "Integration with enterprise systems, identity tools, and reporting platforms.",
    ],
    offerings: [
      "ServiceNow implementation and module rollout",
      "Platform health checks and optimization",
      "Custom app and workflow development",
      "Integrations with ERP, CRM, and HR systems",
      "Managed support, upgrades, and release governance",
    ],
    outcomes: [
      "Faster incident and request resolution",
      "Better visibility across operations and support teams",
      "Reduced manual effort through workflow automation",
    ],
    industries: ["Banking", "Healthcare", "Telecom", "Retail", "Manufacturing"],
  },
  {
    title: "AWS Services",
    icon: CloudCog,
    description: "Architecture, migration, DevOps, and managed support across core AWS workloads.",
    intro: "We help teams design, modernize, and operate AWS environments that are secure, scalable, and built for long-term delivery speed.",
    overview: [
      "Cloud architecture planning for greenfield builds, migration, and hybrid environments.",
      "DevOps pipelines, infrastructure automation, and operational monitoring for AWS workloads.",
      "Security, resilience, performance, and cost optimization embedded into delivery decisions.",
    ],
    offerings: [
      "AWS environment setup and landing zone planning",
      "Migration of applications and infrastructure to AWS",
      "CI/CD, infrastructure as code, and DevOps automation",
      "Monitoring, backup, security, and access management",
      "Managed optimization and ongoing cloud support",
    ],
    outcomes: [
      "More reliable and scalable cloud infrastructure",
      "Faster releases with stronger deployment automation",
      "Better cost visibility and operational governance",
    ],
    industries: ["SaaS", "Finance", "Healthcare", "Retail", "Enterprise IT"],
  },
  {
    title: "SAP Solutions",
    icon: Settings,
    description: "Implementation, integration, support, and process optimization across SAP landscapes.",
    intro: "We support organizations using SAP to streamline core business operations, connect enterprise systems, and improve reporting across finance, supply chain, and operations.",
    overview: [
      "Advisory and delivery support for SAP-led transformation and process modernization.",
      "Integration planning between SAP platforms and surrounding enterprise applications.",
      "Operational support focused on business continuity, data quality, and workflow efficiency.",
    ],
    offerings: [
      "SAP implementation support and module alignment",
      "Business process mapping and optimization",
      "Integration with CRM, HR, finance, and reporting systems",
      "Data migration coordination and validation support",
      "Ongoing enhancement, support, and platform governance",
    ],
    outcomes: [
      "Better consistency across business operations",
      "Improved visibility into finance and process performance",
      "Stronger alignment between systems and business workflows",
    ],
    industries: ["Manufacturing", "Retail", "Logistics", "Finance", "Enterprise Operations"],
  },
  {
    title: "Snowflake Solutions",
    icon: Database,
    description: "Modern data cloud services for warehousing, analytics, reporting, and governed data sharing.",
    intro: "We help businesses build Snowflake-based data platforms that make analytics faster, data pipelines cleaner, and decision-making more reliable.",
    overview: [
      "Data platform design for analytics, centralized reporting, and scalable warehousing.",
      "Pipeline, transformation, and governance practices aligned with business reporting needs.",
      "Enablement for BI, data sharing, and performance tuning across growing data estates.",
    ],
    offerings: [
      "Snowflake warehouse setup and architecture design",
      "Data ingestion, transformation, and modeling workflows",
      "Dashboard and BI platform integration",
      "Performance tuning, access control, and governance support",
      "Ongoing analytics platform optimization",
    ],
    outcomes: [
      "Faster reporting and analytics across teams",
      "Cleaner, more trusted business data pipelines",
      "Improved governance for shared enterprise data",
    ],
    industries: ["Finance", "Retail", "Healthcare", "Logistics", "Data-Driven Enterprises"],
  },
  {
    title: "Web Development",
    icon: Code2,
    description: "Responsive, scalable web products built for performance, maintainability, and growth.",
    intro: "We build modern websites, portals, dashboards, and enterprise applications with a strong focus on usability, reliability, and business impact.",
    overview: [
      "Frontend and backend engineering for customer-facing and internal platforms.",
      "API-first architecture with scalable deployment patterns.",
      "Performance, security, accessibility, and maintainability built in from the start.",
    ],
    offerings: [
      "Corporate websites and landing pages",
      "Business portals and self-service applications",
      "Admin dashboards and reporting systems",
      "Custom frontend and backend development",
      "Application modernization and feature enhancement",
    ],
    outcomes: [
      "Consistent experience across desktop and mobile",
      "Improved page speed and application reliability",
      "Faster product delivery with reusable components",
    ],
    industries: ["Technology", "Education", "Healthcare", "Finance", "Professional Services"],
  },
  {
    title: "AI/ML Solutions",
    icon: Brain,
    description: "Applied AI, machine learning, and intelligent automation tailored to business workflows.",
    intro: "We turn business data into practical AI solutions that improve decisions, automate operations, and unlock new digital capabilities.",
    overview: [
      "Use-case discovery and model strategy aligned to measurable business value.",
      "Data pipelines, experimentation, deployment, and monitoring support.",
      "AI features embedded into products, operations, and customer experiences.",
    ],
    offerings: [
      "Predictive analytics and forecasting",
      "NLP and document intelligence",
      "Recommendation engines and intelligent assistants",
      "Computer vision and classification workflows",
      "MLOps enablement and model lifecycle support",
    ],
    outcomes: [
      "Smarter decision-making with data-driven insights",
      "Reduced manual processing time",
      "Improved accuracy in repetitive, high-volume workflows",
    ],
    industries: ["Retail", "Logistics", "Healthcare", "SaaS", "Operations"],
  },
  {
    title: "Cloud Services",
    icon: Cloud,
    description: "Cloud architecture, migration, DevOps, and platform operations across leading providers.",
    intro: "We design and support resilient cloud environments that improve scalability, speed up delivery, and strengthen operational control.",
    overview: [
      "Cloud-native and hybrid-cloud architectures across AWS, Azure, and related ecosystems.",
      "Infrastructure automation, deployment pipelines, and observability setup.",
      "Security, cost optimization, backup planning, and operational readiness.",
    ],
    offerings: [
      "Cloud migration and environment setup",
      "Infrastructure as code and CI/CD pipelines",
      "Containerization and orchestration support",
      "Monitoring, alerting, and incident readiness",
      "Cost review and cloud governance practices",
    ],
    outcomes: [
      "Faster deployment cycles and better release confidence",
      "More scalable infrastructure for business growth",
      "Improved visibility, uptime, and cloud cost control",
    ],
    industries: ["SaaS", "FinTech", "Healthcare", "Media", "Enterprise IT"],
  },
  {
    title: "Business Consulting",
    icon: Briefcase,
    description: "Business process improvement, transformation planning, and advisory services for growth.",
    intro: "We work with leadership teams to align operations, technology, and customer experience around practical transformation goals.",
    overview: [
      "Consulting support across process design, operating models, and execution planning.",
      "A business-first approach that connects strategy to delivery and measurable outcomes.",
      "Cross-functional recommendations spanning people, processes, and platforms.",
    ],
    offerings: [
      "Process assessment and optimization",
      "Digital transformation advisory",
      "Business analysis and documentation",
      "Change planning and stakeholder alignment",
      "Service operations and delivery model consulting",
    ],
    outcomes: [
      "Clearer operating processes and ownership",
      "Reduced friction across teams and customer journeys",
      "Better readiness for transformation programs",
    ],
    industries: ["Professional Services", "IT Services", "Operations", "Healthcare", "Enterprise Support"],
  },
];

// Category groups shape the Services page layout without duplicating service definitions.
export const serviceCategories = [
  {
    id: "servicenow",
    icon: Zap,
    label: "ServiceNow",
    tag: "Certified Partner",
    desc: "Enterprise-grade ServiceNow solutions for modern businesses.",
    services: primaryServices
      .filter((service) => service.title === "ServiceNow Solutions")
      .map((service) => ({
        icon: Settings,
        title: service.title,
        desc: service.description,
        path: "/services/servicenow-solutions",
      })),
  },
  {
    id: "aws",
    icon: CloudCog,
    label: "AWS",
    tag: "CLOUD PLATFORM",
    desc: "AWS consulting, migration, DevOps, and managed cloud delivery for modern teams.",
    services: primaryServices
      .filter((service) => service.title === "AWS Services")
      .map((service) => ({
        icon: Cloud,
        title: service.title,
        desc: service.description,
        path: `/services/${slugify(service.title)}`,
      })),
  },
  {
    id: "sap",
    icon: Settings,
    label: "SAP",
    tag: "ENTERPRISE PLATFORM",
    desc: "SAP implementation, integration, and optimization support for business-critical operations.",
    services: primaryServices
      .filter((service) => service.title === "SAP Solutions")
      .map((service) => ({
        icon: Briefcase,
        title: service.title,
        desc: service.description,
        path: `/services/${slugify(service.title)}`,
      })),
  },
  {
    id: "snowflake",
    icon: Database,
    label: "Snowflake",
    tag: "DATA PLATFORM",
    desc: "Snowflake data engineering and analytics services for scalable reporting and governance.",
    services: primaryServices
      .filter((service) => service.title === "Snowflake Solutions")
      .map((service) => ({
        icon: Sparkles,
        title: service.title,
        desc: service.description,
        path: `/services/${slugify(service.title)}`,
      })),
  },
  {
    id: "it",
    icon: Code2,
    label: "IT Services",
    tag: "TECHNOLOGY",
    desc: "Full-spectrum technology solutions for modern digital products and platforms.",
    services: primaryServices
      .filter((service) =>
        ["Web Development", "AI/ML Solutions", "Cloud Services"].includes(service.title),
      )
      .map((service) => ({
        icon:
          service.title === "Web Development"
            ? Server
            : service.title === "AI/ML Solutions"
              ? Brain
              : CloudCog,
        title: service.title,
        desc: service.description,
        path: `/services/${slugify(service.title)}`,
      })),
  },
  {
    id: "business",
    icon: Users,
    label: "Business Services",
    tag: "BUSINESS",
    desc: "Strategic consulting and operational support to help teams execute with confidence.",
    services: primaryServices
      .filter((service) => service.title === "Business Consulting")
      .map((service) => ({
        icon: BarChart3,
        title: service.title,
        desc: service.description,
        path: `/services/${slugify(service.title)}`,
      })),
  },
];

export const technologyFilters = ["All", "Frontend", "Backend", "Cloud", "Tools", "Data", "AI/ML"] as const;

// Technology cards support both the homepage visuals and the dedicated technologies page.
export const technologyItems: TechnologyItem[] = [
  {
    name: "React",
    category: "Frontend",
    color: "from-accent to-primary",
    short: "RE",
    description: "Component-driven frontend library for fast, interactive web applications.",
    useCases: ["Portals", "Dashboards", "Marketing sites"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    color: "from-accent to-neon",
    short: "TS",
    description: "Strongly typed JavaScript for safer, more maintainable product development.",
    useCases: ["Frontend apps", "Node services", "Shared libraries"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "Next.js",
    category: "Frontend",
    color: "from-primary to-accent",
    short: "NX",
    description: "Full-stack React framework for SEO-friendly, performant web experiences.",
    useCases: ["Corporate websites", "App shells", "Hybrid rendering"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    color: "from-neon to-accent",
    short: "TW",
    description: "Utility-first styling system for rapid, consistent UI delivery.",
    useCases: ["Design systems", "Responsive layouts", "Admin apps"],
    logo: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "Python",
    category: "Backend",
    color: "from-neon to-accent",
    short: "PY",
    description: "Versatile language used for APIs, automation, analytics, and AI workloads.",
    useCases: ["APIs", "Automation", "ML pipelines"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    category: "Backend",
    color: "from-primary to-glow",
    short: "JV",
    description: "Enterprise-grade backend platform for secure, scalable business systems.",
    useCases: ["Microservices", "Enterprise apps", "Integrations"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "Node.js",
    category: "Backend",
    color: "from-neon to-primary",
    short: "ND",
    description: "Event-driven runtime for APIs, real-time apps, and service layers.",
    useCases: ["REST APIs", "Realtime apps", "BFF services"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: ".NET",
    category: "Backend",
    color: "from-primary to-accent",
    short: "DN",
    description: "Robust Microsoft ecosystem for enterprise software and service backends.",
    useCases: ["Business apps", "APIs", "Internal systems"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg",
  },
  {
    name: "PostgreSQL",
    category: "Data",
    color: "from-accent to-primary",
    short: "PG",
    description: "Reliable relational database for transactional systems and reporting.",
    useCases: ["Transactional data", "Reporting", "Platform storage"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MongoDB",
    category: "Data",
    color: "from-neon to-primary",
    short: "MG",
    description: "Flexible document database suited to modern apps and evolving schemas.",
    useCases: ["Content models", "Rapid iteration", "Event storage"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Redis",
    category: "Data",
    color: "from-primary to-accent",
    short: "RD",
    description: "In-memory data store used for caching, queues, and fast session access.",
    useCases: ["Caching", "Queues", "Session storage"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  {
    name: "AWS",
    category: "Cloud",
    color: "from-accent to-neon",
    short: "AW",
    description: "Cloud platform for scalable infrastructure, application hosting, and managed services.",
    useCases: ["Compute", "Storage", "Cloud-native apps"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  {
    name: "Azure",
    category: "Cloud",
    color: "from-accent to-primary",
    short: "AZ",
    description: "Microsoft cloud ecosystem for enterprise hosting, identity, and data services.",
    useCases: ["Enterprise cloud", "Identity", "Data services"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
  },
  {
    name: "Docker",
    category: "Tools",
    color: "from-accent to-primary",
    short: "DK",
    description: "Container platform for portable deployments and consistent local environments.",
    useCases: ["Containers", "Local dev", "Deployment packaging"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Kubernetes",
    category: "Tools",
    color: "from-primary to-accent",
    short: "KB",
    description: "Container orchestration platform for scaling and operating distributed workloads.",
    useCases: ["Orchestration", "Scaling", "Cluster operations"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  },
  {
    name: "GitHub Actions",
    category: "Tools",
    color: "from-primary to-neon",
    short: "GA",
    description: "Automation platform for CI/CD, checks, releases, and engineering workflows.",
    useCases: ["CI/CD", "Checks", "Release automation"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "ServiceNow",
    category: "Tools",
    color: "from-primary to-neon",
    short: "SN",
    description: "Digital workflow platform for IT operations, employee services, and customer support.",
    useCases: ["ITSM", "Workflow automation", "Enterprise operations"],
    logo: "https://www.vectorlogo.zone/logos/servicenow/servicenow-icon.svg",
  },
  {
    name: "TensorFlow",
    category: "AI/ML",
    color: "from-glow to-neon",
    short: "TF",
    description: "Machine learning framework for model training and production inference.",
    useCases: ["Model training", "Prediction services", "Deep learning"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  },
  {
    name: "OpenCV",
    category: "AI/ML",
    color: "from-neon to-accent",
    short: "CV",
    description: "Computer vision toolkit for image processing and visual intelligence.",
    useCases: ["Image analysis", "Detection", "Vision pipelines"],
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  {
  name: "LangChain",
  category: "AI/ML",
  color: "from-accent to-primary",
  short: "LC",
  description: "Framework for orchestrating LLM-based workflows and retrieval pipelines.",
  useCases: ["Assistants", "RAG", "Workflow orchestration"],
  logo: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/langchain.png",
},
];

// Reusable lightweight site content for navigation, tickers, and marketing sections.
export const homeTechTicker = [
  "Python",
  "Java",
  "React",
  "Node.js",
  "AWS",
  "Azure",
  "ServiceNow",
  "Docker",
  "Kubernetes",
  "TypeScript",
];

export const footerServiceLinks = primaryServices.map((service) => ({
  label: service.title,
  path: `/services/${slugify(service.title)}`,
}));

export const footerLegalLinks = [
  { label: "Privacy", path: "/privacy" },
  { label: "Terms", path: "/terms" },
];

export const platformHighlights = [
  { label: "ServiceNow", icon: Workflow },
  { label: "Cloud", icon: Cloud },
  { label: "AI/ML", icon: Bot },
  { label: "Security", icon: Shield },
];

export const technologyCapabilities = [
  { icon: Layers3, title: "Frontend Engineering", text: "Responsive, accessible interfaces for portals, dashboards, and modern web applications." },
  { icon: Server, title: "Backend Systems", text: "Scalable APIs, integrations, and service layers built for reliability and maintainability." },
  { icon: Database, title: "Data Platforms", text: "Structured and flexible data foundations for analytics, reporting, and operational systems." },
  { icon: CloudCog, title: "Cloud & DevOps", text: "Deployment automation, observability, and infrastructure designed for growth." },
];

export const servicePageIcons = [Workflow, GitBranch, SearchCheck, ArrowUpRight, Network, Globe, Lock, Wrench];

// Slugs are derived from titles so content can stay human-readable in the source data.
export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getServiceBySlug(slug: string) {
  return primaryServices.find((service) => slugify(service.title) === slug);
}