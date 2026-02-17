import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/types/project";

interface ProjectSidebarProps {
  project: Project;
}

export function ProjectSidebar({ project }: ProjectSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-24 space-y-8">
      {/* Info box */}
      <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 space-y-6">
        {project.role && project.role.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
              Role
            </h4>
            <div className="space-y-1">
              {project.role.map((r) => (
                <p key={r} className="text-sm font-medium text-neutral-900 dark:text-white">
                  {r}
                </p>
              ))}
            </div>
          </div>
        )}

        {project.timeline && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
              Timeline
            </h4>
            <p className="text-sm font-medium text-neutral-900 dark:text-white">
              {project.timeline}
            </p>
          </div>
        )}

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Context
          </h4>
          <p className="text-sm font-medium text-neutral-900 dark:text-white">
            {project.context}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Outcomes */}
      {project.outcomes && project.outcomes.length > 0 && (
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
            Key Outcomes
          </h4>
          <div className="space-y-4">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <p className="text-2xl font-bold text-primary">{outcome.value}</p>
                <p className="text-xs text-neutral-500">{outcome.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Features */}
      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-4">
            Key Features
          </h4>
          <div className="space-y-3">
            {project.keyFeatures.map((feature) => (
              <div key={feature.label} className="flex items-center gap-3">
                <Icon name={feature.icon} size={18} className="text-primary" />
                <span className="text-sm text-neutral-700 dark:text-neutral-300">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
