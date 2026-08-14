export const difficulties = ['Easy', 'Moderate', 'Hard', 'Expert'] as const;
export type Difficulty = (typeof difficulties)[number];
export interface HikeInput {
  name: string;
  location: string;
  date: string;
  parkingAvailable: boolean;
  length: number;
  difficulty: Difficulty;
  description: string;
  weatherForecast: string;
  estimatedDuration: string;
}
export interface Hike extends HikeInput {
  id: number;
}
export interface HikeFormValues {
  name: string;
  location: string;
  date: string;
  parkingAvailable: boolean;
  length: string;
  difficulty: Difficulty | '';
  description: string;
  weatherForecast: string;
  estimatedDuration: string;
}
export const emptyHikeForm: HikeFormValues = {
  name: '',
  location: '',
  date: '',
  parkingAvailable: true,
  length: '',
  difficulty: '',
  description: '',
  weatherForecast: '',
  estimatedDuration: '',
};
export const toFormValues = (h: Hike): HikeFormValues => ({ ...h, length: String(h.length) });
