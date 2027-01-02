/* MaraXib · notifications des heures de prière (Web Push, sans contenu chiffré)
   - GET  /cle          clé publique VAPID (créée une fois, gardée dans KV)
   - POST /abonner      { sub:{endpoint,...}, prieres:["Fadiar",...] }
   - POST /desabonner   { endpoint }
   - GET  /son/<clé>, /son-etat : sons dans R2 (voir r2.js)
   - GET  /yt           état des chaînes YouTube « En direct » (voir youtube.js)
   - GET  /ytpl?l=      vidéos d'une playlist YouTube choisie (Médiathèque > Vidéos)
   - GET  /maintenant   { titre, corps } : texte affiché par le téléphone (?e=endpoint : rappel personnel s'il est dû)
   - rappels choisis (Wird, Kourel) : POST /abonner { ..., rappels:[["w",minute,jours],["k",minute,jours]] }
     gardés dans cfg:rappels { clé: { e, r } } pour éviter de lister KV chaque minute
   - cron chaque minute : envoie l'alerte à l'heure de chaque prière,
     puis « as-tu prié ? » environ 10 minutes après (Fadiar, Tisbar, Takous, Timis, Guéé),
     seulement pour qui l'a choisi (suivi:true à l'abonnement, depuis le 01/01/2027) */
import { etatYoutube, playlistYoutube, diagPlaylist } from "./youtube.js";
import { lireSon, lireKurel, etatCopie, copieSuivante, copieUne } from "./r2.js";
const SITE = "https://maraxibdigital.com/";
const ORIGINES = ["https://maraxibdigital.com", "https://www.maraxibdigital.com", "https://dahirajalibatoulmarahib-lab.github.io"];
const SERVICES_PUSH = [/^web\.push\.apple\.com$/, /^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
const PRIERES = ["Fadiar", "Souba", "Tisbar", "Takous", "Timis", "Guéé"];
const SUIVI = ["Fadiar", "Tisbar", "Takous", "Timis", "Guéé"];
const APRES = 10;   // minutes après l'heure pour « as-tu prié ? »
const AVANCE = 0;    // alerte à l'heure de la prière (avant : 10 minutes plus tôt)
const LOT = 40;      // envois par minute (limite de l'offre gratuite : 50 requêtes)
const ETALEMENT = 8; // minutes maximum pour envoyer à tout le monde

const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const txt = (s) => new TextEncoder().encode(s);
const minutes = (h) => { const [H, M] = h.split(":").map(Number); return H * 60 + M; };
const hFr = (h) => h.replace(":", "h");

function cors(req, ouvert) {
  const o = req.headers.get("origin") || "";
  return { "access-control-allow-origin": ouvert ? "*" : (ORIGINES.includes(o) ? o : ORIGINES[0]), "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type", "vary": "origin" };
}
const json = (req, o, s = 200, ouvert = false) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors(req, ouvert) } });

