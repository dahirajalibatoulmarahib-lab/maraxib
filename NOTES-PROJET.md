# NOTES-PROJET — MaraXib Digital (site et application du Dahira)

Mis à jour le 16/12/2026 à 21 h 45 (heure de Dakar), d'après `main` = `5bd19b4`.
Aucun mot de passe, clé, jeton ou code dans ce fichier. Les accès sont chez Ousmane.

Source de chaque point entre crochets :
[dépôt] = lu dans le dépôt · [notes] = notes de travail des sessions Claude · [Ousmane] = ses propres mots · **À VÉRIFIER** = pas confirmé.

---

## 0. Règle pour les leçons (Ousmane, 21/12/2026 23 h 06)

- **Leçons à apprendre (Farata, Laab et Julli, et toute leçon future) : ne jamais créer de mots ni de phrases.** Reprendre les phrases des ressources, telles quelles. On peut couper une phrase ou en retirer un morceau (marqué « … ») et corriger une faute de frappe évidente, rien de plus. [Ousmane]
- **Les PDF de farata ne s'ajoutent pas à lire dans l'appli** : ce sont des ressources pour écrire les leçons. [Ousmane, 21/12 23 h 04]
- Ressources : français = livres `assets/jang/jawhar.json`, `sighar.json`, `shubban.json` ; wolof = Tasawudus Sixaar wolof, Xam say farata, 5 Fardu hayni (textes dans le dossier du projet, `maraxib/wolof-sources/`).
- Leçons Farata refaites le 22/12 avec cette règle : `assets/guide/guide.json` (purification 13, prière 14) et `FT_WO` dans `index.html`. Contrôle automatique : chaque phrase doit se retrouver dans une ressource (script `ft_src.py`, sessions Claude).
- **Wolof des farata traduit par nous (22/12, avec l'accord d'Ousmane, faute de texte wolof dans ses ressources) — à faire vérifier par l'oustaz :** Laab 8 (sans njàpp), Laab 9 (sangu farata : la liste des 3 cas et la phrase sur la mosquée / le Coran ; les 4 phrases sur maniyu viennent mot pour mot de Fardu hayni), Laab 13 (baax ak nifaas), Julli 4 (nodd gi), Julli 8 (farata selon Al-Axdari), Julli 9 (toroxlu), Julli 11 (julli nafila). Dans `FT_WO`, chaque phrase traduite est listée dans le champ `tr` ; l'appli affiche « Traduction MaraXib » sous ces leçons. Tout le reste du wolof (20 leçons) vient mot pour mot de ses textes (contrôle : `audit_wo.py`).

## 1. Hébergement

