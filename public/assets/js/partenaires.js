/* =====================================================================
   MINIMES · partenaires.js — « Nos partenaires »

   La page est écrite en clair dans le HTML (l’affiche, les six fiches,
   les coordonnées) : elle se lit même si le JS tombe. Ce module ne fait
   que brancher les moteurs d’animation partagés (media / reveal /
   magnetic), comme les autres pages du site.
   ===================================================================== */
function boot() {
  window.BC.media(document);
  window.BC.reveal(document);
  window.BC.magnetic(document);

  const start = () => { window.BC.refresh(); window.BC.initKinetics(); };
  window.addEventListener("load", start);
  setTimeout(start, 500);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
