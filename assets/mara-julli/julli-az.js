/* La prière de A à Z : chaque geste, et ce qu'on dit à chaque geste (demande d'Ousmane, 01/01/2027).
   Page d'essai cachée : #essai-julli-az (rien n'est changé pour les membres tant qu'il n'a pas dit oui).
   Règles (farata, sunna, méritoire) : Jawharu Nafis et Tazawwud as-Sighâr de Serigne Touba, tels qu'ils sont dans l'appli (assets/jang, guide.json).
   Paroles : hadiths déjà dans l'appli (assets/hadiths h2, h7, h17) ; tashahhud et prière sur le Prophète : Muwatta de l'imam Mâlik
   (tashahhud enseigné par 'Umar, livre 3 ; prière sur le Prophète rapportée par Abû Mas'ûd al-Ansârî, livre 9), vérifiés mot par mot.
   Fâtiha : assets/coran/ar.json et fr.json (Hamidullah), jamais retapée.
   À faire relire par un oustaz (fiqh, transcriptions, wolof) avant la mise en ligne pour tous.
   Chaque étape garde un id fixe : la voix de Mara et Mara en 3D pourront s'y brancher plus tard. */
(function () {
  const V = "8", D = "assets/mara-julli/";
  const P = {
    debout: { f: "p07", w: 198, h: 403, k: 1.37, px: 97 }, kabbar: { f: "p04", w: 221, h: 556, k: 1, px: 128 },
    rukoo: { f: "p06", w: 177, h: 343, k: 1.37, px: 81 }, siggi: { f: "p07", w: 198, h: 403, k: 1.37, px: 97 },
    sujood: { f: "p08", w: 309, h: 221, k: 1.37, px: 150 }, assis: { f: "p09", w: 202, h: 346, k: 1.37, px: 102 },
    taaya: { f: "p12", w: 213, h: 326, k: 1.4, px: 105 }, salam: { f: "p13m", w: 233, h: 328, k: 1.4, px: 113 },
  };
  const SRC = { J: "Jawharu Nafis", S: "Tazawwud as-Sighâr", H: "Hadith (Bukhârî, Muslim)", M: "Muwatta de l'imam Mâlik", C: "Coran" };
  const TAG = { o: ["Farata", "Obligatoire"], s: ["Sunna", "Sunna"], m: ["Méritoire", "Méritoire"] };
  // Paroles
  const AK = { id: "ak", ar: "الله أكبر", tr: "Allâhu Akbar", fr: "Allah est plus grand.", wo: "Yàlla moo gëna mag.", s: "H" };
  const TASH = { id: "tash", ar: "التَّحِيَّاتُ لِلَّهِ، الزَّاكِيَاتُ لِلَّهِ، الطَّيِّبَاتُ الصَّلَوَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    tr: "At-tahiyyâtu li-Llâh, az-zâkiyâtu li-Llâh, at-tayyibâtu-s-salawâtu li-Llâh. As-salâmu 'alayka ayyuha-n-nabiyyu wa rahmatu-Llâhi wa barakâtuh. As-salâmu 'alaynâ wa 'alâ 'ibâdi-Llâhi-s-sâlihîn. Ashhadu an lâ ilâha illa-Llâh, wa ashhadu anna Muhammadan 'abduhu wa rasûluh.",
    fr: "Toutes les salutations sont à Allah, les œuvres pures sont à Allah, les bonnes paroles et les prières sont à Allah. Que la paix soit sur toi, ô Prophète, avec la miséricorde d'Allah et Ses bénédictions. Que la paix soit sur nous et sur les serviteurs vertueux d'Allah. J'atteste qu'il n'y a de dieu qu'Allah, et j'atteste que Muhammad est Son serviteur et Son envoyé.",
    wo: "Nuyoo yépp, jëf yu sell yépp, wax yu baax yépp ak julli yépp, Yàlla leñu moom. Na jàmm nekk ci yaw Yonent bi, ak yërmandey Yàlla ak barkeem. Na jàmm nekk ci nun ak ci jaami Yàlla yu baax yi. Seede naa ne amul yàlla ju dul Yàlla, te seede naa ne Muhammad jaamam la te Yonentam la.", s: "M", nom: "Le tashahhud enseigné par 'Umar" };
  const SALAT = { id: "salat", ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    tr: "Allâhumma salli 'alâ Muhammad wa 'alâ âli Muhammad, kamâ sallayta 'alâ Ibrâhîm, wa bârik 'alâ Muhammad wa 'alâ âli Muhammad, kamâ bârakta 'alâ âli Ibrâhîm, fi-l-'âlamîn, innaka Hamîdun Majîd.",
    fr: "Ô Allah, accorde Ta grâce à Muhammad et à la famille de Muhammad, comme Tu l'as accordée à Ibrâhîm. Et bénis Muhammad et la famille de Muhammad, comme Tu as béni la famille d'Ibrâhîm, dans tous les mondes. Tu es, en vérité, Celui qui mérite la louange, le Glorieux.",
    wo: "Yàlla, julli ci Muhammad ak njabootu Muhammad, ni nga julli ci Ibraahiima. Te barkeel Muhammad ak njabootu Muhammad, ni nga barkeel njabootu Ibraahiima, ci àddina yépp. Yaw yaa yelloo cant, yaa am màgg.", s: "M", nom: "La prière sur le Prophète" };
  const l = (t, fr, wo) => ({ t, fr, wo }); // une ligne : t = o | s | m | "" ; fr ; wo
  // ---------- les étapes ----------
  const AVANT = { wo: "Bala ngay julli", fr: "Avant la prière", l: [
    l("o", "Être pur : avoir fait ses ablutions, et enlever toute impureté du corps, des habits et du lieu.", "Laab : def sa njàpp, te dindi sobe ci sa yaram, sa yére ak fi ngay julli."),
    l("o", "Couvrir ce qui doit l'être : du nombril aux genoux pour l'homme ; tout le corps pour la femme, sauf le visage et les mains.", "Muur li war a muur : diggante puus ak óom yi ci góor ; yaram wépp ci jigéen, lu dul kanam ak loxo yi."),
    l("o", "Se tourner vers la Kaaba (la qibla).", "Jublu Kaaba (kibla)."),
    l("o", "Prier à son heure.", "Julli ci waxtu wi."),
    l("o", "Pendant la prière : ni parole, ni geste qui n'en font pas partie.", "Ci biir julli : doo wax, doo def lu dul julli."),
    l("s", "L'iqâma : le second appel, juste avant de commencer.", "Liqaam : woote gi ñuy def bala ñu tàmbalee julli."),
    l("s", "Poser une sutra devant soi, quand on prie seul ou qu'on est l'imam.", "Teg saatir ci sa kanam, soo julleel sa bopp walla nga di imaam."),
  ], s: "JS", lien: ["#lecons-priere-2", "Les conditions de la prière"] };

  const R1 = [
    { id: "yeene", p: "debout", de: "", wo: "Yeene", fr: "L'intention", l: [
      l("o", "Dans ton cœur, tu sais quelle prière tu fais (par exemple Tisbar), et tu la fais pour Allah.", "Ci sa xol nga xam julli gi ngay julli (misaal Tisbar), te nga def ko ngir Yàlla."),
      l("o", "L'intention se fait au moment même du premier « Allâhu Akbar ».", "Yeene bi, ci saa si ngay kàbbar lay nekk."),
      l("o", "Derrière un imam, tu as aussi l'intention de le suivre, dès le début.", "Soo toppee imaam, yeenee ko topp, ca njëlbeen ga."),
    ], nul: ["Rien à dire à voix haute : l'intention est dans le cœur.", "Du dara lu ngay wax : yeene bi ci xol bi la."], s: "JS" },
    { id: "takbir", p: "kabbar", de: "debout", wo: "Kàbbarub armal ba", fr: "Le takbîr d'entrée", l: [
      l("o", "Debout, tu dis « Allâhu Akbar ». C'est lui qui fait entrer dans la prière.", "Ci sa taxaw, nga wax « Allaahu akbar ». Moo lay dugal ci julli gi."),
      l("m", "En le disant, tu lèves les mains jusqu'aux oreilles.", "Bi ngay wax, nga yékkati say loxo ba ci say nopp."),
      l("", "À partir de là, on ne parle plus et on ne fait rien d'autre que prier.", "Ginaaw ko, doo wax, doo def leneen lu dul julli."),
    ], dire: [AK], s: "JS" },
    { id: "fatiha", p: "debout", de: "kabbar", wo: "Jàng faatiya", fr: "Réciter la Fâtiha", l: [
      l("o", "Debout, tu récites la Fâtiha.", "Ci sa taxaw, nga jàng faatiya."),
      l("", "Dans la prière obligatoire, on ne dit pas « Bismillâh » avant : le Jawharu Nafis le classe parmi ce qui est blâmable.", "Ci julli farata, doo wax « Bismillaahi » balaa ko : Jawharu Nafis wax na ne lu ñu bañ la."),
      l("m", "Puis tu dis « Âmîn ». L'imam ne le dit que quand il récite à voix basse.", "Bu jeexee, nga wax « Aamiin ». Imaam bi, ci julli yu ñuy jàng ci suuf rekk lay wax."),
      l("s", "À voix haute au Fadiar, et aux deux premières rak'a de Timis et Guéé ; à voix basse à Tisbar et Takous.", "Fadiar, ak ñaari raka yu njëkk yu Timis ak Guéé : ci kaw. Tisbar ak Takous : ci suuf."),
    ], fatiha: 1, dire: [{ id: "amin", ar: "آمين", tr: "Âmîn", fr: "Exauce-nous.", wo: "Yàlla nangu.", t: "m" }], s: "JS" },
    { id: "saar", p: "debout", de: "", wo: "Saar wi ci ginaaw faatiya", fr: "Une sourate après la Fâtiha", l: [
      l("s", "Tu récites ensuite une autre sourate, toujours debout.", "Ginaaw faatiya, nga jàng beneen saar, ci sa taxaw."),
      l("", "Seulement dans les deux premières rak'a. Dans les rak'a qui suivent, la Fâtiha seule.", "Ci ñaari raka yu njëkk rekk. Raka yi ci topp, faatiya rekk."),
      l("m", "Longues sourates au Fadiar, un peu moins à Tisbar, courtes à Takous et Timis, moyennes à Guéé. La première plus longue que la seconde.", "Saar yu gudd ci Fadiar, yu gàtt tuuti ci Tisbar, yu gàtt ci Takous ak Timis, yu digg ci Guéé. Bu njëkk bi gënal bu ñaareel bi guddaay."),
    ], s: "JS" },
    { id: "rukoo", p: "rukoo", de: "debout", wo: "Rukoo", fr: "L'inclinaison", l: [
      l("s", "Tu dis « Allâhu Akbar » en t'inclinant.", "Nga wax « Allaahu akbar » bi ngay sëgg."),
      l("o", "Tu t'inclines, les mains sur les genoux, le dos droit.", "Nga sëgg, say loxo ci say óom, sa ginaaw jub."),
      l("o", "Tu restes calme un instant (dal gi).", "Nga dal tuuti (dal gi)."),
      l("m", "Tu glorifies ton Seigneur :", "Nga sellal sa Boroom :"),
    ], dire: [AK, { id: "ruku", ar: "سبحان ربي العظيم", tr: "Soubhana Rabiyal hazim", fr: "Gloire à mon Seigneur, le Très-Grand.", wo: "Sell na sama Boroom, Ku Mag Ki.", t: "m", s: "H" }], s: "JS" },
    { id: "siggi", p: "siggi", de: "rukoo", wo: "Siggi ca rukoo ba", fr: "Se relever de l'inclinaison", l: [
      l("o", "Tu te relèves, et tu te tiens bien droit (yamoo gi).", "Nga siggi, te taxaw ba jub (yamoo gi)."),
      l("s", "Si tu es l'imam ou que tu pries seul, tu dis en te relevant : « Sami'a Llâhu liman hamidah ».", "Boo nekkee imaam walla ngay julli yaw rekk, bi ngay siggi nga wax : « Sami'a Laahu liman hamidah »."),
      l("m", "Puis : « Rabbanâ wa laka-l-hamd ». Derrière l'imam, tu dis seulement cette parole-là, quand il dit « Sami'a Llâhu… ».", "Ba noppi : « Rabbanaa wa lakal hamd ». Soo toppee imaam, loolu rekk ngay wax, bu mu waxee « Sami'a Laahu… »."),
    ], dire: [{ id: "samia", ar: "سمع الله لمن حمده", tr: "Sami'a Llâhu liman hamidah", fr: "Allah entend celui qui Le loue.", wo: "Yàlla dégg na ki ko sant.", t: "s", s: "H" },
      { id: "rabbana", ar: "ربنا ولك الحمد", tr: "Rabbanâ wa laka-l-hamd", fr: "Notre Seigneur, à Toi la louange.", wo: "Sunu Boroom, yaw ngay yelloo cant.", t: "m", s: "H" }], s: "JS" },
    { id: "sujood1", p: "sujood", de: "siggi", wo: "Sujood", fr: "La prosternation", l: [
      l("s", "Tu dis « Allâhu Akbar » en descendant.", "Nga wax « Allaahu akbar » bi ngay wàcc."),
      l("o", "Tu poses le front au sol.", "Nga teg sa jë ci suuf."),
      l("s", "Avec le nez, les paumes, les genoux et la pointe des pieds.", "Ak sa bakkan, say tànki loxo, say óom ak cati say baaraami tànk."),
      l("m", "Tu glorifies ton Seigneur, puis tu L'invoques (tu Lui demandes ce que tu veux).", "Nga sellal sa Boroom, ba noppi nga ñaan ko (li nga bëgg)."),
    ], dire: [AK, { id: "sujud", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla", fr: "Gloire à mon Seigneur, le Très-Haut.", wo: "Sell na sama Boroom, Ku Kawe Ki.", t: "m", s: "H" }], s: "JS" },
    { id: "jataay", p: "assis", de: "sujood", wo: "Siggi ca sujood ba", fr: "S'asseoir entre les deux prosternations", l: [
      l("s", "Tu dis « Allâhu Akbar » en te relevant.", "Nga wax « Allaahu akbar » bi ngay siggi."),
      l("o", "Tu t'assois bien droit, et tu restes calme un instant.", "Nga toog ba jub, te dal tuuti."),
    ], dire: [AK], s: "JS" },
    { id: "sujood2", p: "sujood", de: "assis", wo: "Ñaareelu sujood", fr: "La deuxième prosternation", l: [
      l("o", "Tu te prosternes une deuxième fois, comme la première.", "Nga sujóot beneen yoon, ni bu njëkk ba."),
      l("s", "« Allâhu Akbar » en descendant, et encore en te relevant.", "« Allaahu akbar » bi ngay wàcc, ak bi ngay siggi."),
    ], dire: [AK, { id: "sujud2", ar: "سبحان ربي الأعلى", tr: "Soubhana Rabiyal Ahla", fr: "Gloire à mon Seigneur, le Très-Haut.", wo: "Sell na sama Boroom, Ku Kawe Ki.", t: "m", s: "H" }], s: "JS" },
  ];
  const R2 = [
    { id: "raka2", p: "debout", de: "sujood", wo: "Ñaareelu raka", fr: "La deuxième rak'a", l: [
      l("s", "Tu te relèves en disant « Allâhu Akbar ».", "Nga taxaw, di wax « Allaahu akbar »."),
      l("", "Tu refais tout comme dans la première : la Fâtiha, une sourate, l'inclinaison, le relèvement, les deux prosternations.", "Nga def lépp ni ci bu njëkk ba : faatiya, benn saar, rukoo, siggi, ñaari sujood."),
      l("m", "Au Fadiar, dans cette deuxième rak'a, le qunût (une invocation), à voix basse.", "Ci Fadiar, ci ñaareelu raka bii, xunoot (ñaan bi), ci suuf."),
    ], dire: [AK], s: "JS" },
    { id: "taaya1", p: "taaya", de: "sujood", wo: "Taaya ju njëkk", fr: "La première assise", l: [
      l("", "Pour Tisbar, Takous, Timis et Guéé : après deux rak'a, tu t'assois.", "Ci Tisbar, Takous, Timis ak Guéé : ginaaw ñaari raka, nga toog."),
      l("s", "Tu récites le tashahhud.", "Nga jàng attahiyaatu."),
      l("m", "Pendant le tashahhud, tu remues l'index.", "Bi ngay jàng attahiyaatu, nga yëngal sa baaraamu joxoñ."),
      l("s", "Puis tu te relèves en disant « Allâhu Akbar ».", "Ba noppi nga taxaw, di wax « Allaahu akbar »."),
      l("", "Au Fadiar (deux rak'a), cette assise est la dernière : passe directement à la fin de la prière.", "Ci Fadiar (ñaari raka), toog gii moo mujj : dem ci mujjantalu julli gi."),
    ], dire: [TASH, AK], s: "JSM" },
    { id: "raka34", p: "debout", de: "taaya", wo: "Raka yi ci topp", fr: "La troisième et la quatrième rak'a", l: [
      l("", "Timis a trois rak'a ; Tisbar, Takous et Guéé en ont quatre.", "Timis am na 3 raka ; Tisbar, Takous ak Guéé am nañu 4."),
      l("", "Dans ces rak'a, tu récites la Fâtiha seule, à voix basse.", "Ci raka yii, faatiya rekk ngay jàng, ci suuf."),
      l("", "Puis l'inclinaison, le relèvement et les deux prosternations, comme avant.", "Ba noppi rukoo, siggi ak ñaari sujood, ni ci kanam."),
    ], s: "S" },
  ];
  const FIN = [
    { id: "taaya2", p: "taaya", de: "sujood", wo: "Taaya ju mujj", fr: "La dernière assise", l: [
      l("s", "Après la dernière rak'a, tu t'assois et tu récites le tashahhud.", "Ginaaw raka bu mujj bi, nga toog, jàng attahiyaatu."),
      l("s", "Puis la prière sur le Prophète (PSL). Elle ne se dit que dans ce dernier tashahhud.", "Ba noppi nga julli ci Yonent bi (Yàlla na ko Yàlla dolli xéewal ak mucc). Ci attahiyaatu bu mujj bi rekk lañu koy def."),
      l("m", "Puis tu invoques Allah, avant le salut.", "Ba noppi nga ñaan Yàlla, bala ngay sëlmël."),
    ], dire: [TASH, SALAT], s: "JSM" },
    { id: "salam", p: "salam", de: "taaya", wo: "Sëlmël bi", fr: "Le salut final", l: [
      l("o", "Toujours assis, tu dis « Assalâmu 'alaykum » : de l'alif du début jusqu'au mîm de « kum ».", "Ci sa toog, nga wax « Assalaamu aleykum » : ca alif ba ba ca mim ba ci « kum »."),
      l("s", "Tu le dis à voix haute.", "Nga wax ko ci kaw."),
      l("m", "En le disant, tu tournes la tête vers la droite.", "Bi ngay wax, nga walbatiku sa bopp ci sa ndijoor."),
      l("s", "Derrière l'imam : un deuxième salut pour lui répondre, et un troisième vers la gauche s'il y a quelqu'un.", "Soo toppee imaam : nuyu imaam bi, te nuyu ki nekk ci sa càmmooñ, su fekkee am na kenn."),
    ], dire: [{ id: "salamf", ar: "السلام عليكم", tr: "Assalâmu 'alaykum", fr: "Que la paix soit sur vous.", wo: "Na jàmm nekk ci yéen.", t: "o", s: "S" }], s: "JS" },
  ];
  const CINQ = [["Fadiar", "Suba", 2, "haute", "ci kaw"], ["Tisbar", "Tisbar", 4, "basse", "ci suuf"], ["Takous", "Takusaan", 4, "basse", "ci suuf"], ["Timis", "Timis", 3, "haute aux 2 premières", "ci kaw ci ñaari yu njëkk"], ["Guéé", "Guéé", 4, "haute aux 2 premières", "ci kaw ci ñaari yu njëkk"]];

  // ---------- rendu ----------
  const css = `.az{max-width:560px;margin:0 auto;padding:6px 14px 4px;display:flex;flex-direction:column;gap:16px}
.az-ess{font:600 11px Poppins,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#c7ac73;border:1px dashed rgba(199,172,115,.5);border-radius:10px;padding:6px 10px;text-align:center}
.az-h{font:700 24px/1.15 Poppins,system-ui,sans-serif;color:#f5efe2;margin:4px 0 0}.az-sh{font-size:13px;color:#a9b8b1;margin:-8px 0 0;line-height:1.45}
.az-lg{display:flex;gap:6px}.az-lg button{flex:1;font:600 13px Poppins,system-ui,sans-serif;padding:9px 0;border-radius:12px;border:1px solid rgba(199,172,115,.35);background:transparent;color:#a9b8b1}.az-lg button.on{background:rgba(199,172,115,.14);color:#f1ead9;border-color:#c7ac73}
.az-leg{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:11.5px;color:#a9b8b1}.az-leg span{display:inline-flex;align-items:center;gap:6px}
.az-t{display:inline-block;flex:none;font:600 9.5px/1 Poppins,system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;border-radius:8px;padding:4px 7px;border:1px solid}
.az-t.o{color:#e3c98f;border-color:rgba(227,201,143,.6)}.az-t.s{color:#8fd3b5;border-color:rgba(143,211,181,.5)}.az-t.m{color:#b9c3c0;border-color:rgba(185,195,192,.45)}
.az-sec{font:600 12px Poppins,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c7ac73;display:flex;align-items:center;gap:10px;margin-top:6px}.az-sec::after{content:"";flex:1;height:1px;background:rgba(199,172,115,.25)}
.az-c{border:1px solid rgba(199,172,115,.3);border-radius:18px;overflow:hidden;background:#0a2521}
.az-sc{position:relative;height:300px;background:radial-gradient(120% 90% at 50% 40%,#14402f 0%,#0a2521 55%,#05120e 100%)}
.az-sc svg{position:absolute;left:7%;bottom:12px;width:86%;height:52px}
.az-sc img{position:absolute;bottom:30px;opacity:0;transform:translateY(10px);transition:opacity .9s ease,transform .9s ease;filter:drop-shadow(0 10px 12px rgba(0,0,0,.35))}
.az-c.vu .az-sc img{opacity:1;transform:none}
.az-c.vu .az-a{animation:azA 6.5s ease-in-out infinite}.az-c.vu .az-b{animation:azB 6.5s ease-in-out infinite;transform-origin:50% 100%}
@keyframes azA{0%,14%{opacity:1}24%,92%{opacity:0}100%{opacity:1}}@keyframes azB{0%,14%{opacity:0}24%,92%{opacity:1}100%{opacity:0}}
.az-c.vu .az-r{animation:azR 4.5s ease-in-out infinite;transform-origin:50% 100%}@keyframes azR{0%,100%{transform:none}50%{transform:scale(1.01)}}
@media (prefers-reduced-motion:reduce){.az-c.vu .az-a{animation:none;opacity:0}.az-c.vu .az-b,.az-c.vu .az-r{animation:none;opacity:1}}
.az-hd{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:10px;align-items:flex-start}
.az-n{flex:none;display:grid;place-items:center;min-width:28px;height:28px;padding:0 7px;border-radius:14px;border:1px solid #c7ac73;color:#c7ac73;font:700 12.5px Poppins,system-ui,sans-serif;background:rgba(5,18,14,.45)}
.az-hd b{display:block;font:700 20px/1.15 Poppins,system-ui,sans-serif;color:#f5efe2}.az-hd small{display:block;font-size:12.5px;color:#a9b8b1;margin-top:3px}
.az-hd2{position:static;padding:14px 14px 2px}
.az-bd{padding:12px 14px 14px;border-top:1px solid rgba(199,172,115,.18)}
.az-k{font:600 10.5px Poppins,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#6f8a82;margin:2px 0 8px}
.az-ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}.az-ul li{display:flex;gap:9px;align-items:flex-start;font-size:14px;line-height:1.5;color:#e6ece9}.az-ul li .az-t{margin-top:2px}.az-ul li i{flex:none;width:6px;height:6px;border-radius:3px;background:rgba(199,172,115,.6);margin:8px 4px 0 3px}
.az-nul{font-size:13.5px;color:#a9b8b1;margin:12px 0 0;font-style:italic}
.az-di{margin-top:14px;border-top:1px solid rgba(199,172,115,.18);padding-top:10px;display:flex;flex-direction:column;gap:12px}
.az-f{background:rgba(255,255,255,.035);border-radius:14px;padding:10px 12px 12px;position:relative}
.az-f .az-t{position:absolute;top:10px;right:10px}
.az-fn{font-size:11.5px;color:#a9b8b1;margin:0 0 2px;padding-right:80px}
.az-ar{font-family:var(--f-ar,"Scheherazade New",serif);font-size:30px;color:#d9c08a;text-align:center;direction:rtl;line-height:1.75;margin:4px 0 2px}
.az-ar.lg{font-size:23px;line-height:1.95;text-align:justify;text-align-last:center}
.az-tr{font-size:13px;color:#c7ac73;text-align:center;font-style:italic;line-height:1.5}
.az-se{font-size:13.5px;color:#cfd8d3;text-align:center;margin-top:6px;line-height:1.5}
.az-q{font-family:"Amiri Quran","Amiri",serif;font-size:24px;color:#d9c08a;direction:rtl;text-align:center;line-height:2.2}
.az-qf{font-size:13px;color:#cfd8d3;line-height:1.55;text-align:center;margin-top:6px}
.az-ec{display:flex;justify-content:center;margin-top:10px}.az-ec button{display:grid;place-items:center;width:40px;height:40px;border-radius:20px;border:1px solid rgba(199,172,115,.45);background:transparent;color:#c7ac73}
.az-src{font-size:10.5px;color:#6f8a82;text-align:center;margin:10px 0 0}
.az-lien{display:block;text-align:center;font-size:13px;color:#c7ac73;margin-top:10px;text-decoration:none}
.az-tb{width:100%;border-collapse:collapse;font-size:13.5px;color:#e6ece9;margin-top:6px}.az-tb th{font:600 10.5px Poppins,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6f8a82;text-align:left;padding:6px 4px;border-bottom:1px solid rgba(199,172,115,.3)}.az-tb td{padding:9px 4px;border-bottom:1px solid rgba(199,172,115,.14)}.az-tb td:nth-child(2){text-align:center;color:#d9c08a;font-weight:600}
.az-fin{font-size:14px;color:#cfd8d3;line-height:1.55;text-align:center;font-style:italic}`;
  const TAPIS = `<svg viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path d="M38 2H262L298 54H2Z" fill="#174d3e" stroke="rgba(199,172,115,.8)" stroke-width="1.2"/><path d="M46 7H254L286 49H14Z" fill="none" stroke="rgba(199,172,115,.4)" stroke-width=".8"/></svg>`;
  const ECH = (300 * 0.74) / 560;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (n, cl) => { const p = P[n], s = ECH * p.k, w = Math.round(p.w * s), h = Math.round(p.h * s);
    return `<img class="${cl}" src="${D}${p.f}.webp?v=${V}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" style="left:calc(50% - ${Math.round(p.px * s)}px)">`; };
  const wo = () => (typeof FT_LG !== "undefined" ? FT_LG : localStorage.getItem("ftLg")) === "wo";
  const tg = t => t ? `<span class="az-t ${t}">${TAG[t][wo() ? 0 : 1]}</span>` : "<i></i>";
  const srcs = s => [...s].map(k => SRC[k]).join(" · ");
  function parole(x) {
    const W = wo(), lg = x.ar.length > 40;
    return `<div class="az-f">${x.t ? tg(x.t) : ""}${x.nom ? `<p class="az-fn">${esc(x.nom)}</p>` : ""}<div class="az-ar${lg ? " lg" : ""}" lang="ar">${esc(x.ar)}</div><div class="az-tr">${esc(x.tr)}</div><div class="az-se">${esc(W ? x.wo : x.fr)}</div></div>`;
  }
  function fatiha() {
    const C = window.__azCoran; if (!C) return `<div class="az-f"><p class="az-nul" style="text-align:center;margin:6px 0">La Fâtiha…</p></div>`;
    const ar = C.ar.s[0].slice(1), fr = C.fr.s[0].slice(1); // sans la basmala (verset 1), comme dans la prière obligatoire
    return `<div class="az-f"><p class="az-fn">${wo() ? "Faatiya" : "La Fâtiha"}</p><div class="az-q" lang="ar">${ar.map((v, i) => `${esc(v)} ﴿${(i + 2).toLocaleString("ar-EG")}﴾`).join(" ")}</div>${wo() ? "" : `<p class="az-qf">${esc(fr.join(" "))}</p>`}
      <div class="az-ec"><button type="button" aria-label="Écouter la Fâtiha" onclick="azSon(this)">${typeof ico === "function" ? ico("son", 18) : "▶"}</button></div></div>`;
  }
  window.azSon = b => { const a = window.__azA || (window.__azA = new Audio("assets/audio/al_fatiha_hussary.mp3"));
    if (a.paused) { a.play().catch(() => {}); b.style.background = "rgba(199,172,115,.16)"; a.onended = () => (b.style.background = ""); } else { a.pause(); b.style.background = ""; } };
  function carte(x, n) {
    const W = wo(), sc = x.de ? img(x.de, "az-a") + img(x.p, "az-b") : img(x.p, "az-r");
    return `<article class="az-c" id="az-${x.id}"><div class="az-sc">${TAPIS}${sc}<div class="az-hd"><span class="az-n">${n}</span><div><b>${esc(W ? x.wo : x.fr)}</b><small>${esc(W ? x.fr : x.wo)}</small></div></div></div>
    <div class="az-bd"><p class="az-k">${W ? "Li ngay def" : "Ce que tu fais"}</p><ul class="az-ul">${x.l.map(y => `<li>${tg(y.t)}<span>${esc(W ? y.wo : y.fr)}</span></li>`).join("")}</ul>
    ${x.nul ? `<p class="az-nul">${esc(x.nul[W ? 1 : 0])}</p>` : ""}
    ${x.fatiha || x.dire ? `<div class="az-di"><p class="az-k" style="margin:0">${W ? "Li ngay wax" : "Ce que tu dis"}</p>${x.fatiha ? fatiha() : ""}${(x.dire || []).map(parole).join("")}</div>` : ""}
    <p class="az-src">${srcs([...new Set(x.s + (x.fatiha ? "C" : "") + (x.dire || []).map(d => d.s || "").join(""))].join(""))}</p></div></article>`;
  }
  function liste(x) {
    const W = wo();
    return `<article class="az-c vu"><div class="az-hd az-hd2"><span class="az-n">✓</span><div><b>${esc(W ? x.wo : x.fr)}</b><small>${esc(W ? x.fr : x.wo)}</small></div></div>
    <div class="az-bd" style="border:0"><ul class="az-ul">${x.l.map(y => `<li>${tg(y.t)}<span>${esc(W ? y.wo : y.fr)}</span></li>`).join("")}</ul>
    <a class="az-lien" href="${x.lien[0]}">${esc(x.lien[1])} →</a><p class="az-src">${srcs(x.s)}</p></div></article>`;
  }
  function tableau() {
    const W = wo();
    return `<article class="az-c vu"><div class="az-hd az-hd2"><span class="az-n">5</span><div><b>${W ? "Juróomi julli yi" : "Les cinq prières"}</b><small>${W ? "Limu raka ak ni ñuy jàngee" : "Nombre de rak'a et récitation"}</small></div></div>
    <div class="az-bd" style="border:0"><table class="az-tb"><tr><th>${W ? "Julli" : "Prière"}</th><th>Rak'a</th><th>${W ? "Jàng" : "Voix"}</th></tr>${CINQ.map(r => `<tr><td>${r[0]}</td><td>${r[2]}</td><td>${esc(W ? r[4] : "À voix " + r[3])}</td></tr>`).join("")}</table>
    <p class="az-nul" style="margin-top:10px">${W ? "Raka yu ñu jàngul ci kaw, ci suuf lañu leen di jàng." : "Les rak'a qui ne sont pas à voix haute se récitent à voix basse."}</p><p class="az-src">${srcs("S")}</p></div></article>`;
  }
  function observe() {
    const cs = document.querySelectorAll(".az-c:not(.vu)"); if (!cs.length) return;
    if (!("IntersectionObserver" in window)) { cs.forEach(c => c.classList.add("vu")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } }), { threshold: 0.3 });
    cs.forEach(c => io.observe(c));
  }
  function charge() {
    if (window.__azCoran || window.__azCh) return; window.__azCh = 1;
    Promise.all(["ar", "fr"].map(k => fetch("assets/coran/" + k + ".json").then(r => r.json()))).then(([ar, fr]) => {
      window.__azCoran = { ar, fr }; if (location.hash === "#essai-julli-az" && typeof route === "function") route(); }).catch(() => {});
  }
  window.azLg = k => { if (typeof ftLg === "function") ftLg(k); else { localStorage.setItem("ftLg", k); if (typeof route === "function") route(); } };
  PAGES["essai-julli-az"] = () => {
    charge(); setTimeout(observe, 0);
    const W = wo(); let n = 0;
    const sec = (fr, w) => `<div class="az-sec">${W ? w : fr}</div>`;
    return `<style>${css}</style><div class="az"><a href="#lecons-priere" class="lien-or">← ${W ? "Julli" : "La prière"}</a>
    <div class="az-ess">Essai · pas encore visible par les membres</div>
    <h1 class="az-h">${W ? "Naka lañuy julliye" : "La prière de A à Z"}</h1><p class="az-sh">${W ? "Jëf bu nekk ak li ñuy wax, ci lu Sëriñ Tuubaa bind ci Jawharu Nafis ak Tasawudus Sixaar." : "Chaque geste et chaque parole, d'après le Jawharu Nafis et le Tazawwud de Serigne Touba."}</p>
    <div class="az-lg" role="group" aria-label="Langue"><button type="button" class="${W ? "" : "on"}" onclick="azLg('fr')">Français</button><button type="button" class="${W ? "on" : ""}" onclick="azLg('wo')">Wolof</button></div>
    <div class="az-leg"><span>${tg("o")} ${W ? "war" : "la prière n'est pas valable sans"}</span><span>${tg("s")} ${W ? "Yonent bi def na ko" : "pratique du Prophète"}</span><span>${tg("m")} ${W ? "am na pey" : "apporte une récompense en plus"}</span></div>
    ${liste(AVANT)}
    ${sec("Première rak'a", "Raka bu njëkk")}${R1.map(x => carte(x, ++n)).join("")}
    ${sec("Deuxième rak'a et suite", "Ñaareelu raka ak li ci topp")}${R2.map(x => carte(x, ++n)).join("")}
    ${sec("Fin de la prière", "Mujjantalu julli gi")}${FIN.map(x => carte(x, ++n)).join("")}
    ${tableau()}
    <p class="az-fin">${W ? "Lépp lu lay toxal ci sa toroxlu ci kanam Yàlla bi ngay julli, moytu ko." : "« Tout ce qui te distrait de l'humilité devant DIEU durant ta prière, évite-le. »"}<br><small style="font-style:normal;color:#6f8a82;font-size:10.5px">Jawharu Nafis</small></p>
    <a class="az-lien" href="#lecons-priere-5">${W ? "Jàng faratay julli yi" : "Lire la leçon des obligations"} →</a>
    <a class="az-lien" href="#lecons-priere-14" style="margin-top:0">${W ? "Sujóotu fàtte" : "Les deux prosternations de l'oubli"} →</a></div>` + (typeof pied === "function" ? pied() : "");
  };
  if (location.hash === "#essai-julli-az" && typeof route === "function") route();
})();
