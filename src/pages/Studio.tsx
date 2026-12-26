import Button from '../components/Button';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { LeafIcon, LotusIcon, MailIcon, StonesIcon } from '../components/Icons';
import { studio } from '../data/site';
import { studioAmenities, studioValues, teachers } from '../data/studio';

const valueIcons = {
  lotus: LotusIcon,
  stones: StonesIcon,
  leaf: LeafIcon,
};

export default function Studio() {
  return (
    <>
      <PageHeader
        eyebrow="Since 2016"
        title="Our Studio"
        intro="A quiet corner of Austin, a room full of daylight, and a community that has been practising together for a decade."
      />

      <section aria-labelledby="story-heading" className="bg-cream">
        <div className="shell grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <img
              src="/images/hero-studio.jpg"
              alt="The main studio room at golden hour with plants, candles and mats laid out"
              className="aspect-[5/4] w-full rounded-md object-cover"
            />
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="story-heading"
              className="font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-tight text-ink"
            >
              A room to exhale in
            </h2>
            <div className="mt-5 space-y-4 text-[0.925rem] leading-[1.75] text-ink-soft">
              <p>
                Riverbend began in 2016 with one room, six mats and a simple idea: a yoga studio
                should feel like somewhere you can put your bags down and stop performing. Ten years
                later we teach eight classes a week to a few hundred neighbours, and the room still
                holds twelve mats — no more.
              </p>
              <p>
                We keep the lights warm and the mirrors out. Teachers are trained to adapt every
                sequence, so a first-timer and a twenty-year practitioner can share the same class
                without either feeling out of place.
              </p>
            </div>
            <p className="mt-6 font-serif text-[1.05rem] italic text-olive">Maya Ellison, Founder</p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="border-y border-olive/10 bg-cream-deep/50">
        <div className="shell py-14 md:py-16">
          <h2 id="values-heading" className="sr-only">
            What makes Riverbend different
          </h2>
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {studioValues.map((value, index) => {
              const Icon = valueIcons[value.icon];
              return (
                <Reveal key={value.title} delay={index * 70}>
                  <div className="h-full">
                    <Icon className="h-9 w-11 text-gold" />
                    <h3 className="mt-4 font-serif text-[1.2rem] text-ink">{value.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{value.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="space-heading" className="bg-cream">
        <div className="shell grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <img
              src="/images/studio-room.jpg"
              alt="Rows of mats on oak floors beside tall windows"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="space-heading"
              className="font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-tight text-ink"
            >
              The space
            </h2>
            <p className="mt-4 max-w-md text-[0.925rem] leading-[1.75] text-ink-soft">
              Two practice rooms, a small library of props, and a courtyard where people linger after
              class. Everything you need is already here.
            </p>
            <ul className="mt-6 space-y-3">
              {studioAmenities.map((amenity) => (
                <li key={amenity} className="flex gap-3 text-[0.9rem] text-ink/85">
                  <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {amenity}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.85rem] text-ink-soft">
              {studio.address.line1}, {studio.address.line2}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={studio.mapsUrl} variant="outline-olive" size="sm">
                Get directions
              </Button>
              <Button to="/contact" variant="olive" size="sm">
                Ask about studio hire
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="teachers-heading" className="border-t border-olive/10 bg-cream">
        <div className="shell py-14 md:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">The teachers</p>
              <h2
                id="teachers-heading"
                className="mt-3 font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-tight text-ink"
              >
                People you will practise with
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-10">
            {teachers.map((teacher, index) => (
              <Reveal key={teacher.name} delay={index * 60}>
                <article className="group flex h-full gap-5 rounded-md border border-olive/15 bg-cream-soft p-6 transition-colors duration-300 hover:border-olive/35">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 font-serif text-[1.05rem] text-olive transition-colors duration-300 group-hover:bg-olive group-hover:text-cream"
                  >
                    {teacher.initials}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.2rem] text-ink">{teacher.name}</h3>
                    <p className="mt-0.5 text-[0.75rem] uppercase tracking-[0.14em] text-olive">
                      {teacher.role}
                    </p>
                    <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">
                      {teacher.bio}
                    </p>
                    <p className="mt-3 text-[0.75rem] text-ink-soft/90">{teacher.focus}</p>
                    <a
                      href={`mailto:${teacher.email}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-olive underline-offset-4 transition-colors hover:text-gold hover:underline"
                    >
                      <MailIcon className="h-3.5 w-3.5" />
                      Email {teacher.name.split(' ')[0]}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come and see the room."
        text="The best way to know if a studio suits you is to stand in it."
        ctaLabel="Plan your first visit"
        ctaTo="/contact"
      />
    </>
  );
}
