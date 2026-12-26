type IconProps = { className?: string };

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function LotusIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true" className={className} {...line}>
      <path d="M20 3.5c3.4 4.1 3.4 9.6 0 13.7-3.4-4.1-3.4-9.6 0-13.7Z" />
      <path d="M20 17.4c-2.8-3.2-6.9-4.8-11-4 .9 4.5 4.4 7.8 8.9 8.6" />
      <path d="M20 17.4c2.8-3.2 6.9-4.8 11-4-.9 4.5-4.4 7.8-8.9 8.6" />
      <path d="M7.6 18.6C9.6 24.6 14.4 28 20 28s10.4-3.4 12.4-9.4" />
    </svg>
  );
}

export function StonesIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true" className={className} {...line}>
      <ellipse cx="20" cy="24.5" rx="13" ry="4.8" />
      <ellipse cx="20" cy="16.6" rx="9.8" ry="4" />
      <ellipse cx="20" cy="9.6" rx="6.2" ry="3.2" />
    </svg>
  );
}

export function LeafIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true" className={className} {...line}>
      <path d="M8.5 26.5C8.5 15.8 16 7.6 28.6 6.5c1 12.6-7.2 20-17.8 20Z" />
      <path d="M9 26c4.6-7.4 10.2-12 16.8-15.2" />
    </svg>
  );
}

export function SunIcon({ className = 'h-7 w-7' }: IconProps) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true" className={className} {...line}>
      <circle cx="20" cy="16" r="6.4" />
      <path d="M20 2.5v3.4M20 26.1v3.4M5.5 16h3.4M31.1 16h3.4M9.7 5.7l2.4 2.4M27.9 23.9l2.4 2.4M30.3 5.7l-2.4 2.4M12.1 23.9l-2.4 2.4" />
    </svg>
  );
}

export function ArrowRight({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <path d="M4 12h15M13.5 6.5 20 12l-6.5 5.5" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <path d="M6.5 3.5h2.6l1.4 3.4-1.9 1.5a11.5 11.5 0 0 0 5.6 5.6l1.5-1.9 3.4 1.4v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function MailIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.6" />
      <path d="m3.8 6.7 8.2 6 8.2-6" />
    </svg>
  );
}

export function PinIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.2 6.9h.01" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <path d="M14.8 8.4h2.1V5.3h-2.4c-2.3 0-3.6 1.4-3.6 3.8v1.6H8.6v3.1h2.3V21h3.2v-7.2h2.3l.4-3.1h-2.7V9.4c0-.7.2-1 .7-1Z" />
    </svg>
  );
}

export function CheckIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...line}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export const benefitIcons = {
  strength: LotusIcon,
  stress: StonesIcon,
  flexibility: LeafIcon,
  calm: SunIcon,
} as const;
