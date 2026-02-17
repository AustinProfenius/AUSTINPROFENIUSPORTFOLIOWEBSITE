import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: string;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", icon, children, href, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-bold rounded-lg transition-all duration-200 cursor-pointer";

    const variants = {
      primary:
        "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/30",
      secondary:
        "bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-700",
      ghost:
        "bg-transparent border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary hover:text-primary",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-base",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      return (
        <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {children}
          {icon && <span className="material-symbols-outlined text-[20px]">{icon}</span>}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
        {icon && <span className="material-symbols-outlined text-[20px]">{icon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
