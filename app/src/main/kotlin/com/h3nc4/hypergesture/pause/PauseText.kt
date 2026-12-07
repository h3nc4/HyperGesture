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

/** One line of the paused text, with the string resource of the label it quotes, if it quotes one. */
data class PauseLine(@param:StringRes val text: Int, @param:StringRes val label: Int? = null)

/** What home and diagnostics say about a pause, kept apart from Compose so it is testable. */
object PauseText {

    /** One line per reason that holds, in `PauseReason` order. */
    fun linesOf(reasons: Set<PauseReason>): List<PauseLine> =
        PauseReason.entries.filter { it in reasons }.map(::lineOf)

    fun lineOf(reason: PauseReason): PauseLine = when (reason) {
        PauseReason.MANUAL -> PauseLine(R.string.paused_line_manual, R.string.pause_tile_label)
        PauseReason.LANDSCAPE -> PauseLine(R.string.paused_line_landscape, R.string.label_pause_in_landscape)
        PauseReason.EXCLUDED_APP -> PauseLine(R.string.paused_line_excluded_app, R.string.section_excluded_apps)
        PauseReason.PINNED -> PauseLine(R.string.paused_line_pinned)
    }

    /** The short names of the reasons that hold, in `PauseReason` order. */
    fun namesOf(reasons: Set<PauseReason>): List<Int> =
        PauseReason.entries.filter { it in reasons }.map(::nameOf)

    @StringRes
    fun nameOf(reason: PauseReason): Int = when (reason) {
        PauseReason.MANUAL -> R.string.pause_name_manual
        PauseReason.LANDSCAPE -> R.string.pause_name_landscape
        PauseReason.EXCLUDED_APP -> R.string.pause_name_excluded_app
        PauseReason.PINNED -> R.string.pause_name_pinned
    }
}
