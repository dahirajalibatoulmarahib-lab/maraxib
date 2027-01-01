/* MaraXib · sons hébergés dans Cloudflare R2 (bucket maraxib-medias, liaison env.R2).
   - GET /son/<clé>   lit un son de R2 (lecture seule, Range pour avancer dans le son).
                      Si le son n'est pas encore copié, renvoie vers sa source (Drive ou le site).
   - GET /son-etat    avancement de la copie vers R2.
   - copie : toutes les 2 minutes (cron à part, pour ne pas gêner les notifications), quelques sons de plus sont copiés vers R2,
             jusqu'à ce que tous y soient. Seuls les sons de RETIRES (telegram.js) sont effacés de R2, à la demande d'Ousmane (22/12).
   Clés : khutbas-rafahi/<id Drive>.<ext> (khutbas de Serigne Ahmadou Rafahi, source Drive)
          podcast/<fichier>.mp3            (anciens assets/podcast du site)
          videos/<chemin>.mp4              (anciennes vidéos de assets/)
          telegram/<auteur>/<son>.mp3      (drouss, raajas, wolofal des chaînes Telegram ; source : branche sons-telegram du dépôt)
          kourels/<kourel>/<événement>/<son>.mp3 et kourels/<kourel>/img/*.webp (Médias · Kourels, publics ; source : branche sons-telegram)
          albums/<album>/f/<n>.jpg et t/<n>.webp (albums photos du Dahira ; source : branche albums-photos)
          mara/<partie>/<leçon>/<carte>.mp3 (voix off de Mara, voix clonée ; envoyées par le workflow voix-r2, retirables)
          kurel/<kurel>/<son>.mp3          (sons des kurels, RÉSERVÉS aux membres : jamais lus par /son, seulement par /kurel-son avec un compte autorisé) */
import { KHUTBAS_RAF } from "./khutbas.js";
import { SONS_SITE, VIDEOS_SITE } from "./site_sons.js";
import { SONS_TELEGRAM, RETIRES } from "./telegram.js";
import { KAMILS } from "./kamils.js";
import { XAS_PAGES } from "./xaspdf.js";
import { KOURELS } from "./kourels.js";
import { XAS_SITE, XAS_SITE_COMMIT } from "./xaspdf_site.js";
import { ALBUMS_PH, ALBUMS_TG } from "./albums.js";

