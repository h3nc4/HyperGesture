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

import android.content.ComponentName
import android.content.Context
import android.service.quicksettings.Tile
import android.service.quicksettings.TileService
import android.util.Log
import com.h3nc4.hypergesture.R
import com.h3nc4.hypergesture.language.AppLanguage
import com.h3nc4.hypergesture.diagnostics.FailureLog
import com.h3nc4.hypergesture.pause.PauseTileFace
import com.h3nc4.hypergesture.pause.PauseTileState
import com.h3nc4.hypergesture.service.HyperGestureAccessibilityService
import com.h3nc4.hypergesture.settings.manualPause
import kotlinx.coroutines.CoroutineExceptionHandler
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import java.lang.ref.WeakReference

// Toggles the manual pause. The service reads the stored value and redraws this tile once it applied it.
class PauseTileService : TileService() {

    override fun attachBaseContext(newBase: Context) {
        super.attachBaseContext(AppLanguage.wrap(newBase))
    }

    override fun onStartListening() {
        listening = WeakReference(this)
        refresh()
    }

    override fun onStopListening() {
        if (listening?.get() === this) listening = null
    }

    // An unavailable tile never gets a click, and a pause goes ahead on the lock screen without an unlock.
    override fun onClick() {
        val app = applicationContext
        val failures = CoroutineExceptionHandler { _, throwable -> FailureLog.record(app, "pause tile", throwable) }
        writes.launch(failures) { app.manualPause.toggle() }
    }

    private fun refresh() {
        val tile = qsTile ?: return
        val face = PauseTileFace.of(
            running = HyperGestureAccessibilityService.isRunning(),
            reasons = HyperGestureAccessibilityService.pauseReasons.value,
        )
        tile.state = when (face.state) {
            PauseTileState.UNAVAILABLE -> Tile.STATE_UNAVAILABLE
            PauseTileState.INACTIVE -> Tile.STATE_INACTIVE
            PauseTileState.ACTIVE -> Tile.STATE_ACTIVE
        }
        tile.label = getString(R.string.pause_tile_label)
        tile.subtitle = getString(face.subtitle)
        tile.updateTile()
        Log.i(TAG, "PAUSE_TILE ${face.state}")
    }

    companion object {
        private const val TAG = "HyperGesture"

        private val writes = CoroutineScope(SupervisorJob() + Dispatchers.IO)

        // The system ignores requestListeningState for a tile that is already listening.
        @Volatile
        private var listening: WeakReference<PauseTileService>? = null

        /** Redraws the tile as the service starts, stops or changes its pause. */
        fun requestRefresh(context: Context) {
            val open = listening?.get()
            if (open != null) {
                open.refresh()
            } else {
                runCatching { requestListeningState(context, ComponentName(context, PauseTileService::class.java)) }
            }
        }
    }
}
