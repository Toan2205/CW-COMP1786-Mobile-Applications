package com.example.hiker_management_app.activities;

import android.app.*;
import android.os.*;
import android.widget.*;
import androidx.appcompat.app.AppCompatActivity;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Observation;
import com.google.android.material.textfield.*;
import java.text.SimpleDateFormat;
import java.util.*;

public class ObservationFormActivity extends AppCompatActivity {
  Observation o;
  TextInputEditText observation, time, comments;
  TextInputLayout box;
  DatabaseHelper db;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_observation_form);
    db = new DatabaseHelper(this);
    long oid = getIntent().getLongExtra("observationId", 0),
        hid = getIntent().getLongExtra("hikeId", 0);
    o = oid > 0 ? db.getObservation(oid) : new Observation();
    if (oid == 0) o.hikeId = hid;
    com.google.android.material.appbar.MaterialToolbar t = findViewById(R.id.toolbar);
    t.setTitle(oid > 0 ? "Edit observation" : "New observation");
    t.setNavigationOnClickListener(v -> finish());
    observation = findViewById(R.id.observation);
    time = findViewById(R.id.time);
    comments = findViewById(R.id.comments);
    box = findViewById(R.id.observation_box);
    if (oid > 0) {
      observation.setText(o.observation);
      time.setText(o.observationTime);
      comments.setText(o.additionalComments);
    } else
      time.setText(
          new SimpleDateFormat("yyyy-MM-dd HH:mm", Locale.getDefault()).format(new Date()));
    time.setOnClickListener(v -> pick());
    findViewById(R.id.save)
        .setOnClickListener(
            v -> {
              String s = observation.getText().toString().trim();
              if (s.isEmpty()) {
                box.setError("Describe what you observed");
                return;
              }
              o.observation = s;
              o.observationTime = time.getText().toString();
              o.additionalComments = comments.getText().toString().trim();
              db.saveObservation(o);
              Toast.makeText(this, "Observation saved", Toast.LENGTH_SHORT).show();
              finish();
            });
  }

  void pick() {
    Calendar c = Calendar.getInstance();
    new DatePickerDialog(
            this,
            (v, y, m, d) ->
                new TimePickerDialog(
                        this,
                        (tv, h, min) ->
                            time.setText(
                                String.format(
                                    Locale.getDefault(),
                                    "%04d-%02d-%02d %02d:%02d",
                                    y,
                                    m + 1,
                                    d,
                                    h,
                                    min)),
                        c.get(Calendar.HOUR_OF_DAY),
                        c.get(Calendar.MINUTE),
                        true)
                    .show(),
            c.get(Calendar.YEAR),
            c.get(Calendar.MONTH),
            c.get(Calendar.DAY_OF_MONTH))
        .show();
  }
}
