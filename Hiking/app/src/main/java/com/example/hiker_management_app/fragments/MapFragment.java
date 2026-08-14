package com.example.hiker_management_app.fragments;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import com.example.hiker_management_app.R;
import com.google.android.material.textfield.TextInputEditText;
import com.google.android.material.textfield.TextInputLayout;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

/** Provides an independent OpenStreetMap place-search experience. */
public class MapFragment extends Fragment {
  private WebView mapWebView;
  private View progressIndicator;
  private View messageCard;
  private TextView messageText;
  private TextInputEditText searchInput;

  public MapFragment() {
    super(R.layout.fragment_map);
  }

  @Override
  public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
    super.onViewCreated(view, savedInstanceState);

    mapWebView = view.findViewById(R.id.map_web_view);
    progressIndicator = view.findViewById(R.id.map_progress);
    messageCard = view.findViewById(R.id.map_message_card);
    messageText = view.findViewById(R.id.map_message);
    searchInput = view.findViewById(R.id.map_search_input);
    TextInputLayout searchLayout = view.findViewById(R.id.map_search_layout);

    configureWebView();
    configureSearch(searchLayout);
    loadMap();
  }

  @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
  private void configureWebView() {
    mapWebView.getSettings().setJavaScriptEnabled(true);
    mapWebView.getSettings().setDomStorageEnabled(true);
    mapWebView.getSettings().setAllowFileAccess(false);
    mapWebView.getSettings().setAllowContentAccess(false);
    String currentUserAgent = mapWebView.getSettings().getUserAgentString();
    mapWebView
        .getSettings()
        .setUserAgentString(
            currentUserAgent + " M-Hike/1.0 (com.example.hiker_management_app)");
    mapWebView.addJavascriptInterface(new MapBridge(), "AndroidMap");
    mapWebView.setWebChromeClient(new WebChromeClient());
    mapWebView.setWebViewClient(
        new WebViewClient() {
          @Override
          public void onPageFinished(WebView view, String url) {
            progressIndicator.setVisibility(View.GONE);
          }
        });
  }

  private void configureSearch(TextInputLayout searchLayout) {
    searchLayout.setEndIconOnClickListener(view -> searchPlace());
    searchInput.setOnEditorActionListener(
        (view, actionId, event) -> {
          if (actionId == EditorInfo.IME_ACTION_SEARCH) {
            searchPlace();
            return true;
          }
          return false;
        });
  }

  private void searchPlace() {
    String query =
        searchInput.getText() == null ? "" : searchInput.getText().toString().trim();
    if (query.isEmpty()) {
      searchInput.setError("Enter a place to search");
      return;
    }

    searchInput.setError(null);
    hideKeyboard();
    hideMessage();
    progressIndicator.setVisibility(View.VISIBLE);
    mapWebView.evaluateJavascript("searchPlace(" + JSONObject.quote(query) + ")", null);
  }

  private void hideKeyboard() {
    InputMethodManager keyboard = requireContext().getSystemService(InputMethodManager.class);
    if (keyboard != null) {
      keyboard.hideSoftInputFromWindow(searchInput.getWindowToken(), 0);
    }
    searchInput.clearFocus();
  }

  private void loadMap() {
    try {
      mapWebView.loadDataWithBaseURL(
          "https://mhike.local/",
          readMapTemplate(),
          "text/html",
          StandardCharsets.UTF_8.name(),
          null);
    } catch (IOException exception) {
      progressIndicator.setVisibility(View.GONE);
      showMessage("The OpenStreetMap view could not be loaded.");
    }
  }

  private String readMapTemplate() throws IOException {
    StringBuilder html = new StringBuilder();
    try (BufferedReader reader =
        new BufferedReader(
            new InputStreamReader(
                requireContext().getAssets().open("map.html"), StandardCharsets.UTF_8))) {
      String line;
      while ((line = reader.readLine()) != null) {
        html.append(line).append('\n');
      }
    }
    return html.toString();
  }

  private void showMessage(String message) {
    messageText.setText(message);
    messageCard.setVisibility(View.VISIBLE);
  }

  private void hideMessage() {
    messageCard.setVisibility(View.GONE);
  }

  @Override
  public void onDestroyView() {
    if (mapWebView != null) {
      mapWebView.removeJavascriptInterface("AndroidMap");
      mapWebView.stopLoading();
      mapWebView.destroy();
      mapWebView = null;
    }
    super.onDestroyView();
  }

  private final class MapBridge {
    @JavascriptInterface
    public void onSearchCompleted(boolean found, String message) {
      if (!isAdded()) {
        return;
      }
      requireActivity()
          .runOnUiThread(
              () -> {
                progressIndicator.setVisibility(View.GONE);
                if (found) {
                  hideMessage();
                } else {
                  showMessage(message);
                }
              });
    }
  }
}
