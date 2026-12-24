/**
 * Minimalist dark-chrome geometric sculptures for the About section corners,
 * reflecting orbital mechanics, optical vision, neural topology, and layered data.
 */

export function OrbitalSphereSculpture({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="sphereGrad" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#BBCCD7" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#424954" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#121418" stopOpacity="0.95" />
        </radialGradient>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D7E2EA" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#646973" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#D7E2EA" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="56" fill="url(#sphereGrad)" />
      <ellipse
        cx="100"
        cy="100"
        rx="86"
        ry="26"
        stroke="url(#ringGrad)"
        strokeWidth="2.5"
        transform="rotate(-24 100 100)"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="74"
        ry="18"
        stroke="#BBCCD7"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeDasharray="6 6"
        transform="rotate(28 100 100)"
      />
      <circle cx="170" cy="70" r="5" fill="#D7E2EA" />
    </svg>
  );
}

export function LayeredPrismSculpture({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="goldTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="100%" stopColor="#5D6470" />
        </linearGradient>
        <linearGradient id="midSide" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#646973" />
          <stop offset="100%" stopColor="#1B1E24" />
        </linearGradient>
      </defs>
      {/* Bottom Bronze-Slate slab */}
      <path d="M100 112 L164 138 L100 166 L36 138 Z" fill="#2A2D34" stroke="#646973" strokeOpacity="0.5" />
      {/* Middle Silver slab */}
      <path d="M100 76 L160 100 L100 126 L40 100 Z" fill="url(#midSide)" stroke="#BBCCD7" strokeOpacity="0.55" />
      {/* Top Crown slab */}
      <path d="M100 38 L156 60 L100 84 L44 60 Z" fill="url(#goldTop)" fillOpacity="0.88" />
      <line x1="100" y1="84" x2="100" y2="166" stroke="#D7E2EA" strokeOpacity="0.35" strokeDasharray="3 4" />
    </svg>
  );
}

export function IrisLensSculpture({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="irisCore" cx="40%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#D7E2EA" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#3B424D" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="76" stroke="#BBCCD7" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="60" stroke="#D7E2EA" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="12 10" />
      <circle cx="100" cy="100" r="44" fill="url(#irisCore)" stroke="#BBCCD7" strokeOpacity="0.7" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="18" fill="#0C0C0C" stroke="#D7E2EA" strokeOpacity="0.85" strokeWidth="1.5" />
      <circle cx="92" cy="92" r="5" fill="#D7E2EA" fillOpacity="0.9" />
      <line x1="100" y1="12" x2="100" y2="30" stroke="#BBCCD7" strokeOpacity="0.5" strokeWidth="1.5" />
      <line x1="100" y1="170" x2="100" y2="188" stroke="#BBCCD7" strokeOpacity="0.5" strokeWidth="1.5" />
      <line x1="12" y1="100" x2="30" y2="100" stroke="#BBCCD7" strokeOpacity="0.5" strokeWidth="1.5" />
      <line x1="170" y1="100" x2="188" y2="100" stroke="#BBCCD7" strokeOpacity="0.5" strokeWidth="1.5" />
    </svg>
  );
}

export function NeuralClusterSculpture({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="nodeGlow" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="55%" stopColor="#58606E" />
          <stop offset="100%" stopColor="#14161A" />
        </radialGradient>
      </defs>
      <g stroke="#BBCCD7" strokeOpacity="0.4" strokeWidth="1.5">
        <line x1="50" y1="110" x2="112" y2="62" />
        <line x1="50" y1="110" x2="122" y2="140" />
        <line x1="112" y1="62" x2="174" y2="96" />
        <line x1="122" y1="140" x2="174" y2="96" />
        <line x1="112" y1="62" x2="122" y2="140" />
        <line x1="68" y1="48" x2="112" y2="62" />
        <line x1="68" y1="48" x2="50" y2="110" />
      </g>
      <circle cx="112" cy="62" r="20" fill="url(#nodeGlow)" />
      <circle cx="50" cy="110" r="14" fill="url(#nodeGlow)" />
      <circle cx="122" cy="140" r="17" fill="url(#nodeGlow)" />
      <circle cx="174" cy="96" r="22" fill="url(#nodeGlow)" />
      <circle cx="68" cy="48" r="10" fill="url(#nodeGlow)" />
    </svg>
  );
}
