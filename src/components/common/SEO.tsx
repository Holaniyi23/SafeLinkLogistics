import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  ogType?: "website" | "article";
};

const SITE_NAME = "Safelink Logistics";
const SITE_URL = import.meta.env.VITE_SITE_URL || "https://safelinklogistics.com";

export function SEO({ title, description, path = "/", ogType = "website" }: SeoProps) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
    const canonical = `https://safelinklogistics.com${path}`;

    const setOrUpdate = (name: string, value: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) || document.querySelector(`meta[property="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(name.startsWith("og:") ? "property" : "name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setOrUpdate("description", description);
    setOrUpdate("og:title", title);
    setOrUpdate("og:description", description);
    setOrUpdate("og:type", ogType);
    setOrUpdate("og:url", canonical);
    setOrUpdate("og:site_name", SITE_NAME);
    setOrUpdate("twitter:card", "summary_large_image");
    setOrUpdate("twitter:title", title);
    setOrUpdate("twitter:description", description);
  }, [title, description, path, ogType]);

  return null;
}

export function JsonLd() {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Safelink Logistics",
    "url": SITE_URL,
    "logo": `${SITE_URL}/logo.png`,
    "description": "Reliable logistics and supply chain services across the USA, UK and Europe.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US",
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["English"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
    />
  );
}
