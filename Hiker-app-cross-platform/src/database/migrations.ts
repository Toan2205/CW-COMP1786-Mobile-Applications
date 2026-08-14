export const DATABASE_NAME = 'mhike.db';
export const DATABASE_VERSION = 1;
export const CREATE_HIKES = `CREATE TABLE IF NOT EXISTS hikes (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,location TEXT NOT NULL,date TEXT NOT NULL,parkingAvailable INTEGER NOT NULL,length REAL NOT NULL,difficulty TEXT NOT NULL,description TEXT,weatherForecast TEXT,estimatedDuration TEXT)`;
