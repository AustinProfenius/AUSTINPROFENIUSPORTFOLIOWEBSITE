import { Icon } from "@/components/ui/Icon";
import { SkillProgressBar } from "@/components/ui/SkillProgressBar";
import { Badge } from "@/components/ui/Badge";

const proficiencyData = {
  frontend: {
    title: "Frontend",
    icon: "code",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Swift / UIKit", level: 70 },
    ],
  },
  backend: {
    title: "Backend",
    icon: "dns",
    skills: [
      { name: "Node.js / Express", level: 85 },
      { name: "Python / Flask", level: 80 },
      { name: "SQL / PostgreSQL", level: 80 },
      { name: "MongoDB / Mongoose", level: 75 },
    ],
  },
  tools: {
    title: "Tools & Platforms",
    icon: "build",
    tags: [
      "Git",
      "Firebase",
      "Supabase",
      "Azure",
      "Google Cloud",
      "Vercel",
      "Render",
      "Postman",
      "Figma",
      "CI/CD",
      "Docker",
      "Claude Code",
      "Cursor",
    ],
  },
};

export function TechnicalProficiency() {
  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
          Technical Proficiency
        </h2>
        <p className="text-neutral-500 dark:text-neutral-400 mb-12">
          Languages, frameworks, and tools I work with day-to-day.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Frontend */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Icon name={proficiencyData.frontend.icon} size={20} className="text-primary" />
              <h3 className="font-bold text-neutral-900 dark:text-white">
                {proficiencyData.frontend.title}
              </h3>
            </div>
            <div className="space-y-4">
              {proficiencyData.frontend.skills.map((skill) => (
                <SkillProgressBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                />
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Icon name={proficiencyData.backend.icon} size={20} className="text-red-400" />
              <h3 className="font-bold text-neutral-900 dark:text-white">
                {proficiencyData.backend.title}
              </h3>
            </div>
            <div className="space-y-4">
              {proficiencyData.backend.skills.map((skill) => (
                <SkillProgressBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Icon name={proficiencyData.tools.icon} size={20} className="text-green-400" />
              <h3 className="font-bold text-neutral-900 dark:text-white">
                {proficiencyData.tools.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {proficiencyData.tools.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
