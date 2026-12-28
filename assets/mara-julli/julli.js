/* Mara montre les leçons par le geste.
   Un geste = une carte. Rien ne défile tout seul : on descend pour passer au geste suivant (demande d'Ousmane, 26/12).
   - #mara-julli : la prière entière, geste par geste.
   - Leçons (#lecons-<thème>-<n>) et Farata (#farata-<thème>-<n>) : quand MARA_LECONS a la leçon, les gestes de Mara
     dans l'ordre (farata, puis sunna…), le texte complet sous « Voir plus ».
   Images : planches de Mara fournies par Ousmane (assets/mara-julli/*.webp).
   Mots : leçons de l'appli (guide.json ; FT_WO = Xam say farata, Tasawudus Sixaar) et hadiths de l'appli (h7, h17) pour l'arabe.
   Rien n'est inventé : sans texte dans les ressources (tachahhoud, formule du salam), rien n'est affiché. */
(function () {
  const V = "8", D = "assets/mara-julli/";
  // f : image ; w, h : taille de l'image ; k : échelle de la planche ; px : centre (pieds) dans l'image
  const P = {
    debout: { f: "p07", w: 198, h: 403, k: 1.37, px: 97 }, kabbar: { f: "p04", w: 221, h: 556, k: 1, px: 128 },
    rukoo: { f: "p06", w: 177, h: 343, k: 1.37, px: 81 }, siggi: { f: "p07", w: 198, h: 403, k: 1.37, px: 97 },
    sujood: { f: "p08", w: 309, h: 221, k: 1.37, px: 150 }, assis: { f: "p09", w: 202, h: 346, k: 1.37, px: 102 },
    taaya: { f: "p12", w: 213, h: 326, k: 1.4, px: 105 }, salam: { f: "p13m", w: 233, h: 328, k: 1.4, px: 113 },
  };
  const SRC = "Tazawwud · Jawharu Nafis · Xam say farata";
  const TAGS = { o: "Farata", s: "Sunna", m: "Méritoire" };
  const AK = { ar: "الله أكبر", tr: "Allâhu Akbar" };
  const g = (p, wo, fr, x = {}) => ({ p, wo, fr, ...x }); // un geste
  const ORDRE = ["debout", "rukoo", "siggi", "sujood", "assis"];
  // ---------- la prière entière ----------
  const JULLI = [
    g("kabbar", "Kàbbarub armal ba", "La formule de sacralisation (Takbîr)", { ex: "Lever les mains jusqu'aux oreilles au Takbîr de sacralisation", ...AK }),
    g("debout", "Jàng faatiya", "La récitation de la Sourate Liminaire (Fatiha), debout"),
    g("rukoo", "Rukoo", "La génuflexion", { ex: "La glorification (Tasbîh) dans la génuflexion", ar: "سبحان ربي العظيم", tr: "Soubhana Rabiyal hazim" }),
    g("siggi", "Siggi ca rukoo ba", "Le redressement qui lui est consécutif", { ex: "La formule « Sami'a Llâhu liman hamidah »", ar: "سمع الله لمن حمده", tr: "Sami'a Llâhu liman hamidah" }),
    g("sujood", "Sujood", "La prosternation", { ex: "Poser au sol le nez, les paumes, les genoux et la pointe des pieds dans la prosternation", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla" }),
    g("assis", "Siggi ca sujood ba", "Le redressement qui lui fait suite", { ex: "L'observance des moments de pause · l'équilibre" }),
    g("sujood", "Sujood", "La deuxième prosternation", { ex: "Poser au sol le nez, les paumes, les genoux et la pointe des pieds dans la prosternation", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla" }),
    g("taaya", "Taaya ju mujj", "Le second Tashahhud", { ex: "Les positions assises du premier et du second Tashahhud" }),
    g("salam", "Sëlmël bi", "Le salut final", { ex: "Tourner la tête vers la droite au salut final" }),
  ];
  // ---------- leçons ----------
  const MARA_LECONS = {
    // Julli · leçon 5 : les 15 Actes Obligatoires (Tazawwud ; wolof : Xam say farata), dans l'ordre
    "priere-5": [
      g("debout", "yeene", "Notre formulation de l'intention", { ex: "La règle de la formulation de l'intention consiste en ce qu'elle se fasse au moment du Takbîr de la sacralisation." }),
      g("kabbar", "kàbbarub armal ba", "La formule de sacralisation (Takbîr)", AK),
      g("kabbar", "taxaw ngir kàbbar ko", "La station debout qui l'accompagne"),
      g("debout", "jàng faatiya", "La récitation de la Sourate Liminaire (Fatiha)"),
      g("debout", "taxaw ngir jàng ko", "Notre station debout pour la récitation de celle-ci (la Fâtiha)"),
      g("rukoo", "rukoo", "La génuflexion"),
      g("siggi", "siggi ca rukoo ba", "Le redressement qui lui est consécutif"),
      g("sujood", "sujood", "La prosternation"),
      g("assis", "siggi ca sujood ba", "Le redressement qui lui fait suite"),
      g("debout", "yeenee roy imaam boo ko amee ca njëlbeen ga", "La formulation de l'intention de suivre", { ex: "Pour toute personne qui imite (l'Imâm), au début de la prière" }),
      g(ORDRE, "toftale gi", "L'enchaînement ininterrompu dans l'exécution"),
      g("rukoo", "dal gi", "L'observance des moments de pause"),
      g("siggi", "yamoo gi", "L'équilibre"),
      g("salam", "sëlmël bi", "Le salut final"),
      g("taaya", "jataayub sëlmël bi", "La position assise du salut final"),
    ],
    // Julli · leçon 8 : les Obligations selon Al-Akhdari (Jawharu Nafis ; wolof : traduction MaraXib déjà dans l'appli)
    // Julli · leçon 6 : les 18 sunna (« HAYUN »), dans l'ordre de la liste wolof (Xam say farata) ; français : Tazawwud, mot pour mot
    "priere-6": [
      g("debout", "liqaam", "L'appel renouvelé à la prière (Iqâma)", { tag: "s" }),
      g("debout", "saar wi ci ginaaw faatiya", "La Sourate qui suit la récitation de la Sourate Mère (Fâtiha)", { tag: "s" }),
      g("debout", "taxaw gi gay taxaw di ko jàng", "Notre station debout lors de sa récitation", { tag: "s" }),
      g("debout", "birël fi mu ware", "La récitation à haute voix", { tag: "s", ex: "Partout où elles conviennent" }),
      g("debout", "yalu fi mu ware", "Et celle à voix basse", { tag: "s", ex: "Partout où elles conviennent" }),
      g(["rukoo", "sujood", "assis"], "kàbbar bu dul bu njëkk bi", "Tous les Takbîr, sauf le premier", { tag: "s", ex: "Celui de la sacralisation", ...AK }),
      g("taaya", "taaya ju njëkk", "Les deux Professions de Foi (Tashahhud) · la première", { tag: "s" }),
      g("taaya", "taaya ju mujj", "Les deux Professions de Foi (Tashahhud) · la seconde", { tag: "s" }),
      g("taaya", "julli gi ngay julli ci yonant bi ca taaya ju mujj ja", "Cette prière sur le Prophète ne figure que dans la seconde Profession de Foi (Tashahhud)", { tag: "s" }),
      g("assis", "jataayub taaya ju njëkk ja", "Les positions assises du premier et du second Tashahhud · le premier", { tag: "s" }),
      g("assis", "jataayub taaya ju mujj ja", "Les positions assises du premier et du second Tashahhud · le second", { tag: "s" }),
      g(["rukoo", "sujood"], "li dolliku ci dal gi ngay dal", "L'observance d'un instant de pause en plus dans toute posture", { tag: "s" }),
      g("salam", "li dolliku ci sëlmël bi", "Un instant consécutif au salut final et de même durée que lui", { tag: "s" }),
      g("salam", "birël sëlmëlub farata ba", "La prononciation audible", { tag: "s", ex: "Caractérisant le salut de la désacralisation qui parachève la prière" }),
      g("salam", "delloo sëlmël Imaam", "Notre salut en réponse à l'officiant (l'Imâm)", { tag: "s" }),
      g("salam", "delloo ko ki ci sa wet", "Ou celui rendu à un autre", { tag: "s" }),
      g("debout", "xerawlug maamoom bu imam dee birël", "Le mutisme du fidèle qui prie derrière l'officiant", { tag: "s", ex: "Quand celui-ci récite audiblement" }),
      g("debout", "am saatir", "L'objet symbolique (Sitr)", { tag: "s", ex: "Que l'on pose devant soi pour délimiter le sanctuaire. A l'usage de l'orant isolé et de l'officiant, mais le fidèle priant sous une direction, se suffit de l'Imâm (comme Sitr)." }),
      g("siggi", "Sami'a Llâhu liman hamidah", "Parmi les Actes Traditionnels de la prière", { tag: "s", n: "+", ar: "سمع الله لمن حمده", tr: "Sami'a Llâhu liman hamidah" }),
      g("debout", "Réciter la Fâtiha avant les autres sourates", "Parmi les Actes Traditionnels de la prière", { tag: "s", n: "+" }),
      g("sujood", "Poser au sol le nez, les paumes, les genoux et la pointe des pieds dans la prosternation", "Parmi les Actes Traditionnels de la prière", { tag: "s", n: "+" }),
    ],
    // Julli · leçon 7 : les Actes Méritoires (Jawharu Nafis ; wolof : Xam say farata, là où la liste le donne), puis ce qui est blâmable
    "priere-7": [
      g("kabbar", "Lever les mains jusqu'aux oreilles au Takbîr de sacralisation", "Le fait de lever les deux mains jusqu’à hauteur des oreilles (au moment de dire Allahou Akbar)", { tag: "m", ...AK }),
      g("siggi", "La formule de louange après le relèvement de la génuflexion", "Allahouma Rabana walakal hamdou", { tag: "m" }),
      g("debout", "Dire « Âmîn »", "Dire amine après avoir récité fatiha (s)", { tag: "m", ex: "L'imam seulement quand il récite à voix basse" }),
      g("rukoo", "La glorification (Tasbîh) dans la génuflexion", "Wormal soudiotes yi ak roukos yi", { tag: "m", ar: "سبحان ربي العظيم", tr: "Soubhana Rabiyal hazim" }),
      g("sujood", "L'invocation dans la prosternation", "Parmi les Actes Méritoires de la prière", { tag: "m" }),
      g("debout", "De longues sourates au Subh", "Tari saar bou goude boudé djouli souba", { tag: "m", de: "", ex: "Un peu plus courtes au Zhuhr, courtes à l'Asr et au Maghrib, moyennes à l'Ishâ" }),
      g("debout", "Une première sourate plus longue que la seconde", "1er saar bi na gueuneu goudou 2eme saar bi pour chaque wakhtou.", { tag: "m" }),
      g("debout", "Le qunût, à voix basse, dans la deuxième rak'a du Subh", "Khounod (pour djouli souba)", { tag: "m" }),
      g("taaya", "L'invocation qui termine le deuxième Tashahhud", "Le fait d’ajouter l’invocation qui termine le dernier taya", { tag: "m" }),
      g("salam", "Tourner la tête vers la droite au salut final", "Commencer par la droite pour le seulmeule", { tag: "m" }),
      g("taaya", "Remuer l'index pendant le Tashahhud", "Yeungueul nank sa baarame pour taya de la droite vers la gauche", { tag: "m" }),
      { liste: 1, wo: "Il est blâmable, en priant", fr: "Jawharu Nafis", n: "!", l: [["De se tenir sur un pied", "Sauf pour une longue station debout"], ["De joindre les pieds"], ["De mettre un objet dans la bouche"], ["De se retourner"], ["De fermer les yeux", "Sauf excuse valable"], ["De dire la hawqala, la basmala ou la hasbala dans la prière obligatoire"], ["D'avoir sur soi ou autour de soi ce qui distrait"], ["De penser aux choses de ce monde"]] },
    ],
    "priere-8": [
      g("debout", "Yeene gu leer", "L'intention, distinctement formulée"),
      g("kabbar", "Kàbbarub armal ba", "Le Takbîr de sacralisation", AK),
      g("debout", "Jàng faatiya", "La récitation de la Fâtiha"),
      g("debout", "Taxaw ngir ñaar yooyu", "La station debout pour ces deux obligations"),
      g("rukoo", "Rukoo", "La génuflexion (rukû')", { n: "5" }),
      g("siggi", "Siggi ca rukoo ba", "Le relèvement qui la suit", { n: "5" }),
      g("sujood", "Sujood ci jë bi", "La prosternation sur le front", { n: "6" }),
      g("assis", "Siggi ca sujood ba", "Le redressement qui la suit", { n: "6" }),
      g("siggi", "Yamoo gi", "L'équilibre du corps", { n: "7" }),
      g(["rukoo", "sujood"], "Dal gi", "Les pauses marquées", { n: "7" }),
      g(ORDRE, "Toftale gi", "Le respect de l'ordre des Obligations", { n: "8" }),
      g("salam", "Sëlmël bi", "Le salut final", { n: "9" }),
      g("taaya", "Jataayub sëlmël bi", "La position assise pour prononcer le salut", { n: "10" }),
    ],
  };
  window.MARA_LECONS = MARA_LECONS;

  // ---------- rendu ----------
  const css = `.mf{max-width:560px;margin:0 auto;padding:6px 14px 4px;display:flex;flex-direction:column;gap:18px}
.mf-c{border:1px solid rgba(199,172,115,.35);border-radius:18px;overflow:hidden;background:#0a2521}
.mf-sc{position:relative;height:330px;background:radial-gradient(120% 90% at 50% 40%,#14402f 0%,#0a2521 55%,#05120e 100%)}
.mf-sc svg.mf-tp{position:absolute;left:7%;right:7%;bottom:14px;width:86%;height:56px}
.mf-sc img{position:absolute;bottom:34px;opacity:0;transform:translateY(10px);transition:opacity .9s ease,transform .9s ease;filter:drop-shadow(0 10px 12px rgba(0,0,0,.35))}
.mf-c.vu .mf-sc img{opacity:1;transform:none}
.mf-lg .mf-sc{height:368px}.mf-lg2 .mf-sc{height:400px}.mf-lg3 .mf-sc{height:436px}.mf-strip{position:absolute;left:8px;right:8px;bottom:34px;top:62px;display:flex;align-items:flex-end;justify-content:space-around}
.mf-strip img{position:static}
.mf-hd2{position:static;padding:14px 14px 4px}.mf-li ol{margin:0;padding:4px 16px 14px 40px;color:#c7ac73}.mf-li li{padding:7px 0;border-top:1px solid rgba(199,172,115,.15)}.mf-li li b{display:block;font:500 14px/1.4 Poppins,system-ui,sans-serif;color:#f1ead9}.mf-li li small{display:block;font-size:12px;color:#a9b8b1;margin-top:2px}
.mf-c.vu .mf-a{animation:mfA 6.5s ease-in-out infinite}.mf-c.vu .mf-b{animation:mfB 6.5s ease-in-out infinite;transform-origin:50% 100%}
@keyframes mfA{0%,14%{opacity:1}24%,92%{opacity:0}100%{opacity:1}}
@keyframes mfB{0%,14%{opacity:0;transform:translateY(2px)}24%{opacity:1;transform:none}60%{opacity:1;transform:scale(1.008)}92%{opacity:1;transform:none}100%{opacity:0}}
.mf-c.vu .mf-r{animation:mfR 4.5s ease-in-out infinite;transform-origin:50% 100%}@keyframes mfR{0%,100%{transform:none}50%{transform:scale(1.01)}}
.mf-c.vu .mf-strip img{animation:mfS calc(var(--n) * 1.6s) ease-in-out infinite;animation-delay:calc(var(--j) * 1.6s);opacity:.35}
@keyframes mfS{0%{opacity:.35;transform:none}10%,30%{opacity:1;transform:translateY(-4px)}45%,100%{opacity:.35;transform:none}}
@media (prefers-reduced-motion:reduce){.mf-c.vu .mf-a{animation:none;opacity:0}.mf-c.vu .mf-b{animation:none;opacity:1}.mf-c.vu .mf-r,.mf-c.vu .mf-strip img{animation:none;opacity:1}}
.mf-hd{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:10px;align-items:flex-start}
.mf-n{flex:none;display:grid;place-items:center;min-width:28px;height:28px;padding:0 7px;border-radius:14px;border:1px solid #c7ac73;color:#c7ac73;font:700 12.5px Poppins,system-ui,sans-serif;background:rgba(5,18,14,.4)}
.mf-hd b{display:block;font:700 20px/1.15 Poppins,system-ui,sans-serif;color:#f5efe2}.mf-hd b::first-letter{text-transform:uppercase}.mf-hd small{display:block;font-size:12px;color:#a9b8b1;margin-top:3px;line-height:1.3}
.mf-tx{padding:12px 16px 14px;border-top:1px solid rgba(199,172,115,.2)}
.mf-tag{display:inline-block;font:600 10px Poppins,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c7ac73;border:1px solid rgba(199,172,115,.5);border-radius:10px;padding:2px 8px}
.mf-ex{font-size:13px;color:#cfd8d3;margin-top:7px;line-height:1.45}
.mf-ar{font-family:var(--f-ar,serif);font-size:32px;color:#d9c08a;text-align:center;direction:rtl;line-height:1.6;margin-top:6px}
.mf-tr{font-size:12.5px;color:#c7ac73;text-align:center;font-style:italic}
.mf-src{font-size:10px;color:#6f8a82;text-align:center;margin:2px 0 6px}
.mf-lien{display:block;text-align:center;font-size:13px;color:#c7ac73;margin:4px 0 10px}
.mj-plus{max-width:560px;margin:4px auto 0;padding:0 14px}.mj-plus>summary{cursor:pointer;color:#c7ac73;font:600 14px Poppins,system-ui,sans-serif;padding:12px 0;list-style:none;text-align:center;border-top:1px solid rgba(199,172,115,.25)}.mj-plus>summary::-webkit-details-marker{display:none}`;
  const H = 330, ECH = (H * 0.74) / 560;
  const TAPIS = `<svg class="mf-tp" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mfT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#174d3e"/><stop offset="1" stop-color="#1e5c4a"/></linearGradient></defs><path d="M38 2H262L298 54H2Z" fill="url(#mfT)" stroke="rgba(199,172,115,.8)" stroke-width="1.2"/><path d="M46 7H254L286 49H14Z" fill="none" stroke="rgba(199,172,115,.4)" stroke-width=".8"/></svg>`;
  const img = (n, ech = ECH, centre = true) => { const p = P[n], s = ech * p.k, w = Math.round(p.w * s), h = Math.round(p.h * s);
    return `<img src="${D}${p.f}.webp?v=${V}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"${centre ? ` style="left:calc(50% - ${Math.round(p.px * s)}px)"` : ""}>`; };
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Le geste s'anime dans sa carte (demande d'Ousmane, 28/12) : Mara part de la position d'avant, fait le geste, le tient, puis recommence.
  const DE = { kabbar: "debout", rukoo: "debout", siggi: "rukoo", sujood: "siggi", assis: "sujood", taaya: "assis", salam: "taaya" };
  const ani = (de, n) => img(de).replace("<img ", '<img class="mf-a" ') + img(n).replace("<img ", '<img class="mf-b" ');
  function carte(x, i, tag) {
    if (x.liste) return `<article class="mf-c mf-li vu"><div class="mf-hd mf-hd2"><span class="mf-n">${esc(x.n || i + 1)}</span><div><b>${esc(x.wo)}</b><small>${esc(x.fr)}</small></div></div><ol>${x.l.map(([a, b]) => `<li><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ""}</li>`).join("")}</ol></article>`;
    const de = x.de !== undefined ? x.de : DE[x.p];
    const sc = Array.isArray(x.p) ? `<div class="mf-strip" style="--n:${x.p.length}">${x.p.map((n, j) => img(n, ECH * 0.42, false).replace("<img ", `<img style="--j:${j}" `)).join("")}</div>` : de ? ani(de, x.p) : img(x.p).replace("<img ", '<img class="mf-r" ');
    const ln = (x.wo + " " + x.fr).length, lg = ln > 150 ? " mf-lg3" : ln > 100 ? " mf-lg2" : ln > 64 ? " mf-lg" : "";
    return `<article class="mf-c${lg}"><div class="mf-sc">${TAPIS}${sc}<div class="mf-hd"><span class="mf-n">${esc(x.n || i + 1)}</span><div><b>${esc(x.wo)}</b><small>${esc(x.fr)}</small></div></div></div>
    ${(x.tag || tag) || x.ex || x.ar ? `<div class="mf-tx">${(x.tag || tag) ? `<span class="mf-tag">${TAGS[x.tag || tag]}</span>` : ""}${x.ex ? `<p class="mf-ex">${esc(x.ex)}</p>` : ""}${x.ar ? `<div class="mf-ar">${esc(x.ar)}</div><div class="mf-tr">${esc(x.tr)}</div>` : ""}</div>` : ""}</article>`;
  }
  function fil(L, tag) { setTimeout(observe, 0); return `<style>${css}</style><div class="mf">${L.map((x, i) => carte(x, i, tag)).join("")}<p class="mf-src">${SRC}</p></div>`; }
  function observe() {
    const cs = document.querySelectorAll(".mf-c:not(.vu)"); if (!cs.length) return;
    if (!("IntersectionObserver" in window)) { cs.forEach(c => c.classList.add("vu")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } }), { threshold: 0.35 });
    cs.forEach(c => io.observe(c));
  }
  // Pages de leçon : les gestes de Mara, puis le texte sous « Voir plus »
  window.maraBloc = (cle, texte) => { const L = MARA_LECONS[cle]; if (!L) return ""; return fil(L, "o") + `<details class="mj-plus"><summary>Voir plus · lire la leçon</summary>${texte || ""}</details>`; };
  PAGES["mara-julli"] = () => `<div class="mf" style="padding-bottom:0"><a href="#lecons-priere" class="lien-or">← La prière</a></div>` +
    `<div class="mf" style="padding-bottom:0"><b style="font:700 22px Poppins,system-ui,sans-serif;color:#f5efe2">Faratay julli</b><small style="color:#a9b8b1;margin-top:-12px">Les 15 Actes Obligatoires de la prière, un par un</small></div>` + fil(MARA_LECONS["priere-5"], "o") + `<a class="mf-lien" href="#lecons-priere-5">Lire la leçon des farata →</a>` + (typeof pied === "function" ? pied() : "");
  // Ouverture directe d'une page servie avant ce fichier : on la redessine
  const h = location.hash.slice(1), m = h.match(/^(?:lecons|farata)-([a-z]+-\d+)$/);
  if ((h === "mara-julli" || (m && MARA_LECONS[m[1]])) && typeof route === "function") route();
})();
