package com.example.hiker_management_app.activities;

import android.content.*;
import android.os.*;
import androidx.appcompat.app.*;
import androidx.recyclerview.widget.*;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.adapters.ObservationAdapter;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Observation;

public class ObservationListActivity extends AppCompatActivity implements ObservationAdapter.L {
  long hikeId;
  DatabaseHelper db;
  ObservationAdapter a;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_observation_list);
    hikeId = getIntent().getLongExtra("hikeId", 0);
    db = new DatabaseHelper(this);
    a = new ObservationAdapter(this);
    RecyclerView r = findViewById(R.id.recycler);
    r.setLayoutManager(new LinearLayoutManager(this));
    r.setAdapter(a);
    com.google.android.material.appbar.MaterialToolbar t = findViewById(R.id.toolbar);
    t.setTitle("Trail observations");
    t.setNavigationOnClickListener(v -> finish());
    findViewById(R.id.add)
        .setOnClickListener(
            v ->
                startActivity(
                    new Intent(this, ObservationFormActivity.class).putExtra("hikeId", hikeId)));
  }

  @Override
  protected void onResume() {
    super.onResume();
    a.set(db.getObservations(hikeId));
  }

  public void edit(Observation o) {
    startActivity(
        new Intent(this, ObservationFormActivity.class)
            .putExtra("observationId", o.id)
            .putExtra("hikeId", hikeId));
  }

  public void delete(Observation o) {
    new AlertDialog.Builder(this)
        .setTitle("Delete observation?")
        .setNegativeButton("Cancel", null)
        .setPositiveButton(
            "Delete",
            (d, w) -> {
              db.deleteObservation(o.id);
              a.set(db.getObservations(hikeId));
            })
        .show();
  }
}
