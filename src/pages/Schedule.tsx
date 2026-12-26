import Button from '../components/Button';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ScheduleTable from '../components/ScheduleTable';
import { classLevels } from '../data/classes';
import { studio } from '../data/site';

const notes = [
  'Arrive ten minutes early for your first class so we can show you around.',
  'Mats, bolsters, blocks and blankets are provided at no cost.',
  'Classes run to the minute — late arrivals can join quietly.',
  'Cancel a booking up to two hours ahead; no fee, no questions.',
];

export default function Schedule() {
  return (
    <>
      <PageHeader
        eyebrow="This week"
        title="Class Schedule"
        intro="Eight classes a week, seven days a week. Drop in to any session that fits your day — no membership required."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/contact" variant="cream">
            Book a class
          </Button>
          <Button to="/classes" variant="outline-light">
            Explore classes
          </Button>
        </div>
      </PageHeader>

      <section aria-labelledby="timetable-heading" className="bg-cream">
        <div className="shell py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2
                  id="timetable-heading"
                  className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] text-ink"
                >
                  Weekly timetable
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {classLevels.map((level) => (
                    <li
                      key={level}
                      className="rounded-full border border-olive/25 px-3 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-olive"
                    >
                      {level}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-8">
              <ScheduleTable caption="Riverbend Yoga Studio weekly timetable" />
            </Reveal>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Reveal>
                <h3 className="font-serif text-[1.25rem] text-ink">Before you arrive</h3>
                <ul className="mt-4 space-y-3">
                  {notes.map((note) => (
                    <li key={note} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {note}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80}>
                <h3 className="font-serif text-[1.25rem] text-ink">Studio hours</h3>
                <dl className="mt-4 divide-y divide-olive/12 border-y border-olive/12">
                  {studio.hours.map((entry) => (
                    <div key={entry.days} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[0.9rem] text-ink-soft">{entry.days}</dt>
                      <dd className="text-[0.9rem] font-medium text-ink">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.85rem] leading-relaxed text-ink-soft">
                  Drop-ins are $22. A ten-class pass is $190 and never expires.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Your first class is on us."
        text="Tell us which session you would like to try and we will save you a mat."
        ctaLabel="Reserve your first class"
        ctaTo="/contact"
      />
    </>
  );
}
