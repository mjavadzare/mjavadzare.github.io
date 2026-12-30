"use strict";
try {
  document.documentElement.classList.toggle("dark", localStorage.getItem("mjz_theme") !== "light");
} catch {
  /* Use default dark theme when storage is unavailable. */
}
