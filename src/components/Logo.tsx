import { LotusIcon } from './Icons';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LotusIcon className="h-9 w-11 shrink-0 text-gold sm:h-10 sm:w-12" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.02rem] tracking-[0.24em] text-cream sm:text-[1.12rem]">
          RIVERBEND
        </span>
        <span className="mt-[0.3rem] text-[0.46rem] font-medium tracking-[0.42em] text-cream/70 sm:text-[0.5rem]">
          YOGA STUDIO
        </span>
      </span>
    </span>
  );
}
