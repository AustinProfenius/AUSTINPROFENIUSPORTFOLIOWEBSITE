import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

interface ProblemSolutionCardProps {
  type: "problem" | "solution";
  items: string[];
  className?: string;
}

export function ProblemSolutionCard({ type, items, className }: ProblemSolutionCardProps) {
  const isProblem = type === "problem";

  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <Icon
          name={isProblem ? "error" : "check_circle"}
          size={20}
          className={isProblem ? "text-red-400" : "text-green-400"}
        />
        <h3 className="font-bold text-neutral-900 dark:text-white">
          {isProblem ? "The Problem" : "The Solution"}
        </h3>
      </div>

      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className={cn(
                "mt-1.5 w-1.5 h-1.5 rounded-full shrink-0",
                isProblem ? "bg-red-400" : "bg-green-400"
              )}
            />
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
