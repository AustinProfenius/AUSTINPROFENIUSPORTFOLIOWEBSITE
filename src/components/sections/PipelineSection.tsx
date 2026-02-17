import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import type { PipelineStep } from "@/types/project";

interface PipelineSectionProps {
  steps: PipelineStep[];
}

const statusColors = {
  complete: "bg-green-500/20 text-green-400 border-green-500/30",
  active: "bg-primary/20 text-primary border-primary/30",
  pending: "bg-neutral-500/20 text-neutral-400 border-neutral-500/30",
};

const statusLabels = {
  complete: "Complete",
  active: "In Progress",
  pending: "Pending",
};

export function PipelineSection({ steps }: PipelineSectionProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
        Pipeline
      </h2>
      <div className="space-y-4">
        {steps.map((step, i) => (
          <div
            key={step.name}
            className="flex items-start gap-4"
          >
            {/* Step number + connector */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center border",
                  statusColors[step.status]
                )}
              >
                <Icon name={step.icon} size={20} />
              </div>
              {i < steps.length - 1 && (
                <div className="w-px h-8 bg-neutral-200 dark:bg-neutral-800 my-1" />
              )}
            </div>

            {/* Content */}
            <div className="pt-1.5 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-neutral-900 dark:text-white text-sm">
                  {step.name}
                </h4>
                <span
                  className={cn(
                    "text-[10px] font-medium px-2 py-0.5 rounded-full border",
                    statusColors[step.status]
                  )}
                >
                  {statusLabels[step.status]}
                </span>
              </div>
              <p className="text-xs text-neutral-500">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
