package com.example.hiker_management_app.activities;

import android.content.*;
import android.os.*;
import android.widget.*;
import androidx.appcompat.app.*;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Hike;

public class HikeDetailActivity extends AppCompatActivity {
  long id;
  DatabaseHelper db;
  Hike h;
  TextView details;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_hike_detail);
    id = getIntent().getLongExtra("hikeId", 0);
    db = new DatabaseHelper(this);
    details = findViewById(R.id.details);
    com.google.android.material.appbar.MaterialToolbar t = findViewById(R.id.toolbar);
    t.setTitle("Hike details");
    t.setNavigationOnClickListener(v -> finish());
    findViewById(R.id.edit)
        .setOnClickListener(
            v -> startActivity(new Intent(this, HikeFormActivity.class).putExtra("hikeId", id)));
    findViewById(R.id.add_observation)
        .setOnClickListener(
            v ->
                startActivity(
                    new Intent(this, ObservationFormActivity.class).putExtra("hikeId", id)));
    findViewById(R.id.view_observations)
        .setOnClickListener(
            v ->
                startActivity(
                    new Intent(this, ObservationListActivity.class).putExtra("hikeId", id)));
    findViewById(R.id.delete)
        .setOnClickListener(
            v ->
                new AlertDialog.Builder(this)
                    .setTitle("Delete hike?")
                    .setMessage("All observations will also be deleted.")
                    .setNegativeButton("Cancel", null)
                    .setPositiveButton(
                        "Delete",
                        (d, w) -> {
                          db.deleteHike(id);
                          finish();
                        })
                    .show());
    findViewById(R.id.share)
        .setOnClickListener(
            v -> {
              Intent s =
                  new Intent(Intent.ACTION_SEND)
                      .setType("text/plain")
                      .putExtra(Intent.EXTRA_TEXT, text());
              startActivity(Intent.createChooser(s, "Share hike"));
            });
  }

  @Override
  protected void onResume() {
    super.onResume();
    h = db.getHike(id);
    if (h == null) {
      finish();
      return;
    }
    details.setText(text());
  }

  String text() {
    return h.name
        + "\n\nLocation\n"
        + h.location
        + "\n\nDate\n"
        + h.date
        + "\n\nParking\n"
        + (h.parkingAvailable ? "Available" : "Not available")
        + "\n\nLength\n"
        + h.length
        + " km\n\nDifficulty\n"
        + h.difficulty
        + "\n\nWeather forecast\n"
        + e(h.weatherForecast)
        + "\n\nEstimated duration\n"
        + e(h.estimatedDuration)
        + "\n\nDescription\n"
        + e(h.description);
  }

  String e(String s) {
    return s == null || s.isEmpty() ? "Not provided" : s;
  }
}
