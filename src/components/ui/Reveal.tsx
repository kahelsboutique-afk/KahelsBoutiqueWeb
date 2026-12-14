"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealVariant = "up" | "headline" | "button" | "image";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
  repeat?: boolean;
}

const VARIANT_CLASSES: Record<
  RevealVariant,
  { hidden: string; visible: string }
> = {
  up: { hidden: "reveal-up-hidden", visible: "reveal-up-visible" },
  headline: { hidden: "reveal-headline-hidden", visible: "reveal-headline-visible" },
  button: { hidden: "reveal-button-hidden", visible: "reveal-button-visible" },
  image: { hidden: "reveal-image-hidden", visible: "reveal-image-visible" },
};

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
  repeat = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (prefersReduced) {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.unobserve(entry.target);
            }
            continue;
          }

          if (entry.intersectionRatio >= 0.08) {
            setVisible(true);
            if (!repeat) {
              observer.unobserve(entry.target);
            }
          } else if (repeat && !entry.isIntersecting) {
            // Reset only once 100% outside viewport so elements never flicker while reading
            setVisible(false);
          }
        }
      },
      prefersReduced ? { threshold: 0 } : { threshold: [0, 0.08] }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [repeat]);

  const variantClasses = VARIANT_CLASSES[variant];

  return (
    <div
      ref={ref}
      style={visible && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? variantClasses.visible : variantClasses.hidden} ${className}`}
    >
      {children}
    </div>
  );
}
