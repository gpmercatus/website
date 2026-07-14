import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]",
            align === "center" && "justify-center",
            invert ? "text-primary-foreground/70" : "text-primary",
          )}
        >
          <span className={cn("h-px w-8", invert ? "bg-primary-foreground/50" : "bg-primary")} aria-hidden />
          {eyebrow}
          {align === "center" ? (
            <span className={cn("h-px w-8", invert ? "bg-primary-foreground/50" : "bg-primary")} aria-hidden />
          ) : null}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-balance text-3xl font-bold leading-[1.08] md:text-5xl",
          invert ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            invert ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
