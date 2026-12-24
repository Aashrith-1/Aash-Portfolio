import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { pickActiveSection } from '../utils/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about', index: '01' },
  { id: 'services', label: 'Skills', href: '#services', index: '02' },
  { id: 'projects', label: 'Projects', href: '#projects', index: '03' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '04' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId: number | null = null;

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const measures = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        const top = el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY;
        const height = el ? el.getBoundingClientRect().height : 0;
        return { id: item.id, top, bottom: top + height };
      });

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId('contact');
      } else {
        setActiveId(pickActiveSection(measures, y + Math.max(220, window.innerHeight * 0.35)));
      }
    };

    const handleScroll = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        updateNavState();
        rafId = null;
      });
    };

    updateNavState();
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

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileOpen]);

  const highlightedId = hoveredId ?? activeId;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300 ${
        scrolled ? 'px-3 pt-3 sm:px-6 sm:pt-4' : 'px-4 pt-4 sm:px-8 sm:pt-6'
      }`}
    >
      <div
        className={`relative flex w-full max-w-6xl items-center justify-between gap-4 overflow-hidden rounded-full border transition-all duration-300 ${
          scrolled
            ? 'border-[#D7E2EA]/20 bg-[#0C0C0C]/82 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-6'
            : 'border-[#D7E2EA]/12 bg-[#0C0C0C]/45 px-4 py-3 backdrop-blur-md sm:px-6'
        }`}
      >
        {/* Zone 1: Clean single-element wordmark */}
        <a
          href="#top"
          className="hero-heading whitespace-nowrap shrink-0 text-base font-black uppercase tracking-tight transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7] sm:text-lg"
        >
          {PROFILE.firstName}
        </a>

        {/* Zone 2: Dynamic Sliding-Indicator Nav Dock (desktop) */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden items-center gap-1 rounded-full border border-[#D7E2EA]/12 bg-[#14161A]/75 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = highlightedId === item.id;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-medium uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] lg:text-sm ${
                  isHighlighted
                    ? 'text-[#0C0C0C]'
                    : 'text-[#D7E2EA]/80 hover:text-[#D7E2EA]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-sliding-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#D7E2EA]"
                  />
                )}
                <span
                  className={`text-[10px] font-semibold tabular-nums transition-opacity duration-200 ${
                    isHighlighted ? 'text-[#0C0C0C]/55' : 'text-[#BBCCD7]/45'
                  }`}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (desktop) + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            download="Aashrith_Pandala_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#14161A]/80 px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] md:inline-flex lg:text-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 bg-[#14161A]/85 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Hairline Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#646973] via-[#BBCCD7] to-[#D7E2EA]"
        />
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 top-[74px] overflow-hidden rounded-[28px] border border-[#D7E2EA]/20 bg-[#0C0C0C]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#D7E2EA]/10">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between py-4 px-2 text-2xl font-bold uppercase tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-[#D7E2EA]/75 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-sm font-medium tracking-widest text-[#BBCCD7]/55 tabular-nums">
                      {item.index}
                    </span>
                  </a>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
            download="Aashrith_Pandala_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 px-2 text-lg font-medium uppercase tracking-widest text-[#BBCCD7] transition-colors hover:text-white"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
