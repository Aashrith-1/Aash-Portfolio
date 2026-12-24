import {
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP,
  SKILL_GROUPS,
} from '../data/portfolio';
import { FadeIn } from './ui/FadeIn';

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 w-full rounded-t-[40px] bg-[#FFFFFF] px-5 pt-20 pb-28 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-32 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          id="services-heading"
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* 01 - 05 Capabilities List */}
      <div className="mx-auto max-w-5xl">
        {CAPABILITIES.map((service, index) => (
          <FadeIn
            key={service.number}
            delay={index * 0.08}
            y={28}
            className="flex flex-col gap-4 border-t border-[#0C0C0C]/15 py-8 last:border-b sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:gap-14 md:py-12"
          >
            <span
              className="shrink-0 font-black leading-none tracking-tight text-[#0C0C0C] tabular-nums sm:w-[160px] md:w-[210px]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {service.number}
            </span>

            <div className="flex flex-col gap-2">
              <h3
                className="font-medium uppercase leading-tight tracking-wide text-[#0C0C0C]"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]/70"
                style={{ fontSize: 'clamp(0.9rem, 1.45vw, 1.2rem)' }}
              >
                {service.description}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#0C0C0C]/55 sm:text-sm">
                {service.tools.join(' · ')}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Resume Background Grid: Education, Technical Stack, Certifications, Leadership */}
      <div className="mx-auto mt-24 max-w-5xl sm:mt-28 md:mt-32">
        {/* Education */}
        <FadeIn y={24} className="mb-16 sm:mb-20">
          <div className="mb-8 flex items-baseline justify-between border-b border-[#0C0C0C]/15 pb-4">
            <h3 className="text-2xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-3xl">
              Education
            </h3>
            <span className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/55">
              Academic Background
            </span>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-col gap-2 border-b border-[#0C0C0C]/15 pb-6 md:border-b-0 md:pb-0"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/55">
                    {edu.period} · {edu.location}
                  </p>
                  <h4 className="mt-1 text-xl font-semibold leading-snug text-[#0C0C0C] sm:text-2xl">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-base font-light text-[#0C0C0C]/75">
                    {edu.degree}
                  </p>
                </div>
                {edu.detail && (
                  <p className="text-sm font-medium text-[#0C0C0C]/85 tabular-nums">
                    {edu.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Technical Skills */}
        <FadeIn y={24} className="mb-16 sm:mb-20">
          <div className="mb-8 flex items-baseline justify-between border-b border-[#0C0C0C]/15 pb-4">
            <h3 className="text-2xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-3xl">
              Technical Skills
            </h3>
            <span className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/55">
              Core Toolkit
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="border-b border-[#0C0C0C]/10 pb-5">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#0C0C0C]">
                  {group.category}
                </h4>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#0C0C0C]/70">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Certifications & Leadership */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <FadeIn y={24} className="lg:col-span-2">
            <div className="mb-6 border-b border-[#0C0C0C]/15 pb-4">
              <h3 className="text-2xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-3xl">
                Certifications &amp; Training
              </h3>
            </div>
            <ul className="divide-y divide-[#0C0C0C]/12">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <span className="text-base font-medium text-[#0C0C0C]">{cert.title}</span>
                  <span className="text-sm font-light text-[#0C0C0C]/60 shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn y={24}>
            <div className="mb-6 border-b border-[#0C0C0C]/15 pb-4">
              <h3 className="text-2xl font-bold uppercase tracking-tight text-[#0C0C0C] sm:text-3xl">
                Leadership
              </h3>
            </div>
            <ul className="divide-y divide-[#0C0C0C]/12">
              {LEADERSHIP.map((item) => (
                <li key={item.organization} className="py-3.5">
                  <span className="block text-base font-medium text-[#0C0C0C]">
                    {item.organization}
                  </span>
                  <span className="block text-sm font-light text-[#0C0C0C]/65">
                    {item.role}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
