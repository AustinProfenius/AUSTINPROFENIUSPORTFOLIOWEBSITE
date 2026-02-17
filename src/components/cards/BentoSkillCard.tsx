import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { SkillProgressBar } from "@/components/ui/SkillProgressBar";
import type { SkillCategory } from "@/data/skills";

interface BentoSkillCardProps {
  category: SkillCategory;
  className?: string;
}

export function BentoSkillCard({ category, className }: BentoSkillCardProps) {
  const isLarge = category.gridClass.includes("col-span-2");
  const isTall = category.gridClass.includes("row-span-2") && !isLarge;

  return (
    <div
      className={cn(
        "group relative rounded-xl border border-neutral-200 dark:border-neutral-800 p-6",
        "bg-white dark:bg-neutral-900/50 overflow-hidden transition-all duration-300",
        "hover:border-primary/30",
        category.gridClass,
        className
      )}
    >
      {/* Animated background circle */}
      <div
        className={cn(
          "absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-10",
          "group-hover:scale-150 transition-transform duration-500",
          category.color === "text-primary" && "bg-primary",
          category.color === "text-green-400" && "bg-green-400",
          category.color === "text-purple-400" && "bg-purple-400",
          category.color === "text-orange-400" && "bg-orange-400"
        )}
      />

      <div className="relative z-10">
        <Icon
          name={category.icon}
          size={isLarge ? 32 : 28}
          className={cn(category.color, "mb-3 group-hover:scale-110 transition-transform")}
        />

        <h3 className={cn("font-bold text-neutral-900 dark:text-white mb-1", isLarge ? "text-xl" : "text-base")}>
          {category.title}
        </h3>

        {(isLarge || isTall) && (
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">
            {category.description}
          </p>
        )}

        {isLarge && (
          <div className="space-y-2 mt-4">
            {category.skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-neutral-400">{skill.name}</span>
              </div>
            ))}
          </div>
        )}

        {isTall && (
          <div className="space-y-3 mt-4">
            {category.skills.map((skill) => (
              <SkillProgressBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
              />
            ))}
          </div>
        )}

        {!isLarge && !isTall && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {category.skills.map((skill) => (
              <span
                key={skill.name}
                className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
              >
                {skill.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
