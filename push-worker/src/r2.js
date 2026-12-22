/* MaraXib · sons hébergés dans Cloudflare R2 (bucket maraxib-medias, liaison env.R2).
   - GET /son/<clé>   lit un son de R2 (lecture seule, Range pour avancer dans le son).
                      Si le son n'est pas encore copié, renvoie vers sa source (Drive ou le site).
   - GET /son-etat    avancement de la copie vers R2.
   - copie : toutes les 2 minutes (cron à part, pour ne pas gêner les notifications), quelques sons de plus sont copiés vers R2,
             jusqu'à ce que tous y soient. Rien n'est jamais effacé de R2.
   Clés : khutbas-rafahi/<id Drive>.<ext> (khutbas de Serigne Ahmadou Rafahi, source Drive)
          podcast/<fichier>.mp3            (anciens assets/podcast du site) */
import { KHUTBAS_RAF } from "./khutbas.js";
import { SONS_SITE } from "./site_sons.js";

const SITE = "https://maraxibdigital.com/";
const TYPES = { mp3: "audio/mpeg", m4a: "audio/mp4" };
const PAR_MINUTE = 5; // par passage (toutes les 2 minutes)
const drive = (id) => `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
/* Liste complète : { k: clé R2, src: adresse d'origine } */
const TOUS = [
  ...SONS_SITE.map((f) => ({ k: "podcast/" + f, src: SITE + "assets/podcast/" + f })),
  ...KHUTBAS_RAF.map(([id, ext]) => ({ k: `khutbas-rafahi/${id}.${ext}`, src: drive(id) })),
];
const SOURCE = new Map(TOUS.map((x) => [x.k, x.src]));
const typeDe = (k) => TYPES[k.split(".").pop()] || "audio/mpeg";

export async function lireSon(req, env, chemin) {
  const k = decodeURIComponent(chemin.slice("/son/".length));
  const base = { "access-control-allow-origin": "*", "accept-ranges": "bytes", "cache-control": "public, max-age=604800" };
  const src = SOURCE.get(k);
  if (!src) return new Response("introuvable", { status: 404, headers: base });
  const o = env.R2 ? await env.R2.get(k, { range: req.headers, onlyIf: req.headers }) : null;
  if (!o) return Response.redirect(src, 302);
  const h = new Headers(base);
  o.writeHttpMetadata(h);
  h.set("etag", o.httpEtag);
  if (!h.get("content-type")) h.set("content-type", typeDe(k));
  if (!("body" in o) || !o.body) return new Response(null, { status: 304, headers: h });
  const r = o.range;
  if (r && req.headers.get("range")) {
    const debut = "offset" in r ? r.offset : o.size - r.suffix;
    const long = "length" in r ? r.length : o.size - debut;
    h.set("content-range", `bytes ${debut}-${debut + long - 1}/${o.size}`);
    h.set("content-length", String(long));
    return new Response(o.body, { status: 206, headers: h });
  }
  h.set("content-length", String(o.size));
  return new Response(o.body, { status: 200, headers: h });
}

async function dejaCopies(env) {
  const faits = new Set();
  for (const prefix of ["podcast/", "khutbas-rafahi/"]) {
    let curseur;
    do {
      const l = await env.R2.list({ prefix, cursor: curseur, limit: 1000 });
      for (const o of l.objects) faits.add(o.key);
      curseur = l.truncated ? l.cursor : undefined;
    } while (curseur);
  }
  return faits;
}

export async function etatCopie(env) {
  if (!env.R2) return { r2: false, faits: 0, total: TOUS.length };
  const f = await dejaCopies(env);
  const n = (p) => TOUS.filter((x) => x.k.startsWith(p) && f.has(x.k)).length;
  return { r2: true, faits: TOUS.filter((x) => f.has(x.k)).length, total: TOUS.length,
    podcast: [n("podcast/"), SONS_SITE.length], khutbas: [n("khutbas-rafahi/"), KHUTBAS_RAF.length] };
}

/* Copie d'un son précis, avec le détail (pour vérifier depuis l'essai du déploiement). */
export async function copieUne(env, k) {
  const src = SOURCE.get(k);
  if (!src || !env.R2) return { k, erreur: !src ? "clé inconnue" : "pas de R2" };
  const t0 = Date.now();
  try {
    if (await env.R2.head(k)) return { k, deja: true };
    const r = await fetch(src, { redirect: "follow" });
    const d = { k, statut: r.status, type: r.headers.get("content-type"), longueur: r.headers.get("content-length"), url: r.url.slice(0, 60) };
    if (!r.ok || /text\/html/.test(d.type || "")) return d;
    const buf = await r.arrayBuffer();
    await env.R2.put(k, buf, { httpMetadata: { contentType: typeDe(k) } });
    return { ...d, copie: buf.byteLength, ms: Date.now() - t0 };
  } catch (e) { return { k, erreur: String(e).slice(0, 200), ms: Date.now() - t0 }; }
}

/* Copie quelques sons manquants ; l'ordre tourne avec la minute pour ne pas bloquer sur un fichier en échec. */
export async function copieSuivante(env, quand) {
  if (!env.R2) return;
  const f = await dejaCopies(env);
  const reste = TOUS.filter((x) => !f.has(x.k));
  if (!reste.length) return;
  const depart = Math.floor(quand / 60000) % reste.length;
  for (let n = 0; n < Math.min(PAR_MINUTE, reste.length); n++) {
    const x = reste[(depart + n) % reste.length];
    try {
      const r = await fetch(x.src, { redirect: "follow" });
      const t = r.headers.get("content-type") || "";
      if (!r.ok || /text\/html/.test(t)) continue;
      const len = +(r.headers.get("content-length") || 0);
      let corps;
      if (len > 20000) { const { readable, writable } = new FixedLengthStream(len); r.body.pipeTo(writable); corps = readable; }
      else { corps = await r.arrayBuffer(); if (corps.byteLength < 20000) continue; }
      await env.R2.put(x.k, corps, { httpMetadata: { contentType: typeDe(x.k) } });
    } catch (e) { /* on réessaie plus tard */ }
  }
}
