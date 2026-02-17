import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/types/project";

interface MobileAppCardProps {
  project: Project;
  className?: string;
}

const platformIcons: Record<string, string> = {
  ios: "phone_iphone",
  android: "phone_android",
  mobile: "smartphone",
};

export function MobileAppCard({ project, className }: MobileAppCardProps) {
  const hasVideo = !!(project.videoUrl || project.youtubeUrl);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group block masonry-item rounded-xl border border-neutral-200 dark:border-neutral-800",
        "bg-white dark:bg-neutral-900/50 hover:border-primary/50 transition-all duration-300",
        "hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 overflow-hidden relative",
        className
      )}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-neutral-100 to-neutral-200 dark:from-primary/10 dark:via-neutral-900 dark:to-neutral-950" />

      <div className="relative p-6 flex flex-col items-center">
        {/* Phone frame */}
        <div className="w-32 aspect-[9/16] rounded-2xl border-2 border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden relative">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
              sizes="128px"
            />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Icon
                name={platformIcons[project.type] ?? "smartphone"}
                size={32}
                className="text-primary/60"
              />
              {hasVideo && (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon name="play_arrow" size={16} className="text-primary ml-0.5" />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 text-center space-y-2">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">
            {project.shortDescription}
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {project.techStack.slice(0, 3).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
