package sn.jalibatoulmarahib.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import org.json.JSONObject;

/** Joue l'Adhan (service au premier plan) : écran verrouillé et application fermée, avec un bouton Arrêter. */
public class AdhanService extends Service {
    static final String ACTION_STOP = "sn.jalibatoulmarahib.app.ADHAN_STOP";
    static final String CANAL_JOUE = "adhan_lecture";
    static final String CANAL_INFO = "adhan_info";
    static final String CANAL_SECOURS = "adhan_secours";
    static final int ID_NOTIF = 4242;
    static final int COURT_MS = 22000;

    private MediaPlayer mp;
    private final Handler h = new Handler(Looper.getMainLooper());
    private AudioManager am;
    private AudioFocusRequest focus;
    private String titre = "Heure de prière", corps = "";

    @Override public IBinder onBind(Intent i) { return null; }

    static void canaux(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null && Build.VERSION.SDK_INT >= 26) {
        NotificationChannel j = new NotificationChannel(CANAL_JOUE, "Adhan (lecture)", NotificationManager.IMPORTANCE_HIGH);
        j.setDescription("L'Adhan joué à l'heure de la prière");
        j.setSound(null, null);
        j.enableVibration(false);
        j.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(j);
        NotificationChannel i = new NotificationChannel(CANAL_INFO, "Heure de prière (sans son)", NotificationManager.IMPORTANCE_HIGH);
        i.setSound(null, null);
        i.enableVibration(false);
        i.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(i);
        NotificationChannel s = new NotificationChannel(CANAL_SECOURS, "Adhan (secours)", NotificationManager.IMPORTANCE_HIGH);
        s.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.adhan),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
        s.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(s);
        }
    }

    static PendingIntent ouvrirAppli(Context c) {
        Intent l = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (l == null) l = new Intent(c, MainActivity.class);
        l.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 11, l, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static Notification.Builder base(Context c, String canal) {
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) b = new Notification.Builder(c, canal);
        else b = new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat_notif).setColor(0xFF0C8080).setContentIntent(ouvrirAppli(c))
         .setVisibility(Notification.VISIBILITY_PUBLIC).setCategory(Notification.CATEGORY_ALARM).setShowWhen(true);
        if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_MAX);
        return b;
    }

    /** Si le service ne peut pas démarrer : notification avec le son de l'Adhan. */
    static void notificationSecours(Context c, String t, String co) {
        canaux(c);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        Notification.Builder b = base(c, CANAL_SECOURS).setContentTitle(t == null ? "Heure de prière" : t).setContentText(co == null ? "" : co).setAutoCancel(true);
        if (Build.VERSION.SDK_INT < 26) b.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.adhan));
        nm.notify(ID_NOTIF + 1, b.build());
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) { fin(true); return START_NOT_STICKY; }
        arreterLecture();
        canaux(this);
        am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        if (intent != null) {
            if (intent.getStringExtra("titre") != null) titre = intent.getStringExtra("titre");
            if (intent.getStringExtra("corps") != null) corps = intent.getStringExtra("corps");
        }
        JSONObject r;
        try { r = new JSONObject(AdhanAlarmes.prefs(this).getString("reglages", "{}")); } catch (Exception e) { r = new JSONObject(); }
        String mode = intent != null && intent.getStringExtra("mode") != null ? intent.getStringExtra("mode") : r.optString("mode", "complet");
        boolean essai = intent != null && intent.getBooleanExtra("essai", false);
        if (!essai && r.optBoolean("silencieux", true)) mode = modeSelonTelephone(mode);

        Intent stop = new Intent(this, AdhanService.class).setAction(ACTION_STOP);
        PendingIntent piStop = PendingIntent.getService(this, 12, stop, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        boolean son = "complet".equals(mode) || "court".equals(mode);
        Notification.Builder b = base(this, son ? CANAL_JOUE : CANAL_INFO).setContentTitle(titre).setContentText(corps).setDeleteIntent(piStop);
        if (son) b.setOngoing(true).addAction(new Notification.Action.Builder(0, "⏹ Arrêter l'Adhan", piStop).build());
        else b.setAutoCancel(true);
        try {
            if (Build.VERSION.SDK_INT >= 29) startForeground(ID_NOTIF, b.build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            else startForeground(ID_NOTIF, b.build());
        } catch (Exception e) {
            notificationSecours(this, titre, corps);
            stopSelf();
            return START_NOT_STICKY;
        }
        if (son) {
            jouer("court".equals(mode));
        } else {
            if ("vibreur".equals(mode)) vibrer();
            h.postDelayed(() -> fin(false), 1500);
        }
        h.postDelayed(() -> fin(false), 4 * 60000L); // sécurité
        return START_NOT_STICKY;
    }

    /** Respecte le mode silencieux, vibreur et Ne pas déranger du téléphone. */
    private String modeSelonTelephone(String mode) {
        try {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (Build.VERSION.SDK_INT >= 23 && nm != null && nm.getCurrentInterruptionFilter() > NotificationManager.INTERRUPTION_FILTER_ALL) return "silence";
            if (am != null) {
                int rm = am.getRingerMode();
                if (rm == AudioManager.RINGER_MODE_SILENT) return "silence";
                if (rm == AudioManager.RINGER_MODE_VIBRATE && !"silence".equals(mode)) return "vibreur";
            }
        } catch (Exception ignore) {}
        return mode;
    }

    private void vibrer() {
        try {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null) return;
            long[] motif = {0, 600, 300, 600, 300, 1200};
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(motif, -1));
            else v.vibrate(motif, -1);
        } catch (Exception ignore) {}
    }

    private void jouer(boolean court) {
        AudioAttributes aa = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build();
        try {
            if (am != null) {
                if (Build.VERSION.SDK_INT >= 26) {
                    focus = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT).setAudioAttributes(aa).build();
                    am.requestAudioFocus(focus);
                } else {
                    am.requestAudioFocus(null, AudioManager.STREAM_ALARM, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT);
                }
            }
            mp = new MediaPlayer();
            mp.setAudioAttributes(aa);
            mp.setWakeMode(this, PowerManager.PARTIAL_WAKE_LOCK);
            mp.setDataSource(this, Uri.parse("android.resource://" + getPackageName() + "/" + R.raw.adhan));
            mp.setOnCompletionListener(p -> fin(false));
            mp.setOnErrorListener((p, w, x) -> { fin(false); return true; });
            mp.prepare();
            mp.start();
            if (court) {
                h.postDelayed(new Runnable() {
                    float vol = 1f;
                    @Override public void run() {
                        if (mp == null) return;
                        vol -= 0.1f;
                        if (vol <= 0f) { fin(false); return; }
                        try { mp.setVolume(vol, vol); } catch (Exception ignore) {}
                        h.postDelayed(this, 200);
                    }
                }, COURT_MS);
            }
        } catch (Exception e) {
            arreterLecture();
            notificationSecours(this, titre, corps);
            fin(false);
        }
    }

    private void arreterLecture() {
        h.removeCallbacksAndMessages(null);
        if (mp != null) {
            try { mp.stop(); } catch (Exception ignore) {}
            try { mp.release(); } catch (Exception ignore) {}
            mp = null;
        }
        if (am != null) {
            try {
                if (Build.VERSION.SDK_INT >= 26 && focus != null) am.abandonAudioFocusRequest(focus);
                else am.abandonAudioFocus(null);
            } catch (Exception ignore) {}
        }
    }

    /** Fin de l'Adhan : on laisse une notification simple (sans bouton) avec l'heure de la prière. */
    private void fin(boolean parUtilisateur) {
        arreterLecture();
        try {
            if (Build.VERSION.SDK_INT >= 24) stopForeground(Service.STOP_FOREGROUND_REMOVE);
            else stopForeground(true);
        } catch (Exception ignore) {}
        if (!parUtilisateur) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(ID_NOTIF + 2, base(this, CANAL_INFO).setContentTitle(titre).setContentText(corps).setAutoCancel(true).setOnlyAlertOnce(true).build());
        }
        stopSelf();
    }

    @Override public void onDestroy() { arreterLecture(); super.onDestroy(); }
}
