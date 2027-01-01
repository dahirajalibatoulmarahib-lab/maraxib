/* Xarnu bi : centenaire du rappel à Dieu de Cheikhul Khadim, Serigne Touba (19 juillet 1927, Diourbel).
   Demande d'Ousmane du 01/01/2027 : habiller l'appli pour le centenaire.
   APERÇU CACHÉ : page #essai-xarnu, aucun lien vers elle, rien sur l'accueil tant qu'il n'a pas dit oui.
   Date : 19 juillet 1927 (Le Soleil ; déjà dans l'appli, frise « Les grandes dates »).
   Lancement officiel du centenaire : samedi 2 janvier 2027, 16 h, stade Amadou Barry de Guédiawaye,
   comité présidé par Serigne Abdou Aziz Mbacké Majalis, sous le patronage de Serigne Mountakha Mbacké (Le Soleil, décembre 2026).
   Pas de photo de Serigne Touba ici : à lui de choisir. */
(function () {
  const FIN = Date.UTC(2027, 6, 19, 0, 0, 0); /* 19 juillet 2027, minuit à Dakar (UTC+0) */
  const LANCE = Date.UTC(2027, 0, 2, 16, 0, 0);
  const jRest = () => Math.ceil((FIN - Date.now()) / 864e5);
  const css = `
.xn-barre{margin-top:16px;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;border:1px solid rgba(199,172,115,.5);background:linear-gradient(100deg,#1B3732,#11221F);text-decoration:none;color:var(--perle)}
.xn-barre .xn-j{flex:none;min-width:60px;height:46px;padding:0 8px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(180deg,#D6C296,#B99A55);color:#11221F;font-weight:800;font-size:1.1rem}
.xn-barre .xn-m{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.xn-barre .xn-m b{font-size:.95rem}.xn-barre .xn-m small{color:var(--or);font-size:.8rem}
.xn-hero{padding:34px 0 26px;text-align:center}
.xn-hero .eyebrow{display:block;margin-bottom:10px}
.xn-100{font-family:Georgia,"Times New Roman",serif;font-size:5.6rem;line-height:.95;font-weight:400;letter-spacing:.02em;background:linear-gradient(180deg,#E3D3AA,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent}
.xn-at{display:block;font-size:.78rem;letter-spacing:.32em;text-transform:uppercase;color:var(--or);margin-top:4px}
.xn-nom{margin:16px 0 2px;font-size:1.25rem;font-weight:700}
.xn-dates{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:10px;color:var(--doux);font-size:.88rem;font-variant-numeric:tabular-nums}
.xn-dates i{width:38px;height:1px;background:rgba(199,172,115,.55)}
.xn-photo{margin:0;border-radius:18px;overflow:hidden;border:1px solid var(--trait)}.xn-photo img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.xn-photo figcaption{padding:8px 12px;font-size:.78rem;color:var(--doux);background:var(--nuit2)}
.xn-h{margin:22px 0 10px;font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--or);font-weight:600}
.xn-carte{padding:16px;border-radius:18px;border:1px solid var(--trait);background:var(--carte)}
.xn-carte p{margin:0}
.xn-l{display:flex;gap:12px;align-items:flex-start}.xn-l+.xn-l{margin-top:12px;padding-top:12px;border-top:1px solid var(--ligne)}
.xn-l .pic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(199,172,115,.45);color:var(--or)}
.xn-l b{display:block;font-size:.95rem}.xn-l small{display:block;color:var(--doux);font-size:.84rem}
.xn-src{margin-top:10px;font-size:.72rem;color:#7f9993}
.xn-lien{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:12px 14px;border-radius:14px;border:1px solid rgba(199,172,115,.4);color:var(--or);text-decoration:none;font-weight:600;font-size:.9rem;background:transparent;width:100%;font-family:inherit;cursor:pointer}
.xn-essai{margin:10px 0 0;padding:8px 12px;border-radius:12px;background:rgba(199,172,115,.12);color:var(--or);font-size:.78rem;text-align:center}
.xn-mini{margin:6px 0 0;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:#7f9993;text-align:center}`;
  if (!document.getElementById("css-xarnu")) { const s = document.createElement("style"); s.id = "css-xarnu"; s.textContent = css; document.head.appendChild(s); }

  const ic = (n) => (typeof ico === "function" ? ico(n, 17) : "");
  const chv = () => (typeof chev === "function" ? chev() : "→");
  const DATES = [
    ["vers 1853", "Naissance à Mbacké Baol."],
    ["1883", "À Mbacké Cayor, il fait le pacte de servir le Prophète ﷺ : c'est la naissance du mouridisme."],
    ["1888", "Fondation de Touba."],
    ["21 septembre 1895", "Départ en exil pour le Gabon. Le Grand Magal du 18 Safar commémore ce départ."],
    ["13 janvier 1912", "Il s'installe à Diourbel, à Keur Gou Mak, où il passe quinze ans à prier, méditer et écrire."],
    ["19 juillet 1927", "Il est rappelé à Dieu à Diourbel, puis inhumé à Touba, à côté de l'emplacement de la mosquée."],
  ];

  /* La barre telle qu'elle apparaîtrait sur l'accueil, sous « À ne pas manquer » */
  window.blocXarnu = function () {
    const j = jRest(); if (j < 0) return "";
    return `<a class="xn-barre" href="#xarnu"><span class="xn-j">${j > 0 ? "J-" + j : "J"}</span><span class="xn-m"><b>Xarnu bi · 100 at</b><small>Cheikhul Khadim · 1927 – 2027</small></span>${chv()}</a>`;
  };

  function maj() {
    const e = document.getElementById("xnReb"); if (!e) return;
    const r = Math.max(0, FIN - Date.now()), v = [Math.floor(r / 864e5), Math.floor(r % 864e5 / 36e5), Math.floor(r % 36e5 / 6e4), Math.floor(r % 6e4 / 1e3)];
    e.querySelectorAll("b").forEach((b, i) => { b.textContent = i ? String(v[i]).padStart(2, "0") : v[i]; });
  }
  setInterval(maj, 1000);

  window.xnLim = function () { if (typeof drAjout !== "function") return; DR_AJ = 100; drAjout(); };

  PAGES["essai-xarnu"] = () => {
    setTimeout(maj, 0);
    const avantLance = Date.now() < LANCE + 6 * 36e5;
    return `<div class="wrap etroit">
  <p class="xn-essai">Aperçu · pas encore en ligne</p>
  <p class="xn-mini">Sur l'accueil</p>
  ${blocXarnu()}
  <p class="xn-mini" style="margin-top:22px">La page</p>
  <section class="xn-hero">
   <span class="eyebrow">Xarnu bi</span>
   <div class="xn-100">100</div><span class="xn-at">at</span>
   <p class="xn-nom">Cheikhul Khadim · Serigne Touba</p>
   <div class="xn-dates"><span>1927</span><i></i><span>2027</span></div>
  </section>
  <div class="xn-carte">
   <p style="text-align:center;font-size:.9rem;color:var(--doux);margin-bottom:12px">19 juillet 2027 · 100 ans jour pour jour</p>
   <div class="rebours" id="xnReb"><div><b>--</b><small>Jours</small></div><div><b>--</b><small>Heures</small></div><div><b>--</b><small>Min</small></div><div><b>--</b><small>Sec</small></div></div>
  </div>
  ${avantLance ? `<h2 class="xn-h">Lancement</h2>
  <div class="xn-carte">
   <div class="xn-l"><span class="pic">${ic("agenda")}</span><span><b>Samedi 2 janvier 2027 · 16 h</b><small>Stade Amadou Barry, Guédiawaye</small></span></div>
   <div class="xn-l"><span class="pic">${ic("minaret")}</span><span><b>Sous le patronage de Serigne Mountakha Mbacké</b><small>Comité présidé par Serigne Abdou Aziz Mbacké Majalis</small></span></div>
   <p class="xn-src">Source : Le Soleil</p>
  </div>` : ""}
  <h2 class="xn-h">Drouss bu Xarnu bi</h2>
  <div class="xn-carte">
   <div class="xn-l"><span class="pic">${ic("chapelet")}</span><span><b>Sa lim bu 100</b><small>Benn xassida, 100 yoon, ba 19 juillet</small></span></div>
   <button type="button" class="xn-lien" onclick="xnLim()">Sos sa lim ${chv()}</button>
   <a class="xn-lien" href="#les-xassidas" onclick="ongletX='drous'">Def sa drouss ${chv()}</a>
  </div>
  <h2 class="xn-h">Les grandes dates</h2>
  <figure class="xn-photo"><img src="assets/histoire/touba_mosquee2.webp" alt="La grande mosquée de Touba" loading="lazy"><figcaption>La grande mosquée de Touba, où repose Serigne Touba.</figcaption></figure>
  <div class="xn-carte" style="margin-top:12px"><ol class="frise">${DATES.map(([d, t]) => `<li><b>${d}</b><p>${t}</p></li>`).join("")}</ol>
   <a class="xn-lien" href="#mouridisme-serigne-touba">Jàng lépp ${chv()}</a></div>
 </div>` + (typeof pied === "function" ? pied() : "");
  };
  if (/^#essai-xarnu$/.test(location.hash) && typeof route === "function") route();
})();
