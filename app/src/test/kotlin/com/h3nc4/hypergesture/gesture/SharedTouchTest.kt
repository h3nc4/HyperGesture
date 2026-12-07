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

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class SharedTouchTest {

    private fun at(xPx: Float, pressure: Float = 0.5f) = PointerAxes(xPx, 900f, pressure, 0.1f, 20f, 18f)

    private fun touch(downMs: Long = DOWN_MS, vararg moves: PointerAxes) = SharedTouch().apply {
        onDown(downMs, at(2f))
        moves.forEach(::onMove)
    }

    @Test
    fun `a lone touch that started the stream is replayed`() {
        assertNull(touch(DOWN_MS, at(3f), at(5f)).sharedBy(DOWN_MS, witnessed = true))
    }

    @Test
    fun `a touch that joined one already under way is not replayed`() {
        assertEquals(SharedBy.EARLIER_FINGER, touch().sharedBy(DOWN_MS - 400L, witnessed = true))
    }

    @Test
    fun `no outside touch heard yet counts as an earlier finger when a witness listens`() {
        assertEquals(SharedBy.EARLIER_FINGER, touch().sharedBy(null, witnessed = true))
    }

    @Test
    fun `without a witness the start proves nothing and the touch is replayed`() {
        assertNull(touch().sharedBy(null, witnessed = false))
        assertNull(touch().sharedBy(DOWN_MS - 400L, witnessed = false))
    }

    @Test
    fun `a move that changed none of the strip's own axes means another finger changed`() {
        val shared = touch(DOWN_MS, at(3f), at(3f))
        assertEquals(SharedBy.LATER_FINGER, shared.sharedBy(DOWN_MS, witnessed = true))
        assertEquals(SharedBy.LATER_FINGER, shared.sharedBy(DOWN_MS, witnessed = false))
    }

    @Test
    fun `a move right after the down with nothing changed is another finger too`() {
        assertEquals(SharedBy.LATER_FINGER, touch(DOWN_MS, at(2f)).sharedBy(DOWN_MS, witnessed = true))
    }

    @Test
    fun `a pressure change alone is the strip's own finger`() {
        assertNull(touch(DOWN_MS, at(2f, pressure = 0.7f)).sharedBy(DOWN_MS, witnessed = true))
    }

    @Test
    fun `a new down starts the next touch clean`() {
        val touch = touch(DOWN_MS, at(2f))
        touch.onDown(DOWN_MS + 1_000L, at(40f))
        touch.onMove(at(41f))
        assertNull(touch.sharedBy(DOWN_MS + 1_000L, witnessed = true))
    }

    @Test
    fun `touch starts keep the newest down time`() {
        val starts = TouchStarts()
        assertNull(starts.newestDownMs)
        starts.heard(DOWN_MS)
        starts.heard(DOWN_MS - 300L)
        assertEquals(DOWN_MS, starts.newestDownMs)
        starts.heard(DOWN_MS + 50L)
        assertEquals(DOWN_MS + 50L, starts.newestDownMs)
    }

    @Test
    fun `reasons carry stable ids for the log`() {
        assertEquals(listOf("earlier_finger", "later_finger"), SharedBy.entries.map { it.id })
    }

    private companion object {
        const val DOWN_MS = 10_000L
    }
}
