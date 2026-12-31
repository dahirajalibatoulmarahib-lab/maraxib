/* MaraXib · « En direct » : état des chaînes YouTube choisies par le Dahira.
   GET /yt → { t, ch:[{ h, id, nom, img, embed, live:{id,titre}|null, v:[{id,t,d}] }] }
   Lecture des pages publiques de YouTube (pas de clé), gardée 4 minutes dans KV pour ne pas solliciter YouTube à chaque ouverture. */
export const CHAINES_YT = ["maraxibdigital", "alkhadimiyyahtv", "bichritv", "xassidalyrics", "almouridiyyah_tv_officiel"];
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
