/* ===== Le Guide MaraXib (22/12/2026) =====
   Un personnage guide derrière le bouton d'aide de l'en-tête. Gratuit : aucun service d'IA, tout se fait dans le téléphone.
   - ouvre les pages sur demande écrite ou dite (micro du téléphone) ;
   - cherche dans les textes de l'appli (leçons, livres, beuyits) et montre le passage avec sa source, sans rien inventer ;
   - actions : jouer un son, ouvrir une sourate, programmer le Wird ;
   - visite guidée, aide de la page, réponses sur l'usage de l'appli ;
   - suggestions du moment (prière, Wird), « Reprendre », petit quiz après une leçon, ce qui compte aujourd'hui ;
   - lecture à voix haute (voix française du téléphone).
   Le nom n'est pas encore choisi : changer GX_NOM ci-dessous. Clés locales : gx-* (jamais djm-*). */
(function(){
"use strict";
const GX_NOM="Mara";
const GX_V="1";
const IMG={v:"assets/assistant/g-visage.webp?v="+GX_V,m:"assets/assistant/g-montre.webp?v="+GX_V,b:"assets/assistant/g-buste.webp?v="+GX_V};
const G=window;
const q$=s=>document.querySelector(s);
const E=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sA=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const gN=t=>sA(t).replace(/[’'`]/g," ").replace(/[^a-z0-9\u0600-\u06ff ]+/g," ").replace(/\s+/g," ").trim();
const nN=t=>typeof nG==="function"?nG(t):gN(t);
const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};
const lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
/* GX_ACTIF : true = guide pour tous ; false = seulement avec ?guide=essai */
const GX_ACTIF=true;
if(/[?&]guide=essai/.test(location.search))lsS("gx-essai",1);
if(!GX_ACTIF&&!lsG("gx-essai",0))return;
const icoG=(k,s)=>typeof ico==="function"?ico(k,s||20):"";
const hAct=()=>(location.hash||"#accueil").slice(1)||"accueil";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const PEUT_DIRE="speechSynthesis" in window;
const PEUT_ECOUTER=!!(window.SpeechRecognition||window.webkitSpeechRecognition);

/* ---------- Styles ---------- */
document.head.insertAdjacentHTML("beforeend",`<style id="gx-css">
#btnAide.gx-btn{padding:0;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--or,#ECC462);background:#fbfaf6 url("${IMG.v}") center 18%/118% no-repeat;box-shadow:0 0 0 3px rgba(236,196,98,.16);position:relative;overflow:visible}
#btnAide.gx-btn svg{display:none}
#btnAide.gx-btn[hidden]{display:inline-flex!important}
#btnAide.gx-btn::after{content:"";position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#3fd28b;border:2px solid #0b3533}
#btnAide.gx-btn.gx-pulse{animation:gxPulse 1.8s ease-in-out 3}
@keyframes gxPulse{0%,100%{box-shadow:0 0 0 3px rgba(236,196,98,.16)}50%{box-shadow:0 0 0 9px rgba(236,196,98,.05)}}
.gx-bulle-h{position:fixed;z-index:58;right:12px;max-width:min(78vw,300px);background:#fbfaf6;color:#0b3533;border-radius:16px;padding:10px 14px;font:600 .86rem/1.35 var(--f-ui,system-ui);box-shadow:0 10px 28px rgba(0,0,0,.35);border:1px solid rgba(236,196,98,.7);animation:gxIn .35s cubic-bezier(.2,.8,.2,1);cursor:pointer}
.gx-bulle-h::before{content:"";position:absolute;top:-7px;right:20px;width:12px;height:12px;background:#fbfaf6;border-left:1px solid rgba(236,196,98,.7);border-top:1px solid rgba(236,196,98,.7);transform:rotate(45deg)}
.gx-bulle-h small{display:block;font-weight:500;color:#3d6b66;margin-top:2px}
@keyframes gxIn{from{opacity:0;transform:translateY(-6px) scale(.96)}to{opacity:1;transform:none}}
.modale.gx-m{padding:0;align-items:flex-end;background:rgba(2,20,22,.55);z-index:70}
.gx-b{position:relative;width:100%;max-width:560px;height:min(88vh,760px);height:min(88dvh,760px);display:flex;flex-direction:column;background:linear-gradient(180deg,#0f4442,#072d2f);border-radius:26px 26px 0 0;border:1px solid rgba(236,196,98,.38);border-bottom:0;box-shadow:0 -14px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.08);color:var(--perle,#F5F8F6);animation:fbMonte .32s cubic-bezier(.2,.8,.2,1);overflow:hidden}
.gx-m.gx-plein .gx-b{height:100vh;height:100dvh;border-radius:0}
.gx-poig{display:block;width:44px;height:5px;border-radius:9px;background:rgba(255,255,255,.28);margin:8px auto 0;flex:none;border:0;padding:0}
.gx-tete{display:flex;align-items:center;gap:12px;padding:8px 14px 10px;flex:none;touch-action:none}
.gx-tete .gx-id{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.gx-tete .gx-id b{font:700 1.02rem var(--f-ui,system-ui);letter-spacing:.01em}
.gx-tete .gx-id small{font-size:.72rem;color:rgba(236,196,98,.92);letter-spacing:.08em;text-transform:uppercase}
.gx-ib{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:var(--perle,#fff);flex:none;cursor:pointer}
.gx-ib[aria-pressed="true"]{background:var(--or,#ECC462);color:#06393D;border-color:var(--or,#ECC462)}
/* Médaillon animé */
.gx-av{position:relative;width:58px;height:58px;flex:none}
.gx-av .gx-r{position:absolute;inset:0;border-radius:50%;padding:2px;background:conic-gradient(from 210deg,#f6dd96,#b98d2c,#f6dd96,#c99a35,#f6dd96)}
.gx-av .gx-i{position:absolute;inset:2.5px;border-radius:50%;overflow:hidden;background:#fbfaf6}
.gx-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s ease}
.gx-av img.gx-im{opacity:0}
.gx-av[data-ex="montre"] img.gx-iv{opacity:0}.gx-av[data-ex="montre"] img.gx-im{opacity:1}
.gx-av .gx-fx{position:absolute;inset:-8px;pointer-events:none}
.gx-av .gx-pts{position:absolute;right:-6px;top:-8px;display:none;gap:3px;background:#fbfaf6;border-radius:12px;padding:5px 7px;box-shadow:0 3px 10px rgba(0,0,0,.25)}
.gx-av .gx-pts i{width:5px;height:5px;border-radius:50%;background:#0f4442;animation:gxPt 1s infinite}
.gx-av .gx-pts i:nth-child(2){animation-delay:.15s}.gx-av .gx-pts i:nth-child(3){animation-delay:.3s}
@keyframes gxPt{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-3px);opacity:1}}
.gx-av[data-ex="reflechit"] .gx-pts{display:flex}
.gx-av[data-ex="reflechit"] .gx-i{animation:gxPense 2.4s ease-in-out infinite}
@keyframes gxPense{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg) translateY(1px)}}
.gx-av[data-ex="salue"] .gx-i{animation:gxSalue 1.6s ease-in-out 2}
@keyframes gxSalue{0%,100%{transform:none}20%{transform:rotate(-6deg) translateY(2px)}40%{transform:rotate(4deg)}60%{transform:rotate(-3deg) translateY(1px)}}
.gx-av[data-ex="montre"] .gx-i{animation:gxMontre .6s cubic-bezier(.2,.8,.2,1)}
@keyframes gxMontre{from{transform:translateX(-6px) scale(.94)}to{transform:none}}
.gx-av[data-ex="felicite"] .gx-i{animation:gxBond .7s cubic-bezier(.3,1.6,.5,1) 2}
@keyframes gxBond{0%,100%{transform:none}40%{transform:translateY(-5px) scale(1.04)}}
.gx-av[data-ex="felicite"] .gx-fx i{position:absolute;left:50%;top:50%;width:8px;height:8px;background:#f6dd96;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:gxEtin 1.1s ease-out forwards;opacity:0}
@keyframes gxEtin{0%{opacity:1;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.2)}}
.gx-av[data-ex="ecoute"] .gx-r{animation:gxOnde 1.2s ease-out infinite}
@keyframes gxOnde{0%{box-shadow:0 0 0 0 rgba(236,196,98,.55)}100%{box-shadow:0 0 0 14px rgba(236,196,98,0)}}
.gx-av[data-ex="parle"] .gx-r{animation:gxParle .9s ease-in-out infinite}
@keyframes gxParle{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35)}}
.gx-av.gx-repos .gx-i{animation:gxSouffle 4s ease-in-out infinite}
@keyframes gxSouffle{0%,100%{transform:none}50%{transform:scale(1.025)}}
/* Corps */
.gx-corps{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 14px 14px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}
.gx-msg{background:#fbfaf6;color:#0b3533;border-radius:4px 18px 18px 18px;padding:11px 14px;font:500 .95rem/1.45 var(--f-ui,system-ui);align-self:flex-start;max-width:92%;position:relative;animation:gxIn .3s ease}
.gx-msg b{color:#0b3533}
.gx-moi{align-self:flex-end;background:rgba(236,196,98,.18);color:var(--perle,#fff);border:1px solid rgba(236,196,98,.4);border-radius:18px 4px 18px 18px;padding:8px 13px;font:500 .9rem/1.4 var(--f-ui,system-ui);max-width:85%;animation:gxIn .25s ease}
.gx-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none;flex:none}
.gx-chips::-webkit-scrollbar{display:none}
.gx-ch{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:var(--perle,#fff);font:600 .82rem var(--f-ui,system-ui);cursor:pointer;white-space:nowrap;text-decoration:none}
.gx-ch.or{background:rgba(236,196,98,.16);border-color:rgba(236,196,98,.55);color:#f6dd96}
.gx-ch svg{flex:none}
.gx-g{display:flex;flex-direction:column;gap:8px}
.gx-g>h3{margin:4px 2px 0;font:700 .7rem var(--f-ui,system-ui);letter-spacing:.12em;text-transform:uppercase;color:rgba(236,196,98,.9)}
.gx-l{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:var(--perle,#fff);text-decoration:none;cursor:pointer;font:inherit;text-align:left;width:100%}
.gx-l .gx-pic{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(236,196,98,.14);color:#f6dd96;flex:none}
.gx-l .gx-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.gx-l .gx-mid b{font-size:.93rem;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gx-l .gx-mid small{font-size:.76rem;color:rgba(245,248,246,.66);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gx-l .gx-fl{color:rgba(236,196,98,.85);flex:none}
.gx-l.live .gx-pic{background:rgba(255,59,48,.16);color:#ff6b61}
.gx-pas{padding:12px 13px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;gap:8px}
.gx-pas p{margin:0;font:400 .9rem/1.5 var(--f-ui,system-ui);color:rgba(245,248,246,.92)}
.gx-pas mark{background:rgba(236,196,98,.32);color:#fff;border-radius:4px;padding:0 2px}
.gx-pas .gx-src{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.74rem;color:rgba(236,196,98,.95);font-weight:600}
.gx-pas .gx-src a,.gx-pas .gx-src button{color:#06393D;background:var(--or,#ECC462);border:0;border-radius:999px;padding:6px 12px;font:700 .74rem var(--f-ui,system-ui);text-decoration:none;cursor:pointer;flex:none}
.gx-ok{display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:rgba(63,210,139,.12);border:1px solid rgba(63,210,139,.4)}
.gx-ok b{flex:1;font-size:.9rem}
.gx-ok button{background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:6px 12px;font:600 .76rem var(--f-ui,system-ui);cursor:pointer}
.gx-q{padding:14px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;gap:10px}
.gx-q>b{font-size:.95rem;line-height:1.4}
.gx-q button{min-height:46px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:#fff;font:500 .9rem var(--f-ui,system-ui);text-align:left;padding:10px 14px;cursor:pointer}
.gx-q button.bon{background:rgba(63,210,139,.2);border-color:#3fd28b}
.gx-q button.faux{background:rgba(255,80,70,.18);border-color:#ff6b61}
/* Barre de saisie */
.gx-saisie{flex:none;display:flex;gap:8px;align-items:center;padding:10px 12px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.08);background:rgba(4,34,36,.6)}
.gx-saisie label{flex:1;min-width:0;display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:0 6px 0 14px;height:48px}
.gx-saisie input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:500 16px var(--f-ui,system-ui)}
.gx-saisie input::placeholder{color:rgba(245,248,246,.5)}
.gx-mic{width:40px;height:40px;border-radius:50%;border:0;background:var(--or,#ECC462);color:#06393D;display:grid;place-items:center;cursor:pointer;flex:none}
.gx-mic.ecoute{animation:gxOnde 1.2s ease-out infinite;background:#fff}
.gx-env{width:48px;height:48px;border-radius:50%;border:1px solid rgba(236,196,98,.55);background:rgba(236,196,98,.14);color:#f6dd96;display:grid;place-items:center;cursor:pointer;flex:none}
/* Visite guidée */
.gx-tour{position:fixed;inset:0;z-index:80}
.gx-tour .gx-spot{position:fixed;border-radius:16px;box-shadow:0 0 0 9999px rgba(2,18,20,.72);border:2px solid var(--or,#ECC462);transition:all .4s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.gx-tour .gx-spot.vide{width:0!important;height:0!important;border:0}
.gx-tc{position:fixed;left:12px;right:12px;margin:0 auto;max-width:420px;background:linear-gradient(180deg,#0f4442,#072d2f);border:1px solid rgba(236,196,98,.5);border-radius:22px;padding:14px;color:#fff;display:flex;flex-direction:column;gap:12px;box-shadow:0 18px 44px rgba(0,0,0,.5);transition:top .4s cubic-bezier(.2,.8,.2,1),bottom .4s cubic-bezier(.2,.8,.2,1)}
.gx-tc .gx-tr{display:flex;gap:12px;align-items:center}
.gx-tc p{margin:0;font:500 .95rem/1.45 var(--f-ui,system-ui)}
.gx-tc p b{color:#f6dd96}
.gx-tc .gx-tb{display:flex;align-items:center;gap:8px}
.gx-tc .gx-dots{flex:1;display:flex;gap:5px}
.gx-tc .gx-dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.25)}
.gx-tc .gx-dots i.on{background:var(--or,#ECC462);width:16px;border-radius:4px}
.gx-tc .gx-pass{background:none;border:0;color:rgba(245,248,246,.7);font:600 .82rem var(--f-ui,system-ui);padding:8px;cursor:pointer}
.gx-tc .gx-suiv{background:var(--or,#ECC462);color:#06393D;border:0;border-radius:999px;padding:10px 18px;font:700 .88rem var(--f-ui,system-ui);cursor:pointer}
.gx-intro{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.gx-intro .gx-grand{width:150px;height:186px;border-radius:90px 90px 24px 24px;overflow:hidden;border:2px solid var(--or,#ECC462);background:#fbfaf6;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.gx-intro .gx-grand img{width:100%;height:100%;object-fit:cover;object-position:50% 0;animation:gxSalue 1.6s ease-in-out 2}
@media (prefers-reduced-motion:reduce){.gx-av *,.gx-av,.gx-b,.gx-msg,.gx-moi,.gx-tour .gx-spot,.gx-intro img,#btnAide.gx-btn{animation:none!important;transition:none!important}}
@media (min-width:700px){.gx-b{border-radius:26px;margin-bottom:18px;border-bottom:1px solid rgba(236,196,98,.38)}}
/* ===== Discussion moderne, proposition A (29/12/2026) ===== */
.gx-b{height:100vh;height:100dvh;max-width:none;border-radius:0;border:0;background:#062a2c;box-shadow:none}
.gx-poig{display:none}
.gx-tete{padding:calc(8px + env(safe-area-inset-top)) 6px 8px 16px;gap:10px;border-bottom:1px solid rgba(255,255,255,.07)}
.gx-tete .gx-av{width:36px;height:36px}
.gx-tete .gx-av .gx-r{padding:1px}
.gx-tete .gx-av .gx-i{inset:1.5px}
.gx-tete .gx-av .gx-pts{right:-10px;top:-6px;padding:4px 5px}
.gx-tete .gx-id b{font:600 .98rem var(--f-ui,system-ui);letter-spacing:0}
.gx-tete .gx-id small{display:flex;align-items:center;gap:5px;font-size:.72rem;color:#9DB5AF;letter-spacing:0;text-transform:none}
.gx-tete .gx-id small::before{content:"";width:6px;height:6px;border-radius:50%;background:#5FC48A}
.gx-ib{width:44px;height:44px;background:transparent;border:0;color:#C9D6D2}
.gx-ib[aria-pressed="true"]{background:rgba(226,190,106,.16);color:#E2BE6A;border:0}
.gx-corps{padding:18px 16px 10px;gap:14px}
.gx-msg{background:none;color:var(--perle,#F3F1EA);border-radius:0;padding:0;display:flex;gap:10px;align-items:flex-start;max-width:100%;font:400 .95rem/1.55 var(--f-ui,system-ui)}
.gx-msg b{color:#f6dd96;font-weight:600}
.gx-mav{width:26px;height:26px;border-radius:50%;object-fit:cover;object-position:50% 18%;flex:none;background:#fbfaf6}
.gx-msg+.gx-msg .gx-mav{visibility:hidden}
.gx-mt{flex:1;min-width:0;padding-top:1px}
.gx-moi{background:#1d4f4f;border:0;border-radius:18px 18px 4px 18px;padding:10px 14px;font:400 .93rem/1.45 var(--f-ui,system-ui);max-width:78%}
.gx-corps>.gx-g,.gx-corps>.gx-chips,.gx-corps>.gx-pas,.gx-corps>.gx-ok,.gx-corps>.gx-q{margin-left:36px}
.gx-l{background:#0b3739;border-color:rgba(255,255,255,.08);min-height:56px}
.gx-l .gx-pic{background:#123f40;color:#E2BE6A;border-radius:10px}
.gx-g>h3{color:#9DB5AF;font-weight:600}
.gx-pas{background:#0b3739;border-color:rgba(255,255,255,.08)}
.gx-q{background:#0b3739}
.gx-ch{background:#0f3f41;border:0;font-weight:500;min-height:36px}
.gx-ch.or{background:#0f3f41;border:0;color:#E2BE6A}
.gx-acc{margin:auto 0;display:flex;flex-direction:column;gap:24px;padding:6px 0}
.gx-acc-h{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.gx-acc-p{width:92px;height:92px;border-radius:50%;padding:3px;border:1px solid rgba(226,190,106,.55);box-sizing:border-box}
.gx-acc-p img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 18%;display:block;background:#fbfaf6}
.gx-acc h2{margin:0;font:600 1.4rem/1.3 var(--f-ui,system-ui);letter-spacing:-.01em;color:var(--perle,#F3F1EA)}
.gx-acc-h p{margin:0;font-size:.9rem;color:#9DB5AF}
.gx-tu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.gx-tu button{min-height:78px;padding:12px;border-radius:16px;border:1px solid rgba(255,255,255,.08);background:#0b3739;color:var(--perle,#F3F1EA);text-align:left;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:8px;font:500 .9rem/1.3 var(--f-ui,system-ui);cursor:pointer}
.gx-tu button svg{color:#E2BE6A}
.gx-dir{display:flex;flex-direction:column;gap:8px}
.gx-dir[hidden]{display:none}
.gx-dir h3{margin:0;font:600 .68rem var(--f-ui,system-ui);letter-spacing:.12em;text-transform:uppercase;color:#9DB5AF}
.gx-dir .gx-ch{background:transparent;border:1px solid rgba(255,255,255,.12);color:var(--perle,#F3F1EA)}
.gx-sug{flex:none;padding:8px 12px 0}
.gx-sug:empty{display:none}
.gx-sug .gx-chips{padding:0}
.gx-saisie{border-top:0;background:transparent;padding:8px 12px calc(14px + env(safe-area-inset-bottom))}
.gx-cap{flex:1;min-width:0;display:flex;align-items:center;gap:2px;height:56px;border-radius:28px;background:#0d3d3f;border:1px solid rgba(255,255,255,.09);padding:0 6px 0 18px}
.gx-cap:focus-within{border-color:rgba(226,190,106,.5)}
.gx-cap input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:400 16px var(--f-ui,system-ui)}
.gx-cap input::placeholder{color:rgba(245,248,246,.5)}
.gx-mic{width:44px;height:44px;background:transparent;color:#C9D6D2}
.gx-mic.ecoute{background:rgba(226,190,106,.2);color:#E2BE6A}
.gx-env{width:44px;height:44px;border:0;background:#E2BE6A;color:#062a2c}
@media (min-width:700px){.gx-b{height:min(90dvh,800px);max-width:560px;border-radius:26px;border:1px solid rgba(236,196,98,.3)}}
</style>`);

/* ---------- Médaillon ---------- */
const avatar=(cls="")=>`<span class="gx-av ${cls}" data-ex="salue"><span class="gx-r"></span><span class="gx-i"><img class="gx-iv" src="${IMG.v}" alt=""><img class="gx-im" src="${IMG.m}" alt=""></span><span class="gx-pts" aria-hidden="true"><i></i><i></i><i></i></span><span class="gx-fx" aria-hidden="true"></span></span>`;
let exT=0;
function expr(e,el){const av=el||q$("#gxM .gx-av");if(!av)return;av.classList.remove("gx-repos");av.dataset.ex="";void av.offsetWidth;av.dataset.ex=e;
 if(e==="felicite"){const fx=av.querySelector(".gx-fx");fx.innerHTML=[[-30,-26],[30,-24],[-34,10],[34,14],[0,-36],[-14,32],[18,32]].map(([x,y],i)=>`<i style="--x:${x}px;--y:${y}px;animation-delay:${i*40}ms"></i>`).join("");}
 clearTimeout(exT);if(e!=="ecoute"&&e!=="parle"&&e!=="reflechit")exT=setTimeout(()=>{if(av.dataset.ex===e){av.dataset.ex=e==="montre"?"montre":"";av.classList.add("gx-repos");}},e==="montre"?6000:2600);}

/* ---------- Bouton de l'en-tête ---------- */
function prepareBouton(){const b=q$("#btnAide");if(!b||b.classList.contains("gx-btn"))return;
 b.classList.add("gx-btn");b.hidden=false;b.removeAttribute("hidden");try{Object.defineProperty(b,"hidden",{configurable:true,get:()=>false,set(){}});}catch(e){}b.setAttribute("aria-label",GX_NOM+", ton guide");b.onclick=e=>{e.preventDefault();ouvre();};}
G.majAide=function(){const b=q$("#btnAide");if(b){prepareBouton();b.hidden=false;}};
prepareBouton();

/* ---------- Mémoire « Reprendre » ---------- */
const DER_K="gx-der";
function noteVisite(){const h=hAct();let typ="";
 if(/^(lecons-[a-z]+-\d+|farata-[a-z]+-\d+|lire-\d+-\d+|jang-[a-z]+-\d+)$/.test(h))typ="lecon";
 else if(/^(xassida-|sourate-\d+$|xpdf-\d+$|wird-(khafif|kamil|khatim)$)/.test(h))typ="lecture";
 if(!typ)return;
 setTimeout(()=>{if(hAct()!==h)return;const t=(q$("#app h1")||{}).textContent||"";const tt=t.replace(/\s+/g," ").trim().slice(0,70);if(!tt)return;
  const D=lsG(DER_K,{});D[typ]={h:"#"+h,t:tt,ts:Date.now()};lsS(DER_K,D);},900);}
addEventListener("hashchange",noteVisite);setTimeout(noteVisite,1500);
function aReprendre(){const D=lsG(DER_K,{}),L=[];
 if(D.lecon)L.push({ic:"livre",eb:"Leçon",t:D.lecon.t,h:D.lecon.h,ts:D.lecon.ts});
 if(D.lecture){let h=D.lecture.h,clic="";try{if(typeof LU!=="undefined"&&LU&&LU.h===h)clic=`${LU.typ==="b"?"cibleBayt":"cibleVerset"}=${LU.i}`;}catch(e){}L.push({ic:/sourate/.test(h)?"coran":"xassidas",eb:"Lecture",t:D.lecture.t,h,clic,ts:D.lecture.ts});}
 try{const o=JSON.parse(localStorage.getItem("djm-encours")||"null");if(o&&typeof LISTES!=="undefined"&&LISTES[o.k]&&LISTES[o.k].pistes[o.i]&&!/^rm_/.test(o.k)){const Lt=LISTES[o.k],p=Lt.pistes[o.i];L.push({ic:"casque",eb:"Écoute",t:Lt.titre+" · "+p.t,js:`gxJoue('${o.k}',${o.i})`,ts:(lsG(DER_K,{}).ecoute||0)});}}catch(e){}
 return L.sort((a,b)=>(b.ts||0)-(a.ts||0));}
/* repère de la dernière écoute (le lecteur garde déjà la piste et la position) */
try{const P0=q$("#pod");if(P0)P0.addEventListener("play",()=>{const D=lsG(DER_K,{});D.ecoute=Date.now();lsS(DER_K,D);});}catch(e){}

/* ---------- Feuille du guide ---------- */
let M=null,RECO=null;
function ouvre(texte){if(M){if(texte)traite(texte);return;}arreteBulle();
 const v=document.body.classList.contains("verrou");
 M=document.createElement("div");M.className="modale gx-m";M.id="gxM";M.setAttribute("role","dialog");M.setAttribute("aria-modal","true");M.setAttribute("aria-label",GX_NOM);
 M.innerHTML=`<div class="gx-b"><button type="button" class="gx-poig" aria-label="Fermer" data-fermer2></button>
  <div class="gx-tete">${avatar()}<span class="gx-id"><b>${E(GX_NOM)}</b><small>En ligne</small></span>
   ${PEUT_DIRE?`<button type="button" class="gx-ib" id="gxVoix" aria-pressed="${!!lsG("gx-voix",false)}" aria-label="Lire mes réponses à voix haute">${icoG("son",18)}</button>`:""}
   <button type="button" class="gx-ib" id="gxNouv" aria-label="Nouvelle discussion"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
   <button type="button" class="gx-ib" data-fermer aria-label="Fermer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="gx-corps" id="gxC" aria-live="polite"></div>
  <div class="gx-sug" id="gxS"></div>
  <form class="gx-saisie" id="gxF"><div class="gx-cap"><input id="gxQ" type="text" enterkeyhint="send" autocomplete="off" placeholder="Demande à Mara" aria-label="Ta demande à Mara">
   ${PEUT_ECOUTER?`<button type="button" class="gx-mic" id="gxMic" aria-label="Parler au guide">${icoG("micro",20)}</button>`:""}
   <button type="submit" class="gx-env" aria-label="Envoyer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div></form></div>`;
 document.body.appendChild(M);document.body.classList.add("verrou");
 const fin=()=>{if(!M)return;try{if(RECO)RECO.abort();}catch(e){}taisToi();M.remove();M=null;document.removeEventListener("keydown",kd);if(!v&&!document.querySelector(".modale,.zv,.livre-ov.ouvert"))document.body.classList.remove("verrou");};
 const kd=e=>{if(e.key==="Escape")fin();};document.addEventListener("keydown",kd);
 M.querySelector("[data-fermer]").onclick=fin;M.querySelector("[data-fermer2]").onclick=fin;M.addEventListener("click",e=>{if(e.target===M)fin();});
 M._fin=fin;
 /* glisser l'en-tête vers le bas pour fermer */
 (()=>{const t=M.querySelector(".gx-tete"),b=M.querySelector(".gx-b");let y0=null,dy=0;
  const deb=e=>{if(e.target.closest("button"))return;y0=e.touches[0].clientY;dy=0;};
  const bou=e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);b.style.transform=`translateY(${dy}px)`;};
  const fi=()=>{if(y0==null)return;y0=null;if(dy>90)fin();else{b.style.transition="transform .2s";b.style.transform="";setTimeout(()=>b.style.transition="",220);}};
  [t,M.querySelector(".gx-poig")].forEach(x=>{x.addEventListener("touchstart",deb,{passive:true});x.addEventListener("touchmove",bou,{passive:true});x.addEventListener("touchend",fi);});})();
 const vb=q$("#gxVoix");if(vb)vb.onclick=()=>{const on=vb.getAttribute("aria-pressed")!=="true";vb.setAttribute("aria-pressed",on);lsS("gx-voix",on);if(!on)taisToi();else dis(dernierDit||"Je lirai mes réponses à voix haute.");};
 q$("#gxF").onsubmit=e=>{e.preventDefault();const i=q$("#gxQ"),t=i.value.trim();if(!t)return;i.value="";i.blur();traite(t);};
 const mb=q$("#gxMic");if(mb)mb.onclick=ecoute;
 q$("#gxNouv").onclick=()=>{taisToi();accueilGuide();};
 majSug();
 if(texte)traite(texte);else accueilGuide();
 /* garder les textes dans le téléphone pour chercher sans internet */
 setTimeout(()=>{textes().catch(()=>{});},1200);}
G.gxOuvre=ouvre;
function ferme(){if(M&&M._fin)M._fin();}
G.gxFerme=ferme;
const C=()=>q$("#gxC");
function vide(){const c=C();if(c)c.innerHTML="";DER_MOI=null;}
let DER_MOI=null;
function ajoute(html){const c=C();if(!c)return;c.insertAdjacentHTML("beforeend",html);requestAnimationFrame(()=>{const m=DER_MOI&&DER_MOI.isConnected?DER_MOI:null;c.scrollTop=m?Math.max(0,m.offsetTop-c.offsetTop-6):c.scrollHeight;});}
function haut(){const c=C();if(c)c.scrollTop=0;}
let dernierDit="";
function dit(html,ex){const txt=html.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();dernierDit=txt;oteAcc();ajoute(`<div class="gx-msg"><img class="gx-mav" src="${IMG.v}" alt=""><div class="gx-mt">${html}</div></div>`);if(ex)expr(ex);if(lsG("gx-voix",false))dis(txt);}
function oteAcc(){const a=q$("#gxC .gx-acc");if(a)a.remove();}
function moi(t){const c=C();if(!c)return;oteAcc();c.insertAdjacentHTML("beforeend",`<div class="gx-moi">${E(t)}</div>`);DER_MOI=c.lastElementChild;ajoute("");}
const chip=(t,act,ic,or)=>`<button type="button" class="gx-ch${or?" or":""}" onclick="${E(act)}">${ic?icoG(ic,16):""}${E(t)}</button>`;
const ligne=(o)=>{const ic=o.ic||"droite";const attr=o.h?`href="${E(o.h)}" onclick="${E((o.clic?o.clic+";":"")+"gxFerme()")}"`:`onclick="${E(o.js)}"`;
 return `<${o.h?"a":"button type=\"button\""} class="gx-l${o.live?" live":""}" ${attr}><span class="gx-pic">${o.live?'<i class="pt-live"></i>':icoG(ic,20)}</span><span class="gx-mid"><b>${E(o.t)}</b>${o.s?`<small>${E(o.s)}</small>`:""}</span><span class="gx-fl">${icoG("droite",18)}</span></${o.h?"a":"button"}>`;};
const chipQ=(q,ic,lbl,or)=>`<button type="button" class="gx-ch${or?" or":""}" data-q="${E(q)}" onclick="gxDemande(this.dataset.q)">${ic?icoG(ic,16):""}${E(lbl||q)}</button>`;
const ligneQ=(q,ic)=>`<button type="button" class="gx-l" data-q="${E(q)}" onclick="gxDemande(this.dataset.q)"><span class="gx-pic">${icoG(ic,20)}</span><span class="gx-mid"><b>« ${E(q)} »</b></span><span class="gx-fl">${icoG("droite",18)}</span></button>`;
const groupe=(t,L)=>L.length?`<div class="gx-g">${t?`<h3>${E(t)}</h3>`:""}${L.join("")}</div>`:"";
G.gxDemande=t=>{if(!M)ouvre(t);else traite(t);};

/* ---------- Voix : écouter et parler ---------- */
function ecoute(){const Cl=window.SpeechRecognition||window.webkitSpeechRecognition,mb=q$("#gxMic");if(!Cl)return;
 if(RECO){try{RECO.stop();}catch(e){}return;}
 taisToi();
 try{const r=new Cl();RECO=r;r.lang="fr-FR";r.interimResults=true;r.maxAlternatives=1;let fin="";
  r.onresult=ev=>{let t="";for(let i=0;i<ev.results.length;i++)t+=ev.results[i][0].transcript;fin=t;const i=q$("#gxQ");if(i)i.value=t;};
  r.onerror=ev=>{const c=ev&&ev.error;if(c==="not-allowed"||c==="service-not-allowed")dit("Le micro n'est pas autorisé. Écris-moi, ou autorise le micro dans les réglages du téléphone.","reflechit");else if(c==="network")dit("La voix demande internet. Écris-moi : ça marche sans internet.","reflechit");};
  r.onend=()=>{RECO=null;if(mb)mb.classList.remove("ecoute");const av=q$("#gxM .gx-av");if(av&&av.dataset.ex==="ecoute")expr("");const i=q$("#gxQ");if(fin.trim()){if(i)i.value="";traite(fin.trim());}};
  r.start();if(mb)mb.classList.add("ecoute");expr("ecoute");}catch(e){RECO=null;dit("Le micro n'est pas disponible ici. Écris-moi.","reflechit");}}
function voixFr(){try{const V=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));return V.find(v=>/fr-FR/i.test(v.lang))||V[0]||null;}catch(e){return null;}}
let DIS=false;
function dis(t){if(!PEUT_DIRE||!t)return;try{speechSynthesis.cancel();const P=t.match(/[^.!?;:]+[.!?;:]*/g)||[t],vx=voixFr();let i=0;DIS=true;const av=q$("#gxM .gx-av");
 const suite=()=>{if(!DIS)return;if(i>=P.length){DIS=false;if(av&&av.dataset.ex==="parle")expr("",av);return;}const u=new SpeechSynthesisUtterance(P[i++].trim());u.lang="fr-FR";if(vx)u.voice=vx;u.rate=.97;u.onend=suite;u.onerror=()=>{DIS=false;};speechSynthesis.speak(u);};
 if(av)expr("parle",av);suite();}catch(e){}}
