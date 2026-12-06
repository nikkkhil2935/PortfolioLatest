import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  asHeading?: boolean;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
}

export default function BlurFadeText({
  text, asHeading = false, className, variant, duration = 0.4,
  characterDelay = 0.03, delay = 0, yOffset = 8, animateByCharacter = false,
}: BlurFadeTextProps) {
  const Tag = asHeading ? "h1" : "span";
  const style = (index = 0) => ({
    "--reveal-offset": `${(variant?.hidden.y ?? -yOffset) - (variant?.visible.y ?? 0)}px`,
    animationDuration: `${Math.max(0, duration)}s`,
    animationDelay: `${Math.max(0, delay + index * characterDelay)}s`,
  }) as CSSProperties;
  return (
    <div className="flex">
      <Tag className={cn("inline-block", !animateByCharacter && "portfolio-reveal", className)} style={animateByCharacter ? undefined : style()} aria-label={animateByCharacter ? text : undefined}>
        {animateByCharacter ? Array.from(text).map((char, index) =>
          <span key={index} aria-hidden="true" className="inline-block portfolio-reveal" style={style(index)}>{char === " " ? "\u00a0" : char}</span>
        ) : text}
      </Tag>
    </div>
  );
}
