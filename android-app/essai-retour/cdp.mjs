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
// fermer ce qui est ouvert au départ
for(let i=0;i<3&&e.modale;i++){log("modale au départ, retour téléphone");back();await dort(1500);e=await etat("apres-retour-modale");}
cap("1-sans-modale");
await ev(`location.hash="#horaires"`);await dort(2500);await etat("horaires");
await ev(`location.hash="#bilan"`);await dort(2500);await etat("bilan");cap("2-bilan");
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
log("== 6) à l'accueil BACK");await ev(`location.hash="#accueil"`);await dort(2500);back();await dort(2500);log("app au premier plan:",sh("adb shell dumpsys activity activities | grep -m1 -i 'mResumedActivity\\|topResumedActivity'"));
ws.close();