function taisToi(){DIS=false;try{if(PEUT_DIRE)speechSynthesis.cancel();}catch(e){}}

/* ---------- Le moment : prière, Wird, direct, Ziar, Dahira ---------- */
const hTxt=h=>typeof hFr==="function"?hFr(h):h;
function moment(){const L=[];const now=new Date(),m=now.getUTCHours()*60+now.getUTCMinutes();
 try{const p=prochaine();if(p&&p.reste<=30)L.push({k:"priere",t:`${p.n} à ${hTxt(p.h)}`,s:resteTxt(p.reste),ic:"horloge",h:"#horaires"});}catch(e){}
 try{const w=NT&&NT.wird;if(w&&w.on){const d=m-minutes(w.h);if(d>=-15&&d<=60)L.push({k:"wird",t:"L'heure de ton Wird",s:"Wird Ma'houz",ic:"wirdm",h:"#wird-mahfouz"});}
  else if((m>=240&&m<600)||(m>=1050&&m<1290))L.push({k:"wird",t:"Wird Ma'houz",s:m<600?"Le Wird du matin":"Le Wird du soir",ic:"wirdm",h:"#wird-mahfouz"});}catch(e){}
 return L;}
async function lives(){try{if(typeof chargeDirect!=="function")return [];const d=await chargeDirect();if(!d)return [];return chainesDirect(d).filter(c=>c.live).map(c=>({t:c.nom.replace(/ International - HD$/,""),s:c.live.titre||"En direct",live:1,js:`gxFerme();regardeLive('${c.h}')`}));}catch(e){return [];}}
function aujourdHui(){const L=[];const auj=typeof aujUTC==="function"?aujUTC():Date.UTC(new Date().getUTCFullYear(),new Date().getUTCMonth(),new Date().getUTCDate());
 try{const p=prochaine();L.push({t:`Prochaine prière : ${p.n} à ${hTxt(p.h)}`,s:resteTxt(p.reste),ic:"horloge",h:"#horaires"});}catch(e){}
 try{const j=Math.round((ZIAR.date-auj)/864e5);if(j>=0&&j<=30)L.push({t:j===0?"Grande Ziar aujourd'hui":j===1?"Grande Ziar demain":`Grande Ziar dans ${j} jours`,s:ZIAR.lieu+(j<=7?" · itinéraire du bus":""),ic:"minaret",h:j<=7?"#ziar-itineraire":"#ziar"});}catch(e){}
 try{const r=rdv();if(r&&!/ziar/i.test(r.titre||"")&&(r.quand==="Aujourd'hui"||r.quand==="Demain"||/^Dans [2-6] jours$/.test(r.quand)))L.push({t:`${r.titre||"Dahira"} · ${r.quand.toLowerCase()}`,s:[r.lieu,r.heure].filter(Boolean).join(" · "),ic:"dahira",h:"#calendrier"});}catch(e){}
 try{grandsJours().filter(x=>x.j>0&&x.j<=30&&!/Ziar/.test(x.t)).slice(0,2).forEach(x=>L.push({t:`${x.t} dans ${x.j} jours`,s:x.lieu||"",ic:"agenda",h:x.h||"#grands-jours"}));}catch(e){}
 try{const g=JSON.parse(localStorage.getItem("djm-genie")||"{}"),jr=Math.floor(Date.now()/864e5);if(!g.qj||g.qj.j!==jr)L.push({t:"Joue au Quiz",s:"La question du jour t'attend",ic:"livre",h:"#genie"});}catch(e){}
 try{duJour().filter(it=>!it.fait).slice(0,3).forEach(it=>L.push({t:titreP(it),s:"À "+hTxt(it.h)+" · Mon programme",ic:"reveil",h:"#programme"}));}catch(e){}
 return L;}

