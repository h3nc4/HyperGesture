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
import org.junit.Assert.assertTrue
import org.junit.Test

class SystemSnapshotTest {

    @Test
    fun `a value the platform refuses reads as unavailable and the other lines stay`() {
        val refused = SystemSnapshot.read { throw SecurityException("no") }
        val text = SystemSnapshot.format(listOf("memory" to "12 MB", "standby bucket" to refused))

        assertEquals("- memory: 12 MB\n- standby bucket: unavailable (SecurityException)", text)
    }

    @Test
    fun `the report puts the snapshot after the failure and the exit last`() {
        val report = LogReport.compose("label: back\n---\ntrace\n", "- build: x", "last process exit: CRASH at now")

        assertEquals("label: back\n---\ntrace\n\nSystem snapshot\n- build: x\n\nlast process exit: CRASH at now", report)
        assertTrue(LogReport.compose("f", "- build: x", null).endsWith("- build: x"))
    }
}
