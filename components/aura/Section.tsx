import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  /** Full-bleed background classes (e.g. "bg-aura-surface-secondary") */
  className?: string;
  /** Classes for the 1200 px content column */
  innerClassName?: string;
  children: ReactNode;
  as?: "section" | "header" | "footer" | "div";
}

/**
 * A page section: the background runs edge to edge, the content sits in a
 * 1200 px column (120 px side margins at 1440). Phones get 20 px margins.
 */
export default function Section({ id, className = "", innerClassName = "", children, as: Tag = "section" }: SectionProps) {
  return (
    <Tag id={id} className={`w-full px-5 md:px-8 lg:px-10 ${className}`}>
      <div className={`mx-auto w-full max-w-content ${innerClassName}`}>{children}</div>
    </Tag>
  );
}
