import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProfessionalTimeline } from "@/components/sections/ProfessionalTimeline";
import { TechnicalProficiency } from "@/components/sections/TechnicalProficiency";
import { BeyondTheCode } from "@/components/sections/BeyondTheCode";
import { ContactSection } from "@/components/sections/ContactSection";
import { education } from "@/data/experience";

export const metadata: Metadata = {
  title: "About | Austin Profenius",
  description:
    "Full-stack software developer with a B.S. in Computer Science from UNC Charlotte. Currently building at Nuvola AI.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Phone mockup placeholder */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative rounded-[2rem] border-[8px] border-neutral-800 bg-neutral-900 shadow-2xl w-64 aspect-[9/19.5] overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-neutral-800 rounded-b-xl z-10" />
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-neutral-800 to-neutral-900 flex items-center justify-center">
                  <span className="text-4xl text-neutral-600">AP</span>
                </div>
              </div>
            </div>

            {/* Text content */}
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-neutral-900 dark:text-white mb-6">
                More than just{" "}
                <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                  code.
                </span>
              </h1>
              <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">
                I&apos;m a full-stack software developer with a background that spans
                electrical systems, data science, and modern web development. I graduated
                Cum Laude from UNC Charlotte with a B.S. in Computer Science and a minor
                in Mathematics, and I&apos;m currently building production software at
                Nuvola AI.
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8 leading-relaxed">
                From winning Best AI Project at Hack@Davidson to implementing enterprise
                authentication with Microsoft Entra ID, I bring a practical, results-driven
                approach to every project. I don&apos;t just write code &mdash; I build
                solutions that ship.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <StatusPill text="Open to opportunities" />
                <Badge>Charlotte, NC</Badge>
                <Badge>B.S. Computer Science</Badge>
                <Badge>Cum Laude</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-900/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <Icon name="school" size={28} className="text-primary" />
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Education
            </h2>
          </div>

          <div className="space-y-6">
            {education.map((entry) => (
              <div
                key={entry.school}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {entry.degree}
                    </h3>
                    <p className="text-sm text-primary">{entry.school}</p>
                  </div>
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 shrink-0">
                    {entry.period}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.details.map((detail) => (
                    <Badge key={detail}>{detail}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProfessionalTimeline />
      <TechnicalProficiency />
      <BeyondTheCode />
      <ContactSection />
    </>
  );
}
