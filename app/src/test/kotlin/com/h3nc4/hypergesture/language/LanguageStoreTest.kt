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

package com.h3nc4.hypergesture.language

import com.h3nc4.hypergesture.MemoryDataStore
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class LanguageStoreTest {

    private val store = LanguageStore(MemoryDataStore())

    @Test
    fun `nothing chosen reads as the system language`() = runBlocking {
        assertNull(store.read())
    }

    @Test
    fun `a choice is read back and clearing it returns to the system language`() = runBlocking {
        store.set("pt-BR")
        assertEquals("pt-BR", store.read())
        store.set("ar")
        assertEquals("ar", store.read())
        store.set(null)
        assertNull(store.read())
    }
}
