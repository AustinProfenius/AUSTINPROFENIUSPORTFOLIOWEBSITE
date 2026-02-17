import { cn } from "@/lib/utils";

interface TechnicalDetail {
  title: string;
  description: string;
  highlighted: boolean;
}

interface TechnicalSectionProps {
  details: TechnicalDetail[];
}

export function TechnicalSection({ details }: TechnicalSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
        Technical Implementation
      </h3>
      {details.map((detail) => (
        <div
          key={detail.title}
          className={cn(
            "rounded-lg border border-neutral-200 dark:border-neutral-800 p-5",
            "border-l-4",
            detail.highlighted
              ? "border-l-primary"
              : "border-l-neutral-400 dark:border-l-neutral-600"
          )}
        >
          <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">
            {detail.title}
          </h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {detail.description}
          </p>
        </div>
      ))}
    </div>
  );
}
