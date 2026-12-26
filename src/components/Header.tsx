import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, studio } from '../data/site';
import Logo from './Logo';
import { PhoneIcon } from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-olive text-cream">
      <div className="shell grid h-16 grid-cols-[1fr_auto] items-center gap-6 md:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          aria-label="Riverbend Yoga Studio — home"
          className="rounded-sm py-1 focus-visible:outline-offset-4"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center justify-self-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[0.875rem] font-medium tracking-[0.01em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:text-white ${
                  isActive
                    ? 'text-cream after:scale-x-100'
                    : 'text-cream/80 after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 flex h-11 w-11 items-center justify-center justify-self-end rounded-md text-cream transition-colors hover:bg-cream/10 lg:hidden"
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                open ? 'top-1/2 rotate-45' : 'top-0.5'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-px w-6 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                open ? 'top-1/2 -rotate-45' : 'top-[calc(100%-0.125rem)]'
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full grid overflow-hidden border-t border-cream/10 bg-olive-dark shadow-[0_18px_30px_-20px_rgba(0,0,0,0.6)] transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden ${
          open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="shell flex flex-col py-2">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `border-b border-cream/10 py-3.5 text-[0.95rem] transition-colors last:border-0 ${
                    isActive ? 'text-gold' : 'text-cream/85 hover:text-cream'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={studio.phoneHref}
              className="mt-3 mb-2 inline-flex items-center gap-2 text-[0.85rem] text-cream/70 hover:text-cream"
            >
              <PhoneIcon className="h-4 w-4 text-gold" />
              {studio.phone}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
