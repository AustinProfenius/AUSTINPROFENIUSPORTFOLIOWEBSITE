import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types/project";

interface ProjectHeroProps {
  project: Project;
}

const typeLabels: Record<string, string> = {
  web: "Web App",
  mobile: "Mobile App",
  ios: "iOS App",
  android: "Android App",
  "data-science": "Data Science",
  design: "Design",
  game: "Game",
};

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Icon name="chevron_right" size={16} />
          <Link href="/archive" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <Icon name="chevron_right" size={16} />
          <span className="text-neutral-900 dark:text-white">{project.title}</span>
        </nav>

        {/* Type badge */}
        <div className="mb-4">
          <Badge>{typeLabels[project.type] ?? project.type}</Badge>
        </div>

        {/* Title and description */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-neutral-900 dark:text-white mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-3xl mb-8">
          {project.description}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button variant="primary" size="md" href={project.liveUrl} icon="open_in_new">
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button variant="secondary" size="md" href={project.githubUrl} icon="code">
              Source Code
            </Button>
          )}
          {project.pdfUrl && (
            <Button variant="secondary" size="md" href={project.pdfUrl} icon="description">
              View Report
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
