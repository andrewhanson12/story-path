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

export type UniverseCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  backgroundClass: string;
};

export type EventPreview = {
  id: string;
  title: string;
  slug: string;
  year: number;
  description: string;
  issueCount: number;
  importance: 'essential' | 'recommended' | 'optional';
  backgroundClass: string;
};

export type UniverseDashboard = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  heroBackgroundClass: string;
  roadmapTitle: string;
  roadmapSlug: string;
  roadmapDescription: string;
  roadmapPhaseCount: number;
  roadmapStoryCount: number;
};
