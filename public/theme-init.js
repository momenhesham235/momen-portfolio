/**
 * Theme Initialization Script
 *
 * Runs BEFORE React hydrates to prevent FOUC.
 * Defaults to the editorial light canvas matching the reference portfolio,
 * while respecting any explicit theme toggle saved in localStorage.
 */

(function initTheme() {
  var THEME_STORAGE_KEY = "mh-editorial-theme";
  var THEME_DARK = "dark";
  var THEME_LIGHT = "light";
  var stored = null;
  var theme = THEME_LIGHT;
  var parsed = null;
  var candidate = null;

  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);

    if (stored) {
      try {
        parsed = JSON.parse(stored);
        candidate = parsed?.state?.theme;
        if (candidate === THEME_DARK || candidate === THEME_LIGHT) {
          theme = candidate;
        }
      } catch (_parseError) {
        theme = THEME_LIGHT;
      }
    }

    document.documentElement.className = theme;
    document.documentElement.setAttribute("data-theme", theme);
  } catch (_error) {
    document.documentElement.className = THEME_LIGHT;
    document.documentElement.setAttribute("data-theme", THEME_LIGHT);
  }
})();
