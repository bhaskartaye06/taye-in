import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  children: React.ReactNode;
  /** Original `.pad` — 108px left/right gutters. */
  padded?: boolean;
  className?: string;
};

/**
 * `.wrap` + `.pad` from the original stylesheet.
 * Spacing lives in globals.css so values stay pixel-accurate.
 */
export function Section({ id, children, padded = true, className }: SectionProps) {
  return (
    <section id={id} className={cn("block wrap", padded && "pad", className)}>
      {children}
    </section>
  );
}

/** `h2.sec` — 20px / 500 / 24px bottom margin. */
export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h2 className={cn("sec", className)}>{children}</h2>;
}