/* ---------- clé VAPID ---------- */
let CLE = null;
async function cleVapid(env) {
  if (CLE) return CLE;
  let c = await env.KV.get("cfg:vapid", "json");
  if (!c) {
    const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    c = { pub: b64u(await crypto.subtle.exportKey("raw", k.publicKey)), priv: await crypto.subtle.exportKey("jwk", k.privateKey) };
    await env.KV.put("cfg:vapid", JSON.stringify(c));
  }
  CLE = { pub: c.pub, priv: await crypto.subtle.importKey("jwk", c.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]) };
  return CLE;
}
async function jetonVapid(cle, aud, maintenant) {
  const entete = b64u(txt(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const corps = b64u(txt(JSON.stringify({ aud, exp: Math.floor(maintenant / 1000) + 3600, sub: SITE.replace(/\/$/, "") })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, cle.priv, txt(entete + "." + corps));
  return entete + "." + corps + "." + b64u(sig);
}

/* ---------- horaires : lus dans le site (HORAIRES_S de index.html), gardés une heure ---------- */
export function lireHoraires(html) {
  const i = html.indexOf("const HORAIRES_S=[");
  if (i < 0) return null;
  const bloc = html.slice(i, html.indexOf("];", i) + 2);
  const semaines = [];
  const re = /deb:"(\d{4}-\d\d-\d\d)",fin:"(\d{4}-\d\d-\d\d)",lieu:"([^"]*)"[^{}]*?liste:(\[\[[^{}]*?\]\])\}/g;
  let m;
  while ((m = re.exec(bloc))) { try { semaines.push({ deb: m[1], fin: m[2], lieu: m[3], liste: JSON.parse(m[4]) }); } catch (e) {} }
  return semaines.length ? semaines : null;
}
let HOR = null;
async function horaires(env, maintenant) {
  if (HOR && maintenant - HOR.t < 36e5) return HOR.s;
  let c = await env.KV.get("cfg:horaires", "json");
  if (!c || maintenant - c.t > 36e5) {
    try {
      const r = await fetch(SITE + "index.html", { cf: { cacheTtl: 600 } });
      const s = r.ok ? lireHoraires(await r.text()) : null;
      if (s) { c = { t: maintenant, s }; await env.KV.put("cfg:horaires", JSON.stringify(c)); }
    } catch (e) {}
  }
  if (!c) return null;
  HOR = c;
  return c.s;
}
/* jour couvert par une affiche (ou une correction) du site ; sinon horaires calculés pour Pikine, même calcul que le site (horairesCalc) */
function solPikine(t, z, apres) {
  const d = new Date(t), n = Math.floor((t - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5), g = 2 * Math.PI / 365 * (n - 1), r = Math.PI / 180;
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const la = 14.75 * r, ha = Math.acos(Math.cos(z * r) / (Math.cos(la) * Math.cos(de)) - Math.tan(la) * Math.tan(de)) / r;
  return 720 - 4 * (-17.40 + (apres ? -ha : ha)) - eq;
}
const hmCalc = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
export function semainePour(semaines, maintenant) {
  const j = new Date(maintenant).toISOString().slice(0, 10);
  const a = semaines.filter((h) => h.deb <= j && j <= h.fin).at(-1);
  if (a) return a;
  const t = Date.parse(j + "T00:00:00Z"), D = Object.fromEntries(semaines.at(-1).liste);
  const F = Math.round(solPikine(t, 108, false) + 1), T = Math.round(solPikine(t, 90.833, true) + 6.5);
  return { deb: j, fin: j, lieu: "Pikine, Dakar", liste: [["Fadiar", hmCalc(F)], ["Souba", hmCalc(F + 15)], ["Tisbar", D.Tisbar], ["Takous", D.Takous], ["Timis", hmCalc(T)], ["Guéé", hmCalc(T + 60)]] };
}
/* lever du soleil à Pikine (14,75 N ; 17,40 O), en minutes UTC (même calcul que le site) */
export function leverSoleil(t) {
  const d = new Date(t), n = Math.floor((t - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5), g = 2 * Math.PI / 365 * (n - 1), r = Math.PI / 180;
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const la = 14.75 * r, ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(la) * Math.cos(de)) - Math.tan(la) * Math.tan(de)) / r;
  return 720 - 4 * (-17.40 + ha) - eq;
}
/* fin du temps de chaque prière, en minutes depuis minuit (peut dépasser 1440 pour Guéé) */
export function finPriere(semaines, jour0, p) {
  const L = Object.fromEntries(semainePour(semaines, jour0).liste);
  if (p === "Fadiar") return Math.round(leverSoleil(jour0));
  if (p === "Tisbar") return minutes(L.Takous);
  if (p === "Takous") return minutes(L.Timis);
  if (p === "Timis") return minutes(L["Guéé"]);
  const L2 = Object.fromEntries(semainePour(semaines, jour0 + 864e5).liste);
  return Math.round((minutes(L.Timis) + 1440 + minutes(L2.Fadiar)) / 2);
}
/* minute du « as-tu prié ? » : 10 min après l'heure, repoussé s'il tombe pendant l'envoi d'une alerte */
export function debutSuivi(sem, p) {
  const L = Object.fromEntries(sem.liste);
  let m = minutes(L[p]) + APRES;
  for (let n = 0; n < 6; n++) {
    const gene = sem.liste.some(([, h]) => { const a = minutes(h) - AVANCE; return m <= a + ETALEMENT && a <= m + ETALEMENT; });
    if (!gene) break;
    m += 10;
  }
  return m;
}
const minuteDe = (maintenant) => { const d = new Date(maintenant); return d.getUTCHours() * 60 + d.getUTCMinutes(); }; // Dakar = UTC
const jourDe = (maintenant) => Math.floor(maintenant / 864e5) * 864e5;
/* envois à faire maintenant : alertes (avant l'heure) et « as-tu prié ? » (après), décalage 0..ETALEMENT */
export function prieresDues(sem, maintenant) {
  const min = minuteDe(maintenant), dues = [];
  for (const [p, h] of sem.liste) {
    const k = (min - (minutes(h) - AVANCE) + 1440) % 1440;
    if (k <= ETALEMENT) dues.push({ p, h, k });
    if (SUIVI.includes(p)) { const ks = min - debutSuivi(sem, p); if (ks >= 0 && ks <= ETALEMENT) dues.push({ p, h, k: ks, suivi: true }); }
  }
  return dues;
}
const hm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + "h" + String(m % 60).padStart(2, "0"); };
export function texteMaintenant(semaines, maintenant) {
  const sem = semainePour(semaines, maintenant), min = minuteDe(maintenant);
  for (const p of SUIVI) {
    const ks = min - debutSuivi(sem, p);
    if (ks >= 0 && ks <= ETALEMENT + 2) {
      const fin = finPriere(semaines, jourDe(maintenant), p);
      return { type: "suivi", p, d: new Date(maintenant).toISOString().slice(0, 10), titre: "🕌 Mara · " + p + " : as-tu prié ?", corps: "Touche pour cocher ✅ · fin à " + hm(fin) };
    }
  }
  for (const [p, h] of sem.liste) {
    const k = (min - (minutes(h) - AVANCE) + 1440) % 1440;
    if (k <= ETALEMENT + 2) return { titre: "🕌 " + p + " · " + hFr(h), corps: "C'est l'heure de la prière · " + sem.lieu };
  }
  let prochaine = null;
  for (const [p, h] of sem.liste) {
    const reste = (minutes(h) - min + 1440) % 1440;
    if (!prochaine || reste < prochaine.reste) prochaine = { p, h, reste };
  }
  if (!prochaine) return { titre: "Heure de prière", corps: "" };
  const r = prochaine.reste;
  const titre = r === 0 ? "C'est l'heure de " + prochaine.p : prochaine.p + " dans " + r + (r > 1 ? " minutes" : " minute");
  return { titre, corps: "Prière à " + hFr(prochaine.h) + " · " + sem.lieu };
}

