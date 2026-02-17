"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { archiveEntries } from "@/data/archive";

export function ArchiveTable() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return archiveEntries;
    const q = search.toLowerCase();
    return archiveEntries.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.context.toLowerCase().includes(q) ||
        entry.techStack.some((t) => t.toLowerCase().includes(q)) ||
        String(entry.year).includes(q)
    );
  }, [search]);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-8">
        <Icon
          name="search"
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
        />
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={cn(
            "w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800",
            "bg-white dark:bg-neutral-900/50 text-neutral-900 dark:text-white",
            "placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
            "transition-all"
          )}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-800">
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Year
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Project
              </th>
              <th className="hidden md:table-cell text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Made at
              </th>
              <th className="hidden lg:table-cell text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Built with
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Link
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry, i) => (
              <tr
                key={`${entry.year}-${entry.name}`}
                className={cn(
                  "border-b border-neutral-100 dark:border-neutral-800/50",
                  "hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors"
                )}
              >
                <td className="py-4 px-4 text-sm font-mono text-neutral-500">
                  {entry.year}
                </td>
                <td className="py-4 px-4">
                  {entry.slug ? (
                    <Link
                      href={`/projects/${entry.slug}`}
                      className="text-sm font-bold text-neutral-900 dark:text-white hover:text-primary transition-colors"
                    >
                      {entry.name}
                    </Link>
                  ) : (
                    <span className="text-sm font-bold text-neutral-900 dark:text-white">
                      {entry.name}
                    </span>
                  )}
                </td>
                <td className="hidden md:table-cell py-4 px-4 text-sm text-neutral-500">
                  {entry.context}
                </td>
                <td className="hidden lg:table-cell py-4 px-4">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.techStack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <a
                    href={entry.url}
                    target={entry.url.startsWith("http") ? "_blank" : undefined}
                    rel={entry.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex text-neutral-400 hover:text-primary transition-colors"
                  >
                    <Icon name="open_in_new" size={18} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          No projects found matching &ldquo;{search}&rdquo;
        </div>
      )}
    </div>
  );
}