const SITE = "https://maraxibdigital.com/";
const TYPES = { mp3: "audio/mpeg", m4a: "audio/mp4", mp4: "video/mp4", bin: "application/octet-stream", webp: "image/webp", jpg: "image/jpeg", pdf: "application/pdf" };
const PAR_MINUTE = 5; // par passage (toutes les 2 minutes)
const BRANCHE_ALB = "https://raw.githubusercontent.com/dahirajalibatoulmarahib-lab/maraxib/albums-photos/";
const BRANCHE_ALB_TG = "https://raw.githubusercontent.com/dahirajalibatoulmarahib-lab/maraxib/album-photos-v1/assets/dahira/album/";
const BRANCHE_TG = "https://raw.githubusercontent.com/dahirajalibatoulmarahib-lab/maraxib/sons-telegram/";
const DEPOT = `https://raw.githubusercontent.com/dahirajalibatoulmarahib-lab/maraxib/${XAS_SITE_COMMIT}/assets/xassidas_pdf/`;
const drive = (id) => `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
/* Liste complète : { k: clé R2, src: adresse d'origine } */
/* Sons des kurels : réservés aux membres du kurel (même règle que la Répétition dans Firebase). */
export const SONS_KUREL = ["kurel-1/matlabou_chifai.mp3", "kurel-2/jalibatoul_marahib.mp3"];
const TOUS = [
  ...SONS_KUREL.map((f) => ({ k: "kurel/" + f, src: SITE + "assets/kurel/" + f })),
  ...SONS_SITE.map((f) => ({ k: "podcast/" + f, src: SITE + "assets/podcast/" + f })),
  ...VIDEOS_SITE.map((f) => ({ k: "videos/" + f, src: SITE + "assets/" + f })),
  ...KHUTBAS_RAF.map(([id, ext]) => ({ k: `khutbas-rafahi/${id}.${ext}`, src: drive(id) })),
  ...SONS_TELEGRAM.map((k) => ({ k, src: BRANCHE_TG + k })),
  ...KAMILS.map((k) => ({ k, src: BRANCHE_TG + k })),
  ...XAS_PAGES.map((k) => ({ k, src: BRANCHE_TG + k })),
  ...KOURELS.map((k) => ({ k, src: BRANCHE_TG + k })),
  ...XAS_SITE.map((k) => ({ k, src: DEPOT + k.slice("xaspdf/".length) })),
  ...ALBUMS_PH.map((k) => ({ k, src: BRANCHE_ALB + k })),
  ...ALBUMS_TG.map((k) => ({ k, src: BRANCHE_ALB_TG + k.slice("albums/telegram/".length) })),
];
const SOURCE = new Map(TOUS.map((x) => [x.k, x.src]));
const typeDe = (k) => TYPES[k.split(".").pop()] || "audio/mpeg";

export async function lireSon(req, env, chemin, autorise = false) {
  const k = decodeURIComponent(chemin.slice("/son/".length));
  const prive = k.startsWith("kurel/");
  const base = { "access-control-allow-origin": "*", "accept-ranges": "bytes", "cache-control": prive ? "private, max-age=3600" : k.startsWith("mara/") ? "no-cache" : "public, max-age=604800" };
  if (prive && !autorise) return new Response("réservé aux membres", { status: 403, headers: base });
  const mara = k.startsWith("mara/"); // voix off de Mara : envoyées directement dans R2 par le workflow voix-r2, sans autre source
  const src = SOURCE.get(k);
  if (!src && !mara) return new Response("introuvable", { status: 404, headers: base });
  const o = env.R2 ? await env.R2.get(k, { range: req.headers, onlyIf: req.headers }) : null;
  if (!o) return prive || mara ? new Response("pas encore là", { status: 404, headers: base }) : Response.redirect(src, 302);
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
  for (const prefix of ["podcast/", "khutbas-rafahi/", "videos/", "telegram/", "kurel/", "kamils/", "xaspdf/", "kourels/", "albums/"]) {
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
    podcast: [n("podcast/"), SONS_SITE.length], khutbas: [n("khutbas-rafahi/"), KHUTBAS_RAF.length], videos: [n("videos/"), VIDEOS_SITE.length], telegram: [n("telegram/"), SONS_TELEGRAM.length], kurel: [n("kurel/"), SONS_KUREL.length], kamils: [n("kamils/"), KAMILS.length], xaspdf: [n("xaspdf/"), XAS_PAGES.length + XAS_SITE.length], kourels: [n("kourels/"), KOURELS.length], albums: [n("albums/"), ALBUMS_PH.length + ALBUMS_TG.length], retires_encore: RETIRES.filter((k) => f.has(k)).length };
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
    const meta = { httpMetadata: { contentType: typeDe(k) } };
    const lg = Number(r.headers.get("content-length") || 0);
    if (lg > 0 && r.body) { // gros fichiers (sons Telegram) : copie en flux, sans tout garder en mémoire
      const { readable, writable } = new FixedLengthStream(lg);
      const p = r.body.pipeTo(writable);
      await env.R2.put(k, readable, meta); await p;
      return { ...d, copie: lg, ms: Date.now() - t0 };
    }
    const buf = await r.arrayBuffer();
    await env.R2.put(k, buf, meta);
    return { ...d, copie: buf.byteLength, ms: Date.now() - t0 };
  } catch (e) { return { k, erreur: String(e).slice(0, 200), ms: Date.now() - t0 }; }
}

/* Copie quelques sons manquants (filet de sécurité : la copie principale se fait par /son-copie depuis le déploiement) ;
   l'ordre tourne avec la minute pour ne pas bloquer sur un fichier en échec. */
export async function copieSuivante(env, quand) {
  if (!env.R2) return;
  const f = await dejaCopies(env);
  const aEffacer = RETIRES.filter((k) => f.has(k));
  if (aEffacer.length) await env.R2.delete(aEffacer);
  const reste = TOUS.filter((x) => !f.has(x.k));
  if (!reste.length) return;
  const depart = Math.floor(quand / 60000) % reste.length;
  for (let n = 0; n < Math.min(2, reste.length); n++) await copieUne(env, reste[(depart + n) % reste.length].k);
}

/* Liste des clés (pour la copie depuis le déploiement) */
export const CLES = () => TOUS.map((x) => x.k);

/* GET /kurel-son/<kurel>/<son>?t=<jeton Firebase> : son d'un kurel, seulement pour qui a le droit de voir la Répétition de ce kurel.
   Le droit est vérifié par Firebase lui-même : on lit la liste des répétitions du kurel avec le jeton du membre (règle voitKurel). */
const FS = "https://firestore.googleapis.com/v1/projects/jalibatoul-marahib/databases/(default)/documents/";
const DEJA_VU = new Map(); // empreinte du jeton + kurel -> heure limite
async function autoriseKurel(jeton, kurel) {
  if (!jeton || !/^kurel-[12]$/.test(kurel)) return false;
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(jeton + "|" + kurel)));
  const cle = [...d.slice(0, 16)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const lim = DEJA_VU.get(cle);
  if (lim && lim > Date.now()) return true;
  const r = await fetch(FS + "kurels/" + kurel + "/reps?pageSize=1", { headers: { authorization: "Bearer " + jeton } });
  if (r.status !== 200) return false;
  if (DEJA_VU.size > 500) DEJA_VU.clear();
  DEJA_VU.set(cle, Date.now() + 10 * 60e3);
  return true;
}
export async function lireKurel(req, env, chemin, url) {
  const rest = decodeURIComponent(chemin.slice("/kurel-son/".length));
  const kurel = rest.split("/")[0];
  const h = req.headers.get("authorization") || "";
  const jeton = url.searchParams.get("t") || (h.startsWith("Bearer ") ? h.slice(7) : "");
  if (!(await autoriseKurel(jeton, kurel))) return new Response("réservé aux membres du kurel", { status: 401, headers: { "access-control-allow-origin": "*", "cache-control": "no-store" } });
  return lireSon(req, env, "/son/kurel/" + rest, true);
}
