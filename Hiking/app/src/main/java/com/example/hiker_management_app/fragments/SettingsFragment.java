package com.example.hiker_management_app.fragments;

import android.os.*;
import android.view.*;
import androidx.appcompat.app.*;
import androidx.fragment.app.Fragment;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.google.android.material.snackbar.Snackbar;

public class SettingsFragment extends Fragment {
  public SettingsFragment() {
    super(R.layout.fragment_settings);
  }

  @Override
  public void onViewCreated(View v, Bundle b) {
    com.google.android.material.materialswitch.MaterialSwitch s = v.findViewById(R.id.dark_mode);
    int mode = AppCompatDelegate.getDefaultNightMode();
    s.setChecked(mode == AppCompatDelegate.MODE_NIGHT_YES);
    s.setOnCheckedChangeListener(
        (x, on) ->
            AppCompatDelegate.setDefaultNightMode(
                on ? AppCompatDelegate.MODE_NIGHT_YES : AppCompatDelegate.MODE_NIGHT_NO));
    v.findViewById(R.id.reset)
        .setOnClickListener(
            x ->
                new AlertDialog.Builder(requireContext())
                    .setTitle("Reset database?")
                    .setMessage("Every hike and observation will be permanently deleted.")
                    .setNegativeButton("Cancel", null)
                    .setPositiveButton(
                        "Reset",
                        (d, w) -> {
                          new DatabaseHelper(requireContext()).reset();
                          Snackbar.make(v, "Database reset", Snackbar.LENGTH_LONG).show();
                        })
                    .show());
  }
}
