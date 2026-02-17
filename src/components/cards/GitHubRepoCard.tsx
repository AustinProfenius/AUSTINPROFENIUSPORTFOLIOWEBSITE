import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { LANGUAGE_COLORS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { GitHubRepo } from "@/types/github";

interface GitHubRepoCardProps {
  repo: GitHubRepo;
  className?: string;
}

export function GitHubRepoCard({ repo, className }: GitHubRepoCardProps) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group block masonry-item p-5 rounded-xl border border-neutral-200 dark:border-neutral-800",
        "bg-white dark:bg-neutral-900/50 hover:border-primary/50 transition-all duration-300",
        "hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1",
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <Icon
          name="folder"
          size={24}
          className="text-neutral-400 dark:text-neutral-500"
        />
        {repo.stars > 0 && (
          <div className="flex items-center gap-1 text-xs text-neutral-500">
            <Icon name="star" size={14} />
            <span>{repo.stars}</span>
          </div>
        )}
      </div>

      <h3 className="font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors mb-2">
        {repo.name}
      </h3>

      {repo.description && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-4">
          {repo.description}
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-neutral-500">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: LANGUAGE_COLORS[repo.language] || "#6b7280",
              }}
            />
            <span>{repo.language}</span>
          </div>
        )}
        <span>{formatDate(repo.updatedAt)}</span>
      </div>
    </a>
  );
}