- **Le site est sur GitHub Pages, pas sur OVH.** Dépôt `dahirajalibatoulmarahib-lab/maraxib`, branche `main`, racine du dépôt. [dépôt + notes]
- **OVH = le nom de domaine seulement.** `maraxibdigital.com` acheté le 14/12/2026, domaine seul pour 1 an, avec 1 boîte e-mail Zimbra Starter offerte. Aucun hébergement web OVH. [notes]
- **DNS chez OVH** (changé le 14/12 vers 20 h 10) : `@` en A vers `185.199.108.153` et `www` en A vers `185.199.108.153` (GitHub Pages). Les 3 autres IP GitHub (109/110/111.153) ne sont pas ajoutées : c'est facultatif. [notes]
- **Fichier `CNAME`** dans le dépôt = `maraxibdigital.com`. [dépôt]
- **Comment les fichiers arrivent en ligne :** GitHub Pages publie tout seul depuis la branche `main`. Il n'y a ni FTP, ni SSH, ni workflow vers OVH. Le seul workflow du dépôt est `.github/workflows/android.yml`, qui fabrique l'appli Android. [dépôt]
- **Un push sur `main` suffit.** En général 1 à 2 minutes. Ensuite, sur les téléphones :
  - la page (`index.html`) est toujours prise en ligne d'abord, donc elle change tout de suite ; [dépôt, `sw.js`]
  - les autres fichiers (images, JSON, polices) sont gardés en cache. Si tu changes un fichier sans changer son nom, augmente `CACHE` dans `sw.js` (aujourd'hui `maraxib-v5`) ou change le nom du fichier (exemple : `aalmaghribi-v2`). [dépôt + notes]
  - Le service worker range toute page ouverte comme `index.html` hors ligne. Ouvrir `essai-design.html` peut donc montrer l'essai hors ligne sur ce téléphone-là. [notes]
- **Fichiers hors du dépôt :** aucun sur OVH (pas d'hébergement), donc pas de `.htaccess`, de PHP ni de base MySQL. La seule chose hors dépôt est la base Firebase (voir 3). **À VÉRIFIER** : réglages GitHub Pages (case « Enforce HTTPS »), lus seulement par Ousmane ; HTTPS fonctionne. [notes]
- **Gros fichiers :**
  - Dans le dépôt : PDF des xassidas (`assets/xassidas_pdf/<slug>/pNN.webp` + `<slug>.pdf`, 154 PDF), vidéos mp4 (jusqu'à 14 Mo), quelques mp3. Le dépôt pèse environ 380 Mo, plus l'historique. Limites GitHub : 100 Mo par fichier, environ 1 Go pour Pages. [dépôt + notes]
  - Hors dépôt, servis par des sites externes : récitations du Coran (mp3quran.net, everyayah.com), vidéos YouTube. [dépôt]
  - Prévu pour les sons Telegram (kourels) : GitHub Releases du dépôt, mp3 mono 64 kb/s. **Rien n'est publié.** [notes]
  - Google Drive d'Ousmane : seulement les fichiers sources (exports Telegram, dossier de PDF). Rien n'est servi depuis Drive. [notes]

## 2. Application Android

- **Adresse chargée :** `server.url = https://maraxibdigital.com/` dans `android-app/capacitor.config.json`, avec `allowNavigation` = maraxibdigital.com, www.maraxibdigital.com, dahirajalibatoulmarahib-lab.github.io. `appId = sn.jalibatoulmarahib.app`. [dépôt]
- Les anciennes APK (avant le 15/12) chargent l'ancienne adresse github.io, qui redirige vers maraxibdigital.com et peut ouvrir Chrome au lieu de l'appli. Il faut installer la nouvelle APK. [notes]
- **Une modification du site apparaît directement dans l'appli**, sans nouvelle APK, car l'appli affiche le site en ligne. Il faut une nouvelle APK seulement si on change `android-app/` (icône, autorisations, adresse, son de l'appel, notifications natives). [dépôt + notes]
- **Fabrication :** workflow « Application Android » (`android.yml`). Il se lance à chaque push sur `main` qui touche `android-app/**` ou le workflow lui-même, ou à la main (workflow_dispatch). Capacitor 6 + `@capacitor/local-notifications`, puis publication dans les Releases sous le tag `android-vN`. Lien fixe : `https://github.com/dahirajalibatoulmarahib-lab/maraxib/releases/latest/download/maraxib.apk`. [dépôt]
- **Bloqué aujourd'hui :** depuis le commit `0d86482` (15/12), l'APK est signée avec une clé privée. Le secret GitHub `ANDROID_KEY_PASSWORD` n'existe pas encore, donc la signature échoue et aucune nouvelle APK ne sort. Ousmane l'a reporté à plus tard. `android-app/release.keystore.enc` n'existe pas encore : il sera créé au premier passage réussi. [dépôt + notes]
  - Dernière APK publiée connue : `android-v5` (15/12, adresse maraxibdigital.com, ancienne icône carrée). **À VÉRIFIER** dans les Releases.
  - Quand le secret sera ajouté : tous les membres devront désinstaller l'ancienne appli puis installer la nouvelle, car la clé change. [notes]
- Notifications : canal `adhan` (son `res/raw/adhan.mp3`, 10 min avant), canal `rappels` (beuyit, verset, hadith du jour, ids 1000+). L'autorisation est demandée au 1er lancement. Pas testé sur un vrai téléphone. iPhone : rien de prévu (push web à étudier). [notes + dépôt]

## 3. Firebase et comptes

- **18/12 : sécurité de l'activation.** Une carte = un seul compte (le uid du compte est inscrit dans `registre`), l'activation donne toujours le rôle `membre` (la fonction du bureau est donnée ensuite par l'administrateur dans l'Espace bureau), adresse de connexion limitée à `@jalibatoul-marahib.firebaseapp.com`, photos de profil = vraies images seulement. Les règles de `firestore.rules` doivent être publiées dans la console Firebase pour que cela protège.

- **Projet Firebase : `jalibatoul-marahib`.** L'appli utilise Firebase Auth (e-mail + mot de passe, via l'API REST identitytoolkit) et Cloud Firestore (REST). La clé web Firebase est dans `index.html` : elle est publique par nature et ce n'est pas un secret. [dépôt]
- **Règles de sécurité :** fichier `firestore.rules` à la racine du dépôt. Il n'y a ni `firebase.json` ni outil de déploiement : les règles se publient **à la main dans la console Firebase** (Firestore Database > Règles) par Ousmane. **À VÉRIFIER** : que les règles publiées sont bien celles du dépôt (pas d'accès à la console depuis ici). [dépôt + notes]
- Collections : `membres`, `registre`, `inscriptions`, `adiya`, `voix`. Tout le reste est fermé. Rôles : admin, finance, communication, moral, organisation, culturelle, kurel, sociale, comptabilite, sonorisation, feminine, oustaz. [dépôt]
- Le domaine maraxibdigital.com est accepté par Firebase (testé le 15/12). [notes]
- **Ne jamais modifier sans l'accord d'Ousmane :**
  - `CNAME`, `SITE_URL` dans `index.html`, `server.url` et `allowNavigation` dans `capacitor.config.json` (sinon le site ou l'appli retombe sur une erreur) ;
  - la zone DNS OVH ;
  - le secret `ANDROID_KEY_PASSWORD` (une fois créé, ne jamais le changer) et `release.keystore.enc` ;
  - `appId` de l'appli Android ;
  - `firestore.rules`, la config Firebase et toute publication de règles ;
  - les réglages GitHub (Pages, branches, secrets, collaborateurs) ;
  - les clés `localStorage` `djm-*`, sinon les membres perdent leurs favoris, leur position de lecture et leur progression ;
  - la police du Coran (KFGQPC Hafs / Warsh), car les autres polices n'ont pas tous les signes de lecture.

## 4. État du travail

### Fait et en ligne depuis le 11/12 [dépôt, `git log`]
- 11/12 : base Firebase (inscriptions, registre, espace bureau par fonction, adiya, code personnel), activation du compte depuis le registre, connexion par empreinte / Face ID, espace bureau, Répétition libre, nouvelles icônes, zikrs recommandés.
- 14/12 : Wird Mahfouz formule par formule (Khafif 23, Kamil 29, Khatim 16), police arabe AAL Maghribi grasse (`aalmaghribi-v2`), présentation des xassidas comme le modèle « Jawâbu », zoom limité aux textes et PDF.
- 15/12 : domaine maraxibdigital.com (`63bad48`), clé Android privée et icône (`0d86482`, APK bloquée, voir 2), notifications Android (`d2dd39c`), icône partout (`ba5c32b`), 153 xassidas en PDF (`57b302a`, `1572641`).
- 16/12 : fond blanc sur les pages PDF scannées (`9d52ddf`, `18a9703` ; les originaux sont dans `9d52ddf^`), lien son ↔ PDF par le nom (`SONS_XAS`, vide pour l'instant, `3481230`).
- 16/12 21 h 33 : `0610426` « Verset, beuyit et parole du jour : Télécharger et Partager en petites icônes », poussé avec le compte GitHub du Dahira, fait par la session « Mise en ligne et manuel » (confirmé).

### Pages d'essai cachées en ligne (rien de changé pour les membres) [dépôt]
| Page | Contenu | Statut |
|---|---|---|
| `#essai-kaggu` | Kaggu façon PDF d'abord, onglets PDF / API, puces par écriture, Coran en PDF (`CORAN_PDF`) | attend son oui |
| `#essai-repetition` | Répétition : choisir le PDF dans une grille de couvertures | attend son oui |
| `#essai-zikrs` (+ `#essai-zikrs-<k>`) | zikrs en cartes illustrées, fond uni | attend son oui |

Aucune n'est encore validée pour devenir définitive. Pour chacune, si Ousmane dit oui : remplacer la vraie page par l'essai, retirer l'étiquette « Essai », puis retirer la page d'essai. `essai-design.html` : validé par Ousmane le 16/12 à 21 h 45, copié sur `index.html` et retiré (nouveau design en ligne pour tous). `essai-aide.html` : validé le 17/12, copié sur `index.html` et retiré (bouton Aide `AIDES`/`ouvreAide` et page Répétition en ligne pour tous). `#essai-wird-mahfouz` : validé le 17/12, copié sur `PAGES["wird-mahfouz"]` (calligraphie animée, CSS `.wmx`) et retiré. Pour une nouvelle aide de page : ajouter une ligne dans `AIDES`.

### Prêt mais PAS poussé (risque de perte) [notes]
- **Guide d'apprentissage** (prière 14 leçons, purification 13), page `#essai-guide` : commit local `5b5ceaf`, sauvé en patch `guide-apprentissage/essai-guide.patch`. Push bloqué. Attend son accord.
- **Médias / Écouter** (Coran, Le Dahira, Xassidas par kourel > événement > jour, Rajas, Podcasts par Serigne, Zikrs, Vidéos) : branche locale `medias-ecouter`, patches `podcasts-telegram/0001` à `0003`. 174 sons Hizbut Tarqiyyah rangés, prévus en GitHub Releases `sons-ht-1`. À rebaser sur `main` (risque de doublon avec `SONS_XAS`). Attend son oui et les autres audios (lien Drive annoncé).
- `essai-police` (commit local `f746774`) : remplacé par `essai-design.html`, plus utile.

### Prévu / en attente d'Ousmane [notes + Ousmane]
- Secret `ANDROID_KEY_PASSWORD`, puis nouvelle APK et réinstallation par tous.
- PDF du Coran en plusieurs écritures (dossier annoncé le 16/12, chaîne Telegram « Al Quran Dioukki » illisible d'ici).
- Essai « Jawâbu Sokhna Penda Jòb » vers par vers (il manque l'arabe et la transcription complets).
- Téere Xam-xam (23/12, Ousmane) : versions en français seul retirées de l'affichage (`cache:1` dans TEERE : Jawharu Nafis, Xurratul Ayni, Nafila du Ramadan ; Jawharu Nafis aussi hors de LIVRES, Leçon du jour, Mon niveau et liens des sources). Fichiers et pages gardés comme ressources des leçons ; il choisira plus tard quoi y publier. Nazmur Rufaati à confirmer.
- Notifications sur iPhone (piste : Cloudflare Workers gratuit), pas commencé.
- Protection de la branche `main`, alertes de sécurité GitHub : à faire par Ousmane dans les réglages.

### Règles de design et de travail données par Ousmane [Ousmane, mémoire du projet]
- **Toute nouveauté d'abord sur une page cachée, mise en ligne pour tous seulement sur son oui.**
- Fond des pages uni, très simple, sans motif, filigrane ni photo derrière les textes.
- Chaque cadre doit être beau.
- Police arabe : Scheherazade New, choisie le 16/12, en ligne pour tous depuis le 16/12 (remplace AAL Maghribi partout). Le Coran garde KFGQPC.
- Textes arabe + transcription + français (xassidas, téere, etc.) : présentation du lecteur « Jawâbu Sokhna Penda Jòb » : vers numéroté, arabe, transcription, français.
- Xassidas et Coran : présentation façon Kaggu, avec onglets PDF / API, une barre fine, PDF d'abord, plusieurs PDF par nom (écritures).
- Les sons sont reliés aux PDF par le nom de la xassida.
- Les PDF sont dans l'appli, pas de liens vers d'autres sites.
- L'appli ne se zoome pas ; seuls les textes à lire et les PDF se zooment.
- Les sons des kurels du Daara sont réservés aux membres.
- Ne jamais inventer un texte arabe ou une transcription qui manque : le signaler.
- Usage surtout sur téléphone. Réponses courtes, en français.

## 5. Règles pour travailler à deux sans conflit (proposition)

1. **Toujours partir de la dernière version :** `git fetch origin && git pull --rebase origin main` juste avant de modifier, et encore juste avant de pousser.
2. **Jamais de `--force`**, jamais de réécriture de l'historique de `main`, jamais de push d'une ancienne copie.
3. **Une zone par session.** Avant de commencer, écrire en bas de ce fichier (section « Qui travaille sur quoi ») sa zone, par exemple `PAGES["wird-…"]`, `android-app/` ou `essai-design.html`, avec la date et l'heure. Ne pas toucher la zone d'une autre session tant qu'elle n'a pas noté « fini ».
4. **`index.html` est un seul gros fichier.** Faire des commits petits et ciblés, et ne pas reformater ni réindenter tout le fichier.
5. **Mise en ligne pour tous seulement sur le oui d'Ousmane.** Les essais vont sur une page cachée (`#essai-…` ou un fichier `essai-….html`).
6. Toute modification de `android-app/` lance une nouvelle APK : prévenir avant.
7. Ne pas toucher aux réglages de la section 3 sans son accord.
8. Chaque commit a un message clair en français, qui dit ce que voit l'utilisateur.
9. Après chaque push : vérifier sur maraxibdigital.com et noter le commit ici.

### Qui travaille sur quoi (à tenir à jour)
| Date | Session | Zone | État |
|---|---|---|---|
| 23/12 0 h 45 | Claude (fil « Kazu Rajab ») | Kazu Rajab = événement du Dahira, chaque année, à Touba Kër Ñang (ses mots 23/12 00:30) : entrée `DAHIRAS` 05/01 avec `dahira`, `annuel`, `maps` (lien Google Maps donné par Ousmane) ; Programme (lieu, « Chaque année », bouton carte), Grands jours et Mon compte > Événements (« Événement du Dahira · chaque année », toucher = carte), Accueil (« Avec le Dahira ») ; `extH()` ouvre les liens externes dans un nouvel onglet | fini |
| 23/12 0 h 35 | Claude (fil « Podcast Serigne Bassirou ») | Podcasts : une seule liste par Serigne, par date (ses mots 23/12 00:11) : `listeTgA(a)` (clé `tga_<n>`, cartes vers `#ecoute-tga_<n>`), `listeRafTout()` (`raf_tout`) ; `TG_SONS` a une 5e colonne date ; titres tirés des étiquettes MP3. Renommage : `#podcast-titres`, Firestore `titresSons/telegram` (`par` = compte qui a enregistré en premier, seul lui peut modifier ; lien visible pour lui seul). Règles `titresSons` à publier par Ousmane | fini |
| 23/12 0 h 05 | Claude (fil « Podcast Serigne Bassirou ») | Photos des podcasts (envoyées par Ousmane) : `TG_PH` (Serigne Ahmadou Mbacké, Serigne Sam Mbaye : `assets/img/serigne_*_carte.jpg` 16:9 et `_rond.jpg`), khutbas Rafahi `assets/img/serigne_rafahi_carte.jpg`. Prêtes pour le futur podcast de Serigne Bassirou Mbacké Khelcom : `assets/img/serigne_bassirou_khelcom_carte.jpg` et `_rond.jpg` (pas encore de page, pas de sons) | fini |
| 22/12 23 h 20 | Claude (fil « Podcast Serigne Bassirou ») | Podcast : seulement 4 Serignes (ses mots 22/12 20:59) : Serigne Sam Mbaye, Serigne Ahmadou Mbacké, Serigne Bassirou Mbacké Khelcom, Serigne Abdourahmane Mbacké ; chacun son podcast. `#drouss` remplacé par `#podcast-ahmadou-mbacke` et `#podcast-sam-mbaye` (`pageTgAut`, `TG_SLUG`) ; Moustapha Mbacké, Mbaye Ndiaye, Mame Thierno Yally et Raajas retirés du site, de push-worker/src/telegram.js et de la branche `sons-telegram`. **Ne mettre en ligne ni sur R2 aucun autre nom.** | fini |
| 22/12 20 h 15 | Claude (fil « Mise en ligne et manuel ») | Drouss Telegram : page `PAGES.drouss` (#drouss, carte dans Podcast), données `TG_AUT/TG_CAT/TG_SONS`, listes `tg_<n>` via `listeTg` ; sons réencodés MP3 mono 32/48 kb/s dans la **branche `sons-telegram`** (source), copiés vers R2 par push-worker (clé `telegram/<auteur>/<son>.mp3`, liste push-worker/src/telegram.js, copie en flux). Lot 1 : 134 sons (Serigne Ahmadou Mbacké, Serigne Sam Mbaye, Serigne Moustapha Mbacké, Rajaz). Suite à venir ; supprimer la branche quand R2 est complet | en cours, en ligne pour tous (demande d'Ousmane « met tout en ligne ») |
| 22/12 14 h 50 | Claude (fil « Podcasts Telegram ») | Vidéos sur R2 (clé `videos/<chemin sous assets/>`, liste `VIDEOS_SITE` dans push-worker/src/site_sons.js) : horaires 04-10 et 11-17/12, Ziar présentation + itinéraire bus, résumés Dahira 22/11 et 29/11 ; **retirées du dépôt**, `index.html` pointe vers `…workers.dev/son/videos/…`. Nouvelle vidéo : la mettre dans la liste et pointer pareil, ou la laisser dans assets/ | fini |
| 22/12 14 h 40 | Claude (fil « Podcasts Telegram ») | Sons sur Cloudflare R2 (bucket `maraxib-medias`) : service `push-worker` route `GET /son/<clé>` (src/r2.js, Range, lecture seule), `/son-etat`, copie au déploiement (`/son-copie`) ; 399 sons copiés : 35 podcasts (clé `podcast/<fichier>`, liste dans push-worker/src/site_sons.js, **retirés du dépôt** : `assets/podcast/*.mp3`, 180 Mo) et 364 khutbas de Serigne Ahmadou Rafahi (clé `khutbas-rafahi/<id Drive>.<ext>`, liste push-worker/src/khutbas.js). Site : `sonR2(k)`. Pas déplacés : `assets/audio` (adhan, Apprendre à lire), `assets/kurel` (réservés aux membres), vidéos mp4 | fini |
| 22/12 13 h 45 | Claude (fil « Podcasts Telegram ») | Podcast : `RAFAHI_ON=true`, khutbas de Serigne Ahmadou Rafahi affichées (lecture Drive confirmée par Ousmane) ; dossier Drive encore en Éditeur par lien | fini (8f8b467) |
| 22/12 13 h 45 | Claude (fil « Podcasts Telegram ») | Podcast : `KH_RAF` (364 khutbas de Serigne Ahmadou Rafahi, sons sur le Drive d'Ousmane), `PAGES["podcast-rafahi"]`, listes `raf_<année>` ; `RAFAHI_ON=false` tant que le dossier Drive n'est pas partagé par lien | en attente (70eb597) |
| 22/12 9 h 30 | Claude (fil « Guide animé ») | `assets/assistant/` (assistant.js, images du personnage), bouton `#btnAide` devient le guide ; une seule ligne `<script>` en bas d'`index.html` | fini, en ligne pour tous (22/12 9 h 45) |
| 22/12 8 h 55 | Claude (fil « Podcasts Telegram ») | En direct : Accueil `#dirAcc` seulement pendant un live (toucher = lecteur en fenêtre), pages `#direct-<chaîne>` avec vidéos | fini (2408c35) |
| 22/12 8 h 35 | Claude (fil « Podcasts Telegram ») | Accueil : section `#dirAcc` (rangée En direct) posée par `rangeeDirect()` juste après `.wm-une`, sans toucher `PAGES.accueil` ; remplace le bandeau | fini (bef0d76) |
| 22/12 8 h 25 | Claude (fil « Podcasts Telegram ») | Podcast : Waxtaan Daara masqué (`WAXTAAN_ON=false`, noms gardés dans `WAXTAAN`) | fini (2d10d7b) |
| 22/12 8 h 45 | Claude (fil « Podcasts Telegram ») | En direct : `PAGES.direct` (#direct), `YTD`/`chargeDirect`/`bandeauDirect` dans `index.html` (une ligne ajoutée dans `route()` après `innerHTML=html`), porte dans `PAGES.medias` ; service : route `GET /yt` + `push-worker/src/youtube.js` (lit YouTube, cache 4 min dans KV `cfg:yt`), essai `/yt` ajouté à la fin de `push-worker.yml` | fini (56f83f9) |
| 22/12 8 h 15 | Claude (fil « Podcasts Telegram ») | Podcast : photo (`assets/img/serigne_abdourahmane_*.jpg`) et présentation de Serigne Abdourahmane Mbacké dans `POD_SAM` | fini (dfdce74, 7f716f4) |
| 22/12 8 h 15 | Claude (fil « Podcasts Telegram ») | Podcast : `LISTES.nahjou`, `assets/podcast/nahjou_partie1-8.mp3`, `assets/img/h_nahjou.jpg` (3e livre de `POD_SAM`) | fini (5e3f382) ; site ~860 Mo hors .git, proche de la limite Pages ~1 Go |
| 22/12 8 h 05 | Claude (fil « Podcasts Telegram ») | Podcast : `POD_SAM`, `PAGES["podcast-abdourahmane"]` (Sikhar + Choubane réunis) | fini (e2b0688) |
| 22/12 2 h 50 | Claude (fil « Enrichir l'Espace bureau ») | Espace bureau (`dessineBureau`, `vue*` du bureau, grille `ICO_B`), droits par rôle (`config/roles`, `DROITS`, `ROLES_ORDRE`), Finance (`FI`, `campagnes`, `caisse`), commissions (`com`, `taches`, `demandes`, `docs`, `journal`), annonces/sondages/événements, exports, pages membre (#ma-presence, #coran-semaine, #mes-cotisations, #documents, #annonces, #sondages, #evenements), `firestore.rules` (publiées par Ousmane le 22/12 à 7 h 42), page d'essai `essai-bureau.html` retirée le 22/12 | fini, en ligne |
| 22/12 2 h 40 | Claude (fil « Podcasts Telegram ») | Podcast : `LISTES.choubane`, `assets/podcast/tazawoudou_choubane_partie*.mp3` (14 parties, la 5 manque), `assets/img/h_tazawoudou_choubane.jpg` | fini (e55c389) |
| 18/12 11 h 20 | Claude (fil « Notifications des heures de prière ») | iPhone : service Cloudflare en ligne (maraxib-prieres.dahirajalibatoulmarahib.workers.dev), `PUSH_API` rempli dans `index.html` et `sw.js`, proposition une fois par jour sur iPhone écran d'accueil (`conseilIOS`) | fini |
| 18/12 9 h 20 | Claude (fil « Notifications des heures de prière ») | demande d'autorisation à chaque ouverture tant que refusée (`verifNatif`), conseils batterie + essai dans 1 min (`conseilBatterie`, `essaiNotif`, id 9999 jamais annulé), Android hors appli : proposer l'APK une fois par jour (`conseilApk`, `carteApk`) | fini |
| 18/12 9 h | Claude (fil « Notifications des heures de prière ») | suivi des prières : `carteSuivi` sur `PAGES.horaires`, `spFen` (fenêtres), `localStorage` « djm-prieres », notifications natives « As-tu prié ? » (ids 2000+ et 3000+, canal « suivi », actions PRIERE) dans `planifieNatif2` | fini |
| 16/12 21 h 55 | Claude (fil « Diagnostic design ») | nouveau design sur `index.html`, `essai-design.html` retiré | fini |
| 17/12 9 h 35 | Claude (fil « Diagnostic design ») | bouton Aide + page Répétition sur `index.html`, `essai-aide.html` retiré | fini |
| 17/12 9 h 50 | Claude (fil « Diagnostic design ») | barre en 5 : `#navBas`, `PAGES.accueil`, `PAGES.kaggu` → Xassidas, page Al-Qur'an, `PAGES.repetition`, statistiques de l'accueil (Médias : seulement l'onglet, pas le contenu) | fini (606a7ed, 3e2dcfe) |
| 17/12 9 h 40 | Claude (fil « Wird Mahfouz ») | `PAGES["wird-mahfouz"]` : page d'entrée animée en ligne, `#essai-wird-mahfouz` retiré | fini |
| 17/12 12 h 20 | Claude (fil « Wird Mahfouz ») | police « AAL Maghribi » (Warsh maghrébin) : lecture du Wird (ce137cb) puis textes des xassidas (97d2eec). Coran tapé laissé en Warsh Madina (encodage incompatible) | fini |
| 17/12 10 h 45 | Claude (fil « Podcasts Telegram ») | Médias : `PAGES["ramadan-sons"]`, `#ramadan-sons-AAAA`, `SONS_RAMADAN` (vide, sons à venir, hébergés dans une Release du dépôt en prerelease) ; les 174 anciens sons abandonnés | fini (a0bb6d0), en attente des sons |
| 17/12 | Claude (session sur le PC, fil « Mise à jour MaraXib ») | lecteur du Coran (`pageSourate`, `blocsW`, `afficheSourate`, `afficheJuz`, CSS `.jb`) : versets numérotés comme Jawâbu, Al-Fâtiha en KFGQPC ; `#wird-texte-<k>` (tout lire à la suite) ; `chargeHadith` réparé. Manquent : transcription du Coran (sauf Al-Fâtiha), français du Wird. Zikrs (`PAGES.zikrs`, `pageZC`, CSS `.zk`) : photos retirées, fond vert uni, décision d'Ousmane du 17/12 | fini, oui reçu |
| | Claude (fil « Leçons sur la prière ») | `#essai-guide` | pas poussé, en attente |
| 16/12 21 h 50 | Claude (fil « Mise en ligne et manuel ») | `cadreVis` (verset/beuyit/parole du jour) : fini · diagnostic design : constats seulement, rien poussé, en pause tant que `essai-design.html` n'est pas validé | en attente |
| 17/12 11 h 10 | Claude (fil « Diouki Al Quran Warch ») | Al-Qur'an > Lire : kamil « Al Quran Warch », 30 Diouki (`#diouki`, `#diouki-N`, `KAMIL_WARCH`, `MU_EDS.diouki`, fichiers `assets/coran_kamil/warch-hd/jNN.bin`, ~105 Mo (17/12 11 h 45 : pages nettoyées et agrandies ×1,5, ancien dossier `warch/` retiré), même lecteur que `#mushaf`). Kamils Darou Minane et Serigne Samba Diagne : à réexporter, prévus en Release (trop gros pour le site) | fini |
| 17/12 13 h 35 | Claude (fil « Page d'explications des signes du Warsh ») | nouvelle page `#signes-warsh` (`PAGES["signes-warsh"]`, `SW_A`…`SW_D`, CSS `.sw-*`, relance de `route()` juste après car déclarée après le premier `route()`) ; liens dans `pageXassida`, `PAGES["wird-choix"]`, `PAGES.lire`, `AIDES`, `NOUV`, `NOUV_ACC` | fini (77185d9, 966e07d, 2fcd976) |
| 18/12 8 h 35 | Claude (fil « Diagnostic design ») | xassida ouverte = son PDF (`#xpdf-N`, `pageXasPdf`) ; Répétition libre hors de Xassidas, Apprendre à lire hors d'Al-Qur'an ; illustrations `assets/accueil/rep_libre.svg` (accueil, #rep-choix) et `lire.svg` (#lire), générateur dans /mnt/project-files/maraxib-illustrations | fini (12cf094, 7f75bd9) |
| 18/12 9 h | Claude (fil « Diagnostic design ») | téléphone couché (paysage) : un bloc CSS `@media (orientation:landscape) and (max-height:620px)` injecté en fin de script (en-tête fin, barre en haut, lecteur `.rp2` à droite du PDF). Les commandes du lecteur restent au fil du lecteur | fini (a6d6f94, bd5808d, 7af11dc, 9d2f4b6) |
| 18/12 9 h 05 | Claude (fil « Diagnostic design ») | moins de texte français : phrases d'explication retirées, sous-titres courts (Plus, zikrs, paramètres) ; contenu (arabe, transcription, traductions, sources) gardé | fini (217f827 et suivant) |
| 18/12 9 h 15 | Claude (fil « Diagnostic design ») | illustrations dessinées (assets/modules : xassidas, coran, wird, medias, en tête de page, classe .ban-ill) et 40 icônes dessinées (assets/pictos, générées par script) : ico() porte data-i, un observateur remplace l'icône au trait par l'image dans .pic, .tuile .ic et .tj-badge .ic quand assets/pictos/<nom>.svg existe. Pour ajouter une icône : déposer le SVG et ajouter le nom dans PICTOS | fini (76a0edd, 171b693) |
| 18/12 11 h 40 | Claude (fil « Notifications prière ») | iPhone hors Safari (Chrome, Instagram, Facebook…) : envoi automatique vers Safari (lien x-safari-https, une fois par visite) + gros bouton « Ouvrir dans Safari » dans la fenêtre d'installation ; dans Safari, guide en pastilles Partager › Sur l'écran d'accueil › Ajouter › Autoriser (proposeInstall, horsSafari, versSafari ; icône partios). fini |
| 18/12 11 h 50 | Claude (fil « Notifications prière ») | page `#guide-iphone` (PAGES["guide-iphone"], GI_ETAPES, giTel…) : guide iPhone en 6 écrans dessinés (Safari › ⇪ › Sur l'écran d'accueil › Ajouter › icône › Autoriser), liens depuis la fenêtre d'installation iPhone, Notifications et l'Aide des notifications. fini |
| 30eb82e | Dahira : Album photos (#album), 620 photos du canal Telegram par année et événement ; 746 photos encore à télécharger (voir .task-notes du fil album) |
| (ce commit) | Album photos retiré du site pour l'instant (demande d'Ousmane, 19/12) : fichiers enlevés, code gardé (ALBUM_ON=false). Pour le remettre : branche album-photos-v1 (945 photos), puis R2 ou dépôt à part |
| 20/12 11 h | Claude (fil « Notifications prière ») | Mes prières à l'heure : résumé du jour + hier avec encouragement, série 🔥, % 7 j / 30 j, barres par prière (la plus faible en orange), jours de la grille touchables ; fenêtre « as-tu prié ? » (demandeSuivi/versSuivi) depuis la notification ; push-worker : « as-tu prié ? » ~10 min après chaque prière pour tous les abonnés ; sw.js : boutons Oui / Pas encore. fini |
| 21/12 05 h 10 | Claude (fil « Améliorer toute l'application ») | Lecture : bouton Aa (zoom texte 80-300 %, fond clair `PREFS.lc` / `lec-clair`), zoom PDF 500 %, Mushaf zoomable, Paramètres > Fond de lecture | fini, en ligne |
| 21/12 5 h 30 | Claude (fil « Notifications prière ») | Adhan : appli Android, plugin natif android-app/natif (AdhanPlugin, AdhanService, AdhanReceiver, AdhanAlarmes, MainActivity) copié par android.yml ; site : PAGES.adhan « Notifications et Adhan » (Paramètres), NT.adhan {mode, son, avant, silencieux}, planifieNatif2 envoie 30 jours d'alarmes au plugin, Adhan à l'heure (plus 10 min avant) ; push-worker : alerte à l'heure. fini côté code ; APK en attente du secret ANDROID_KEY_PASSWORD |
| 21/12 05 h 25 | Claude (fil « Améliorer toute l'application ») | Recherche `#cherche` (loupe en-tête), Xassida et Wird du jour (Aujourd'hui), bouton partager en image sur chaque verset/beuyit (`.vx-p`), Hors ligne (`#hors-ligne`, cache `maraxib-hl`, `djm-hl`, sw.js Range), écouter le texte (speechSynthesis), « Je l'ai apprise » (`djm-appris`), `#parcours` | fini, en ligne (0c86408) |
| 21/12 22 h 20 | Claude (fil « Retirer les sons des xassidas ») | Sons des xassidas retirés pour l'instant (demande d'Ousmane, 21/12) : interrupteur `SONS_XAS_ON=false` dans `index.html`. Retirés : sons des répétitions des kurels (Matlabou Chifai, Jalibatoul Marahib), son du PDF Jalibatoul Marahib, sons envoyés depuis l'Espace bureau (plus téléchargés ni lus), écoute « Kurel » de Médias et liens « Écouter les kurels ». Les PDF de répétition restent. Fichiers gardés (dépôt + Firebase). Pas touchés : leçons, Apprendre à lire, Coran, podcast Tazawoudou, « Ma répétition » avec ses propres fichiers. Pour les remettre : `SONS_XAS_ON=true`. | fini, en ligne |
| 22/12 08 h 25 | Claude (fil « 4 nouveautés ») | Accueil `blocZiarMode` (mode Ziar jusqu'au 26/12, `ZIAR.programme` vide : horaires à donner) ; `#ziar-itineraire` (`ITIN`, carte SVG, lien Maps d'Ousmane : Pikine Icotaf → Touba Darou Minane, Gueule Tapée, Dakar ; `ITIN.depart` vide) + assets/ziar/itineraire.mp4/.png (scripts hors dépôt) ; partage en image format Statut 9:16 (`statutCv`, `fmtCv`) ; rappels Wird/Kourel (`NT.wird`, `NT.kurel`, `carteRappels`, push-worker `cfg:rappels`, sw.js `/maintenant?e=`) ; `#grands-jours` (`grandsJours`, `majReb`) | fini, en ligne (3abd05d) |
| 23/12 00 h 50 | Claude (fil « Doll Xassida ») | `assets/js/doll.js` (tout le code, une ligne `<script>` en bas d'`index.html`) ; une seule insertion dans `corpsEssai` (Drous, vue PDF : `blocDoll()`) ; pages `#doll-xassida` et `#doll-<id>` ; clé locale nouvelle `djm-doll` (sur le téléphone, chacun ses Doll) ; pages gardées dans le cache `maraxib-hl` ; PDF unique fait sur le téléphone avec pdf-lib (cdnjs) | fini, en ligne |

## 6. Voix ElevenLabs (cours « Apprendre à lire ») — fil « Voix du cours »
Mis à jour le 21/12/2026 22 h 05 (Dakar). **En pause sur demande d'Ousmane (21/12 21 h 57) : il reprend demain avec l'autre Claude.** Dernier lot : `essai-cle-5`.
- Outil : `.github/workflows/voix.yml` lit `voix/demande.json`, mp3 + `rapport.txt` dans `assets/voix/<lot>/`. Secret attendu : `ELEVENLABS_API_KEY` (dépôt, Actions). Aucune clé dans le dépôt.
- Essais `essai-wolof-1` (20/12), `essai-voix-2` (21/12 8 h 47), `essai-cle-4` (21/12 22 h), puis `essai-cle-5` (21/12 22 h, après qu'Ousmane a dit avoir mis le secret) : **tous « cle: absente », erreur 401**. Le workflow tourne bien (push du compte du Dahira), il est correct ; le secret n'arrive pas jusqu'à lui. À vérifier : présent sous Settings > Secrets and variables > Actions > onglet Secrets > **Repository secrets**, nom exact `ELEVENLABS_API_KEY` (pas dans Variables, Environments, Codespaces ou Dependabot ; pas d'espace dans le nom). Pour relancer l'essai : changer le nom du lot dans `voix/demande.json` et pousser.
- Le diagnostic qui liste les noms des secrets (commit 47e3ee4) attend « Approve and run » sur GitHub (run 50907777876) ; `voix.yml` a été remis comme avant (b1412a1). Toute modification de `voix.yml` demande la même approbation sur GitHub.
- Ordre voulu par Ousmane : 1) français, explications de chaque leçon, voix posée ; 2) wolof, 5 audios seulement, suite s'il valide ; 3) lettres arabes en dernier, rien en ligne avant l'écoute d'un oustaz. Texte arabe pris seulement dans `index.html` (LIRE_LECONS, LRS_W), warsh (fa point dessous, qaf point dessus). Échantillon de 5 audios avant chaque lot, vidéo de validation par lot avant mise en ligne. R2 (bucket `maraxib-medias`) : jeton « R2 : modifier » à créer par Ousmane, pas bloquant pour l'échantillon.
- Clonage de sa voix (son accord, usage pour son projet seulement, publiée nulle part ailleurs) : enregistrements à déposer tels quels dans `voix/echantillon/`, puis étape `/v1/voices/add` dans `voix.yml` (approbation GitHub nécessaire), voice_id noté dans le rapport ; commencer par 3 phrases wolof courtes, qu'il valide. Piste 2 (outil libre local VoiceStudio / OmniVoice) seulement si le wolof est mal prononcé. **Rien fait, aucun enregistrement reçu.**
- Reste : tout (aucun audio généré, rien en ligne).

### Revue générale, nom, ouverture, Qibla (21/12, fil « Revue générale du design »)
- En ligne : nouveau rangement (Accueil 6 blocs, Plus en 3 groupes, barre du bas en verre, onglets en puces, Médias), nom unique « MaraXib Digital » seul (sans Touba Pikine sous le nom de l'appli).
- En aperçu seulement, attend le oui d'Ousmane : nouvelle ouverture (`?intro=nouveau`, fonction `intro2`) et carte Qibla premium (`?qibla=nouveau#horaires`, fonction `carteQibla`).
- Son d'ouverture : EN PAUSE (Ousmane, 21/12 22:47). Ne rien faire sur ce son (Android ou iPhone) avant sa demande. Info : l'APK actuelle (Capacitor 6) peut jouer un son sans toucher l'écran, pas besoin de nouvelle APK.

### Idées premium (22/12, fil revue générale)
- En ligne : « Mon espace » (page compte connectée en tuiles : parcours, présence, adiya du mois avec son état, cotisations, Coran, documents, Espace bureau ; « Réglages » à part : paramètres, code, empreinte, déconnexion).
- En ligne : « Objectif du jour » sur l'Accueil sous le Wird (Wird Ma'houz + Xassida du jour à cocher, série de jours complets). Clé locale nouvelle : `djm-obj` (60 derniers jours gardés).
- Hors ligne et recherche unique : déjà faits par le fil KM9a (#cherche, téléchargements).
- Tableau du bureau : couvert par l'onglet « Résumé » de l'Espace bureau (fil Wmok). Ne pas doubler.
- 22/12 : « Feuilles du bas » en ligne : sur téléphone, `modale()` s'ouvre en feuille qui monte du bas (classe `mod-f`), on la ferme en glissant ; `feuille(html)` et `choixVitesse(v,cb)` disponibles pour les petits choix.
- 22/12 09:10 : en ligne : Accueil en 5 blocs (`accueil5`, RANG_NV) : prière ; Wird + objectif ; Apprendre + Reprendre ; Aujourd'hui ; À ne pas manquer (Ziar, annonces, directs #dirAcc). Ouverture de l'appli = `intro3` (sobre, logo + trait d'or, « Dahira Jalibatoul Marahib · Touba Pikine »). Nom revenu à Dahira Jalibatoul Marahib. Bouton + (`RQ`, `djm-visites`).

- 22/12 : **Guide animé** (fil « Guide animé ») : tout le code est dans `assets/assistant/assistant.js`, chargé par une ligne en bas d'`index.html`. Gratuit, sans service d'IA : ouvrir une page (texte ou voix), chercher dans les leçons, livres et beuyits avec la source, jouer un son, ouvrir une sourate, programmer le Wird (`NT.wird`) ou une sourate / xassida (`PR.items`), visite guidée, aide de la page (`aideDe`), suggestions du moment, « Reprendre », quiz (`ftQuestions`), lecture à voix haute. Le nom : `GX_NOM` (provisoire « Guide »). Interrupteur : `GX_ACTIF`. Clés locales nouvelles `gx-*` seulement. Il remplace `majAide` et garde l'aide de chaque page à l'intérieur.
| 22/12 10 h | Claude (fil « Génie en herbe ») | page cachée `#genie` (fin de index.html, préfixe `gn`), `assets/jeu/banque.json`, règles `duels` et `jeuScores` à la fin de firestore.rules | essai caché ; banque à valider avant tout lien |
- 22/12 09:30 : horaires de prière calculés chaque jour pour Pikine (`horairesJour`, `horairesCalc`, même calcul dans push-worker `semainePour`), calés sur les affiches du 4-17/12 (écart ≤ 2 min). Pour corriger une heure ou mettre une affiche : ajouter une entrée dans `HORAIRES_S` (deb..fin), elle passe avant le calcul. Tisbar et Takous restent ceux de la dernière entrée.

- 22/12 9 h 45 : le code du Génie en herbe (`PAGES.genie`) avait été collé à l'intérieur de la balise `<script src="assets/assistant/assistant.js">` en bas d'`index.html` ; un `<script src>` ignore ce qui est écrit dedans, donc #genie ne marchait pas. Séparé en deux balises (fil « Guide animé »). Garder `<script src=…assistant.js…></script>` seule sur sa ligne.

- 22/12 10 h : le guide s'appelle **Mara** (`GX_NOM`) et parle à « tu ». Ajouts : mots wolof (`WOLOF`), voix d'Ousmane (`VOIX_OK` vide tant que les fichiers `assets/assistant/voix/<clé>.mp3` ne sont pas déposés ; clés salut, bravo, courage, semaine, cherche, priere), explication et mémorisation d'un beuyit (petit portrait sur chaque beuyit), « Ma semaine » (bulle le vendredi), questions du Dahira (prochain kourel via `evenements`, prochain Dahira via `rdv()`, cotisation via `adiya`). Mara parle partout : toasts, « As-tu prié ? », cartes Objectif et prières à l'heure, pages statistiques / parcours / boîte, titres des notifications (« Mara · … », aussi dans push-worker).
| 22/12 13 h 45 | Claude (fil « Mise en ligne et manuel ») | `#essai-niveau` : questionnaire de niveau (6 questions) puis programme en 6 étapes (Lire, Sighâr, Farata, Shubbân, Serigne Touba, Jawhar), clé `djm-niveau`, fonctions `nv*`, CSS `.nv-*` | fini : validé par Ousmane le 22/12, en ligne pour tous sous `#niveau` (`#essai-niveau` y renvoie), ouvert une fois à la 1re connexion (`NV.vu`), lien « Mon niveau » dans Mon compte |
| 23/12 01 h 10 | Claude (fil « Séance de kourel en direct ») | `#kourel` (rejoindre par code / QR, démarrer : kurel + xassida PDF, séances en cours), `#kourel-CODE` (écran de séance : double page en paysage, page simple en portrait ; le responsable tourne, chaque tablette suit ; QR, changer de xassida, terminer), `#kourel-bilan` (séances, tablettes / séance, pages tournées, xassidas les plus répétées, présents du dahira si droit presences). Code : préfixe `kd` (KD, PAGES.kourel, pageKD, kdEcoute…), juste avant `function route()`. Firestore `kdirect/{code}` (+ `ici/{appareil}`), lecture sans compte par code ; temps réel par le SDK Firestore gstatic 10.14.1 (`FBV`), sinon relecture toutes les 2,5 s. Chef = admin ou droit envoi / sup1 / sup2 / kurels. Règles ajoutées en fin de firestore.rules (tests émulateur 32/32) : **à publier par Ousmane** (copie /mnt/project-files/maraxib/regles-firestore-2026-12-23-kourel.txt côté sessions Claude). Rien ne marche avant la publication. | fini, en ligne |
| 23/12 04 h 40 | Claude (fil « Séance de kourel en direct ») | Kourel en direct : droit à part `kdirect` (« Kourel en direct : lancer une séance (QR) », à cocher par l'admin dans Rôles ; par défaut pour Gestionnaire des kourels si config/roles n'a pas de liste pour ce rôle) ; type de séance `ty` = rep (Répétition) / pres (Prestation) ; prestations ouvertes listées sans compte (règle list) et affichées sur l'Accueil (`#kdAcc`, `kdAccueil`) ; entrées : Répétition (2 cartes), Dahira (section Répétition des kurels), `#kourel-prestation`. Règles mises à jour (tests 37/37) : **à republier**. | fini, en ligne |
| 23/12 08 h 30 | Claude (fil « Séance de kourel en direct ») | Kourel en direct ouvert à tous, sans compte : n'importe qui lance une séance ; seul l'appareil qui l'a lancée tourne les pages, grâce à une clé secrète gardée sur l'appareil (`djm-kd-c-CODE`), la base ne garde que son empreinte `h` (chaîne : chaque écriture montre `k` et donne la nouvelle empreinte, `kdMaj`). Le droit `kdirect` ne sert plus qu'au Bilan. Entrée ajoutée dans « Toutes les rubriques ». Règles (tests 26/26) **à republier**. | fini, en ligne |
| 23/12 11 h 40 | Claude (fil « Séance de kourel en direct ») | Accueil : bloc « Nos innovations » (`blocHx`, `HX`, `hxInit`, CSS `.hx-*`) : deux petites histoires animées (Kourel en direct, Répétition) qui défilent seules, liens #kourel et #repetition. Scanner de QR dans l'appli (`scannerQR` réécrit) : BarcodeDetector ou `assets/js/jsqr.js` (jsQR 1.4.0, Apache-2.0) pour l'iPhone ; lit les QR de présence et de kourel, ou un code à 6 caractères. Appli Android : l'appareil photo demande l'autorisation CAMERA dans le manifeste (pas encore dans android.yml) → nouvelle APK nécessaire. | fini, en ligne |
| 23/12 11 h 55 | Claude (fil « Séance de kourel en direct ») | Accueil : « Objectif du jour » remplacé par « Mon programme » (`blocMonProg` : sans programme, une carte « Faire » vers #programme ; sinon les rendez-vous du jour à cocher, `faitP`). `blocObjectif` gardé dans le code, plus affiché. « Nos innovations » : 3 histoires (Kourel en direct, Doll Xassida → #doll-xassida, Répétition). | fini, en ligne |
| 23/12 12 h 05 | Claude (fil « Séance de kourel en direct ») | Appareil photo pour l'appli Android (scanner de QR) : changement prêt mais **pas poussé** (il lancerait le workflow Android, bloqué par le secret de signature). Une ligne dans .github/workflows/android.yml : permission CAMERA après MODIFY_AUDIO_SETTINGS. Patch : .task-notes du fil (0001-Appli-Android-autorisation-de-l-appareil-photo…patch). À pousser avec l'ajout du secret ANDROID_KEY_PASSWORD. | prêt, en attente |
