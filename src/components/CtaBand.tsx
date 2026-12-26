import Button from './Button';

interface CtaBandProps {
  title?: string;
  text?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export default function CtaBand({
  title = 'Ready to Begin Your Yoga Journey?',
  text,
  ctaLabel = 'View Class Schedule',
  ctaTo = '/schedule',
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src="/images/leaves.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(42,52,30,0.68)_0%,rgba(32,42,24,0.6)_100%)]" />
      <div className="shell py-16 text-center md:py-20">
        <h2 className="mx-auto max-w-[26ch] font-serif text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] text-cream">
          {title}
        </h2>
        {text && (
          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-cream/80">{text}</p>
        )}
        <div className="mt-8 flex justify-center">
          <Button to={ctaTo} variant="cream" size="lg">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
