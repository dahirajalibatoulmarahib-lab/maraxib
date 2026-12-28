/* Doll Xassida (23/12) : chacun réunit plusieurs xassidas en PDF en un seul recueil, rangé dans « Recueils ».
   Gardé sur le téléphone (clé localStorage « djm-doll »), pages gardées hors ligne (cache maraxib-hl).
   Pages : #doll-xassida (choisir), #doll-<id> (lire). Bloc des Recueils : blocDoll(), appelé dans Xassidas > Drous (vue PDF). */
(function(){
const CLE="djm-doll",MAXN=40;
let DL=[];try{DL=JSON.parse(localStorage.getItem(CLE)||"[]");if(!Array.isArray(DL))DL=[];}catch(e){DL=[];}
let SEL=[],FQ="",NOUVEAU="";
const sauve=()=>{try{localStorage.setItem(CLE,JSON.stringify(DL));}catch(e){toast("Ce téléphone n'a plus de place");}};
const cleX=p=>p.pdf||(p.pages&&p.pages.dir)||p.t;
const tous=()=>xasPdfTri();
/* 25/12 : les PDF du site sont passés sur R2 ; les recueils gardés avec l'ancienne adresse les retrouvent */
const neuve=k=>typeof k==="string"&&k.startsWith("assets/xassidas_pdf/")?XP(k.slice(20)):k;
const parCle=k=>{k=neuve(k);return tous().find(p=>cleX(p)===k);};
const pagesDe=p=>{const d=(p.pages&&p.pages.d)||1;return p.pages&&p.pages.n?Array.from({length:p.pages.n},(_,k)=>p.pages.dir+"/p"+String(k+d).padStart(2,"0")+".webp"):[];};
const couvDe=p=>p&&p.pages&&p.pages.n?pagesDe(p)[0]:"";
const xasDe=d=>d.x.map(parCle).filter(Boolean);
const nbP=L=>L.reduce((s,p)=>s+((p.pages&&p.pages.n)||0),0);
const ICD={plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 12.5l4.2 4.2L19 7"/>',poub:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',crayon:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',part:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'};
const icd=(k,s=20)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICD[k]}</svg>`;

/* Pages par Doll : enregistrées dans PAGES pour que route() les trouve */
function enregistre(d){PAGES["doll-"+d.id]=()=>pageDoll(d.id);}
DL.forEach(enregistre);

/* Recueils : rangée en haut de Xassidas > Drous */
window.blocDoll=function(){
 const cartes=DL.map(d=>{const L=xasDe(d),c=couvDe(L[0]);return `<a class="dl-c${d.id===NOUVEAU?" dl-neuf":""}" href="#doll-${d.id}"><span class="lc-couv dl-cv">${c?`<img src="${c}" alt="" loading="lazy" style="object-position:50% 0">`:`<span class="couv-x"><span class="orn-t">۞</span></span>`}<i class="lc-badge">${L.length}</i></span><b>${esc(d.n)}</b></a>`;}).join("");
 NOUVEAU="";
 return `<section class="dl-rec"><div class="dl-rt"><span class="eyebrow">Recueils</span>${DL.length?`<small>${DL.length}</small>`:""}</div>
 <div class="dl-rail"><a class="dl-c dl-plus" href="#doll-xassida" aria-label="Créer un Doll Xassida"><span class="dl-pc">${icd("plus",30)}</span><b>Doll Xassida</b></a>${(()=>{const n=typeof drProg==="function"?drProg().length:0;return `<a class="dl-c dl-plus dl-lim-t" href="#lim" aria-label="Lim${n?", "+n+" créés":""}"><span class="dl-pc">${ico("chapelet",30)}${n?`<i class="dl-nb">${n}</i>`:""}</span><b>Lim</b></a>`;})()}${cartes}</div></section>`;};

/* Choisir les xassidas */
/* Même nom, plusieurs PDF : on précise l'écriture (Arabe, Wolof…) comme dans Drous */
function versionDe(p){try{const V=tous().filter(x=>norm(x.t)===norm(p.t));return V.length>1?nomVersEs(V,V.find(x=>cleX(x)===cleX(p))):"";}catch(e){return "";}}
function grille(){const q=norm(FQ),L=tous().filter(p=>!q||norm(p.t).includes(q));
 return L.length?`<div class="lc-grille lc-petit dl-g">${L.map(p=>{const k=cleX(p),n=SEL.indexOf(k)+1;
  return `<button type="button" class="lc-carte dl-x${n?" on":""}" data-k="${esc(k)}" onclick="dollCoche(this)" aria-pressed="${!!n}"><span class="lc-couv">${couvDe(p)?`<img src="${couvDe(p)}" alt="" loading="lazy" style="object-position:50% 0">`:`<span class="couv-x"><span class="orn-t">۞</span></span>`}<i class="dl-rond">${n||""}</i></span><b>${esc(p.t)}</b>${versionDe(p)?`<small>${esc(versionDe(p))}</small>`:""}</button>`;}).join("")}</div>`
  :`<p class="muted centre" style="padding:24px 0">Aucune xassida</p>`;}
function barre(){const n=SEL.length;return `<div class="dl-barre${n?" on":""}" id="dlBarre"><span><b>${n}</b> xassida${n>1?"s":""}${n?` · ${pg(nbP(SEL.map(parCle).filter(Boolean)))}`:""}</span><button type="button" class="btn btn-or" ${n?"":"disabled"} onclick="dollLim()">Suivant</button></div>`;}
PAGES["doll-xassida"]=()=>`<div class="env-sobre"><section class="tete-k"><div class="wrap"><div class="dl-hero"><span class="dl-pc">${icd("plus",28)}</span><div><h1>Doll Xassida</h1><p>Un seul PDF</p></div></div></div></section>
 <div class="wrap" style="padding-top:14px;padding-bottom:150px"><div class="champ-r" style="margin-bottom:12px">${ico("loupe",20)}<input class="recherche" type="search" aria-label="Rechercher une xassida" placeholder="Rechercher" value="${esc(FQ)}" oninput="dollCherche(this.value)"></div>
 <div id="dlG">${grille()}</div></div>${barre()}</div>`;
window.dollCherche=v=>{FQ=v;$("#dlG").innerHTML=grille();};
window.dollCoche=b=>{const k=b.dataset.k,i=SEL.indexOf(k);if(i<0)SEL.push(k);else SEL.splice(i,1);
 document.querySelectorAll(".dl-x").forEach(e=>{const n=SEL.indexOf(e.dataset.k)+1;e.classList.toggle("on",!!n);e.setAttribute("aria-pressed",String(!!n));e.querySelector(".dl-rond").textContent=n||"";});
 $("#dlBarre").outerHTML=barre();};
window.dollVersDrous=()=>{try{ongletX="drous";vueEs.xas="pdf";}catch(e){}};

/* Lim du Doll (26/12, Ousmane) : pour chaque xassida, combien de fois la lire ; à la lecture, on la relit autant de fois avant de passer à la suivante */
let LIMS={};
const limLigne=(k,i)=>{const p=parCle(k),v=LIMS[k]||1;return `<div class="dl-ll"><span class="dl-lt">${esc(p?p.t:k)}</span><span class="dl-st"><button type="button" onclick="dollLimV(${i},-1)" aria-label="Moins">−</button><b>${v}</b><button type="button" onclick="dollLimV(${i},1)" aria-label="Plus">+</button></span></div>`;};
window.dollLim=()=>{if(!SEL.length)return;Object.keys(LIMS).forEach(k=>{if(!SEL.includes(k))delete LIMS[k];});
 const m=document.createElement("div");m.className="modale es-feuille";m.id="dlLimF";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label","Lim");
 m.innerHTML=`<div class="es-fond" onclick="this.parentNode.remove()"></div><div class="es-boite"><span class="es-poignee"></span><h3>Lim</h3><p>Combien de fois lire chaque xassida</p><div id="dlLimL">${SEL.map(limLigne).join("")}</div><button type="button" class="btn btn-or" style="width:100%;margin-top:14px" onclick="document.getElementById('dlLimF').remove();dollNom()">Suivant</button></div>`;
 document.body.appendChild(m);};
window.dollLimV=(i,d)=>{const k=SEL[i];if(!k)return;LIMS[k]=Math.max(1,Math.min(99,(LIMS[k]||1)+d));const L=$("#dlLimL");if(L)L.innerHTML=SEL.map(limLigne).join("");};
/* Où on en est dans chaque Doll (djm-doll-lim : { id : { rang : lectures faites } }) */
let LN={};try{LN=JSON.parse(localStorage.getItem("djm-doll-lim")||"{}")||{};}catch(e){LN={};}
const sauveLN=()=>{try{localStorage.setItem("djm-doll-lim",JSON.stringify(LN));}catch(e){}};
const limDe=(d,p)=>{const r=d.r||{};return r[cleX(p)]||1;};
const blocLim=(d,j,r)=>{const n=Math.min(((LN[d.id]||{})[j])||0,r),f=n>=r;return `<div class="dl-lim${f?" fini":""}" id="dlL${j}"><div class="dl-lp">${Array.from({length:Math.min(r,33)},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div>
 <button type="button" class="dl-lb" onclick="dollLimFait('${d.id}',${j},${r})" aria-label="${f?"Lim terminé":"Lecture terminée"}">${f?ico("check",22):`<b>${n}</b><small>/ ${r}</small>`}</button>
 <span class="dl-lx">${f?"Lim terminé":"Lecture terminée"}</span>${n?`<button type="button" class="dl-lz" onclick="dollLimZero('${d.id}',${j},${r})">${ico("reset",13)} Recommencer</button>`:""}</div>`;};
window.dollLimFait=(id,j,r)=>{const d=DL.find(x=>x.id===id);if(!d)return;LN[id]=LN[id]||{};const n=(LN[id][j]||0);if(n>=r){toast("Lim terminé · touchez Recommencer");return;}
 LN[id][j]=n+1;sauveLN();const e=$("#dlL"+j);if(e)e.outerHTML=blocLim(d,j,r);const f=n+1>=r;
 try{navigator.vibrate&&navigator.vibrate(f?[40,60,40,60,120]:25);}catch(x){}
 toast(f?`${r} / ${r} · qu'Allah l'accepte`:`${n+1} / ${r} · encore une fois`);
 setTimeout(()=>{if(!f)dollVa(j);else if($("#dlS"+(j+1)))dollVa(j+1);},800);};
window.dollLimZero=(id,j,r)=>{const d=DL.find(x=>x.id===id);if(!d||!LN[id])return;LN[id][j]=0;sauveLN();const e=$("#dlL"+j);if(e)e.outerHTML=blocLim(d,j,r);};

/* Nom du Doll */
function boiteNom(titre,val,ok){const m=document.createElement("div");m.className="modale dl-mod";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label",titre);
 m.innerHTML=`<div class="dl-boite"><h3>${titre}</h3><input id="dlNom" maxlength="${MAXN}" value="${esc(val)}" autocomplete="off" enterkeyhint="done"><div class="dl-cpt"><span id="dlCpt">${val.length}</span>/${MAXN}</div><div class="dl-bts"><button type="button" class="dl-an">Annuler</button><button type="button" class="btn btn-or dl-ok">${ok}</button></div></div>`;
 document.body.appendChild(m);const I=m.querySelector("#dlNom");setTimeout(()=>{I.focus();I.select();},60);
 I.addEventListener("input",()=>{m.querySelector("#dlCpt").textContent=I.value.length;});
 return new Promise(res=>{const fin=v=>{m.remove();res(v);};m.querySelector(".dl-an").onclick=()=>fin(null);m.addEventListener("click",e=>{if(e.target===m)fin(null);});
  const go=()=>{const v=I.value.trim().slice(0,MAXN);if(!v){I.focus();return;}fin(v);};m.querySelector(".dl-ok").onclick=go;I.addEventListener("keydown",e=>{if(e.key==="Enter")go();if(e.key==="Escape")fin(null);});});}
function nomLibre(){let n=DL.length+1;while(DL.some(d=>d.n==="Doll "+n))n++;return "Doll "+n;}
window.dollNom=async()=>{if(!SEL.length)return;const n=await boiteNom("Nom du Doll",nomLibre(),"Créer");if(!n)return;
 const d={id:Date.now().toString(36),n,x:SEL.slice(),t:Date.now()};const R={};SEL.forEach(k=>{if((LIMS[k]||1)>1)R[k]=LIMS[k];});if(Object.keys(R).length)d.r=R;LIMS={};
 const ok=await garde(xasDe(d));DL.unshift(d);sauve();enregistre(d);SEL=[];FQ="";NOUVEAU=d.id;
 if(!ok)toast("Doll prêt · pages gardées à la prochaine connexion");
 dollVersDrous();location.hash="#les-xassidas";setTimeout(()=>{const e=document.querySelector(".dl-rec");if(e)e.scrollIntoView({behavior:"smooth",block:"center"});},250);};

/* Téléchargement : pages gardées sur le téléphone (lecture hors ligne) */
async function garde(L){if(!("caches" in window))return true;
 const m=document.createElement("div");m.className="modale dl-mod";m.innerHTML=`<div class="dl-boite dl-tel"><b id="dlTl">Téléchargement 1/${L.length}</b><span class="dl-pb"><i id="dlPb"></i></span></div>`;document.body.appendChild(m);
 let ok=true;try{const c=await caches.open(typeof HL_C!=="undefined"?HL_C:"maraxib-hl");
  for(let j=0;j<L.length;j++){$("#dlTl").textContent=`Téléchargement ${j+1}/${L.length}`;const U=pagesDe(L[j]);
   for(let p=0;p<U.length;p++){const u=new URL(U[p],location.href).href;try{if(!(await c.match(u))){const r=await fetch(u);if(r.ok)await c.put(u,r);else ok=false;}}catch(e){ok=false;}
    $("#dlPb").style.width=((j+(p+1)/U.length)/L.length*100)+"%";}}
 }catch(e){ok=false;}
 await new Promise(r=>setTimeout(r,250));m.remove();return ok;}

/* Lire le Doll d'un trait */
function pageDoll(id){const d=DL.find(x=>x.id===id);if(!d){location.replace("#les-xassidas");return "";}
 const L=xasDe(d);let k=0;
 const pgs=L.map((p,j)=>{const r=limDe(d,p);return `<div class="dl-sep" id="dlS${j}"><span>${j+1}</span>${esc(p.t)}${versionDe(p)?` · ${esc(versionDe(p))}`:""}${r>1?`<em class="dl-sx">${r} fois</em>`:""}</div>`+pagesDe(p).map(u=>`<img class="rp-p" src="${u}" alt="${esc(p.t)}" loading="${k++<2?"eager":"lazy"}">`).join("")+(r>1?blocLim(d,j,r):"");}).join("");
 return `${entete("t-xassidas","Doll Xassida",esc(d.n),"","","#les-xassidas")}<div class="wrap etroit stack" style="gap:12px">
 <div class="chips dl-som">${L.map((p,j)=>`<button type="button" class="chip" onclick="dollVa(${j})">${j+1} · ${esc(p.t)}${limDe(d,p)>1?` · ${limDe(d,p)}×`:""}</button>`).join("")}</div>
 ${zoneZoom(`<div class="rp-pages" id="xpPages">${pgs||`<p class="muted centre">—</p>`}</div>`)}
 <div class="dl-act"><button type="button" class="btn btn-ligne" onclick="dollPdf('${d.id}',this)">${icd("dl",17)} PDF</button>${navigator.share?`<button type="button" class="btn btn-ligne" onclick="dollPdf('${d.id}',this,1)">${icd("part",17)} Partager</button>`:""}<button type="button" class="ico" onclick="dollRenomme('${d.id}')" aria-label="Renommer">${icd("crayon",18)}</button><button type="button" class="ico" onclick="dollSup('${d.id}')" aria-label="Supprimer">${icd("poub",18)}</button></div>
 </div>${pied()}`;}
window.dollVa=j=>{const e=$("#dlS"+j),Z=$("#rpZoom");if(!e)return;if(Z&&Z.dataset.self==="1")Z.scrollTo({top:Z.scrollTop+e.getBoundingClientRect().top-Z.getBoundingClientRect().top-4,behavior:"smooth"});else window.scrollTo({top:scrollY+e.getBoundingClientRect().top-90,behavior:"smooth"});};
window.dollRenomme=async id=>{const d=DL.find(x=>x.id===id);if(!d)return;const n=await boiteNom("Nom du Doll",d.n,"OK");if(!n)return;d.n=n;sauve();ici();};
window.dollSup=id=>{const d=DL.find(x=>x.id===id);if(!d)return;
 const m=document.createElement("div");m.className="modale dl-mod";m.innerHTML=`<div class="dl-boite"><h3>Supprimer « ${esc(d.n)} » ?</h3><div class="dl-bts"><button type="button" class="dl-an">Annuler</button><button type="button" class="btn dl-del">Supprimer</button></div></div>`;document.body.appendChild(m);
 m.querySelector(".dl-an").onclick=()=>m.remove();m.addEventListener("click",e=>{if(e.target===m)m.remove();});
 m.querySelector(".dl-del").onclick=()=>{DL=DL.filter(x=>x.id!==id);sauve();delete PAGES["doll-"+id];m.remove();dollVersDrous();location.hash="#les-xassidas";toast("Doll supprimé");};};

/* Un seul fichier PDF : les PDF des xassidas mis bout à bout (pdf-lib) ; sans connexion, à partir des pages gardées */
let PL=null;
function chargePL(){return PL||(PL=new Promise((ok,ko)=>{if(window.PDFLib)return ok(window.PDFLib);const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";s.onload=()=>ok(window.PDFLib);s.onerror=()=>{PL=null;ko(new Error("pdf-lib"));};document.head.appendChild(s);}));}
async function enJpeg(u){const r=await fetch(u);const b=await r.blob();const im=await createImageBitmap(b);const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);
 const j=await new Promise(r=>c.toBlob(r,"image/jpeg",.88));return {o:await j.arrayBuffer(),w:im.width,h:im.height};}
window.dollPdf=async(id,b,partage)=>{const d=DL.find(x=>x.id===id);if(!d)return;const L=xasDe(d),t0=b.innerHTML;b.disabled=true;
 try{const P=await chargePL(),doc=await P.PDFDocument.create();doc.setTitle(d.n);
  for(let j=0;j<L.length;j++){b.textContent=`${j+1}/${L.length}…`;const p=L[j];let fait=false;
   if(p.pdf)try{const r=await fetch(p.pdf);if(r.ok){const src=await P.PDFDocument.load(await r.arrayBuffer(),{ignoreEncryption:true});(await doc.copyPages(src,src.getPageIndices())).forEach(x=>doc.addPage(x));fait=true;}}catch(e){}
   if(!fait)for(const u of pagesDe(p)){const im=await enJpeg(u),e=await doc.embedJpg(im.o),pg=doc.addPage([im.w,im.h]);pg.drawImage(e,{x:0,y:0,width:im.w,height:im.h});}}
  const blob=new Blob([await doc.save()],{type:"application/pdf"}),nom=d.n.replace(/[\\/:*?"<>|]+/g,"").trim()+".pdf";
  if(partage){const f=new File([blob],nom,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:d.n});else toast("Partage impossible sur ce téléphone");}
  else{const u=URL.createObjectURL(blob);await telecharger(u,nom,b);setTimeout(()=>URL.revokeObjectURL(u),15000);}
 }catch(e){if(!e||e.name!=="AbortError")toast("PDF impossible pour l'instant");}
 b.disabled=false;b.innerHTML=t0;};

/* Style */
document.head.insertAdjacentHTML("beforeend",`<style id="doll-css">
.dl-rec{margin:0 0 16px}.dl-rt{display:flex;align-items:baseline;gap:8px;margin:0 2px 8px}.dl-rt small{color:var(--or);font-weight:600;font-size:.75rem}
.dl-rail{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 6px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none}.dl-rail::-webkit-scrollbar{display:none}
.dl-c{flex:0 0 84px;display:flex;flex-direction:column;gap:5px;text-decoration:none;color:var(--perle);scroll-snap-align:start}
.dl-c b{font-size:.7rem;line-height:1.2;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dl-cv{margin:0 4px 0 0}
.dl-plus .dl-pc{aspect-ratio:3/4.1;border-radius:12px;border:1.5px dashed rgba(236,196,98,.6);background:radial-gradient(circle at 50% 40%,rgba(236,196,98,.18),rgba(236,196,98,.03));display:flex;align-items:center;justify-content:center;color:var(--or)}
.dl-plus b{color:var(--or)}
.dl-neuf .dl-cv{animation:dlNeuf 1.6s ease 2}@keyframes dlNeuf{50%{box-shadow:0 0 0 3px var(--or),0 0 22px rgba(236,196,98,.7)}}
.dl-ret{display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center;font-size:1.3rem;text-decoration:none}
.dl-hero{display:flex;align-items:center;gap:14px;padding:6px 0 10px}.dl-hero h1{margin:0;font-size:1.35rem}.dl-hero p{margin:2px 0 0;color:var(--doux);font-size:.85rem}
.dl-hero .dl-pc{flex:none;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(236,196,98,.14);border:1px solid rgba(236,196,98,.55);color:var(--or)}
.dl-x .dl-rond{position:absolute;top:5px;right:5px;z-index:2;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:rgba(6,40,40,.55);font-style:normal;font-size:.7rem;font-weight:700;display:flex;align-items:center;justify-content:center;color:#06393D;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.dl-x small{font-size:.56rem;color:var(--or)}
.dl-x.on{border-color:var(--or);background:linear-gradient(160deg,rgba(236,196,98,.22),rgba(236,196,98,.06))}.dl-x.on .dl-rond{background:var(--or);border-color:var(--or)}
.dl-barre{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:31;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 8px 8px 16px;border-radius:99px;background:rgba(12,40,38,.94);border:1px solid rgba(236,196,98,.45);box-shadow:0 12px 30px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);font-size:.85rem;color:var(--doux);max-width:560px;margin:0 auto;transition:transform .25s,opacity .25s;transform:translateY(12px);opacity:.75}
.dl-barre.on{transform:none;opacity:1}.dl-barre b{color:var(--or);font-size:1rem}.dl-barre .btn{min-height:42px;padding:0 20px}.dl-barre .btn:disabled{opacity:.4}
@media (min-width:900px){.dl-barre{bottom:20px}}
.dl-mod{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(2,20,19,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.dl-boite{width:100%;max-width:340px;padding:20px 20px 16px;border-radius:24px;background:linear-gradient(180deg,#0f4442,#072d2f);border:1px solid rgba(236,196,98,.4);box-shadow:0 20px 50px rgba(0,0,0,.5)}
.dl-boite h3{margin:0 0 14px;font-size:1.05rem}
.dl-boite input{width:100%;box-sizing:border-box;padding:10px 2px;border:0;border-bottom:2px solid var(--or);background:transparent;color:var(--perle);font:600 1.05rem var(--f-ui);outline:none}
.dl-cpt{text-align:right;font-size:.72rem;color:var(--doux);margin-top:4px}
.dl-bts{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.dl-an{background:none;border:0;color:var(--doux);font:600 .9rem var(--f-ui);padding:0 14px;cursor:pointer}.dl-bts .btn{min-height:40px;padding:0 20px}
.dl-del{background:#C8553D;color:#fff;border-color:#C8553D}
.dl-tel{display:flex;flex-direction:column;gap:12px;text-align:center}.dl-pb{height:6px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden}.dl-pb i{display:block;height:100%;width:0;background:var(--or);transition:width .2s}
.dl-sep{display:flex;align-items:center;gap:8px;margin:14px 0 8px;color:var(--or);font-size:.82rem;font-weight:600}.dl-sep:first-child{margin-top:2px}
.dl-sep span{flex:none;width:22px;height:22px;border-radius:50%;background:var(--or);color:#06393D;display:flex;align-items:center;justify-content:center;font-size:.7rem}
.dl-sep::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(236,196,98,.5),transparent)}
.dl-som{margin:0}.dl-act{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap}.dl-act .btn{display:inline-flex;align-items:center;gap:6px}
.dl-g.lc-grille.lc-petit{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 10px}
.dl-g .lc-carte{padding:0;background:none;border:0;gap:6px}
.dl-g .lc-couv{transform:none;margin:0;border-radius:12px;box-shadow:0 6px 14px rgba(0,0,0,.35);outline:2px solid transparent;outline-offset:2px;transition:outline-color .15s}
.dl-g .lc-couv::before{display:none}
.dl-g .lc-carte b{font-size:.72rem;padding:0 2px}
.dl-x.on{background:none}.dl-x.on .lc-couv{outline-color:var(--or)}
.dl-choix [aria-label="Toutes les rubriques"]{display:none!important}
.dl-lim-t .dl-pc{position:relative}.dl-nb{position:absolute;right:6px;bottom:6px;min-width:22px;height:22px;padding:0 6px;border-radius:99px;background:var(--or);color:#06393D;font-style:normal;font-size:.7rem;font-weight:700;display:flex;align-items:center;justify-content:center}
.dl-bt{background:none;border:0;padding:0;font:inherit;cursor:pointer;text-align:center}
.dl-ll{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--ligne)}.dl-lt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.92rem}
.dl-st{display:flex;align-items:center;gap:4px;flex:none}.dl-st button{width:34px;height:34px;border-radius:50%;border:1px solid var(--trait);background:rgba(255,255,255,.05);color:var(--or);font:600 1.1rem/1 var(--f-ui);cursor:pointer}.dl-st b{min-width:30px;text-align:center;font-size:1rem}
.dl-sx{margin-left:6px;font-style:normal;font-size:.7rem;font-weight:600;color:#06393D;background:var(--or);border-radius:99px;padding:2px 8px}
.dl-lim{box-sizing:border-box;width:calc(100% - 24px);display:flex;flex-direction:column;align-items:center;gap:8px;margin:10px auto 18px;padding:16px 14px;max-width:420px;border-radius:20px;border:1px solid var(--trait);background:linear-gradient(170deg,rgba(255,255,255,.05),rgba(255,255,255,.015))}
.dl-lp{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:300px}.dl-lp i{width:11px;height:11px;border-radius:50%;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(199,172,115,.35)}.dl-lp i.on{background:radial-gradient(circle at 35% 30%,#efdcae,var(--or) 55%,#8f7744);box-shadow:none}
.dl-lb{width:84px;height:84px;border-radius:50%;border:1.5px solid var(--or);background:radial-gradient(circle at 50% 35%,rgba(199,172,115,.16),rgba(199,172,115,.04) 70%);color:var(--perle);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .12s}
.dl-lb:active{transform:scale(.93)}.dl-lb b{font-size:1.8rem;font-weight:600;line-height:1}.dl-lb small{font-size:.72rem;color:var(--doux)}
.dl-lim.fini .dl-lb{background:var(--or);color:#0C2E2A}
.dl-lx{font-size:.8rem;color:var(--doux)}.dl-lz{display:inline-flex;align-items:center;gap:5px;background:none;border:1px solid var(--ligne);color:var(--doux);border-radius:99px;padding:5px 12px;font:inherit;font-size:.78rem;cursor:pointer}
</style>`);
const marque=()=>document.body.classList.toggle("dl-choix",location.hash==="#doll-xassida");addEventListener("hashchange",marque);marque();
/* la page a pu être affichée avant ce fichier */
if(/^#(doll-|les-xassidas)/.test(location.hash))route();
})();
