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

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class PalmTouchTest {

    private fun pxOf(millimetres: Float, dotsPerInch: Float) = millimetres * dotsPerInch / 25.4f

    @Test
    fun `a finger is not a palm`() {
        assertFalse(isPalm(pxOf(10f, 400f), 400f))
        assertFalse(isPalm(pxOf(19f, 400f), 400f))
    }

    @Test
    fun `a touch wider than 20 mm is a palm`() {
        assertTrue(isPalm(pxOf(21f, 400f), 400f))
        assertTrue(isPalm(pxOf(30f, 400f), 400f))
    }

    @Test
    fun `the limit follows the screen density`() {
        assertTrue(isPalm(250f, 260f))
        assertFalse(isPalm(250f, 520f))
    }

    @Test
    fun `a touch without a size is not a palm`() {
        assertFalse(isPalm(0f, 400f))
    }
}
