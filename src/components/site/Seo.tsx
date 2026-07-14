import { useEffect } from "react";

import { absoluteUrl, type JsonLd } from "@/lib/seo";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Absolute URL or public-root path of a page-specific share image. */
  image?: string;
  /** Robots directive; pages like 404 pass "noindex, nofollow". */
  robots?: string;
  jsonLd?: JsonLd[];
};

const DEFAULT_OG_IMAGE = absoluteUrl("/og.jpg");

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Per-page SEO manager: title, meta description, canonical URL, robots,
 * Open Graph / Twitter tags and page-level JSON-LD structured data.
 */
export function Seo({ title, description, path, type = "website", image, robots, jsonLd }: SeoProps) {
  const jsonLdString = jsonLd && jsonLd.length > 0 ? JSON.stringify(jsonLd.length === 1 ? jsonLd[0] : jsonLd) : "";

  useEffect(() => {
    const ogImage = image ? (image.startsWith("http") ? image : absoluteUrl(image)) : DEFAULT_OG_IMAGE;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots ?? "index, follow");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", absoluteUrl(path));
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", absoluteUrl(path));

    const scriptId = "page-jsonld";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();
    if (jsonLdString) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = scriptId;
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }
  }, [title, description, path, type, image, robots, jsonLdString]);

  return null;
}
