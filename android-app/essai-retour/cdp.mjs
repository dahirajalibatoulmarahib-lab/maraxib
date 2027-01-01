// Essai du retour dans l'appli Android (WebView via Chrome DevTools). Ecrit dans resultats/retour.txt
import {execSync} from "child_process";import fs from "fs";
const R="resultats";fs.mkdirSync(R,{recursive:true});
const log=(...a)=>{const s=a.map(x=>typeof x==="string"?x:JSON.stringify(x)).join(" ");console.log(s);fs.appendFileSync(R+"/retour.txt",s+"\n");};
const sh=c=>{try{return execSync(c,{encoding:"utf8"}).trim();}catch(e){return "ERR "+e.message.slice(0,200);}};
const dort=ms=>new Promise(r=>setTimeout(r,ms));
const sock=sh("adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | head -1");log("socket",sock);
sh(`adb forward tcp:9222 localabstract:${sock}`);
const pages=await (await fetch("http://127.0.0.1:9222/json")).json();log("pages",pages.map(p=>p.url));
const p=pages.find(x=>/maraxib/.test(x.url))||pages[0];
const ws=new WebSocket(p.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const att={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&att[m.id]){att[m.id](m);delete att[m.id];}
 if(m.method==="Runtime.consoleAPICalled"&&/error|warn/.test(m.params.type))log("CONSOLE",m.params.type,m.params.args.map(a=>a.value||a.description).join(" ").slice(0,300));
 if(m.method==="Runtime.exceptionThrown")log("EXCEPTION",(m.params.exceptionDetails.exception||{}).description||m.params.exceptionDetails.text);};
const cdp=(method,params={})=>new Promise(r=>{const i=++id;att[i]=r;ws.send(JSON.stringify({id:i,method,params}));});
const ev=async js=>{const m=await cdp("Runtime.evaluate",{expression:js,returnByValue:true,awaitPromise:true});return m.result&&m.result.result?m.result.result.value:m;};
await cdp("Runtime.enable");
const etat=async t=>{const v=await ev(`JSON.stringify({h:location.hash,len:history.length,st:history.state,btn:!(document.getElementById("btnRetour")||{}).hidden,lab:(document.getElementById("btnRetourL")||{}).textContent,os:typeof OS_T!=="undefined"?OS_T:"?",cap:!!window.Capacitor,app:!!(window.Capacitor&&Capacitor.isPluginAvailable&&Capacitor.isPluginAvailable("App")),modale:!!document.querySelector('[aria-modal="true"]:not(.livre-ov):not(.cx-plein)'),cx:!!document.querySelector(".cx-plein"),gl:typeof GL!=="undefined"?GL:null,kp:typeof KP!=="undefined"?KP.length:null})`);log(t,v);return JSON.parse(v||"{}");};
const cap=n=>sh(`adb exec-out screencap -p > ${R}/${n}.png`);
const back=()=>sh("adb shell input keyevent 4");
let e=await etat("depart");cap("0-depart");
// fermer l'écran de connexion et les fenêtres ouvertes au départ (par le code, pas par le retour)
for(let i=0;i<4;i++){await ev(`(()=>{if(document.querySelector(".cx-plein")&&typeof fermeConnexion==="function")fermeConnexion(true);const m=document.querySelector('[aria-modal="true"]:not(.livre-ov)');if(m){const f=m.querySelector("[data-fermer],.zv-x,.cx-tard");if(f)f.click();else m.remove();}})()`);await dort(1200);}
e=await etat("nettoye");
// espions : on note chaque événement de retour
await ev(`(()=>{const w=(...a)=>console.warn("ESPION",...a);addEventListener("popstate",()=>w("popstate",location.hash,JSON.stringify(history.state)));addEventListener("hashchange",()=>w("hashchange",location.hash));
 try{Capacitor.Plugins.App.addListener("backButton",d=>w("backButton",JSON.stringify(d)));}catch(x){w("pas de backButton",x.message)}
 for(const t of ["touchstart","touchend"])addEventListener(t,ev=>{const p=(ev.changedTouches||[])[0];w(t,p&&Math.round(p.clientX),p&&Math.round(p.clientY),ev.target&&(ev.target.id||ev.target.className));},{capture:true,passive:true});
 document.addEventListener("click",ev=>w("click",ev.target&&(ev.target.closest("button,a")||ev.target).outerHTML.slice(0,80)),true);
 w("espions prêts",matchMedia("(pointer:coarse)").matches,typeof estNatif==="function"&&estNatif(),document.body.className);})()`);await dort(500);
