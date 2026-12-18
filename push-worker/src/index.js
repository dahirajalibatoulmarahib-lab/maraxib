/* MaraXib · notifications des heures de prière (Web Push, sans contenu chiffré)
   - GET  /cle          clé publique VAPID (créée une fois, gardée dans KV)
   - POST /abonner      { sub:{endpoint,...}, prieres:["Fadiar",...] }
   - POST /desabonner   { endpoint }
   - GET  /maintenant   { titre, corps } : texte affiché par le téléphone
   - cron chaque minute : envoie l'alerte AVANCE minutes avant chaque prière */
const SITE = "https://maraxibdigital.com/";
const ORIGINES = ["https://maraxibdigital.com", "https://www.maraxibdigital.com", "https://dahirajalibatoulmarahib-lab.github.io"];
const SERVICES_PUSH = [/^web\.push\.apple\.com$/, /^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
const PRIERES = ["Fadiar", "Souba", "Tisbar", "Takous", "Timis", "Guéé"];
const AVANCE = 10;   // minutes avant l'heure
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
export function semainePour(semaines, maintenant) {
  const j = new Date(maintenant).toISOString().slice(0, 10);
  return semaines.filter((h) => h.deb <= j).at(-1) || semaines[0];
}
/* prière dont l'alerte tombe maintenant : décalage 0..ETALEMENT minutes après l'alerte */
export function prieresDues(sem, maintenant) {
  const d = new Date(maintenant), min = d.getUTCHours() * 60 + d.getUTCMinutes(); // Dakar = UTC
  const dues = [];
  for (const [p, h] of sem.liste) {
    const k = (min - (minutes(h) - AVANCE) + 1440) % 1440;
    if (k <= ETALEMENT) dues.push({ p, h, k });
  }
  return dues;
}
export function texteMaintenant(sem, maintenant) {
  const d = new Date(maintenant), min = d.getUTCHours() * 60 + d.getUTCMinutes();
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

/* ---------- envoi ---------- */
async function envoyer(env, cle, abonnes, maintenant) {
  const jetons = {};
  await Promise.all(abonnes.map(async (a) => {
    try {
      const u = new URL(a.e), aud = u.origin;
      jetons[aud] = jetons[aud] || await jetonVapid(cle, aud, maintenant);
      const r = await fetch(a.e, { method: "POST", headers: { TTL: "900", Urgency: "high", Authorization: "vapid t=" + jetons[aud] + ", k=" + cle.pub, "Content-Length": "0" }, body: "" });
      if (r.status === 404 || r.status === 410 || r.status === 403) await env.KV.delete(a.k);
    } catch (e) {}
  }));
}
async function tousLesAbonnes(env) {
  const out = []; let cursor;
  do {
    const l = await env.KV.list({ prefix: "s:", cursor });
    for (const k of l.keys) if (k.metadata && k.metadata.e) out.push({ k: k.name, e: k.metadata.e, p: k.metadata.p || [] });
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor);
  return out;
}
async function tache(env, maintenant) {
  const s = await horaires(env, maintenant); if (!s) return;
  const dues = prieresDues(semainePour(s, maintenant), maintenant);
  if (!dues.length) return;
  const abonnes = await tousLesAbonnes(env), cle = await cleVapid(env);
  for (const { p, k } of dues) {
    const concernes = abonnes.filter((a) => a.p.includes(p)).slice(k * LOT, (k + 1) * LOT);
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
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, chemin === "/maintenant" || chemin === "/cle") });
    try {
      if (chemin === "/cle" && req.method === "GET") return json(req, { cle: (await cleVapid(env)).pub }, 200, true);
      if (chemin === "/maintenant" && req.method === "GET") {
        const s = await horaires(env, Date.now());
        return json(req, s ? texteMaintenant(semainePour(s, Date.now()), Date.now()) : { titre: "Heure de prière", corps: "" }, 200, true);
      }
      if (req.method === "POST" && (chemin === "/abonner" || chemin === "/desabonner")) {
        const o = req.headers.get("origin");
        if (o && !ORIGINES.includes(o)) return json(req, { erreur: "origine" }, 403);
        const b = await req.json().catch(() => null);
        const e = chemin === "/abonner" ? b && b.sub && b.sub.endpoint : b && b.endpoint;
        if (!endpointValide(e)) return json(req, { erreur: "abonnement invalide" }, 400);
        const k = "s:" + await hache(e);
        if (chemin === "/desabonner") { await env.KV.delete(k); return json(req, { ok: true }); }
        const p = Array.isArray(b.prieres) ? b.prieres.filter((x) => PRIERES.includes(x)) : [];
        await env.KV.put(k, "1", { metadata: { e, p } });
        return json(req, { ok: true, prieres: p });
      }
      if (chemin === "/") return json(req, { service: "MaraXib · heures de prière", ok: true }, 200, true);
      return json(req, { erreur: "introuvable" }, 404);
    } catch (err) { return json(req, { erreur: "serveur" }, 500); }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(tache(env, ev.scheduledTime)); },
};
