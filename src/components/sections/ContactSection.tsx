"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SITE, SOCIAL_LINKS } from "@/lib/constants";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  function handleCopyEmail() {
    navigator.clipboard.writeText(SITE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
          Let&apos;s work together.
        </h2>
        <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-10 max-w-xl mx-auto">
          I&apos;m always interested in connecting with teams building
          meaningful products. Whether you have an opportunity, a project idea,
          or just want to chat &mdash; feel free to reach out.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" href={`mailto:${SITE.email}`} icon="mail">
            Get in Touch
          </Button>
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-6 py-4 text-base font-bold rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-primary hover:text-primary transition-all cursor-pointer"
          >
            {copied ? "Copied!" : SITE.email}
            <span className="material-symbols-outlined text-[20px]">
              {copied ? "check" : "content_copy"}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-primary hover:border-primary/50 transition-all"
              aria-label={link.label}
            >
              <SocialIcon name={link.icon} size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
