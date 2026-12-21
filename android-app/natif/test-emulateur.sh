#!/bin/bash
# Essai de l'Adhan natif sur un téléphone Android simulé (Android 14) :
# 1) l'appli ouvre le site, qui programme les alarmes ; 2) écran éteint + mode Doze, on avance l'horloge
# juste avant la prochaine prière et on vérifie que l'Adhan joue ; 3) redémarrage : les alarmes reviennent.
set -u
PKG=sn.jalibatoulmarahib.app
R=resultats; mkdir -p $R
ok(){ echo "✅ $*" | tee -a $R/bilan.txt; }
ko(){ echo "❌ $*" | tee -a $R/bilan.txt; }
adb root >/dev/null 2>&1; sleep 4; adb wait-for-device
adb install -r -g "$1" > $R/install.txt 2>&1 && ok "installation" || { ko "installation"; cat $R/install.txt; exit 1; }
adb shell pm grant $PKG android.permission.POST_NOTIFICATIONS 2>/dev/null
adb shell settings put global auto_time 0
adb shell am start -n $PKG/.MainActivity >/dev/null
echo "attente du site…"; sleep 45
adb exec-out screencap -p > $R/1-appli.png
adb shell dumpsys alarm > $R/alarmes-avant.txt
N=$(grep -c "sn.jalibatoulmarahib.app.ADHAN" $R/alarmes-avant.txt)
[ "$N" -gt 0 ] && ok "le site a programmé $N alarmes Adhan" || ko "aucune alarme Adhan programmée"
adb shell run-as $PKG cat shared_prefs/maraxib_adhan.xml > $R/prefs.xml 2>&1
NOW=$(( $(adb shell date +%s | tr -d '\r') * 1000 ))
AT=$(python3 - "$R/prefs.xml" "$NOW" <<'PY'
import sys,re,json,html
s=open(sys.argv[1]).read();now=int(sys.argv[2])
m=re.search(r'name="alarmes">(.*?)</string>',s,re.S)
a=json.loads(html.unescape(m.group(1))) if m else []
f=[x["at"] for x in a if x["at"]>now+120000]
print(min(f) if f else 0)
PY
)
echo "prochaine alarme : $AT"
[ "$AT" -gt 0 ] || { ko "pas d'heure de prière trouvée"; exit 1; }
# écran éteint, téléphone sur batterie et en Doze
adb shell input keyevent 3; sleep 1; adb shell input keyevent 26; sleep 2
adb shell dumpsys battery unplug
adb shell dumpsys deviceidle force-idle | tee -a $R/bilan.txt
CIBLE=$(( AT/1000 - 25 ))
adb shell "date @$CIBLE" 2>/dev/null || adb shell "toybox date -s @$CIBLE" 2>/dev/null || adb shell "cmd alarm set-time $(( CIBLE*1000 ))"
echo "horloge réglée : $(adb shell date)"
sleep 50
adb shell dumpsys notification --noredact > $R/notifs.txt
adb shell dumpsys activity services $PKG > $R/services.txt
adb shell dumpsys audio > $R/audio.txt
adb exec-out screencap -p > $R/2-ecran-verrouille.png
grep -q "AdhanService" $R/services.txt && ok "le service de l'Adhan tourne (premier plan)" || ko "service de l'Adhan absent"
grep -q "id=4242" $R/notifs.txt && ok "notification de l'Adhan affichée (bouton Arrêter)" || ko "notification absente"
grep -iE "usage=USAGE_ALARM.*(started|state:started)|state:started.*USAGE_ALARM" $R/audio.txt >/dev/null && ok "son en cours de lecture (flux alarme)" || { grep -n -i "AudioPlaybackConfiguration\|USAGE_ALARM" $R/audio.txt | head -20; ko "lecture du son non confirmée"; }
adb logcat -d | grep -iE "Adhan|MediaPlayer|ForegroundService" | tail -40 > $R/logcat.txt
# Arrêter depuis le service
adb shell am startservice -n $PKG/.AdhanService -a sn.jalibatoulmarahib.app.ADHAN_STOP >/dev/null 2>&1
sleep 3; adb shell dumpsys activity services $PKG | grep -q AdhanService && ko "Arrêter : service encore actif" || ok "Arrêter : le son s'arrête"
# redémarrage
adb shell dumpsys deviceidle unforce >/dev/null; adb shell dumpsys battery reset
adb reboot; sleep 20; adb wait-for-device
until [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ]; do sleep 3; done
sleep 40; adb root >/dev/null 2>&1; sleep 4
adb shell dumpsys alarm > $R/alarmes-apres-redemarrage.txt
N2=$(grep -c "sn.jalibatoulmarahib.app.ADHAN" $R/alarmes-apres-redemarrage.txt)
[ "$N2" -gt 0 ] && ok "après redémarrage : $N2 alarmes reprogrammées" || ko "après redémarrage : aucune alarme"
echo "----"; cat $R/bilan.txt
grep -q "❌" $R/bilan.txt && exit 1 || exit 0
