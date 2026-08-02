import type { CharacterJourney, EventPreview, UniverseCategory, UniverseDashboard } from '../types/content';

export const marvelDashboard: UniverseDashboard = {
  id: 'marvel',
  name: 'Marvel',
  slug: 'marvel',
  tagline: 'Heroes. Mutants. Gods. Monsters.',
  description:
    'Explore the Marvel Universe through carefully curated roadmaps, character journeys, major crossover events, and themed collections.',
  heroBackgroundClass:
    'bg-[radial-gradient(circle_at_18%_20%,rgba(220,38,38,0.75),transparent_32%),radial-gradient(circle_at_82%_70%,rgba(37,99,235,0.45),transparent_40%),linear-gradient(115deg,#230609,#101827_55%,#06101d)]',
  roadmapTitle: 'The Marvel Cinematic Roadmap',
  roadmapSlug: 'marvel-cinematic-roadmap',
  roadmapDescription:
    "Meet Marvel's defining heroes individually, watch their stories connect, and build toward universe-changing finales.",
  roadmapPhaseCount: 7,
  roadmapStoryCount: 70,
};

export const marvelCharacters: CharacterJourney[] = [
  {
    id: 'spider-man',
    name: 'Spider-Man',
    slug: 'spider-man',
    universe: 'Marvel',
    description: 'Follow Peter Parker through responsibility, tragedy, heroism, and adulthood.',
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
    description: "Trace Victor von Doom's journey from rival scientist to ruler, sorcerer, conqueror, and god.",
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
    description: "Experience Matt Murdock's defining battles with crime, faith, guilt, and redemption.",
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
  {
    id: 'captain-america',
    name: 'Captain America',
    slug: 'captain-america',
    universe: 'Marvel',
    description: 'Follow Steve Rogers through war, espionage, political conflict, death, and legacy.',
    storyCount: 10,
    tags: ['Espionage', 'Political', 'Avengers'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.75),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(239,68,68,0.55),transparent_40%),linear-gradient(160deg,#071630,#121827)]',
  },
  {
    id: 'thor',
    name: 'Thor',
    slug: 'thor',
    universe: 'Marvel',
    description: 'Journey through gods, monsters, worthiness, sacrifice, and the end of realms.',
    storyCount: 10,
    tags: ['Mythology', 'Cosmic', 'Epic'],
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(96,165,250,0.7),transparent_35%),radial-gradient(circle_at_78%_72%,rgba(250,204,21,0.45),transparent_38%),linear-gradient(160deg,#071527,#151827)]',
  },
];

export const marvelCategories: UniverseCategory[] = [
  {
    id: 'street-level',
    name: 'Street-Level',
    slug: 'street-level',
    description: 'Crime, identity, personal consequences, and heroes protecting individual neighborhoods.',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.45),transparent_35%),linear-gradient(145deg,#170507,#111827)]',
  },
  {
    id: 'cosmic',
    name: 'Cosmic Marvel',
    slug: 'cosmic',
    description: 'Galactus, Thanos, Guardians, alien empires, and wars spanning the universe.',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(139,92,246,0.65),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(37,99,235,0.55),transparent_40%),linear-gradient(145deg,#110b25,#07101f)]',
  },
  {
    id: 'mutants',
    name: 'Mutant Saga',
    slug: 'mutants',
    description: 'The X-Men, prejudice, extinction, alternate futures, and mutant revolution.',
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(250,204,21,0.5),transparent_32%),radial-gradient(circle_at_80%_75%,rgba(37,99,235,0.6),transparent_40%),linear-gradient(145deg,#111827,#171020)]',
  },
  {
    id: 'avengers',
    name: 'Avengers',
    slug: 'avengers',
    description: "The formation, collapse, rebirth, and final battles of Earth's Mightiest Heroes.",
    backgroundClass:
      'bg-[radial-gradient(circle_at_22%_18%,rgba(239,68,68,0.55),transparent_34%),radial-gradient(circle_at_78%_75%,rgba(59,130,246,0.5),transparent_42%),linear-gradient(145deg,#18080b,#0a1320)]',
  },
  {
    id: 'horror',
    name: 'Marvel Horror',
    slug: 'horror',
    description: 'Monsters, supernatural threats, psychological horror, and heroes haunted by darker forces.',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(34,197,94,0.35),transparent_35%),linear-gradient(145deg,#06110b,#090b12)]',
  },
  {
    id: 'political',
    name: 'Political Marvel',
    slug: 'political',
    description: 'Governments, kingdoms, ideology, surveillance, civil conflict, and power.',
    backgroundClass:
      'bg-[radial-gradient(circle_at_22%_18%,rgba(148,163,184,0.35),transparent_35%),linear-gradient(145deg,#15171c,#090b12)]',
  },
];

export const marvelEvents: EventPreview[] = [
  {
    id: 'secret-wars-1984',
    title: 'Secret Wars',
    slug: 'secret-wars-1984',
    year: 1984,
    description: "Marvel's first blockbuster crossover brings heroes and villains together on Battleworld.",
    issueCount: 12,
    importance: 'essential',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(147,51,234,0.6),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(239,68,68,0.5),transparent_40%),linear-gradient(155deg,#160b22,#111827)]',
  },
  {
    id: 'infinity-gauntlet',
    title: 'Infinity Gauntlet',
    slug: 'infinity-gauntlet',
    year: 1991,
    description: 'Thanos gains ultimate power and the entire Marvel Universe fights for existence.',
    issueCount: 6,
    importance: 'essential',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(168,85,247,0.75),transparent_35%),radial-gradient(circle_at_78%_75%,rgba(250,204,21,0.45),transparent_40%),linear-gradient(155deg,#160922,#111827)]',
  },
  {
    id: 'civil-war',
    title: 'Civil War',
    slug: 'civil-war',
    year: 2006,
    description:
      'Captain America and Iron Man divide the superhero community over freedom, responsibility, and control.',
    issueCount: 7,
    importance: 'essential',
    backgroundClass:
      'bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.65),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(239,68,68,0.65),transparent_40%),linear-gradient(155deg,#07142b,#22070a)]',
  },
  {
    id: 'secret-invasion',
    title: 'Secret Invasion',
    slug: 'secret-invasion',
    year: 2008,
    description: 'Years of paranoia erupt when the Skrulls reveal their hidden invasion of Earth.',
    issueCount: 8,
    importance: 'recommended',
    backgroundClass:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(34,197,94,0.55),transparent_35%),linear-gradient(155deg,#06130a,#101827)]',
  },
  {
    id: 'secret-wars-2015',
    title: 'Secret Wars',
    slug: 'secret-wars-2015',
    year: 2015,
    description: 'The multiverse ends, and Doctor Doom rules the fragments that remain.',
    issueCount: 9,
    importance: 'essential',
    backgroundClass:
      'bg-[radial-gradient(circle_at_24%_18%,rgba(74,222,128,0.45),transparent_32%),radial-gradient(circle_at_78%_76%,rgba(147,51,234,0.55),transparent_42%),linear-gradient(155deg,#07130b,#160b24)]',
  },
];
