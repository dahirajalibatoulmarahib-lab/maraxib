package sn.jalibatoulmarahib.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

/** Alarme de prière : lance la lecture de l'Adhan. Au démarrage du téléphone ou après une mise à jour : reprogramme. */
public class AdhanReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent == null ? null : intent.getAction();
        if (a == null) return;
        if (!AdhanAlarmes.ACTION_ADHAN.equals(a)) {
            // BOOT_COMPLETED, MY_PACKAGE_REPLACED, heure ou fuseau changé, autorisation d'alarme exacte accordée
            AdhanAlarmes.programmer(c);
            return;
        }
        long at = intent.getLongExtra("at", 0);
        boolean essai = intent.getBooleanExtra("essai", false);
        long now = System.currentTimeMillis();
        SharedPreferences sp = AdhanAlarmes.prefs(c);
        if (!essai) {
            String cle = String.valueOf(at);
            if (cle.equals(sp.getString("dernier", ""))) return; // déjà joué : pas de double
            sp.edit().putString("dernier", cle).apply();
        }
        Intent s = new Intent(c, AdhanService.class);
        s.putExtras(intent);
        // alarme arrivée très en retard (téléphone éteint) : seulement la notification, sans son
        if (!essai && at > 0 && now - at > 20 * 60000L) s.putExtra("mode", "silence");
        try {
            if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(s);
            else c.startService(s);
        } catch (Exception e) {
            AdhanService.notificationSecours(c, intent.getStringExtra("titre"), intent.getStringExtra("corps"));
        }
    }
}
