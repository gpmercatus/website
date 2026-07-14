/**
 * Central registry of site imagery — served same-origin from /public for
 * fast, reliable loads (no third-party image CDN on the critical path).
 */
export const IMAGES = {
  heroAbstract: "/hero-art.webp",
  ogCard: "/og.jpg",
} as const;