/* ---------- Accueil du guide ---------- */
const PREMIERE=!lsG("gx-vu",false);
function chipsContexte(){const h=hAct(),ch=[];
 const mo=moment();mo.forEach(x=>ch.push(`<a class="gx-ch or" href="${x.h}" onclick="gxFerme()">${icoG(x.ic,16)}${E(x.t)}</a>`));
 if(/^xassida-/.test(h))ch.push(chip("Expliquer ce beuyit","gxExplique(0)","livre",1),chip("Mémoriser","gxMemo(0)","repetition"));
 if(typeof aideDe==="function"&&aideDe(h))ch.push(chip("Aide de cette page","gxAidePage()","info",!mo.length));
 if(/^lecons-(purification|priere)-\d+$/.test(h))ch.push(chip("Petit quiz","gxQuiz()","check",1));
 if(aReprendre().length)ch.push(chipQ("Reprendre","play"));
 ch.push(chipQ("Aujourd'hui","agenda"));
 ch.push(chip("Ma semaine","gxSemaine()","stats"));
 if(PEUT_DIRE&&document.querySelector("#app .gd-pts,#app .ft-carte,#app .bk-txt,#app .zc-intro"))ch.push(chipQ("Lis la page","son","Lire la page"));
 ch.push(chip("Visite guidée","gxVisite()","oeil"));
 return ch;}
function majSug(){const s=q$("#gxS");if(!s)return;try{s.innerHTML=`<div class="gx-chips">${chipsContexte().join("")}</div>`;}catch(e){s.innerHTML="";}}
function accueilGuide(){vide();const pr=(()=>{try{return prenomA();}catch(e){return "";}})();
 const T=[["Wird Ma'houz","Wird Ma'houz","wirdm"],["Sourate Yâ-Sîn","Mets la sourate Yâ-Sîn","coran"],["Leçon : ablutions","Leçon ablutions","livre"],["Rappel du Wird à 6 h","Programme mon Wird à 6 h","reveil"]];
 ajoute(`<div class="gx-acc"><div class="gx-acc-h"><span class="gx-acc-p"><img src="${IMG.v}" alt="${E(GX_NOM)}"></span><h2>As-salâmu ʿalaykum${pr?", "+E(pr):""}</h2><p>${PREMIERE?`Je suis ${E(GX_NOM)}, ton guide.`:"Je t'écoute."}</p></div>
  <div class="gx-tu">${T.map(([l,q,ic])=>`<button type="button" data-q="${E(q)}" onclick="gxDemande(this.dataset.q)">${icoG(ic,20)}<span>${E(l)}</span></button>`).join("")}</div>
  <div class="gx-dir" hidden><h3>En direct</h3><div class="gx-chips"></div></div></div>`);
 expr("salue");lsS("gx-vu",true);majSug();haut();
 lives().then(L=>{if(!M||!L.length)return;const d=q$("#gxC .gx-dir");if(!d)return;d.querySelector(".gx-chips").innerHTML=L.map(x=>`<button type="button" class="gx-ch" onclick="${E(x.js)}"><i class="pt-live"></i>${E(x.t)}</button>`).join("");d.hidden=false;});
 setTimeout(()=>{const i=q$("#gxQ");if(i&&matchMedia("(pointer:fine)").matches)i.focus();},350);}

/* ---------- Aide de la page ---------- */
G.gxAidePage=()=>{const a=typeof aideDe==="function"&&aideDe(hAct());if(!a){dit("Pas d'aide particulière ici. Pose-moi ta question.");return;}
 moi("Aide de cette page");dit(`<b>${a[1]}</b>`,"montre");
 ajoute(`<div class="gx-g">${a[2]().map(([t,d])=>`<div class="gx-pas"><b style="font-size:.9rem">${t}</b><p>${d}</p></div>`).join("")}</div>`);};

