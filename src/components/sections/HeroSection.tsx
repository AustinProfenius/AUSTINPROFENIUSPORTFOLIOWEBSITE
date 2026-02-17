import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 hero-bg bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-48 md:pb-32 text-center">
        <StatusPill className="mb-8" />

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-6">
          Crafting robust{" "}
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            software
          </span>
          <br />& intuitive designs
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-neutral-500 dark:text-neutral-400 mb-10">
          Full-stack software developer building web applications, mobile
          experiences, and data-driven solutions. B.S. Computer Science from
          UNC Charlotte, currently shipping production software at Nuvola AI.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="#work" icon="arrow_downward">
            View Featured Work
          </Button>
          <Button variant="secondary" size="lg" href={SITE.github} icon="open_in_new">
            GitHub Profile
          </Button>
        </div>
      </div>
    </section>
  );
}
