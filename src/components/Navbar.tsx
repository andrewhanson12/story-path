import { NavLink } from 'react-router';

const navigationItems = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Universes',
    path: '/universes',
  },
  {
    label: 'Characters',
    path: '/characters',
  },
  {
    label: 'Journeys',
    path: '/journeys',
  },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#080b12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-10">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 font-black text-white shadow-lg shadow-red-950/40">
              S
            </div>

            <span className="text-xl font-black tracking-tight text-white">StoryPath</span>
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            {navigationItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  [
                    'text-sm font-semibold transition',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/search"
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10"
          >
            Search
          </NavLink>

          <button
            type="button"
            className="hidden rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-slate-200 sm:block"
          >
            Sign in
          </button>
        </div>
      </div>
    </header>
  );
}
