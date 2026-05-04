import { useEffect } from "react";
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  siteConfig,
  type SEOConfig,
} from "@/seo/config";

const MANAGED_ATTR = "data-seo-managed";

// Upserts prevent duplicate tags when routes update document head metadata.
const upsertMetaTag = (
  selector: string,
  attribute: "name" | "property",
  key: string,
  content: string,
) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    element.setAttribute(MANAGED_ATTR, "true");
    document.head.appendChild(element);
  }
  element.content = content;
};

const upsertLinkTag = (selector: string, rel: string, href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    element.setAttribute(MANAGED_ATTR, "true");
    document.head.appendChild(element);
  }
  element.href = href;
};

const upsertJsonLd = (id: string, value: Record<string, unknown>) => {
  const selector = `script[type="application/ld+json"][data-seo-id="${id}"]`;
  let element = document.head.querySelector<HTMLScriptElement>(selector);
  if (!element) {
    element = document.createElement("script");
    element.type = "application/ld+json";
    element.setAttribute("data-seo-id", id);
    element.setAttribute(MANAGED_ATTR, "true");
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(value);
};

const buildAbsoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${siteConfig.siteUrl}${path}`;

const SEO = ({
  title,
  description,
  path,
  image = siteConfig.defaultImage,
  type = "website",
  robots = siteConfig.robots,
  noindex = false,
  breadcrumbs = [],
  schema = [],
}: SEOConfig) => {
  useEffect(() => {
    // Each route refreshes page-level metadata, social tags, canonical tags, and schema.
    const resolvedRobots = noindex ? "noindex,nofollow" : robots;
    const absoluteUrl = buildAbsoluteUrl(path);
    const absoluteImage = buildAbsoluteUrl(image);
    const normalizedTitle = title.trim();
    const fullTitle = normalizedTitle
      ? siteConfig.titleTemplate.replace("%s", normalizedTitle).replace(/\s{2,}/g, " ").trim()
      : siteConfig.defaultTitle;
    const googleSiteVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;

    document.documentElement.lang = "en";
    document.title = fullTitle;

    upsertMetaTag('meta[name="description"]', "name", "description", description);
    upsertMetaTag('meta[name="robots"]', "name", "robots", resolvedRobots);
    upsertMetaTag('meta[name="author"]', "name", "author", siteConfig.siteName);
    upsertMetaTag("meta[name=\"theme-color\"]", "name", "theme-color", siteConfig.themeColor);
    upsertMetaTag('meta[property="og:type"]', "property", "og:type", type);
    upsertMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    upsertMetaTag('meta[property="og:description"]', "property", "og:description", description);
    upsertMetaTag('meta[property="og:url"]', "property", "og:url", absoluteUrl);
    upsertMetaTag('meta[property="og:image"]', "property", "og:image", absoluteImage);
    upsertMetaTag('meta[property="og:image:alt"]', "property", "og:image:alt", siteConfig.siteName);
    upsertMetaTag('meta[property="og:site_name"]', "property", "og:site_name", siteConfig.siteName);
    upsertMetaTag('meta[property="og:locale"]', "property", "og:locale", siteConfig.locale);
    upsertMetaTag('meta[name="twitter:card"]', "name", "twitter:card", siteConfig.twitterCard);
    upsertMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    upsertMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    upsertMetaTag('meta[name="twitter:image"]', "name", "twitter:image", absoluteImage);
    upsertMetaTag('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", siteConfig.siteName);
    upsertLinkTag('link[rel="canonical"]', "canonical", absoluteUrl);

    if (googleSiteVerification) {
      upsertMetaTag(
        'meta[name="google-site-verification"]',
        "name",
        "google-site-verification",
        googleSiteVerification,
      );
    }

    const pageSchemas = [
      buildOrganizationSchema(),
      buildWebsiteSchema(),
      ...(breadcrumbs.length ? [buildBreadcrumbSchema(breadcrumbs)] : []),
      ...schema,
    ];

    pageSchemas.forEach((item, index) => {
      upsertJsonLd(`schema-${index}`, item);
    });

    const staleScripts = Array.from(
      document.head.querySelectorAll<HTMLScriptElement>(`script[${MANAGED_ATTR}="true"][type="application/ld+json"]`),
    );
    staleScripts
      .filter((scriptElement) => {
        const seoId = scriptElement.getAttribute("data-seo-id") || "";
        const currentIds = new Set(pageSchemas.map((_, index) => `schema-${index}`));
        return seoId && !currentIds.has(seoId);
      })
      .forEach((scriptElement) => scriptElement.remove());
  }, [breadcrumbs, description, image, noindex, path, robots, schema, title, type]);

  return null;
};

export default SEO;

export const Analytics = () => {
  useEffect(() => {
    // GA4 is only injected when a measurement ID is configured in the environment.
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (!measurementId || typeof window === "undefined") {
      return;
    }

    const scriptId = "ga4-script";
    const inlineId = "ga4-inline-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }

    if (!document.getElementById(inlineId)) {
      const inlineScript = document.createElement("script");
      inlineScript.id = inlineId;
      inlineScript.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', '${measurementId}', {
          anonymize_ip: true,
          send_page_view: true,
          transport_type: 'beacon'
        });
      `;
      document.head.appendChild(inlineScript);
    }
  }, []);

  return null;
};
