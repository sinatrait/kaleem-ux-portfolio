"use client";

import { useState } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import type { CaseStudy } from "@/lib/case-studies";

const categories = [
  "All work",
  "Enterprise Employment",
  "Client Projects",
  "Independent & Owned Ventures",
] as const;

type Filter = (typeof categories)[number];

const externalProjects = [
  {
    name: "DataPoint Tech",
    category: "Client Projects" as const,
    description: "Enterprise IT, agentic AI and software solutions website.",
    href: "https://www.datapointtech.com/",
    ownership: "Client project — project responsibility requires confirmation",
  },
  {
    name: "Waliya",
    category: "Independent & Owned Ventures" as const,
    description: "Digital solutions studio website for web design and development services.",
    href: "https://www.waliya.in/",
    ownership: "Independently operated venture",
  },
  {
    name: "Waliya Catering",
    category: "Independent & Owned Ventures" as const,
    description: "Responsive catering business experience for enquiries and event planning.",
    href: "https://catering.waliya.in/",
    ownership: "Owned Waliya venture",
  },
  {
    name: "SVF Polymers",
    category: "Client Projects" as const,
    description: "Industrial PTFE manufacturing website for products and enquiry journeys.",
    href: "https://svf-polymers-v2.vercel.app/",
    ownership: "Client project — project responsibility requires confirmation",
  },
];

type WorkGalleryProps = {
  caseStudies: CaseStudy[];
};

export default function WorkGallery({ caseStudies }: WorkGalleryProps) {
  const [filter, setFilter] = useState<Filter>("All work");

  const filteredCaseStudies = filter === "All work"
    ? caseStudies
    : caseStudies.filter((study) => study.category === filter);
  const filteredExternal = filter === "All work"
    ? externalProjects
    : externalProjects.filter((project) => project.category === filter);

  return (
    <main id="main-content" tabIndex={-1}>
      <Section className="pb-0">
        <Container>
          <Reveal className="max-w-reading">
            <p className="text-caption font-medium uppercase tracking-wide text-accent-text">
              Selected work
            </p>
            <h1 className="mt-tight font-display text-title tracking-tight">
              Work across complex systems.
            </h1>
            <p className="mt-tight text-body-lg text-text-muted">
              Enterprise products, client engagements and independently
              developed ventures, presented with clear project context.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-wrap gap-tight border-b border-border pb-wide" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`min-h-control border px-button-x py-button-y text-small font-medium transition-colors ${
                  filter === category
                    ? "border-text bg-text text-surface"
                    : "border-border bg-surface text-text hover:border-text"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {
            <>
              <div className="mt-section grid gap-section lg:grid-cols-2">
                {filteredCaseStudies.map((caseStudy, index) => (
                  <Reveal
                    key={caseStudy.slug}
                    className={index === 0 ? "lg:col-span-2" : ""}
                  >
                    <CaseStudyCard caseStudy={caseStudy} index={index} featured={index === 0} />
                  </Reveal>
                ))}
              </div>

              {filteredExternal.length > 0 && (
                <div className="mt-section border-t border-border pt-wide">
                  <p className="text-caption font-medium uppercase tracking-wide text-accent-text">
                    Live external work
                  </p>
                  <div className="mt-wide grid gap-wide md:grid-cols-2">
                    {filteredExternal.map((project) => (
                      <article key={project.name} className="border-t-2 border-accent py-wide">
                        <p className="text-caption uppercase tracking-wide text-text-muted">
                          {project.category}
                        </p>
                        <h2 className="mt-tight font-display text-subheading">{project.name}</h2>
                        <p className="mt-tight max-w-reading text-small text-text-muted">{project.description}</p>
                        <p className="mt-tight text-caption text-text-muted">{project.ownership}</p>
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-wide inline-flex min-h-control items-center text-small font-medium underline decoration-border underline-offset-4 hover:text-accent-text"
                        >
                          Visit live website →
                        </a>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          }
        </Container>
      </Section>
    </main>
  );
}
