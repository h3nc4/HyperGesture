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

import com.h3nc4.hypergesture.R
import org.junit.Assert.assertEquals
import org.junit.Test

class PauseTileFaceTest {

    @Test
    fun `a stopped service makes the tile unavailable whatever was paused`() {
        assertEquals(
            PauseTileFace(PauseTileState.UNAVAILABLE, R.string.status_off),
            PauseTileFace.of(running = false, reasons = setOf(PauseReason.MANUAL)),
        )
    }

    @Test
    fun `a running service with no pause shows an inactive tile`() {
        assertEquals(
            PauseTileFace(PauseTileState.INACTIVE, R.string.status_working),
            PauseTileFace.of(running = true, reasons = emptySet()),
        )
    }

    @Test
    fun `the manual pause shows an active tile, even beside another reason`() {
        val expected = PauseTileFace(PauseTileState.ACTIVE, R.string.pause_reason_manual)
        assertEquals(expected, PauseTileFace.of(running = true, reasons = setOf(PauseReason.MANUAL)))
        assertEquals(
            expected,
            PauseTileFace.of(running = true, reasons = setOf(PauseReason.LANDSCAPE, PauseReason.MANUAL)),
        )
    }

    @Test
    fun `another reason leaves the tile inactive and names that reason`() {
        assertEquals(
            PauseTileFace(PauseTileState.INACTIVE, R.string.pause_reason_landscape),
            PauseTileFace.of(running = true, reasons = setOf(PauseReason.LANDSCAPE)),
        )
    }

    @Test
    fun `every reason has its own subtitle`() {
        val subtitles = PauseReason.entries.map(PauseTileFace::subtitleOf)
        assertEquals(PauseReason.entries.size, subtitles.toSet().size)
    }
}
