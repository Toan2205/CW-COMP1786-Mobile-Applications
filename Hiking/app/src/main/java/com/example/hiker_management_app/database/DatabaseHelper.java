package com.example.hiker_management_app.database;

import android.content.*;
import android.database.*;
import android.database.sqlite.*;
import com.example.hiker_management_app.models.*;
import java.util.*;

public class DatabaseHelper extends SQLiteOpenHelper {
  public static final String DB_NAME = "mhike.db";

  public DatabaseHelper(Context c) {
    super(c, DB_NAME, null, 1);
  }

  @Override
  public void onConfigure(SQLiteDatabase d) {
    d.setForeignKeyConstraintsEnabled(true);
  }

  @Override
  public void onCreate(SQLiteDatabase d) {
    d.execSQL(
        "CREATE TABLE hikes(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,location TEXT"
            + " NOT NULL,date TEXT NOT NULL,parkingAvailable INTEGER NOT NULL,length REAL NOT"
            + " NULL,difficulty TEXT NOT NULL,description TEXT,weatherForecast"
            + " TEXT,estimatedDuration TEXT)");
    d.execSQL(
        "CREATE TABLE observations(id INTEGER PRIMARY KEY AUTOINCREMENT,hikeId INTEGER NOT"
            + " NULL,observation TEXT NOT NULL,observationTime TEXT NOT NULL,additionalComments"
            + " TEXT,FOREIGN KEY(hikeId) REFERENCES hikes(id) ON DELETE CASCADE)");
  }

  @Override
  public void onUpgrade(SQLiteDatabase d, int o, int n) {
    d.execSQL("DROP TABLE IF EXISTS observations");
    d.execSQL("DROP TABLE IF EXISTS hikes");
    onCreate(d);
  }

  private ContentValues hv(Hike h) {
    ContentValues v = new ContentValues();
    v.put("name", h.name);
    v.put("location", h.location);
    v.put("date", h.date);
    v.put("parkingAvailable", h.parkingAvailable);
    v.put("length", h.length);
    v.put("difficulty", h.difficulty);
    v.put("description", h.description);
    v.put("weatherForecast", h.weatherForecast);
    v.put("estimatedDuration", h.estimatedDuration);
    return v;
  }

  public long saveHike(Hike h) {
    if (h.id > 0) {
      getWritableDatabase().update("hikes", hv(h), "id=?", new String[] {"" + h.id});
      return h.id;
    }
    return getWritableDatabase().insertOrThrow("hikes", null, hv(h));
  }

  private Hike rh(Cursor c) {
    return new Hike(
        c.getLong(0),
        c.getString(1),
        c.getString(2),
        c.getString(3),
        c.getInt(4) == 1,
        c.getDouble(5),
        c.getString(6),
        c.getString(7),
        c.getString(8),
        c.getString(9));
  }

  public Hike getHike(long id) {
    try (Cursor c =
        getReadableDatabase()
            .query("hikes", null, "id=?", new String[] {"" + id}, null, null, null)) {
      return c.moveToFirst() ? rh(c) : null;
    }
  }

  public List<Hike> getHikes() {
    return search("", "", "", "");
  }

  public List<Hike> search(String n, String l, String date, String len) {
    List<Hike> r = new ArrayList<>();
    String q = "SELECT * FROM hikes WHERE name LIKE ? AND location LIKE ? AND date LIKE ?";
    List<String> a = new ArrayList<>(Arrays.asList("%" + n + "%", "%" + l + "%", "%" + date + "%"));
    if (!len.isEmpty()) {
      q += " AND CAST(length AS TEXT) LIKE ?";
      a.add("%" + len + "%");
    }
    q += " ORDER BY date DESC,name";
    try (Cursor c = getReadableDatabase().rawQuery(q, a.toArray(new String[0]))) {
      while (c.moveToNext()) r.add(rh(c));
    }
    return r;
  }

  public void deleteHike(long id) {
    getWritableDatabase().delete("hikes", "id=?", new String[] {"" + id});
  }

  public void reset() {
    getWritableDatabase().delete("observations", null, null);
    getWritableDatabase().delete("hikes", null, null);
  }

  public long countHikes() {
    return DatabaseUtils.queryNumEntries(getReadableDatabase(), "hikes");
  }

  public long countObservations() {
    return DatabaseUtils.queryNumEntries(getReadableDatabase(), "observations");
  }

  private ContentValues ov(Observation o) {
    ContentValues v = new ContentValues();
    v.put("hikeId", o.hikeId);
    v.put("observation", o.observation);
    v.put("observationTime", o.observationTime);
    v.put("additionalComments", o.additionalComments);
    return v;
  }

  public long saveObservation(Observation o) {
    if (o.id > 0) {
      getWritableDatabase().update("observations", ov(o), "id=?", new String[] {"" + o.id});
      return o.id;
    }
    return getWritableDatabase().insertOrThrow("observations", null, ov(o));
  }

  public Observation getObservation(long id) {
    try (Cursor c =
        getReadableDatabase()
            .query("observations", null, "id=?", new String[] {"" + id}, null, null, null)) {
      return c.moveToFirst()
          ? new Observation(
              c.getLong(0), c.getLong(1), c.getString(2), c.getString(3), c.getString(4))
          : null;
    }
  }

  public List<Observation> getObservations(long h) {
    List<Observation> r = new ArrayList<>();
    try (Cursor c =
        getReadableDatabase()
            .query(
                "observations",
                null,
                "hikeId=?",
                new String[] {"" + h},
                null,
                null,
                "observationTime DESC")) {
      while (c.moveToNext())
        r.add(
            new Observation(
                c.getLong(0), c.getLong(1), c.getString(2), c.getString(3), c.getString(4)));
    }
    return r;
  }

  public void deleteObservation(long id) {
    getWritableDatabase().delete("observations", "id=?", new String[] {"" + id});
  }
}
