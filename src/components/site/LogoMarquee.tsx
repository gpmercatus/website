import { PLATFORMS } from "@/data/site";
import { cn } from "@/lib/utils";

const WORDMARK_STYLES: string[] = [
  "font-display text-xl font-bold",
  "text-sm font-bold uppercase tracking-[0.3em]",
  "font-display text-xl font-semibold italic",
  "text-lg font-extrabold tracking-tight",
];

/** Infinite horizontal marquee of the ad & analytics platforms we work across. */
export function LogoMarquee({ className }: { className?: string }) {
  const row = [...PLATFORMS, ...PLATFORMS];

  return (
    <div className={cn("mask-fade-x overflow-hidden", className)} aria-label="Platforms GP Mercatus works across">
      <div className="flex w-max animate-marquee items-center gap-14 pr-14 hover:[animation-play-state:paused]">
        {row.map((platform, i) => (
          <span
            key={`${platform}-${i}`}
            className={cn(
              "whitespace-nowrap text-muted-foreground/60 transition-colors duration-300 hover:text-primary",
              WORDMARK_STYLES[i % WORDMARK_STYLES.length],
            )}
          >
            {platform}
          </span>
        ))}
      </div>
    </div>
  );
}
