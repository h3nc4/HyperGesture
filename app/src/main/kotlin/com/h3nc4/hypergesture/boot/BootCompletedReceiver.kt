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

package com.h3nc4.hypergesture.boot

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log
import com.h3nc4.hypergesture.diagnostics.FailureLog
import com.h3nc4.hypergesture.diagnostics.StopLog
import com.h3nc4.hypergesture.navigation.ButtonRestore
import com.h3nc4.hypergesture.navigation.NavigationIntegrationFactory
import com.h3nc4.hypergesture.navigation.NavigationMode
import com.h3nc4.hypergesture.service.HyperGestureAccessibilityService
import com.h3nc4.hypergesture.settings.manualPause
import com.h3nc4.hypergesture.setup.ServiceOffPause
import com.h3nc4.hypergesture.setup.StopNotifier
import kotlinx.coroutines.CoroutineExceptionHandler
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

// Logs the mode HyperOS resets on boot at warn level, since the ROM drops info logs.
// A service HyperOS switched off never binds, so the stop notice is posted from here.
class BootCompletedReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != Intent.ACTION_BOOT_COMPLETED) return

        val pending = goAsync()
        val app = context.applicationContext
        val failures = CoroutineExceptionHandler { _, throwable ->
            FailureLog.record(app, "boot restore", throwable)
            StopNotifier.sync(app) { pending.finish() }
        }
        // Writes the buttons back after a kill that skipped the unbind and left the bar hidden.
        CoroutineScope(SupervisorJob() + Dispatchers.IO + failures).launch {
            // A pause forgotten before a reboot would read as gestures that never came back.
            app.manualPause.clear()
            // No app is in front after a boot, so a service left out for one goes back.
            ServiceOffPause.forDevice(app).end()
            StopLog.recordPreviousStop(app)
            StopLog.recordNavigation(app, StopLog.SEEN_AT_BOOT)
            val running = HyperGestureAccessibilityService.isRunning()
            ButtonRestore.forDevice(app)?.gesturesStopped(running)?.let {
                Log.w(TAG, ButtonRestore.logLine(it))
                StopLog.recordNavigation(app, StopLog.WRITTEN_BY_APP)
            }
            StopNotifier.sync(app) { pending.finish() }
        }

        val status = NavigationIntegrationFactory.create(context).status()
        if (status.available && status.currentMode != NavigationMode.GESTURAL) {
            Log.w(
                TAG,
                "Navigation mode after boot is ${status.currentMode}; " +
                    "gestural navigation was not restored by the system.",
            )
        }
    }

    private companion object {
        const val TAG = "HyperGesture"
    }
}
