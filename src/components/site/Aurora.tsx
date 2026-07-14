import { cn } from "@/lib/utils";

type AuroraProps = {
  className?: string;
  intensity?: "soft" | "bold";
};

/** Animated ambient gradient backdrop — transform-only blobs, zero layout cost. */
export function Aurora({ className, intensity = "soft" }: AuroraProps) {
  const bold = intensity === "bold";

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div
        className={cn(
          "animate-aurora-a absolute -top-1/3 right-[-12%] h-[36rem] w-[36rem] rounded-full blur-3xl",
          bold ? "bg-primary/25" : "bg-primary/15",
        )}
      />
      <div
        className={cn(
          "animate-aurora-b absolute bottom-[-28%] left-[-10%] h-[30rem] w-[30rem] rounded-full blur-3xl",
          bold ? "bg-primary/15" : "bg-primary/10",
        )}
      />
      <div className="animate-aurora-c absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-foreground/[0.04] blur-3xl" />
    </div>
  );
}
