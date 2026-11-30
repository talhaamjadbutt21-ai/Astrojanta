import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Fade-and-rise entrance done in CSS (see `animate-reveal` in globals.css), so it needs no client JS and
 * starts on first paint instead of after hydration. Reduced-motion users get no animation.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={cn("animate-reveal", className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
