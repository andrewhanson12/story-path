export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
        <h1 className="text-4xl font-black text-white">StoryPath</h1>

        <p className="mt-4 text-slate-400">Your journey through fictional universes starts here.</p>

        <button className="mt-6 rounded-lg bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-500">
          Explore stories
        </button>
      </div>
    </main>
  );
}
