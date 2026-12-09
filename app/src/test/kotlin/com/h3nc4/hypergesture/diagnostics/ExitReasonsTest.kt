// Copyright (C) 2026  Victor Eduardo (@victoresidoro)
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

import org.junit.Assert.assertEquals
import org.junit.Test

class ExitReasonsTest {

    @Test
    fun `the reason is named and the description kept`() {
        val text = ExitReasons.describe(3, 9, 400, "11-15 03:10:00", "low on memory")

        assertEquals("last process exit: LOW_MEMORY at 11-15 03:10:00, status 9, importance 400: low on memory", text)
    }

    @Test
    fun `a blank description adds nothing and an unknown reason shows its number`() {
        val text = ExitReasons.describe(99, 0, 100, "11-15 03:10:00", " ")

        assertEquals("last process exit: UNKNOWN(99) at 11-15 03:10:00, status 0, importance 100", text)
    }
}
