import { ASSETS, PROFILE } from '../data/portfolio';
import { FadeIn } from './ui/FadeIn';
import { Magnet } from './ui/Magnet';
import { ContactButton } from './ui/Buttons';
import { SafeImage } from './ui/SafeImage';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex h-screen min-h-[640px] w-full flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top clearance for the fixed dynamic Navbar */}
      <div className="h-[76px] shrink-0 sm:h-[88px]" aria-hidden="true" />

      {/* Massive Gradient Headline */}
      <div className="relative z-20 w-full overflow-hidden px-3 text-center sm:px-6 md:px-8 mt-2 sm:mt-1 md:-mt-2">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading w-full whitespace-nowrap font-black uppercase leading-[0.92] tracking-tight select-none"
            style={{ fontSize: 'clamp(2.65rem, 11.1vw, 11.5rem)' }}
          >
            Hi, i&rsquo;m {PROFILE.firstName}
          </h1>
        </FadeIn>
      </div>

      {/* Centered Animated 3D Portrait with Magnetic Cursor Follow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[330px] -translate-x-1/2 -translate-y-[46%] sm:top-auto sm:bottom-0 sm:w-[400px] sm:translate-y-0 md:w-[470px] lg:w-[530px] xl:w-[570px]">
        <FadeIn delay={0.55} y={30}>
          <div className="pointer-events-auto">
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <div className="portrait-float relative mx-auto aspect-[3/4] max-h-[75vh] w-full overflow-hidden">
                <SafeImage
                  src={ASSETS.heroPortrait}
                  alt="Stylized 3D animated portrait of Aashrith Pandala"
                  fallbackLabel={PROFILE.fullName}
                  loading="eager"
                  className="portrait-vignette h-full w-full object-cover object-top"
                />
                {/* Soft bottom gradient fade so portrait melts seamlessly into #0C0C0C */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/70 to-transparent"
                />
              </div>
            </Magnet>
          </div>
        </FadeIn>
      </div>

      {/* Spacer pushes bottom bar down cleanly while keeping portrait centered */}
      <div className="flex-1" aria-hidden="true" />

      {/* Bottom Bar: Left role statement + Right ContactButton */}
      <div className="relative z-30 flex w-full items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} className="max-w-[190px] sm:max-w-[240px] md:max-w-[300px]">
          <p
            className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: 'clamp(0.75rem, 1.35vw, 1.35rem)' }}
          >
            {PROFILE.roleLine}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label="Contact Me" href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
