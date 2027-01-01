/* Xarnu bi · Parcours 3D de la vie de Serigne Touba (aperçu caché, chargé à la demande par xarnu.js).
   On pousse du doigt (défilement vertical, une étape à la fois) et on avance dans le temps, en profondeur.
   Sources des faits : Le Soleil, SenePlus, Dakaractu (Dr Moustapha Diop), Parallèle Sud, ANSD, comité du Magal,
   textes MOURID de l'appli. Ce qui vient de la tradition orale est marqué comme tel. */
(function () {
  "use strict";
  if (window.xnParcoursPret) return;
  const P = "assets/xarnu/photos/", H = "assets/histoire/";
  const ERAS = ["Les racines", "L'appel", "Les épreuves", "Le serviteur", "Ce qu'il a laissé"];
  const S = [
    { e: -1, y: "1853 · 2027", k: "Xarnu bi", t: "Dundinu Serigne Touba", p: "Sa vie, de Mbacké à Touba. Pousse vers le haut et remonte le temps, date après date.", i: P + "st-4.webp", o: "50% 38%", intro: 1 },
    { e: 0, y: "1853", k: "Mbacké · Baol", t: "Sa naissance", p: "Il naît à Mbacké, dans le Baol. Son père, Momar Anta Sali, est un érudit, enseignant et conseiller du Damel Lat Dior. Sa mère, Mame Diarra Bousso, est un modèle de piété.", i: P + "st-3.webp", o: "50% 20%", s: "SenePlus" },
    { e: 0, y: "1866", k: "Porokhane", t: "Sa mère rappelée à Dieu", p: "Il n'a que treize ans quand Mame Diarra Bousso est rappelée à Dieu. Elle repose à Porokhane, où l'on vient toujours se recueillir.", s: "Le Soleil" },
    { e: 0, y: "Jàng", k: "Le savoir", t: "Ses maîtres", p: "Il apprend le Coran auprès de son oncle Muhammad Bousso, puis de Tafsir Mbacké Ndoumbé. Très tôt, son père lui confie l'enseignement.", i: "assets/kaggu/bibliotheque.jpg", o: "50% 50%", s: "SenePlus" },
    { e: 1, y: "1883", k: "Mbacké Cayor", t: "Le pacte", p: "Il fait le pacte de servir le Prophète ﷺ et lance son premier appel : c'est la naissance du mouridisme.", i: P + "st-1.webp", o: "50% 18%", s: "Le Soleil" },
    { e: 1, y: "1884", k: "Mame Cheikh Ibrahima Fall", t: "Le premier à tout donner", p: "Par sa soumission totale, Mame Cheikh Ibrahima Fall a montré aux gens qui était Serigne Touba.", i: P + "cif.webp", o: "50% 25%" },
    { e: 1, y: "1888", k: "Une forêt du Baol", t: "Touba", p: "Il fonde Touba dans une forêt du Baol. « Touba » signifie la félicité.", i: H + "touba_mosquee.webp", o: "50% 50%" },
    { e: 2, y: "10 août 1895", k: "Djéwol · 18 Safar 1313", t: "L'arrestation", p: "L'administration coloniale envoie 120 soldats pour l'arrêter. Il ne fuit pas : il se laisse conduire à Saint-Louis. Ce jour, le 18 Safar, deviendra le Grand Magal.", s: "Moustapha Samb, Éditions UCAD · SenePlus", nuit: 1 },
    { e: 2, y: "5 sept. 1895", k: "Saint-Louis", t: "Le jugement", p: "Devant le Conseil privé, on l'accuse de préparer la guerre sainte, sur des rumeurs et une lettre sans preuve. Il n'a presque pas la parole. La sentence tombe : l'exil. Il signe le document par la sourate al-Ikhlas.", q: "Chaque année, à Saint-Louis, des milliers de fidèles commémorent ce jour par la prière des deux rakkas.", s: "Moustapha Samb, Éditions UCAD · Dakaractu · Parallèle Sud", nuit: 1, verdict: 1 },
    { e: 2, y: "21 sept. 1895", k: "Gabon", t: "L'exil", p: "Il embarque sur le Pernambuc pour le Gabon : plus de sept ans d'exil, à Mayumba puis à Lambaréné, loin des siens.", i: "assets/histoire/st_portrait.webp", o: "50% 42%", s: "Le Soleil · Moustapha Samb" },
    { e: 2, y: "11 nov. 1902", k: "Dakar", t: "Le retour", p: "Il revient au Sénégal. L'exil devait l'effacer : il en revient plus grand.", s: "Le Soleil", nuit: 1 },
    { e: 2, y: "1903", k: "Saint-Louis · Mauritanie", t: "« Je suis le captif d'Allah »", p: "Convoqué de nouveau, il refuse de se présenter : « Je suis le captif d'Allah. » 150 soldats viennent à Mbacké. Le 20 juin, second exil : quatre ans en Mauritanie, auprès de Cheikh Sidiya, à Sarsara.", i: P + "st-2.webp", o: "50% 10%", s: "Moustapha Samb · Le Soleil" },
    { e: 2, y: "1907", k: "Thiéyène · Djolof", t: "Sous surveillance", p: "De retour au Sénégal, il est placé en résidence surveillée à Thiéyène, dans le Djolof, sur un terrain de 4 km², pendant quatre ans et demi.", s: "Moustapha Samb, Éditions UCAD", nuit: 1 },
    { e: 2, y: "1912", k: "Diourbel · résidence surveillée", t: "Jamais libéré", p: "On ne le libère pas : l'administration coloniale le place en résidence surveillée à Diourbel, jusqu'à son rappel à Dieu. À Keur Gou Mak, sous surveillance, il passe quinze ans à prier, méditer et écrire. Même pour bâtir la mosquée de Touba, il doit demander la permission : elle n'est accordée que le 30 avril 1926.", q: "En tout, trente-deux ans d'exils et de surveillance.", i: H + "st_disciples.webp", o: "50% 20%", s: "Moustapha Samb, Éditions UCAD · Le Soleil" },
    { e: 3, y: "Khadim", k: "Khadimou Rassoul", t: "Le serviteur", ar: 1, p: "C'est ainsi qu'il se présente lui-même, au premier vers de Jalibatul Maraghibi. Il ne cherche ni richesse ni honneur, sinon auprès de Dieu.", nuit: 1 },
    { e: 3, y: "7 tonnes", k: "Son œuvre · 1868 – 1927", t: "Les xassidas", p: "Du premier poème, Sindid, en 1868, au dernier, en 1927, il n'a jamais cessé d'écrire, même en exil. Personne n'a jamais pesé son œuvre : la tradition parle de sept tonnes et demie.", q: "Serigne Fallou disait que sept dromadaires auraient peine à porter ses écrits.", i: P + "st-6.webp", o: "50% 35%", s: "« Les écrits du Cheikh et la littérature mouride d'expression arabe », chap. 20", trad: 1 },
    { e: 3, y: "19 juillet 1927", k: "Diourbel", t: "Son rappel à Dieu", p: "Il est rappelé à Dieu à Diourbel, toujours en résidence surveillée. Il repose à Touba, la ville qu'il a fondée, à côté de l'emplacement de la grande mosquée.", i: "assets/histoire/st_portrait.webp", o: "50% 18%", s: "Le Soleil" },
    { e: 4, y: "Sans armes", k: "La résistance", t: "La foi face à la force", p: "Il n'a jamais appelé à la révolte armée. Son combat, c'est le grand jihad : celui de l'âme. Il a résisté par la foi, le savoir, le travail et la patience.", q: "« Mes armes, ce sont le Coran et les hadiths du Prophète. »", s: "Moustapha Samb, Éditions UCAD", nuit: 1 },
    { e: 4, y: "Jàmm", k: "Une identité", t: "Musulman, lettré, libre", p: "Pour beaucoup, il a donné au Sénégal un islam enraciné, un savoir qui n'imite ni l'Orient ni le colon, et une dignité qui se porte jusque dans l'habit. Avec Mame Cheikh Ibrahima Fall, le travail devient une part de la religion.", q: "« La couleur de la peau n'est pas un signe d'ignorance. »", i: H + "cif_debout.webp", o: "50% 20%", s: "Moustapha Samb, Éditions UCAD" },
    { e: 4, y: "Touba", k: "Sa ville", t: "Une ville libre", p: "Touba est un titre foncier au nom de Serigne Touba, obtenu par Serigne Mouhamadou Moustapha en 1930. Ni tabac ni alcool. Écoles, hôpitaux, routes : les fidèles financent, sans dépendre de l'État.", i: H + "touba_mosquee2.webp", o: "50% 50%", s: "SenePlus · Parallèle Sud" },
    { e: 4, y: "18 Safar", k: "Le Grand Magal", t: "L'exil devenu fête", p: "6 583 278 personnes au Grand Magal de 2025. Le jour de son départ en exil rassemble aujourd'hui des millions de fidèles.", s: "Comité d'organisation du Grand Magal", nuit: 1, grand: "6 583 278" },
    { e: 4, y: "2027", k: "Cent ans après", t: "Sa voie continue", p: "Huit khalifes ont poursuivi sa voie ; aujourd'hui, Serigne Mountakha Mbacké. Son centenaire est célébré dans plus de 28 pays.", i: H + "lamp_fall.webp", o: "50% 30%", s: "Le Soleil", fin: 1 },
  ];
  const N = S.length, D = 1100;
  const e_ = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let BAYT = null;

  const css = `
#xp{position:fixed;inset:0;z-index:9999;background:#060F0D;color:#F6F1E4;overflow:hidden;font-family:Poppins,system-ui,sans-serif;opacity:0;transition:opacity .6s ease}
#xp.on{opacity:1}
#xp canvas{position:absolute;inset:0;width:100%;height:100%}
#xp .xp-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 80% at 50% 45%,rgba(6,15,13,0) 40%,rgba(6,15,13,.85) 100%)}
#xp .xp-stage{position:absolute;inset:0;perspective:900px;perspective-origin:50% 42%;overflow:hidden}
#xp .xp-s{position:absolute;left:50%;top:50%;width:min(84vw,400px);margin-left:calc(min(84vw,400px) / -2);transform-style:preserve-3d;will-change:transform,opacity;display:none}
#xp .xp-ph{position:relative;width:100%;aspect-ratio:4/5;border-radius:22px;overflow:hidden;transform:translateZ(-60px);box-shadow:0 40px 90px rgba(0,0,0,.55);border:1px solid rgba(199,172,115,.28)}
#xp .xp-ph img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.08) brightness(.78)}
#xp .xp-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,15,13,.12) 0%,rgba(6,15,13,.18) 28%,rgba(6,15,13,.86) 52%,rgba(6,15,13,.98) 70%)}
#xp .xp-tx{position:absolute;left:22px;right:22px;bottom:22px;transform:translateZ(70px)}
#xp .xp-s.nuit{padding:30px 24px 26px;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,rgba(199,172,115,.10),rgba(199,172,115,0) 60%),linear-gradient(180deg,#10231F,#07120F);border:1px solid rgba(199,172,115,.3);box-shadow:0 40px 90px rgba(0,0,0,.6)}#xp .xp-s.nuit .xp-tx{position:relative;left:0;right:0;bottom:0;padding:0}
#xp .xp-k{display:block;font-size:.68rem;letter-spacing:.26em;text-transform:uppercase;color:#C7AC73;margin-bottom:10px}
#xp .xp-y{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;line-height:.9;font-size:clamp(3.2rem,15vw,4.6rem);background:linear-gradient(180deg,#F3E8C8,#A48646);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-.01em}
#xp .xp-y.mi{font-size:clamp(2.6rem,11.5vw,3.5rem)}
#xp .xp-s.nuit .xp-y{font-size:clamp(4rem,19vw,6rem)}
#xp .xp-s.nuit .xp-y.mi{font-size:clamp(3rem,13.5vw,4.3rem)}
#xp .xp-t{margin:12px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:1.75rem;line-height:1.08;color:#F6F1E4}
#xp .xp-r{width:46px;height:1px;background:#C7AC73;margin:16px 0 14px;border:0}
#xp .xp-p{margin:0;font-size:.95rem;font-weight:300;line-height:1.65;color:#D6E0DD}
#xp .xp-q{margin:16px 0 0;padding-left:14px;border-left:1px solid rgba(199,172,115,.6);font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.2rem;line-height:1.35;color:#E3D3AA}
#xp .xp-src{display:block;margin-top:14px;font-size:.66rem;letter-spacing:.04em;color:#7f9993}
#xp .xp-src b{color:#C7AC73;font-weight:600}
#xp .xp-ar{direction:rtl;text-align:center;font-family:"AAL Maghribi","Amiri",serif;font-size:1.9rem;line-height:1.9;color:#E3D3AA;margin:6px 0 4px}
#xp .xp-ar-fr{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.25rem;line-height:1.35;color:#F6F1E4;text-align:center;margin:0 0 16px}
#xp .xp-verdict{display:inline-block;margin-top:14px;padding:6px 12px;border:1px solid rgba(199,172,115,.55);border-radius:999px;font-size:.7rem;letter-spacing:.22em;text-transform:uppercase;color:#E3D3AA}
#xp .xp-grand{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:clamp(2.8rem,13vw,3.8rem);line-height:1;color:#F6F1E4;margin-top:6px}
#xp .xp-fin{margin-top:18px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:600;font-size:1.45rem;color:#E3D3AA}
#xp .xp-hint{display:flex;align-items:center;gap:10px;margin-top:18px;font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:#C7AC73}
#xp .xp-hint i{display:block;width:1px;height:34px;background:linear-gradient(180deg,rgba(199,172,115,0),#C7AC73);animation:xpPouce 1.8s ease-in-out infinite}
@keyframes xpPouce{0%{transform:translateY(8px);opacity:0}40%{opacity:1}100%{transform:translateY(-10px);opacity:0}}
#xp .xp-sc{position:absolute;inset:0;overflow-y:scroll;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior:contain}
#xp .xp-sc::-webkit-scrollbar{display:none}
#xp .xp-sc>div{height:100%;scroll-snap-align:start;scroll-snap-stop:always}
#xp .xp-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top)) 18px 0;pointer-events:none;z-index:3}
#xp .xp-era{font-size:.66rem;letter-spacing:.28em;text-transform:uppercase;color:#C7AC73;transition:opacity .5s ease}
#xp .xp-x{pointer-events:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(246,241,228,.22);background:rgba(6,15,13,.5);color:#F6F1E4;display:grid;place-items:center;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#xp .xp-bas{position:absolute;left:18px;right:18px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:3;pointer-events:none}
#xp .xp-rule{position:relative;height:16px}
#xp .xp-rule::before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(246,241,228,.16)}
#xp .xp-rule b{position:absolute;top:50%;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:rgba(246,241,228,.35)}
#xp .xp-rule b.on{background:#C7AC73}
#xp .xp-rule u{position:absolute;top:50%;left:0;height:1px;background:linear-gradient(90deg,rgba(199,172,115,.2),#C7AC73);text-decoration:none}
#xp .xp-rule em{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;border:1px solid #C7AC73;box-shadow:0 0 14px rgba(199,172,115,.6)}
#xp .xp-lg{display:flex;justify-content:space-between;margin-top:8px;font-size:.62rem;letter-spacing:.14em;color:#7f9993;font-variant-numeric:lining-nums tabular-nums}
#xp .xp-lg span:nth-child(2){color:#E3D3AA}
@media (prefers-reduced-motion:reduce){#xp .xp-hint i{animation:none}}
`;

  function gabarit(s, k) {
    const mi = s.y.length > 6 ? " mi" : "";
    const tx = `<div class="xp-tx">
      <span class="xp-k">${e_(s.k)}</span>
      ${s.ar ? `<div class="xp-ar" data-ar></div><p class="xp-ar-fr" data-fr></p>` : ""}
      <span class="xp-y${mi}">${e_(s.y)}</span>
      <h2 class="xp-t">${e_(s.t)}</h2>
      ${s.grand ? "" : ""}
      <hr class="xp-r">
      <p class="xp-p">${e_(s.p)}</p>
      ${s.q ? `<p class="xp-q">${e_(s.q)}</p>` : ""}
      ${s.verdict ? `<span class="xp-verdict">Sans preuve · Sans défense</span>` : ""}
      ${s.s ? `<small class="xp-src">${s.trad ? "<b>Tradition orale</b> · " : ""}${e_(s.s)}</small>` : ""}
      ${s.fin ? `<p class="xp-fin">Qu'Allah agrée Cheikhul Khadim</p>` : ""}
      ${s.intro ? `<div class="xp-hint"><i></i>Pousse pour avancer</div>` : ""}
    </div>`;
    if (s.i && !s.nuit) return `<div class="xp-s" data-k="${k}"><div class="xp-ph"><img data-src="${s.i}" alt="" style="object-position:${s.o || "50% 30%"}"></div>${tx}</div>`;
    return `<div class="xp-s nuit" data-k="${k}">${tx}</div>`;
  }

  function poussiere(cv) {
    const c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    let W, Hh; const pts = [];
    function taille() { W = cv.clientWidth; Hh = cv.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
    taille(); window.addEventListener("resize", taille);
    for (let i = 0; i < 90; i++) pts.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 6, r: Math.random() * 1.3 + .3 });
    return function (cam, t) {
      c.clearRect(0, 0, W, Hh);
      for (const p of pts) {
        let z = (p.z - cam * 1.6) % 6; if (z < 0) z += 6; z += .25;
        const sx = W / 2 + (p.x * W * .9) / z + Math.sin(t / 3000 + p.y * 9) * 4, sy = Hh * .42 + (p.y * Hh * .9) / z;
        const a = Math.min(1, (6 - z) / 3) * .55;
        c.beginPath(); c.arc(sx, sy, p.r * (1.6 / z + .4), 0, 6.283); c.fillStyle = `rgba(215,190,130,${a})`; c.fill();
      }
    };
  }

  window.xnParcours = function (depart) {
    if (document.getElementById("xp")) return;
    if (!document.getElementById("xp-css")) { const st = document.createElement("style"); st.id = "xp-css"; st.textContent = css; document.head.appendChild(st); }
    const el = document.createElement("div"); el.id = "xp"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Parcours de la vie de Serigne Touba");
    const ticks = S.map((s, k) => `<b style="left:${(k / (N - 1)) * 100}%"></b>`).join("");
    el.innerHTML = `<canvas></canvas><div class="xp-stage">${S.map(gabarit).join("")}</div><div class="xp-vig"></div>
      <div class="xp-sc" tabindex="0">${S.map(() => "<div></div>").join("")}</div>
      <div class="xp-top"><span class="xp-era">Xarnu bi · 1927 – 2027</span><button class="xp-x" type="button" aria-label="Fermer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="xp-bas"><div class="xp-rule"><u></u>${ticks}<em></em></div><div class="xp-lg"><span>1853</span><span class="xp-cur">1853 · 2027</span><span>2027</span></div></div>`;
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => el.classList.add("on"));

    const sc = el.querySelector(".xp-sc"), st = [...el.querySelectorAll(".xp-s")], era = el.querySelector(".xp-era"), cur = el.querySelector(".xp-cur");
    const bar = el.querySelector(".xp-rule u"), dot = el.querySelector(".xp-rule em"), tk = [...el.querySelectorAll(".xp-rule b")];
    const dust = poussiere(el.querySelector("canvas"));

    // premier vers de Jalibatul Maraghibi, lu tel quel
    const rempliAr = () => { if (!BAYT) return; el.querySelectorAll("[data-ar]").forEach(n => { n.innerHTML = BAYT.a.map(e_).join("<br>"); }); el.querySelectorAll("[data-fr]").forEach(n => { n.textContent = "« " + BAYT.fr.replace(/\s*:\s*$/, "") + ". »"; }); };
    if (BAYT) rempliAr(); else fetch("assets/xassidas/52.json").then(r => r.json()).then(j => { BAYT = j.b[0]; rempliAr(); }).catch(() => {});

    let cam = 0, cible = 0, dern = -1, vivant = true;
    const reduit = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    sc.addEventListener("scroll", () => { cible = sc.scrollTop / Math.max(1, sc.clientHeight); }, { passive: true });

    function image(n) { const im = st[n] && st[n].querySelector("img[data-src]"); if (im) { im.src = im.dataset.src; im.removeAttribute("data-src"); } }
    function cadre(t) {
      if (!vivant) return;
      cam += (cible - cam) * (reduit ? 1 : .085);
      if (Math.abs(cible - cam) < .0005) cam = cible;
      for (let k = 0; k < N; k++) {
        const d = k - cam, s = st[k];
        if (d < -1.1 || d > 2.4) { if (s.style.display !== "none") s.style.display = "none"; continue; }
        if (d < 5) image(k);
        s.style.display = "block";
        const side = k % 2 ? 1 : -1, z = -d * D, x = side * Math.min(1, Math.abs(d)) * 70 * Math.sign(d || 1) + side * d * 38;
        const ry = side * d * -7, y = d * -26;
        const op = d >= 0 ? Math.max(0, 1 - d * .52) : Math.max(0, 1 + d * 1.9);
        s.style.transform = `translate3d(${x}px,calc(-50% + ${y}px),${z}px) rotateY(${ry}deg)`;
        s.style.opacity = op.toFixed(3);
        s.style.zIndex = String(100 - Math.round(d * 10));
        s.style.pointerEvents = Math.abs(d) < .3 ? "auto" : "none";
      }
      dust(cam, t);
      const r = cam / (N - 1);
      bar.style.width = (r * 100) + "%"; dot.style.left = (r * 100) + "%";
      const n = Math.round(cam);
      if (n !== dern) {
        dern = n; const s = S[n];
        era.style.opacity = 0; setTimeout(() => { era.textContent = s.e < 0 ? "Xarnu bi · 1927 – 2027" : ERAS[s.e]; era.style.opacity = 1; }, 220);
        cur.textContent = s.intro ? "1853 · 2027" : s.y;
        tk.forEach((b, i) => b.classList.toggle("on", i <= n));
        if (n > 0 && navigator.vibrate) try { navigator.vibrate(6); } catch (e) {}
        image(n + 1); image(n + 2);
      }
      requestAnimationFrame(cadre);
    }
    requestAnimationFrame(cadre);

    if (depart) requestAnimationFrame(() => { sc.scrollTop = depart * sc.clientHeight; });
    sc.focus({ preventScroll: true });
    const clav = ev => { if (ev.key === "ArrowDown" || ev.key === "ArrowRight" || ev.key === " ") { ev.preventDefault(); sc.scrollBy({ top: sc.clientHeight, behavior: "smooth" }); } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") { ev.preventDefault(); sc.scrollBy({ top: -sc.clientHeight, behavior: "smooth" }); } else if (ev.key === "Escape") ferme(); };
    document.addEventListener("keydown", clav);

    let hist = false;
    try { history.pushState({ xp: 1 }, ""); hist = true; } catch (e) {}
    const pop = () => { hist = false; ferme(); };
    window.addEventListener("popstate", pop);
    function ferme() {
      if (!vivant) return; vivant = false;
      window.removeEventListener("popstate", pop); document.removeEventListener("keydown", clav);
      if (hist) { hist = false; try { history.back(); } catch (e) {} }
      el.classList.remove("on"); document.documentElement.style.overflow = "";
      setTimeout(() => el.remove(), 600);
    }
    el.querySelector(".xp-x").onclick = ferme;
  };
  window.xnParcoursPret = true;
})();