/* ---------- Questions sur l'usage de l'appli ---------- */
const FAQ=[
 [/rappel|programm|reveil|alarme|notif.*(wird|zikr)/,"Programmer un rappel","Dis-moi par exemple « programme mon Wird à 6 h ». Pour le reste : Mon programme.",[["Mon programme","#programme"],["Mes rappels","#notifications"]]],
 [/podcast|wolof|tazawoudou|choubane|nahjou/,"Écouter un podcast","Les podcasts sont dans Médias, en premier.",[["Podcasts","#podcast"]]],
 [/heure.*priere|horaire|qibla|adhan|appel a la priere/,"Heures de prière","La carte de l'Accueil donne la prochaine prière. Tous les horaires et la Qibla sont ici.",[["Heures de prière","#horaires"],["Adhan","#adhan"]]],
 [/iphone|ipad|apple/,"Sur iPhone","Un guide pas à pas montre comment installer et autoriser les notifications.",[["Guide iPhone","#guide-iphone"]]],
 [/taille|police|ecrit.*(petit|gros)|fond|affichage|reglage/,"Taille du texte et fond","Tout se règle dans Paramètres.",[["Paramètres","#parametres"]]],
 [/hors ligne|sans internet|sans connexion|telecharg/,"Sans internet","Garde xassidas, Coran et sons sur le téléphone depuis Hors ligne.",[["Hors ligne","#hors-ligne"]]],
 [/compte|connexion|connecter|mot de passe|carte de membre|empreinte|face id/,"Mon compte","Connexion, carte de membre et code personnel sont dans Mon compte.",[["Mon compte","#compte"]]],
 [/adiya|cotis|payer|wave|orange money/,"Adiya","Le montant, le responsable et tes adiyas reçus sont ici.",[["Adiya","#adiya"]]],
 [/repet|kurel|kourel|apprendre une xassida/,"Répéter une xassida","Répétition libre : choisissez le PDF, puis répétez avec le son.",[["Répétition libre","#rep-choix"],["Kurels","#repetition"]]],
 [/favori|etoile|garder un beuyit|enregistrer un verset/,"Favoris","Touche l'étoile d'un beuyit ou d'un verset : il va dans Mes favoris.",[["Mes favoris","#favoris"]]],
 [/install|application android|apk|ecran d accueil/,"Installer l'application","Le bouton « Installer l'application » est en bas de chaque page.",[["Installer","js:gxFerme();proposeInstall(true)"]]],
 [/rejoindre|adhesion|inscri|devenir membre/,"Rejoindre le Dahira","Le formulaire d'adhésion est ici.",[["Rejoindre","#rejoindre"]]],
 [/direct|live|youtube|tele/,"Le direct","Les chaînes en direct sont dans Médias.",[["En direct","#direct"]]],
 [/beuyit|vers|cherch.*xassida/,"Chercher un beuyit","Tape un mot en français, en transcription ou en arabe.",[["Chercher un beuyit","#recherche"]]],
 [/genie|jeu|competition|defi|duel|classement/,"Quiz","Le jeu du Dahira : histoire du mouridisme, xassidas, leçons et lecture, en 3 niveaux.",[["Jouer","#genie"]]],
 [/apprendre a lire|alphabet|lettre arabe|lire l arabe/,"Apprendre à lire","Un parcours par étapes, avec un test à chaque leçon.",[["Apprendre à lire","#lire"]]],
 [/ziar|bus|itineraire|trajet|darou minam/,"La Grande Ziar","Affiches, préparation et itinéraire du bus.",[["Grande Ziar","#ziar"],["Itinéraire","#ziar-itineraire"]]],
 [/zoom|agrandir|plein ecran/,"Agrandir un texte","Écarte deux doigts sur un texte ou un PDF. Le reste de l'appli ne se zoome pas.",[]],
 [/statist|progres|parcours/,"Mes progrès","Tes statistiques et ton parcours sont ici.",[["Mes statistiques","#statistiques"],["Mon parcours","#parcours"]]]
];
function faq(t){const n=gN(t);return FAQ.filter(f=>f[0].test(n));}
const ligneFaq=f=>`<div class="gx-pas"><b style="font-size:.92rem">${E(f[1])}</b><p>${E(f[2])}</p>${f[3].length?`<div class="gx-chips">${f[3].map(([l,h])=>/^js:/.test(h)?chip(l,h.slice(3),"droite",1):`<a class="gx-ch or" href="${h}" onclick="gxFerme()">${E(l)}</a>`).join("")}</div>`:""}</div>`;

/* ---------- Correspondance mots → pages ---------- */
const SYN=[
 [/^(accueil|maison|debut)$/,"#accueil"],[/^(xassidas?|khassidas?|kaggu|qasidas?)$/,"#les-xassidas"],[/^(coran|quran|al quran|alquran|koran)$/,"#al-quran"],[/^(dahira|notre dahira)$/,"#dahira"],[/^(medias?|ecouter)$/,"#medias"],
 [/(heures? de (la )?priere|horaires?|qibla|prieres?$)/,"#horaires"],[/(itineraire|bus|trajet|route).*(ziar|touba)?|^(ziar )?(itineraire|bus)$/,"#ziar-itineraire"],[/^(grande )?ziar(a|ra)?$/,"#ziar"],
 [/^(wird|wird mahfouz|wird ma houz|wird mahouz|wirdu mahfouz)$/,"#wird-mahfouz"],[/^(mes )?zikrs?$/,"#zikrs"],[/^(chapelet|kurus|tasbih)$/,"#chapelet"],[/^podcasts?$/,"#podcast"],[/^(direct|live|en direct)$/,"#direct"],
 [/^(adiya|cotisations?)$/,"#adiya"],[/^(mon )?compte|connexion|carte de membre$/,"#compte"],[/^(notifications?|rappels?|mes rappels)$/,"#notifications"],[/^(mon )?programme$/,"#programme"],
 [/^(calendrier|programme du dahira|activites)$/,"#calendrier"],[/^(grands jours|magal|kazu rajab)$/,"#grands-jours"],[/^(parametres|reglages|taille du texte)$/,"#parametres"],[/^hors ligne$/,"#hors-ligne"],
 [/^(mes )?favoris$/,"#favoris"],[/^repetition( libre)?$/,"#rep-choix"],[/^(kurels?|kourels?|repetition des kurels)$/,"#repetition"],[/^(apprendre a lire|alphabet|lire l arabe)$/,"#lire"],[/^farata$/,"#farata"],
 [/^lecons?$/,"#lecons"],[/^(livres?|jang|teere|tazawwud|jawharu nafis)$/,"#jang"],[/^nafila$/,"#nafila"],[/^(laylatoul qadr|laylatul qadr)$/,"#laylatoul-qadr"],[/^(histoire( du dahira)?)$/,"#histoire-daara"],
 [/^mouridisme$/,"#mouridisme"],[/^(genie en herbe|genie|le jeu|jeu|jouer)$/,"#genie"],[/^(statistiques|mes stats)$/,"#statistiques"],[/^(mon )?parcours$/,"#parcours"],[/^(rejoindre|adhesion|inscription)$/,"#rejoindre"],[/^(espace )?bureau$/,"#bureau"],
 [/^(verset du jour)$/,"#verset-du-jour"],[/^(beuyit du jour|bayit du jour)$/,"#beuyit-du-jour"],[/^(parole du jour|wax mame cheikh)$/,"#parole-du-jour"],[/^(chercher un beuyit|recherche)$/,"#recherche"]];
const STOP=new Set("le la les l de du des d un une et en a au aux dans sur pour avec que qui quoi comment ou est ce c je j tu il elle on nous vous mon ma mes ton ta tes son sa ses leur moi me te se y s il lui page svp stp plait s merci peux peut pouvez veux voudrais aimerais faire fais dit dire parle parler sont etre avoir a t ca cela cette cet the".split(" "));
const motsCles=t=>gN(t).split(" ").filter(w=>w.length>1&&!STOP.has(w));
function dice(a,b){a=a.replace(/ /g,"");b=b.replace(/ /g,"");if(a===b)return 1;if(a.length<2||b.length<2)return 0;const m=new Map();for(let i=0;i<a.length-1;i++){const x=a.substr(i,2);m.set(x,(m.get(x)||0)+1);}let n=0;for(let i=0;i<b.length-1;i++){const x=b.substr(i,2),c=m.get(x)||0;if(c>0){m.set(x,c-1);n++;}}return 2*n/(a.length+b.length-2);}
const sansArt=t=>t.replace(/^(la|le|les|l|un|une|des|du|de|d|au|aux|a)\s+/g,"").replace(/^(la|le|les|l|un|une|des|du|de|d|au|aux|a)\s+/g,"");
async function correspondances(q){const n=nN(q),n2=n.replace(/ /g,"");if(n.length<2)return [];let I=[];try{I=await idxG();}catch(e){}
 const mots=n.split(" ").filter(w=>w.length>1&&!STOP.has(w));
 return I.map(it=>{const tn=nN(it.t),kk=it.k;let s=0;
   if(tn===n||tn.replace(/ /g,"")===n2)s=1;
   else if(mots.length&&mots.every(w=>kk.includes(w)))s=.72+.2*(n.length/Math.max(tn.length,n.length));
   else{const d=Math.max(dice(tn,n),dice(tn.replace(/^(sourate|juz|lecon \d+ )\s*/,""),n));if(d>=.62)s=d*.85;}
   if(s&&it.g==="Rubriques")s+=.05;return {it,s};}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s||a.it.t.length-b.it.t.length).slice(0,12);}

/* ---------- Recherche dans les textes (leçons, livres, beuyits) ---------- */
let TXT=null;
const strip=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
async function textes(){if(TXT)return TXT;const L=[];
 try{if(!GD)GD=await (await fetch("assets/guide/guide.json?v=2212")).json();}catch(e){}
 try{const D=GD;if(D)D.themes.forEach(th=>(D.lecons[th.k]||[]).forEach((l,i)=>{const p=[l.t,l.r];(l.b||[]).forEach(b=>{if(b.f){p.push(b.f.t);b.f.l.forEach(x=>p.push(x.filter(y=>typeof y==="string"&&y.length>2).join(" : ")));if(b.f.note)p.push(b.f.note);}if(b.p)p.push(...b.p);if(b.ret)p.push(b.ret);if(b.box){p.push(b.box.t,...b.box.l);}});
    p.filter(Boolean).forEach(x=>L.push({t:x,src:`${l.t} · ${th.t}, leçon ${i+1}`,h:`#lecons-${th.k}-${i+1}`,g:"Leçons"}));}));}catch(e){}
 try{if(typeof LIVRES!=="undefined"&&typeof BK!=="undefined")for(const [id,nom] of LIVRES){try{if(!BK[id]&&typeof chargeBK==="function")await chargeBK(id);if(!BK[id])continue;lecBK(id).forEach((l,i)=>{(l.b||[]).forEach(b=>{const s=strip(b);if(s.length>8)L.push({t:s,src:`${nom} · ${strip(l.t)}`,h:`#jang-${id}-${i+1}`,g:"Livres"});});});}catch(e){}}}catch(e){}
 TXT=L.map(x=>({...x,n:sA(x.t)}));return TXT;}
