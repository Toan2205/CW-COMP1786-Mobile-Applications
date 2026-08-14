package com.example.hiker_management_app.adapters;

import android.view.*;
import android.widget.*;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.example.hiker_management_app.R;
import com.example.hiker_management_app.models.Hike;
import java.util.*;

public class HikeAdapter extends RecyclerView.Adapter<HikeAdapter.VH> {
  public interface Listener {
    void view(Hike h);

    void edit(Hike h);

    void delete(Hike h);
  }

  private List<Hike> data = new ArrayList<>();
  private final Listener l;

  public HikeAdapter(Listener x) {
    l = x;
  }

  public void submit(List<Hike> d) {
    data = d;
    notifyDataSetChanged();
  }

  @NonNull
  public VH onCreateViewHolder(@NonNull ViewGroup p, int t) {
    return new VH(LayoutInflater.from(p.getContext()).inflate(R.layout.item_hike, p, false));
  }

  public void onBindViewHolder(@NonNull VH v, int p) {
    Hike h = data.get(p);
    v.name.setText(h.name);
    v.meta.setText(h.location + "  •  " + h.date + "  •  " + h.length + " km");
    v.difficulty.setText("Difficulty: " + h.difficulty);
    v.view.setOnClickListener(x -> l.view(h));
    v.edit.setOnClickListener(x -> l.edit(h));
    v.delete.setOnClickListener(x -> l.delete(h));
    v.itemView.setOnClickListener(x -> l.view(h));
  }

  public int getItemCount() {
    return data.size();
  }

  static class VH extends RecyclerView.ViewHolder {
    TextView name, meta, difficulty;
    View view, edit, delete;

    VH(View v) {
      super(v);
      name = v.findViewById(R.id.name);
      meta = v.findViewById(R.id.meta);
      difficulty = v.findViewById(R.id.difficulty);
      view = v.findViewById(R.id.view);
      edit = v.findViewById(R.id.edit);
      delete = v.findViewById(R.id.delete);
    }
  }
}
