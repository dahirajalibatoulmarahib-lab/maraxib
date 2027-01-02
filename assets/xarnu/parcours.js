/* Centenaire de Serigne Touba · « Le fil du temps » : parcours 3D de la vie de Serigne Touba (aperçu caché, chargé à la demande).
   On pousse du doigt : la caméra avance sur une route dorée, année après année, en cinq actes.
   Faits : textes de l'appli (grandes dates, khalifes, lexique), Moustapha Samb (Éditions UCAD), Le Soleil, SenePlus,
   Dakaractu, Parallèle Sud, ANSD, comité du Grand Magal, « Les écrits du Cheikh et la littérature mouride
   d'expression arabe », chap. 20. La tradition orale est marquée comme telle. */
(function () {
  "use strict";
  if (window.xnParcoursPret) return;
  const P = "assets/xarnu/photos/", H = "assets/histoire/";
  const APP = "Textes de l'appli MaraXib";
  const ACTES = [
    { n: "I", t: "Les racines", s: "De Mbacké au savoir", d: "1853 – 1882", ciel: "rgba(120,86,40,.30)" },
    { n: "II", t: "L'appel", s: "La naissance d'une voie", d: "1883 – 1894", ciel: "rgba(60,110,90,.28)" },
    { n: "III", t: "Les épreuves", s: "Trente-deux ans d'exils et de surveillance", d: "1895 – 1927", ciel: "rgba(40,60,90,.34)" },
    { n: "IV", t: "Le serviteur", s: "Khadimou Rassoul", d: "Son œuvre", ciel: "rgba(199,172,115,.26)" },
    { n: "V", t: "Ce qu'il a laissé", s: "Cent ans après", d: "1927 – 2027", ciel: "rgba(214,180,110,.34)" },
  ];
  const S = [
    { intro: 1, a: 0, yr: 1853, y: "1853 · 2027", k: "Centenaire de Serigne Touba", t: "Dundinu Serigne Touba", p: "Sa vie, de Mbacké à Touba. Pousse vers le haut : le temps avance sous tes doigts, date après date.", i: P + "st-4.webp", o: "50% 50%", ist: "height:135%;margin-top:-44%" },
    { acte: 0, a: 0, yr: 1853 },
    { a: 0, yr: 1853, y: "1853", k: "Mbacké · Baol", t: "Sa naissance", p: "Il naît à Mbacké Baol, village fondé par son arrière-grand-père Maharame. Son père, Mame Mor Anta Saly, est un érudit, conseiller du Damel Lat Dior. Sa mère, Mame Diarra Bousso, est surnommée Diaratoullah, « la proche d'Allah ».", i: P + "st-3.webp", o: "50% 20%", s: APP + " · SenePlus" },
    { a: 0, yr: 1866, y: "1866", k: "Porokhane", t: "Sa mère rappelée à Dieu", p: "Il n'a que treize ans quand Mame Diarra Bousso est rappelée à Dieu. Elle repose à Porokhane, où un magal lui est consacré chaque année.", s: "Le Soleil · " + APP, nuit: 1 },
    { a: 0, yr: 1868, y: "Jàng", k: "Le savoir", t: "Le Coran, puis la plume", p: "Il apprend le Coran auprès de son père, aidé de Serigne Mbacké Ndoumbé et de Serigne Mouhamadou Bousso. Vers 1868, il écrit son premier poème, Sindid. Il n'arrêtera plus jamais d'écrire.", i: "assets/kaggu/bibliotheque.jpg", o: "50% 50%", s: APP + " · « Les écrits du Cheikh », chap. 20" },
    { acte: 1, a: 1, yr: 1883 },
    { a: 1, yr: 1883, y: "1883", k: "Mbacké Cayor", t: "Le pacte", p: "Après la disparition de son père, il fait le pacte de servir le Prophète ﷺ. C'est la naissance du mouridisme. Il ne cherche plus seulement à transmettre le savoir des livres : il veut éduquer les âmes.", i: P + "st-1.webp", o: "50% 18%", s: APP },
    { a: 1, yr: 1884, y: "1884", k: "Le premier à tout donner", t: "Mame Cheikh Ibrahima Fall", p: "Il lui fait allégeance pour la seule satisfaction d'Allah, sans rien attendre en retour. Par sa soumission totale, il a montré aux gens qui était Serigne Touba.", i: P + "cif.webp", o: "50% 25%", s: APP },
    { a: 1, yr: 1888, y: "1888", k: "Une forêt du Baol", t: "Touba", p: "Il fonde Touba dans une forêt où ne venaient boire que les bêtes sauvages. Il y veut une cité et une mosquée pour l'adoration de Dieu. Mame Cheikh Ibrahima Fall y plante les piquets de la future mosquée.", q: "Touba : ce nom signifie la félicité.", i: H + "touba_mosquee.webp", o: "50% 45%", s: APP },
    { acte: 2, a: 2, yr: 1895 },
    { a: 2, yr: 1895.6, y: "10 août 1895", k: "Djéwol · 18 Safar 1313", t: "L'arrestation", p: "L'administration coloniale envoie 120 soldats pour l'arrêter. Il ne fuit pas : il se laisse conduire à Saint-Louis. Ce 18 Safar deviendra le Grand Magal.", s: "Moustapha Samb, Éditions UCAD · SenePlus", nuit: 1 },
    { a: 2, yr: 1895.68, y: "5 sept. 1895", k: "Saint-Louis", t: "Le jugement", p: "Devant le Conseil privé, on l'accuse de préparer la guerre sainte, sur des rumeurs et une lettre sans preuve. Il n'a presque pas la parole. La sentence tombe : l'exil. Il signe le document par la sourate al-Ikhlas.", q: "Chaque année, à Saint-Louis, des milliers de fidèles commémorent ce jour par la prière des deux rakkas.", s: "Moustapha Samb, Éditions UCAD · Dakaractu · Parallèle Sud", nuit: 1, verdict: 1 },
    { a: 2, yr: 1895.72, y: "21 sept. 1895", k: "L'océan · Gabon", t: "L'exil", p: "Il embarque sur le Pernambuc. Plus de sept ans loin des siens, à Mayumba puis à Lambaréné. L'exil devait l'effacer.", i: H + "st_portrait.webp", o: "50% 42%", s: "Le Soleil · Moustapha Samb" },
    { a: 2, yr: 1902.86, y: "11 nov. 1902", k: "Dakar", t: "Le retour", p: "Il revient au Sénégal, et les foules viennent à lui. L'exil devait l'effacer : il en revient plus grand.", s: "Le Soleil", nuit: 1 },
    { a: 2, yr: 1903.5, y: "1903", k: "Saint-Louis · Mauritanie", t: "« Je suis le captif d'Allah »", p: "Convoqué de nouveau, il répond : « Je suis le captif d'Allah. » Le Bour Sine Coumba Ndoffène Diouf constate qu'il ne détient pas d'armes ; ses demeures sont pourtant fouillées par la troupe. Second exil : quatre ans en Mauritanie, auprès de Cheikh Sidiya.", i: P + "st-2.webp", o: "50% 10%", s: APP + " · Moustapha Samb" },
    { a: 2, yr: 1907, y: "1907", k: "Thiéyène · Djolof", t: "Sous surveillance", p: "De retour au Sénégal, il n'est pas libre : résidence surveillée à Thiéyène, sur un terrain de 4 km², pendant quatre ans et demi.", s: "Moustapha Samb, Éditions UCAD", nuit: 1 },
    { a: 2, yr: 1912, y: "1912", k: "Diourbel · résidence surveillée", t: "Jamais libéré", p: "On ne le libère pas : l'administration le place en résidence surveillée à Diourbel, jusqu'à son rappel à Dieu. À Keur Gou Mak, sous surveillance, il passe quinze ans à prier, méditer et écrire.", i: H + "st_disciples.webp", o: "50% 20%", s: "Moustapha Samb, Éditions UCAD · Le Soleil" },
    { a: 2, yr: 1919, y: "1919", k: "Diourbel", t: "La croix qu'il ne porte pas", p: "L'administration lui remet la croix de chevalier de la Légion d'honneur. Il accepte le diplôme, mais ne tient pas à l'insigne.", s: APP, nuit: 1 },
    { a: 2, yr: 1925.9, y: "1925", k: "Touba", t: "Demander la permission", p: "Pour bâtir la grande mosquée de la ville qu'il a fondée, il doit demander l'autorisation à l'administration, en novembre 1925. Elle n'est accordée que le 30 avril 1926.", q: "En tout, trente-deux ans d'exils et de surveillance.", s: APP + " · Moustapha Samb", nuit: 1 },
    { acte: 3, a: 3, yr: 1926 },
    { a: 3, yr: 1926.3, y: "Khadim", k: "Khadimou Rassoul", t: "Le serviteur", ar: 1, p: "C'est ainsi qu'il se présente lui-même, au premier vers de Jalibatul Maraghibi. Il ne cherche ni richesse ni honneur, sinon auprès de Dieu.", nuit: 1 },
    { a: 3, yr: 1926.6, y: "7 tonnes", k: "Son œuvre · 1868 – 1927", t: "Les xassidas", p: "Du premier poème au dernier, il n'a jamais cessé d'écrire, même en exil. Son frère, Serigne Massamba Mbacké, les a transcrits pour qu'ils soient chantés : ce sont les xassidas. Personne n'a jamais pesé son œuvre : la tradition parle de sept tonnes et demie.", q: "Serigne Fallou disait que sept dromadaires auraient peine à porter ses écrits.", i: P + "st-6.webp", o: "50% 35%", s: "« Les écrits du Cheikh et la littérature mouride d'expression arabe », chap. 20 · " + APP, trad: 1 },
    { a: 3, yr: 1927.55, y: "19 juillet 1927", k: "Diourbel", t: "Son rappel à Dieu", p: "Il est rappelé à Dieu à Diourbel, toujours en résidence surveillée. Il repose à Touba, la ville qu'il a fondée.", i: H + "st_portrait.webp", o: "50% 18%", s: APP + " · Le Soleil", deuil: 1 },
    { acte: 4, a: 4, yr: 1928 },
    { a: 4, yr: 1949, y: "18 Safar", k: "1928 · 1949 · 2025", t: "L'exil devenu fête", p: "Serigne Mouhamadou Moustapha organise le premier magal en 1928. En 1949, Serigne Fallou demande à tous les mourides de se réunir à Touba : c'est la naissance du Grand Magal. En 2025, 6 583 278 personnes y ont pris part.", s: APP + " · Comité d'organisation du Grand Magal", nuit: 1 },
    { a: 4, yr: 1963, y: "1932 · 1963", k: "Touba", t: "La grande mosquée", p: "L'administration exige d'abord une voie ferrée de 50 km entre Diourbel et Touba : les mourides la construisent. Première pierre le 4 mars 1932, inauguration par Serigne Fallou le 7 juin 1963. Le plus haut minaret porte le nom de « Lamp Fall ».", i: H + "touba_mosquee2.webp", o: "50% 50%", s: APP },
    { a: 4, yr: 1975, y: "Sans armes", k: "La résistance", t: "La foi face à la force", p: "Il n'a jamais appelé à la révolte armée. Son combat, c'est le grand jihad : celui de l'âme. Il a résisté par la foi, le savoir, le travail et la patience.", q: "« Mes armes, ce sont le Coran et les hadiths du Prophète. »", s: "Moustapha Samb, Éditions UCAD · Parallèle Sud", nuit: 1 },
    { a: 4, yr: 1985, y: "Jàmm", k: "Une identité", t: "Musulman, lettré, libre", p: "Pour beaucoup, il a donné au Sénégal un islam enraciné, un savoir qui n'imite ni l'Orient ni le colon, et une dignité qui se porte jusque dans l'habit. Avec Mame Cheikh Ibrahima Fall, le travail devient une part de l'adoration.", q: "« La couleur de la peau n'est pas un signe d'ignorance. »", i: H + "cif_debout.webp", o: "50% 20%", s: "Moustapha Samb, Éditions UCAD" },
    { a: 4, yr: 2005, y: "Touba", k: "Sa ville", t: "Une ville libre", p: "Touba est un titre foncier au nom de Serigne Touba, obtenu par Serigne Mouhamadou Moustapha en 1930. Ni tabac ni alcool. Écoles, hôpitaux, routes : les fidèles financent, sans dépendre de l'État. Le département de Mbacké compte aujourd'hui 1 359 757 habitants, le plus peuplé du Sénégal.", s: "SenePlus · Parallèle Sud · ANSD 2023 (provisoire)", nuit: 1 },
    { a: 4, yr: 2018, y: "8", k: "Khalifes · 1927 – 2027", t: "Sa voie continue", p: "De Serigne Mouhamadou Moustapha à Serigne Mountakha, huit khalifes ont guidé les mourides. À Dakar, la mosquée Massalikul Jinaan, qui porte le nom d'un de ses livres, a été achevée par Serigne Mountakha.", i: "assets/khalifes/mountakha_1.webp", o: "50% 22%", s: APP },
    { a: 4, yr: 2027, y: "2027", k: "Cent ans après", t: "Le centenaire", p: "Son centenaire est célébré dans plus de 28 pays. Cette année, le 18 Safar 1449, jour du Grand Magal, est prévu autour du 23 juillet : quelques jours après les cent ans de son rappel à Dieu.", i: H + "lamp_fall.webp", o: "50% 30%", s: "Le Soleil · calendrier de l'appli (date à confirmer)", fin: 1 },
  ];
  const N = S.length, D = 1000, PERS = 900, YG = 330, VP = .1, LEVE = 140;
  const e_ = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const X = t => Math.sin(t * .55) * 300 + Math.sin(t * .21 + 1) * 140;
  let BAYT = null;

  const css = `
#xp{position:fixed;inset:0;z-index:9999;background:#050C0A;color:#F6F1E4;overflow:hidden;font-family:Poppins,system-ui,sans-serif;opacity:0;transition:opacity .7s ease;-webkit-user-select:none;user-select:none}
#xp.on{opacity:1}
#xp .xp-ciel{position:absolute;inset:0;transition:background 1.6s ease}
#xp .xp-an{position:absolute;left:0;right:0;top:7%;text-align:center;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums tabular-nums;font-size:min(36vw,230px);line-height:1;color:transparent;-webkit-text-stroke:1px rgba(199,172,115,.17);pointer-events:none;letter-spacing:-.02em}
#xp canvas{position:absolute;inset:0;width:100%;height:100%}
#xp .xp-vig{position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(110% 75% at 50% 48%,rgba(5,12,10,0) 45%,rgba(5,12,10,.9) 100%)}
#xp .xp-stage{position:absolute;inset:0;z-index:2;pointer-events:none;perspective:${PERS}px;perspective-origin:50% ${VP * 100}%;overflow:hidden}
#xp .xp-s{position:absolute;left:50%;top:50%;width:min(84vw,392px);margin-left:calc(min(84vw,392px) / -2);transform-style:preserve-3d;will-change:transform,opacity;display:none}
#xp .xp-ph{position:relative;width:100%;aspect-ratio:4/5;border-radius:22px;overflow:hidden;transform:translateZ(-50px);box-shadow:0 40px 90px rgba(0,0,0,.6);border:1px solid rgba(199,172,115,.3)}
#xp .xp-ph img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.08) brightness(.78);transform:scale(1.12);transition:transform 7s ease-out}
#xp .xp-s.on .xp-ph img{transform:scale(1)}
#xp .xp-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,12,10,.1) 0%,rgba(5,12,10,.22) 20%,rgba(5,12,10,.78) 38%,rgba(5,12,10,.95) 52%,rgba(5,12,10,.99) 70%)}
#xp .xp-tx{position:absolute;left:22px;right:22px;bottom:22px;transform:translateZ(60px)}
#xp .xp-s.nuit{padding:30px 24px 26px;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,rgba(199,172,115,.10),rgba(199,172,115,0) 60%),linear-gradient(180deg,#10231F,#07120F);border:1px solid rgba(199,172,115,.3);box-shadow:0 40px 90px rgba(0,0,0,.6)}
#xp .xp-s.nuit .xp-tx,#xp .xp-s.acte .xp-tx{position:relative;left:0;right:0;bottom:0}
#xp .xp-s.deuil .xp-ph img{filter:grayscale(1) contrast(1.02) brightness(.62)}
#xp .xp-tx>*{opacity:0;transform:translateY(14px);transition:opacity .8s ease,transform .8s ease}
#xp .xp-s.on .xp-tx>*{opacity:1;transform:none}
${[2, 3, 4, 5, 6, 7, 8, 9].map(i => `#xp .xp-s.on .xp-tx>*:nth-child(${i}){transition-delay:${((i - 1) * .09).toFixed(2)}s}`).join("")}
#xp .xp-k{display:block;font-size:.66rem;letter-spacing:.26em;text-transform:uppercase;color:#C7AC73;margin-bottom:10px}
#xp .xp-y{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;line-height:.9;font-size:clamp(3.2rem,15vw,4.6rem);background:linear-gradient(180deg,#F3E8C8,#A48646);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-.01em}
#xp .xp-y.mi{font-size:clamp(2.5rem,11vw,3.4rem)}
#xp .xp-s.nuit .xp-y{font-size:clamp(3.8rem,18vw,5.6rem)}
#xp .xp-s.nuit .xp-y.mi{font-size:clamp(2.9rem,13vw,4.1rem)}
#xp .xp-t{margin:12px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:1.7rem;line-height:1.08;color:#F6F1E4}
#xp .xp-r{width:46px;height:1px;background:#C7AC73;margin:15px 0 13px;border:0}
#xp .xp-p{margin:0;font-size:.92rem;font-weight:300;line-height:1.62;color:#D6E0DD}
#xp .xp-q{margin:14px 0 0;padding-left:14px;border-left:1px solid rgba(199,172,115,.6);font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.18rem;line-height:1.35;color:#E3D3AA}
#xp .xp-src{display:block;margin-top:13px;font-size:.64rem;letter-spacing:.03em;line-height:1.5;color:#7f9993}
#xp .xp-src b{color:#C7AC73;font-weight:600}
#xp .xp-ar{direction:rtl;text-align:center;font-family:"AAL Maghribi","Amiri",serif;font-size:1.85rem;line-height:1.9;color:#E3D3AA;margin:4px 0 2px}
#xp .xp-ar-fr{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.22rem;line-height:1.35;color:#F6F1E4;text-align:center;margin:0 0 14px}
#xp .xp-verdict{display:inline-block;margin-top:13px;padding:6px 12px;border:1px solid rgba(199,172,115,.55);border-radius:999px;font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;color:#E3D3AA}
#xp .xp-s.acte{text-align:center;padding:40px 10px;background:radial-gradient(closest-side,rgba(5,12,10,.92),rgba(5,12,10,.75) 60%,rgba(5,12,10,0))}
#xp .xp-num{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(6rem,34vw,10rem);line-height:.9;color:transparent;-webkit-text-stroke:1.2px #C7AC73}
#xp .xp-acte-t{display:block;margin-top:6px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(2.4rem,11vw,3.3rem);line-height:1.02;color:#F6F1E4}
#xp .xp-acte-s{display:block;margin-top:12px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.3rem;color:#E3D3AA}
#xp .xp-acte-l{display:block;width:0;height:1px;margin:18px auto 0;background:linear-gradient(90deg,transparent,#C7AC73,transparent);transition:width 1.4s ease .3s}
#xp .xp-s.on .xp-acte-l{width:160px}
#xp .xp-acte-d{display:inline-block;margin-top:16px;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:#C7AC73}
#xp .xp-fin{margin-top:16px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:600;font-size:1.45rem;color:#E3D3AA}
#xp .xp-bts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
#xp .xp-s.on .xp-bt{pointer-events:auto}
#xp .xp-bt{pointer-events:none;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid rgba(199,172,115,.55);background:rgba(5,12,10,.5);color:#E3D3AA;font-family:inherit;font-size:.8rem;font-weight:500;cursor:pointer}
#xp .xp-bt.pl{background:linear-gradient(180deg,#D6C296,#B99A55);color:#10201C;border:0;font-weight:600}
#xp .xp-hint{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:#C7AC73}
#xp .xp-hint i{display:block;width:1px;height:34px;background:linear-gradient(180deg,rgba(199,172,115,0),#C7AC73);animation:xpPouce 1.8s ease-in-out infinite}
@keyframes xpPouce{0%{transform:translateY(8px);opacity:0}40%{opacity:1}100%{transform:translateY(-10px);opacity:0}}
#xp .xp-sc{position:absolute;inset:0;z-index:1;overflow-y:scroll;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior:contain}
#xp .xp-sc::-webkit-scrollbar{display:none}
#xp .xp-sc>div{height:100%;scroll-snap-align:start;scroll-snap-stop:always}
#xp .xp-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top)) 18px 0;pointer-events:none;z-index:300}
#xp .xp-era{display:flex;align-items:center;gap:10px;font-size:.64rem;letter-spacing:.28em;text-transform:uppercase;color:#C7AC73;transition:opacity .5s ease}
#xp .xp-era b{font-family:"Cormorant Garamond",Georgia,serif;font-size:1rem;letter-spacing:.06em;font-weight:600;color:#E3D3AA}
#xp .xp-x{pointer-events:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(246,241,228,.22);background:rgba(5,12,10,.5);color:#F6F1E4;display:grid;place-items:center;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#xp .xp-bas{position:absolute;left:18px;right:18px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:300;pointer-events:none}
#xp .xp-rule{position:relative;height:16px}
#xp .xp-rule::before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(246,241,228,.14)}
#xp .xp-rule b{position:absolute;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:rgba(246,241,228,.3)}
#xp .xp-rule b.ac{width:7px;height:7px;margin:-3.5px 0 0 -3.5px;background:transparent;border:1px solid rgba(199,172,115,.7)}
#xp .xp-rule b.on{background:#C7AC73}
#xp .xp-rule u{position:absolute;top:50%;left:0;height:1px;background:linear-gradient(90deg,rgba(199,172,115,.2),#C7AC73)}
#xp .xp-rule em{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;border:1px solid #C7AC73;box-shadow:0 0 14px rgba(199,172,115,.7)}
#xp .xp-lg{display:flex;justify-content:space-between;margin-top:8px;font-size:.6rem;letter-spacing:.14em;color:#7f9993;font-variant-numeric:lining-nums tabular-nums}
#xp .xp-lg span:nth-child(2){color:#E3D3AA}
@media (prefers-reduced-motion:reduce){#xp .xp-hint i{animation:none}#xp .xp-tx>*{transition:none}}
`;

  const num = y => y.length > 6 ? " mi" : "";
  function gabarit(s, k) {
    if (s.acte !== undefined) {
      const A = ACTES[s.acte];
      return `<div class="xp-s acte" data-k="${k}"><div class="xp-tx"><span class="xp-num">${A.n}</span><span class="xp-acte-t">${e_(A.t)}</span><span class="xp-acte-s">${e_(A.s)}</span><span class="xp-acte-l"></span><span class="xp-acte-d">${e_(A.d)}</span></div></div>`;
    }
    const tx = `<div class="xp-tx">
      <span class="xp-k">${e_(s.k)}</span>
      ${s.ar ? `<div class="xp-ar" data-ar></div><p class="xp-ar-fr" data-fr></p>` : ""}
      <span class="xp-y${num(s.y)}">${e_(s.y)}</span>
      <h2 class="xp-t">${e_(s.t)}</h2>
      <hr class="xp-r">
      <p class="xp-p">${e_(s.p)}</p>
      ${s.q ? `<p class="xp-q">${e_(s.q)}</p>` : ""}
      ${s.verdict ? `<span class="xp-verdict">Sans preuve · Sans défense</span>` : ""}
      ${s.s ? `<small class="xp-src">${s.trad ? "<b>Tradition orale</b> · " : ""}${e_(s.s)}</small>` : ""}
      ${s.fin ? `<p class="xp-fin">Qu'Allah agrée Cheikhul Khadim</p><div class="xp-bts"><button type="button" class="xp-bt pl" data-lire>Lire Jalibatul Maraghibi</button><button type="button" class="xp-bt" data-debut>Revoir depuis 1853</button></div>` : ""}
      ${s.intro ? `<div class="xp-hint"><i></i>Pousse pour avancer</div>` : ""}
    </div>`;
    const cl = s.deuil ? " deuil" : "";
    if (s.i && !s.nuit) return `<div class="xp-s${cl}" data-k="${k}"><div class="xp-ph"><img data-src="${s.i}" alt="" style="object-position:${s.o || "50% 30%"};${s.ist || ""}"></div>${tx}</div>`;
    return `<div class="xp-s nuit${cl}" data-k="${k}">${tx}</div>`;
  }

  /* La route dorée, ses repères et la poussière, dessinés dans le même espace que les cartes */
  function monde(cv) {
    const c = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    let W, Hh; const pts = [];
    function taille() { W = cv.clientWidth; Hh = cv.clientHeight; cv.width = W * dpr; cv.height = Hh * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
    taille(); window.addEventListener("resize", taille);
    for (let i = 0; i < 110; i++) pts.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1.2, z: Math.random() * 6, r: Math.random() * 1.3 + .3 });
    const proj = (x, y, dz) => { const s = PERS / (PERS + dz), cy = Hh * VP; return [W / 2 + x * s, cy + (Hh * (.5 - VP) + y) * s, s]; };
    return function (cam, t) {
      c.clearRect(0, 0, W, Hh);
      const cx = X(cam);
      for (const p of pts) {
        let z = (p.z - cam * 1.4) % 6; if (z < 0) z += 6; z += .25;
        const sx = W / 2 + (p.x * W * .9) / z + Math.sin(t / 3000 + p.y * 9) * 4, sy = Hh * VP + (p.y * Hh * .8) / z;
        c.beginPath(); c.arc(sx, sy, p.r * (1.6 / z + .35), 0, 6.283); c.fillStyle = `rgba(215,190,130,${(Math.min(1, (6 - z) / 3) * .5).toFixed(3)})`; c.fill();
      }
      const L = [], R = [], M = [];
      for (let u = Math.max(0, cam - .45); u <= Math.min(N - 1 + .6, cam + 7); u += .04) {
        const dz = (u - cam) * D; if (dz < -PERS * .7) continue;
        const x = X(u) - cx;
        L.push(proj(x - 70, YG, dz)); R.push(proj(x + 70, YG, dz)); M.push(proj(x, YG, dz));
      }
      if (M.length > 2) {
        c.beginPath(); L.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
        for (let i = R.length - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
        c.closePath();
        const g = c.createLinearGradient(0, Hh / 2, 0, Hh); g.addColorStop(0, "rgba(199,172,115,0)"); g.addColorStop(1, "rgba(199,172,115,.10)");
        c.fillStyle = g; c.fill();
        c.lineWidth = 1; c.strokeStyle = "rgba(199,172,115,.22)";
        [L, R].forEach(E => { c.beginPath(); E.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); });
        c.shadowColor = "rgba(227,200,140,.9)"; c.shadowBlur = 12;
        for (let i = 1; i < M.length; i++) { const a = M[i - 1], b = M[i]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineWidth = Math.max(.6, 2.6 * b[2]); c.strokeStyle = `rgba(227,205,150,${Math.min(.95, .25 + b[2]).toFixed(3)})`; c.stroke(); }
        c.shadowBlur = 0;
      }
      for (let k = Math.max(0, Math.floor(cam - .4)); k <= Math.min(N - 1, Math.ceil(cam + 6)); k++) {
        const dz = (k - cam) * D; if (dz < -PERS * .6) continue;
        const [sx, sy, s] = proj(X(k) - cx, YG, dz), passe = k < cam - .02, ac = S[k].acte !== undefined;
        c.beginPath(); c.arc(sx, sy, (ac ? 9 : 6) * s + 1, 0, 6.283);
        c.fillStyle = passe ? "rgba(199,172,115,.35)" : "rgba(239,226,191,.95)"; c.shadowColor = "rgba(227,200,140,1)"; c.shadowBlur = passe ? 0 : 18 * s; c.fill(); c.shadowBlur = 0;
        if (ac) { c.beginPath(); c.arc(sx, sy, 18 * s + 2, 0, 6.283); c.strokeStyle = "rgba(199,172,115,.45)"; c.lineWidth = 1; c.stroke(); }
        const lab = ac ? ACTES[S[k].acte].n : (S[k].intro ? "" : String(Math.floor(S[k].yr)));
        if (lab && s > .18) { c.font = `600 ${Math.round(22 * s + 8)}px "Cormorant Garamond", Georgia, serif`; c.textAlign = "center"; c.fillStyle = `rgba(227,211,170,${passe ? .25 : Math.min(.9, s + .2).toFixed(3)})`; c.fillText(lab, sx, sy + 30 * s + 14); }
      }
    };
  }

  function anneeA(cam) {
    const i = Math.max(0, Math.min(N - 1, Math.floor(cam))), j = Math.min(N - 1, i + 1), f = Math.max(0, Math.min(1, cam - i));
    return Math.floor(S[i].yr + (S[j].yr - S[i].yr) * f);
  }

  window.xnParcours = function (depart) {
    if (document.getElementById("xp")) return;
    if (!document.getElementById("xp-css")) { const st = document.createElement("style"); st.id = "xp-css"; st.textContent = css; document.head.appendChild(st); }
    const el = document.createElement("div"); el.id = "xp"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Le fil du temps : la vie de Serigne Touba");
    const ticks = S.map((s, k) => `<b class="${s.acte !== undefined ? "ac" : ""}" style="left:${(k / (N - 1)) * 100}%"></b>`).join("");
    el.innerHTML = `<div class="xp-ciel"></div><div class="xp-an" aria-hidden="true">1853</div><canvas></canvas><div class="xp-stage">${S.map(gabarit).join("")}</div><div class="xp-vig"></div>
      <div class="xp-sc" tabindex="0">${S.map(() => "<div></div>").join("")}</div>
      <div class="xp-top"><span class="xp-era"><b></b><span></span></span><button class="xp-x" type="button" aria-label="Fermer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="xp-bas"><div class="xp-rule"><u></u>${ticks}<em></em></div><div class="xp-lg"><span>1853</span><span class="xp-cur"></span><span>2027</span></div></div>`;
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => el.classList.add("on"));

    const sc = el.querySelector(".xp-sc"), st = [...el.querySelectorAll(".xp-s")], era = el.querySelector(".xp-era"), cur = el.querySelector(".xp-cur");
    const ciel = el.querySelector(".xp-ciel"), an = el.querySelector(".xp-an");
    const bar = el.querySelector(".xp-rule u"), dot = el.querySelector(".xp-rule em"), tk = [...el.querySelectorAll(".xp-rule b")];
    const dessine = monde(el.querySelector("canvas"));

    const rempliAr = () => { if (!BAYT) return; el.querySelectorAll("[data-ar]").forEach(n => { n.innerHTML = BAYT.a.map(e_).join("<br>"); }); el.querySelectorAll("[data-fr]").forEach(n => { n.textContent = "« " + BAYT.fr.replace(/\s*:\s*$/, "") + ". »"; }); };
    if (BAYT) rempliAr(); else fetch("assets/xassidas/52.json").then(r => r.json()).then(j => { BAYT = j.b[0]; rempliAr(); }).catch(() => {});

    let cam = 0, cible = 0, dern = -1, actu = -1, vivant = true, anP = 0;
    const reduit = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    sc.addEventListener("scroll", () => { cible = sc.scrollTop / Math.max(1, sc.clientHeight); }, { passive: true });

    function image(n) { const im = st[n] && st[n].querySelector("img[data-src]"); if (im) { im.src = im.dataset.src; im.removeAttribute("data-src"); } }
    function cadre(t) {
      if (!vivant) return;
      cam += (cible - cam) * (reduit ? 1 : .075);
      if (Math.abs(cible - cam) < .0005) cam = cible;
      const cx = X(cam);
      for (let k = 0; k < N; k++) {
        const d = k - cam, s = st[k];
        if (d < -1.1 || d > 2.3) { if (s.style.display !== "none") s.style.display = "none"; continue; }
        if (d < 4) image(k);
        s.style.display = "block";
        const x = X(k) - cx, z = -d * D, ry = -(X(k + .01) - X(k)) * 1.2, y = d > 0 ? -d * LEVE : d * 60;
        const op = d >= 0 ? Math.max(0, 1 - d * .38) : Math.max(0, 1 + d * 1.9);
        s.style.transform = `translate3d(${x.toFixed(1)}px,calc(-50% + ${y.toFixed(1)}px),${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
        s.style.opacity = op.toFixed(3);
        s.style.zIndex = String(100 - Math.round(d * 10));
      }
      dessine(cam, t);
      const r = cam / (N - 1);
      bar.style.width = (r * 100) + "%"; dot.style.left = (r * 100) + "%";
      const a = anneeA(cam); if (a !== anP) { anP = a; an.textContent = a; }
      const n = Math.max(0, Math.min(N - 1, Math.round(cam)));
      if (n !== dern) {
        dern = n; const s = S[n];
        st.forEach((x, i) => x.classList.toggle("on", i === n));
        if (s.a !== actu) {
          actu = s.a; const A = ACTES[s.a];
          era.style.opacity = 0; setTimeout(() => { era.querySelector("b").textContent = A.n; era.querySelector("span").textContent = A.t; era.style.opacity = 1; }, 220);
          ciel.style.background = `radial-gradient(120% 70% at 50% 100%,${A.ciel},rgba(5,12,10,0) 70%),radial-gradient(90% 60% at 50% 0%,rgba(199,172,115,.06),rgba(5,12,10,0) 60%)`;
        }
        cur.textContent = s.intro ? "1853 · 2027" : s.acte !== undefined ? ACTES[s.acte].d : s.y;
        tk.forEach((b, i) => b.classList.toggle("on", i <= n));
        if (n > 0 && navigator.vibrate) try { navigator.vibrate(s.acte !== undefined ? [8, 40, 8] : 6); } catch (e) {}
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
    function ferme(apres) {
      if (!vivant) return; vivant = false;
      window.removeEventListener("popstate", pop); document.removeEventListener("keydown", clav);
      el.classList.remove("on"); document.documentElement.style.overflow = "";
      if (hist) { hist = false; try { history.back(); } catch (e) {} }
      setTimeout(() => { el.remove(); if (apres) location.hash = apres; }, apres ? 450 : 600);
    }
    el.querySelector(".xp-x").onclick = () => ferme();
    el.addEventListener("click", ev => {
      if (ev.target.closest("[data-lire]")) ferme("#xassida-jalibatul-maraghibi");
      else if (ev.target.closest("[data-debut]")) sc.scrollTo({ top: 0, behavior: "smooth" });
    });
  };
  window.xnParcoursPret = true;
})();
