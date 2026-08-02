import { useState } from 'react';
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#080b12]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-10">
            <NavLink to="/" onClick={closeMobileMenu} className="flex items-center gap-3">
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

          <div className="hidden items-center gap-3 md:flex">
            <NavLink
              to="/search"
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10"
            >
              Search
            </NavLink>

            <button
              type="button"
              className="rounded-lg bg-white px-4 py-2 text-sm font-bold !text-black transition hover:bg-slate-200"
            >
              Sign in
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((currentValue) => !currentValue)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 md:hidden"
          >
            <span
              className={[
                'block h-0.5 w-5 bg-white transition',
                isMobileMenuOpen ? 'translate-y-2 rotate-45' : '',
              ].join(' ')}
            />

            <span className={['block h-0.5 w-5 bg-white transition', isMobileMenuOpen ? 'opacity-0' : ''].join(' ')} />

            <span
              className={[
                'block h-0.5 w-5 bg-white transition',
                isMobileMenuOpen ? '-translate-y-2 -rotate-45' : '',
              ].join(' ')}
            />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-white/10 py-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    [
                      'rounded-lg px-4 py-3 text-sm font-semibold transition',
                      isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <NavLink
                to="/search"
                onClick={closeMobileMenu}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Search
              </NavLink>

              <button
                type="button"
                className="mt-2 rounded-lg bg-white px-4 py-3 text-left text-sm font-bold !text-black transition hover:bg-slate-200"
              >
                Sign in
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
