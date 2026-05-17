import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/classnames";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary: "bg-accent text-white shadow-glow hover:bg-accent-deep",
  secondary: "bg-white text-graphite ring-1 ring-accent/15 hover:bg-accent-soft",
  ghost: "text-graphite hover:bg-white/70"
};

export function ButtonLink({ children, className, variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition",
        "max-w-full text-center leading-snug motion-safe:hover:-translate-y-0.5",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
