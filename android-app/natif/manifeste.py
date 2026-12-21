# Ajoute au projet Android généré : autorisations, récepteur d'alarmes et service de l'Adhan.
import sys
m = sys.argv[1]
s = open(m, encoding="utf-8").read()
perms = ["FOREGROUND_SERVICE", "FOREGROUND_SERVICE_MEDIA_PLAYBACK", "VIBRATE", "REQUEST_IGNORE_BATTERY_OPTIMIZATIONS",
         "POST_NOTIFICATIONS", "SCHEDULE_EXACT_ALARM", "USE_EXACT_ALARM", "RECEIVE_BOOT_COMPLETED", "WAKE_LOCK"]
ajout = "".join('    <uses-permission android:name="android.permission.%s" />\n' % p for p in perms if ('android.permission.%s"' % p) not in s)
s = s.replace("</manifest>", ajout + "</manifest>", 1)
comp = """
        <receiver android:name=".AdhanReceiver" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED" />
            </intent-filter>
        </receiver>
        <service android:name=".AdhanService" android:exported="false" android:foregroundServiceType="mediaPlayback" />
    </application>"""
assert "</application>" in s
s = s.replace("    </application>", comp, 1) if "    </application>" in s else s.replace("</application>", comp, 1)
open(m, "w", encoding="utf-8").write(s)
print(s)
