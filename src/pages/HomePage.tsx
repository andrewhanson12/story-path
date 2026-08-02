import { Link } from 'react-router';
import CharacterCard from '../components/CharacterCard';
import ContentRow from '../components/ContentRow';
import SectionHeading from '../components/SectionHeading';
import UniverseCard from '../components/UniverseCard';
import { characterJourneys, featuredJourney, universes } from '../data/homeData';

export default function HomePage() {
  return (
    <>
      <section className={['relative min-h-[78vh] overflow-hidden pt-16', featuredJourney.backgroundClass].join(' ')}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-[1600px] items-center px-5 py-20 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">Featured journey</p>

            <h1 className="mt-5 text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              {featuredJourney.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">{featuredJourney.description}</p>

            <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur">
                {featuredJourney.phaseCount} phases
              </span>

              <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur">
                {featuredJourney.storyCount} curated stories
              </span>

              <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 backdrop-blur">
                Beginner friendly
              </span>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/journeys/${featuredJourney.slug}`}
                className="rounded-xl bg-white px-6 py-3.5 text-center font-black !text-black transition hover:bg-slate-200"
              >
                Start journey
              </Link>

              <Link
                to={`/journeys/${featuredJourney.slug}`}
                className="rounded-xl border border-white/15 bg-white/10 px-6 py-3.5 text-center font-black text-white backdrop-blur transition hover:bg-white/15"
              >
                View details
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-8 bg-[#080b12]">
        <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Explore"
            title="Choose your universe"
            description="Enter a universe, follow its complete roadmap, or search for the character that interests you most."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {universes.map((universe) => (
              <UniverseCard key={universe.id} universe={universe} />
            ))}
          </div>
        </section>

        <section className="border-y border-white/5 bg-white/[0.015] py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Popular now"
              title="Character journeys"
              description="Follow a hero or villain through their defining stories without getting buried in decades of unnecessary issues."
            />

            <ContentRow>
              {characterJourneys.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </ContentRow>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,0.22),transparent_30%),linear-gradient(120deg,#151821,#090b10)] p-8 sm:p-12">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-red-400">Find your next obsession</p>

              <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">Not sure where to begin?</h2>

              <p className="mt-5 text-lg leading-8 text-slate-300">
                Search for any hero, villain, event, creator, genre, or fictional universe. StoryPath will show you the
                best place to start.
              </p>

              <Link
                to="/search"
                className="mt-8 inline-flex rounded-xl bg-red-600 px-6 py-3.5 font-black text-white transition hover:bg-red-500"
              >
                Search StoryPath
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
