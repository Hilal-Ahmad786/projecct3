import data from '../../content/reels/reels.json';

export type Reel = { id: string; title: string; video: string; poster: string; instagram: string; services: string[]; duration: number; date: string; featured: boolean };

const all = (data as Reel[]).slice().sort((a, b) => b.date.localeCompare(a.date));
export const getLatestReels = (n = 4): Reel[] => all.slice(0, n);
export const getReelsForService = (slug: string, n = 1): Reel[] => all.filter((r) => r.services.includes(slug)).slice(0, n);
