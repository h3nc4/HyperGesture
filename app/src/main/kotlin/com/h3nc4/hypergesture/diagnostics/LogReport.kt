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

package com.h3nc4.hypergesture.diagnostics

import android.content.Context

/**
 * What Copy log puts on the clipboard. A kill doesn't record a failure, so the stops and the process
 * exits come along whether or not one was recorded.
 */
internal object LogReport {

    const val NO_FAILURE = "No recorded failure"
    private const val COPIED_STOP_LINES = 60
    private const val COPIED_EXITS = 10

    fun compose(failure: String?, stops: String?, snapshot: String, exits: List<String>): String = buildString {
        append(failure?.trimEnd() ?: NO_FAILURE)
        stops?.let { append("\n\nStops and navigation changes\n").append(it) }
        append("\n\nSystem snapshot\n")
        append(snapshot)
        if (exits.isNotEmpty()) append("\n\nRecent process exits\n").append(exits.joinToString("\n") { "- $it" })
    }

    fun of(context: Context, failure: String?): String = compose(
        failure,
        StopLog.latest(context, COPIED_STOP_LINES),
        SystemSnapshot.collect(context),
        ExitReasons.recent(context, COPIED_EXITS),
    )
}
