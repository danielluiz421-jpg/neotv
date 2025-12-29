
export type ContentType = 'LIVE' | 'MOVIE' | 'SERIES';

export interface Channel {
  id: string;
  name: string;
  category: string;
  logo: string;
  url: string;
  epg?: string;
}

export interface Movie {
  id: string;
  title: string;
  year: string;
  rating: string;
  poster: string;
  category: string;
  description: string;
  url: string;
}

export interface Series {
  id: string;
  title: string;
  poster: string;
  seasons: number;
  category: string;
  description: string;
}

export interface UserPreferences {
  favorites: string[];
  lastWatched: string[];
}
