import { m } from "framer-motion";
import { MessageCircle } from "lucide-react";

import { whatsappLink } from "@/data/site";

/** Floating WhatsApp lead-capture button, visible on every page. */
export function WhatsAppButton() {
  return (
    <m.a
      href={whatsappLink("Hi GP Mercatus! I found you through your website and would like to talk about growing my brand.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GP Mercatus on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)]"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" aria-hidden />
      <MessageCircle className="h-6 w-6" aria-hidden />
      <span className="sr-only">Chat on WhatsApp</span>
    </m.a>
  );
}
