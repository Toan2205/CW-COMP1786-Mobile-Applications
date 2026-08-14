package com.example.hiker_management_app.activities;

import android.app.DatePickerDialog;
import android.os.*;
import android.widget.*;
import androidx.appcompat.app.*;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Hike;
import com.google.android.material.textfield.*;
import java.util.*;

public class HikeFormActivity extends AppCompatActivity {
  TextInputEditText name, location, date, length, description, weather, duration;
  TextInputLayout nb, lb, dbox, lenb;
  Spinner difficulty;
  com.google.android.material.materialswitch.MaterialSwitch parking;
  DatabaseHelper db;
  Hike hike;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_hike_form);
    db = new DatabaseHelper(this);
    long id = getIntent().getLongExtra("hikeId", 0);
    hike = id > 0 ? db.getHike(id) : new Hike();
    com.google.android.material.appbar.MaterialToolbar bar = findViewById(R.id.toolbar);
    bar.setTitle(id > 0 ? "Edit hike" : "Plan a hike");
    bar.setNavigationOnClickListener(v -> finish());
    name = findViewById(R.id.name);
    location = findViewById(R.id.location);
    date = findViewById(R.id.date);
    length = findViewById(R.id.length);
    description = findViewById(R.id.description);
    weather = findViewById(R.id.weather);
    duration = findViewById(R.id.duration);
    difficulty = findViewById(R.id.difficulty);
    parking = findViewById(R.id.parking);
    nb = findViewById(R.id.name_box);
    lb = findViewById(R.id.location_box);
    dbox = findViewById(R.id.date_box);
    lenb = findViewById(R.id.length_box);
    date.setOnClickListener(v -> pickDate());
    if (id > 0) fill();
    findViewById(R.id.review).setOnClickListener(v -> review());
  }

  void fill() {
    name.setText(hike.name);
    location.setText(hike.location);
    date.setText(hike.date);
    length.setText(String.valueOf(hike.length));
    description.setText(hike.description);
    weather.setText(hike.weatherForecast);
    duration.setText(hike.estimatedDuration);
    parking.setChecked(hike.parkingAvailable);
    String[] a = getResources().getStringArray(R.array.difficulties);
    for (int i = 0; i < a.length; i++) if (a[i].equals(hike.difficulty)) difficulty.setSelection(i);
  }

  void pickDate() {
    Calendar c = Calendar.getInstance();
    new DatePickerDialog(
            this,
            (v, y, m, d) ->
                date.setText(String.format(Locale.getDefault(), "%04d-%02d-%02d", y, m + 1, d)),
            c.get(Calendar.YEAR),
            c.get(Calendar.MONTH),
            c.get(Calendar.DAY_OF_MONTH))
        .show();
  }

  String s(EditText e) {
    return e.getText() == null ? "" : e.getText().toString().trim();
  }

  boolean validate() {
    nb.setError(null);
    lb.setError(null);
    dbox.setError(null);
    lenb.setError(null);
    boolean ok = true;
    if (s(name).isEmpty()) {
      nb.setError("Hike name is required");
      ok = false;
    }
    if (s(location).isEmpty()) {
      lb.setError("Location is required");
      ok = false;
    }
    if (s(date).isEmpty()) {
      dbox.setError("Choose a date");
      ok = false;
    }
    try {
      if (Double.parseDouble(s(length)) <= 0) throw new Exception();
    } catch (Exception e) {
      lenb.setError("Enter a valid length greater than 0");
      ok = false;
    }
    return ok;
  }

  void review() {
    if (!validate()) return;
    hike.name = s(name);
    hike.location = s(location);
    hike.date = s(date);
    hike.parkingAvailable = parking.isChecked();
    hike.length = Double.parseDouble(s(length));
    hike.difficulty = difficulty.getSelectedItem().toString();
    hike.description = s(description);
    hike.weatherForecast = s(weather);
    hike.estimatedDuration = s(duration);
    String msg =
        hike.name
            + "\n"
            + hike.location
            + " • "
            + hike.date
            + "\n"
            + hike.length
            + " km • "
            + hike.difficulty
            + "\nParking: "
            + (hike.parkingAvailable ? "Yes" : "No")
            + "\nWeather: "
            + empty(hike.weatherForecast)
            + "\nDuration: "
            + empty(hike.estimatedDuration)
            + "\n\n"
            + empty(hike.description);
    new AlertDialog.Builder(this)
        .setTitle("Confirm hike details")
        .setMessage(msg)
        .setNegativeButton("Edit", null)
        .setNeutralButton("Cancel", (d, w) -> finish())
        .setPositiveButton(
            "Confirm",
            (d, w) -> {
              db.saveHike(hike);
              Toast.makeText(this, "Hike saved", Toast.LENGTH_SHORT).show();
              finish();
            })
        .show();
  }

  String empty(String x) {
    return x == null || x.isEmpty() ? "Not provided" : x;
  }
}
