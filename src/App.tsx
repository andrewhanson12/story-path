import { Route, Routes } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import MarvelUniversePage from './pages/MarvelUniversePage';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="mx-auto min-h-screen max-w-[1600px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-400">StoryPath</p>

      <h1 className="mt-4 text-5xl font-black text-white">{title}</h1>

      <p className="mt-5 max-w-2xl text-lg text-slate-400">This page will be built in the next milestone.</p>
    </section>
  );
}

export default function App() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/universes" element={<PlaceholderPage title="Universes" />} />

        <Route path="/universes/marvel" element={<MarvelUniversePage />} />

        <Route path="/universes/:universeSlug" element={<PlaceholderPage title="Universe Coming Soon" />} />

        <Route path="/characters" element={<PlaceholderPage title="Characters" />} />

        <Route path="/characters/:characterSlug" element={<PlaceholderPage title="Character Journey" />} />

        <Route path="/journeys" element={<PlaceholderPage title="Journeys" />} />

        <Route path="/journeys/:journeySlug" element={<PlaceholderPage title="Journey Details" />} />

        <Route path="/search" element={<PlaceholderPage title="Search StoryPath" />} />

        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Routes>
    </RootLayout>
  );
}
