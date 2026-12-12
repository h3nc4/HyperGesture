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

package com.h3nc4.hypergesture.setup

import android.content.Context
import android.content.Intent
import android.provider.Settings
import android.util.Log
import androidx.core.content.ContextCompat
import com.h3nc4.hypergesture.diagnostics.FailureLog
import com.h3nc4.hypergesture.diagnostics.isServiceListed
import com.h3nc4.hypergesture.navigation.AndroidSettingsAccess
import com.h3nc4.hypergesture.navigation.KeptSetting
import com.h3nc4.hypergesture.navigation.SettingsAccess
import com.h3nc4.hypergesture.navigation.SettingsTable
import com.h3nc4.hypergesture.pause.ServiceOffApps
import com.h3nc4.hypergesture.service.HyperGestureAccessibilityService
import com.h3nc4.hypergesture.service.ServiceOffWatcher
import com.h3nc4.hypergesture.settings.serviceOffApps
import com.h3nc4.hypergesture.ui.hasUsageAccess

/** Takes the service out of `enabled_accessibility_services` for one app and puts it back after. */
internal class ServiceOffPause(
    private val access: SettingsAccess,
    private val apps: ServiceOffApps,
    private val packageName: String,
    private val className: String,
) {

    /** The watcher starts before the removal, since the removal unbinds the service that called this. */
    suspend fun begin(app: String, startWatcher: () -> Boolean) {
        if (!access.granted) return
        apps.markPaused(app)
        if (!startWatcher() || runCatching { write(without(read())) }.isFailure) end()
    }

    /** Also the repair after a force stop, an update or a reboot. */
    suspend fun end() {
        if (apps.pausedFor() == null) return
        runCatching {
            access.write(KeptSetting(SettingsTable.SECURE, Settings.Secure.ACCESSIBILITY_ENABLED, "1"))
            if (!listed()) write(ServiceRestoreRule.withService(read(), "$packageName/$className"))
        }
        apps.markPaused(null)
    }

    fun listed(): Boolean = isServiceListed(read(), packageName, className)

    private fun without(enabled: String?): String =
        enabled.orEmpty().split(':').filter { it.isNotBlank() && !isOurs(it) }.joinToString(":")

    private fun isOurs(entry: String) = isServiceListed(entry, packageName, className)

    private fun read() = access.read(KeptSetting(SettingsTable.SECURE, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES, ""))

    private fun write(value: String) =
        access.write(KeptSetting(SettingsTable.SECURE, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES, value))

    companion object {
        fun forDevice(context: Context) = ServiceOffPause(
            AndroidSettingsAccess(context),
            context.serviceOffApps,
            context.packageName,
            HyperGestureAccessibilityService::class.java.name,
        )

        /** The grants the pause needs, both held. */
        fun available(context: Context): Boolean = AndroidSettingsAccess(context).granted && hasUsageAccess(context)

        /** False when Android refuses the foreground start, and the caller then ends the pause. */
        fun startWatcher(context: Context): Boolean = runCatching {
            ContextCompat.startForegroundService(context, Intent(context, ServiceOffWatcher::class.java))
        }.onFailure {
            Log.w("HyperGesture", "SERVICE_OFF_WATCHER_REFUSED ${it.message}")
            FailureLog.record(context, "service off watcher", it)
        }.isSuccess
    }
}