function extrait(t,mots){const n=sA(t);let i=-1,w="";for(const m of mots){const j=n.indexOf(m);if(j>=0&&(i<0||j<i)){i=j;w=m;}}
 if(i<0)return E(t.slice(0,180))+(t.length>180?"…":"");const a=Math.max(0,i-70),b=Math.min(t.length,i+w.length+110);let s=t.slice(a,b);const pre=a>0?"…":"",suf=b<t.length?"…":"";
 let h=E(s);mots.forEach(m=>{const ns=sA(s);let k=ns.indexOf(m);if(k<0)return;h=h.replace(new RegExp("("+s.slice(k,k+m.length).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","i"),"<mark>$1</mark>");});return pre+h+suf;}
async function passages(q,max=5){const mots=motsCles(q).map(sA).filter(w=>w.length>=3);if(!mots.length)return {L:[],B:[]};
 const T=await textes(),racine=w=>w.length>5?w.replace(/(s|x)$/,""):w,M2=mots.map(racine);
 const L=T.filter(x=>M2.every(m=>x.n.includes(m))).map(x=>({...x,sc:M2.reduce((a,m)=>a+(x.n.split(m).length-1),0)/Math.sqrt(x.t.length/80+1)})).sort((a,b)=>b.sc-a.sc);
 const vu=new Set(),R=[];for(const x of L){if(vu.has(x.h+x.t.slice(0,30)))continue;vu.add(x.h+x.t.slice(0,30));R.push(x);if(R.length>=max)break;}
 let B=[];try{const RC=await chargeRCH(),w=sansAcc(motsCles(q).join(" "));const W2=w.split(" ").filter(x=>x.length>=3).map(racine);if(W2.length)B=RC.filter(x=>W2.every(m=>x[x.length-1].includes(m))).slice(0,3);}catch(e){}
 return {L:R,B,M2};}
const carteP=(x,M2)=>`<div class="gx-pas"><p>${extrait(x.t,M2)}</p><span class="gx-src"><span>${E(x.src)}</span><a href="${E(x.h)}" onclick="gxFerme()">Ouvrir</a></span></div>`;
const carteB=(x)=>{let m=null;try{m=xDePart(x[0]);}catch(e){}if(!m)return "";return `<div class="gx-pas"><p>${E(x[2]||x[3])}</p><span class="gx-src"><span>${E(m.x.t)}${m.x.p.length>1?" · partie "+m.pi:""} · beuyit ${x[1]+1}</span><a href="${E(lienX(m))}" onclick="cibleBayt=${x[1]+1};gxFerme()">Ouvrir</a></span></div>`;};

/* ---------- Sons, sourates, programme ---------- */
const SOU=()=>{try{return SOURATES;}catch(e){return [];}};
function trouveSourate(t){const n=nN(t).replace(/^(la |le )?sourate /,"").replace(/^(al |an |as |ar |at |ad )/,""),n2=n.replace(/ /g,"");const num=n.match(/^(\d{1,3})$/);if(num){const k=+num[1];return k>=1&&k<=114?k:0;}
 let best=0,bs=0;SOU().forEach(S=>{const a=nN(S.nom),a2=a.replace(/ /g,"").replace(/^(al|an|as|ar|at|ad)/,""),d=Math.max(dice(a2,n2),dice(a.replace(/ /g,""),n2),a2===n2?1:0);if(d>bs){bs=d;best=S.n;}});return bs>=.7?best:0;}
G.gxJoue=(k,i)=>{try{basculePod(k,i);if(typeof majPod==="function")majPod();}catch(e){}ferme();};
async function joue(rest){const t=sansArt(gN(rest));
 if(/^(le |la )?coran$/.test(t)){aller("#coran-audio","J'ouvre l'écoute du Coran.");return;}
 if(/sourate|^yasin|^ya sin|^fatiha|^al fatiha|^baqara|^mulk|^kahf|^rahman|^waqi/.test(t)||trouveSourate(t)){const s=trouveSourate(t.replace(/^(sourate )?/,""));
  if(s){const S=SOU()[s-1];if(typeof LISTES!=="undefined"&&LISTES.qr0&&LISTES.qr0.pistes[s-1]&&/^(joue|lance|ecoute|fais)/.test(gN(dernierQ))){dit(`Sourate <b>${E(S.nom)}</b>, récitée par ${E(LISTES.qr0.voix)}.`,"felicite");setTimeout(()=>gxJoue("qr0",s-1),700);return;}
   aller("#sourate-"+s,`J'ouvre la sourate <b>${E(S.nom)}</b>.`);return;}}
 /* xassidas avec son (PDF + son) */
 try{const X=xasPdfTri().map((x,i)=>({x:avecSon(x),i})).filter(o=>o.x&&o.x.son);let b=null,bs=0;X.forEach(o=>{const d=Math.max(dice(nN(o.x.t),nN(t)),nN(o.x.t).includes(nN(t))&&nN(t).length>3?.9:0);if(d>bs){bs=d;b=o;}});
  if(b&&bs>=.62){dit(`Je lance <b>${E(b.x.t)}</b>.`,"felicite");setTimeout(()=>{ferme();location.hash="#xpdf-"+b.i;let n=0;const go=()=>{const a=q$("#lsA");if(a){const p=a.play();if(p)p.catch(()=>{});}else if(n++<20)setTimeout(go,150);};setTimeout(go,300);},650);return;}}catch(e){}
 /* listes d'écoute (podcasts, Coran…) */
 try{let b=null,bs=0;Object.keys(LISTES).forEach(k=>{const o=LISTES[k];if(!o||/^rm_/.test(k)||/^qr/.test(k))return;const d=dice(nN(o.titre),nN(t));if(d>bs){bs=d;b={k,i:(posLues(k).der||0)};}(o.pistes||[]).forEach((p,i)=>{const d2=dice(nN(p.t),nN(t));if(d2>bs&&!/^partie \d/.test(nN(p.t))){bs=d2;b={k,i};}});});
  if(b&&bs>=.62){const o=LISTES[b.k];dit(`Je lance <b>${E(o.titre)}</b> · ${E(o.pistes[b.i].t)}.`,"felicite");setTimeout(()=>gxJoue(b.k,b.i),650);return;}}catch(e){}
 const R=await correspondances(t);const s=R.filter(x=>x.s>=.6);if(s.length){aller(s[0].it.h,`Je n'ai pas de son pour « ${E(rest)} ». J'ouvre <b>${E(s[0].it.t)}</b>.`);return;}
 dit(`Je ne trouve pas de son pour « ${E(rest)} ». Essaie le nom exact, ou ouvre Écouter.`,"reflechit");ajoute(groupe("",[ligne({t:"Xassidas · Écouter",ic:"casque",h:"#ecouter-xassidas"}),ligne({t:"Podcasts",ic:"casque",h:"#podcast"})]));}
function heure(t){if(/\bmidi\b/.test(t))return "12:00";const m=t.match(/(\d{1,2})\s*(?:h|heures?|:)\s*(\d{2})?/)||t.match(/\ba (\d{1,2})\b/);if(!m)return "";let H=+m[1],Mi=m[2]?+m[2]:0;if(/\b(et demie)\b/.test(t))Mi=30;if(/\bet quart\b/.test(t))Mi=15;
 if(H<12&&/(soir|apres midi|nuit)/.test(t)&&!/(minuit)/.test(t))H+=12;if(H>23||Mi>59)return "";return String(H).padStart(2,"0")+":"+String(Mi).padStart(2,"0");}
let ANNULE=null;
G.gxAnnule=()=>{if(ANNULE){try{ANNULE();}catch(e){}ANNULE=null;dit("C'est annulé.","salue");const o=C().querySelector(".gx-ok:last-of-type");if(o)o.remove();}};
const replanifie=()=>{try{if(typeof planifieNatif==="function")planifieNatif();}catch(e){}try{if(typeof majPush==="function")majPush();}catch(e){}};
function programme(t){const h=heure(t);if(!h){aller("#programme","Je n'ai pas compris l'heure. J'ouvre Mon programme.");return;}
 if(/\b(wird|zikr|wirdu)\b/.test(t)&&!/\bsourate\b/.test(t)){const av={...NT.wird};NT.wird={on:true,h};sauveNT();replanifie();ANNULE=()=>{NT.wird=av;sauveNT();replanifie();};
  dit(`C'est fait : rappel du <b>Wird</b> chaque jour à <b>${hTxt(h)}</b>.`,"felicite");ajoute(`<div class="gx-ok">${icoG("check",20)}<b>Wird · tous les jours · ${hTxt(h)}</b><button type="button" onclick="gxAnnule()">Annuler</button></div>`);
  ajoute(groupe("",[ligne({t:"Mes rappels",s:"Wird, kourel, prières",ic:"cloche",h:"#notifications"})]));return;}
 const it={id:"r"+Date.now(),h,d:30,jours:[0,1,2,3,4,5,6],note:"",actif:true};let nom="";
 const s=/sourate/.test(t)?trouveSourate(t.replace(/^.*sourate /,"").replace(/\s*(a|à)?\s*\d.*$/,"")):0;
 if(s){it.type=/apprend|memoris/.test(t)?"apprendre":"coran";it.sourate=s;nom=titreP(it);}
 else if(/\b(coran|quran)\b/.test(t)){it.type="coran";it.sourate=1;aller("#programme",`Choisis la sourate dans Mon programme.`);return;}
 else if(/xassida|khassida|qasida/.test(t)){const nm=gN(t).replace(/^.*(xassida|khassida|qasida)\s*/,"").replace(/\s*(a|à|chaque|tous|ce soir|le soir|le matin).*$/,"").trim();let b="",bs=0;
   try{XAS_CHOIX().forEach(x=>{const d=dice(nN(x),nN(nm));if(d>bs){bs=d;b=x;}});}catch(e){}
   if(!b||bs<.6){aller("#programme","Choisis la xassida dans Mon programme.");return;}it.type="xassida";it.xassida=b;nom=titreP(it);}
 else{aller("#programme",`Choisis quoi programmer à ${hTxt(h)} dans Mon programme.`);return;}
 PR.items.push(it);sauveP();replanifie();ANNULE=()=>{PR.items=PR.items.filter(x=>x.id!==it.id);sauveP();replanifie();};
 dit(`C'est fait : <b>${E(nom)}</b> chaque jour à <b>${hTxt(h)}</b>.`,"felicite");
 ajoute(`<div class="gx-ok">${icoG("check",20)}<b>${E(nom)} · ${hTxt(h)}</b><button type="button" onclick="gxAnnule()">Annuler</button></div>`);ajoute(groupe("",[ligne({t:"Mon programme",ic:"reveil",h:"#programme"})]));}

/* ---------- Aller vers une page ---------- */
function aller(h,msg){if(msg)dit(msg,"montre");setTimeout(()=>{ferme();if(location.hash===h)try{route();}catch(e){}else location.hash=h;},msg?750:0);}

/* ---------- Petit quiz (tiré du texte de la leçon) ---------- */
let QZ=null;
G.gxQuiz=async()=>{const h=hAct(),m=h.match(/^lecons-(purification|priere)-(\d+)$/);
 if(!m){const f=h.match(/^farata-([a-z]+)-(\d+)$/);if(f){aller(`#farata-${f[1]}-${f[2]}-test`,"Le test de cette leçon est prêt.");return;}const l=h.match(/^lire-(\d+-\d+)$/);if(l){aller(`#lire-${l[1]}-test`,"Le test de cette leçon est prêt.");return;}
  dit("Ouvre une leçon, puis demande-moi le quiz.","reflechit");ajoute(groupe("",[ligne({t:"Leçons",ic:"livre",h:"#lecons"})]));return;}
 try{if(!GD)await textes();const Q=ftQuestions(m[1],+m[2]).slice(0,3);if(!Q.length)throw 0;
  QZ={Q,r:[]};M.classList.add("gx-plein");vide();dit(`Petit quiz : <b>${Q.length} questions</b> sur cette leçon.`,"montre");
  ajoute(Q.map((x,i)=>`<div class="gx-q" id="gxq${i}"><b>${i+1}. ${E(cap2(x.q.replace(/^[^·]+· /,"")))}</b>${x.ch.map((c,j)=>`<button type="button" onclick="gxRep(${i},${j},this)">${E(c)}</button>`).join("")}</div>`).join(""));setTimeout(haut,60);}
 catch(e){dit("Pas de quiz pour cette leçon.","reflechit");}};
G.gxRep=(i,j,b)=>{if(!QZ||QZ.r[i]!=null)return;const x=QZ.Q[i];QZ.r[i]=j===x.ok;document.querySelectorAll(`#gxq${i} button`).forEach((y,k)=>{y.disabled=true;if(k===x.ok)y.classList.add("bon");});if(j!==x.ok)b.classList.add("faux");
 if(QZ.r.filter(v=>v!=null).length<QZ.Q.length){expr(j===x.ok?"felicite":"reflechit");return;}
 const nb=QZ.r.filter(Boolean).length,N=QZ.Q.length;dit(nb===N?`<b>${nb} / ${N}</b> · Bravo, tout est juste !`:`<b>${nb} / ${N}</b> · Relis la leçon, puis réessaie.`,nb===N?"felicite":"reflechit");
 ajoute(`<div class="gx-chips">${chip("Refaire","gxQuiz()","reset")}${chip("Fermer","gxFerme()","",1)}</div>`);};
/* Proposer le quiz quand la leçon est lue jusqu'au bout */
let obsQ=null;
function guetteFinLecon(){try{if(obsQ){obsQ.disconnect();obsQ=null;}const h=hAct();if(!/^lecons-(purification|priere)-\d+$/.test(h)||!("IntersectionObserver" in window))return;
 setTimeout(()=>{const n=q$("#app .gd-nav");if(!n)return;obsQ=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){obsQ.disconnect();obsQ=null;const dj=lsG("gx-quiz-vu",{});if(dj[h])return;dj[h]=1;lsS("gx-quiz-vu",dj);bulle("Un petit quiz sur cette leçon ?","3 questions",()=>{ouvre();gxQuiz();});}},{threshold:.6});obsQ.observe(n);},600);}catch(e){}}
addEventListener("hashchange",guetteFinLecon);

/* ---------- Reprendre ---------- */
function reprendre(){const L=aReprendre();if(!L.length){dit("Rien à reprendre pour l'instant. Commence une leçon, une lecture ou une écoute.","reflechit");return;}
 dit("Voici où tu en étais.","montre");ajoute(groupe("",L.map(x=>ligne({t:x.t,s:x.eb,ic:x.ic,h:x.h,clic:x.clic,js:x.js}))));}

/* ---------- Lire à voix haute ---------- */
function lirePage(){if(!PEUT_DIRE){dit("La lecture à voix haute n'est pas possible sur ce téléphone.","reflechit");return;}
 const z=document.querySelector("#app .ft-carte,#app .wrap.etroit,#app .wrap");if(!z){dit("Rien à lire ici.");return;}
 const c=z.cloneNode(true);c.querySelectorAll('[lang="ar"],[dir="rtl"],.ar,.jb-ar,.bayt-ar,.jb-tr,.bayt-tr,.jb-n,.bn,button,.lien-or,.gd-src,.gd-nav,.ft-nav,.ft-go,.gd-eb,.gd-prog,script,style,figure,svg,audio,video,nav,.ft-th,.ft-lg,details:not([open])>:not(summary)').forEach(e=>e.remove());
 const t=(c.innerText||c.textContent||"").replace(/\s+/g," ").trim();if(!t){dit("Rien à lire en français ici.","reflechit");return;}
 dit("Je lis la page.","parle");ajoute(`<div class="gx-chips">${chip("Arrêter la lecture","gxStop()","pause",1)}</div>`);const v=lsG("gx-voix",false);taisToi();setTimeout(()=>{dis(t.slice(0,6000));},v?2500:200);}
G.gxStop=()=>{taisToi();expr("");};

/* ---------- Traitement d'une demande ---------- */
let dernierQ="";
async function traite(q){try{await traite0(q);}finally{majSug();}}
/* ---------- Politesse : salutations, ça va, merci, au revoir (01/01/2027) ---------- */
let ATT_CV=false,ATT_WO=false;
const R_SALAM=/^(as+ ?)?(sala+m\w*|assala+m\w*|asala+m\w*|aslm|slm)( ?(a?l[ae]y?k[ou]u?m\w*|alaikum|alaykum))?( wa rahmatu\w*)?( ?wa ?llah\w*)?( wa barakatu\w*)?(?= |$)/;
const R_BONJ=/^(bonjour|bonsoir|bonne matinee|bon apres midi|salut|coucou|hello|hi|hey|bjr|bsr|slt|cc|yo)(?= |$)/;
const R_CV=/^(ca va|cv|sa va|ca va bien|comment ca va|comment vas tu|comment tu vas|comment allez vous|tu vas bien|vous allez bien|la forme|tu te portes bien|ca roule|ca dit quoi)( mara)?( et toi)?$/;
const R_WCV=/^(nanga def|na nga def|nangadef|nanga deff|naka nga def|naka nga fanane|naka nga yendoo|jamm nga am|jamm nga fanane|mbaa jamm|mbaa jam|ana waa ker ga|naka waa ker ga)( mara)?( yow nag| yow)?$/;
const R_BIEN=/^(ca va|ca va bien|ca va et toi|bien|tres bien|tranquille|nickel|super|pas mal|alhamdoulillah|alhamdulillah|alhamdulilah|hamdoulillah|hamdoulilah|hamdulillah|el hamdoulillah|maa ngi fi|mangi fi|maangi fi|maa ngi fi rekk|mangi fi rek|jamm rekk|jamm rek|jamm|jam rek|oui|ok|cool)( mara)?( merci)?( et toi)?( alhamdoulillah| alhamdulillah)?$/;
const R_BOF=/^(bof|moyen|pas trop|pas bien|fatigue|bof bof|ca va pas)( mara)?$/;
const R_MERCI=/(^| )(merci|mrc|mci|thanks|barakallah\w*|baarakallah\w*|jazakallah\w*|jerejef\w*|jerrejef|jarajef|dieuredieuf|jaajeuf|jaajef)( |$)/;
const R_BYE=/^(au revoir|aurevoir|a plus|a bientot|a tout a l heure|a demain|bye|bye bye|bonne nuit|bonne journee|bonne soiree|ciao|tchao|ba beneen|ba benneen|ba beneen yoon|ba suba|ba ci kanam|maa ngi dem|mangi dem|je m en vais|je te laisse)( mara)?( merci)?$/;
const R_QUI=/^(qui es tu|tu es qui|t es qui|c est qui mara|qui est mara|ton nom|comment tu t appelles|tu t appelles comment|tu sers a quoi|que sais tu faire|tu fais quoi|qu est ce que tu sais faire|que peux tu faire|tu peux faire quoi|kan nga|yow kan nga)( mara)?$/;
const R_OK=/^(ok|okay|dac|d accord|daccord|cool|super|top|parfait|genial|c est bon|entendu|waaw|waw)( mara)?$/;
const SAIT="Je peux ouvrir une page, chercher dans les leçons et les livres, lancer un son ou programmer ton Wird.";
const prA=()=>{try{const p=prenomA();return p?", "+E(p):"";}catch(e){return "";}};
function politesse(t){
 const n=t.split(" ").length;
 if(ATT_CV&&n<=7&&R_BIEN.test(t)){const wo=ATT_WO;ATT_CV=false;dit(wo?"Alhamdulillah ! Lan laa la mën a def ?":"Alhamdulillah ! Qu'est-ce que je peux faire pour toi ?","felicite");return true;}
 if(ATT_CV&&R_BOF.test(t)){ATT_CV=false;dit("Courage, ça ira mieux inshaa Allah. Je suis là si tu as besoin de quelque chose.","salue");return true;}
 ATT_CV=false;
 let rest=t,sal="";const ms=t.match(R_SALAM),mb=ms?null:t.match(R_BONJ);
 if(ms){sal="salam";rest=t.slice(ms[0].length).trim();}else if(mb){sal="bonj";rest=t.slice(mb[0].length).trim();}
 rest=rest.replace(/^mara( |$)/,"").trim();
 const tH=new Date().getUTCHours(),bj=tH<18?"Bonjour":"Bonsoir";
 const salTxt=sal==="salam"?`Wa ʿalaykum as-salâm${prA()} !`:sal?`${bj}${prA()} !`:"";
 if(sal&&!rest){dit(`${salTxt} Que puis-je faire pour toi ?`,"salue");return true;}
 if(R_WCV.test(rest)){ATT_CV=true;ATT_WO=true;dit(`${salTxt?salTxt+" ":""}Maa ngi fi rekk, alhamdulillah ! Yow nag ?`,"salue");return true;}
 if(R_CV.test(rest)){ATT_CV=true;ATT_WO=false;dit(`${salTxt?salTxt+" ":""}Alhamdulillah, ça va bien, merci ! Et toi ?`,"salue");return true;}
 if(sal)return {rest,salut:salTxt};
 if(R_QUI.test(t)){dit(`Je suis <b>${E(GX_NOM)}</b>, ton guide MaraXib. ${SAIT}`,"salue");return true;}
 if(R_BYE.test(t)){const wo=/^(ba |maa ngi dem|mangi dem)/.test(t);dit(wo?"Ba beneen yoon, inshaa Allah !":/nuit/.test(t)?"Bonne nuit, que Dieu te garde !":/journee/.test(t)?"Bonne journée, à bientôt inshaa Allah !":/soiree/.test(t)?"Bonne soirée, à bientôt inshaa Allah !":"Au revoir, à bientôt inshaa Allah !","salue");return true;}
 if(R_MERCI.test(t)&&n<=7&&!/^(joue|lance|ecoute|mets|met|ouvre|cherche|programme|rappel)/.test(t)){const m=t.match(R_MERCI)[2];dit(/^(baa?rakallah|jazakallah)/.test(m)?"Wa fîka barakallah ! Je reste là.":/^(jerr?ejef|jarajef|dieuredieuf|jaaj)/.test(m)?"Ñoo ko bokk ! Maa ngi fi.":"Avec plaisir ! Je reste là si tu as besoin.","felicite");return true;}
 if(R_OK.test(t)){dit("Parfait ! Je reste là.","felicite");return true;}
 return false;}
async function traite0(q){q=String(q||"").trim();if(!q)return;dernierQ=q;M&&M.classList.remove("gx-plein");moi(q);expr("reflechit");
 let t=gN(q);
 try{
 const P0=politesse(t);if(P0===true)return;if(P0&&P0.rest){dit(P0.salut,"salue");t=P0.rest;}
 if(await extras(t))return;
 if(/^(merci|barakallah|baarakallah)/.test(t)){dit("Avec plaisir ! Je reste là.","felicite");return;}
 if(/^(stop|arrete|arreter|tais toi|silence)$/.test(t)){taisToi();try{P.pause();}catch(e){}dit("D'accord.","salue");return;}
 if(/(visite|fais moi visiter|presente moi l app|presente l app|presentation de l app|decouvrir l app|tour de l app)/.test(t)){ferme();setTimeout(()=>visite(true),200);return;}
 if(/(aujourd hui|quoi de neuf|ce qui compte|qu est ce qui se passe|cette semaine|ce soir)$|^aujourd hui/.test(t)&&!/verset|beuyit|parole|programme mon|rappel/.test(t)){
  dit("Voici ce qui compte aujourd'hui.","montre");const L=aujourdHui();const lv=await lives();ajoute(groupe("",[...lv,...L].map(ligne)));if(!L.length&&!lv.length)dit("Rien de particulier aujourd'hui.");return;}
 if(/^(reprendre|reprends|continuer|continue|ou j en etais|ou en etais je|ma derniere lecon|derniere lecon)/.test(t)){reprendre();return;}
 if(/\b(quiz|teste moi|interroge moi|questionne moi)\b/.test(t)){gxQuiz();return;}
 if(/(lis la page|lis cette page|lis le texte|lis la lecon|lis cette lecon|lis moi|a voix haute|lire la page)/.test(t)){lirePage();return;}
 if(/^(aide|help|au secours|aidez moi|aide moi)$/.test(t)){if(typeof aideDe==="function"&&aideDe(hAct()))gxAidePage();else{dit("Je peux ouvrir une page, chercher dans les textes, lancer un son ou programmer un rappel.","montre");ajoute(`<div class="gx-g">${FAQ.slice(0,5).map(ligneFaq).join("")}</div>`);}return;}
 if(/\b(programme|programmer|programmes|rappel|rappelle|rappeler|reveille|alarme)\b/.test(t)&&heure(t)){programme(t);return;}
 const mj=t.match(/^(?:(?:est ce que |peux tu |tu peux |pouvez vous |je veux |je voudrais |j aimerais )*)(joue|jouer|lance|lancer|ecoute|ecouter|fais moi ecouter|fais ecouter|mets moi|mets|met|mettre)\s+(.+)$/);
 if(mj){await joue(mj[2]);return;}
 /* ouvrir une page */
 const mo=t.match(/^(?:(?:est ce que |peux tu |tu peux |pouvez vous |je veux |je voudrais |j aimerais )*)(ouvre moi|ouvre|ouvrir|va a|va au|va aux|va sur|va dans|va|aller a|aller au|aller|montre moi|montre|affiche|emmene moi|emmene|amene moi|conduis moi|voir|je cherche la page|page)\s+(.+)$/);
 const cherche=t.match(/^(cherche|chercher|trouve|trouver|recherche|ou parle t on de|ou parle ton de|parle moi de|que dit|qu est ce que dit)\s+(.+)$/);
 const quest=/^(comment|pourquoi|quand|combien|qu est ce|c est quoi|est ce|quel|quelle|quels|quelles|que |qui |ou )/.test(t)||/\?\s*$/.test(q);
 let cible=sansArt(mo?mo[2]:cherche?cherche[2]:t);
 /* 1. mots courants */
 if(!cherche&&!quest){const s=SYN.find(([r])=>r.test(cible));if(s){const R=await correspondances(cible);const it=(R.find(x=>x.it.h===s[1])||{}).it;aller(s[1],`J'ouvre <b>${E(it?it.t:cap2(cible))}</b>.`);return;}}
 /* 2. sourates : « sourate yasin », « yasin » */
 if(!cherche&&/^sourate\s/.test(cible)){const s=trouveSourate(cible);if(s){aller("#sourate-"+s,`J'ouvre la sourate <b>${E(SOU()[s-1].nom)}</b>.`);return;}}
 /* 3. leçons par sujet : « leçon ablutions » */
 if(!cherche&&/^(lecon|lecons|cours)\s+/.test(cible)){const sujet=cible.replace(/^(lecon|lecons|cours)\s+(sur |de |des |du |la |l )?/,"");const PL=await passages(sujet,40);const Lc=PL.L.filter(x=>x.g==="Leçons");
  const vu=new Map();Lc.forEach(x=>{if(!vu.has(x.h))vu.set(x.h,{x,n:0});vu.get(x.h).n++;});const tri=[...vu.values()].sort((a,b)=>b.n-a.n);
  try{const D=GD;const tt=[];D.themes.forEach(th=>(D.lecons[th.k]||[]).forEach((l,i)=>{if(motsCles(sujet).map(sA).every(m=>sA(l.t).includes(m.length>5?m.replace(/s$/,""):m)))tt.push({h:`#lecons-${th.k}-${i+1}`,t:l.t,s:th.t+" · leçon "+(i+1)});}));
   if(tt.length===1){aller(tt[0].h,`J'ouvre la leçon <b>${E(tt[0].t)}</b>.`);return;}
   if(tt.length>1){dit(`${tt.length} leçons sur « ${E(sujet)} ».`,"montre");ajoute(groupe("",tt.slice(0,8).map(x=>ligne({...x,ic:"livre"}))));return;}}catch(e){}
  if(tri.length){dit(`Les leçons qui parlent de « ${E(sujet)} ».`,"montre");ajoute(groupe("",tri.slice(0,6).map(({x})=>ligne({t:x.src.split(" · ").slice(0,2).join(" · "),s:strip(x.t).slice(0,80),ic:"livre",h:x.h}))));return;}}
 /* 4. pages et titres */
 const R=cherche?[]:await correspondances(cible);
 const top=R[0];
 if(!cherche&&!quest&&top&&top.s>=.95&&(!R[1]||R[1].s<top.s-.04||R[1].it.h===top.it.h)){aller(top.it.h,`J'ouvre <b>${E(top.it.t)}</b>.`);return;}
 /* 5. réponses sur l'appli + passages + pages */
 const F=faq(t);const PS=await passages(cherche?cherche[2]:cible);
 const pages=R.filter(x=>x.s>=.6).slice(0,5).map(x=>ligne({t:x.it.t,s:x.it.s?x.it.g+" · "+x.it.s:x.it.g,ic:x.it.i,h:x.it.h}));
 const nbP=PS.L.length+PS.B.length;
 if(!F.length&&!nbP&&!pages.length){dit(`Je n'ai pas encore de réponse pour « ${E(q)} ». ${SAIT} Essaie par exemple « Wird Ma'houz » ou « leçon ablutions ».`,"reflechit");
  ajoute(`<div class="gx-chips">${chipQ("aide","info","Aide de l'appli",1)}${chip("Visite guidée","gxVisite()","oeil")}</div>`);return;}
 dit(F.length?`<b>${E(F[0][1])}</b> · ${E(F[0][2])}`:pages.length&&!nbP?"Voici ce que j'ai trouvé.":`Voici ${nbP>1?"les passages":"le passage"} des textes de l'appli${pages.length?", et les pages":""}.`,F.length||pages.length?"montre":"montre");
 if(F.length){const f=F[0];if(f[3].length)ajoute(`<div class="gx-chips">${f[3].map(([l,h])=>/^js:/.test(h)?chip(l,h.slice(3),"droite",1):`<a class="gx-ch or" href="${h}" onclick="gxFerme()">${E(l)}</a>`).join("")}</div>`);if(F[1])ajoute(`<div class="gx-g">${F.slice(1,3).map(ligneFaq).join("")}</div>`);}
 if(pages.length)ajoute(groupe("Pages",pages));
 if(PS.L.length)ajoute(`<div class="gx-g"><h3>Dans les textes</h3>${PS.L.map(x=>carteP(x,PS.M2)).join("")}</div>`);
 if(PS.B.length)ajoute(`<div class="gx-g"><h3>Dans les xassidas</h3>${PS.B.map(carteB).join("")}${PS.B.length>=3?`<a class="gx-ch or" href="#recherche" onclick="qR=${E(JSON.stringify(motsCles(cible).join(" ")))};gxFerme()" style="align-self:flex-start">Tous les beuyits</a>`:""}</div>`);
 }catch(e){try{console.warn("gx",e);}catch(_){}dit("Un souci est arrivé. Réessaie, ou utilise la recherche.","reflechit");ajoute(groupe("",[ligne({t:"Recherche",ic:"loupe",h:"#cherche"})]));}}
const cap2=s=>s.charAt(0).toUpperCase()+s.slice(1);
G.gxTraite=t=>traite(t);

/* ---------- Visite guidée ---------- */
const ETAPES=[
 {sel:'#navBas a[href="#accueil"],#navHaut a[href="#accueil"]',t:"<b>Accueil</b> : la prochaine prière, le Wird Ma'houz et les nouveautés."},
 {sel:'#navBas a[href="#les-xassidas"],#navHaut a[href="#les-xassidas"]',t:"<b>Xassidas</b> : les Drous en PDF, l'écoute et la répétition."},
 {sel:'#navBas a[href="#dahira"],#navHaut a[href="#dahira"]',t:"<b>Dahira</b> : le Dahira du dimanche, la Ziar, les leçons et l'histoire."},
 {sel:'#navBas a[href="#al-quran"],#navHaut a[href="#al-quran"]',t:"<b>Al-Qur'an</b> : lire et écouter le Coran."},
 {sel:'#navBas a[href="#medias"],#navHaut a[href="#medias"]',t:"<b>Médias</b> : podcasts, directs et écoute."},
 {sel:"#btnCherche",t:"<b>Recherche</b> : un mot, et tout le contenu de l'appli."},
 {sel:"#btnBoite",t:"<b>Notifications</b> : vos rappels et les nouvelles du Dahira."},
 {sel:"#btnCompte",t:"<b>Mon compte</b> : connexion et carte de membre."},
 {sel:"#btnAide",t:"Et moi, Mara : <b>écris ou parle-moi</b>, je t'emmène où tu veux."}];
let TOUR=null;
function visible(sel){for(const s of sel.split(",")){const e=document.querySelector(s);if(e){const r=e.getBoundingClientRect();if(r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight)return e;}}return null;}
function visite(direct){if(TOUR)return;lsS("gx-tour",1);arreteBulle();
 TOUR=document.createElement("div");TOUR.className="gx-tour";TOUR.setAttribute("role","dialog");TOUR.setAttribute("aria-label","Visite guidée");
 TOUR.innerHTML=`<span class="gx-spot vide"></span><div class="gx-tc"></div>`;document.body.appendChild(TOUR);
 const L=ETAPES.filter(e=>visible(e.sel));let i=direct&&L.length?0:-1;const fin=()=>{if(!TOUR)return;TOUR.remove();TOUR=null;removeEventListener("resize",place);};
 const place=()=>{if(!TOUR)return;const sp=TOUR.querySelector(".gx-spot"),c=TOUR.querySelector(".gx-tc");
  if(i<0){sp.classList.add("vide");sp.style.left="50%";sp.style.top="50%";c.style.top="";c.style.bottom="";c.style.top=Math.max(20,(innerHeight-c.offsetHeight)/2)+"px";return;}
  const e=visible(L[i].sel);if(!e){sp.classList.add("vide");return;}const r=e.getBoundingClientRect(),p=6;sp.classList.remove("vide");
  Object.assign(sp.style,{left:(r.left-p)+"px",top:(r.top-p)+"px",width:(r.width+2*p)+"px",height:(r.height+2*p)+"px",borderRadius:r.height>60?"18px":"999px"});
  if(r.top>innerHeight/2){c.style.top="";c.style.bottom=(innerHeight-r.top+18)+"px";}else{c.style.bottom="";c.style.top=(r.bottom+18)+"px";}};
 const montre=()=>{const c=TOUR.querySelector(".gx-tc");
  if(i<0){c.innerHTML=`<div class="gx-intro"><span class="gx-grand"><img src="${IMG.b}" alt=""></span><p>As-salâmu ʿalaykum ! Je suis <b>${E(GX_NOM)}</b>, ton guide. Je te montre l'appli en quelques secondes.</p></div><div class="gx-tb"><span class="gx-dots"></span><button type="button" class="gx-pass">Plus tard</button><button type="button" class="gx-suiv">Commencer</button></div>`;}
  else c.innerHTML=`<div class="gx-tr">${avatar()}<p>${L[i].t}</p></div><div class="gx-tb"><span class="gx-dots">${L.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</span><button type="button" class="gx-pass">${i<L.length-1?"Passer":""}</button><button type="button" class="gx-suiv">${i<L.length-1?"Suivant":"Terminer"}</button></div>`;
  const av=c.querySelector(".gx-av");if(av)expr(i===L.length-1?"felicite":"montre",av);
  c.querySelector(".gx-pass").onclick=fin;c.querySelector(".gx-suiv").onclick=()=>{i++;if(i>=L.length){fin();if(i===0)ouvre();return;}montre();};
  requestAnimationFrame(place);if(lsG("gx-voix",false))dis(c.querySelector("p").textContent);};
 addEventListener("resize",place);
 montre();}
G.gxVisite=()=>{ferme();setTimeout(()=>visite(true),220);};

/* ---------- Petite bulle près du bouton ---------- */
let BU=null,buT=0;
function arreteBulle(){if(BU){BU.remove();BU=null;}clearTimeout(buT);}
function bulle(t,s,act){arreteBulle();const b=q$("#btnAide");if(!b||document.querySelector(".modale,.gx-tour,#intro:not(.fin)"))return;const r=b.getBoundingClientRect();
 BU=document.createElement("div");BU.className="gx-bulle-h";BU.setAttribute("role","status");BU.innerHTML=`${E(t)}${s?`<small>${E(s)}</small>`:""}`;BU.style.top=(r.bottom+10)+"px";BU.style.right=Math.max(8,innerWidth-r.right-8)+"px";
 BU.onclick=()=>{arreteBulle();act&&act();};document.body.appendChild(BU);const ar=BU.querySelector?BU:null;if(ar){const off=innerWidth-r.right+r.width/2-14;BU.style.setProperty("--fl",off+"px");}
 b.classList.add("gx-pulse");setTimeout(()=>b.classList.remove("gx-pulse"),5600);buT=setTimeout(arreteBulle,12000);}
/* Présentation, une seule fois par téléphone ; la visite est proposée aux nouveaux */
(function premier(){if(lsG("gx-hello",false))return;let essais=0;const go=()=>{if(document.querySelector("#intro:not(.fin),.modale,.cx-plein")){if(essais++<30)setTimeout(go,1500);return;}
  lsS("gx-hello",1);let V={};try{V=JSON.parse(localStorage.getItem("djm-visites")||"{}");}catch(e){}const nouveau=Object.keys(V).length<=2;
  bulle(nouveau?`As-salâmu ʿalaykum ! Je suis ${GX_NOM}, ton guide.`:`Nouveau : ${GX_NOM}, ton guide !`,nouveau?"Touche-moi pour la visite de l'appli":"Écris ou parle-moi : je trouve tout",()=>{if(nouveau)visite(false);else ouvre();});};
 setTimeout(go,3500);})();

/* ===================== Ajouts du 22/12 (validés par Ousmane) ===================== */
/* ---------- 1. Mots wolof tapés ou dits ---------- */
const ftS=k=>{try{return ftSuiv(k)||1;}catch(e){return 1;}};
const WOLOF=[
 [/\b(njapp|njaap|wudu|woudou)\b/,()=>"#lecons-purification-4","Njàpp : les obligations de l'ablution"],
 [/\b(sangu set|sangou set|sangu|sangou|cangaay)\b/,()=>"#lecons-purification-10","Sangu set : le grand bain"],
 [/\b(tiim|tayammum|tayamoum)\b/,()=>"#lecons-purification-12","Tiim : le tayammum"],
 [/\b(laab|lab|laap)\b/,()=>"#lecons-purification-"+ftS("purification"),"Laab : la purification"],
 [/\b(julli|juli|jullit|diouli|dioulli)\b/,()=>"#lecons-priere-"+ftS("priere"),"Julli : la prière"],
 [/\b(waxtu|waxtu yi|waxtou)\b/,()=>"#horaires","Waxtu yi : les heures de prière"],
 [/^(xassidas?|xasidas?|xasaid|xasaayid|khassidas?|qasidas?)$/,()=>"#les-xassidas","Xassidas"],
 [/^(teere|tere|teere yi|jang yi|jang|diang|diangue)$/,()=>"#jang","Téere : les livres de Serigne Touba"],
 [/^(alxuraan|alxuran|alxurane|al xuraan|xuraan)$/,()=>"#al-quran","Al-Qur'an"],
 [/^(farata|faratay)$/,()=>"#lecons","Leçons"],
 [/^(kurels?|kourels?|kurell)$/,()=>"#repetition","Kurel"],
 [/^(ziaar|ziarra|ziyaara)$/,()=>"#ziar","Grande Ziar"],
 [/^(waaxtaan|waxtaan|waxtane)$/,()=>"#calendrier","Programme du Dahira"],
 [/\b(sama compte|sama kont)\b/,()=>"#compte","Mon compte"],
 [/\b(sama programme|sama prograam)\b/,()=>"#programme","Mon programme"]];
function wolof(t){if(/^(nanga def|na nga def|naka nga def|nanga deff|mbaa jamm|ana waa ker ga)/.test(t)){dit("Maa ngi fi rekk, alhamdulillah ! Lan laa la mën a def ?","salue");return true;}
 if(/^(jerejef|jerejeff|jerrejef|jarajef|dieuredieuf)/.test(t)){dit("Ñoo ko bokk ! Je reste là.","felicite");return true;}
 if(t.split(" ").length>5||/^(joue|jouer|lance|ecoute|mets|met|programme|rappel|cherche|trouve|ou |comment|quel|quand|explique)/.test(t))return false;const w=WOLOF.find(([r])=>r.test(t));if(!w)return false;
 if(/^(lan|lu|fan|naka|nan)\b/.test(t))return false;aller(w[1](),`J'ouvre <b>${E(w[2])}</b>.`);return true;}

/* ---------- 2. La voix de Mara (phrases enregistrées par Ousmane) ----------
   Déposer les fichiers dans assets/assistant/voix/ puis ajouter leur clé dans VOIX_OK. Rien ne joue tant que VOIX_OK est vide. */
const VOIX_OK=[];
const VOIX={salut:"Asalaamaalekum ! Dalal ak jàmm ci MaraXib.",bravo:"Masha Allah, baax na lool !",courage:"Bul tàyyi, dinga ko jàpp, inshaa Allah.",semaine:"Sa ayu-bés a ngi nii.",cherche:"Xaaral tuuti, maa ngi koy seet.",priere:"Ndax julli nga ba noppi ?"};
let VX_A=null,VX_SALUT=false;
function voix(k){if(!VOIX_OK.includes(k))return false;try{if(VX_A)VX_A.pause();VX_A=new Audio(`assets/assistant/voix/${k}.mp3?v=${GX_V}`);const p=VX_A.play();if(p)p.catch(()=>{});const av=q$("#gxM .gx-av");if(av){expr("parle",av);VX_A.onended=()=>expr("",av);}return true;}catch(e){return false;}}
G.gxVoixListe=()=>VOIX;

/* ---------- 3. Expliquer un beuyit, 4. Mémoriser ---------- */
async function beuyitCourant(num){if(!/^xassida-/.test(hAct())||!XAS_COUR||!XAS_COUR.n)return null;const d=await bayt(XAS_COUR.n);
 let i=num?num-1:-1;if(i<0){const L=[...document.querySelectorAll("#app .bayt-x")],e=L.find(x=>x.getBoundingClientRect().top>70);i=e?(+e.id.replace(/\D/g,"")||1)-1:0;}
 const b=d.b[i];return b?{d,b,i,n:XAS_COUR.n,t:XAS_COUR.t}:null;}
G.gxExplique=async num=>{if(!M)ouvre();vide();const o=await beuyitCourant(num);
 if(!o){dit("Ouvre une xassida, puis touche mon petit portrait sur un beuyit.","reflechit");ajoute(groupe("",[ligne({t:"Xassidas",ic:"xassidas",h:"#les-xassidas"})]));return;}
 const {b,i,t}=o;dit(`<b>${E(t)}</b> · beuyit ${i+1}`,"montre");
 ajoute(`<div class="gx-pas gx-bx"><p class="gx-ar" lang="ar" dir="rtl">${b.a.map(E).join("<br>")}</p>${b.tr&&b.tr.length?`<p class="gx-tr"><b>Transcription</b><br>${b.tr.map(E).join("<br>")}</p>`:""}${b.fr?`<p><b>Sens</b><br>${E(b.fr)}</p>`:`<p class="gx-src">Pas encore de traduction pour ce beuyit.</p>`}<span class="gx-src"><span>Texte de l'appli</span></span></div>`);
 ajoute(`<div class="gx-chips">${b.tr&&b.tr.length?chip("Mémoriser ce beuyit",`gxMemo(${i+1})`,"repetition",1):""}${i>0?chip("← Beuyit "+i,`gxExplique(${i})`,""):""}${i<o.d.b.length-1?chip("Beuyit "+(i+2)+" →",`gxExplique(${i+2})`,""):""}</div>`);setTimeout(haut,60);};
let MEMO=null;
G.gxMemo=async(num,niv)=>{if(!M)ouvre();const o=await beuyitCourant(num);if(!o||!o.b.tr||!o.b.tr.length){dit("Pas de transcription pour ce beuyit.","reflechit");return;}
 niv=niv||1;M.classList.add("gx-plein");vide();const mots=o.b.tr.join(" · ").split(/\s+/),idx=mots.map((w,k)=>({w,k})).filter(x=>x.w.length>2&&x.w!=="·");
 const nb=Math.min(idx.length,niv===1?2:niv===2?4:idx.length);let g=(o.i+1)*31+niv*7;const rnd=()=>{g=(g*9301+49297)%233280;return g/233280;};
 const cache=[];const pool=idx.slice();while(cache.length<nb&&pool.length)cache.push(pool.splice(Math.floor(rnd()*pool.length),1)[0].k);cache.sort((a,b)=>a-b);
 const autres=[];o.d.b.forEach((x,j)=>{if(j!==o.i)(x.tr||[]).join(" ").split(/\s+/).forEach(w=>{if(w.length>2)autres.push(w);});});
 MEMO={o,num:o.i+1,niv,mots,cache,pos:0,ok:0,autres};
 dit(`Mémorise le beuyit ${o.i+1} · niveau ${niv}/3. Retrouve les mots cachés.`,"montre");
 ajoute(`<div class="gx-pas gx-bx"><p class="gx-ar" lang="ar" dir="rtl">${o.b.a.map(E).join("<br>")}</p><p class="gx-tr gx-memo" id="gxMemoT"></p><div class="gx-ch-r" id="gxMemoC"></div></div>`);memoMaj();setTimeout(haut,60);};
function memoMaj(){const m=MEMO,T=q$("#gxMemoT"),Ch=q$("#gxMemoC");if(!m||!T)return;
 T.innerHTML=m.mots.map((w,k)=>{const c=m.cache.indexOf(k);if(c<0)return E(w);if(c<m.pos)return `<span class="gx-trou ok">${E(w)}</span>`;return `<span class="gx-trou${c===m.pos?" ici":""}">${"·".repeat(Math.min(8,w.length))}</span>`;}).join(" ");
 if(m.pos>=m.cache.length){const tout=m.ok===m.cache.length;Ch.innerHTML="";dit(tout?`Bravo ! ${m.ok} / ${m.cache.length}.`:`${m.ok} / ${m.cache.length}. Encore une fois ?`,tout?"felicite":"reflechit");if(tout)voix("bravo");
  ajoute(`<div class="gx-chips">${m.niv<3&&tout?chip("Niveau "+(m.niv+1),`gxMemo(${m.num},${m.niv+1})`,"repetition",1):chip("Recommencer",`gxMemo(${m.num},${m.niv})`,"reset",1)}${m.num<m.o.d.b.length?chip("Beuyit suivant",`gxMemo(${m.num+1},1)`,"droite"):""}${chip("Fermer","gxFerme()","")}</div>`);return;}
 const bon=m.mots[m.cache[m.pos]],nk=w=>w.toLowerCase().replace(/[^a-zʿ'-]/g,""),fx=[];const P=m.autres.filter(w=>nk(w)!==nk(bon));while(fx.length<3&&P.length){const w=P.splice(Math.floor(Math.random()*P.length),1)[0];if(!fx.some(x=>nk(x)===nk(w)))fx.push(w);}
 const ch=[bon,...fx].sort(()=>Math.random()-.5);Ch.innerHTML=ch.map(w=>`<button type="button" data-w="${E(w)}" onclick="gxMemoRep(this)">${E(w)}</button>`).join("");}
G.gxMemoRep=b=>{const m=MEMO;if(!m)return;const bon=m.mots[m.cache[m.pos]];if(b.dataset.w===bon){m.ok+=b.classList.contains("raté")?0:1;m.pos++;expr("felicite");memoMaj();}else{b.classList.add("faux");b.disabled=true;[...b.parentNode.children].forEach(x=>x.classList.add("raté"));expr("reflechit");}};
/* petit portrait de Mara sur chaque beuyit : un toucher l'explique */
function poseMaraBeuyits(){if(!/^xassida-/.test(hAct()))return;document.querySelectorAll("#app .bayt-x:not(.gx-bm)").forEach(c=>{c.classList.add("gx-bm");const n=+c.id.replace(/\D/g,"");if(!n)return;
 const b=document.createElement("button");b.type="button";b.className="gx-bmb";b.setAttribute("aria-label","Mara explique le beuyit "+n);b.onclick=e=>{e.stopPropagation();gxExplique(n);};c.appendChild(b);});}

/* ---------- 5. Ma semaine ---------- */
const isoD=t=>new Date(t).toISOString().slice(0,10);
async function maSemaine(){const a=(typeof aujUTC==="function"?aujUTC():Date.now()),J=Array.from({length:7},(_,k)=>a-k*864e5),K=J.map(isoD),L=[];
 let O={};try{O=objLire();}catch(e){}const nw=K.filter(k=>O[k]&&O[k].w).length,nx=K.filter(k=>O[k]&&O[k].x).length;
 L.push({t:`Wird Ma'houz : ${nw} jour${nw>1?"s":""} sur 7`,s:nx?`Xassida du jour : ${nx} / 7`:"Objectif du jour",ic:"wirdm",h:"#wird-mahfouz",v:nw});
 try{const S=lireSuivi();if(S.deb){let f=0,h=0;K.forEach(k=>{const R=S.j[k]||{};Object.values(R).forEach(r=>{f++;if(r&&r.a)h++;});});L.push({t:`Prières cochées : ${f} sur 35`,s:`${h} à l'heure`,ic:"horloge",h:"#horaires",v:f});}
  else L.push({t:"Prières : suivi pas encore commencé",s:"Coche tes prières dans Heures de prière",ic:"horloge",h:"#horaires"});}catch(e){}
 let nl=0;try{Object.values(FT).forEach(v=>{if(v&&v.d&&K.includes(v.d))nl++;});}catch(e){}
 try{Object.values(lireEtat()).forEach(v=>{if(v&&v.ok&&v.d){const p=String(v.d).split("-").map(Number);if(p.length===3&&K.includes(isoD(Date.UTC(p[0],p[1]-1,p[2]))))nl++;}});}catch(e){}
 L.push({t:`Leçons réussies : ${nl}`,s:"Farata et Apprendre à lire",ic:"livre",h:"#parcours",v:nl});
 try{if(COMPTE&&COMPTE.c){await tokFb();const S=(await fsList("seances")).filter(x=>x.date&&K.includes(x.date));if(S.length){const R=await Promise.all(S.map(x=>fsGet(`/seances/${x.id}/presents/${encodeURIComponent(COMPTE.c)}`).catch(()=>null)));const p=R.filter(Boolean).length;L.push({t:`Présences : ${p} sur ${S.length}`,s:"Séances du Dahira",ic:"dahira",h:"#ma-presence",v:p});}}}catch(e){}
 return {L,nw,nl};}
G.gxSemaine=async()=>{if(!M)ouvre();vide();dit("Je prépare ta semaine…","reflechit");const r=await maSemaine();vide();const pr=(()=>{try{return prenomA();}catch(e){return "";}})();
 const top=r.nw>=5||r.nl>=3;dit(`<b>Ta semaine${pr?", "+E(pr):""}</b> · ${top?"Masha Allah, belle semaine ! Continue comme ça.":r.nw>=2?"C'est bien parti. Vise un jour de plus la semaine prochaine.":"Chaque petit pas compte. On reprend ensemble cette semaine ?"}`,top?"felicite":"montre");voix(top?"bravo":"semaine");
 ajoute(groupe("",r.L.map(ligne)));lsS("gx-sem",isoD(Date.now()));};
function semaineVendredi(){try{const d=new Date();if(d.getUTCDay()!==5||d.getUTCHours()<9)return;if(lsG("gx-sem","")===isoD(d))return;if(!lsG("gx-hello",false))return;
 setTimeout(()=>bulle("Ta semaine est prête","Mara te fait le bilan du vendredi",()=>gxSemaine()),6000);}catch(e){}}

/* ---------- 6. Questions du Dahira ---------- */
async function evenementsAVenir(){if(!COMPTE)return null;try{await tokFb();const auj=isoJ();return (await fsList("evenements")).filter(x=>x.date>=auj).sort((a,b)=>String(a.date).localeCompare(String(b.date)));}catch(e){return null;}}
const jourTxt=iso=>{try{return dateFr(Date.parse(iso+"T00:00:00Z"));}catch(e){return iso;}};
async function prochainKurel(){const E2=await evenementsAVenir();
 if(E2===null&&!COMPTE){dit("Connecte-toi pour voir les répétitions annoncées par le bureau.","reflechit");ajoute(groupe("",[ligne({t:"Mon compte",ic:"compte",h:"#compte"}),ligne({t:"Répétition des kurels",ic:"kurel",h:"#repetition"})]));return;}
 const k=(E2||[]).find(x=>/kurel|kourel|repet/i.test(sA((x.titre||"")+" "+(x.details||""))));
 if(k){dit(`Prochaine répétition : <b>${E(k.titre)}</b>, ${E(jourTxt(k.date))}${k.heure?" à "+E(k.heure):""}${k.lieu?", "+E(k.lieu):""}.`,"montre");ajoute(groupe("",[ligne({t:"Répétition des kurels",ic:"kurel",h:"#repetition"})]));return;}
 let m="";try{if(NT.kurel&&NT.kurel.on&&NT.kurel.jours.length)m=` Ton rappel de kourel : ${joursTxt(NT.kurel.jours)} à ${hTxt(NT.kurel.h)}.`;}catch(e){}
 dit(`Le bureau n'a pas encore annoncé la prochaine répétition.${m}`,"reflechit");ajoute(groupe("",[ligne({t:"Répétition des kurels",ic:"kurel",h:"#repetition"}),ligne({t:"Mes rappels",ic:"cloche",h:"#notifications"})]));}
function prochainDahira(){try{const r=rdv();dit(`Prochain rendez-vous : <b>${E(r.titre||"Dahira")}</b>, ${E(r.date)} (${E(r.quand.toLowerCase())})${r.lieu?", "+E(r.lieu):""}${r.heure?" à "+E(r.heure):""}.`,"montre");ajoute(groupe("",[ligne({t:"Programme du Dahira",ic:"agenda",h:"#calendrier"})]));}catch(e){aller("#calendrier","J'ouvre le programme du Dahira.");}}
async function maCotisation(){let mois="";try{const n=new Date();mois=moisCle(n.getUTCFullYear(),n.getUTCMonth());}catch(e){}
 const nomM=(()=>{try{return moisTxt(mois);}catch(e){return "ce mois";}})();
 if(COMPTE&&COMPTE.uid){try{await tokFb();const L=await fsQuery("adiya","uid",COMPTE.uid),a=L.find(x=>x.mois===mois);
   if(a&&a.statut==="valide"){dit(`Adiya de ${E(nomM)} : <b>reçu par la commission ✓</b>`,"felicite");}
   else if(a){dit(`Adiya de ${E(nomM)} : <b>envoyé</b>, en vérification par la commission.`,"montre");}
   else dit(`Adiya de ${E(nomM)} : <b>pas encore envoyé</b>. ${E(ADIYA.montant)} à ${E(ADIYA.nom)}.`,"montre");
   ajoute(groupe("",[ligne({t:"Adiya",s:"Mes adiyas et reçus",ic:"monnaie",h:"#adiya"})]));return;}catch(e){}}
 const l=(()=>{try{return AD[mois];}catch(e){return null;}})();
 dit(l?`Adiya de ${E(nomM)} : tu l'as noté comme envoyé${l.moyen?" ("+E(l.moyen)+")":""}.`:`Connecte-toi pour voir tes adiyas reçus par la commission.`,"montre");
 ajoute(groupe("",[ligne({t:"Adiya",ic:"monnaie",h:"#adiya"}),...(COMPTE?[]:[ligne({t:"Mon compte",ic:"compte",h:"#compte"})])]));}
async function extras(t){
 if(wolof(t))return true;
 if(/\b(ma semaine|mon bilan|bilan de la semaine|ma ayu ?bes|sama ayu ?bes)\b/.test(t)){await gxSemaine();return true;}
 if(/(explique|expliquer|sens|signifie|veut dire|traduction).*(beuyit|bayt|vers|bait)|(beuyit|bayt|vers)\s*\d+.*(explique|sens)/.test(t)){const n=(t.match(/(\d+)/)||[])[1];await gxExplique(n?+n:0);return true;}
 if(/(memoris|apprendre par coeur|par coeur|retenir).*(beuyit|bayt|vers|xassida)?/.test(t)&&/^xassida-/.test(hAct())){const n=(t.match(/(\d+)/)||[])[1];await gxMemo(n?+n:0);return true;}
 if(/(prochain|prochaine|quand).*(kurel|kourel|repetition)/.test(t)){await prochainKurel();return true;}
 if(/(prochain|prochaine|quand).*(dahira|reunion|rendez vous)/.test(t)){prochainDahira();return true;}
 if(/(ma cotisation|mon adiya|mes adiyas|ou en est ma cotis|cotisation|adiya).*(ou|paye|recu|ce mois|en est)|^(ma cotisation|mon adiya)$|ou en est (ma|mon) (cotisation|adiya)/.test(t)){await maCotisation();return true;}
 if(/(mes presences|ma presence|presences)/.test(t)){aller("#ma-presence","J'ouvre tes présences.");return true;}
 return false;}

/* ---------- Mara parle partout dans l'appli ---------- */
document.head.insertAdjacentHTML("beforeend",`<style id="gx-css2">
.gx-mini{display:inline-block;width:26px;height:26px;border-radius:50%;flex:none;vertical-align:middle;background:#fbfaf6 url("${IMG.v}") center 18%/118% no-repeat;border:1.5px solid var(--or,#ECC462)}
.toast .gx-mini{width:22px;height:22px;margin:-3px 8px -3px -6px}
.sp-dem .gx-mara{display:flex;flex-direction:column;align-items:center;gap:6px}
.sp-dem .gx-mara .gx-mini{width:72px;height:72px;border-width:2px;box-shadow:0 0 0 4px rgba(236,196,98,.15)}
.sp-dem .gx-mara small{font:700 .72rem var(--f-ui,system-ui);letter-spacing:.12em;text-transform:uppercase;color:var(--or,#ECC462)}
.gx-dit{display:flex;align-items:center;gap:10px;margin:14px 0 4px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(236,196,98,.3);cursor:pointer}
.gx-dit .gx-mini{width:34px;height:34px}
.gx-dit span{font:500 .9rem/1.35 var(--f-ui,system-ui);color:var(--perle,#fff)}
.gx-dit b{color:#f6dd96}
.gx-ent{display:inline-flex;align-items:center;gap:8px}
.gx-ent .gx-mini{width:24px;height:24px}
.bayt-x.gx-bm{position:relative}
.gx-bmb{position:absolute;left:8px;bottom:8px;width:26px;height:26px;border-radius:50%;padding:0;border:1.5px solid rgba(236,196,98,.85);background:#fbfaf6 url("${IMG.v}") center 18%/118% no-repeat;opacity:.85;cursor:pointer}
.gx-bx .gx-ar{font-family:var(--f-ar,serif);font-size:1.5rem;line-height:1.9;text-align:center;color:#fff}
.gx-bx .gx-tr{font-style:italic}
.gx-memo{font-size:1.02rem!important;line-height:2!important}
.gx-trou{display:inline-block;min-width:44px;border-bottom:2px dashed rgba(236,196,98,.6);color:rgba(236,196,98,.6);text-align:center;font-style:normal}
.gx-trou.ici{border-bottom-color:#f6dd96;background:rgba(236,196,98,.15);border-radius:4px}
.gx-trou.ok{color:#3fd28b;border-bottom:2px solid #3fd28b}
.gx-ch-r{display:flex;flex-wrap:wrap;gap:8px}
.gx-ch-r button{min-height:42px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font:500 .9rem var(--f-ui,system-ui);font-style:italic;cursor:pointer}
.gx-ch-r button.faux{border-color:#ff6b61;background:rgba(255,80,70,.18)}
</style>`);
const MINI=`<i class="gx-mini" aria-hidden="true"></i>`;
/* les messages courts de l'appli viennent de Mara */
try{const t0=G.toast;if(typeof t0==="function"){G.toast=function(t){t0.apply(this,arguments);const e=[...document.querySelectorAll(".toast")].pop();if(e&&!e.querySelector(".gx-mini")){e.insertAdjacentHTML("afterbegin",MINI);e.style.display="flex";e.style.alignItems="center";}};}}catch(e){}
/* « As-tu prié ? » : c'est Mara qui demande */
const DIT_P={statistiques:"Voici tes statistiques",parcours:"Voici ton parcours",boite:"Tes rappels et les nouvelles du Dahira","ma-presence":"Tes présences aux séances","mes-cotisations":"Tes cotisations"};
function decore(){
 document.querySelectorAll(".modale.sp-dem:not(.gx-d)").forEach(m=>{m.classList.add("gx-d");const em=m.querySelector(".boite>div");if(em&&/🕌/.test(em.textContent)){em.outerHTML=`<div class="gx-mara">${MINI}<small>${E(GX_NOM)}</small></div>`;}voix("priere");});
 const h=hAct();
 const s=q$("#suiviP .eyebrow");if(s&&!s.querySelector(".gx-mini")){s.classList.add("gx-ent");s.insertAdjacentHTML("afterbegin",MINI);s.lastChild.textContent=" Mara · tes prières à l'heure";}
 const o=q$("#objZ .obj-h b");if(o&&!o.querySelector(".gx-mini")){o.classList.add("gx-ent");o.insertAdjacentHTML("afterbegin",MINI);}
 const ob=q$("#objJ .obj-tete b");if(ob&&!ob.querySelector(".gx-mini")){ob.classList.add("gx-ent");ob.insertAdjacentHTML("afterbegin",MINI);}
 if(DIT_P[h]&&!q$("#app .gx-dit")){const w=q$("#app .tete-page")||q$("#app .wrap");const pr=(()=>{try{return prenomA();}catch(e){return "";}})();
  const html=`<div class="wrap etroit"><div class="gx-dit" role="note" onclick="gxSemaine()">${MINI}<span><b>${E(GX_NOM)}</b> · ${E(DIT_P[h])}${pr?", "+E(pr):""}.${h==="statistiques"||h==="parcours"?" Touche ici pour le bilan de la semaine.":""}</span></div></div>`;
  if(w){if(w.classList.contains("tete-page"))w.insertAdjacentHTML("afterend",html);else w.insertAdjacentHTML("afterbegin",html);}}
 poseMaraBeuyits();}
try{new MutationObserver(()=>{clearTimeout(decore._t);decore._t=setTimeout(decore,60);}).observe(document.body,{childList:true,subtree:true});}catch(e){}
setTimeout(decore,500);semaineVendredi();
})();
