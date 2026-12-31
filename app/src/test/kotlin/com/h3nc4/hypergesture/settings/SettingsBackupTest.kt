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

package com.h3nc4.hypergesture.settings

import com.h3nc4.hypergesture.gesture.GestureConfiguration
import com.h3nc4.hypergesture.gesture.SidePosition
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class SettingsBackupTest {

    @Test
    fun `a round trip keeps every setting`() {
        val original = GestureConfiguration(
            leftEdgeWidthDp = 30f,
            rightEdgeWidthDp = 12f,
            bottomEdgeHeightDp = 44f,
            sideMinimumSwipeDistanceDp = 40f,
            bottomMinimumSwipeDistanceDp = 15f,
            maximumArmDurationMs = 1500L,
            recentsHoldMs = 200L,
            holdStillnessDp = 20f,
            offAxisToleranceRatio = 0.8f,
            appSwitchEnabled = true,
            leftEdgeBackEnabled = false,
            rightEdgeBackEnabled = false,
            hapticFeedbackEnabled = false,
            landscapeConfirmEnabled = false,
            pauseInLandscape = true,
            bottomYieldsToKeyboard = true,
            sidesYieldToKeyboard = true,
            sidePosition = SidePosition.Bottom,
            circleToSearchEnabled = true,
            circleToSearchFollowsSystemTiming = false,
            circleToSearchHoldMs = 900L,
        )

        val decoded = SettingsBackup.decode(SettingsBackup.encode(original))

        assertNotNull(decoded)
        assertEquals(original, decoded!!.configuration)
        assertEquals(0, decoded.ignored)
    }

    @Test
    fun `an older file's one width applies to all three edges`() {
        val decoded = SettingsBackup.decode("format=1\nedge_width_dp=30.0\n")!!

        val expected = GestureConfiguration(leftEdgeWidthDp = 30f, rightEdgeWidthDp = 30f, bottomEdgeHeightDp = 30f)
        assertEquals(expected, decoded.configuration)
        assertEquals(0, decoded.ignored)
    }

    @Test
    fun `an export holds the three edge sizes and no shared width`() {
        val lines = SettingsBackup.encode(
            GestureConfiguration(leftEdgeWidthDp = 30f, rightEdgeWidthDp = 12f, bottomEdgeHeightDp = 44f),
        ).lines()

        assertTrue(lines.containsAll(listOf("left_edge_width_dp=30.0", "right_edge_width_dp=12.0", "bottom_edge_height_dp=44.0")))
        assertFalse(lines.any { it.startsWith("edge_width_dp") })
    }

    @Test
    fun `text that is not a settings file is refused`() {
        assertNull(SettingsBackup.decode("hello world"))
        assertNull(SettingsBackup.decode(""))
        assertNull(SettingsBackup.decode("edge_width_dp=30.0"))
    }

    @Test
    fun `a value out of range is skipped and counted, the rest still applies`() {
        val decoded = SettingsBackup.decode("format=1\nedge_width_dp=9999\nrecents_hold_ms=200\nleft_edge_back_enabled=false\n")!!

        val defaults = GestureConfiguration()
        assertEquals(defaults.leftEdgeWidthDp, decoded.configuration.leftEdgeWidthDp, 0f)
        assertEquals(defaults.rightEdgeWidthDp, decoded.configuration.rightEdgeWidthDp, 0f)
        assertEquals(defaults.bottomEdgeHeightDp, decoded.configuration.bottomEdgeHeightDp, 0f)
        assertEquals(200L, decoded.configuration.recentsHoldMs)
        assertEquals(false, decoded.configuration.leftEdgeBackEnabled)
        assertEquals(1, decoded.ignored)
    }

    @Test
    fun `garbage values and non finite numbers are skipped`() {
        val decoded = SettingsBackup.decode(
            "format=1\nedge_width_dp=NaN\nside_minimum_swipe_distance_dp=abc\n" +
                "haptic_feedback_enabled=maybe\ncircle_to_search_hold_ms=1.5\n",
        )!!

        assertEquals(GestureConfiguration(), decoded.configuration)
        assertEquals(4, decoded.ignored)
    }

    @Test
    fun `a side position that is not one of the three is skipped and counted`() {
        val decoded = SettingsBackup.decode("format=1\nside_position=Sideways\n")!!

        assertEquals(GestureConfiguration().sidePosition, decoded.configuration.sidePosition)
        assertEquals(1, decoded.ignored)
    }

    @Test
    fun `unknown keys are ignored without being counted as errors`() {
        val decoded = SettingsBackup.decode("format=1\nfuture_setting=1\n")!!

        assertEquals(GestureConfiguration(), decoded.configuration)
        assertEquals(0, decoded.ignored)
    }
}
