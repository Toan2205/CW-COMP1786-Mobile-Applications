package com.example.hiker_management_app.fragments;

import android.content.*;
import android.os.*;
import android.view.*;
import androidx.appcompat.app.AlertDialog;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.*;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.activities.*;
import com.example.hiker_management_app.adapters.HikeAdapter;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Hike;
import com.google.android.material.snackbar.Snackbar;

public class HikesFragment extends Fragment implements HikeAdapter.Listener {
  DatabaseHelper db;
  HikeAdapter adapter;
  View empty;

  public HikesFragment() {
    super(R.layout.fragment_hikes);
  }

  @Override
  public void onViewCreated(View v, Bundle b) {
    db = new DatabaseHelper(requireContext());
    adapter = new HikeAdapter(this);
    RecyclerView r = v.findViewById(R.id.recycler);
    r.setLayoutManager(new LinearLayoutManager(requireContext()));
    r.setAdapter(adapter);
    empty = v.findViewById(R.id.empty);
    v.findViewById(R.id.fab)
        .setOnClickListener(
            x -> startActivity(new Intent(requireContext(), HikeFormActivity.class)));
  }

  @Override
  public void onResume() {
    super.onResume();
    load();
  }

  void load() {
    java.util.List<Hike> d = db.getHikes();
    adapter.submit(d);
    empty.setVisibility(d.isEmpty() ? View.VISIBLE : View.GONE);
  }

  public void view(Hike h) {
    startActivity(new Intent(requireContext(), HikeDetailActivity.class).putExtra("hikeId", h.id));
  }

  public void edit(Hike h) {
    startActivity(new Intent(requireContext(), HikeFormActivity.class).putExtra("hikeId", h.id));
  }

  public void delete(Hike h) {
    new AlertDialog.Builder(requireContext())
        .setTitle("Delete hike?")
        .setMessage("This also removes its observations.")
        .setNegativeButton("Cancel", null)
        .setPositiveButton(
            "Delete",
            (d, w) -> {
              db.deleteHike(h.id);
              load();
              Snackbar.make(requireView(), "Hike deleted", Snackbar.LENGTH_LONG).show();
            })
        .show();
  }
}
