import { cn } from "@/lib/utils";

interface SkillProgressBarProps {
  name: string;
  level: number;
  className?: string;
}

export function SkillProgressBar({ name, level, className }: SkillProgressBarProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex justify-between text-sm">
        <span className="text-neutral-300">{name}</span>
        <span className="text-neutral-500">{level}%</span>
      </div>
      <div className="h-1.5 w-full bg-neutral-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
