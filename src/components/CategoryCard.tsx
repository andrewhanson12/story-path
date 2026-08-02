import { Link } from 'react-router';
import type { UniverseCategory } from '../types/content';

type CategoryCardProps = {
  category: UniverseCategory;
  universeSlug: string;
};

export default function CategoryCard({ category, universeSlug }: CategoryCardProps) {
  return (
    <Link
      to={`/universes/${universeSlug}/categories/${category.slug}`}
      className="group block min-w-[310px] max-w-[310px] flex-shrink-0"
    >
      <article
        className={[
          'relative min-h-48 overflow-hidden rounded-2xl border border-white/10 p-6 transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:border-white/25',
          category.backgroundClass,
        ].join(' ')}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="relative flex min-h-36 flex-col justify-end">
          <h3 className="text-2xl font-black text-white">{category.name}</h3>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">{category.description}</p>

          <p className="mt-4 text-sm font-bold text-white transition group-hover:translate-x-1">Explore collection →</p>
        </div>
      </article>
    </Link>
  );
}