/* ---------- rappels choisis par chaque membre (Wird, Kourel) ---------- */
const TXT_R = { w: { titre: "📿 Wird", corps: "C'est l'heure de votre wird" }, k: { titre: "🎙 Kourel", corps: "C'est l'heure de la répétition du kourel" }, p: { titre: "⏰ Mon programme", corps: "C'est l'heure de votre rendez-vous" }, b: { titre: "🌙 Mara · Bilan du jour", corps: "Tes prières, ton programme et tes répétitions de la journée", lien: "#bilan" }, o: { titre: "🎯 Mara · Objectif du jour", corps: "Fais mieux qu'hier : ouvre ton bilan", lien: "#bilan" } };
export function rappelsValides(r) {
  if (!Array.isArray(r)) return [];
  return r.slice(0, 16).filter((x) => Array.isArray(x) && TXT_R[x[0]] && Number.isInteger(x[1]) && x[1] >= 0 && x[1] < 1440 && Number.isInteger(x[2]) && x[2] > 0 && x[2] < 128).map((x) => [x[0], x[1], x[2]]);
}
/* rappel dû maintenant (décalage k minutes après l'heure choisie, jour de l'heure choisie dans le masque) */
export function rappelDu(x, maintenant, fenetre) {
  const min = minuteDe(maintenant), k = (min - x[1] + 1440) % 1440;
  if (k > fenetre) return -1;
  const jour = new Date(maintenant - k * 6e4).getUTCDay();
  return (x[2] >> jour) & 1 ? k : -1;
}
async function lireRappels(env) { return (await env.KV.get("cfg:rappels", "json")) || {}; }
async function majRappels(env, k, e, r) {
  const R = await lireRappels(env), avant = JSON.stringify(R[k] || null);
  if (r && r.length) R[k] = { e, r }; else delete R[k];
  if (JSON.stringify(R[k] || null) !== avant) await env.KV.put("cfg:rappels", JSON.stringify(R));
}

