import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { MailIcon, PhoneIcon, PinIcon } from '../components/Icons';
import { studio } from '../data/site';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title="Contact"
        intro="Questions about a class, a private session, or hiring the studio? Send a note and a teacher will reply — usually within a day."
      />

      <section aria-labelledby="contact-heading" className="bg-cream">
        <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <h2 id="contact-heading" className="font-serif text-[1.6rem] text-ink">
              Send a message
            </h2>
            <p className="mt-2 mb-8 max-w-md text-[0.9rem] leading-relaxed text-ink-soft">
              Tell us what you are looking for and we will point you in the right direction.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-md border border-olive/15 bg-cream-soft p-6 md:p-8">
              <h2 className="font-serif text-[1.25rem] text-ink">Visit the studio</h2>
              <ul className="mt-5 space-y-4 text-[0.9rem] text-ink-soft">
                <li className="flex gap-3">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    {studio.address.line1}
                    <br />
                    {studio.address.line2}
                  </span>
                </li>
                <li className="flex gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={studio.phoneHref} className="transition-colors hover:text-olive">
                    {studio.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={`mailto:${studio.email}`}
                    className="transition-colors hover:text-olive"
                  >
                    {studio.email}
                  </a>
                </li>
              </ul>

              <div className="mt-6 border-t border-olive/15 pt-5">
                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                  Studio hours
                </h3>
                <dl className="mt-3 space-y-2">
                  {studio.hours.map((entry) => (
                    <div key={entry.days} className="flex justify-between gap-3">
                      <dt className="text-[0.85rem] text-ink-soft">{entry.days}</dt>
                      <dd className="text-[0.85rem] text-ink">{entry.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={studio.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-olive underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                Open in maps
              </a>
            </div>

            <p className="mt-6 text-[0.82rem] leading-relaxed text-ink-soft">
              Private sessions and studio hire are arranged directly with the teacher — mention it in
              your message and we will follow up with availability and rates.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
