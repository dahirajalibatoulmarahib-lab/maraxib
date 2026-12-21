package sn.jalibatoulmarahib.app;

import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Pont entre le site et l'Adhan natif : programmer, tester, arrêter, état du téléphone, réglages système. */
@CapacitorPlugin(name = "Adhan")
public class AdhanPlugin extends Plugin {

    @PluginMethod
    public void planifier(PluginCall call) {
        Context c = getContext();
        JSArray alarmes = call.getArray("alarmes");
        JSObject reglages = call.getObject("reglages");
        boolean actif = Boolean.TRUE.equals(call.getBoolean("actif", true));
        SharedPreferences.Editor e = AdhanAlarmes.prefs(c).edit();
        e.putBoolean("actif", actif);
        e.putString("alarmes", alarmes == null ? "[]" : alarmes.toString());
        if (reglages != null) e.putString("reglages", reglages.toString());
        e.commit();
        int n = AdhanAlarmes.programmer(c);
        JSObject r = new JSObject();
        r.put("programmees", n);
        r.put("exact", AdhanAlarmes.exactPossible(c));
        r.put("prochaine", AdhanAlarmes.prochaine(c));
        call.resolve(r);
    }

    @PluginMethod
    public void annuler(PluginCall call) {
        Context c = getContext();
        AdhanAlarmes.prefs(c).edit().putBoolean("actif", false).commit();
        AdhanAlarmes.annulerTout(c);
        call.resolve();
    }

    /** Essai : tout de suite (dans = 0) ou dans quelques secondes, avec le mode choisi. */
    @PluginMethod
    public void tester(PluginCall call) {
        Context c = getContext();
        int dans = call.getInt("dans", 0);
        String mode = call.getString("mode", "complet");
        Intent ex = new Intent();
        ex.putExtra("essai", true);
        ex.putExtra("mode", mode);
        ex.putExtra("titre", call.getString("titre", "Essai · Adhan"));
        ex.putExtra("corps", call.getString("corps", "Touchez « Arrêter » pour couper"));
        if (dans <= 0) {
            Intent s = new Intent(c, AdhanService.class);
            s.putExtras(ex);
            try {
                if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(s);
                else c.startService(s);
            } catch (Exception e) {
                call.reject("lecture impossible");
                return;
            }
        } else {
            long at = System.currentTimeMillis() + dans * 1000L;
            ex.putExtra("at", at);
            AdhanAlarmes.poser(c, at, AdhanAlarmes.intention(c, AdhanAlarmes.CODE_ESSAI, ex, true));
        }
        call.resolve();
    }

    @PluginMethod
    public void arreter(PluginCall call) {
        Context c = getContext();
        try { c.startService(new Intent(c, AdhanService.class).setAction(AdhanService.ACTION_STOP)); } catch (Exception ignore) {}
        call.resolve();
    }

    @PluginMethod
    public void etat(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        AudioManager am = (AudioManager) c.getSystemService(Context.AUDIO_SERVICE);
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        r.put("notifications", nm == null || Build.VERSION.SDK_INT < 24 || nm.areNotificationsEnabled());
        r.put("exact", AdhanAlarmes.exactPossible(c));
        r.put("batterie", Build.VERSION.SDK_INT < 23 || (pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName())));
        r.put("nePasDeranger", Build.VERSION.SDK_INT >= 23 && nm != null && nm.getCurrentInterruptionFilter() > NotificationManager.INTERRUPTION_FILTER_ALL);
        String sonnerie = "normal";
        if (am != null) {
            int rm = am.getRingerMode();
            if (rm == AudioManager.RINGER_MODE_SILENT) sonnerie = "silence";
            else if (rm == AudioManager.RINGER_MODE_VIBRATE) sonnerie = "vibreur";
            r.put("volumeAlarme", am.getStreamVolume(AudioManager.STREAM_ALARM));
            r.put("volumeMax", am.getStreamMaxVolume(AudioManager.STREAM_ALARM));
        }
        r.put("sonnerie", sonnerie);
        r.put("actif", AdhanAlarmes.prefs(c).getBoolean("actif", false));
        r.put("programmees", AdhanAlarmes.prefs(c).getStringSet("codes", new java.util.HashSet<String>()).size());
        r.put("prochaine", AdhanAlarmes.prochaine(c));
        r.put("android", Build.VERSION.SDK_INT);
        r.put("marque", Build.MANUFACTURER);
        call.resolve(r);
    }

    /** Ouvre le bon écran des réglages du téléphone (l'utilisateur décide). */
    @PluginMethod
    public void ouvrirReglage(PluginCall call) {
        Context c = getContext();
        String quoi = call.getString("quoi", "appli");
        String pkg = c.getPackageName();
        Intent i;
        if ("exact".equals(quoi) && Build.VERSION.SDK_INT >= 31) {
            i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + pkg));
        } else if ("batterie".equals(quoi) && Build.VERSION.SDK_INT >= 23) {
            i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + pkg));
        } else if ("notifications".equals(quoi) && Build.VERSION.SDK_INT >= 26) {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, pkg);
        } else if ("son".equals(quoi)) {
            i = new Intent(Settings.ACTION_SOUND_SETTINGS);
        } else {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg));
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            c.startActivity(i);
        } catch (Exception e) {
            try {
                c.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (Exception ignore) {}
        }
        call.resolve();
    }
}
