import { cn } from "@/lib/utils";

interface StatusPillProps {
  text?: string;
  className?: string;
}

export function StatusPill({
  text = "Available for new projects",
  className,
}: StatusPillProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-full",
        "bg-neutral-100 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700",
        "text-sm font-medium text-neutral-600 dark:text-neutral-400",
        className
      )}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
      </span>
      {text}
    </div>
  );
}
