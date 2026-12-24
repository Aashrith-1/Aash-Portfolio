import { useEffect } from 'react';
import { X, ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './ui/SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#D7E2EA]/25 bg-[#0C0C0C] text-[#D7E2EA] sm:rounded-[36px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/80 text-[#D7E2EA] backdrop-blur-sm transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Banner Visual */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[28px] bg-[#14161A] sm:rounded-t-[36px]">
          <SafeImage
            src={project.mainImage}
            alt={project.mainImageAlt}
            fallbackLabel={project.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/55 to-transparent p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/80">
              Project {project.number} · {project.category}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 text-2xl font-black uppercase leading-tight tracking-tight text-[#D7E2EA] sm:text-4xl"
            >
              {project.name}
            </h2>
          </div>
        </div>

        {/* Body Details */}
        <div className="space-y-8 p-6 sm:p-8 md:p-10">
          <p className="text-base font-light leading-relaxed text-[#D7E2EA]/90 sm:text-lg">
            {project.summary}
          </p>

          {/* Key Outcomes */}
          <div className="grid grid-cols-1 gap-4 border-y border-[#D7E2EA]/15 py-6 sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-2xl font-bold text-[#D7E2EA] tabular-nums sm:text-3xl">
                  {metric.value}
                </div>
                <div className="text-xs font-light uppercase tracking-wider text-[#BBCCD7]/70 sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#BBCCD7]">
              Key Engineering Highlights
            </h3>
            <ul className="space-y-3">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm font-light leading-relaxed text-[#D7E2EA]/85 sm:text-base"
                >
                  <span className="shrink-0 font-semibold text-[#BBCCD7] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#BBCCD7]">
              Technologies Used
            </h3>
            <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill-btn inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-medium uppercase tracking-widest text-white transition-all hover:brightness-110 sm:text-sm"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source</span>
              </a>
            )}
            {!project.liveDemoUrl && !project.githubUrl && (
              <p className="text-sm font-light text-[#BBCCD7]/70">
                Desktop computer-vision prototype — reach out via the contact section for a walkthrough or repository access.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
