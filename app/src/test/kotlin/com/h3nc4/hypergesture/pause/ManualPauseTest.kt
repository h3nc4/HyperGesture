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
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ManualPauseTest {

    private val store = MemoryDataStore()
    private val pause = ManualPause(store)

    private suspend fun on() = pause.on.first()

    @Test
    fun `nothing stored reads as not paused`() = runBlocking {
        assertFalse(on())
    }

    @Test
    fun `a toggle pauses and a second one resumes`() = runBlocking {
        pause.toggle()
        assertTrue(on())
        pause.toggle()
        assertFalse(on())
    }

    @Test
    fun `a pause outlives the repository that wrote it`() = runBlocking {
        pause.toggle()
        assertTrue(ManualPause(store).on.first())
    }

    @Test
    fun `clearing ends a pause and is harmless without one`() = runBlocking {
        pause.clear()
        assertFalse(on())
        pause.toggle()
        pause.clear()
        assertFalse(on())
    }

    @Test
    fun `two quick toggles cancel out`() = runBlocking {
        listOf(async { pause.toggle() }, async { pause.toggle() }).awaitAll()
        assertFalse(on())
    }
}
