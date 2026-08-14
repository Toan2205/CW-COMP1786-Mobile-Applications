package com.example.hiker_management_app.models;

import java.io.Serializable;

public class Hike implements Serializable {
  public long id;
  public String name, location, date, difficulty, description, weatherForecast, estimatedDuration;
  public boolean parkingAvailable;
  public double length;

  public Hike() {}

  public Hike(
      long i,
      String n,
      String l,
      String d,
      boolean p,
      double len,
      String dif,
      String des,
      String w,
      String dur) {
    id = i;
    name = n;
    location = l;
    date = d;
    parkingAvailable = p;
    length = len;
    difficulty = dif;
    description = des;
    weatherForecast = w;
    estimatedDuration = dur;
  }
}
