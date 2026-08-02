export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b12] px-5 py-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} StoryPath</p>

        <p>
          StoryPath is an unofficial discovery platform. All characters and publications belong to their respective
          owners.
        </p>
      </div>
    </footer>
  );
}
