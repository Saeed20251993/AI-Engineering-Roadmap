import Button from '../components/Button';
import BenefitStrip from '../components/BenefitStrip';
import CtaBand from '../components/CtaBand';
import Reveal from '../components/Reveal';
import ScheduleTable from '../components/ScheduleTable';

function Hero() {
  return (
    <section className="relative isolate">
      <div className="relative h-[clamp(21rem,34vw,31rem)] overflow-hidden">
        <img
          src="/images/hero-studio.jpg"
          alt="Sunlit yoga studio with sage mats, plants and warm wooden floors"
          className="absolute inset-0 h-full w-full animate-zoom object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(36,42,25,0.72)_0%,rgba(36,42,25,0.42)_42%,rgba(36,42,25,0.06)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(36,42,25,0.34)_0%,rgba(36,42,25,0)_55%)]" />

        <div className="shell relative flex h-full flex-col justify-center pt-6">
          <h1 className="animate-rise max-w-[34rem] font-serif text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.08] text-cream">
            Find Balance
            <br />
            on Your Mat
          </h1>
          <p
            className="animate-rise mt-4 max-w-[26rem] text-[0.95rem] leading-relaxed text-cream/90 md:text-[1rem]"
            style={{ animationDelay: '120ms' }}
          >
            A welcoming local yoga studio for strength, calm, and everyday well-being.
          </p>
          <div
            className="animate-rise mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Button to="/schedule" variant="olive-light">
              View Class Schedule
            </Button>
            <Button to="/classes" variant="outline-light">
              Explore Classes
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScheduleSection() {
  return (
    <section aria-labelledby="schedule-heading" className="relative border-t border-olive/10 bg-cream">
      <img
        src="/images/studio-corner.jpg"
        alt="Rolled mats and potted plants in a sunlit corner of the studio"
        loading="lazy"
        className="absolute inset-y-0 left-0 hidden h-full w-[15%] object-cover lg:block"
      />
      <div className="px-5 py-12 sm:px-8 md:py-14 lg:py-16">
        <div className="schedule-frame">
            <img
              src="/images/studio-corner.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="mb-10 h-48 w-full rounded-md object-cover sm:h-60 lg:hidden"
            />
            <Reveal>
              <div className="text-center">
                <h2
                  id="schedule-heading"
                  className="font-serif text-[clamp(1.7rem,3.4vw,2.5rem)] leading-tight text-ink"
                >
                  Class Schedule
                </h2>
                <p className="mx-auto mt-3 max-w-md text-[0.875rem] leading-relaxed text-ink-soft">
                  A variety of classes throughout the week to support your practice.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-8 lg:mt-10">
              <ScheduleTable />
            </Reveal>

            <Reveal delay={120} className="mt-6 flex justify-center">
              <Button to="/schedule" variant="outline-olive" size="sm">
                See the full week
              </Button>
            </Reveal>
        </div>
      </div>
    </section>
  );
}

function StudioSection() {
  return (
    <section aria-labelledby="studio-heading" className="border-t border-olive/10 bg-cream">
      <div className="grid items-stretch lg:grid-cols-2">
        <img
          src="/images/studio-room.jpg"
          alt="The main practice room with tall windows, oak floors and rows of sage mats"
          loading="lazy"
          className="h-64 w-full object-cover sm:h-80 lg:h-full"
        />
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 md:px-12 md:py-16 lg:px-14 lg:py-20">
          <Reveal>
            <h2
              id="studio-heading"
              className="font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-tight text-ink"
            >
              Our Studio
            </h2>
            <p className="mt-5 max-w-[34rem] text-[0.925rem] leading-[1.75] text-ink-soft">
              Riverbend Yoga Studio is a local, community-focused space to move, breathe, and reset.
              Our experienced instructors offer thoughtful, accessible classes for every experience
              level in a warm and inclusive environment.
            </p>
            <div className="mt-8">
              <Button to="/studio" variant="olive">
                Learn More About Us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <BenefitStrip />
      <ScheduleSection />
      <StudioSection />
      <CtaBand />
    </>
  );
}
