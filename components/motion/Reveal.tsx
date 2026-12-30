"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    __pinitMotion?: boolean;
  }
}

type RevealProps = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "footer";
  /** Share of the element that must be visible before it plays (spec: 0.25, the arc 0.3) */
  threshold?: number;
  /** Play straight away on page load instead of on scroll (the hero) */
  playOnLoad?: boolean;
};

/**
 * Adds the `in` class to its element once, the first time it comes into view.
 * The CSS in globals.css does the rest. Children are rendered normally, so all
 * text is in the HTML for search engines and screen readers from the start.
 */
export default function Reveal({ as: Tag = "section", threshold = 0.25, playOnLoad = false, className = "", children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    window.__pinitMotion = true; // tells the safety timer in the layout that motion is running
    const el = ref.current;
    if (!el) return;
    if (playOnLoad || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Very tall sections on short screens: also count it once it fills half the screen
          const fillsScreen = e.intersectionRect.height >= window.innerHeight * 0.5;
          if (e.isIntersecting && (e.intersectionRatio >= threshold || fillsScreen)) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: Array.from(new Set([0, threshold, 0.5, 1])).sort((a, b) => a - b) }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playOnLoad, threshold]);

  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`${className}${inView ? " in" : ""}`} {...rest}>
      {children}
    </Tag>
  );
}
