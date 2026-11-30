"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Makes motion animations respect the OS "reduce motion" setting. Used only where motion is loaded. */
export function ReducedMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
