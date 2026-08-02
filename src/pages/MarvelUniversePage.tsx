import { Link } from 'react-router';
import CategoryCard from '../components/CategoryCard';
import CharacterCard from '../components/CharacterCard';
import ContentRow from '../components/ContentRow';
import EventCard from '../components/EventCard';
import SectionHeading from '../components/SectionHeading';
import { marvelCategories, marvelCharacters, marvelDashboard, marvelEvents } from '../data/marvelData';

export default function MarvelUniversePage() {
  return (
    <>
      <section
        className={['relative min-h-[68vh] overflow-hidden pt-16', marvelDashboard.heroBackgroundClass].join(' ')}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[68vh] max-w-[1600px] items-center px-5 py-20 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">Universe</p>

            <h1 className="mt-4 text-6xl font-black tracking-tight text-white sm:text-7xl">{marvelDashboard.name}</h1>

            <p className="mt-4 text-xl font-bold text-red-300 sm:text-2xl">{marvelDashboard.tagline}</p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{marvelDashboard.description}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/journeys/${marvelDashboard.roadmapSlug}`}
                className="rounded-xl bg-white px-6 py-3.5 text-center font-black !text-black transition hover:bg-slate-200"
              >
                Start universe roadmap
              </Link>

              <Link
                to="/characters"
                className="rounded-xl border border-white/15 bg-white/10 px-6 py-3.5 text-center font-black text-white backdrop-blur transition hover:bg-white/15"
              >
                Browse Marvel characters
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-8 bg-[#080b12]">
        <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Start here"
            title="The complete Marvel experience"
            description="Follow a cinematic roadmap that introduces Marvel's major heroes before bringing them together in universe-changing events."
          />

          <article className="overflow-hidden rounded-3xl border border-red-400/20 bg-[radial-gradient(circle_at_15%_20%,rgba(220,38,38,0.55),transparent_30%),radial-gradient(circle_at_82%_75%,rgba(37,99,235,0.42),transparent_42%),linear-gradient(110deg,#20070a,#101827_55%,#07101d)] p-8 sm:p-12">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-red-300">Featured universe roadmap</p>

              <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">{marvelDashboard.roadmapTitle}</h2>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{marvelDashboard.roadmapDescription}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-slate-300">
                  {marvelDashboard.roadmapPhaseCount} phases
                </span>

                <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-slate-300">
                  {marvelDashboard.roadmapStoryCount} curated stories
                </span>

                <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-slate-300">
                  Beginner friendly
                </span>
              </div>

              <Link
                to={`/journeys/${marvelDashboard.roadmapSlug}`}
                className="mt-8 inline-flex rounded-xl bg-red-600 px-6 py-3.5 font-black text-white transition hover:bg-red-500"
              >
                View roadmap
              </Link>
            </div>
          </article>
        </section>

        <section className="border-y border-white/5 bg-white/[0.015] py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Character journeys"
              title="Choose who you want to follow"
              description="Each journey introduces the character through their defining stories, relationships, turning points, and major events."
            />

            <ContentRow>
              {marvelCharacters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </ContentRow>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Browse by collection"
            title="What kind of Marvel story do you want?"
            description="Explore curated paths based on scale, tone, genre, and the corner of Marvel that interests you most."
          />

          <ContentRow>
            {marvelCategories.map((category) => (
              <CategoryCard key={category.id} category={category} universeSlug="marvel" />
            ))}
          </ContentRow>
        </section>

        <section className="border-y border-white/5 bg-white/[0.015] py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Major events"
              title="The stories that changed the universe"
              description="Events work best as payoffs. StoryPath shows you what to read before them and which tie-ins actually matter."
            />

            <ContentRow>
              {marvelEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </ContentRow>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_15%_20%,rgba(147,51,234,0.22),transparent_30%),linear-gradient(120deg,#151821,#090b10)] p-8 sm:p-12">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-purple-300">Discover Marvel</p>

              <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
                Search for any Marvel character or story.
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-300">
                Search Spider-Man, Doctor Doom, the X-Men, Secret Wars, street-level heroes, cosmic stories, or any
                topic that interests you.
              </p>

              <Link
                to="/search"
                className="mt-8 inline-flex rounded-xl bg-white px-6 py-3.5 font-black !text-black transition hover:bg-slate-200"
              >
                Search Marvel
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
