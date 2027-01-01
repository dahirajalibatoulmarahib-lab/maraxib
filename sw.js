// Service worker MaraXib : hors ligne + mises à jour automatiques
const CACHE='maraxib-v18';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./assets/icons/icon-192.png?v=2'])));self.skipWaiting();});
// Seules les anciennes copies du site sont effacées : sons et mushafs téléchargés restent
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^maraxib-v\d+$/.test(x)&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
// Styles (assets/css/app.css) et données (assets/js/donnees.js) : hors ligne, la dernière copie gardée sert même si ?v= a changé
// Textes (json, js, css, txt) : version en ligne d'abord (même que la page), copie locale si pas de réseau ou réseau trop lent
const TXT=/\.(json|js|css|txt|html)$/i;
function enLigne(r){return new Promise(ok=>{let fini=false;const t=setTimeout(()=>{if(!fini)caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>{if(m&&!fini){fini=true;ok(m);}});},4000);
 fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}if(!fini){fini=true;clearTimeout(t);ok(res);}})
 .catch(()=>caches.match(r).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>{if(!fini){fini=true;clearTimeout(t);ok(m||Response.error());}}));});}
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||(!r.url.startsWith(self.location.origin)&&!r.url.startsWith(PUSH_API+'/son/')))return; // sons R2 (podcasts, khutbas) : lus hors ligne s'ils ont été gardés
  // Page : toujours la version en ligne d'abord (mises à jour immédiates), sinon copie hors ligne
  // (cache:'no-cache' : le téléphone redemande toujours au serveur si la page a changé, sans garder une vieille copie 10 minutes)
  if(r.mode==='navigate'&&/^\/(apercu|x|t|lecons-anim)\//.test(new URL(r.url).pathname))return; // aperçus, pages de partage (x/, t/) et leçons animées : jamais rangés à la place de l'appli
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'include'}).then(res=>res.redirected?fetch(r):res).catch(()=>fetch(r)).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));}return res;}).catch(()=>caches.match('./index.html')));return;}
  // Images, PDF : copie locale d'abord, puis en ligne
  // Sons gardés hors ligne : répondre aussi aux demandes par morceaux (Range) des lecteurs audio
  const rg=r.headers.get('range');
  if(rg){e.respondWith(caches.match(r.url).then(async m=>{if(!m)return fetch(r);const b=await m.blob(),x=/bytes=(\d*)-(\d*)/.exec(rg)||[],t=b.size,d=x[1]?+x[1]:Math.max(0,t-(+x[2]||0)),f=x[1]&&x[2]?Math.min(+x[2],t-1):t-1;
   return new Response(b.slice(d,f+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+d+'-'+f+'/'+t,'Content-Length':String(f-d+1),'Accept-Ranges':'bytes'}});}));return;}
  if(TXT.test(new URL(r.url).pathname)){e.respondWith(enLigne(r));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&!/\.(mp4|mp3|bin)$/i.test(r.url)){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;})));
});
// Toucher une notification : ouvrir l'application ; « as-tu prié ? » : cocher (bouton Oui) ou demander dans l'application
self.addEventListener('notificationclick',e=>{e.notification.close();const x=e.notification.data||{};
 if(x.type==='suivi'&&e.action==='non')return;
 /* « Oui, j'ai prié » : noté sans ouvrir l'appli ; la page le recopie à la prochaine ouverture */
 if(x.type==='suivi'&&e.action==='oui'&&x.p&&x.d){e.waitUntil((async()=>{try{const c=await caches.open('djm-attente');await c.put(new Request('./attente/'+encodeURIComponent(x.p)+'/'+x.d),new Response(JSON.stringify({p:x.p,d:x.d,t:Date.now()}),{headers:{'content-type':'application/json'}}));}catch(_){}
  try{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});l.forEach(c=>c.postMessage({attente:1}));}catch(_){}
  await self.registration.showNotification('✅ '+x.p+' noté',{body:'Machallah, qu\'Allah l\'accepte',icon:'./assets/icons/icon-192.png',badge:'./assets/icons/icon-192.png',tag:'suivi-'+x.p,silent:true});})());return;}
 const s=x.type==='suivi'?{suivi:x.p,d:x.d,ok:e.action==='oui'}:null;
 const lien=typeof x.lien==='string'&&/^#[a-z-]+$/.test(x.lien)?x.lien:'';const url=s?'./?prie='+encodeURIComponent(s.suivi)+'&j='+s.d+(s.ok?'&ok=1':'')+'#horaires':'./'+lien;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){if(s)c.postMessage(s);else if(lien)c.postMessage({lien});return c.focus();}}return self.clients.openWindow(url);}));});
// Heures de prière même application fermée (iPhone, navigateurs) : alerte envoyée par le service push-worker
const PUSH_API='https://maraxib-prieres.dahirajalibatoulmarahib.workers.dev';
self.addEventListener('push',e=>{e.waitUntil((async()=>{let d={};try{if(e.data)d=e.data.json();}catch(_){}
 if(!d.titre&&PUSH_API){try{let q='';try{const sb=await self.registration.pushManager.getSubscription();if(sb)q='?e='+encodeURIComponent(sb.endpoint);}catch(_){}d=await (await fetch(PUSH_API+'/maintenant'+q,{cache:'no-store'})).json();}catch(_){}}
 const su=d.type==='suivi'&&d.p;
 await self.registration.showNotification(d.titre||'Heure de prière',{body:d.corps||'L\'appel à la prière',icon:'./assets/icons/icon-192.png',badge:'./assets/icons/icon-192.png',tag:su?'suivi-'+d.p:d.type==='rappel'?'rappel':'priere',renotify:true,vibrate:[300,150,300,150,600],
  data:su?{type:'suivi',p:d.p,d:d.d}:(typeof d.lien==='string'&&/^#[a-z-]+$/.test(d.lien)?{lien:d.lien}:{}),actions:su?[{action:'oui',title:'✅ Oui, j\'ai prié'},{action:'non',title:'⏳ Pas encore'}]:[]});})());});
