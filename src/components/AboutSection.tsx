import { PROFILE } from '../data/portfolio';
import { FadeIn } from './ui/FadeIn';
import { AnimatedText } from './ui/AnimatedText';
import { ContactButton } from './ui/Buttons';
import {
  OrbitalSphereSculpture,
  IrisLensSculpture,
  LayeredPrismSculpture,
  NeuralClusterSculpture,
} from './ui/CornerSculptures';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Top-Left Corner Sculpture */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] left-[1%] w-[110px] opacity-85 sm:left-[2%] sm:w-[155px] md:left-[4%] md:w-[205px]"
      >
        <OrbitalSphereSculpture className="h-full w-full" />
      </FadeIn>

      {/* Bottom-Left Corner Sculpture */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[3%] w-[95px] opacity-80 sm:left-[6%] sm:w-[135px] md:left-[10%] md:w-[175px]"
      >
        <LayeredPrismSculpture className="h-full w-full" />
      </FadeIn>

      {/* Top-Right Corner Sculpture */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[4%] right-[1%] w-[110px] opacity-85 sm:right-[2%] sm:w-[155px] md:right-[4%] md:w-[205px]"
      >
        <IrisLensSculpture className="h-full w-full" />
      </FadeIn>

      {/* Bottom-Right Corner Sculpture */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[3%] bottom-[8%] w-[120px] opacity-85 sm:right-[6%] sm:w-[165px] md:right-[10%] md:w-[215px]"
      >
        <NeuralClusterSculpture className="h-full w-full" />
      </FadeIn>

      {/* Centered Content Stack */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              id="about-heading"
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={PROFILE.aboutParagraph}
            fontSize="clamp(1rem, 1.85vw, 1.35rem)"
            className="max-w-[640px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          />

          {/* Quiet Unboxed Resume Metadata Line */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs uppercase tracking-widest text-[#BBCCD7]/75 sm:text-sm">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>University at Buffalo</span>
            <span aria-hidden="true">·</span>
            <span>M.S. Computer Science</span>
          </div>
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton label="Contact Me" href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