cap("1-sans-modale");
await ev(`location.hash="#horaires"`);await dort(2500);await etat("horaires");
await ev(`location.hash="#bilan"`);await dort(2500);await etat("bilan");cap("2-bilan");


log("== GESTE navigation par gestes");
log("overlay",sh("adb shell cmd overlay enable com.android.internal.systemui.navbar.gestural"));await dort(4000);
log("nav mode",sh("adb shell settings get secure navigation_mode"));
const Wg=+sh("adb shell wm size | grep -o '[0-9]*x' | tr -d x"),Hg=+sh("adb shell wm size | grep -o '[0-9]*$'");
const devant=()=>/maraxib|jalibatoul/i.test(sh("adb shell dumpsys activity activities | grep -m1 -i 'topResumedActivity'"));
const rouvre=async()=>{if(!devant()){sh("adb shell am start -n sn.jalibatoulmarahib.app/.MainActivity");await dort(4000);}};
for(const [a,b,cote] of [["#horaires","#bilan","droite"],["#horaires","#bilan","gauche"],["#accueil","#les-xassidas","droite"],["#les-xassidas","#xassida-33","droite"]]){
 await rouvre();await ev(`location.hash="${a}"`);await dort(2500);await ev(`location.hash="${b}"`);await dort(3000);
 const x0=cote==="droite"?Wg-2:2,x1=cote==="droite"?Math.round(Wg*0.45):Math.round(Wg*0.55);
 sh(`adb shell input swipe ${x0} ${Math.round(Hg*0.55)} ${x1} ${Math.round(Hg*0.55)} 250`);await dort(2500);
 const f=devant();const h=f?await ev("location.hash"):"(appli fermée)";
 log(`  GESTE ${cote} sur ${b} :`,f&&h===a?"OK retour à "+a:`ECHEC (appli devant=${f}, écran=${h})`);cap("g-"+cote+b.replace(/\W/g,""));
}
ws.close();process.exit(0);
log("== BALAYAGE écran par écran");
const PAIRES=[["#wird-choix","#wird-khafif"],["#wird-choix","#wird-kamil"],["#accueil","#repetition"],["#accueil","#cherche"],["#les-xassidas","#xassida-33"],["#al-quran","#juz-1"]];
const tapHaut=async()=>{const r=JSON.parse(await ev(`(()=>{const L=[document.getElementById("btnRetour"),...document.querySelectorAll('[aria-label^="Retour"]')].filter(x=>{if(!x)return false;const q=x.getBoundingClientRect();if(!q.width)return false;const el=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return el&&x.contains(el);});const b=L[0];if(!b)return JSON.stringify({cache:true});const r=b.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2,el=document.elementFromPoint(x,y);return JSON.stringify({x,y,dpr:devicePixelRatio,ih:innerHeight,dessus:(b.id||b.className)})})()`));if(r.cache)return "bouton caché";const H=+sh("adb shell wm size | grep -o '[0-9]*$'");const top=H/r.dpr-r.ih;sh(`adb shell input tap ${Math.round(r.x*r.dpr)} ${Math.round((r.y+Math.max(0,top))*r.dpr)}`);return "dessus="+r.dessus;};
for(const [a,b] of PAIRES){
 await ev(`location.hash="${a}"`);await dort(2500);await ev(`location.hash="${b}"`);await dort(3500);
 let e=await etat("  ecran "+b);const nomImg=b.replace(/\W/g,"");cap("b-"+nomImg);
 let n=0;while(n<3){back();n++;await dort(2200);e=JSON.parse(await ev(`JSON.stringify({h:location.hash,modale:!!document.querySelector('[aria-modal="true"]')})`));if(e.h===a||e.h===""&&a==="#accueil")break;}
 log(`  BACK ${b} -> ${a} :`,e.h===a||(e.h===""&&a==="#accueil")?`OK (${n} appui)`:`ECHEC (resté sur ${e.h}, modale=${e.modale})`);
 await ev(`location.hash="${b}"`);await dort(3500);const t=await tapHaut();await dort(2500);
 const h2=await ev("location.hash");log(`  HAUT ${b} -> ${a} :`,h2===a||(h2===""&&a==="#accueil")?"OK":`ECHEC (resté sur ${h2}, ${t})`);
}
ws.close();process.exit(0);
log("== 1) retour du téléphone (touche BACK)");back();await dort(2500);e=await etat("apres-BACK");cap("3-apres-back");log(e.h==="#horaires"?"OK retour téléphone":"ECHEC retour téléphone");
await ev(`location.hash="#bilan"`);await dort(2500);
log("== 2) bouton en haut (vrai toucher)");
const rect=JSON.parse(await ev(`(()=>{const r=document.getElementById("btnRetour").getBoundingClientRect();return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2,dpr:devicePixelRatio,ih:innerHeight})})()`));
const H=+sh("adb shell wm size | grep -o '[0-9]*$'");const top=H/rect.dpr-rect.ih;log("rect",rect,"ecranH",H,"decalage",top);
sh(`adb shell input tap ${Math.round(rect.x*rect.dpr)} ${Math.round((rect.y+Math.max(0,top))*rect.dpr)}`);await dort(2500);e=await etat("apres-toucher-haut");cap("4-apres-bouton");log(e.h==="#horaires"?"OK bouton haut":"ECHEC bouton haut");
log("== 3) clic JS sur le bouton");await ev(`location.hash="#bilan"`);await dort(2500);await ev(`document.getElementById("btnRetour").click()`);await dort(2500);e=await etat("apres-clic-js");log(e.h==="#horaires"?"OK clic js":"ECHEC clic js");
log("== 4) fenêtre ouverte puis BACK");await ev(`typeof ouvrirRapide==="function"&&ouvrirRapide()`);await dort(1500);await etat("fenetre-ouverte");cap("5-fenetre");back();await dort(2000);e=await etat("apres-BACK-fenetre");log(!e.modale&&e.h==="#horaires"?"OK fenêtre fermée":"ECHEC fenêtre");
log("== 5) glisser depuis le bord gauche");await ev(`location.hash="#bilan"`);await dort(2500);const W=+sh("adb shell wm size | grep -o '[0-9]*x' | tr -d x");
sh(`adb shell input swipe 3 ${Math.round(H*0.5)} ${Math.round(W*0.8)} ${Math.round(H*0.5)} 350`);await dort(2500);e=await etat("apres-glisser");cap("6-apres-glisser");log(e.h==="#horaires"?"OK glisser (ou retour système)":"ECHEC glisser");
log("== 5b) glisser depuis le bord droit");await ev(`location.hash="#bilan"`);await dort(2500);
sh(`adb shell input swipe ${W-3} ${Math.round(H*0.5)} ${Math.round(W*0.2)} ${Math.round(H*0.5)} 350`);await dort(2500);e=await etat("apres-glisser-droit");log(e.h==="#horaires"?"OK glisser droit":"ECHEC glisser droit");
log("== 6) à l'accueil BACK");await ev(`location.hash="#accueil"`);await dort(2500);back();await dort(2500);log("app au premier plan:",sh("adb shell dumpsys activity activities | grep -m1 -i 'mResumedActivity\\|topResumedActivity'"));
ws.close();
