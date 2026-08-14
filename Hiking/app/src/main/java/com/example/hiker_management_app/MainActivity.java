package com.example.hiker_management_app;

import android.os.*;
import androidx.appcompat.app.AppCompatActivity;
import androidx.fragment.app.Fragment;
import com.example.hiker_management_app.fragments.*;
import com.google.android.material.appbar.MaterialToolbar;
import com.google.android.material.bottomnavigation.BottomNavigationView;

public class MainActivity extends AppCompatActivity {
  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_main);
    BottomNavigationView nav = findViewById(R.id.bottom_navigation);
    nav.setOnItemSelectedListener(
        i -> {
          Fragment f;
          String t;
          if (i.getItemId() == R.id.nav_hikes) {
            f = new HikesFragment();
            t = "My Hikes";
          } else if (i.getItemId() == R.id.nav_map) {
            f = new MapFragment();
            t = "Hike Map";
          } else if (i.getItemId() == R.id.nav_search) {
            f = new SearchFragment();
            t = "Search";
          } else if (i.getItemId() == R.id.nav_settings) {
            f = new SettingsFragment();
            t = "Settings";
          } else {
            f = new HomeFragment();
            t = "M-Hike";
          }
          getSupportFragmentManager()
              .beginTransaction()
              .setCustomAnimations(android.R.anim.fade_in, android.R.anim.fade_out)
              .replace(R.id.fragment_container, f)
              .commit();
          ((MaterialToolbar) findViewById(R.id.toolbar)).setTitle(t);
          return true;
        });
    if (b == null) nav.setSelectedItemId(R.id.nav_home);
  }
}
