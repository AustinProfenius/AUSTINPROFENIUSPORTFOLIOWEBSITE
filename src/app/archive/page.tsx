import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ArchiveTable } from "@/components/sections/ArchiveTable";

export const metadata: Metadata = {
  title: "Project Archive | Austin Profenius",
  description: "A comprehensive list of all projects and work.",
};

export default function ArchivePage() {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-primary transition-colors mb-6"
          >
            <Icon name="arrow_back" size={16} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 dark:text-white">
            All Projects
          </h1>
          <p className="mt-3 text-lg text-neutral-500 dark:text-neutral-400">
            A comprehensive archive of every project I&apos;ve worked on.
          </p>
        </div>

        <ArchiveTable />
      </div>
    </div>
  );
}
