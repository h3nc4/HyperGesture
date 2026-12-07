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

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class StripPauseTest {

    private val pause = StripPause()

    @Test
    fun `no reason shows the strips`() {
        assertFalse(pause.paused)
        assertEquals(emptySet<PauseReason>(), pause.reasons)
    }

    @Test
    fun `the first reason pauses and reports the flip`() {
        assertTrue(pause.set(PauseReason.MANUAL, true))
        assertTrue(pause.paused)
        assertEquals(setOf(PauseReason.MANUAL), pause.reasons)
    }

    @Test
    fun `a second reason or a repeat changes nothing visible`() {
        pause.set(PauseReason.MANUAL, true)
        assertFalse(pause.set(PauseReason.MANUAL, true))
        assertFalse(pause.set(PauseReason.LANDSCAPE, true))
        assertEquals(setOf(PauseReason.MANUAL, PauseReason.LANDSCAPE), pause.reasons)
    }

    @Test
    fun `the strips come back only when the last reason clears`() {
        pause.set(PauseReason.MANUAL, true)
        pause.set(PauseReason.LANDSCAPE, true)
        assertFalse(pause.set(PauseReason.MANUAL, false))
        assertTrue(pause.paused)
        assertTrue(pause.set(PauseReason.LANDSCAPE, false))
        assertFalse(pause.paused)
    }

    @Test
    fun `clearing a reason that never held reports no flip`() {
        assertFalse(pause.set(PauseReason.LANDSCAPE, false))
        assertFalse(pause.paused)
    }

    @Test
    fun `the reasons read back as a copy in declaration order`() {
        pause.set(PauseReason.LANDSCAPE, true)
        pause.set(PauseReason.MANUAL, true)
        val read = pause.reasons
        assertEquals(listOf(PauseReason.MANUAL, PauseReason.LANDSCAPE), read.toList())
        pause.set(PauseReason.MANUAL, false)
        assertEquals(2, read.size)
    }
}
