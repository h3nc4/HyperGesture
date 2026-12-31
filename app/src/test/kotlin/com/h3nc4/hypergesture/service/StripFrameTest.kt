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


package com.h3nc4.hypergesture.service

import android.view.Gravity
import com.h3nc4.hypergesture.gesture.GestureConfiguration
import com.h3nc4.hypergesture.gesture.ScreenEdge
import com.h3nc4.hypergesture.gesture.SidePosition
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class StripFrameTest {

    private val portrait = ScreenGeometry(1080, 2400, 2.625f, 0, 0, 126)

    private val layout = OverlayLayout(bottomYieldsToKeyboard = true, sidesYieldToKeyboard = true)

    private fun frame(
        edge: ScreenEdge,
        keyboardTopPx: Int?,
        geometry: ScreenGeometry = portrait,
        layout: OverlayLayout = this.layout,
    ) = stripFrame(edge, 52, geometry, layout, keyboardTopPx)

    @Test
    fun `without a keyboard the strips keep their full length`() {
        assertEquals(StripFrame(52, 1920, Gravity.START or Gravity.CENTER_VERTICAL), frame(ScreenEdge.LEFT, null))
        assertEquals(StripFrame(52, 1920, Gravity.END or Gravity.CENTER_VERTICAL), frame(ScreenEdge.RIGHT, null))
        assertEquals(StripFrame(972, 178, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL), frame(ScreenEdge.BOTTOM, null))
    }

    @Test
    fun `the side strips sit at the top or the bottom of the edge on request`() {
        val top = OverlayLayout(sidePosition = SidePosition.Top)
        val bottom = OverlayLayout(sidePosition = SidePosition.Bottom)
        assertEquals(StripFrame(52, 1920, Gravity.START or Gravity.TOP), frame(ScreenEdge.LEFT, null, layout = top))
        assertEquals(StripFrame(52, 1920, Gravity.END or Gravity.BOTTOM), frame(ScreenEdge.RIGHT, null, layout = bottom))
        assertEquals(frame(ScreenEdge.BOTTOM, null), frame(ScreenEdge.BOTTOM, null, layout = top))
    }

    @Test
    fun `a keyboard cuts a side strip at the top or the bottom from where that strip starts`() {
        val top = layout.copy(sidePosition = SidePosition.Top)
        val bottom = layout.copy(sidePosition = SidePosition.Bottom)
        assertEquals(StripFrame(52, 1500, Gravity.START or Gravity.TOP, 0), frame(ScreenEdge.LEFT, 1500, layout = top))
        assertEquals(StripFrame(52, 1020, Gravity.END or Gravity.TOP, 480), frame(ScreenEdge.RIGHT, 1500, layout = bottom))
        assertEquals(frame(ScreenEdge.LEFT, null, layout = top), frame(ScreenEdge.LEFT, 2000, layout = top))
    }

    @Test
    fun `each strip takes its own size on top of its inset`() {
        val sizes = GestureConfiguration(leftEdgeWidthDp = 8f, rightEdgeWidthDp = 40f, bottomEdgeHeightDp = 24f)
        val insets = portrait.copy(navLeftPx = 10, navRightPx = 20, navBottomPx = 63, gestureBottomPx = 84)
        fun sized(edge: ScreenEdge, keyboardTopPx: Int? = null) =
            stripFrame(edge, stripThicknessPx(edge, sizes, insets.density), insets, layout, keyboardTopPx)

        assertEquals(10 + 21, sized(ScreenEdge.LEFT).widthPx)
        assertEquals(20 + 105, sized(ScreenEdge.RIGHT).widthPx)
        assertEquals(84 + 63, sized(ScreenEdge.BOTTOM).heightPx)
        assertEquals(63, sized(ScreenEdge.BOTTOM, keyboardTopPx = 1500).heightPx)
    }

    @Test
    fun `a size under one pixel still leaves a strip`() {
        assertEquals(1, stripThicknessPx(ScreenEdge.LEFT, GestureConfiguration(leftEdgeWidthDp = 0.1f), 1f))
    }

    @Test
    fun `the bottom strip rises only the edge height above the navigation inset`() {
        assertEquals(73, stripFrame(ScreenEdge.BOTTOM, 21, portrait.copy(navBottomPx = 52), layout, null).heightPx)
        assertEquals(21, stripFrame(ScreenEdge.BOTTOM, 21, portrait.copy(navBottomPx = 0), layout, null).heightPx)
    }

    @Test
    fun `the bottom strip rises the edge height above a taller system gesture zone`() {
        val gestures = portrait.copy(navBottomPx = 63, gestureBottomPx = 84)
        assertEquals(136, frame(ScreenEdge.BOTTOM, null, gestures).heightPx)
        assertEquals(105, stripFrame(ScreenEdge.BOTTOM, 21, gestures, layout, null).heightPx)
        assertEquals(178, frame(ScreenEdge.BOTTOM, null, portrait.copy(gestureBottomPx = 84)).heightPx)
    }

    @Test
    fun `a keyboard leaves the bottom strip the navigation inset alone`() {
        val gestures = portrait.copy(navBottomPx = 63, gestureBottomPx = 84)
        assertEquals(63, frame(ScreenEdge.BOTTOM, 1500, gestures).heightPx)
    }

    @Test
    fun `a keyboard cuts the side strips off at its top`() {
        assertEquals(StripFrame(52, 1260, Gravity.START or Gravity.TOP, 240), frame(ScreenEdge.LEFT, 1500))
        assertEquals(StripFrame(52, 1260, Gravity.END or Gravity.TOP, 240), frame(ScreenEdge.RIGHT, 1500))
    }

    @Test
    fun `a keyboard below the side strips leaves them whole`() {
        assertEquals(frame(ScreenEdge.LEFT, null), frame(ScreenEdge.LEFT, 2160))
    }

    @Test
    fun `a keyboard over the whole side strip leaves one row`() {
        assertEquals(StripFrame(52, 1, Gravity.END or Gravity.TOP, 240), frame(ScreenEdge.RIGHT, 100))
    }

    @Test
    fun `a keyboard leaves the bottom strip only the navigation bar`() {
        assertEquals(StripFrame(972, 126, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL), frame(ScreenEdge.BOTTOM, 1500))
        assertEquals(1, frame(ScreenEdge.BOTTOM, 1500, portrait.copy(navBottomPx = 0)).heightPx)
    }

    @Test
    fun `the side strip on the navigation bar side keeps the bar's width`() {
        val landscape = ScreenGeometry(2400, 1080, 2.625f, 0, 126, 0)
        assertEquals(StripFrame(178, 324, Gravity.END or Gravity.TOP, 108), frame(ScreenEdge.RIGHT, 432, landscape))
    }

    @Test
    fun `with both switches off a shown keyboard changes no strip`() {
        val keeping = OverlayLayout()
        ScreenEdge.entries.forEach { edge ->
            assertEquals(frame(edge, null, layout = keeping), frame(edge, 1500, layout = keeping))
        }
        assertEquals(StripFrame(972, 178, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL), frame(ScreenEdge.BOTTOM, 1500, layout = keeping))
        assertEquals(StripFrame(52, 1920, Gravity.START or Gravity.CENTER_VERTICAL), frame(ScreenEdge.LEFT, 1500, layout = keeping))
    }

    @Test
    fun `the bottom switch alone steps only the bottom strip aside`() {
        val bottomOnly = OverlayLayout(bottomYieldsToKeyboard = true)
        assertEquals(126, frame(ScreenEdge.BOTTOM, 1500, layout = bottomOnly).heightPx)
        assertEquals(frame(ScreenEdge.LEFT, null, layout = bottomOnly), frame(ScreenEdge.LEFT, 1500, layout = bottomOnly))
        assertEquals(frame(ScreenEdge.RIGHT, null, layout = bottomOnly), frame(ScreenEdge.RIGHT, 1500, layout = bottomOnly))
    }

    @Test
    fun `the side switch alone steps only the side strips aside`() {
        val sidesOnly = OverlayLayout(sidesYieldToKeyboard = true)
        assertEquals(1260, frame(ScreenEdge.LEFT, 1500, layout = sidesOnly).heightPx)
        assertEquals(1260, frame(ScreenEdge.RIGHT, 1500, layout = sidesOnly).heightPx)
        assertEquals(frame(ScreenEdge.BOTTOM, null, layout = sidesOnly), frame(ScreenEdge.BOTTOM, 1500, layout = sidesOnly))
    }

    @Test
    fun `a hidden keyboard leaves every strip whole under every switch`() {
        listOf(false, true).forEach { bottom ->
            listOf(false, true).forEach { sides ->
                val switched = OverlayLayout(bottomYieldsToKeyboard = bottom, sidesYieldToKeyboard = sides)
                assertEquals(1920, frame(ScreenEdge.LEFT, null, layout = switched).heightPx)
                assertEquals(178, frame(ScreenEdge.BOTTOM, null, layout = switched).heightPx)
            }
        }
    }

    @Test
    fun `only a shown keyboard with a height has a top`() {
        assertEquals(1500, keyboardTop(visible = true, bottomInsetPx = 900, heightPx = 2400))
        assertNull(keyboardTop(visible = false, bottomInsetPx = 900, heightPx = 2400))
        assertNull(keyboardTop(visible = true, bottomInsetPx = 0, heightPx = 2400))
    }
}
