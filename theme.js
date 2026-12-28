/* Avant le premier affichage : le thème choisi, sans éclair blanc la nuit. */
(function () {
  var choice = null;
  try { choice = localStorage.getItem("abda-theme"); } catch { /* stockage indisponible */ }
  var dark = choice === "sombre" || (choice === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();
