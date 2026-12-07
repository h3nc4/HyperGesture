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

class PauseTextTest {

    @Test
    fun `no reason gives no line and no name`() {
        assertEquals(emptyList<PauseLine>(), PauseText.linesOf(emptySet()))
        assertEquals(emptyList<Int>(), PauseText.namesOf(emptySet()))
    }

    @Test
    fun `each line quotes the label it names`() {
        assertEquals(
            PauseLine(R.string.paused_line_manual, R.string.pause_tile_label),
            PauseText.lineOf(PauseReason.MANUAL),
        )
        assertEquals(
            PauseLine(R.string.paused_line_landscape, R.string.label_pause_in_landscape),
            PauseText.lineOf(PauseReason.LANDSCAPE),
        )
        assertEquals(
            PauseLine(R.string.paused_line_excluded_app, R.string.section_excluded_apps),
            PauseText.lineOf(PauseReason.EXCLUDED_APP),
        )
        assertEquals(PauseLine(R.string.paused_line_pinned), PauseText.lineOf(PauseReason.PINNED))
    }

    @Test
    fun `lines follow the reason order, whatever order the set holds`() {
        val reasons = linkedSetOf(PauseReason.PINNED, PauseReason.MANUAL, PauseReason.LANDSCAPE)
        assertEquals(
            listOf(R.string.paused_line_manual, R.string.paused_line_landscape, R.string.paused_line_pinned),
            PauseText.linesOf(reasons).map(PauseLine::text),
        )
    }

    @Test
    fun `names follow the reason order and skip what does not hold`() {
        val reasons = linkedSetOf(PauseReason.PINNED, PauseReason.LANDSCAPE)
        assertEquals(
            listOf(R.string.pause_name_landscape, R.string.pause_name_pinned),
            PauseText.namesOf(reasons),
        )
    }

    @Test
    fun `every reason has its own line and name`() {
        assertEquals(PauseReason.entries.size, PauseReason.entries.map { PauseText.lineOf(it).text }.toSet().size)
        assertEquals(PauseReason.entries.size, PauseReason.entries.map(PauseText::nameOf).toSet().size)
    }
}
