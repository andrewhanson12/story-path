import { Link } from 'react-router';
import type { EventPreview } from '../types/content';

type EventCardProps = {
  event: EventPreview;
};

const importanceClasses: Record<EventPreview['importance'], string> = {
  essential: 'border-red-300/20 bg-red-500/15 text-red-200',
  recommended: 'border-yellow-300/20 bg-yellow-500/10 text-yellow-200',
  optional: 'border-white/10 bg-white/5 text-slate-300',
};

export default function EventCard({ event }: EventCardProps) {
  return (
    <Link to={`/stories/${event.slug}`} className="group block min-w-[290px] max-w-[290px] flex-shrink-0">
      <article
        className={[
          'relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10 p-5 transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:border-white/25',
          event.backgroundClass,
        ].join(' ')}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        <div className="relative flex min-h-[320px] flex-col justify-between">
          <div className="flex justify-between gap-3">
            <span
              className={[
                'rounded-full border px-3 py-1 text-xs font-bold capitalize',
                importanceClasses[event.importance],
              ].join(' ')}
            >
              {event.importance}
            </span>

            <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs text-slate-300">
              {event.year}
            </span>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-300">Marvel event</p>

            <h3 className="mt-2 text-3xl font-black text-white">{event.title}</h3>

            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">{event.description}</p>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-slate-400">{event.issueCount} issues</span>

              <span className="font-bold text-white transition group-hover:translate-x-1">View →</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
