import type { CSSProperties, ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

// A progressive CSS enhancement: content is never dependent on hydration
// or a motion animation completing in order to be visible.
export default function BlurFade({
  children, className, variant, duration = 0.4, delay = 0, yOffset = 6,
}: BlurFadeProps) {
  const style = {
    "--reveal-offset": `${(variant?.hidden.y ?? -yOffset) - (variant?.visible.y ?? 0)}px`,
    animationDuration: `${Math.max(0, duration)}s`,
    animationDelay: `${Math.max(0, delay + 0.04)}s`,
  } as CSSProperties;
  return <div className={`portfolio-reveal ${className ?? ""}`} style={style}>{children}</div>;
}
