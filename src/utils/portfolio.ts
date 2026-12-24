import type { ProjectItem } from '../data/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError('min must be less than or equal to max');
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes horizontal marquee offset matching scroll progression.
 * Matches: (scrollY - sectionTop + viewportHeight) * speed
 */
export function computeMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  viewportHeight: number,
  speed = 0.3,
): number {
  return (scrollY - sectionTop + viewportHeight) * speed;
}

/**
 * Computes sticky-card resting scale so earlier cards recede behind later cards.
 */
export function computeCardTargetScale(index: number, totalCards: number): number {
  if (totalCards <= 0) {
    return 1;
  }
  const safeIndex = clamp(index, 0, totalCards - 1);
  return 1 - (totalCards - 1 - safeIndex) * 0.03;
}

/**
 * Computes character reveal opacity between 0.2 and 1 based on scroll progress.
 */
export function computeCharOpacity(
  progress: number,
  charIndex: number,
  totalChars: number,
): number {
  if (totalChars <= 0) {
    return 1;
  }
  const start = charIndex / totalChars;
  const end = start + 1 / totalChars;
  const clamped = clamp(progress, 0, 1);
  if (clamped <= start) {
    return 0.2;
  }
  if (clamped >= end) {
    return 1;
  }
  const ratio = (clamped - start) / (end - start);
  return Number((0.2 + ratio * 0.8).toFixed(4));
}

export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }
  return errors;
}

export function buildMailtoHref(recipientEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${input.name.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export type ProjectDomainFilter = 'all' | ProjectItem['domain'];

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectDomainFilter,
): ProjectItem[] {
  if (filter === 'all') {
    return projects;
  }
  return projects.filter((project) => project.domain === filter);
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
): number {
  const maxScroll = Math.max(scrollHeight - viewportHeight, 1);
  return clamp(scrollY / maxScroll, 0, 1);
}

export interface SectionMeasure {
  id: string;
  top: number;
  bottom: number;
}

/**
 * Picks the section currently crossing the viewport reading anchor (top + offset),
 * returning null when above the first section (e.g. inside the hero).
 */
export function pickActiveSection(
  sections: SectionMeasure[],
  anchorY: number,
): string | null {
  for (let i = sections.length - 1; i >= 0; i -= 1) {
    const section = sections[i];
    if (section.top <= anchorY) {
      return section.id;
    }
  }
  return null;
}

