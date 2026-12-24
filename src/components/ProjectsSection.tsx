import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import {
  computeCardTargetScale,
  filterProjects,
  type ProjectDomainFilter,
} from '../utils/portfolio';
import { FadeIn } from './ui/FadeIn';
import { LiveProjectButton } from './ui/Buttons';
import { SafeImage } from './ui/SafeImage';

const DOMAIN_TABS: { value: ProjectDomainFilter; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'ai-cv', label: 'Computer Vision' },
  { value: 'data-ml', label: 'Data & 3D ML' },
  { value: 'fullstack-ai', label: 'Healthcare AI' },
];

interface StackedCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onSelect: (project: ProjectItem) => void;
}

function StackedProjectCard({ project, index, totalCards, onSelect }: StackedCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = computeCardTargetScale(index, totalCards);
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={wrapperRef} className="relative flex w-full items-start justify-center sm:min-h-[78vh]">
      <motion.article
        style={{
          scale,
          top: `calc(3rem + ${index * 24}px)`,
        }}
        className="sticky w-full max-w-6xl rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[48px] sm:p-6 md:rounded-[52px] md:p-7"
      >
        {/* Top Row */}
        <div className="mb-4 flex flex-col justify-between gap-4 sm:mb-5 md:flex-row md:items-center md:gap-8">
          <div className="flex items-center gap-4 sm:gap-7">
            <span
              className="shrink-0 font-black leading-none tracking-tight text-[#D7E2EA] tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.2rem)' }}
            >
              {project.number}
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70 sm:text-sm">
                {project.category}
              </p>
              <h3
                className="font-semibold uppercase leading-tight tracking-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2.25rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiveProjectButton
              label="Live Project"
              ariaLabel={`Open case study for ${project.name}`}
              onClick={() => onSelect(project)}
            />
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.name}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7]"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Two-Column Media Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-10 md:gap-5">
          {/* Left Column (40%) */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`Inspect architecture visual for ${project.name}`}
              className="group relative w-full overflow-hidden rounded-[24px] bg-[#14161A] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7] sm:rounded-[32px] md:rounded-[36px]"
              style={{ height: 'clamp(120px, 13.5vw, 185px)' }}
            >
              <SafeImage
                src={project.detailImage}
                alt={project.detailImageAlt}
                fallbackLabel={project.category}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>

            <div
              className="flex flex-col justify-between rounded-[24px] bg-[#14161A] p-5 sm:rounded-[32px] sm:p-6 md:rounded-[36px]"
              style={{ minHeight: 'clamp(150px, 16vw, 225px)' }}
            >
              <div className="space-y-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xl font-bold leading-tight text-[#D7E2EA] tabular-nums sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="text-xs font-light uppercase tracking-wider text-[#BBCCD7]/70">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-light leading-relaxed text-[#BBCCD7]/75">
                {project.stack.slice(0, 5).join(' · ')}
              </p>
            </div>
          </div>

          {/* Right Column (60%) */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View full case study for ${project.name}`}
            className="group relative min-h-[240px] w-full overflow-hidden rounded-[24px] bg-[#14161A] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7] sm:rounded-[32px] md:col-span-6 md:h-full md:rounded-[36px]"
          >
            <SafeImage
              src={project.mainImage}
              alt={project.mainImageAlt}
              fallbackLabel={project.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C0C0C]/90 via-[#0C0C0C]/35 to-transparent p-6 sm:p-8">
              <p className="max-w-lg text-sm font-light leading-relaxed text-[#D7E2EA] sm:text-base">
                {project.tagline}
              </p>
            </div>
          </button>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectDomainFilter>('all');
  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 -mt-10 w-full rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
      style={{ overflowX: 'clip' }}
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={40}>
          <h2
            id="projects-heading"
            className="hero-heading mb-8 text-center font-black uppercase leading-none tracking-tight sm:mb-10"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Functional Domain Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mx-auto mb-12 flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/15 bg-[#14161A] p-1.5 sm:mb-16"
        >
          {DOMAIN_TABS.map((tab) => {
            const isActive = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.value)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] sm:px-5 sm:text-sm ${
                  isActive
                    ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                    : 'text-[#D7E2EA]/75 hover:text-[#D7E2EA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Sticky Stacking Cards */}
        <div className="flex flex-col gap-10">
          {visibleProjects.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={visibleProjects.length}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
