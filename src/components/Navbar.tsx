import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Download, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { pickActiveSection } from '../utils/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about', index: '01' },
  { id: 'services', label: 'Skills', href: '#services', index: '02' },
  { id: 'projects', label: 'Projects', href: '#projects', index: '03' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '04' },
] as const;

function formatBuffaloTime() {
  return new Date().toLocaleTimeString('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState(() => formatBuffaloTime());

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId: number | null = null;

    let lastY = window.scrollY;
    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      // Smart bar: tuck away when scrolling down, return on scroll up
      if (y > lastY + 6 && y > 240) setHidden(true);
      else if (y < lastY - 6 || y < 120) setHidden(false);
      lastY = y;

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
    const id = window.setInterval(() => setTime(formatBuffaloTime()), 15000);
    return () => window.clearInterval(id);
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
      animate={{ opacity: 1, y: hidden && !mobileOpen ? -120 : 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-300 ${
        scrolled ? 'px-3 pt-3 sm:px-6 sm:pt-4' : 'px-4 pt-4 sm:px-8 sm:pt-6'
      }`}
    >
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
        }}
        className={`group/bar relative flex w-full max-w-6xl items-center justify-between gap-4 overflow-hidden rounded-full border transition-all duration-300 ${
          scrolled
            ? 'border-[#D7E2EA]/20 bg-[#0C0C0C]/82 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-6'
            : 'border-[#D7E2EA]/12 bg-[#0C0C0C]/45 px-4 py-3 backdrop-blur-md sm:px-6'
        }`}
      >
        {/* Cursor spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/bar:opacity-100"
          style={{
            background:
              'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(182,0,168,0.22), rgba(118,33,176,0.10) 45%, transparent 70%)',
          }}
        />

        {/* Zone 1: Live availability + local time (no name repeat) */}
        <a
          href="#contact"
          aria-label="Open to opportunities. Get in touch"
          className="relative flex shrink-0 items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] py-1.5 pl-3 pr-3.5 transition-colors duration-200 hover:border-emerald-300/60 hover:bg-emerald-400/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA] sm:text-xs md:hidden lg:inline">
            Open to work
          </span>
          <span className="hidden text-[11px] font-light tabular-nums tracking-wider text-[#BBCCD7]/60 2xl:inline">
            · Buffalo {time}
          </span>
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
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors lg:px-4 duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] lg:text-sm ${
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
                  className={`hidden text-[10px] font-semibold tabular-nums transition-opacity duration-200 lg:inline ${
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
            className="hidden items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#14161A]/80 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] md:inline-flex lg:text-sm"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="relative hidden items-center gap-1.5 overflow-hidden rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7] xl:inline-flex lg:text-sm"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 12px rgba(181, 1, 167, 0.35), 3px 3px 10px #7721B1 inset',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Let&apos;s talk</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 blur-sm"
              style={{ animation: 'nav-shimmer 3.2s ease-in-out infinite' }}
            />
          </motion.a>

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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00]"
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
