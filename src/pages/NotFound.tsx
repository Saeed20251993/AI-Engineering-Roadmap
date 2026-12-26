import Button from '../components/Button';

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 max-w-xl font-serif text-[clamp(1.8rem,4vw,2.8rem)] leading-tight text-ink">
          This page has wandered off the mat
        </h1>
        <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-ink-soft">
          The page you were looking for is not here. The class schedule, however, is.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="olive">
            Back to home
          </Button>
          <Button to="/schedule" variant="outline-olive">
            View class schedule
          </Button>
        </div>
      </div>
    </section>
  );
}
