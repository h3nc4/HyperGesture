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

package com.h3nc4.hypergesture.pause

import android.app.ActivityManager

// No callback reports Lock Task mode to an app. A held pin or kiosk lock is read again on a slowing timer.
class LockTaskFollow(
    private val read: () -> Int,
    private val schedule: (delayMs: Long, recheck: () -> Unit) -> Unit,
    private val cancelRecheck: () -> Unit,
    private val onFailure: (Throwable) -> Unit,
    private val onChange: (locked: Boolean) -> Unit,
) {

    var locked: Boolean = false
        private set

    private var delayMs = FIRST_RECHECK_MS

    /** Reads the mode now. A failed read keeps the last answer. */
    fun check(): Boolean {
        cancelRecheck()
        val now = try {
            read() != ActivityManager.LOCK_TASK_MODE_NONE
        } catch (t: Throwable) {
            onFailure(t)
            locked
        }
        if (now && !locked) delayMs = FIRST_RECHECK_MS
        locked = now
        if (now) {
            schedule(delayMs, ::recheck)
            delayMs = (delayMs * 2).coerceAtMost(MAX_RECHECK_MS)
        }
        return now
    }

    fun stop() {
        cancelRecheck()
        locked = false
    }

    private fun recheck() {
        val before = locked
        if (check() != before) onChange(locked)
    }

    companion object {
        const val FIRST_RECHECK_MS = 1_000L

        // A kiosk lock can hold for hours. Past this the reads stop slowing down.
        const val MAX_RECHECK_MS = 8_000L
    }
}