/* ---------- envoi ---------- */
async function envoyer(env, cle, abonnes, maintenant) {
  const jetons = {};
  await Promise.all(abonnes.map(async (a) => {
    try {
      const u = new URL(a.e), aud = u.origin;
      jetons[aud] = jetons[aud] || await jetonVapid(cle, aud, maintenant);
      const r = await fetch(a.e, { method: "POST", headers: { TTL: "900", Urgency: "high", Authorization: "vapid t=" + jetons[aud] + ", k=" + cle.pub, "Content-Length": "0" }, body: "" });
      if (r.status === 404 || r.status === 410 || r.status === 403) { await env.KV.delete(a.k); await majRappels(env, a.k, a.e, null); }
    } catch (e) {}
  }));
}
async function tousLesAbonnes(env) {
  const out = []; let cursor;
  do {
    const l = await env.KV.list({ prefix: "s:", cursor });
    for (const k of l.keys) if (k.metadata && k.metadata.e) out.push({ k: k.name, e: k.metadata.e, p: k.metadata.p || [], s: k.metadata.s === 1 });
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor);
  return out;
}
async function tache(env, maintenant) {
  const s = await horaires(env, maintenant);
  const dues = s ? prieresDues(semainePour(s, maintenant), maintenant) : [];
  /* rappels choisis : groupés par heure choisie, chaque groupe étalé sur ETALEMENT minutes */
  const R = await lireRappels(env), groupes = {};
  for (const [k, v] of Object.entries(R)) for (const x of v.r || []) {
    const kk = rappelDu(x, maintenant, ETALEMENT);
    if (kk >= 0) (groupes[x[0] + x[1]] = groupes[x[0] + x[1]] || { kk, L: [] }).L.push({ k, e: v.e, r: true });
  }
  const G = Object.values(groupes);
  if (!dues.length && !G.length) return;
  const cle = await cleVapid(env);
  const lot = Math.max(1, Math.floor(LOT / (dues.length + G.length)));
  if (dues.length) {
    const abonnes = await tousLesAbonnes(env);
    for (const { p, k, suivi } of dues) {
      const concernes = abonnes.filter((a) => (suivi ? a.s && a.p.length > 0 : a.p.includes(p))).slice(k * lot, (k + 1) * lot);
      if (concernes.length) await envoyer(env, cle, concernes, maintenant);
    }
  }
  for (const g of G) {
    const concernes = g.L.sort((a, b) => (a.k < b.k ? -1 : 1)).slice(g.kk * lot, (g.kk + 1) * lot);
    if (concernes.length) await envoyer(env, cle, concernes, maintenant);
  }
}

