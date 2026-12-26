import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'olive' | 'olive-light' | 'cream' | 'outline-light' | 'outline-olive' | 'dark';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-[0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60';

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[0.8rem]',
  md: 'px-5 py-2.5 text-[0.875rem]',
  lg: 'px-6 py-3 text-[0.9rem]',
};

const variants: Record<Variant, string> = {
  olive: 'bg-olive text-cream hover:bg-olive-dark',
  'olive-light': 'bg-olive-light text-cream shadow-[0_1px_0_rgba(0,0,0,0.08)] hover:bg-[#55613c]',
  cream: 'bg-cream text-olive hover:bg-white',
  'outline-light': 'border border-cream/70 text-cream hover:bg-cream hover:text-olive',
  'outline-olive': 'border border-olive/45 text-olive hover:bg-olive hover:text-cream',
  dark: 'bg-olive-dark text-cream hover:bg-olive',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
}

export default function Button({
  variant = 'olive',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
