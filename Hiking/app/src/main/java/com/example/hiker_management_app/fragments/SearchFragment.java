package com.example.hiker_management_app.fragments;

import android.content.*;
import android.os.*;
import android.text.*;
import android.view.*;
import android.widget.*;
import androidx.appcompat.widget.SearchView;
import androidx.fragment.app.Fragment;
import androidx.recyclerview.widget.*;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.activities.*;
import com.example.hiker_management_app.adapters.HikeAdapter;
import com.example.hiker_management_app.database.DatabaseHelper;
import com.example.hiker_management_app.models.Hike;

public class SearchFragment extends Fragment implements HikeAdapter.Listener {
  DatabaseHelper db;
  HikeAdapter a;
  SearchView name;
  EditText loc, date, len;

  public SearchFragment() {
    super(R.layout.fragment_search);
  }

  @Override
  public void onViewCreated(View v, Bundle b) {
    db = new DatabaseHelper(requireContext());
    name = v.findViewById(R.id.search_name);
    loc = v.findViewById(R.id.filter_location);
    date = v.findViewById(R.id.filter_date);
    len = v.findViewById(R.id.filter_length);
    a = new HikeAdapter(this);
    RecyclerView r = v.findViewById(R.id.recycler);
    r.setLayoutManager(new LinearLayoutManager(requireContext()));
    r.setAdapter(a);
    name.setOnQueryTextListener(
        new SearchView.OnQueryTextListener() {
          public boolean onQueryTextSubmit(String q) {
            run();
            return true;
          }

          public boolean onQueryTextChange(String q) {
            run();
            return true;
          }
        });
    TextWatcher w =
        new TextWatcher() {
          public void beforeTextChanged(CharSequence s, int st, int c, int af) {}

          public void onTextChanged(CharSequence s, int st, int b, int c) {
            run();
          }

          public void afterTextChanged(Editable e) {}
        };
    loc.addTextChangedListener(w);
    date.addTextChangedListener(w);
    len.addTextChangedListener(w);
    run();
  }

  void run() {
    a.submit(
        db.search(
            name.getQuery().toString().trim(),
            loc.getText().toString().trim(),
            date.getText().toString().trim(),
            len.getText().toString().trim()));
  }

  public void view(Hike h) {
    startActivity(new Intent(requireContext(), HikeDetailActivity.class).putExtra("hikeId", h.id));
  }

  public void edit(Hike h) {
    startActivity(new Intent(requireContext(), HikeFormActivity.class).putExtra("hikeId", h.id));
  }

  public void delete(Hike h) {
    db.deleteHike(h.id);
    run();
  }

  @Override
  public void onResume() {
    super.onResume();
    if (a != null) run();
  }
}
