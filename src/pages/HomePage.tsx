import Button from '../components/Button';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-8 text-center">
      <h1 className="text-6xl font-black tracking-tight">StoryPath</h1>

      <p className="mt-6 max-w-2xl text-xl text-slate-400">
        Discover the best way to experience your favorite fictional universes.
      </p>

      <div className="mt-10 flex gap-4">
        <Button>Explore Marvel</Button>

        <Button variant="secondary">Browse Characters</Button>
      </div>
    </main>
  );
}
