import { useReducedMotion } from "framer-motion";
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

type SceneBoundaryProps = { onError: () => void; children: ReactNode };

/** Catches WebGL/context failures and quietly falls back to the poster image. */
class SceneBoundary extends Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Hero3DProps = {
  poster?: string;
  alt?: string;
  className?: string;
};

/**
 * Progressive 3D hero panel: paints the poster image instantly for fast LCP,
 * then lazy-loads the WebGL scene during browser idle time and cross-fades in.
 * Skipped entirely for reduced-motion users and on WebGL failure.
 */
export function Hero3D({ poster, alt = "", className }: Hero3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState<boolean>(false);
  const [live, setLive] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1400 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showScene = ready && !failed && reduced !== true;

  return (
    <div ref={hostRef} className={cn("relative overflow-hidden", className)}>
      {/* Ambient backdrop revealed once the 3D scene takes over */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary" aria-hidden />
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div
        className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
        aria-hidden
      />

      {poster ? (
        <img
          src={poster}
          alt={alt}
          width={1200}
          height={900}
          fetchPriority="high"
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out",
            live ? "opacity-0" : "opacity-100",
          )}
        />
      ) : null}

      {showScene ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out",
            live ? "opacity-100" : "opacity-0",
          )}
        >
          <SceneBoundary onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <HeroScene active={inView} onReady={() => setLive(true)} />
            </Suspense>
          </SceneBoundary>
        </div>
      ) : null}
    </div>
  );
}
