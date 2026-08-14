package com.example.hiker_management_app.adapters;

import android.view.*;
import android.widget.*;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.models.Observation;
import java.util.*;

public class ObservationAdapter extends RecyclerView.Adapter<ObservationAdapter.V> {
  public interface L {
    void edit(Observation o);

    void delete(Observation o);
  }

  List<Observation> d = new ArrayList<>();
  L l;

  public ObservationAdapter(L l) {
    this.l = l;
  }

  public void set(List<Observation> x) {
    d = x;
    notifyDataSetChanged();
  }

  @NonNull
  public V onCreateViewHolder(@NonNull ViewGroup p, int t) {
    return new V(LayoutInflater.from(p.getContext()).inflate(R.layout.item_observation, p, false));
  }

  public void onBindViewHolder(@NonNull V v, int p) {
    Observation o = d.get(p);
    v.o.setText(o.observation);
    v.t.setText(o.observationTime);
    v.c.setText(o.additionalComments);
    v.c.setVisibility(
        o.additionalComments == null || o.additionalComments.isEmpty() ? View.GONE : View.VISIBLE);
    v.e.setOnClickListener(x -> l.edit(o));
    v.d.setOnClickListener(x -> l.delete(o));
  }

  public int getItemCount() {
    return d.size();
  }

  static class V extends RecyclerView.ViewHolder {
    TextView o, t, c;
    View e, d;

    V(View v) {
      super(v);
      o = v.findViewById(R.id.observation);
      t = v.findViewById(R.id.time);
      c = v.findViewById(R.id.comments);
      e = v.findViewById(R.id.edit);
      d = v.findViewById(R.id.delete);
    }
  }
}
