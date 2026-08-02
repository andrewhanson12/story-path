import type { CharacterJourney, FeaturedJourney, Universe } from '../types/content';

export const universes: Universe[] = [
  {
    id: 'marvel',
    name: 'Marvel',
    slug: 'marvel',
    description: 'Heroes, mutants, cosmic wars, street-level legends, and universe-changing events.',
    status: 'available',
    accentClass: 'text-red-300',
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.75),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.45),transparent_40%),linear-gradient(135deg,#24070b,#111827)]',
  },
  {
    id: 'dc',
    name: 'DC',
    slug: 'dc',
    description: 'Explore legendary heroes, dark cities, cosmic crises, and generations of legacy.',
    status: 'coming-soon',
    accentClass: 'text-blue-300',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.75),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(250,204,21,0.35),transparent_40%),linear-gradient(135deg,#07172f,#111827)]',
  },
  {
    id: 'star-wars',
    name: 'Star Wars',
    slug: 'star-wars',
    description: 'Follow Jedi, Sith, rebels, empires, and heroes across an entire galaxy.',
    status: 'coming-soon',
    accentClass: 'text-yellow-200',
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_25%,rgba(250,204,21,0.55),transparent_25%),radial-gradient(circle_at_80%_70%,rgba(37,99,235,0.5),transparent_35%),linear-gradient(135deg,#05070d,#172033)]',
  },
  {
    id: 'invincible',
    name: 'Invincible',
    slug: 'invincible',
    description: 'A complete superhero coming-of-age story filled with heart, violence, and enormous stakes.',
    status: 'coming-soon',
    accentClass: 'text-yellow-200',
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(250,204,21,0.65),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(56,189,248,0.6),transparent_40%),linear-gradient(135deg,#172033,#082f49)]',
  },
];

export const characterJourneys: CharacterJourney[] = [
  {
    id: 'spider-man',
    name: 'Spider-Man',
    slug: 'spider-man',
    universe: 'Marvel',
    description: 'Responsibility, loss, humor, heroism, and the difficult process of growing up.',
    storyCount: 12,
    tags: ['Beginner friendly', 'Emotional', 'Street-level'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_30%_15%,rgba(239,68,68,0.8),transparent_35%),radial-gradient(circle_at_75%_75%,rgba(37,99,235,0.65),transparent_45%),linear-gradient(160deg,#180607,#101827)]',
  },
  {
    id: 'doctor-doom',
    name: 'Doctor Doom',
    slug: 'doctor-doom',
    universe: 'Marvel',
    description: 'Follow Victor von Doom from brilliant rival to monarch, sorcerer, conqueror, and god.',
    storyCount: 11,
    tags: ['Villain journey', 'Political', 'Cosmic'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_30%_20%,rgba(74,222,128,0.55),transparent_35%),radial-gradient(circle_at_75%_75%,rgba(148,163,184,0.45),transparent_45%),linear-gradient(160deg,#07150c,#172033)]',
  },
  {
    id: 'daredevil',
    name: 'Daredevil',
    slug: 'daredevil',
    universe: 'Marvel',
    description: "Crime, faith, guilt, identity, and redemption in the streets of Hell's Kitchen.",
    storyCount: 9,
    tags: ['Mature', 'Crime', 'Street-level'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.75),transparent_35%),linear-gradient(155deg,#230305,#111827)]',
  },
  {
    id: 'x-men',
    name: 'X-Men',
    slug: 'x-men',
    universe: 'Marvel',
    description: 'Experience mutant history through prejudice, tragedy, survival, and revolution.',
    storyCount: 15,
    tags: ['Team journey', 'Political', 'Epic'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(250,204,21,0.5),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.65),transparent_40%),linear-gradient(160deg,#111827,#171020)]',
  },
];

export const featuredJourney: FeaturedJourney = {
  id: 'marvel-cinematic-roadmap',
  title: 'The Marvel Cinematic Roadmap',
  slug: 'marvel-cinematic-roadmap',
  universe: 'Marvel',
  description:
    "Meet Marvel's defining heroes, follow their individual journeys, and watch their stories converge into universe-changing finales.",
  phaseCount: 7,
  storyCount: 70,
  backgroundClass:
    'bg-[radial-gradient(circle_at_15%_15%,rgba(220,38,38,0.7),transparent_30%),radial-gradient(circle_at_82%_70%,rgba(37,99,235,0.5),transparent_40%),linear-gradient(110deg,#22070a,#101827_55%,#07111f)]',
};
