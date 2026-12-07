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

import androidx.annotation.StringRes
import com.h3nc4.hypergesture.R

enum class PauseTileState { UNAVAILABLE, INACTIVE, ACTIVE }

/** What the pause tile shows, kept apart from TileService so it is testable. */
data class PauseTileFace(val state: PauseTileState, @param:StringRes val subtitle: Int) {
    companion object {
        fun of(running: Boolean, reasons: Set<PauseReason>): PauseTileFace = when {
            !running -> PauseTileFace(PauseTileState.UNAVAILABLE, R.string.status_off)
            PauseReason.MANUAL in reasons -> PauseTileFace(PauseTileState.ACTIVE, subtitleOf(PauseReason.MANUAL))
            reasons.isNotEmpty() -> PauseTileFace(PauseTileState.INACTIVE, subtitleOf(reasons.first()))
            else -> PauseTileFace(PauseTileState.INACTIVE, R.string.status_working)
        }

        @StringRes
        fun subtitleOf(reason: PauseReason): Int = when (reason) {
            PauseReason.MANUAL -> R.string.pause_reason_manual
            PauseReason.LANDSCAPE -> R.string.pause_reason_landscape
            PauseReason.EXCLUDED_APP -> R.string.pause_reason_excluded_app
            PauseReason.PINNED -> R.string.pause_reason_pinned
        }
    }
}
