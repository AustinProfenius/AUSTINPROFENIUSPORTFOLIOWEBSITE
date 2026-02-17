import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { hobbies } from "@/data/experience";

export function BeyondTheCode() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-12">
          Beyond the Code
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {hobbies.map((hobby) => (
            <div
              key={hobby.name}
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 hover:border-primary/30 transition-all"
            >
              <div
                className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center",
                  hobby.color
                )}
              >
                <Icon name={hobby.icon} size={28} />
              </div>
              <h3 className="font-bold text-neutral-900 dark:text-white text-sm">
                {hobby.name}
              </h3>
              <p className="text-xs text-neutral-500">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
