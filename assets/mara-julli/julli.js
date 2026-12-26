/* Mara montre les leçons par le geste.
   - #mara-julli : la prière entière, geste par geste.
   - Leçons (#lecons-<thème>-<n>) et Farata (#farata-<thème>-<n>) : quand MARA_LECONS a la leçon, Mara montre chaque point
     dans l'ordre (farata, puis sunna…), l'essentiel en bas, et le texte complet sous « Voir plus ».
   Images : planches de Mara fournies par Ousmane (assets/mara-julli/*.webp).
   Mots : leçons de l'appli (guide.json ; FT_WO = Xam say farata, Tasawudus Sixaar) et hadiths de l'appli (h7, h17) pour l'arabe.
   Rien n'est inventé : sans texte dans les ressources (tachahhoud, formule du salam), rien n'est affiché. */
(function () {
  const V = "2", D = "assets/mara-julli/";
  const P = {
    debout: { f: "p07", k: 1.37, px: 97 }, kabbar: { f: "p04", k: 1, px: 128 }, rukoo: { f: "p06", k: 1.37, px: 81 },
    siggi: { f: "p07", k: 1.37, px: 97 }, sujood: { f: "p08", k: 1.37, px: 150 }, assis: { f: "p09", k: 1.37, px: 102 },
    taaya: { f: "p12", k: 1.4, px: 105 }, salam: { f: "p13m", k: 1.4, px: 113 },
  };
  const SRC = "Tazawwud · Jawharu Nafis · Xam say farata";
  const TAGS = { o: "Farata · obligatoire", s: "Sunna", m: "Méritoire" };
  const AK = { ar: "الله أكبر", tr: "Allâhu Akbar" };
  // ---------- la prière entière ----------
  const JULLI = [
    { d: 7.6, p: [[0, "debout"], [0.6, "kabbar"], [3.0, "debout"]], two: "Kàbbarub armal ba", tfr: "La formule de sacralisation (Takbîr)",
      l: [{ t: 0, wo: "Taxaw ngir kàbbar ko", fr: "Lever les mains jusqu'aux oreilles au Takbîr de sacralisation", ...AK },
          { t: 3.2, wo: "Jàng faatiya", fr: "La récitation de la Sourate Liminaire (Fatiha), debout" }] },
    { d: 8.2, p: [[0, "debout"], [0.3, "rukoo"], [4.6, "siggi"]], two: "Rukoo", tfr: "La génuflexion",
      l: [{ t: 0, wo: "Wormal soudiotes yi ak roukos yi", fr: "La glorification (Tasbîh) dans la génuflexion", ar: "سبحان ربي العظيم", tr: "Soubhana Rabiyal hazim" },
          { t: 4.5, two: "Siggi ca rukoo ba", tfr: "Le redressement qui lui est consécutif", wo: "Siggi ca rukoo ba", fr: "La formule « Sami'a Llâhu liman hamidah »", ar: "سمع الله لمن حمده", tr: "Sami'a Llâhu liman hamidah" }] },
    { d: 4.2, p: [[0, "siggi"], [0.2, "sujood"]], two: "Sujood", tfr: "La prosternation",
      l: [{ t: 0, wo: "Wormal soudiotes yi ak roukos yi", fr: "Poser au sol le nez, les paumes, les genoux et la pointe des pieds dans la prosternation", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla" }] },
    { d: 3.6, p: [[0, "sujood"], [0.2, "assis"]], two: "Siggi ca sujood ba", tfr: "Le redressement qui lui fait suite",
      l: [{ t: 0, wo: "Siggi ca sujood ba", fr: "L'observance des moments de pause · l'équilibre" }] },
    { d: 4.2, p: [[0, "assis"], [0.2, "sujood"]], two: "Sujood", tfr: "La deuxième prosternation",
      l: [{ t: 0, wo: "Wormal soudiotes yi ak roukos yi", fr: "Poser au sol le nez, les paumes, les genoux et la pointe des pieds dans la prosternation", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla" }] },
    { d: 5.2, p: [[0, "sujood"], [0.2, "taaya"]], two: "Taaya ju mujj", tfr: "Le second Tashahhud",
      l: [{ t: 0, wo: "Jataayub taaya ju mujj ja", fr: "Les positions assises du premier et du second Tashahhud · Remuer l'index pendant le Tashahhud" }] },
    { d: 5.0, p: [[0, "taaya"], [0.2, "salam"]], two: "Sëlmël bi", tfr: "Le salut final",
      l: [{ t: 0, wo: "Commencer par la droite pour le seulmeule", fr: "Tourner la tête vers la droite au salut final" }] },
  ];
  // ---------- leçons : un point = une scène (titre wolof, titre français, poses) ----------
  const ENCH = [[0, "debout"], [0.5, "rukoo"], [1.6, "siggi"], [2.6, "sujood"], [3.7, "assis"]]; // enchaînement des actes
  const sc = (wo, fr, p, x = {}) => ({ d: x.d || 4.2, p: typeof p === "string" ? [[0, p]] : p, two: wo, tfr: fr, tag: x.tag || "o", l: [{ t: 0, wo: x.lwo || "", fr: x.lfr || "", ar: x.ar, tr: x.tr }] });
  const MARA_LECONS = {
    // Julli · leçon 5 : les 15 Actes Obligatoires (Tazawwud ; wolof : Xam say farata), dans l'ordre
    "priere-5": [
      sc("yeene", "Notre formulation de l'intention", "debout", { lfr: "La règle de la formulation de l'intention consiste en ce qu'elle se fasse au moment du Takbîr de la sacralisation." }),
      sc("kàbbarub armal ba", "La formule de sacralisation (Takbîr)", [[0, "debout"], [0.4, "kabbar"]], { ...AK }),
      sc("taxaw ngir kàbbar ko", "La station debout qui l'accompagne", [[0, "kabbar"], [1.6, "debout"]]),
      sc("jàng faatiya", "La récitation de la Sourate Liminaire (Fatiha)", "debout"),
      sc("taxaw ngir jàng ko", "Notre station debout pour la récitation de celle-ci (la Fâtiha)", "debout"),
      sc("rukoo", "La génuflexion", [[0, "debout"], [0.4, "rukoo"]]),
      sc("siggi ca rukoo ba", "Le redressement qui lui est consécutif", [[0, "rukoo"], [0.4, "siggi"]]),
      sc("sujood", "La prosternation", [[0, "siggi"], [0.4, "sujood"]]),
      sc("siggi ca sujood ba", "Le redressement qui lui fait suite", [[0, "sujood"], [0.4, "assis"]]),
      sc("yeenee roy imaam boo ko amee ca njëlbeen ga", "La formulation de l'intention de suivre", "debout", { lfr: "Pour toute personne qui imite (l'Imâm), au début de la prière" }),
      sc("toftale gi", "L'enchaînement ininterrompu dans l'exécution", ENCH, { d: 5.4 }),
      sc("dal gi", "L'observance des moments de pause", [[0, "assis"], [0.4, "rukoo"]], { d: 4.6 }),
      sc("yamoo gi", "L'équilibre", [[0, "rukoo"], [0.4, "siggi"]]),
      sc("sëlmël bi", "Le salut final", [[0, "taaya"], [0.6, "salam"]], { d: 4.6 }),
      sc("jataayub sëlmël bi", "La position assise du salut final", [[0, "salam"], [0.4, "taaya"]]),
    ],
    // Julli · leçon 8 : les Obligations selon Al-Akhdari (Jawharu Nafis ; wolof : traduction MaraXib déjà dans l'appli)
    "priere-8": [
      sc("Yeene gu leer", "L'intention, distinctement formulée", "debout"),
      sc("Kàbbarub armal ba", "Le Takbîr de sacralisation", [[0, "debout"], [0.4, "kabbar"]], { ...AK }),
      sc("Jàng faatiya", "La récitation de la Fâtiha", [[0, "kabbar"], [0.6, "debout"]]),
      sc("Taxaw ngir ñaar yooyu", "La station debout pour ces deux obligations", "debout"),
      sc("Rukoo ak siggi ca rukoo ba", "La génuflexion (rukû') et le relèvement qui la suit", [[0, "debout"], [0.4, "rukoo"], [2.6, "siggi"]], { d: 5 }),
      sc("Sujood ci jë bi ak siggi ca sujood ba", "La prosternation sur le front et le redressement qui la suit", [[0, "siggi"], [0.4, "sujood"], [2.6, "assis"]], { d: 5 }),
      sc("Yamoo gi ak dal gi", "L'équilibre du corps et les pauses marquées", [[0, "assis"], [0.4, "siggi"]]),
      sc("Toftale gi", "Le respect de l'ordre des Obligations", ENCH, { d: 5.4 }),
      sc("Sëlmël bi", "Le salut final", [[0, "taaya"], [0.6, "salam"]], { d: 4.6 }),
      sc("Jataayub sëlmël bi", "La position assise pour prononcer le salut", [[0, "salam"], [0.4, "taaya"]]),
    ],
  };
  window.MARA_LECONS = MARA_LECONS;

  // ---------- moteur ----------
  const TR = 0.65, IMG = {};
  const charge = () => { for (const p of Object.values(P)) { if (IMG[p.f]) continue; const im = new Image(); im.src = D + p.f + ".webp?v=" + V; IMG[p.f] = im; } };
  const css = `.mj{max-width:560px;margin:0 auto;padding:12px 14px 4px}
.mj-scene{position:relative;border-radius:18px;overflow:hidden;border:1px solid rgba(199,172,115,.35);background:#071a17;aspect-ratio:4/4.3}
.mj-scene canvas{position:absolute;inset:0;width:100%;height:100%}
.mj-ct{position:absolute;left:12px;right:12px;top:12px;display:flex;align-items:flex-start;gap:10px}
.mj-n{flex:none;display:grid;place-items:center;min-width:26px;height:26px;padding:0 6px;border-radius:13px;border:1px solid #c7ac73;color:#c7ac73;font:700 12px Poppins,system-ui,sans-serif}
.mj-t b{display:block;font:700 20px/1.15 Poppins,system-ui,sans-serif;color:#f5efe2}.mj-t b::first-letter{text-transform:uppercase}.mj-t small{display:block;font-size:11.5px;color:#a9b8b1;margin-top:3px;line-height:1.3}
.mj-carte{margin-top:12px;border:1px solid rgba(199,172,115,.4);background:rgba(10,37,33,.85);border-radius:16px;padding:14px 16px;min-height:70px}
.mj-tag{display:inline-block;font:600 10.5px Poppins,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c7ac73;border:1px solid rgba(199,172,115,.5);border-radius:10px;padding:2px 8px;margin-bottom:6px}
.mj-wo{font:600 16px/1.3 Poppins,system-ui,sans-serif;color:#f1ead9}.mj-fr{font-size:12.5px;color:#a9b8b1;margin-top:3px;line-height:1.4}
.mj-ar{font-family:var(--f-ar,serif);font-size:34px;color:#d9c08a;text-align:center;direction:rtl;line-height:1.6;margin-top:8px;border-top:1px solid rgba(199,172,115,.25);padding-top:6px}
.mj-tr{font-size:12.5px;color:#c7ac73;text-align:center;font-style:italic}
.mj-src{font-size:10px;color:#6f8a82;text-align:right;margin-top:8px}
.mj-bt{display:flex;align-items:center;justify-content:center;gap:14px;margin:14px 0 6px}
.mj-bt button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(199,172,115,.55);background:transparent;color:#c7ac73;display:grid;place-items:center;cursor:pointer}
.mj-bt button.mj-lec{width:56px;height:56px;background:#c7ac73;color:#0a2521;border:0}
.mj-pts{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin:8px 0 2px}.mj-pts i{width:7px;height:7px;border-radius:50%;border:1px solid #c7ac73;opacity:.5;cursor:pointer}.mj-pts i.on{background:#c7ac73;opacity:1;width:20px;border-radius:4px}
.mj-lien{display:block;text-align:center;font-size:13px;color:#c7ac73;margin:14px 0}
.mj-plus{max-width:560px;margin:6px auto 0;padding:0 14px}.mj-plus>summary{cursor:pointer;color:#c7ac73;font:600 14px Poppins,system-ui,sans-serif;padding:12px 0;list-style:none;text-align:center;border-top:1px solid rgba(199,172,115,.25)}.mj-plus>summary::-webkit-details-marker{display:none}`;
  const IC = { g: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>', d: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
    p: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>', l: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' };
  const S = { E: null, cle: "", t: 0, lec: true, der: 0, raf: 0, cur: null, dur: 0 };
  const prepare = E => { let t0 = 0; E.forEach(e => { e.t0 = t0; t0 += e.d; }); return t0; };
  function bloc(E, cle, lien) {
    charge(); prepare(E); setTimeout(() => demarre(E, cle), 0);
    const pts = E.length <= 16 ? E.map((_, i) => `<i data-i="${i}"></i>`).join("") : "";
    return `<style>${css}</style><div class="mj" data-mj="${cle}">
    <div class="mj-scene"><canvas id="mjC"></canvas><div class="mj-ct"><span class="mj-n" id="mjN">1</span><div class="mj-t"><b id="mjT"></b><small id="mjTf"></small></div></div></div>
    <div class="mj-pts" id="mjP">${pts}</div>
    <div class="mj-carte"><span class="mj-tag" id="mjG0"></span><div class="mj-wo" id="mjW"></div><div class="mj-fr" id="mjF"></div><div id="mjA"><div class="mj-ar" id="mjAr"></div><div class="mj-tr" id="mjTr"></div></div><div class="mj-src">${SRC}</div></div>
    <div class="mj-bt"><button type="button" id="mjG" aria-label="Point précédent">${IC.g}</button><button type="button" class="mj-lec" id="mjL" aria-label="Pause">${IC.p}</button><button type="button" id="mjD" aria-label="Point suivant">${IC.d}</button></div>
    ${lien || ""}</div>`;
  }
  // Pour les pages de leçon : le bloc de Mara, puis le texte sous « Voir plus »
  window.maraBloc = (cle, texte) => { const E = MARA_LECONS[cle]; if (!E) return ""; return bloc(E, cle) + `<details class="mj-plus"><summary>Voir plus · lire la leçon</summary>${texte || ""}</details>`; };
  PAGES["mara-julli"] = () => `<div class="mj" style="padding-bottom:0"><a href="#lecons-priere" class="lien-or">← La prière</a></div>` +
    bloc(JULLI, "julli", `<a class="mj-lien" href="#lecons-priere-5">Les farata de la prière, un par un →</a>`) + (typeof pied === "function" ? pied() : "");
  const etapeDe = t => { const E = S.E; let i = 0; while (i < E.length - 1 && t >= E[i + 1].t0) i++; return i; };
  function poses(t) {
    const L = []; S.E.forEach(e => e.p.forEach(([dt, n]) => L.push([e.t0 + dt, n])));
    let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++;
    return { a: L[i][1], b: i > 0 ? L[i - 1][1] : L[i][1], x: Math.min(1, (t - L[i][0]) / TR) };
  }
  function textes(t) {
    const i = etapeDe(t), e = S.E[i], lt = t - e.t0; let l = e.l[0]; e.l.forEach(x => { if (lt >= x.t) l = x; });
    const k = i + "-" + e.l.indexOf(l); if (k === S.cur) return; S.cur = k;
    const $ = id => document.getElementById(id);
    $("mjN").textContent = S.E.length > 9 ? (i + 1) + " / " + S.E.length : i + 1;
    $("mjT").textContent = l.two || e.two; $("mjTf").textContent = l.tfr || e.tfr;
    $("mjG0").textContent = e.tag ? TAGS[e.tag] : ""; $("mjG0").style.display = e.tag ? "" : "none";
    $("mjW").textContent = l.wo || ""; $("mjF").textContent = l.fr || ""; $("mjW").style.display = l.wo ? "" : "none"; $("mjF").style.display = l.fr ? "" : "none";
    $("mjAr").textContent = l.ar || ""; $("mjTr").textContent = l.tr || ""; $("mjA").style.display = l.ar ? "" : "none";
    [...$("mjP").children].forEach((x, j) => x.className = j === i ? "on" : "");
  }
  const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  function dessine(t) {
    const cv = document.getElementById("mjC"); if (!cv || !cv.isConnected) return false;
    const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (!W || !H) return true;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = g.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H * 0.45, H * 0.8);
    r.addColorStop(0, "#14402f"); r.addColorStop(0.55, "#0a2521"); r.addColorStop(1, "#05120e"); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const BASE = H * 0.9, ECH = (H * 0.62) / 560;
    g.save(); g.translate(W / 2, BASE + 4); const tw = W * 0.64, tb = W * 0.86, th = H * 0.11;
    g.beginPath(); g.moveTo(-tw / 2, -th * 0.75); g.lineTo(tw / 2, -th * 0.75); g.lineTo(tb / 2, th * 0.4); g.lineTo(-tb / 2, th * 0.4); g.closePath();
    const tg = g.createLinearGradient(0, -th, 0, th); tg.addColorStop(0, "#174d3e"); tg.addColorStop(1, "#1e5c4a"); g.fillStyle = tg; g.fill();
    g.strokeStyle = "rgba(199,172,115,.8)"; g.lineWidth = 1.2; g.stroke();
    const og = g.createRadialGradient(0, 0, 2, 0, 0, 90); og.addColorStop(0, "rgba(0,0,0,.45)"); og.addColorStop(1, "rgba(0,0,0,0)");
    g.save(); g.scale(1, 0.22); g.fillStyle = og; g.beginPath(); g.arc(0, 0, 90, 0, Math.PI * 2); g.fill(); g.restore(); g.restore();
    const un = (n, al) => { const p = P[n], im = IMG[p.f]; if (!im || !im.complete || !im.naturalWidth || al <= 0) return;
      const s = ECH * p.k * (1 + 0.004 * Math.sin(t * 1.6)), w = im.naturalWidth * s, h = im.naturalHeight * s;
      g.save(); g.globalAlpha = al; g.drawImage(im, W / 2 - p.px * s, BASE - h + 4 * s, w, h); g.restore(); };
    const q = poses(t); if (q.x < 1 && q.a !== q.b) { const e = ease(q.x); un(q.b, 1 - e); un(q.a, e); } else un(q.a, 1);
    return true;
  }
  function boucle(now) {
    if (S.lec) { S.t += Math.min(0.1, (now - (S.der || now)) / 1000); if (S.t >= S.dur) S.t = 0; }
    S.der = now; if (!dessine(S.t)) { S.raf = 0; return; } textes(S.t);
    S.raf = requestAnimationFrame(boucle);
  }
  const va = i => { S.t = S.E[(i + S.E.length) % S.E.length].t0; S.cur = null; };
  function demarre(E, cle) {
    const $ = id => document.getElementById(id); if (!$("mjC")) return;
    S.E = E; S.cle = cle; S.dur = prepare(E); S.t = 0; S.cur = null; S.der = 0; S.lec = true;
    $("mjG").onclick = () => va(etapeDe(S.t) - 1); $("mjD").onclick = () => va(etapeDe(S.t) + 1);
    $("mjL").onclick = () => { S.lec = !S.lec; $("mjL").innerHTML = S.lec ? IC.p : IC.l; $("mjL").setAttribute("aria-label", S.lec ? "Pause" : "Lecture"); };
    $("mjP").onclick = ev => { const i = ev.target.dataset && ev.target.dataset.i; if (i != null) va(+i); };
    if (!S.raf) S.raf = requestAnimationFrame(boucle);
  }
  // Ouverture directe d'une page servie avant ce fichier : on la redessine
  const h = location.hash.slice(1), m = h.match(/^(?:lecons|farata)-([a-z]+-\d+)$/);
  if ((h === "mara-julli" || (m && MARA_LECONS[m[1]])) && typeof route === "function") route();
})();
