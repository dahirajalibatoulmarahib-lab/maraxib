/* MaraXib · « En direct » : état des chaînes YouTube choisies par le Dahira.
   GET /yt → { t, ch:[{ h, id, nom, img, embed, live:{id,titre}|null, v:[{id,t,d}] }] }
   Lecture des pages publiques de YouTube (pas de clé), gardée 4 minutes dans KV pour ne pas solliciter YouTube à chaque ouverture. */
export const CHAINES_YT = ["maraxibdigital", "alkhadimiyyahtv", "bichritv", "xassidalyrics", "almouridiyyah_tv_officiel", "albururmedia"];
const DUREE = 4 * 60 * 1000;
const ENTETES = { "accept-language": "fr-FR,fr;q=0.9", "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", cookie: "CONSENT=YES+cb; SOCS=CAI" };
let MEM = null;

const deHtml = (s) => String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const prend = (html, re) => { const m = html.match(re); return m ? deHtml(m[1]) : ""; };
async function texte(url) {
  try { const r = await fetch(url, { headers: ENTETES, redirect: "follow" }); return r.ok ? await r.text() : ""; } catch (e) { return ""; }
}
async function integrable(id) {
  try { const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent("https://www.youtube.com/watch?v=" + id)}`, { headers: ENTETES }); return r.status === 200; } catch (e) { return true; }
}

async function chaine(h) {
  const o = { h, id: "", nom: h, img: "", embed: true, live: null, v: [] };
  const page = await texte(`https://www.youtube.com/@${h}`);
  o.id = prend(page, /"externalId":"(UC[\w-]{22})"/) || prend(page, /itemprop="identifier" content="(UC[\w-]{22})"/) || prend(page, /"channelId":"(UC[\w-]{22})"/);
  o.nom = prend(page, /<meta property="og:title" content="([^"]+)"/) || h;
  o.img = prend(page, /<meta property="og:image" content="([^"]+)"/);
  const lv = await texte(`https://www.youtube.com/@${h}/live`);
  const vid = prend(lv, /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/);
  if (vid && /"isLiveNow":true/.test(lv)) o.live = { id: vid, titre: prend(lv, /<meta name="title" content="([^"]*)"/) || prend(lv, /<meta property="og:title" content="([^"]*)"/) };
  if (o.id) {
    const rss = await texte(`https://www.youtube.com/feeds/videos.xml?channel_id=${o.id}`);
    for (const e of rss.split("<entry>").slice(1, 11)) {
      const id = prend(e, /<yt:videoId>([\w-]{11})<\/yt:videoId>/);
      if (id) o.v.push({ id, t: prend(e, /<title>([^<]*)<\/title>/), d: prend(e, /<published>([^<]+)<\/published>/).slice(0, 10) });
    }
  }
  const test = (o.live && o.live.id) || (o.v[0] && o.v[0].id);
  if (test) o.embed = await integrable(test);
  return o;
}

export async function etatYoutube(env, forcer) {
  const now = Date.now();
  if (!forcer && MEM && now - MEM.t < DUREE) return MEM;
  if (!forcer) {
    const k = await env.KV.get("cfg:yt", "json").catch(() => null);
    if (k && now - k.t < DUREE) { MEM = k; return k; }
  }
  const ch = await Promise.all(CHAINES_YT.map(chaine));
  const res = { t: now, ch };
  if (ch.some((c) => c.id)) { MEM = res; await env.KV.put("cfg:yt", JSON.stringify(res)).catch(() => {}); }
  return res;
}

/* Médiathèque > Vidéos : liste des vidéos d'une playlist choisie par le Dahira (page publique, sans clé), gardée 6 h dans KV.
   GET /ytpl?l=<id> → { l, t, v:[{id,t,s}] }. Seules les playlists de PL_OK sont lues. */
