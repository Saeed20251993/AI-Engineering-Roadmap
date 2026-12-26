import { benefits } from '../data/site';
import { benefitIcons } from './Icons';

function cellClasses(index: number) {
  const classes = ['flex flex-col items-center gap-3 px-4 py-9 text-center'];
  if (index % 2 === 1) classes.push('border-l border-olive/15');
  if (index >= 2) classes.push('border-t border-olive/15');
  classes.push(index === 0 ? 'lg:border-l-0' : 'lg:border-l lg:border-olive/15');
  classes.push('lg:border-t-0');
  return classes.join(' ');
}

export default function BenefitStrip() {
  return (
    <section aria-label="What you will find at Riverbend" className="border-b border-olive/10 bg-cream">
      <ul className="shell grid grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => {
          const Icon = benefitIcons[benefit.id];
          return (
            <li key={benefit.id} className={cellClasses(index)}>
              <Icon className="h-9 w-11 text-gold" />
              <span className="text-[0.85rem] font-medium text-ink/90">{benefit.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
