export type Universe = {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: 'available' | 'coming-soon';
  accentClass: string;
  backgroundClass: string;
};

export type CharacterJourney = {
  id: string;
  name: string;
  slug: string;
  universe: string;
  description: string;
  storyCount: number;
  tags: string[];
  backgroundClass: string;
};

export type FeaturedJourney = {
  id: string;
  title: string;
  slug: string;
  universe: string;
  description: string;
  phaseCount: number;
  storyCount: number;
  backgroundClass: string;
};
