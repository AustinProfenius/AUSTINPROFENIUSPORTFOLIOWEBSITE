import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const typeIcons: Record<string, string> = {
  web: "language",
  mobile: "smartphone",
  ios: "phone_iphone",
  android: "phone_android",
  "data-science": "analytics",
  design: "palette",
  game: "sports_esports",
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group block masonry-item rounded-xl border border-neutral-200 dark:border-neutral-800",
        "bg-white dark:bg-neutral-900/50 hover:border-primary/50 transition-all duration-300",
        "hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
        className
      )}
    >
      <div className="p-4">
        <div className="relative aspect-video bg-gradient-to-br from-primary/10 via-neutral-100 to-neutral-200 dark:from-primary/20 dark:via-neutral-800 dark:to-neutral-900 rounded-lg overflow-hidden flex items-center justify-center">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <Icon
              name={typeIcons[project.type] ?? "code"}
              size={48}
              className="text-primary/40"
            />
          )}
          {project.liveUrl && (
            <span className="absolute top-2 right-2 text-[10px] font-mono text-primary/60 bg-primary/10 px-2 py-0.5 rounded-full">
              {project.liveUrl.replace(/^https?:\/\//, "")}
            </span>
          )}
        </div>
      </div>
      <div className="px-4 pb-4 space-y-2">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.slice(0, 3).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {project.techStack.length > 3 && (
            <Badge variant="outline">+{project.techStack.length - 3}</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
