# Sons Telegram (branche technique)
Drouss, raajas et wolofal des chaînes Telegram, réencodés en MP3 mono (32 kb/s pour les causeries, 48 kb/s pour les xassidas chantés).
Cette branche sert seulement de source : le service push-worker copie chaque son vers Cloudflare R2 (clé `telegram/<auteur>/<son>.mp3`).
Une fois la copie R2 terminée, cette branche peut être supprimée.
