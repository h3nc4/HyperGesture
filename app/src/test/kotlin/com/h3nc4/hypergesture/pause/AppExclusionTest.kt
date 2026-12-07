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

import android.view.accessibility.AccessibilityEvent
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AppExclusionTest {

    private val exclusion = AppExclusion()

    @Test
    fun `an empty list watches nothing and never holds`() {
        assertFalse(exclusion.watching)
        exclusion.moved("com.example.game")
        assertFalse(exclusion.holds)
    }

    @Test
    fun `an excluded app in front holds and another app clears`() {
        exclusion.exclude(setOf("com.example.game"))
        assertTrue(exclusion.watching)
        exclusion.moved("com.example.game")
        assertTrue(exclusion.holds)
        exclusion.moved("com.example.launcher")
        assertFalse(exclusion.holds)
    }

    @Test
    fun `a newly listed app holds only from its next window change`() {
        exclusion.exclude(setOf("com.example.game"))
        exclusion.moved("com.example.other")
        exclusion.exclude(setOf("com.example.game", "com.example.other"))
        assertFalse(exclusion.holds)
        exclusion.moved("com.example.other")
        assertTrue(exclusion.holds)
    }

    @Test
    fun `taking the app in front off the list clears the hold`() {
        exclusion.exclude(setOf("com.example.game", "com.example.other"))
        exclusion.moved("com.example.game")
        exclusion.exclude(setOf("com.example.other"))
        assertFalse(exclusion.holds)
        exclusion.exclude(setOf("com.example.game", "com.example.other"))
        assertFalse(exclusion.holds)
    }

    @Test
    fun `editing the rest of the list keeps the hold`() {
        exclusion.exclude(setOf("com.example.game"))
        exclusion.moved("com.example.game")
        exclusion.exclude(setOf("com.example.game", "com.example.other"))
        assertTrue(exclusion.holds)
    }

    @Test
    fun `emptying the list stops watching and clears the hold`() {
        exclusion.exclude(setOf("com.example.game"))
        exclusion.moved("com.example.game")
        exclusion.exclude(emptySet())
        assertFalse(exclusion.watching)
        assertFalse(exclusion.holds)
    }

    @Test
    fun `window changes are subscribed to only while watching`() {
        assertEquals(AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED, windowEventTypes(watching = true))
        assertEquals(0, windowEventTypes(watching = false))
        assertEquals(NO_EVENT_TYPES, windowEventTypes(watching = false))
    }

    @Test
    fun `the subscription follows the list`() {
        exclusion.exclude(setOf("com.example.game"))
        assertEquals(AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED, windowEventTypes(exclusion.watching))
        exclusion.exclude(emptySet())
        assertEquals(NO_EVENT_TYPES, windowEventTypes(exclusion.watching))
    }
}
