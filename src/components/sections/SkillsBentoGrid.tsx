import { Icon } from "@/components/ui/Icon";
import { BentoSkillCard } from "@/components/cards/BentoSkillCard";
import { skillCategories } from "@/data/skills";

export function SkillsBentoGrid() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-neutral-50 dark:bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <Icon name="build" size={28} className="text-primary" />
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Skills & Technologies
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-min gap-4">
          {skillCategories.map((category) => (
            <BentoSkillCard key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
