import { Quote } from "lucide-react";

import type { Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/utils";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TestimonialCard({ testimonial, className }: { testimonial: Testimonial; className?: string }) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40 md:p-7",
        className,
      )}
    >
      <Quote className="h-7 w-7 text-primary/50" aria-hidden />
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/90">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 font-display text-sm font-bold text-primary">
          {initials(testimonial.name)}
        </span>
        <div className="min-w-0">
          <div className="truncate text-sm font-bold">{testimonial.name}</div>
          <div className="truncate text-xs text-muted-foreground">
            {[testimonial.role, testimonial.company].filter(Boolean).join(", ")}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
