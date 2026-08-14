package com.example.hiker_management_app.fragments;

import android.content.*;
import android.os.*;
import android.view.*;
import android.widget.*;
import androidx.fragment.app.Fragment;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.activities.HikeFormActivity;
import com.example.hiker_management_app.database.DatabaseHelper;

public class HomeFragment extends Fragment {
  public HomeFragment() {
    super(R.layout.fragment_home);
  }

  @Override
  public void onViewCreated(View v, Bundle b) {
    v.findViewById(R.id.quick_add)
        .setOnClickListener(
            x -> startActivity(new Intent(requireContext(), HikeFormActivity.class)));
  }

  @Override
  public void onResume() {
    super.onResume();
    View v = getView();
    if (v != null) {
      DatabaseHelper d = new DatabaseHelper(requireContext());
      ((TextView) v.findViewById(R.id.stats))
          .setText(
              d.countHikes() + " hikes planned\n" + d.countObservations() + " trail observations");
    }
  }
}
