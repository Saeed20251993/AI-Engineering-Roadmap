import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, intro, children }: PageHeaderProps) {
  return (
    <section className="bg-olive text-cream">
      <div className="shell py-14 md:py-20">
        {eyebrow && (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.1]">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-cream/80 md:text-[1rem]">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
