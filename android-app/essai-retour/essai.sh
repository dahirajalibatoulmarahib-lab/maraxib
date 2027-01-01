#!/bin/bash
set -u
PKG=sn.jalibatoulmarahib.app;R=resultats;mkdir -p $R
adb root >/dev/null 2>&1; sleep 4; adb wait-for-device
adb install -r -g "$1" > $R/install.txt 2>&1 || { cat $R/install.txt; exit 1; }
adb shell settings put global policy_control immersive.none 2>/dev/null
adb shell cmd overlay enable com.android.internal.systemui.navbar.gestural; sleep 8; echo "nav: $(adb shell settings get secure navigation_mode)"
adb logcat -c
adb shell am start -n $PKG/.MainActivity >/dev/null
echo "attente du site…"; sleep 50
node essai-retour/cdp.mjs || true
adb logcat -d | grep -iE "Capacitor|chromium|Console" | tail -80 > $R/logcat.txt
echo "---- bilan"; cat $R/retour.txt
