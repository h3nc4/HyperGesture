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
import org.junit.Test

class KeeperDutyTest {

    @Test
    fun `a keeper that is off stays off through a pause`() {
        assertEquals(KeeperDuty.OFF, KeeperDuty.of(keeperOn = false, reasons = emptySet()))
        assertEquals(KeeperDuty.OFF, KeeperDuty.of(keeperOn = false, reasons = setOf(PauseReason.MANUAL)))
        assertEquals(KeeperDuty.OFF, KeeperDuty.of(keeperOn = false, reasons = setOf(PauseReason.LANDSCAPE)))
    }

    @Test
    fun `a keeper that is on hides the bar until a pause hands it back`() {
        assertEquals(KeeperDuty.KEEP, KeeperDuty.of(keeperOn = true, reasons = emptySet()))
        listOf(PauseReason.MANUAL, PauseReason.EXCLUDED_APP, PauseReason.PINNED).forEach {
            assertEquals(it.name, KeeperDuty.RELEASE, KeeperDuty.of(keeperOn = true, reasons = setOf(it)))
        }
    }

    @Test
    fun `a landscape pause keeps the bar hidden`() {
        assertEquals(KeeperDuty.KEEP, KeeperDuty.of(keeperOn = true, reasons = setOf(PauseReason.LANDSCAPE)))
    }

    @Test
    fun `another pause in landscape still hands the bar back`() {
        val both = setOf(PauseReason.LANDSCAPE, PauseReason.MANUAL)
        assertEquals(KeeperDuty.RELEASE, KeeperDuty.of(keeperOn = true, reasons = both))
    }
}
