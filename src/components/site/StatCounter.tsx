import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  invert?: boolean;
  /** Decimal places to show (e.g. 1 for "4.5x"). Defaults to whole numbers. */
  decimals?: number;
};

/** Animated counting stat that triggers when scrolled into view. */
export function StatCounter({ value, suffix = "", label, invert = false, decimals = 0 }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState<string>((0).toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals]);

  return (
    <div ref={ref}>
      <div
        className={cn(
          "font-display text-4xl font-bold tabular-nums md:text-5xl",
          invert ? "text-primary-foreground" : "text-primary",
        )}
      >
        {display}
        {suffix}
      </div>
      <div className={cn("mt-1.5 text-sm", invert ? "text-primary-foreground/70" : "text-muted-foreground")}>
        {label}
      </div>
    </div>
  );
}
