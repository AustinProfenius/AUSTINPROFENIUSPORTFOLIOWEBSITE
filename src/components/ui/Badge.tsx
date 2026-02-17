import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full",
        variant === "default" && "text-primary bg-primary/10",
        variant === "outline" && "text-primary bg-primary/10 border border-primary/20",
        className
      )}
    >
      {children}
    </span>
  );
}
