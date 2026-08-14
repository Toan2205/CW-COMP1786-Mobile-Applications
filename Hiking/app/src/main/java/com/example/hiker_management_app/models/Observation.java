package com.example.hiker_management_app.models;

public class Observation {
  public long id, hikeId;
  public String observation, observationTime, additionalComments;

  public Observation() {}

  public Observation(long i, long h, String o, String t, String c) {
    id = i;
    hikeId = h;
    observation = o;
    observationTime = t;
    additionalComments = c;
  }
}