export const PL_OK = new Set([
  "PLA9W77Emtocc", "PLYaaDMG9wihQ", "PL1P1K77yadOwlPba3EoQ8sWFbaPuX16vq", "PLxQr6yxuwaIKVhHfJ5wkwmE2Gl4-hHlac", "PLfIkA5e3pSOQ",
  "PLxQr6yxuwaIIXxApuCmyG5tiMf9kTd0sB", "PL0C8anFCOv2EHhkaQ8vJKZRLP3Qbjrovq", "PLI70BDOW6UhI", "PL0C8anFCOv2F2M-bQRII-6xSXsM97U0dS", "PLb_Mq1FHX2-g",
  "PL0C8anFCOv2Enky-ZzDBWO0lRU2WJRd-3", "PLNT-khEesjbAWwdIlK1SoTQQ-kVGYDDXK", "PLJ_Lwffodalc", "PLxQr6yxuwaIKrM4-Fm4NY8gdvxJfF-_C9",
  "PLxQr6yxuwaIIM4uHOv6iAr-Olehy9WRFU", "PL0C8anFCOv2GrPP7uuKIg9baX4k7ZfLk9", "PL1P1K77yadOzu1DBKC35hYVgc6OxAmUYF", "PLcgH7HfPmGjA",
  "PLKaI0eIrLDgSW_JZJJUSvpl5i-Adc_3XE", "PLWDj6GXTixd5wOHxykudGm6bJtrw05aNW", "PLW0thgytuZ_4",
  "PLM0PLeWZR69c", "PLedG6KJmTslAOj7STHsBTwRcAQ4iu_dKU", "PLedG6KJmTslAAtPlbv9EboiO8cWCauRwr", "PLedG6KJmTslB-3ipQq1XMV_OeT5pgknd9", "PLedG6KJmTslC5pkHrvDbTYS2LJB-7fb-2", "PLedG6KJmTslD0_QyzcSvHhhXRbLr_jPC9", "PLedG6KJmTslB49Vf-iCNsVeTwzHr-Lp3m", "PLaoeN55UPlMI", "PLedG6KJmTslD8j6ph1bPkPCN8xu8YgODf", "PLedG6KJmTslCWYrnsumX8DnJ2Dxa_Owu7", "PLUoFHgIISUgE", "PLfsCt7qy9KOM", "PLxQr6yxuwaIIRJ5umdcP9sOY6RoqXTcev", "PLxQr6yxuwaIL9PxoBPba5HbB6QyK14iZO", "PLedG6KJmTslCzdtVUBOpEq35StTOuuotZ", "PL0C8anFCOv2G9Pebpgxn_ETPFe99KBrUa", "PL1P1K77yadOzZSSjD2Bg7_sMYu2VGR66t", "PL1P1K77yadOxkxR3qUAmn18-U6fz_A4Yx", "PLxQr6yxuwaIKLhCqYcHJlayt_2hggGzg-",
  "PL0C8anFCOv2FZSnDXMnrTy78017fN1kMb", "PLxQr6yxuwaIKag-6LYzsYbta1y5BSwyQr", "PL1P1K77yadOyb51BqyDgktzc-DwgVyfDD", "PLxQr6yxuwaIKf2jwDn6wXt4EAyyIVHMSq"
]);
const DUREE_PL = 6 * 3600 * 1000;
const deJson = (s) => { try { return JSON.parse('"' + s + '"'); } catch (e) { return s; } };
/* « 8,8 k vues », « 1,2 M de vues », « 550 vues » → nombre */
export function vues(x) {
  const m = String(x).replace(/[\u00a0\u202f]/g, " ").match(/([\d][\d\s.,]*)\s*(k|K|M|Md|B)?\b/);
  if (!m) return 0;
  let n = parseFloat(m[1].replace(/\s/g, "").replace(",", ".")) || 0;
  if (m[2] === "k" || m[2] === "K") n *= 1e3; else if (m[2] === "M") n *= 1e6; else if (m[2] === "Md" || m[2] === "B") n *= 1e9;
  return Math.round(n);
}
export function lirePlaylist(html) {
  const v = [], vus = new Set();
  for (const bout of html.split('"playlistVideoRenderer":{"videoId":"').slice(1)) {
    const id = bout.slice(0, 11);
    if (!/^[\w-]{11}$/.test(id) || vus.has(id)) continue;
    const t = (bout.match(/"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/) || [])[1];
    const s = (bout.match(/"lengthSeconds":"(\d+)"/) || [])[1];
    if (!t) continue;
    vus.add(id); v.push({ id, t: deJson(t), s: s ? +s : 0 });
  }
  if (v.length) return v;
  /* Nouvelle page YouTube (2026) : chaque vidéo est un « lockupViewModel » */
  for (const bout of html.split('"lockupViewModel":{').slice(1)) {
    const id = (bout.match(/"contentId":"([\w-]{11})"/) || [])[1];
    if (!id || vus.has(id) || !/"contentType":"LOCKUP_CONTENT_TYPE_VIDEO"/.test(bout.slice(0, 20000))) continue;
    const t = (bout.match(/"title":\{"content":"((?:[^"\\]|\\.)*)"/) || [])[1];
    if (!t) continue;
    const d = (bout.match(/"text":"(\d{1,2}(?::\d{2}){1,2})"/) || [])[1];
    const s = d ? d.split(":").reduce((a, x) => a * 60 + +x, 0) : 0;
    let n = 0;
    for (const m of bout.slice(0, 30000).matchAll(/"content":"((?:[^"\\]|\\.)*)"/g)) { const x = deJson(m[1]).replace(/[\u00a0\u202f]/g, " ").trim(); if (/^\d[\d .,]*\s*(k|K|M|Md|B)?\s*(de\s+)?(vues?|views?)?$/.test(x)) { n = vues(x); break; } }
    vus.add(id); v.push({ id, t: deJson(t), s, n });
  }
  return v;
}
export async function diagPlaylist(l) {
  if (!PL_OK.has(l)) return null;
  const html = await texte(`https://www.youtube.com/playlist?list=${l}&hl=fr`);
  const n = (m) => html.split(m).length - 1;
  return { taille: html.length, pvr: n('"playlistVideoRenderer"'), lockup: n('"lockupViewModel"'), vid: n('"videoId":"'), consent: n("consent.youtube"), titre: prend(html, /<title>([^<]*)<\/title>/), n: lirePlaylist(html).length, premier: lirePlaylist(html)[0] || null, contenus: [...((html.split('"lockupViewModel":{')[2] || "").slice(0, 30000).matchAll(/"(content|text|simpleText|accessibilityText|label)":"((?:[^"\\]|\\.){1,120})"/g))].map((m) => m[1] + "=" + deJson(m[2])).slice(0, 60) };
}
export async function playlistYoutube(env, l) {
  if (!PL_OK.has(l)) return null;
  const k = "ytpl3:" + l, now = Date.now();
  const c = await env.KV.get(k, "json").catch(() => null);
  if (c && now - c.t < DUREE_PL) return c;
  const html = await texte(`https://www.youtube.com/playlist?list=${l}&hl=fr`);
  const v = lirePlaylist(html);
  if (!v.length) return c || { l, t: now, v: [] };
  const res = { l, t: now, titre: prend(html, /<meta property="og:title" content="([^"]+)"/), v };
  await env.KV.put(k, JSON.stringify(res)).catch(() => {});
  return res;
}
