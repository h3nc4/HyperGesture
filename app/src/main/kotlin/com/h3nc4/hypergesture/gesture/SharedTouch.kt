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

package com.h3nc4.hypergesture.gesture

/** Every axis of a strip's own pointer, so a move that changed none of them can be told apart. */
data class PointerAxes(
    val xPx: Float,
    val yPx: Float,
    val pressure: Float,
    val size: Float,
    val touchMajor: Float,
    val touchMinor: Float,
)

/** Why a strip's touch is not replayed. */
enum class SharedBy(val id: String) {
    /** Another finger was already down when this one reached the strip. */
    EARLIER_FINGER("earlier_finger"),

    /** Another finger went down, moved or lifted while this one held the strip. */
    LATER_FINGER("later_finger"),
}

/** Whether a strip's touch shared the screen with another finger. A replay injected then cancels
 * every real finger still down, which freezes a multi-touch app until all of them lift. */
class SharedTouch {

    private var downMs: Long? = null

    private var lastAxes: PointerAxes? = null

    private var laterFinger = false

    fun onDown(downMs: Long, axes: PointerAxes) {
        this.downMs = downMs
        lastAxes = axes
        laterFinger = false
    }

    /** Split touch sends a strip a move whenever any finger of the touch changes, its own or another's. */
    fun onMove(axes: PointerAxes) {
        if (axes == lastAxes) laterFinger = true
        lastAxes = axes
    }

    /** Null when the touch may be replayed. [witnessed] is false when no window other than the strip
     * listens for a touch beginning, so [newestTouchDownMs] proves nothing. */
    fun sharedBy(newestTouchDownMs: Long?, witnessed: Boolean): SharedBy? = when {
        laterFinger -> SharedBy.LATER_FINGER
        witnessed && newestTouchDownMs != downMs -> SharedBy.EARLIER_FINGER
        else -> null
    }
}

/** The down time of the newest touch any outside-watching window heard begin. */
class TouchStarts {

    var newestDownMs: Long? = null
        private set

    /** A later finger of a touch reports the touch's own, older down time, which never moves this back. */
    fun heard(touchDownMs: Long) {
        newestDownMs = maxOf(newestDownMs ?: touchDownMs, touchDownMs)
    }
}
