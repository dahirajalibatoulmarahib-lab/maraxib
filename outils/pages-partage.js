// Pages de partage (29/12/2026) : une petite page par xassida, pour l'aperçu WhatsApp (nom de la xassida),
// qui ouvre aussitôt la xassida dans l'appli.
//   x/<dossier>/  -> PDF de XAS_PDF  (#x-<dossier>)
//   t/<id>/       -> texte de KHASSAIDES (#xassida-<id>)
// À relancer après l'ajout de PDF ou de textes :  node outils/pages-partage.js
const fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),s=fs.readFileSync(path.join(R,'index.html'),'utf8');
const XP=k=>"https://maraxib-prieres.dahirajalibatoulmarahib.workers.dev/son/xaspdf/"+k;
const a=s.indexOf('const XAS_PDF=['),X=eval(s.slice(a+14,s.indexOf('}}];\n',a)+4));
const b=s.indexOf('KHASSAIDES=['),K=JSON.parse(s.slice(b+11,s.indexOf('}];',b)+2));
const slug=p=>((p.pages&&p.pages.dir)||p.pdf||'').split('/').pop().replace(/\.pdf$/,'');
const e=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SITE='https://maraxibdigital.com/';
const page=(chemin,titre,desc,ar,cible)=>`<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(titre)} · Dahira Jalibatoul Marahib</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${SITE}${chemin}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Dahira Jalibatoul Marahib">
<meta property="og:title" content="${e(titre)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${SITE}${chemin}">
<meta property="og:image" content="${SITE}assets/icons/icon-512.png">
<meta property="og:image:width" content="512"><meta property="og:image:height" content="512">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0C2E2A">
<meta http-equiv="refresh" content="0;url=/${cible}">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0C2E2A;color:#EDE6D6;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center}main{padding:24px}h1{font-size:1.4rem;margin:0 0 6px;font-weight:600}p{margin:0 0 18px;color:#B3D1CC}.ar{font-size:1.5rem;color:#C7AC73;direction:rtl}a{color:#C7AC73}</style>
<script>location.replace("/${cible}");</script>
</head><body><main>${ar?`<p class="ar" lang="ar">${e(ar)}</p>`:''}<h1>${e(titre)}</h1><p>${e(desc)}</p><a href="/${cible}">Ouvrir</a></main></body></html>
`;
let n=0;const ecrit=(chemin,html)=>{const d=path.join(R,chemin);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'index.html'),html);n++;};
for(const d of ['x','t'])fs.rmSync(path.join(R,d),{recursive:true,force:true});
for(const p of X){const k=slug(p);if(!/^[a-z0-9_]+$/.test(k))continue;
 ecrit(`x/${k}/`,page(`x/${k}/`,p.t,`Xassida en PDF${p.pages&&p.pages.n?` · ${p.pages.n} page${p.pages.n>1?'s':''}`:''}`,'',`#x-${k}`));}
for(const x of K){if(!/^[a-z0-9-]+$/.test(x.id))continue;
 ecrit(`t/${x.id}/`,page(`t/${x.id}/`,x.t,`Xassida · ${x.nb} beuyits`,x.a||'',`#xassida-${x.id}`));}
console.log(n+' pages');
