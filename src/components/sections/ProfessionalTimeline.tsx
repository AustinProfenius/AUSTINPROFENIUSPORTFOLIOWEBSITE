import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { experience } from "@/data/experience";

export function ProfessionalTimeline() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
          Professional Journey
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400 mb-12">
          A timeline of my career, showcasing the roles that have shaped my
          technical and leadership skills.
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-800 hidden md:block" />

          <div className="space-y-12">
            {experience.map((entry, i) => (
              <div
                key={i}
                className={cn(
                  "relative flex flex-col md:flex-row items-start gap-8",
                  entry.side === "right" && "md:flex-row-reverse"
                )}
              >
                {/* Content card */}
                <div className="w-full md:w-[calc(50%-2rem)]">
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-primary">
                        {entry.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-primary mb-3">{entry.company}</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-bg-light dark:border-bg-dark z-10" />

                {/* Spacer for opposite side */}
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
