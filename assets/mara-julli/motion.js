/* Leçons expliquées en motion design (demande d'Ousmane, 27/12/2026) : des animations simples qui aident à retenir.
   Chaque étape est choisie par la personne (← →), l'animation de l'étape tourne en boucle douce.
   Mots : leçons de l'appli uniquement (guide.json en français ; FT_WO, Tasawudus Sixaar, pour le wolof). Rien n'est inventé.
   Branché sur maraBloc (julli.js) : MARA_LECONS[cle] = { motion: fonction } */
(function () {
  if (!window.MARA_LECONS || !window.maraBloc) return;

  // ---------- Julli · leçon 3 : les moments de la prière ----------
  // Ordre du jour (comme la liste wolof). a0 → a1 : course du soleil pendant l'étape (degrés ; 90 = zénith, 0 = couchant, négatif = sous l'horizon).
  const WAXTU = [
    { wo: "Suba", fr: "La prière du matin (Çubh)", d: "De l'aube décisive jusqu'à la distinction nette des visages", w: "Suba waxtoom a ngi tàmblee ca dëgg-dëggi fajar ba bu tàmblee leer", a0: -168, a1: -178 },
    { wo: "Tisbaar", fr: "La prière de midi (Zhuhr)", d: "Commence quand le soleil est au zénith, jusqu'à ce qu'il y ait égalité entre le profil et l'ombre qu'il projette", w: "Waxtuw tisbaar tàmblee ca sawaal ba ca mujjug taxawaay ba", a0: 90, a1: 45, ombre: 1 },
    { wo: "Tàkkusaan", fr: "La prière de l'après-midi (Açr)", d: "Jusqu'au moment où la terre \"jaunit\", mais non le soleil", w: "Waxtuw tàkkusaan a ngi tàmblee ci matug taxawaay bu njëkk ba, ba ca waxtuw gel wa", a0: 45, a1: 12, jaune: 1 },
    { wo: "Timis", fr: "La prière du crépuscule (Maghrib)", d: "C'est juste le moment que dure son exécution, y compris le temps de remplir les conditions préalables", w: "Timis moom waxtoom a ngi dale ci jànt bu so ba ca fàddug safaq", a0: 2, a1: -5 },
    { wo: "Gee", fr: "La prière du soir (Ishâ)", d: "Le meilleur moment est celui qui va de la disparition complète des feux vespéraux à la fin du premier tiers de la nuit", w: "Gee moom mi ngi tàmblee ca fàddug safaq ba ca ñatteelub guddi", a0: -6, a1: -40 },
    { wo: "Timis · Gee", fr: "Le délai ultime", d: "Puis le délai ultime imparti pour les prières du soir (Ishâ') et du crépuscule (Maghrib) s'étend jusqu'au moment où l'aube est décisive.", a0: -6, a1: -178, nuit: 1 },
  ];
  const MARQ = [["Suba", 180], ["Tisbaar", 90], ["Tàkkusaan", 40], ["Timis", 0], ["Gee", -11]];

  const css = `.mo{max-width:560px;margin:0 auto;padding:12px 14px 4px}
.mo-sc{position:relative;border-radius:20px;overflow:hidden;border:1px solid rgba(199,172,115,.35);background:#061512}
.mo-sc svg{display:block;width:100%;height:auto}
.mo-sc text{font:600 10px Poppins,system-ui,sans-serif;letter-spacing:.02em}
.mo-c{margin-top:12px;border:1px solid rgba(199,172,115,.4);background:rgba(10,37,33,.85);border-radius:16px;padding:14px 16px;min-height:150px}
.mo-n{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:12px;border:1px solid #c7ac73;color:#c7ac73;font:700 11.5px Poppins,system-ui,sans-serif;margin-right:8px;vertical-align:middle}
.mo-wo{font:700 22px/1.2 Poppins,system-ui,sans-serif;color:#f5efe2;vertical-align:middle}
.mo-fr{font-size:12.5px;color:#c7ac73;margin-top:4px}
.mo-d{font-size:14.5px;line-height:1.5;color:#e9e1cf;margin-top:10px}
.mo-w{font-size:12.5px;line-height:1.45;color:#a9b8b1;margin-top:8px;font-style:italic}
.mo-c>*{animation:moIn .45s ease both}.mo-c>*:nth-child(2){animation-delay:.06s}.mo-c>*:nth-child(3){animation-delay:.12s}.mo-c>*:nth-child(4){animation-delay:.18s}
@keyframes moIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.mo-bt{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 4px}
.mo-bt button{height:44px;padding:0 16px;white-space:nowrap;border-radius:22px;border:1px solid rgba(199,172,115,.55);background:transparent;color:#c7ac73;font:600 14px Poppins,system-ui,sans-serif;cursor:pointer}
.mo-bt button.mo-sv{background:#c7ac73;color:#0a2521;border:0}
.mo-bt button:disabled{opacity:.3}
.mo-pts{display:flex;gap:6px}.mo-pts i{width:7px;height:7px;border-radius:4px;background:rgba(199,172,115,.35);transition:width .3s,background .3s}.mo-pts i.on{width:20px;background:#c7ac73}
.mo-src{font-size:10px;color:#6f8a82;text-align:right;margin-top:8px}`;

  // couleurs du ciel selon la hauteur du soleil
  const CIEL = [[-40, "#03100e", "#061512"], [-14, "#061512", "#142636"], [-5, "#0f2537", "#7a3426"], [2, "#1b3a4f", "#b8613a"], [14, "#22506a", "#c49a55"], [40, "#285f75", "#5e939b"], [90, "#2c6a80", "#75a6ab"]];
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, x) => { const A = hx(a), B = hx(b); return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * x)).join(",") + ")"; };
  const ciel = e => { let i = 0; while (i < CIEL.length - 2 && e > CIEL[i + 1][0]) i++; const [e0, t0, b0] = CIEL[i], [e1, t1, b1] = CIEL[i + 1], x = Math.max(0, Math.min(1, (e - e0) / (e1 - e0))); return [mix(t0, t1, x), mix(b0, b1, x)]; };
  // angle continu → hauteur (0..90 le jour, négatif la nuit) et côté
  const haut = a => { const r = ((a % 360) + 540) % 360 - 180; return r >= 0 ? (r <= 90 ? r : 180 - r) : (r >= -90 ? r : -180 - r); };
  const W = 360, H = 230, HZ = 172, CX = 180, R = 138;
  const pos = a => { const t = a * Math.PI / 180; return [CX + Math.cos(t) * R, HZ - Math.sin(t) * R * 0.78]; };

  const ETOILES = Array.from({ length: 26 }, (_, i) => { const s = Math.sin(i * 91.7) * 10000; return [Math.abs(s % 1) * W, (Math.abs((s * 7) % 1)) * (HZ - 30) + 8, (i % 3) * 0.35 + 0.6]; });

  function scene() {
    const mk = MARQ.map(([n, a], i) => { const [x0, y] = pos(a), x = a < 0 ? x0 - 6 : x0, cy = Math.min(y, HZ), ty = n === "Timis" ? HZ - 9 : n === "Gee" ? HZ + 17 : a > 150 ? HZ + 17 : y - 12, tx = n === "Timis" ? x0 - 8 : x; return `<g class="mo-m" data-i="${i}"><circle cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="3"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${tx < 40 ? "start" : tx > 300 ? "end" : "middle"}">${n}</text></g>`; }).join("");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="La course du soleil et les moments de la prière">
<defs><linearGradient id="moCiel" x1="0" y1="0" x2="0" y2="1"><stop id="moC0" offset="0"/><stop id="moC1" offset="1"/></linearGradient>
<radialGradient id="moSol" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d6"/><stop offset=".55" stop-color="#f3d27c"/><stop offset="1" stop-color="#f3d27c" stop-opacity="0"/></radialGradient>
<radialGradient id="moLueur" cx=".5" cy="1" r=".6"><stop offset="0" stop-color="#ffb070" stop-opacity=".75"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
<clipPath id="moClip"><rect x="0" y="0" width="${W}" height="${HZ}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="url(#moCiel)"/>
<g id="moEt">${ETOILES.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#efe6cf"/>`).join("")}</g>
<ellipse id="moLu" cx="0" cy="${HZ}" rx="150" ry="70" fill="url(#moLueur)" opacity="0"/>
<path d="M${pos(180).join(" ")} ${Array.from({ length: 36 }, (_, i) => pos(180 - i * 5 - 5).map(v => v.toFixed(1)).join(" ")).join(" ")}" fill="none" stroke="rgba(239,230,207,.22)" stroke-width="1" stroke-dasharray="2 5"/>
<g clip-path="url(#moClip)"><circle id="moS" r="26" fill="url(#moSol)"/><circle id="moS2" r="9" fill="#fff1c9"/></g>
<g id="moLune" opacity="0"><circle cx="300" cy="46" r="11" fill="#efe6cf"/><circle cx="305" cy="42" r="10" id="moLuneC"/></g>
<rect id="moSol0" x="0" y="${HZ}" width="${W}" height="${H - HZ}"/>
<line x1="0" y1="${HZ}" x2="${W}" y2="${HZ}" stroke="rgba(199,172,115,.6)" stroke-width="1"/>
<g id="moP"><polygon id="moOm" fill="rgba(0,0,0,.38)"/><line id="moPm" x1="0" y1="0" x2="0" y2="0" stroke="#e9e1cf" stroke-width="5" stroke-linecap="round"/><circle id="moPt" r="5.5" fill="#e9e1cf"/>
<g id="moEg" opacity="0"><line id="moEg1" stroke="#c7ac73" stroke-width="1.2" stroke-dasharray="3 3"/><line id="moEg2" stroke="#c7ac73" stroke-width="1.2" stroke-dasharray="3 3"/><text id="moEgT" fill="#c7ac73" text-anchor="middle">ombre = taille</text></g></g>
<g id="moMq" fill="rgba(239,230,207,.55)">${mk}</g>
</svg>`;
  }

  const S = { i: 0, t0: 0, raf: 0 };
  function dessine(now) {
    const sv = document.getElementById("moS"); if (!sv || !sv.isConnected) { S.raf = 0; return; }
    const st = WAXTU[S.i], cyc = st.nuit ? 6.5 : 4.2, mv = cyc - 1.3;
    let x = ((now - S.t0) / 1000) % cyc; x = Math.min(1, x / mv); x = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const a = st.a0 + (st.a1 - st.a0) * x, e = haut(a), [px, py] = pos(a), $ = id => document.getElementById(id);
    const [c0, c1] = ciel(e); $("moC0").setAttribute("stop-color", c0); $("moC1").setAttribute("stop-color", c1);
    $("moLuneC").setAttribute("fill", c0);
    [$("moS"), $("moS2")].forEach(c => { c.setAttribute("cx", px.toFixed(1)); c.setAttribute("cy", py.toFixed(1)); });
    $("moEt").setAttribute("opacity", Math.max(0, Math.min(1, (-e - 6) / 10)).toFixed(2));
    $("moLune").setAttribute("opacity", Math.max(0, Math.min(1, (-e - 10) / 12)).toFixed(2));
    // lueur à l'horizon (aube à gauche, crépuscule à droite) : disparaît quand le soleil descend (fin des feux vespéraux)
    const lu = e > 8 || e < -18 ? 0 : e >= 0 ? (8 - e) / 8 : (18 + e) / 18;
    $("moLu").setAttribute("cx", px < CX ? 30 : 330); $("moLu").setAttribute("opacity", (lu * 0.9).toFixed(2));
    // le sol jaunit à Tàkkusaan
    const jn = st.jaune ? Math.max(0, x - .55) / .45 : 0;
    $("moSol0").setAttribute("fill", mix(e > 0 ? "#1c3a2c" : "#0b1b16", "#6e6a2c", jn * .9));
    // la personne et son ombre (le jour seulement)
    const hp = 40, bx = 120, vis = e > 1 ? 1 : 0;
    $("moP").setAttribute("opacity", vis);
    $("moPm").setAttribute("x1", bx); $("moPm").setAttribute("y1", HZ - 2); $("moPm").setAttribute("x2", bx); $("moPm").setAttribute("y2", HZ - hp + 6);
    $("moPt").setAttribute("cx", bx); $("moPt").setAttribute("cy", HZ - hp);
    if (vis) {
      const L = Math.min(150, hp / Math.tan(Math.max(4, e) * Math.PI / 180)) * (px > CX ? -1 : 1) * (Math.abs(e - 90) < .5 ? 0 : 1);
      $("moOm").setAttribute("points", `${bx - 3},${HZ} ${bx + 3},${HZ} ${bx + L + (L >= 0 ? 4 : -4)},${HZ + 7} ${bx + L},${HZ + 7}`);
      const eg = st.ombre ? Math.max(0, (x - .9) / .1) : 0; $("moEg").setAttribute("opacity", eg.toFixed(2));
      if (st.ombre) { $("moEg1").setAttribute("x1", bx - 10); $("moEg1").setAttribute("y1", HZ); $("moEg1").setAttribute("x2", bx - 10); $("moEg1").setAttribute("y2", HZ - hp); $("moEg2").setAttribute("x1", bx); $("moEg2").setAttribute("y1", HZ + 12); $("moEg2").setAttribute("x2", bx + L); $("moEg2").setAttribute("y2", HZ + 12); $("moEgT").setAttribute("x", bx + L / 2); $("moEgT").setAttribute("y", HZ + 26); }
    }
    S.raf = requestAnimationFrame(dessine);
  }
  function carte() {
    const st = WAXTU[S.i], $ = id => document.getElementById(id); if (!$("moC")) return;
    $("moC").innerHTML = `<div><span class="mo-n">${S.i + 1} / ${WAXTU.length}</span><span class="mo-wo">${st.wo}</span></div><div class="mo-fr">${st.fr}</div><div class="mo-d">${st.d}</div>${st.w ? `<div class="mo-w" lang="wo">${st.w}</div>` : ""}`;
    document.querySelectorAll("#moMq .mo-m").forEach((g, j) => { const on = WAXTU[S.i].wo.split(" · ").includes(MARQ[j][0]); g.setAttribute("fill", on ? "#e2c47e" : "rgba(239,230,207,.55)"); });
    $("moPv").disabled = S.i === 0; $("moSv").textContent = S.i === WAXTU.length - 1 ? "Recommencer" : "Suivant →";
    document.querySelectorAll("#moPts i").forEach((p, j) => p.className = j === S.i ? "on" : "");
    S.t0 = performance.now();
  }
  function va(d) { S.i = (S.i + d + WAXTU.length) % WAXTU.length; carte(); }
  function demarre() {
    const $ = id => document.getElementById(id); if (!$("moC")) return;
    S.i = 0; carte(); $("moPv").onclick = () => va(-1); $("moSv").onclick = () => va(1);
    if (!S.raf) S.raf = requestAnimationFrame(dessine);
  }
  const moments = () => { setTimeout(demarre, 0); return `<style>${css}</style><div class="mo"><div class="mo-sc">${scene()}</div>
<div class="mo-c" id="moC" aria-live="polite"></div>
<div class="mo-bt"><button type="button" id="moPv">← Avant</button><span class="mo-pts" id="moPts">${WAXTU.map(() => "<i></i>").join("")}</span><button type="button" class="mo-sv" id="moSv">Suivant →</button></div>
<p class="mo-src">Tazawwud · Tasawudus Sixaar</p></div>`; };

  MARA_LECONS["priere-3"] = { motion: moments };

  // ---------- Julli · leçon 2 : les conditions de la prière (5 de nécessité, 5 de validité) ----------
  // Une petite icône animée par condition (traits qui se dessinent), et deux rangées de 5 cases qui se remplissent.
  const T = 'fill="none" stroke="#e2c47e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const IC = {
    islam: `<path class="dr" pathLength="1" ${T} d="M60 92h80M70 92V62M130 92V62M70 62q30-40 60 0M100 22v-10"/><circle class="po" cx="100" cy="30" r="3" fill="#e2c47e"/>`,
    puberte: `<g class="gr"><circle cx="100" cy="34" r="9" ${T}/><path ${T} d="M100 44v30M86 56h28M100 74l-11 20M100 74l11 20"/></g><path ${T} stroke-opacity=".35" d="M60 96h80"/>`,
    raison: `<path class="dr" pathLength="1" ${T} d="M78 92V74q-16-6-16-26a38 38 0 0 1 76 0q0 12-6 16l6 10h-8v18z"/><circle class="po" cx="104" cy="44" r="6" fill="#e2c47e"/>`,
    heure: `<circle cx="100" cy="56" r="34" ${T}/><path ${T} d="M100 26v6M100 80v6M70 56h6M124 56h6"/><g class="ai"><path ${T} d="M100 56V32"/></g><path ${T} d="M100 56l14 8"/>`,
    appel: `<circle cx="100" cy="56" r="7" fill="#e2c47e"/><circle class="on1" cx="100" cy="56" r="18" ${T}/><circle class="on2" cx="100" cy="56" r="30" ${T}/><circle class="on3" cx="100" cy="56" r="42" ${T}/>`,
    hadath: `<path class="gt" ${T} fill="rgba(226,196,126,.15)" d="M100 18q-16 22-16 34a16 16 0 0 0 32 0q0-12-16-34z"/><ellipse class="on1" cx="100" cy="94" rx="20" ry="4" ${T}/><ellipse class="on2" cx="100" cy="94" rx="36" ry="7" ${T}/>`,
    khabath: `<g class="s1"><path ${T} d="M34 44l12-10h16l12 10-8 8v38H42V52z"/></g><g class="s2"><circle cx="100" cy="36" r="8" ${T}/><path ${T} d="M100 44v26M88 54h24M100 70l-9 20M100 70l9 20"/></g><g class="s3"><path ${T} d="M136 90l8-30h28l8 30z"/></g>`,
    awra: `<circle cx="100" cy="24" r="9" ${T}/><path class="dr" pathLength="1" ${T} fill="rgba(226,196,126,.12)" d="M86 36h28l8 60H78z"/>`,
    kaaba: `<rect x="128" y="40" width="30" height="30" rx="2" fill="#0c1a16" stroke="#e2c47e" stroke-width="2"/><path d="M128 48h30" stroke="#e2c47e" stroke-width="2"/><circle cx="72" cy="56" r="30" ${T}/><g class="ai2"><path d="M72 56l26 0" stroke="#e2c47e" stroke-width="3" stroke-linecap="round"/><path d="M72 56l-14 0" stroke="rgba(226,196,126,.4)" stroke-width="3" stroke-linecap="round"/></g><circle cx="72" cy="56" r="3" fill="#e2c47e"/>`,
    parole: `<path ${T} d="M62 30h76a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H96l-16 14V74H62a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z"/><path class="dr" pathLength="1" ${T} d="M60 86L140 22"/>`,
  };
  const CONDS = [
    { g: 0, ic: "islam", t: "La profession certaine de la Soumission à DIEU (Islâm)" },
    { g: 0, ic: "puberte", t: "La puberté" },
    { g: 0, ic: "raison", t: "La raison" },
    { g: 0, ic: "heure", t: "Entrer dans l'heure fixée" },
    { g: 0, ic: "appel", t: "Être atteint par l'Appel de l'Effaceur des péchés", ex: "En l'occurrence l'Envoyé (de DIEU)" },
    { g: 1, ic: "hadath", t: "La pureté dite de « Hadath »", w: "Am sangou sét · Am ndiappou" },
    { g: 1, ic: "khabath", t: "La pureté dite de « Khabath »", ex: "Sur les vêtements, le corps et le lieu de prière", w: "Barap bou laap" },
    { g: 1, ic: "awra", t: "Couvrir ses parties intimes", ex: "Chez l'homme, les parties honteuses sont, celles comprises entre le nombril et les genoux. Quant à la femme, toutes les parties de son corps sont considérées comme honteuses, aux yeux du savant sauf ce qui est mis en exception, à savoir: les mains et le visage.", w: "Moure sa awra" },
    { g: 1, ic: "kaaba", t: "Se tourner vers la Kaaba", w: "Dioublou Khibla" },
    { g: 1, ic: "parole", t: "S'abstenir de toute parole et de tout acte étranger à la prière" },
  ];
  const GR = ["Les conditions qui se rapportent à sa nécessité", "Les conditions de la prière"];
  const css2 = `.mo-ic{display:block;width:100%;height:auto}
.mo-ic .dr{stroke-dasharray:1;stroke-dashoffset:1;animation:moDr 3.6s ease-in-out infinite}@keyframes moDr{0%{stroke-dashoffset:1}40%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
.mo-ic .po{animation:moPo 3.6s ease-in-out infinite}@keyframes moPo{0%,35%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}
.mo-ic .gr{transform-origin:100px 96px;animation:moGr 3.6s ease-in-out infinite}@keyframes moGr{0%{transform:scale(.55)}50%,90%{transform:scale(1)}100%{transform:scale(.55)}}
.mo-ic .ai{transform-origin:100px 56px;animation:moAi 3.6s linear infinite}@keyframes moAi{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.mo-ic .ai2{transform-origin:72px 56px;animation:moAi2 3.6s ease-in-out infinite}@keyframes moAi2{0%{transform:rotate(-140deg)}55%,90%{transform:rotate(0)}100%{transform:rotate(-140deg)}}
.mo-ic .on1,.mo-ic .on2,.mo-ic .on3{opacity:0;animation:moOn 2.4s ease-out infinite}.mo-ic .on2{animation-delay:.4s}.mo-ic .on3{animation-delay:.8s}@keyframes moOn{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
.mo-ic .gt{animation:moGt 2.4s ease-in infinite}@keyframes moGt{0%{transform:translateY(-14px);opacity:0}25%{opacity:1}70%,100%{transform:translateY(0);opacity:1}}
.mo-ic .s1,.mo-ic .s2,.mo-ic .s3{opacity:.25;animation:moS 3.6s ease-in-out infinite}.mo-ic .s2{animation-delay:.6s}.mo-ic .s3{animation-delay:1.2s}@keyframes moS{0%{opacity:.25}20%,60%{opacity:1}80%,100%{opacity:.25}}
.mo-rg{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;padding:0 16px 14px}
.mo-rg span{font:600 10.5px Poppins,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#a9b8b1}
.mo-rg div{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.mo-rg i{height:9px;border-radius:5px;border:1px solid rgba(199,172,115,.5);transition:background .4s,box-shadow .4s}
.mo-rg i.ok{background:rgba(199,172,115,.45)}.mo-rg i.on{background:#e2c47e;box-shadow:0 0 10px rgba(226,196,126,.7)}`;
  function conditions() {
    const S2 = { i: 0 };
    const rend = () => {
      const c = CONDS[S2.i], $ = id => document.getElementById(id); if (!$("cdC")) return;
      $("cdI").innerHTML = `<svg class="mo-ic" viewBox="0 0 200 110" aria-hidden="true">${IC[c.ic]}</svg>`;
      $("cdC").innerHTML = `<div><span class="mo-n">${S2.i + 1} / ${CONDS.length}</span></div><div class="mo-fr" style="margin-top:8px">${GR[c.g]}</div><div class="mo-wo" style="display:block;margin-top:4px;font-size:19px">${c.t}</div>${c.ex ? `<div class="mo-d">${c.ex}</div>` : ""}${c.w ? `<div class="mo-w" lang="wo">${c.w}</div>` : ""}`;
      document.querySelectorAll("#cdR i").forEach((e, j) => e.className = j === S2.i ? "on" : j < S2.i ? "ok" : "");
      $("cdP").disabled = S2.i === 0; $("cdS").textContent = S2.i === CONDS.length - 1 ? "Recommencer" : "Suivant →";
      document.querySelectorAll("#cdD i").forEach((p, j) => p.className = j === S2.i ? "on" : "");
    };
    setTimeout(() => { const $ = id => document.getElementById(id); if (!$("cdC")) return; rend(); $("cdP").onclick = () => { S2.i = Math.max(0, S2.i - 1); rend(); }; $("cdS").onclick = () => { S2.i = (S2.i + 1) % CONDS.length; rend(); }; document.querySelectorAll("#cdR i").forEach((e, j) => e.onclick = () => { S2.i = j; rend(); }); }, 0);
    return `<style>${css}${css2}</style><div class="mo"><div class="mo-sc" style="background:radial-gradient(120% 90% at 50% 35%,#14402f 0%,#0a2521 55%,#05120e 100%)"><div id="cdI" style="padding:18px 30px 6px"></div>
<div class="mo-rg" id="cdR"><span>Nécessité</span><div>${"<i></i>".repeat(5)}</div><span>Validité</span><div>${"<i></i>".repeat(5)}</div></div></div>
<div class="mo-c" id="cdC" aria-live="polite"></div>
<div class="mo-bt"><button type="button" id="cdP">← Avant</button><span id="cdD"></span><button type="button" class="mo-sv" id="cdS">Suivant →</button></div>
<p class="mo-src">Tazawwud · Xam say farata</p></div>`;
  }
  MARA_LECONS["priere-2"] = { motion: conditions };

  const ancien = window.maraBloc;
  window.maraBloc = (cle, texte) => { const L = MARA_LECONS[cle]; if (L && L.motion) return L.motion() + `<details class="mj-plus"><summary>Voir plus · lire la leçon</summary>${texte || ""}</details>`; return ancien(cle, texte); };

  // ouverture directe : redessiner la leçon animée, ou le sommaire d'un thème (pour ses repères « Avec Mara »)
  const h = location.hash.slice(1), m = h.match(/^(?:lecons|farata)-([a-z]+-\d+)$/);
  if (((m && MARA_LECONS[m[1]] && MARA_LECONS[m[1]].motion) || /^lecons-[a-z]+$/.test(h)) && typeof route === "function") route();
})();
