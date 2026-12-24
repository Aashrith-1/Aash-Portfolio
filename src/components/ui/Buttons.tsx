import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  className?: string;
  ariaLabel?: string;
}

export function ContactButton({
  label = 'Contact Me',
  onClick,
  href,
  type = 'button',
  className = '',
  ariaLabel,
}: ContactButtonProps) {
  const classes = `contact-pill-btn inline-flex items-center justify-center rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${className}`;

  if (type === 'submit' || onClick || !href) {
    return (
      <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {label}
      </button>
    );
  }

  return (
    <a href={href} aria-label={ariaLabel} className={classes}>
      {label}
    </a>
  );
}

interface LiveProjectButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: string;
}

export function LiveProjectButton({
  label = 'Live Project',
  onClick,
  href,
  className = '',
  ariaLabel,
  target,
  rel,
}: LiveProjectButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-2.5 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BBCCD7] ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} aria-label={ariaLabel} className={classes}>
        {label}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
      {label}
    </button>
  );
}
