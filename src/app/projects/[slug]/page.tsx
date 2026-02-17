import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectHero } from "@/components/sections/ProjectHero";
import { ProjectSidebar } from "@/components/sections/ProjectSidebar";
import { ProblemSolutionCard } from "@/components/cards/ProblemSolutionCard";
import { TechnicalSection } from "@/components/sections/TechnicalSection";
import { FeatureGallery } from "@/components/sections/FeatureGallery";
import { NextProjectCTA } from "@/components/sections/NextProjectCTA";
import { PipelineSection } from "@/components/sections/PipelineSection";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";
import { Icon } from "@/components/ui/Icon";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | Austin Profenius`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const isMobileProject = ["mobile", "ios", "android"].includes(project.type);
  const hasOverview = project.overview && project.overview.length > 0;
  const hasProblems = project.problems && project.problems.length > 0;
  const hasSolutions = project.solutions && project.solutions.length > 0;
  const hasTechnicalDetails = project.technicalDetails && project.technicalDetails.length > 0;
  const hasGallery = project.galleryImages && project.galleryImages.length > 0;
  const hasPipeline = project.pipelineSteps && project.pipelineSteps.length > 0;
  const hasMethodology = project.methodology && project.methodology.length > 0;
  const hasResults = project.results && project.results.length > 0;

  return (
    <>
      <ProjectHero project={project} />

      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Video Demo */}
            {project.videoUrl && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  Demo
                </h2>
                <VideoPlayer src={project.videoUrl} title={project.title} portrait={isMobileProject} />
              </div>
            )}

            {/* YouTube Demo (show if no local video) */}
            {project.youtubeUrl && !project.videoUrl && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  Demo
                </h2>
                <YouTubeEmbed url={project.youtubeUrl} title={`${project.title} demo`} />
              </div>
            )}

            {/* If both video and YouTube exist, show YouTube below */}
            {project.youtubeUrl && project.videoUrl && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  YouTube Demo
                </h2>
                <YouTubeEmbed url={project.youtubeUrl} title={`${project.title} demo`} />
              </div>
            )}

            {/* Overview */}
            {hasOverview && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  Overview
                </h2>
                {project.overview!.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-neutral-600 dark:text-neutral-400 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Pipeline (data science) */}
            {hasPipeline && (
              <PipelineSection steps={project.pipelineSteps!} />
            )}

            {/* Methodology (data science) */}
            {hasMethodology && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                  Methodology
                </h2>
                <ul className="space-y-3">
                  {project.methodology!.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Results (data science) */}
            {hasResults && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                  Results
                </h2>
                <ul className="space-y-3">
                  {project.results!.map((result, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Icon name="check_circle" size={18} className="text-green-400 mt-0.5 shrink-0" />
                      <span className="text-sm text-neutral-600 dark:text-neutral-400">
                        {result}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Problem / Solution */}
            {(hasProblems || hasSolutions) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hasProblems && (
                  <ProblemSolutionCard type="problem" items={project.problems!} />
                )}
                {hasSolutions && (
                  <ProblemSolutionCard type="solution" items={project.solutions!} />
                )}
              </div>
            )}

            {/* Gallery */}
            {hasGallery && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  Feature Gallery
                </h2>
                <FeatureGallery images={project.galleryImages!} />
              </div>
            )}

            {/* Technical */}
            {hasTechnicalDetails && (
              <TechnicalSection details={project.technicalDetails!} />
            )}

            {/* PDF report link for data science */}
            {project.pdfUrl && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Icon name="description" size={24} className="text-primary" />
                  <h3 className="font-bold text-neutral-900 dark:text-white">
                    Research Paper
                  </h3>
                </div>
                <p className="text-sm text-neutral-500 mb-4">
                  View the full research paper with detailed analysis, visualizations, and findings.
                </p>
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
                >
                  <Icon name="open_in_new" size={16} />
                  Open PDF Report
                </a>
              </div>
            )}

            {/* Next Project */}
            <NextProjectCTA nextProjectSlug={project.nextProject} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <ProjectSidebar project={project} />
          </div>
        </div>
      </div>
    </>
  );
}
