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

import java.util.EnumSet

/** Why the edge strips are out of the way. Each source sets and clears only its own reason. */
enum class PauseReason { MANUAL, LANDSCAPE, EXCLUDED_APP, PINNED }

/** Decides whether the strips are shown: never while any reason holds. */
class StripPause {

    private val held: EnumSet<PauseReason> = EnumSet.noneOf(PauseReason::class.java)

    val reasons: Set<PauseReason> get() = held.toSet()

    val paused: Boolean get() = held.isNotEmpty()

    /** Returns true when [paused] flipped, the one moment the strips have to go or come back. */
    fun set(reason: PauseReason, holds: Boolean): Boolean {
        val before = paused
        if (holds) held.add(reason) else held.remove(reason)
        return paused != before
    }
}
