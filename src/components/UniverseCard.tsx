import { Link } from 'react-router';
import type { Universe } from '../types/content';

type UniverseCardProps = {
  universe: Universe;
};

export default function UniverseCard({ universe }: UniverseCardProps) {
  const cardContent = (
    <article
      className={[
        'group relative min-h-72 overflow-hidden rounded-2xl border border-white/10 p-6 shadow-2xl transition duration-300',
        universe.backgroundClass,
        universe.status === 'available'
          ? 'cursor-pointer hover:-translate-y-1 hover:scale-[1.015] hover:border-white/25'
          : 'cursor-default opacity-75',
      ].join(' ')}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

      <div className="relative flex h-full min-h-60 flex-col justify-between">
        <div className="flex justify-end">
          <span
            className={[
              'rounded-full border px-3 py-1 text-xs font-bold',
              universe.status === 'available'
                ? 'border-emerald-300/20 bg-emerald-400/10 text-emerald-300'
                : 'border-white/10 bg-black/20 text-slate-400',
            ].join(' ')}
          >
            {universe.status === 'available' ? 'Available' : 'Coming soon'}
          </span>
        </div>

        <div>
          <p className={['text-xs font-bold uppercase tracking-[0.2em]', universe.accentClass].join(' ')}>
            Explore universe
          </p>

          <h3 className="mt-2 text-4xl font-black text-white">{universe.name}</h3>

          <p className="mt-3 max-w-md leading-6 text-slate-300">{universe.description}</p>

          {universe.status === 'available' && (
            <p className="mt-5 font-bold text-white transition group-hover:translate-x-1">Enter universe →</p>
          )}
        </div>
      </div>
    </article>
  );

  if (universe.status === 'available') {
    return <Link to={`/universes/${universe.slug}`}>{cardContent}</Link>;
  }

  return cardContent;
}
