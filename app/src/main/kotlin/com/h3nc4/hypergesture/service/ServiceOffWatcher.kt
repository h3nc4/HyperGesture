// Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
//
// This file is part of HyperGesture.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

package com.h3nc4.hypergesture.service

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.IBinder
import android.util.Log
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.h3nc4.hypergesture.R
import com.h3nc4.hypergesture.diagnostics.FailureLog
import com.h3nc4.hypergesture.navigation.AndroidSettingsAccess
import com.h3nc4.hypergesture.pause.ServiceOffApps
import com.h3nc4.hypergesture.pause.pauseOver
import com.h3nc4.hypergesture.settings.serviceOffApps
import com.h3nc4.hypergesture.setup.ServiceOffPause
import com.h3nc4.hypergesture.ui.hasUsageAccess
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

/** Runs only while the service is off for an app, since a switched-off service hears nothing. */
internal class ServiceOffWatcher : Service() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var loop: Job? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForegroundNotice()
        if (loop?.isActive != true) loop = scope.launch { watch() }
        return START_STICKY
    }

    override fun onDestroy() {
        scope.cancel()
        super.onDestroy()
    }

    private fun startForegroundNotice() {
        getSystemService(NotificationManager::class.java).createNotificationChannel(
            NotificationChannel(CHANNEL_ID, getString(R.string.service_off_channel), NotificationManager.IMPORTANCE_LOW),
        )
        val notice = NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_tile)
            .setContentTitle(getString(R.string.service_off_notice_title))
            .setContentText(getString(R.string.service_off_notice_body))
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .setOngoing(true)
            .build()
        ServiceCompat.startForeground(this, NOTIFICATION_ID, notice, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE)
    }

    private suspend fun watch() {
        val pause = serviceOffPause(this)
        val apps = serviceOffApps
        val since = System.currentTimeMillis() - LOOKBACK_MS
        try {
            while (scope.isActive) {
                val reason = endReason(pause, apps, since)
                if (reason != null) {
                    Log.i(TAG, "SERVICE_OFF_ENDED $reason")
                    pause.end()
                    break
                }
                delay(POLL_MS)
            }
        } catch (e: SecurityException) {
            FailureLog.record(this, "service off watcher", e)
            pause.end()
        }
        stopSelf()
    }

    private suspend fun endReason(pause: ServiceOffPause, apps: ServiceOffApps, since: Long): String? = when {
        apps.pausedFor() == null -> "cleared"
        pause.listed() -> "listed"
        pauseOver(apps.packages.first(), appsInFront(since)) -> "left"
        else -> null
    }

    // Activity events of apps with a launcher entry, and of this app, so opening HyperGesture also ends the pause.
    private fun appsInFront(sinceMs: Long): List<String> {
        val events = getSystemService(UsageStatsManager::class.java).queryEvents(sinceMs, System.currentTimeMillis())
        val event = UsageEvents.Event()
        return buildList {
            while (events.hasNextEvent()) {
                events.getNextEvent(event)
                val name = event.packageName
                if (event.eventType == UsageEvents.Event.ACTIVITY_RESUMED && (name == packageName || isLaunchableApp(name))) {
                    add(name)
                }
            }
        }
    }

    private companion object {
        const val TAG = "HyperGesture"
        const val CHANNEL_ID = "service_off"
        const val NOTIFICATION_ID = 2
        const val POLL_MS = 1_000L
        const val LOOKBACK_MS = 15_000L
    }
}

internal fun Context.isLaunchableApp(name: String): Boolean = runCatching {
    packageManager.getLaunchIntentForPackage(name) != null || isHomeApp(name)
}.getOrDefault(false)

internal fun Context.isHomeApp(name: String): Boolean = runCatching {
    packageManager.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME), 0)
        .any { it.activityInfo?.packageName == name }
}.getOrDefault(false)

internal fun serviceOffPause(context: Context) = ServiceOffPause(
    AndroidSettingsAccess(context),
    context.serviceOffApps,
    context.packageName,
    HyperGestureAccessibilityService::class.java.name,
)

internal fun serviceOffAvailable(context: Context): Boolean =
    AndroidSettingsAccess(context).granted && hasUsageAccess(context)

/** False when Android refuses the foreground start, and the caller then ends the pause. */
internal fun startServiceOffWatcher(context: Context): Boolean = runCatching {
    ContextCompat.startForegroundService(context, Intent(context, ServiceOffWatcher::class.java))
}.onFailure {
    Log.w("HyperGesture", "SERVICE_OFF_WATCHER_REFUSED ${it.message}")
    FailureLog.record(context, "service off watcher", it)
}.isSuccess
