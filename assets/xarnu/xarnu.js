/* Centenaire de Serigne Touba (ex « Xarnu bi ») : centenaire du rappel à Dieu de Cheikhul Khadim, Serigne Touba (19 juillet 1927, Diourbel).
   Demande d'Ousmane du 01/01/2027 : habiller l'appli pour le centenaire, « très abouti », avec la photo de Serigne Touba.
   APERÇU CACHÉ : page #essai-xarnu, aucun lien vers elle, rien sur l'accueil tant qu'il n'a pas dit oui.
   Faits : 19 juillet 1927 à Diourbel (Le Soleil ; déjà dans l'appli, frise « Les grandes dates »).
   Lancement officiel : samedi 2 janvier 2027, 16 h, stade Amadou Barry de Guédiawaye, comité présidé par
   Serigne Abdou Aziz Mbacké Majalis, sous le patronage de Serigne Mountakha Mbacké (Le Soleil, décembre 2026).
   Textes d'histoire : repris de MOURID / SAVIEZ (assets/js/donnees.js). Beuyit : lu tel quel dans assets/xassidas/52.json.
   Photo : assets/histoire/st_portrait.webp (celle de l'appli). */
(function () {
  const FIN = Date.UTC(2027, 6, 19, 0, 0, 0);          /* 19 juillet 2027, minuit à Dakar (UTC+0) */
  const DEBUT = Date.UTC(2027, 0, 1, 0, 0, 0);
  const LANCE = Date.UTC(2027, 0, 2, 16, 0, 0);
  const PAGE_H = "#essai-xarnu"; /* devient #xarnu à la mise en ligne */
  const PHOTO = "assets/xarnu/photos/st-4.webp", ST = "assets/histoire/st_portrait.webp", PX = (n) => "assets/xarnu/photos/st-" + n + ".webp";
  const jRest = () => Math.ceil((FIN - Date.now()) / 864e5);
  const css = `
.xn-plein{position:relative;width:100%}
.xn-hero{position:relative;min-height:88vh;min-height:88svh;display:flex;align-items:flex-end;overflow:hidden;background:#0C1816}
.xn-hero img{position:absolute;left:0;right:0;top:0;width:100%;height:82%;object-fit:cover;object-position:50% 30%;filter:grayscale(1) contrast(1.05) brightness(.92);animation:xnZoom 24s ease-out forwards}
@keyframes xnZoom{from{transform:scale(1.12)}to{transform:scale(1)}}
.xn-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,24,22,.15) 0%,rgba(12,24,22,0) 28%,rgba(12,24,22,.35) 52%,#0C1816 80%)}
.xn-hero-t{position:relative;z-index:1;width:100%;max-width:560px;margin:0 auto;padding:0 22px 34px;text-align:center}
.xn-ey{display:inline-flex;align-items:center;gap:10px;font-size:.68rem;letter-spacing:.32em;text-transform:uppercase;color:var(--or)}
.xn-ey i{width:26px;height:1px;background:rgba(199,172,115,.6)}
.xn-100{display:block;margin-top:6px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:7.6rem;line-height:.85;letter-spacing:.01em;background:linear-gradient(180deg,#EFE2BF 0%,#C7AC73 55%,#9F8141 100%);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:lining-nums}
.xn-at{display:block;font-size:.74rem;letter-spacing:.5em;text-transform:uppercase;color:var(--or);margin:6px 0 0 .5em}
.xn-nom{margin:16px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-size:2.5rem;font-weight:600;line-height:1.05;letter-spacing:.005em;color:#F6F1E4}
.xn-sous{margin:8px 0 0;font-size:.7rem;font-weight:400;letter-spacing:.26em;text-transform:uppercase;color:var(--doux)}
.xn-dates{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:16px;color:#E3D3AA;font-family:"Cormorant Garamond",Georgia,serif;font-size:1.3rem;font-weight:500;font-variant-numeric:lining-nums;letter-spacing:.06em}
.xn-dates i{width:48px;height:1px;background:linear-gradient(90deg,transparent,#C7AC73,transparent)}
.xn-fl{display:block;margin:18px auto 0;width:20px;height:20px;color:var(--or);opacity:.7;animation:xnFl 2.2s ease-in-out infinite}
@keyframes xnFl{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
.xn-sec{padding:34px 0 0}
.xn-h{display:flex;align-items:center;gap:14px;margin:0 0 16px;font-size:.66rem;letter-spacing:.3em;text-transform:uppercase;color:var(--or);font-weight:500}
.xn-h::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(199,172,115,.45),transparent)}
.xn-carte{padding:18px;border-radius:20px;border:1px solid var(--trait);background:var(--carte)}
.xn-carte p{margin:0}
.xn-reb-t{text-align:center;font-size:.9rem;color:var(--doux);margin-bottom:14px}.xn-reb-t b{color:#fff;font-weight:600}
.xn-prog{margin-top:16px}.xn-prog-b{height:4px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.xn-prog-b span{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#9F8141,#E3D3AA)}
.xn-prog small{display:flex;justify-content:space-between;margin-top:7px;font-size:.72rem;color:#7f9993;font-variant-numeric:tabular-nums}
.xn-bayt{text-align:center;padding:26px 18px 22px}
.xn-bayt .bayt-ar{justify-content:center}
.xn-bayt-ar{font-family:"AAL Maghribi","Scheherazade New","Amiri Quran",serif;direction:rtl;font-size:1.7rem;line-height:1.9;color:#EFE2BF}
.xn-bayt-ar span{display:block}
.xn-bayt-tr{margin-top:12px;font-size:.8rem;font-weight:300;color:var(--doux);font-style:italic}
.xn-bayt-fr{margin-top:12px;font-family:"Cormorant Garamond",Georgia,serif;font-size:1.3rem;font-weight:500;line-height:1.35;color:#F6F1E4}
.xn-bayt-src{display:inline-block;margin-top:14px;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--or);text-decoration:none}
.xn-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 20px 10px;margin:0 -20px;scrollbar-width:none}
.xn-rail::-webkit-scrollbar{display:none}
.xn-d{flex:none;width:76%;max-width:300px;scroll-snap-align:center;padding:18px 18px 20px;border-radius:20px;border:1px solid var(--trait);background:var(--carte);display:flex;flex-direction:column}
.xn-d-an{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:2.3rem;line-height:1;color:var(--or)}
.xn-d-j{margin-top:4px;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:#7f9993}
.xn-d p{margin:12px 0 0;font-size:.93rem;line-height:1.5}
.xn-d-n{margin-top:auto;padding-top:14px;font-size:.7rem;color:#7f9993;font-variant-numeric:tabular-nums}
.xn-d.fin{border-color:rgba(199,172,115,.6);background:linear-gradient(160deg,#1B3732,#11221F)}
.xn-d-img{flex:none;width:76%;max-width:300px;scroll-snap-align:center;border-radius:20px;overflow:hidden;border:1px solid var(--trait)}.xn-d-img img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(.2)}
.xn-cit{margin:0;padding:28px 18px;text-align:center;border-top:1px solid var(--trait);border-bottom:1px solid var(--trait)}
.xn-cit q{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:2.1rem;line-height:1.2;color:#F6F1E4;quotes:"« " " »"}
.xn-cit small{display:block;margin-top:14px;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--or)}
.xn-kh{list-style:none;margin:0;padding:0}
.xn-kh li a{display:flex;align-items:center;gap:14px;padding:12px 0;text-decoration:none;color:inherit;border-bottom:1px solid var(--ligne)}
.xn-kh li:last-child a{border-bottom:0}
.xn-kh-n{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(199,172,115,.5);color:var(--or);font-size:.85rem;font-weight:600}
.xn-kh li:last-child .xn-kh-n{background:linear-gradient(180deg,#D6C296,#B99A55);color:#11221F;border:0}
.xn-kh-m{flex:1;min-width:0}.xn-kh-m b{display:block;font-size:.93rem;line-height:1.3}.xn-kh-m small{display:block;font-size:.8rem;color:var(--doux);font-variant-numeric:tabular-nums}
.xn-xs{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.xn-x{display:flex;flex-direction:column;justify-content:space-between;min-height:118px;padding:14px;border-radius:18px;border:1px solid var(--trait);background:var(--carte);text-decoration:none;color:inherit}
.xn-x-ar{font-family:"AAL Maghribi","Scheherazade New",serif;direction:rtl;font-size:1.15rem;line-height:1.6;color:#EFE2BF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xn-x b{display:block;font-size:.9rem;margin-top:8px}.xn-x small{display:block;font-size:.75rem;color:var(--doux)}
.xn-x.dah{grid-column:1/-1;border-color:rgba(199,172,115,.6);background:linear-gradient(120deg,#1B3732,#11221F)}
.xn-lim{display:flex;align-items:center;gap:14px;margin-top:10px;padding:16px;border-radius:18px;border:1px dashed rgba(199,172,115,.55);background:transparent;color:inherit;width:100%;font-family:inherit;text-align:left;cursor:pointer}
.xn-lim-n{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:1.25rem;color:var(--or);border:1px solid rgba(199,172,115,.55)}
.xn-lim b{display:block;font-size:.95rem}.xn-lim small{display:block;font-size:.8rem;color:var(--doux)}
.xn-l{display:flex;gap:12px;align-items:flex-start}.xn-l+.xn-l{margin-top:14px;padding-top:14px;border-top:1px solid var(--ligne)}
.xn-l .pic{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(199,172,115,.45);color:var(--or)}
.xn-l b{display:block;font-size:.95rem}.xn-l small{display:block;color:var(--doux);font-size:.84rem}
.xn-src{margin-top:12px;font-size:.72rem;color:#7f9993}
.xn-vis{display:block;width:100%;max-width:340px;margin:0 auto;border-radius:18px;border:1px solid var(--trait)}
.xn-vis-b{display:flex;justify-content:center;margin-top:12px}
.xn-fin{padding:44px 0 8px;text-align:center}.xn-fin b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:1.5rem;font-weight:500;color:#E3D3AA}.xn-fin small{display:block;margin-top:6px;font-size:.78rem;color:#7f9993}
.xn-essai{position:relative;z-index:2;margin:10px 0 0;padding:8px 12px;border-radius:12px;background:rgba(199,172,115,.12);color:var(--or);font-size:.78rem;text-align:center}
.xn-mini{margin:14px 0 0;font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;color:#7f9993;text-align:center}
.xn-acc{position:relative;display:block;margin-top:12px;border-radius:22px;overflow:hidden;border:1px solid rgba(199,172,115,.5);text-decoration:none;color:#fff;min-height:200px;background:#0C1816}
.xn-acc img{position:absolute;right:0;top:0;height:100%;width:62%;object-fit:cover;object-position:50% 20%;filter:grayscale(1) brightness(.9)}
.xn-acc::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0C1816 38%,rgba(12,24,22,.55) 62%,rgba(12,24,22,.1) 100%)}
.xn-acc-t{position:relative;z-index:1;padding:18px 18px 16px;max-width:62%;display:flex;flex-direction:column;min-height:200px;box-sizing:border-box}
.xn-acc-100{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:3.4rem;line-height:.9;background:linear-gradient(180deg,#EFE2BF,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent}
.xn-acc-t b{display:block;margin-top:6px;font-size:1.02rem;line-height:1.25}
.xn-acc-t small{display:block;margin-top:2px;font-size:.78rem;color:var(--doux)}
.xn-acc-j{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:linear-gradient(180deg,#D6C296,#B99A55);color:#11221F;font-weight:700;font-size:.85rem}
.xn-rv{opacity:0;transform:translateY(18px);transition:opacity .8s ease,transform .8s ease}.xn-rv.vu{opacity:1;transform:none}
.xr-acc{margin-top:14px}
.xr-h{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:8px}.xr-h b{display:block;margin-top:2px;font-family:"Cormorant Garamond",Georgia,serif;font-size:1.55rem;font-weight:600;line-height:1.1;color:#F6F1E4}.xr-h a{flex:none;display:inline-flex;align-items:center;gap:4px;color:var(--or);font-size:.8rem;font-weight:600;text-decoration:none}
.xr-rail{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 20px 6px;margin:0 -20px;scrollbar-width:none;scroll-padding:0 20px}.xr-rail::-webkit-scrollbar{display:none}
.xr-c{position:relative;flex:none;width:72%;max-width:300px;aspect-ratio:2/1;border-radius:20px;overflow:hidden;border:1px solid var(--trait);padding:0;background:#0C1816;color:#fff;text-align:left;font-family:inherit;cursor:pointer;scroll-snap-align:start}
.xr-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05) brightness(.9);transition:transform .6s ease}.xr-c:active img{transform:scale(1.04)}
.xr-c::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,21,19,0) 25%,rgba(10,21,19,.95) 100%)}
.xr-c.cv{border-color:rgba(199,172,115,.6)}.xr-c.cv::after{background:linear-gradient(90deg,#0C1816 30%,rgba(12,24,22,.35) 75%,rgba(12,24,22,.1))}.xr-c.cv img{left:auto;right:0;width:64%}
.xr-ct{position:absolute;z-index:1;left:14px;right:14px;bottom:11px;display:flex;flex-direction:column}
.xr-c.cv .xr-ct{top:12px;right:38%;justify-content:flex-end}
.xr-ct b{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.25rem;font-weight:600;line-height:1.08;letter-spacing:.005em}.xr-ct small{margin-top:3px;font-size:.76rem;color:var(--or)}
.xr-an{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:2rem;line-height:.9;color:#E3D3AA;background:linear-gradient(180deg,#F1E5C4,#A48646);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:3px}
.xr-100{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:2.5rem;line-height:.85;background:linear-gradient(180deg,#EFE2BF,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent;margin-bottom:6px}
.xr-n{position:absolute;z-index:1;top:10px;right:12px;font-size:.68rem;color:rgba(246,247,247,.75);font-variant-numeric:tabular-nums}
.xr-ov{position:fixed;inset:0;z-index:9999;background:#0C1816;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:0;outline:0}
.xr-top{position:absolute;z-index:3;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 0;padding-bottom:26px;background:linear-gradient(180deg,rgba(12,24,22,.88),rgba(12,24,22,.5) 60%,rgba(12,24,22,0))}
.xr-seg{display:flex;gap:4px}.xr-seg i{flex:1;height:2px;border-radius:2px;background:rgba(255,255,255,.22);overflow:hidden}.xr-seg i b{display:block;height:100%;width:0;background:#E3D3AA;transition:width .35s ease}.xr-seg i.vu b{width:100%}
.xr-bar{display:flex;align-items:center;justify-content:space-between;padding:8px 0 6px}.xr-ey{font-size:.6rem;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:var(--or)}
.xr-x{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(12,24,22,.45);color:#fff;display:grid;place-items:center;font-size:1.3rem;cursor:pointer}
.xr-pistes{flex:1;width:100%;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior:contain}.xr-pistes::-webkit-scrollbar{display:none}
.xr-p{flex:none;width:100%;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow-y:auto;position:relative}
.xr-img{position:relative;height:56vh;height:56svh;overflow:hidden}.xr-img img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.06) brightness(.92)}
.xr-img::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,24,22,.1) 50%,#0C1816 100%)}
.xr-t{position:relative;max-width:560px;margin:-64px auto 0;padding:0 24px 110px}
.xr-a{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:4rem;line-height:1;background:linear-gradient(180deg,#EFE2BF,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent}
.xr-big{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:5.4rem;line-height:.9;background:linear-gradient(180deg,#EFE2BF,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent}.xr-at{display:block;font-size:.7rem;letter-spacing:.5em;text-transform:uppercase;color:var(--or);margin:4px 0 0 .2em}
.xr-j{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:.66rem;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:var(--or)}.xr-j::before{content:"";width:22px;height:1px;background:rgba(199,172,115,.7)}
.xr-t h2{margin:10px 0 0;font-family:"Cormorant Garamond",Georgia,serif;font-size:2.2rem;font-weight:600;line-height:1.08;color:#F6F1E4}
.xr-t p{margin:14px 0 0;font-size:.98rem;font-weight:300;line-height:1.7;color:var(--pale)}
.xr-l{display:inline-flex;align-items:center;gap:6px;margin-top:18px;padding:10px 16px;border-radius:999px;border:1px solid rgba(199,172,115,.55);background:transparent;color:var(--or);font-family:inherit;font-size:.88rem;font-weight:600;text-decoration:none;cursor:pointer}
.xr-t>*{opacity:0;transform:translateY(12px);transition:opacity .7s ease,transform .7s ease}.xr-p.on .xr-t>*{opacity:1;transform:none}.xr-p.on .xr-t>*:nth-child(2){transition-delay:.08s}.xr-p.on .xr-t>*:nth-child(3){transition-delay:.16s}.xr-p.on .xr-t>*:nth-child(4){transition-delay:.24s}.xr-p.on .xr-t>*:nth-child(n+5){transition-delay:.32s}
.xr-p .xr-img img{transform:scale(1.06);transition:transform 6s ease-out}.xr-p.on .xr-img img{transform:scale(1)}
.xr-nav{position:absolute;z-index:3;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;padding:14px 18px calc(env(safe-area-inset-bottom,0px) + 16px);background:linear-gradient(0deg,#0C1816 55%,rgba(12,24,22,0))}
.xr-b{width:46px;height:46px;border-radius:50%;border:1px solid rgba(199,172,115,.5);background:rgba(20,41,38,.9);color:var(--or);display:grid;place-items:center;cursor:pointer}.xr-b:disabled{opacity:.3}
.xr-cpt{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.1rem;font-weight:500;color:#E3D3AA;font-variant-numeric:lining-nums;letter-spacing:.12em}
@media (min-width:900px){.xr-p{display:grid;grid-template-columns:1fr 1fr;align-items:center}.xr-img{height:100vh}.xr-t{margin:0;padding:40px}}
.xn-her-i{margin:-4px 0 16px;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:1.35rem;line-height:1.3;color:#E3D3AA}
.xn-par{position:relative;display:block;width:100%;aspect-ratio:16/10;border-radius:22px;overflow:hidden;border:1px solid rgba(199,172,115,.5);padding:0;background:#060F0D;color:#F6F1E4;text-align:left;font-family:inherit;cursor:pointer;perspective:600px}.xn-par img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 38%;filter:grayscale(1) contrast(1.08) brightness(.75);transform:scale(1.08);animation:xnParZ 14s ease-in-out infinite alternate}.xn-par::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,15,13,.1) 20%,rgba(6,15,13,.94) 100%)}.xn-par-t{position:absolute;left:20px;right:20px;bottom:18px;z-index:1;display:flex;flex-direction:column;gap:6px}.xn-par-t small{font-size:.66rem;letter-spacing:.26em;text-transform:uppercase;color:#C7AC73}.xn-par-t b{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:1.7rem;line-height:1.05}.xn-par-t em{font-style:normal;display:inline-flex;align-items:center;gap:4px;font-size:.82rem;font-weight:300;color:#D6E0DD}@keyframes xnParZ{from{transform:scale(1.08) translate3d(0,0,0)}to{transform:scale(1.18) translate3d(0,-3%,0)}}@media (prefers-reduced-motion:reduce){.xn-par img{animation:none}}
.xn-her{display:grid;gap:10px}
.xn-hc{padding:18px;border-radius:20px;border:1px solid var(--trait);background:var(--carte)}
.xn-hc-a{display:block;font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;color:var(--or)}
.xn-hc-n{display:block;margin-top:8px;letter-spacing:.01em;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-variant-numeric:lining-nums;font-size:2.9rem;line-height:1;background:linear-gradient(180deg,#EFE2BF,#B99A55);-webkit-background-clip:text;background-clip:text;color:transparent}
.xn-hc p{margin:10px 0 0;font-size:.93rem;font-weight:300;line-height:1.6;color:var(--pale)}
.xn-hc small{display:block;margin-top:10px;font-size:.7rem;color:#7f9993}.xn-hc small b{color:var(--or);font-weight:600;letter-spacing:.04em}.xn-hc-n.lg{font-size:2.3rem}
.xn-hc-l{display:inline-flex;align-items:center;gap:4px;margin-top:12px;color:var(--or);font-size:.85rem;font-weight:600;text-decoration:none}
@media (prefers-reduced-motion:reduce){.xn-hero img,.xn-fl{animation:none}.xn-rv{opacity:1;transform:none;transition:none}}`;
  if (!document.getElementById("fnt-xarnu")) { const l = document.createElement("link"); l.id = "fnt-xarnu"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Poppins:wght@300&display=swap"; document.head.appendChild(l); }
  if (!document.getElementById("css-xarnu")) { const s = document.createElement("style"); s.id = "css-xarnu"; s.textContent = css; document.head.appendChild(s); }

  const ic = (n, t) => (typeof ico === "function" ? ico(n, t || 17) : "");
  const chv = () => (typeof chev === "function" ? chev() : "→");
  const e_ = (s) => (typeof esc === "function" ? esc(s) : String(s));


  /* L'héritage : chaque chiffre avec sa source (vérifiés le 01/01/2027) */
  const VIE = [
    ["1895 · 1927", "32 ans", "d'exils et de résidences surveillées. Face à la colonisation, il n'a jamais pris les armes : il a résisté par la foi, la patience et l'écriture.", "Dates : Le Soleil, SenePlus"],
    ["1895 · 1902", "7 ans", "d'exil au Gabon, du 21 septembre 1895 au 11 novembre 1902, à Mayumba puis à Lambaréné. Il signe la décision du Conseil privé par la sourate al-Ikhlas.", "Le Soleil · Moustapha Samb, Éditions UCAD"],
    ["1903 · 1907", "4 ans", "en Mauritanie, à Sarsara, auprès de Cheikh Sidiya, de juin 1903 à avril 1907.", "Le Soleil · SenePlus"],
    ["1907 · 1927", "20 ans", "en résidence surveillée : quatre ans et demi à Thiéyène, dans le Djolof, puis quinze ans à Diourbel, jusqu'à son rappel à Dieu. Jamais libéré, il y prie, médite et écrit.", "Le Soleil · Moustapha Samb, Éditions UCAD"],
    ["1868 · 1927", "7 tonnes", "et demie d'écrits, selon la tradition. Personne ne les a jamais pesés : Serigne Fallou disait que sept dromadaires auraient peine à les porter. Du premier poème, Sindid, en 1868, au dernier, en 1927.", "« Les écrits du Cheikh et la littérature mouride d'expression arabe », chap. 20", 1],
  ];
  const HER = [
    ["18 Safar", "6 583 278", "personnes au Grand Magal de Touba en 2025. Le Magal commémore son départ en exil, le 18 Safar : l'épreuve est devenue une fête.", "Comité d'organisation du Grand Magal"],
    ["Ses xassidas", "Chaque jour", "ses xassidas sont chantées par les kourels des dahiras, à Touba, à Dakar et dans la diaspora. Ses vers sont devenus la voix de sa communauté.", "MaraXib en rassemble 111, à lire et à écouter", 2],
    ["1888 · 2023", "1 359 757", "habitants dans le département de Mbacké, où se trouve Touba : le plus peuplé du Sénégal. En 1888, c'était une forêt du Baol.", "ANSD, recensement 2023, résultats provisoires"],
    ["2019", "30 000", "fidèles à Massalikul Jinaan, à Dakar. La mosquée porte le nom d'un de ses livres : Masâlik al-Jinân, « les itinéraires du Paradis ».", "VOA, septembre 2019"],
    ["1977", "Ses manuscrits", "sont gardés à la Bibliothèque Cheikhoul Khadim, à Touba, construite par Serigne Abdoul Ahad : Corans, xassidas, lettres, dont des textes encore inédits.", "Le Soleil"],
    ["2027", "28 pays", "et plus, sur les cinq continents, célèbrent le centenaire.", "Le Soleil, décembre 2026"],
  ];
  window.xnVaH = function () { const va = () => { const e = document.getElementById("xnHer"); if (e) { e.classList.add("vu"); e.scrollIntoView({ behavior: "smooth", block: "start" }); } }; if (document.getElementById("xnHer")) setTimeout(va, 80); else { location.hash = PAGE_H; setTimeout(va, 700); } };
  const KH = [["Serigne Mouhamadou Moustapha Mbacké", "1927 – 1945"], ["Serigne Fallou Mbacké", "1945 – 1968"], ["Serigne Abdoul Ahad Mbacké", "1968 – 1989"], ["Serigne Abdou Khadre Mbacké", "1989 – 1990"], ["Serigne Saliou Mbacké", "1990 – 2007"], ["Serigne Mouhamadou Lamine Bara Mbacké", "2007 – 2010"], ["Serigne Sidy Moukhtar Mbacké", "2010 – 2018"], ["Serigne Mountakha Mbacké", "depuis 2018"]];
  const XS = [["jalibatul-maraghibi", "Jalibatul Maraghibi", "Turu Dahira bi", 1], ["matlabul-fawzayni", "Matlabul Fawzayni", ""], ["matlabushiffa", "Matlabushiffa", ""], ["jazbu", "Jazbu", ""], ["mafatihul-jinan", "Mafatihul Jinan", ""]];
  const xAr = (id) => { try { const x = KHASSAIDES.find((k) => k.id === id); return x ? x.a : ""; } catch (e) { return ""; } };


  /* Le récit de sa vie et de son œuvre : textes repris de l'appli (MOURID / SAVIEZ, sources Alain Juillet et presse sénégalaise).
     Chaque chapitre : image, cadrage, année, jour, titre, paragraphes, lien éventuel. */
  const CH = [
    { i: PHOTO, o: "50% 45%", a: "1927 – 2027", t: "Cheikhul Khadim", p: ["Il y a cent ans, le 19 juillet 1927, Serigne Touba était rappelé à Dieu à Diourbel.", "Voici sa vie et son œuvre."], c: 1 },
    { i: PX(3), o: "50% 12%", a: "1853", j: "vers", t: "Sa naissance", p: ["Il naît à Mbacké Baol, village fondé par son arrière-grand-père Maharame. De son nom Mouhammad ibn Habiballâh, il est surnommé Khadimou Rassoul, « le serviteur du Prophète ».", "Son père, Mame Mor Anta Saly, est un érudit ; sa mère, Mame Diarra Bousso, est surnommée Diaratoullah, « la proche d'Allah ». Elle repose à Porokhane."] },
    { i: "assets/kaggu/bibliotheque.jpg", o: "50% 40%", a: "Jàng", t: "Ses études", p: ["Il apprend le Coran auprès de son père, aidé de Serigne Mbacké Ndoumbé et de Serigne Mouhamadou Bousso."] },
    { i: PX(1), o: "50% 10%", a: "1883", j: "Mbacké Cayor", t: "Le pacte", p: ["Après la disparition de son père, il fait le pacte de servir le Prophète ﷺ : c'est la naissance du mouridisme.", "Il annonce à ses élèves que ceux qui veulent seulement le savoir des livres peuvent aller dans d'autres écoles, et que ceux qui cherchent Dieu peuvent rester avec lui. Ceux qui restent et lui font allégeance sont les premiers mourides."] },
    { i: "assets/xarnu/photos/cif.webp", o: "50% 25%", a: "1884", j: "vers · 20 Ramadan", t: "Mame Cheikh Ibrahima Fall", p: ["Il rencontre Cheikh Ahmadou Bamba à Mbacké Cayor et lui fait allégeance, pour la seule satisfaction d'Allah, sans rien attendre en retour.", "Par sa soumission totale, il a montré aux gens qui était Serigne Touba."] },
    { i: "assets/histoire/touba_mosquee.webp", o: "50% 40%", a: "1888", t: "Touba", p: ["Il fonde Touba dans une forêt du Baol où ne venaient boire que les bêtes sauvages. Il y veut une cité et une mosquée pour l'adoration de Dieu.", "Le nom « Touba » signifie la félicité ; selon la tradition, c'est aussi le nom d'un arbre du Paradis."] },
    { i: ST, o: "50% 42%", a: "1895", j: "21 septembre", t: "L'exil au Gabon", p: ["Le 10 août, l'administration coloniale le fait arrêter à Djéwol. Le 21 septembre, il part en exil pour le Gabon. Le Grand Magal du 18 Safar commémore ce départ.", "Face à la colonisation, il n'a jamais pris les armes : il a résisté par la foi, la patience et l'écriture."] },
    { i: PX(2), o: "50% 10%", a: "1903", j: "Saint-Louis", t: "« Je suis le captif d'Allah »", p: ["De retour au Sénégal le 11 novembre 1902, il est convoqué à Saint-Louis par le gouverneur. Sa réponse : « Je suis le captif d'Allah. »", "Le 19 juin 1903, il part pour un second exil, en Mauritanie, auprès de Cheikh Sidiya. Sa renommée s'étend jusqu'au Hedjaz."] },
    { i: "assets/histoire/st_disciples.webp", o: "50% 20%", a: "1912", j: "13 janvier", t: "Diourbel", p: ["Après Thiéyène, il n'est pas libéré : l'administration coloniale le place en résidence surveillée à Diourbel, à Keur Gou Mak, jusqu'à son rappel à Dieu. Sous surveillance, il y passe quinze ans à prier, méditer et écrire.", "À la foule qui l'acclame, il rappelle qu'il n'est qu'un serviteur de Dieu et du Prophète ﷺ."] },
    { i: PX(6), o: "50% 35%", a: "Xassidas", t: "Son œuvre", p: ["Ses écrits sont innombrables : sept tonnes et demie, selon la tradition, que personne n'a jamais pesées. Son frère, Serigne Massamba Mbacké, les a transcrits pour qu'ils soient chantés : ce sont les xassidas.", "Sa voie repose sur le savoir, l'éducation de l'âme, le travail, la khidma et l'adoration."], l: ["#les-xassidas", "Def sa drouss", "ongletX='drous'"] },
    { i: ST, o: "50% 18%", a: "1927", j: "19 juillet", t: "Son rappel à Dieu", p: ["En novembre 1925, il demande l'autorisation de bâtir la grande mosquée de Touba.", "Le 19 juillet 1927, il est rappelé à Dieu à Diourbel, toujours en résidence surveillée, puis inhumé à Touba, à côté de l'emplacement de la mosquée."] },
    { i: PX(5), o: "50% 50%", a: "1963", j: "7 juin", t: "La grande mosquée", p: ["Son fils aîné, Serigne Mouhamadou Moustapha Mbacké, en pose la première pierre le 4 mars 1932. Serigne Fallou l'inaugure le 7 juin 1963.", "En 1949, Serigne Fallou demande à tous les mourides de se réunir à Touba pour le 18 Safar : c'est la naissance du Grand Magal."] },
    { i: "assets/khalifes/mountakha_1.webp", o: "50% 22%", a: "8", j: "khalifa", t: "Ses khalifes", p: ["Depuis 1927, huit khalifes généraux ont guidé les mourides : d'abord ses fils, puis ses petits-fils.", "Depuis le 10 janvier 2018 : Serigne Mountakha Mbacké."], l: ["#mouridisme-khalifes", "Les 8 khalifes", ""] },
    { i: "assets/histoire/touba_mosquee2.webp", o: "50% 50%", a: "Ndono", j: "ce qui est resté", t: "L'héritage", p: ["Son départ en exil est devenu une fête : 6 583 278 personnes au Grand Magal de 2025 (comité d'organisation). Chaque jour, ses xassidas sont chantées par les kourels des dahiras.", "Touba, forêt du Baol en 1888, est au cœur du département le plus peuplé du Sénégal (ANSD, 2023). Ses manuscrits sont gardés à la Bibliothèque Cheikhoul Khadim."], l: ["#xarnu-heritage", "L'héritage en chiffres", "xnVaH()"] },
    { i: "assets/histoire/lamp_fall.webp", o: "50% 30%", a: "2027", j: "Le centenaire", t: "Cent ans après", p: ["Toute l'année 2027, les mourides célèbrent le centenaire de son rappel à Dieu, au Sénégal et dans plus de 28 pays.", "§J"], l: ["#xarnu", "Le centenaire", ""], c: 2 },
  ];
  const chTxt = (x) => x === "§J" ? (jRest() > 0 ? `Encore ${jRest()} jours avant le 19 juillet 2027, cent ans jour pour jour.` : "Cent ans jour pour jour.") : x;

  function rail(id) {
    return `<div class="xr-rail" id="${id}">${CH.map((c, k) => `<button type="button" class="xr-c${c.c === 1 ? " cv" : ""}" onclick="${c.c === 1 ? "xnPar()" : `xnRecit(${k})`}" aria-label="${e_(c.t)}"><img src="${c.i}" alt="" loading="lazy" style="object-position:${c.o}"><span class="xr-ct">${c.c === 1 ? `<span class="xr-100">100</span><b>Dundinu Serigne Touba</b><small>${CH.length - 1} chapitres · ${jRest() > 0 ? "J-" + jRest() : "1927 – 2027"}</small>` : `<span class="xr-an">${c.a}</span><b>${e_(c.t)}</b>`}</span><span class="xr-n">${k ? k + " / " + (CH.length - 1) : ""}</span></button>`).join("")}</div>`;
  }
  window.xnRail = rail;

  /* Parcours 3D : chargé seulement à l'ouverture */
  window.xnPar = function () {
    if (window.xnParcours) return window.xnParcours();
    const sc = document.createElement("script"); sc.src = "assets/xarnu/parcours.js?v=10"; sc.onload = () => window.xnParcours && window.xnParcours(); document.head.appendChild(sc);
  };
  window.xnRecit = function (k) {
    fermeR();
    const m = document.createElement("div"); m.className = "modale xr-ov"; m.id = "xrOv"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Dundinu Serigne Touba");
    m.innerHTML = `<div class="xr-top"><div class="xr-seg">${CH.map(() => "<i><b></b></i>").join("")}</div><div class="xr-bar"><span class="xr-ey">Centenaire de Serigne Touba</span><button type="button" class="xr-x" aria-label="Fermer" onclick="history.back()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>
     <div class="xr-pistes" id="xrP">${CH.map((c, n) => `<section class="xr-p${c.c ? " cv" + c.c : ""}" aria-label="${e_(c.t)}"><div class="xr-img"><img src="${c.i}" alt="" ${n === k ? "" : 'loading="lazy"'} style="object-position:${c.o}"></div>
       <div class="xr-t">${c.c === 1 ? `<span class="xr-big">100</span><span class="xr-at">at</span>` : `<span class="xr-a">${c.a}</span>`}${c.j ? `<span class="xr-j">${e_(c.j)}</span>` : ""}<h2>${e_(c.t)}</h2>${c.p.map((x) => `<p>${e_(chTxt(x))}</p>`).join("")}
       ${c.l ? `<a class="xr-l" href="${c.l[0] === "#xarnu-heritage" ? "javascript:void 0" : c.l[0]}" onclick="${c.l[2] ? c.l[2] + ";" : ""}fermeR(true)">${e_(c.l[1])} ${chv()}</a>` : ""}${n === 0 ? `<button type="button" class="xr-l" onclick="xrVa(1)">Tàmbali ${chv()}</button>` : ""}</div></section>`).join("")}</div>
     <div class="xr-nav"><button type="button" class="xr-b" aria-label="Précédent" onclick="xrVa(-1)">${ic("gauche", 20)}</button><span class="xr-cpt" id="xrC"></span><button type="button" class="xr-b" aria-label="Suivant" onclick="xrVa(1)">${ic("droite", 20)}</button></div>`;
    document.body.appendChild(m); document.body.classList.add("verrou");
    try { history.pushState({ xr: 1 }, ""); } catch (e) {}
    const P = m.querySelector("#xrP");
    P.scrollLeft = k * P.clientWidth; xrMaj(k);
    let t = 0; P.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => xrMaj(Math.round(P.scrollLeft / P.clientWidth)), 60); }, { passive: true });
    m.addEventListener("keydown", (ev) => { if (ev.key === "ArrowRight") xrVa(1); else if (ev.key === "ArrowLeft") xrVa(-1); });
    m.tabIndex = -1; m.focus();
  };
  function xrMaj(k) {
    const m = document.getElementById("xrOv"); if (!m) return; m.dataset.k = k;
    m.querySelectorAll(".xr-seg i").forEach((x, n) => x.classList.toggle("vu", n <= k));
    m.querySelectorAll(".xr-p").forEach((x, n) => x.classList.toggle("on", n === k));
    const c = m.querySelector("#xrC"); if (c) c.textContent = k ? String(k).padStart(2, "0") + "  ·  " + String(CH.length - 1).padStart(2, "0") : "";
    m.querySelectorAll(".xr-b")[0].disabled = k <= 0; m.querySelectorAll(".xr-b")[1].disabled = k >= CH.length - 1;
  }
  window.xrVa = function (d) { const P = document.getElementById("xrP"); if (!P) return; const k = Math.max(0, Math.min(CH.length - 1, Math.round(P.scrollLeft / P.clientWidth) + d)); P.scrollTo({ left: k * P.clientWidth, behavior: "smooth" }); xrMaj(k); };
  function fermeR(nav) { const m = document.getElementById("xrOv"); if (!m) return; m.remove(); if (!document.querySelector(".modale")) document.body.classList.remove("verrou"); if (nav && history.state && history.state.xr) { try { history.replaceState(null, ""); } catch (e) {} } }
  window.fermeR = fermeR;
  window.addEventListener("popstate", () => { if (document.getElementById("xrOv")) fermeR(); });

  /* Grande carte de l'accueil, en tête de « À ne pas manquer » */
  window.blocXarnu = function () {
    if (jRest() < -200) return "";
    return `<section class="xr-acc"><div class="xr-h"><span><span class="xn-ey" style="letter-spacing:.24em">Centenaire de Serigne Touba</span><b>Dundinu Serigne Touba</b></span><a href="#xarnu">Voir ${chv()}</a></div>${rail("xrAcc")}</section>`;
  };

  function maj() {
    const e = document.getElementById("xnReb"); if (!e) return;
    const r = Math.max(0, FIN - Date.now()), v = [Math.floor(r / 864e5), Math.floor(r % 864e5 / 36e5), Math.floor(r % 36e5 / 6e4), Math.floor(r % 6e4 / 1e3)];
    e.querySelectorAll("b").forEach((b, i) => { b.textContent = i ? String(v[i]).padStart(2, "0") : v[i]; });
  }
  setInterval(maj, 1000);

  function compte(el) { /* le 100 qui monte, une seule fois */
    if (!el || el.dataset.ok) return; el.dataset.ok = 1;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = "100"; return; }
    const t0 = performance.now(), d = 1600;
    const pas = (t) => { const k = Math.min(1, (t - t0) / d), v = Math.round(100 * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  }

  async function beuyit() {
    const b = document.getElementById("xnBayt"); if (!b) return;
    try {
      const d = await (await fetch("assets/xassidas/52.json")).json(), B = d.b[0];
      b.innerHTML = `<div class="xn-bayt-ar" lang="ar" dir="rtl">${B.a.map((h) => `<span>${e_(h)}</span>`).join("")}</div>
       <p class="xn-bayt-tr">${e_(B.tr.join(" · "))}</p>${B.fr ? `<p class="xn-bayt-fr">${e_(B.fr)}</p>` : ""}
       <a class="xn-bayt-src" href="#xassida-jalibatul-maraghibi">Jalibatul Maraghibi · beuyit 1</a>`;
    } catch (e) { b.innerHTML = ""; }
  }

  function apparait() {
    const L = document.querySelectorAll(".xn-rv:not(.vu)"); if (!L.length) return;
    if (!("IntersectionObserver" in window)) { L.forEach((x) => x.classList.add("vu")); return; }
    const o = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("vu"); o.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    L.forEach((x) => o.observe(x));
  }

  /* Visuel à partager (statut) : 1080 × 1350 */
  let IMG = null;
  const charge = (u) => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = u; });
  async function dessine() {
    const cv = document.getElementById("xnCv"); if (!cv) return;
    const W = 1080, H = 1350, c = cv.getContext("2d"); cv.width = W; cv.height = H;
    try { IMG = IMG || await charge(PHOTO); } catch (e) {}
    try { await document.fonts.load("600 250px 'Cormorant Garamond'"); await document.fonts.load("500 28px Poppins"); } catch (e) {}
    c.fillStyle = "#0C1816"; c.fillRect(0, 0, W, H);
    if (IMG) {
      const s = Math.max(W / IMG.width, (H * .78) / IMG.height), w = IMG.width * s, h = IMG.height * s;
      c.save(); c.filter = "grayscale(1) contrast(1.05) brightness(.92)"; c.drawImage(IMG, (W - w) / 2, -h * .02, w, h); c.restore();
    }
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "rgba(12,24,22,.25)"); g.addColorStop(.35, "rgba(12,24,22,0)"); g.addColorStop(.58, "rgba(12,24,22,.7)"); g.addColorStop(.76, "#0C1816"); g.addColorStop(1, "#0C1816");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = "center";
    c.fillStyle = "#C7AC73"; c.font = "500 30px Poppins, sans-serif"; c.letterSpacing = "7px"; c.fillText("CENTENAIRE DE SERIGNE TOUBA", W / 2, 820); c.letterSpacing = "0px";
    const gd = c.createLinearGradient(0, 850, 0, 1060); gd.addColorStop(0, "#EFE2BF"); gd.addColorStop(.55, "#C7AC73"); gd.addColorStop(1, "#9F8141");
    c.fillStyle = gd; c.font = "600 250px 'Cormorant Garamond', Georgia, serif"; c.fillText("100", W / 2, 1040);
    c.fillStyle = "#C7AC73"; c.font = "500 28px Poppins, sans-serif"; c.fillText("A T", W / 2, 1090);
    c.fillStyle = "#F6F1E4"; c.font = "600 76px 'Cormorant Garamond', Georgia, serif"; c.fillText("Cheikhul Khadim", W / 2, 1172);
    c.fillStyle = "#E3D3AA"; c.font = "500 40px 'Cormorant Garamond', Georgia, serif"; c.fillText("1927  —  2027", W / 2, 1228);
    const j = jRest();
    if (j > 0) { const t = "J-" + j, tw = c.measureText(t).width; c.font = "800 40px Poppins, sans-serif"; const bw = c.measureText(t).width + 56;
      c.fillStyle = "#C7AC73"; if (c.roundRect) { c.beginPath(); c.roundRect((W - bw) / 2, 60, bw, 66, 33); c.fill(); } else c.fillRect((W - bw) / 2, 60, bw, 66);
      c.fillStyle = "#11221F"; c.fillText(t, W / 2, 107); void tw; }
    c.fillStyle = "rgba(246,247,247,.55)"; c.font = "400 24px Poppins, sans-serif"; c.fillText("Dahira Jalibatoul Marahib · MaraXib Digital", W / 2, 1305);
  }
  window.xnVis = async function (m, b) { const cv = document.getElementById("xnCv"); if (!cv) return; await dessine(); if (typeof cvAct === "function") cvAct(cv, "xarnu-bi-serigne-touba.png", m, b); };
  window.xnLim = function () { if (typeof drAjout !== "function") return; DR_AJ = 100; drAjout(); };

  function page(apercu) {
    setTimeout(() => { maj(); compte(document.getElementById("xn100")); beuyit(); apparait(); dessine(); }, 30);
    const j = jRest(), pc = Math.max(0, Math.min(100, Math.round((Date.now() - DEBUT) / (FIN - DEBUT) * 100)));
    const avantLance = Date.now() < LANCE + 6 * 36e5;
    return `${apercu ? `<div class="wrap etroit"><p class="xn-essai">Aperçu · pas encore en ligne</p><p class="xn-mini">Sur l'accueil</p>${blocXarnu()}<p class="xn-mini" style="margin:22px 0 10px">La page</p></div>` : ""}
 <section class="xn-plein xn-hero">
  <img src="${PHOTO}" alt="Cheikh Ahmadou Bamba, Serigne Touba" fetchpriority="high">
  <div class="xn-hero-t">
   <span class="xn-ey"><i></i>Centenaire de Serigne Touba<i></i></span>
   <span class="xn-100" id="xn100">0</span><span class="xn-at">at</span>
   <h1 class="xn-nom">Cheikhul Khadim</h1>
   <p class="xn-sous">Serigne Touba · Khadimou Rassoul</p>
   <div class="xn-dates"><span>1927</span><i></i><span>2027</span></div>
   <svg class="xn-fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
  </div>
 </section>
 <div class="wrap etroit">
  <section class="xn-sec xn-rv"><button type="button" class="xn-par" onclick="xnPar()">
   <img src="${PHOTO}" alt="" loading="lazy"><span class="xn-par-t"><small>Parcours · 1853 – 2027</small><b>Remonte sa vie, date après date</b><em>Du doigt, avance dans le temps ${chv()}</em></span>
  </button></section>

  <section class="xn-sec xn-rv"><div class="xn-carte">
   <p class="xn-reb-t">Ba <b>19 juillet 2027</b> · 100 ans jour pour jour</p>
   <div class="rebours" id="xnReb"><div><b>--</b><small>Jours</small></div><div><b>--</b><small>Heures</small></div><div><b>--</b><small>Min</small></div><div><b>--</b><small>Sec</small></div></div>
   <div class="xn-prog"><div class="xn-prog-b"><span style="width:${pc}%"></span></div><small><span>1er janvier</span><span>${pc} %</span><span>19 juillet</span></small></div>
  </div></section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">Ce qu'il a vécu</h2>
   <p class="xn-her-i">Trente-deux ans d'épreuves, une œuvre immense.</p>
   <div class="xn-her">${VIE.map(([a, n, t, src, k]) => `<article class="xn-hc${k === 1 ? " trad" : ""}"><span class="xn-hc-a">${a}</span><span class="xn-hc-n${n.length > 9 ? " lg" : ""}">${n}</span><p>${t}</p><small>${k === 1 ? "<b>Tradition orale</b> · " : ""}${src}</small>${k === 2 ? `<a class="xn-hc-l" href="#les-xassidas" onclick="ongletX='drous'">Def sa drouss ${chv()}</a>` : ""}</article>`).join("")}</div>
  </section>

  <section class="xn-sec xn-rv" id="xnHer"><h2 class="xn-h">Ndono · l'héritage</h2>
   <p class="xn-her-i">Cent ans après, ce qui est resté.</p>
   <div class="xn-her">${HER.map(([a, n, t, src, k]) => `<article class="xn-hc${k === 1 ? " trad" : ""}"><span class="xn-hc-a">${a}</span><span class="xn-hc-n${n.length > 9 ? " lg" : ""}">${n}</span><p>${t}</p><small>${k === 1 ? "<b>Tradition orale</b> · " : ""}${src}</small>${k === 2 ? `<a class="xn-hc-l" href="#les-xassidas" onclick="ongletX='drous'">Def sa drouss ${chv()}</a>` : ""}</article>`).join("")}</div>
  </section>

  <section class="xn-sec xn-rv"><div class="xn-carte xn-bayt" id="xnBayt"><p class="muted">…</p></div></section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">Dundinu Serigne Touba</h2>${rail("xrPage")}</section>

  <section class="xn-sec xn-rv"><blockquote class="xn-cit"><q>Je suis le captif d'Allah.</q><small>Sa réponse en 1903, quand le gouverneur le convoque à Saint-Louis</small></blockquote></section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">100 at · 8 khalifa</h2>
   <div class="xn-carte" style="padding:6px 18px"><ol class="xn-kh">${KH.map(([n, d], i) => `<li><a href="#lire-khalifes-${i}"><span class="xn-kh-n">${i + 1}</span><span class="xn-kh-m"><b>${n}</b><small>${d}</small></span>${chv()}</a></li>`).join("")}</ol></div>
  </section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">Drouss du centenaire</h2>
   <div class="xn-xs">${XS.map(([id, t, s, dah]) => `<a class="xn-x${dah ? " dah" : ""}" href="#xassida-${id}"><span class="xn-x-ar" lang="ar">${e_(xAr(id))}</span><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span></a>`).join("")}</div>
   <button type="button" class="xn-lim" onclick="xnLim()"><span class="xn-lim-n">100</span><span style="flex:1"><b>Sa lim bu 100</b><small>Benn xassida, 100 yoon, ba 19 juillet</small></span>${ic("plus", 20)}</button>
  </section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">Le centenaire au Sénégal et ailleurs</h2>
   <div class="xn-carte">
    ${avantLance ? `<div class="xn-l"><span class="pic">${ic("agenda")}</span><span><b>Lancement · samedi 2 janvier, 16 h</b><small>Stade Amadou Barry, Guédiawaye</small></span></div>` : ""}
    <div class="xn-l"><span class="pic">${ic("minaret")}</span><span><b>Sous le patronage de Serigne Mountakha Mbacké</b><small>Comité présidé par Serigne Abdou Aziz Mbacké Majalis</small></span></div>
    <div class="xn-l"><span class="pic">${ic("lieu")}</span><span><b>Toute l'année 2027</b><small>Colloques, expositions, Bamba Days, dans plus de 28 pays</small></span></div>
    <p class="xn-src">Source : Le Soleil</p>
   </div>
  </section>

  <section class="xn-sec xn-rv"><h2 class="xn-h">Sa statut</h2>
   <canvas id="xnCv" class="xn-vis" width="1080" height="1350" aria-label="Visuel du centenaire à partager"></canvas>
   <div class="xn-vis-b">${typeof icAct === "function" ? icAct("xnVis('dl',this)", "xnVis('pt',this)") : ""}</div>
  </section>

  <div class="xn-fin"><b>Qu'Allah agrée Cheikhul Khadim</b><small>Dahira Jalibatoul Marahib · Touba Pikine</small></div>
 </div>` + (typeof pied === "function" ? pied() : "");
  }

  PAGES["essai-xarnu"] = () => page(true);
  if (/^#essai-xarnu$/.test(location.hash) && typeof route === "function") route();
})();
