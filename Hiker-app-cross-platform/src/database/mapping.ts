import { Difficulty, Hike } from '../models/Hike';
export interface HikeRow {
  id: number;
  name: string;
  location: string;
  date: string;
  parkingAvailable: number;
  length: number;
  difficulty: string;
  description: string | null;
  weatherForecast: string | null;
  estimatedDuration: string | null;
}
export const mapHikeRow = (r: HikeRow): Hike => ({
  id: Number(r.id),
  name: r.name,
  location: r.location,
  date: r.date,
  parkingAvailable: Number(r.parkingAvailable) === 1,
  length: Number(r.length),
  difficulty: r.difficulty as Difficulty,
  description: r.description ?? '',
  weatherForecast: r.weatherForecast ?? '',
  estimatedDuration: r.estimatedDuration ?? '',
});
