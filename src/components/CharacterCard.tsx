import { Link } from 'react-router';
import type { CharacterJourney } from '../types/content';

type CharacterCardProps = {
  character: CharacterJourney;
};

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link to={`/characters/${character.slug}`} className="group block min-w-[270px] max-w-[270px] flex-shrink-0">
      <article
        className={[
          'relative min-h-[390px] overflow-hidden rounded-2xl border border-white/10 p-5 shadow-xl transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:border-white/25',
          character.backgroundClass,
        ].join(' ')}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

        <div className="relative flex min-h-[350px] flex-col justify-end">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-300">{character.universe}</p>

          <h3 className="mt-2 text-3xl font-black text-white">{character.name}</h3>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">{character.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {character.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-slate-400">{character.storyCount} stories</span>

            <span className="font-bold text-white transition group-hover:translate-x-1">View →</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
