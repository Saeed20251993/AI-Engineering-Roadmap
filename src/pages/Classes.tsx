import { Link } from 'react-router-dom';
import Button from '../components/Button';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { yogaClasses } from '../data/classes';

export default function Classes() {
  return (
    <>
      <PageHeader
        eyebrow="Practice with us"
        title="Classes"
        intro="Seven weekly classes, taught in a room that holds twelve mats. Every class offers modifications, so you can practise at the pace your body is asking for today."
      />

      <section className="bg-cream">
        <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <img
              src="/images/studio-corner.jpg"
              alt="Rolled yoga mats and potted plants beside a sunlit wall"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-md object-cover"
            />
            <div className="mt-6 rounded-md border border-olive/20 bg-cream-soft p-6">
              <p className="eyebrow">New here?</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
                Your first class is free for local residents. Come ten minutes early, bring water,
                and borrow everything else from us.
              </p>
              <Button to="/contact" variant="olive" size="sm" className="mt-4">
                Book your first class
              </Button>
            </div>
          </aside>

          <div>
            <ul className="divide-y divide-olive/12 border-t border-olive/12">
              {yogaClasses.map((yogaClass, index) => (
                <li key={yogaClass.id}>
                  <Reveal>
                    <article id={yogaClass.id} className="scroll-mt-28 py-8 md:py-10">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-serif text-[0.95rem] text-gold">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h2 className="font-serif text-[1.5rem] leading-tight text-ink md:text-[1.75rem]">
                          {yogaClass.name}
                        </h2>
                        <span className="text-[0.72rem] uppercase tracking-[0.14em] text-olive">
                          {yogaClass.level}
                        </span>
                        <span className="text-[0.78rem] text-ink-soft">{yogaClass.duration}</span>
                      </div>
                      <p className="mt-3 text-[0.95rem] font-medium text-ink/90">
                        {yogaClass.summary}
                      </p>
                      <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">
                        {yogaClass.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <ul className="flex flex-wrap gap-2">
                          {yogaClass.focus.map((focus) => (
                            <li
                              key={focus}
                              className="rounded-full border border-olive/20 px-3 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-olive"
                            >
                              {focus}
                            </li>
                          ))}
                        </ul>
                        <Link
                          to="/schedule"
                          className="text-[0.82rem] font-medium text-olive underline-offset-4 transition-colors hover:text-gold hover:underline"
                        >
                          See class times
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        text="Tell us a little about your practice and we will point you to the right class."
        ctaLabel="Talk to a teacher"
        ctaTo="/contact"
      />
    </>
  );
}
