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
import org.junit.Test

class ExcludedAppsTest {

    private val store = MemoryDataStore()
    private val apps = ExcludedApps(store)

    private suspend fun packages() = apps.packages.first()

    @Test
    fun `nothing stored reads as an empty list`() = runBlocking {
        assertEquals(emptySet<String>(), packages())
    }

    @Test
    fun `ticking adds a package and unticking removes it`() = runBlocking {
        apps.set("com.example.game", true)
        apps.set("com.example.other", true)
        assertEquals(setOf("com.example.game", "com.example.other"), packages())
        apps.set("com.example.game", false)
        assertEquals(setOf("com.example.other"), packages())
    }

    @Test
    fun `ticking twice keeps one entry and unticking an absent one is harmless`() = runBlocking {
        apps.set("com.example.game", true)
        apps.set("com.example.game", true)
        apps.set("com.example.absent", false)
        assertEquals(setOf("com.example.game"), packages())
    }

    @Test
    fun `the last untick leaves no key behind`() = runBlocking {
        apps.set("com.example.game", true)
        apps.set("com.example.game", false)
        assertEquals(emptySet<String>(), packages())
        assertEquals(0, store.data.first().asMap().size)
    }

    @Test
    fun `the list outlives the repository that wrote it`() = runBlocking {
        apps.set("com.example.game", true)
        assertEquals(setOf("com.example.game"), ExcludedApps(store).packages.first())
    }
}
