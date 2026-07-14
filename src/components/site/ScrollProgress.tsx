import { m, useScroll, useSpring } from "framer-motion";

/** Thin yellow-to-black reading progress bar pinned above the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.35 });

  return (
    <m.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-primary to-foreground"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
