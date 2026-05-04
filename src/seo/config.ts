import companyData from "@/data/companyData";
import { getServiceBySlug, primaryServices, slugify } from "@/data/siteContent";

// Global SEO defaults and business identity shared by all routes.
export const siteConfig = {
  siteName: "Lipru Technologies",
  shortName: "Lipru",
  titleTemplate: `%s | Lipru Technologies`,
  defaultTitle: "Lipru Technologies",
  defaultDescription:
    "Lipru Technologies is a software development company in India offering web development, mobile app development, AI solutions, and scalable IT services.",
  siteUrl: import.meta.env.VITE_SITE_URL || companyData.seo.siteUrl,
  defaultImage: companyData.seo.defaultImage,
  locale: "en_US",
  twitterCard: "summary_large_image",
  robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  themeColor: "#5b4dff",
  contactEmail: companyData.contact.email,
  contactPhone: companyData.contact.salesPhone,
  address: {
    streetAddress: companyData.contact.addressLine1,
    addressLocality: companyData.contact.city,
    addressRegion: companyData.contact.region,
    postalCode: companyData.contact.postalCode,
    addressCountry: "IN",
  },
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type SEOConfig = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  robots?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schema?: Array<Record<string, unknown>>;
};

// Helper keeps canonical URLs and schema links consistent across the app.
const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${siteConfig.siteUrl}${path}`;

// Structured data builders
export const buildBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const buildOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.siteName,
  url: siteConfig.siteUrl,
  logo: absoluteUrl(siteConfig.defaultImage),
  email: siteConfig.contactEmail,
  telephone: siteConfig.contactPhone,
  description: siteConfig.defaultDescription,
  address: {
    "@type": "PostalAddress",
    ...siteConfig.address,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.contactEmail,
    telephone: siteConfig.contactPhone,
    availableLanguage: ["English"],
    areaServed: "Worldwide",
  },
});

export const buildWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.siteName,
  url: siteConfig.siteUrl,
  description: siteConfig.defaultDescription,
  publisher: {
    "@type": "Organization",
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
  },
});

export const buildFaqSchema = (
  faqs: Array<{ question: string; answer: string }>
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const buildServiceSchema = (slug: string) => {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.siteName,
      url: siteConfig.siteUrl,
    },
    areaServed: "Worldwide",
    audience: {
      "@type": "BusinessAudience",
      audienceType: service.industries.join(", "),
    },
    url: absoluteUrl(`/services/${slug}`),
  };
};

// Breadcrumbs
export const defaultBreadcrumbs = {
  home: [{ name: "Home", path: "/" }],
  about: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ],
  services: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ],
  technologies: [
    { name: "Home", path: "/" },
    { name: "Technologies", path: "/technologies" },
  ],
  contact: [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ],
  privacy: [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ],
  terms: [
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
  ],
};

// SEO Routes
export const seoRoutes = {
  home: {
    title: "Lipru Technologies | Software Development Company in India",
    description:
      "Lipru Technologies is a software development company in India offering web development, mobile app development, AI solutions, and scalable IT services.",
    path: "/",
    breadcrumbs: defaultBreadcrumbs.home,
    schema: [buildFaqSchema(companyData.faqs)],
  },
  about: {
    title: "About Lipru Technologies",
    description:
      "Learn how Lipru Technologies delivers software development, web solutions, AI innovation, and scalable digital services.",
    path: "/about",
    breadcrumbs: defaultBreadcrumbs.about,
  },
  services: {
    title: "Services | Lipru Technologies",
    description:
      "Explore software development, web development, cloud solutions, and AI services tailored for business growth.",
    path: "/services",
    breadcrumbs: defaultBreadcrumbs.services,
  },
  technologies: {
    title: "Technologies | Lipru Technologies",
    description:
      "Discover the modern tech stack used by Lipru Technologies including cloud, DevOps, and AI.",
    path: "/technologies",
    breadcrumbs: defaultBreadcrumbs.technologies,
  },
  contact: {
    title: "Contact Lipru Technologies",
    description:
      "Contact Lipru Technologies for software development, web services, mobile apps, and AI solutions.",
    path: "/contact",
    breadcrumbs: defaultBreadcrumbs.contact,
  },
  privacy: {
    title: "Privacy Policy | Lipru Technologies",
    description:
      "Read the privacy policy of Lipru Technologies.",
    path: "/privacy",
    breadcrumbs: defaultBreadcrumbs.privacy,
  },
  terms: {
    title: "Terms & Conditions | Lipru Technologies",
    description:
      "Review the terms and conditions of Lipru Technologies.",
    path: "/terms",
    breadcrumbs: defaultBreadcrumbs.terms,
  },
};

export const getServiceSeo = (slug: string): SEOConfig | null => {
  const service = getServiceBySlug(slug);
  if (!service) {
    return null;
  }

  const schema = buildServiceSchema(slug);

  return {
    title: `${service.title} | Lipru Technologies`,
    description: service.description,
    path: `/services/${slug}`,
    breadcrumbs: [
      ...defaultBreadcrumbs.services,
      { name: service.title, path: `/services/${slug}` },
    ],
    schema: schema ? [schema] : [],
  };
};

// Sitemap
export const sitemapEntries = [
  "/",
  "/about",
  "/services",
  "/technologies",
  "/contact",
  "/privacy",
  "/terms",
  ...primaryServices.map((service) => `/services/${slugify(service.title)}`),
];
