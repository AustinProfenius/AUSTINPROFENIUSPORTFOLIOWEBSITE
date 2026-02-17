import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { MobileAppCard } from "@/components/cards/MobileAppCard";
import { projects } from "@/data/projects";

export function FeaturedWorkGrid() {
  const webProjects = projects.filter((p) => p.featured && p.type === "web");
  const dsProjects = projects.filter((p) => p.featured && p.type === "data-science");
  const iosProjects = projects.filter((p) => p.featured && p.type === "ios");
  const androidProjects = projects.filter((p) => p.featured && (p.type === "android" || p.type === "mobile"));

  return (
    <section id="work" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <Icon name="work" size={28} className="text-primary" />
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Featured Work
          </h2>
        </div>

        <div className="masonry-grid">
          {/* Web projects */}
          {webProjects.slice(0, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}

          {/* iOS showcase */}
          {iosProjects.slice(0, 2).map((project) => (
            <MobileAppCard key={project.slug} project={project} />
          ))}

          {/* Data science */}
          {dsProjects.slice(0, 1).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}

          {/* More web projects */}
          {webProjects.slice(2, 4).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}

          {/* Android projects */}
          {androidProjects.slice(0, 1).map((project) => (
            <MobileAppCard key={project.slug} project={project} />
          ))}

          {/* More data science */}
          {dsProjects.slice(1, 2).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}

          {/* More iOS */}
          {iosProjects.slice(2, 4).map((project) => (
            <MobileAppCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/archive"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-primary transition-colors"
          >
            View Full Project Archive
            <Icon name="arrow_forward" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
