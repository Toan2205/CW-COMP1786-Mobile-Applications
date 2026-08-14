import { mapHikeRow } from '../src/database/mapping';
it('maps a SQLite row into the Hike model', () => {
  expect(
    mapHikeRow({
      id: 2,
      name: 'Ridge',
      location: 'Park',
      date: '2026-08-11',
      parkingAvailable: 1,
      length: 5.2,
      difficulty: 'Hard',
      description: null,
      weatherForecast: 'Sunny',
      estimatedDuration: null,
    }),
  ).toEqual({
    id: 2,
    name: 'Ridge',
    location: 'Park',
    date: '2026-08-11',
    parkingAvailable: true,
    length: 5.2,
    difficulty: 'Hard',
    description: '',
    weatherForecast: 'Sunny',
    estimatedDuration: '',
  });
});
