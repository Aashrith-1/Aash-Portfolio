import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO, type MarqueeTile } from '../data/portfolio';
import { computeMarqueeOffset } from '../utils/portfolio';
import { SafeImage } from './ui/SafeImage';

function MarqueeCard({ tile }: { tile: MarqueeTile }) {
  if (tile.kind === 'stat') {
    return (
      <div className="flex h-[220px] w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-[#D7E2EA]/15 bg-[#121418] p-7 sm:h-[250px] sm:w-[390px] md:h-[270px] md:w-[420px]">
        <p className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70">
          {tile.sublabel}
        </p>
        <div>
          <div
            className="hero-heading font-black leading-none tracking-tight tabular-nums"
            style={{ fontSize: 'clamp(3.25rem, 5vw, 4.75rem)' }}
          >
            {tile.metric}
          </div>
          <p className="mt-2 text-lg font-medium uppercase tracking-wide text-[#D7E2EA]">
            {tile.label}
          </p>
        </div>
      </div>
    );
  }

  return (
    <figure className="relative h-[220px] w-[340px] shrink-0 overflow-hidden rounded-2xl bg-[#121418] sm:h-[250px] sm:w-[390px] md:h-[270px] md:w-[420px]">
      <SafeImage
        src={tile.image ?? ''}
        alt={tile.alt ?? tile.label}
        fallbackLabel={tile.label}
        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/75 to-transparent p-5 pt-14">
        <div>
          <span className="block text-sm font-medium uppercase tracking-wider text-[#D7E2EA]">
            {tile.label}
          </span>
          <span className="block text-xs font-light tracking-wide text-[#BBCCD7]/80">
            {tile.sublabel}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let rafId: number | null = null;

    const updateOffset = () => {
      const el = sectionRef.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      setOffset(computeMarqueeOffset(window.scrollY, sectionTop, window.innerHeight, 0.3));
    };

    const handleScroll = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = null;
      });
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const rowOneTripled = [...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE];
  const rowTwoTripled = [...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO];

  return (
    <section
      ref={sectionRef}
      aria-label="Work highlights reel"
      className="w-full overflow-hidden bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 scrolls right */}
        <div
          className="flex w-max gap-3 -ml-[520px]"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {rowOneTripled.map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>

        {/* Row 2 scrolls left */}
        <div
          className="flex w-max gap-3 -ml-[120px]"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {rowTwoTripled.map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