async function hache(s) { return b64u(await crypto.subtle.digest("SHA-256", txt(s))).slice(0, 32); }
function endpointValide(e) {
  try { const u = new URL(e); return u.protocol === "https:" && e.length < 600 && SERVICES_PUSH.some((r) => r.test(u.hostname)); } catch (x) { return false; }
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), chemin = url.pathname.replace(/\/+$/, "") || "/";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...cors(req, true), "access-control-allow-headers": "range, content-type" } });
    try {
      if (chemin.startsWith("/son/") && (req.method === "GET" || req.method === "HEAD")) return await lireSon(req, env, chemin);
      if (chemin.startsWith("/kurel-son/") && (req.method === "GET" || req.method === "HEAD")) return await lireKurel(req, env, chemin, url);
      if (chemin === "/son-etat" && req.method === "GET") return json(req, await etatCopie(env), 200, true);
      if (chemin === "/son-copie" && req.method === "GET") return json(req, await copieUne(env, url.searchParams.get("k") || ""), 200, true);
      if (chemin === "/yt" && req.method === "GET") {
        const d = await etatYoutube(env, false);
        return new Response(JSON.stringify(d), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=120", ...cors(req, true) } });
      }
      if (chemin === "/ytpl" && req.method === "GET") {
        if (url.searchParams.get("diag")) return json(req, await diagPlaylist(url.searchParams.get("l") || ""), 200, true);
        const d = await playlistYoutube(env, url.searchParams.get("l") || "");
        if (!d) return json(req, { erreur: "playlist inconnue" }, 404, true);
        return new Response(JSON.stringify(d), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=1800", ...cors(req, true) } });
      }
      if (chemin === "/cle" && req.method === "GET") return json(req, { cle: (await cleVapid(env)).pub }, 200, true);
      if (chemin === "/maintenant" && req.method === "GET") {
        const e = url.searchParams.get("e");
        if (e && endpointValide(e)) {
          const v = (await lireRappels(env))[await hache(e)];
          const x = v && (v.r || []).find((y) => rappelDu(y, Date.now(), ETALEMENT + 2) >= 0);
          if (x) return json(req, { type: "rappel", ...TXT_R[x[0]] }, 200, true);
        }
        const s = await horaires(env, Date.now());
        return json(req, s ? texteMaintenant(s, Date.now()) : { titre: "Heure de prière", corps: "" }, 200, true);
      }
      if (req.method === "POST" && (chemin === "/abonner" || chemin === "/desabonner")) {
        const o = req.headers.get("origin");
        if (o && !ORIGINES.includes(o)) return json(req, { erreur: "origine" }, 403);
        const b = await req.json().catch(() => null);
        const e = chemin === "/abonner" ? b && b.sub && b.sub.endpoint : b && b.endpoint;
        if (!endpointValide(e)) return json(req, { erreur: "abonnement invalide" }, 400);
        const k = "s:" + await hache(e);
        if (chemin === "/desabonner") { await env.KV.delete(k); await majRappels(env, k, e, null); return json(req, { ok: true }); }
        const p = Array.isArray(b.prieres) ? b.prieres.filter((x) => PRIERES.includes(x)) : [];
        const r = rappelsValides(b.rappels);
        await env.KV.put(k, "1", { metadata: b.suivi === true ? { e, p, s: 1 } : { e, p } });
        await majRappels(env, k, e, r);
        return json(req, { ok: true, prieres: p, rappels: r.length });
      }
      if (chemin === "/") return json(req, { service: "MaraXib · heures de prière", ok: true }, 200, true);
      return json(req, { erreur: "introuvable" }, 404);
    } catch (err) { return json(req, { erreur: "serveur" }, 500); }
  },
  async scheduled(ev, env, ctx) {
    if (ev.cron === "*/2 * * * *") { ctx.waitUntil(copieSuivante(env, ev.scheduledTime)); return; }
    ctx.waitUntil(tache(env, ev.scheduledTime));
  },
};
