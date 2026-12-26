import { Link } from 'react-router-dom';
import { navigation, studio } from '../data/site';
import Logo from './Logo';
import NewsletterForm from './NewsletterForm';
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
};

export default function Footer() {
  return (
    <footer className="bg-olive-dark text-cream">
      <div className="shell grid gap-12 py-14 md:py-16 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr] lg:gap-10">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-[0.875rem] leading-relaxed text-cream/70">
            A community-focused studio in Austin, Texas. Twelve mats, natural light, and teachers
            who know your name.
          </p>
          <ul className="mt-6 flex items-center gap-3">
            {studio.socials.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${studio.name} on ${social.label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream/50">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[0.875rem] text-cream/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream/50">
            Visit
          </h2>
          <ul className="mt-4 space-y-3 text-[0.875rem] text-cream/80">
            <li className="flex gap-2.5">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {studio.address.line1}
                <br />
                {studio.address.line2}
              </span>
            </li>
            <li className="flex gap-2.5">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={studio.phoneHref} className="transition-colors hover:text-gold">
                {studio.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${studio.email}`} className="transition-colors hover:text-gold">
                {studio.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream/50">
            Stay in touch
          </h2>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col gap-2 py-6 text-[0.75rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Riverbend Yoga Studio. All rights reserved.</p>
          <p>1204 Willow Creek Road, Austin, Texas</p>
        </div>
      </div>
    </footer>
  );
}
