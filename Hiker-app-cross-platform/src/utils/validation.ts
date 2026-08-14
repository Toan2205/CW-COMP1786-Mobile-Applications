import { Difficulty, HikeFormValues, HikeInput, difficulties } from '../models/Hike';
export type HikeFormErrors = Partial<
  Record<'name' | 'location' | 'date' | 'length' | 'difficulty', string>
>;
export function validateHike(v: HikeFormValues): HikeFormErrors {
  const e: HikeFormErrors = {};
  if (!v.name.trim()) e.name = 'Hike name is required';
  if (!v.location.trim()) e.location = 'Location is required';
  if (!v.date.trim()) e.date = 'Choose a date';
  const n = Number(v.length);
  if (!v.length.trim() || !Number.isFinite(n) || n <= 0)
    e.length = 'Enter a valid length greater than 0';
  if (!difficulties.includes(v.difficulty as Difficulty))
    e.difficulty = 'Choose a difficulty level';
  return e;
}
export const formToInput = (v: HikeFormValues): HikeInput => ({
  name: v.name.trim(),
  location: v.location.trim(),
  date: v.date.trim(),
  parkingAvailable: v.parkingAvailable,
  length: Number(v.length),
  difficulty: v.difficulty as Difficulty,
  description: v.description.trim(),
  weatherForecast: v.weatherForecast.trim(),
  estimatedDuration: v.estimatedDuration.trim(),
});
