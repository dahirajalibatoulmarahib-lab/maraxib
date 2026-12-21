package sn.jalibatoulmarahib.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** Programme les alarmes de l'Adhan (AlarmManager) à partir de la liste envoyée par le site. */
public final class AdhanAlarmes {
    static final String ACTION_ADHAN = "sn.jalibatoulmarahib.app.ADHAN";
    static final String PREFS = "maraxib_adhan";
    static final long JOUR = 86400000L;
    static final int CODE_ESSAI = 7;

    private AdhanAlarmes() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static boolean exactPossible(Context c) {
        if (Build.VERSION.SDK_INT >= 31) {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            return am != null && am.canScheduleExactAlarms();
        }
        return true;
    }

    static int code(long at) {
        return (int) ((at / 60000L) % 1000000000L) + 1000;
    }

    static PendingIntent intention(Context c, int code, Intent extras, boolean creer) {
        Intent i = new Intent(c, AdhanReceiver.class);
        i.setAction(ACTION_ADHAN);
        if (extras != null) i.putExtras(extras);
        int f = PendingIntent.FLAG_IMMUTABLE | (creer ? PendingIntent.FLAG_UPDATE_CURRENT : PendingIntent.FLAG_NO_CREATE);
        return PendingIntent.getBroadcast(c, code, i, f);
    }

    static void poser(Context c, long at, PendingIntent pi) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        try {
            if (exactPossible(c)) {
                if (Build.VERSION.SDK_INT >= 23) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                else am.setExact(AlarmManager.RTC_WAKEUP, at, pi);
            } else if (Build.VERSION.SDK_INT >= 23) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (SecurityException e) {
            if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            else am.set(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }

    static void annulerTout(Context c) {
        SharedPreferences sp = prefs(c);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        Set<String> codes = sp.getStringSet("codes", new HashSet<String>());
        for (String s : codes) {
            try {
                PendingIntent pi = intention(c, Integer.parseInt(s), null, false);
                if (pi != null) {
                    if (am != null) am.cancel(pi);
                    pi.cancel();
                }
            } catch (Exception ignore) {}
        }
        sp.edit().putStringSet("codes", new HashSet<String>()).apply();
    }

    /** Lit la liste enregistrée, la prolonge en répétant la dernière semaine, et programme les alarmes à venir. */
    static int programmer(Context c) {
        annulerTout(c);
        SharedPreferences sp = prefs(c);
        if (!sp.getBoolean("actif", false)) return 0;
        List<JSONObject> liste = new ArrayList<>();
        try {
            JSONArray a = new JSONArray(sp.getString("alarmes", "[]"));
            for (int k = 0; k < a.length(); k++) liste.add(a.getJSONObject(k));
        } catch (Exception e) { return 0; }
        if (liste.isEmpty()) return 0;
        Collections.sort(liste, (x, y) -> Long.compare(x.optLong("at"), y.optLong("at")));
        long now = System.currentTimeMillis();
        long max = liste.get(liste.size() - 1).optLong("at");
        // l'appli n'a pas été ouverte depuis longtemps : on répète la dernière semaine connue
        List<JSONObject> semaine = new ArrayList<>();
        for (JSONObject o : liste) if (o.optLong("at") > max - 7 * JOUR) semaine.add(o);
        int tours = 0;
        while (max < now + 14 * JOUR && tours < 60 && !semaine.isEmpty()) {
            tours++;
            List<JSONObject> suite = new ArrayList<>();
            for (JSONObject o : semaine) {
                try {
                    JSONObject n = new JSONObject(o.toString());
                    n.put("at", o.optLong("at") + 7 * JOUR);
                    suite.add(n);
                } catch (Exception ignore) {}
            }
            liste.addAll(suite);
            semaine = suite;
            max = semaine.get(semaine.size() - 1).optLong("at");
        }
        Set<String> codes = new HashSet<>();
        int n = 0;
        for (JSONObject o : liste) {
            long at = o.optLong("at");
            if (at <= now + 5000 || at > now + 40 * JOUR) continue;
            if (n >= 200) break;
            Intent ex = new Intent();
            ex.putExtra("at", at);
            ex.putExtra("p", o.optString("p", ""));
            ex.putExtra("titre", o.optString("t", "Heure de prière"));
            ex.putExtra("corps", o.optString("c", ""));
            int cd = code(at);
            poser(c, at, intention(c, cd, ex, true));
            codes.add(String.valueOf(cd));
            n++;
        }
        sp.edit().putStringSet("codes", codes).apply();
        return n;
    }

    static long prochaine(Context c) {
        long now = System.currentTimeMillis(), best = 0;
        try {
            JSONArray a = new JSONArray(prefs(c).getString("alarmes", "[]"));
            for (int k = 0; k < a.length(); k++) {
                long at = a.getJSONObject(k).optLong("at");
                if (at > now && (best == 0 || at < best)) best = at;
            }
        } catch (Exception ignore) {}
        return best;
    }
}
