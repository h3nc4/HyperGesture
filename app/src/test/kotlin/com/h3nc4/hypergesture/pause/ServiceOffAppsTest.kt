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

import com.h3nc4.hypergesture.MemoryDataStore
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class ServiceOffAppsTest {

    private val store = MemoryDataStore()
    private val apps = ServiceOffApps(store)

    @Test
    fun `ticking adds a package and unticking removes it, and the last untick leaves no key`() = runBlocking {
        apps.set("com.bank", true)
        apps.set("com.other", true)
        assertEquals(setOf("com.bank", "com.other"), apps.packages.first())
        apps.set("com.bank", false)
        apps.set("com.other", false)
        assertEquals(emptySet<String>(), apps.packages.first())
        assertEquals(0, store.data.first().asMap().size)
    }

    @Test
    fun `the marker stays until it is cleared`() = runBlocking {
        assertNull(apps.pausedFor())
        apps.markPaused("com.bank")
        assertEquals("com.bank", apps.pausedFor())
        apps.markPaused(null)
        assertNull(apps.pausedFor())
    }

    @Test
    fun `the pause lasts while the latest app in front is listed`() {
        val listed = setOf("com.bank", "com.bank2")
        assertFalse(pauseOver(listed, listOf("com.launcher", "com.bank")))
        assertFalse(pauseOver(listed, listOf("com.bank", "com.bank2")))
    }

    @Test
    fun `an app that is not listed ends it, and an empty read does not`() {
        val listed = setOf("com.bank")
        assertTrue(pauseOver(listed, listOf("com.bank", "com.launcher")))
        assertFalse(pauseOver(listed, emptyList()))
    }
}
