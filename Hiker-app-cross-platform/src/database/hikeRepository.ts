import { open } from '@op-engineering/op-sqlite';
import { Hike, HikeInput } from '../models/Hike';
import { HikeRow, mapHikeRow } from './mapping';
import { CREATE_HIKES, DATABASE_NAME, DATABASE_VERSION } from './migrations';
const db = open({ name: DATABASE_NAME });
const columns =
  'id,name,location,date,parkingAvailable,length,difficulty,description,weatherForecast,estimatedDuration';
const values = (h: HikeInput) => [
  h.name,
  h.location,
  h.date,
  h.parkingAvailable ? 1 : 0,
  h.length,
  h.difficulty,
  h.description || null,
  h.weatherForecast || null,
  h.estimatedDuration || null,
];
async function safe<T>(fn: () => Promise<T>, action: string): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error(`SQLite ${action} failed`, error);
    throw new Error(`Unable to ${action}. Please try again.`);
  }
}
export const initializeDatabase = async (): Promise<void> =>
  safe(async () => {
    await db.execute('PRAGMA foreign_keys = ON');
    const r = await db.execute('PRAGMA user_version');
    const version = Number(
      (r.rows?.[0] as { user_version?: number } | undefined)?.user_version ?? 0,
    );
    if (version < 1) {
      await db.execute(CREATE_HIKES);
      await db.execute(`PRAGMA user_version = ${DATABASE_VERSION}`);
    }
  }, 'initialize the database');
export const insertHike = async (h: HikeInput): Promise<number> =>
  safe(async () => {
    const r = await db.execute(
      'INSERT INTO hikes (name,location,date,parkingAvailable,length,difficulty,description,weatherForecast,estimatedDuration) VALUES (?,?,?,?,?,?,?,?,?)',
      values(h),
    );
    return Number(r.insertId);
  }, 'save the hike');
export const getHikes = async (): Promise<Hike[]> =>
  safe(async () => {
    const r = await db.execute(`SELECT ${columns} FROM hikes ORDER BY date DESC,name`);
    return (r.rows as unknown as HikeRow[]).map(mapHikeRow);
  }, 'load hikes');
export const getHikeById = async (id: number): Promise<Hike | null> =>
  safe(async () => {
    const r = await db.execute(`SELECT ${columns} FROM hikes WHERE id=? LIMIT 1`, [id]);
    const row = (r.rows as unknown as HikeRow[])[0];
    return row ? mapHikeRow(row) : null;
  }, 'load the hike');
export const updateHike = async (id: number, h: HikeInput): Promise<boolean> =>
  safe(async () => {
    const r = await db.execute(
      'UPDATE hikes SET name=?,location=?,date=?,parkingAvailable=?,length=?,difficulty=?,description=?,weatherForecast=?,estimatedDuration=? WHERE id=?',
      [...values(h), id],
    );
    return Number(r.rowsAffected) > 0;
  }, 'update the hike');
export const deleteHike = async (id: number): Promise<boolean> =>
  safe(async () => {
    const r = await db.execute('DELETE FROM hikes WHERE id=?', [id]);
    return Number(r.rowsAffected) > 0;
  }, 'delete the hike');
export const deleteAllHikes = async (): Promise<void> =>
  safe(async () => {
    await db.execute('DELETE FROM hikes');
  }, 'delete all hikes');
export const resetDatabase = async (): Promise<void> =>
  safe(async () => {
    await db.execute('DROP TABLE IF EXISTS hikes');
    await db.execute('PRAGMA user_version = 0');
    await db.execute(CREATE_HIKES);
    await db.execute(`PRAGMA user_version = ${DATABASE_VERSION}`);
  }, 'reset the database');
export const countHikes = async (): Promise<number> =>
  safe(async () => {
    const r = await db.execute('SELECT COUNT(*) AS count FROM hikes');
    return Number((r.rows?.[0] as { count?: number } | undefined)?.count ?? 0);
  }, 'count hikes');
