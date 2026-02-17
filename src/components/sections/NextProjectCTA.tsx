import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { projects } from "@/data/projects";

interface NextProjectCTAProps {
  nextProjectSlug?: string;
}

export function NextProjectCTA({ nextProjectSlug }: NextProjectCTAProps) {
  if (!nextProjectSlug) return null;

  const nextProject = projects.find((p) => p.slug === nextProjectSlug);
  if (!nextProject) return null;

  return (
    <div className="border-t border-neutral-200 dark:border-neutral-800 pt-16 mt-16">
      <p className="text-sm text-neutral-500 uppercase tracking-wider mb-2">
        Next Project
      </p>
      <Link
        href={`/projects/${nextProject.slug}`}
        className="group inline-flex items-center gap-3"
      >
        <span className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">
          {nextProject.title}
        </span>
        <Icon
          name="arrow_forward"
          size={32}
          className="text-neutral-400 group-hover:text-primary group-hover:translate-x-2 transition-all"
        />
      </Link>
    </div>
  );
}
