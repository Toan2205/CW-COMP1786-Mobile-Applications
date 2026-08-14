import { emptyHikeForm } from '../src/models/Hike';
import { formToInput, validateHike } from '../src/utils/validation';
describe('hike validation', () => {
  it('reports every missing required field', () => {
    expect(validateHike(emptyHikeForm)).toEqual({
      name: 'Hike name is required',
      location: 'Location is required',
      date: 'Choose a date',
      length: 'Enter a valid length greater than 0',
      difficulty: 'Choose a difficulty level',
    });
  });
  it.each(['0', '-2', 'abc', ' '])('rejects invalid length %s', length => {
    expect(
      validateHike({
        ...emptyHikeForm,
        name: 'A',
        location: 'B',
        date: '2026-08-11',
        difficulty: 'Easy',
        length,
      }).length,
    ).toBeDefined();
  });
  it('trims input and maps numeric length', () => {
    expect(
      formToInput({
        ...emptyHikeForm,
        name: '  Ridge  ',
        location: ' Park ',
        date: '2026-08-11',
        difficulty: 'Moderate',
        length: '4.5',
      }),
    ).toMatchObject({ name: 'Ridge', location: 'Park', length: 4.5 });
  });
});
