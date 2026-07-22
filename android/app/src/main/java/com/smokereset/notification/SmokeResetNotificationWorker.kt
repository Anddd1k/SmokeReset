package com.smokereset.notification

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters
import com.smokereset.data.SmokeResetRepository
import java.util.Calendar

class SmokeResetNotificationWorker(
    context: Context,
    workerParams: WorkerParameters
) : CoroutineWorker(context, workerParams) {

    override async fun doWork(): Result {
        val repository = SmokeResetRepository(applicationContext)
        val dailyProgress = repository.dailyProgressState.value

        val calendar = Calendar.getInstance()
        val currentHour = calendar.get(Calendar.HOUR_OF_DAY)
        val lastLoggedTimestamp = repository.profileState.value.startDateTimestamp // Or last logged click epoch
        val hoursInactive = (System.currentTimeMillis() - lastLoggedTimestamp) / (1000 * 60 * 60)

        // Strict Inactivity Push Trigger: Between 09:00 and 22:00 AND >= 6 hours inactive
        if (currentHour in 9..22 && hoursInactive >= 6) {
            sendNotification(
                title = "Ты опять паришь втайне от меня? 👁️👁️",
                message = "Прошло уже больше 6 часов без отметок. Зайди в SmokeReset и зафиксируй честный результат!"
            )
        }

        return Result.success()
    }

    private fun sendNotification(title: String, message: String) {
        val manager = applicationContext.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val channelId = "smokereset_inactivity_notifications"

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                channelId,
                "SmokeReset Inactivity Reminders",
                NotificationManager.IMPORTANCE_HIGH
            )
            manager.createNotificationChannel(channel)
        }

        val builder = NotificationCompat.Builder(applicationContext, channelId)
            .setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle(title)
            .setContentText(message)
            .setStyle(NotificationCompat.BigTextStyle().bigText(message))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)

        manager.notify(1001, builder.build())
    }
}
