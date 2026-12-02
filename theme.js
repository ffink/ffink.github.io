(() => {
  const storageKey = "theme-preference";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.dataset.theme = theme;
    } else {
      delete root.dataset.theme;
    }
  }

  try {
    applyTheme(localStorage.getItem(storageKey));
  } catch {
    // The system theme still works when storage is blocked.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("theme");
    select.value = root.dataset.theme || "system";

    select.addEventListener("change", () => {
      applyTheme(select.value);

      try {
        localStorage.setItem(storageKey, select.value);
      } catch {
        // Keep the selection for this page even if it cannot be saved.
      }
    });

    select.parentElement.hidden = false;
  });
})();
