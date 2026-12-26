import { Link } from 'react-router-dom';
import { weeklySchedule, type ScheduledClass } from '../data/schedule';

interface ScheduleTableProps {
  rows?: ScheduledClass[];
  caption?: string;
  linkClasses?: boolean;
}

export default function ScheduleTable({
  rows = weeklySchedule,
  caption = 'Weekly class schedule',
  linkClasses = true,
}: ScheduleTableProps) {
  return (
    <div className="overflow-hidden rounded-md border border-olive/20 bg-cream-soft">
      <table className="w-full border-collapse text-center">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-olive text-cream">
            <th
              scope="col"
              className="px-2 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.2em] sm:px-4 sm:text-[0.72rem]"
            >
              Day
            </th>
            <th
              scope="col"
              className="px-2 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.2em] sm:px-4 sm:text-[0.72rem]"
            >
              Time
            </th>
            <th
              scope="col"
              className="px-2 py-3 text-left text-[0.66rem] font-semibold uppercase tracking-[0.2em] sm:px-4 sm:text-[0.72rem]"
            >
              Class
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-olive/12">
          {rows.map((row) => (
            <tr
              key={`${row.day}-${row.time}-${row.className}`}
              className="transition-colors duration-200 hover:bg-cream-deep/50"
            >
              <td className="px-2 py-2.5 text-[0.78rem] text-ink/85 sm:px-4 sm:py-3 sm:text-[0.875rem]">
                {row.day}
              </td>
              <td className="whitespace-nowrap px-2 py-2.5 text-[0.78rem] text-ink/85 sm:px-4 sm:py-3 sm:text-[0.875rem]">
                {row.time}
              </td>
              <td className="px-2 py-2.5 text-left text-[0.78rem] font-medium text-ink sm:px-4 sm:py-3 sm:text-[0.875rem]">
                {linkClasses ? (
                  <Link
                    to={`/classes#${row.classId}`}
                    className="underline-offset-4 transition-colors hover:text-olive hover:underline"
                  >
                    {row.className}
                  </Link>
                ) : (
                  row.className
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
