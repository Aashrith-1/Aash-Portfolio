import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharacterProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function RevealChar({ char, range, progress }: CharacterProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  fontSize?: string;
}

export function AnimatedText({ text, className = '', fontSize }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.92', 'end 0.48'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p
      ref={containerRef}
      className={className}
      style={fontSize ? { fontSize } : undefined}
      aria-label={text}
    >
      {words.map((word, wordIdx) => {
        const wordStart = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span key={`w-${wordIdx}`} className="inline-block whitespace-nowrap mr-[0.26em]">
            {Array.from(word).map((char, charIdx) => {
              const globalIdx = wordStart + charIdx;
              const start = globalIdx / totalChars;
              const end = start + 1 / totalChars;
              return (
                <RevealChar
                  key={`c-${globalIdx}`}
                  char={char}
                  range={[start, Math.min(end, 1)]}
                  progress={scrollYProgress}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
