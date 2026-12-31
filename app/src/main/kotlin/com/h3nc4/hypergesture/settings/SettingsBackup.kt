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
import com.h3nc4.hypergesture.gesture.SettingsLimits
import com.h3nc4.hypergesture.gesture.SidePosition
import java.io.StringReader
import java.io.StringWriter
import java.util.Properties

/** The gesture settings as a `key=value` text file, never the apps without gestures or anything about the device. */
object SettingsBackup {

    const val FILE_NAME = "hypergesture-settings.txt"
    const val MIME_TYPE = "text/plain"

    private const val FORMAT_KEY = "format"
    private const val FORMAT = "1"

    /** [ignored] counts lines present in the file that were unknown or out of range. */
    data class Decoded(val configuration: GestureConfiguration, val ignored: Int)

    fun encode(configuration: GestureConfiguration): String {
        val properties = Properties()
        properties[FORMAT_KEY] = FORMAT
        properties["left_edge_width_dp"] = configuration.leftEdgeWidthDp.toString()
        properties["right_edge_width_dp"] = configuration.rightEdgeWidthDp.toString()
        properties["bottom_edge_height_dp"] = configuration.bottomEdgeHeightDp.toString()
        properties["side_minimum_swipe_distance_dp"] = configuration.sideMinimumSwipeDistanceDp.toString()
        properties["bottom_minimum_swipe_distance_dp"] = configuration.bottomMinimumSwipeDistanceDp.toString()
        properties["maximum_arm_duration_ms"] = configuration.maximumArmDurationMs.toString()
        properties["recents_hold_ms"] = configuration.recentsHoldMs.toString()
        properties["hold_stillness_dp"] = configuration.holdStillnessDp.toString()
        properties["off_axis_tolerance_ratio"] = configuration.offAxisToleranceRatio.toString()
        properties["app_switch_enabled"] = configuration.appSwitchEnabled.toString()
        properties["left_edge_back_enabled"] = configuration.leftEdgeBackEnabled.toString()
        properties["right_edge_back_enabled"] = configuration.rightEdgeBackEnabled.toString()
        properties["haptic_feedback_enabled"] = configuration.hapticFeedbackEnabled.toString()
        properties["landscape_confirm_enabled"] = configuration.landscapeConfirmEnabled.toString()
        properties["pause_in_landscape"] = configuration.pauseInLandscape.toString()
        properties["bottom_yields_to_keyboard"] = configuration.bottomYieldsToKeyboard.toString()
        properties["sides_yield_to_keyboard"] = configuration.sidesYieldToKeyboard.toString()
        properties["side_position"] = configuration.sidePosition.name
        properties["circle_to_search_enabled"] = configuration.circleToSearchEnabled.toString()
        properties["circle_to_search_hold_ms"] = configuration.circleToSearchHoldMs.toString()
        properties["circle_to_search_follows_system_timing"] =
            configuration.circleToSearchFollowsSystemTiming.toString()
        val writer = StringWriter()
        properties.store(writer, "HyperGesture settings")
        return writer.toString()
    }

    /** Null when the text is no settings file. A bad line is skipped and counted, and the rest applies over the defaults. */
    fun decode(text: String): Decoded? {
        val properties = Properties()
        val loaded = runCatching { properties.load(StringReader(text)) }.isSuccess
        if (!loaded || properties.getProperty(FORMAT_KEY) != FORMAT) return null

        var ignored = 0
        var result = GestureConfiguration()
        fun <T> read(key: String, parse: (String) -> T?, apply: (T) -> Unit) {
            val raw = properties.getProperty(key) ?: return
            val value = parse(raw)
            if (value == null) ignored++ else apply(value)
        }
        fun float(range: ClosedFloatingPointRange<Float>) = { raw: String ->
            raw.toFloatOrNull()?.takeIf { it.isFinite() && it in range }
        }
        fun long(range: LongRange) = { raw: String -> raw.toLongOrNull()?.takeIf { it in range } }
        val boolean = { raw: String ->
            when (raw) {
                "true" -> true
                "false" -> false
                else -> null
            }
        }

        // Older exports have one width for all three edges.
        read("edge_width_dp", float(SettingsLimits.EDGE_SIZE_DP)) {
            result = result.copy(leftEdgeWidthDp = it, rightEdgeWidthDp = it, bottomEdgeHeightDp = it)
        }
        read("left_edge_width_dp", float(SettingsLimits.EDGE_SIZE_DP)) { result = result.copy(leftEdgeWidthDp = it) }
        read("right_edge_width_dp", float(SettingsLimits.EDGE_SIZE_DP)) { result = result.copy(rightEdgeWidthDp = it) }
        read("bottom_edge_height_dp", float(SettingsLimits.EDGE_SIZE_DP)) {
            result = result.copy(bottomEdgeHeightDp = it)
        }
        read("side_minimum_swipe_distance_dp", float(SettingsLimits.SIDE_DISTANCE_DP)) {
            result = result.copy(sideMinimumSwipeDistanceDp = it)
        }
        read("bottom_minimum_swipe_distance_dp", float(SettingsLimits.BOTTOM_DISTANCE_DP)) {
            result = result.copy(bottomMinimumSwipeDistanceDp = it)
        }
        read("maximum_arm_duration_ms", long(SettingsLimits.MAX_ARM_DURATION_MS)) {
            result = result.copy(maximumArmDurationMs = it)
        }
        read("recents_hold_ms", long(SettingsLimits.RECENTS_HOLD_MS)) { result = result.copy(recentsHoldMs = it) }
        read("hold_stillness_dp", float(SettingsLimits.HOLD_STILLNESS_DP)) {
            result = result.copy(holdStillnessDp = it)
        }
        read("off_axis_tolerance_ratio", float(SettingsLimits.OFF_AXIS_TOLERANCE)) {
            result = result.copy(offAxisToleranceRatio = it)
        }
        read("app_switch_enabled", boolean) { result = result.copy(appSwitchEnabled = it) }
        read("left_edge_back_enabled", boolean) { result = result.copy(leftEdgeBackEnabled = it) }
        read("right_edge_back_enabled", boolean) { result = result.copy(rightEdgeBackEnabled = it) }
        read("haptic_feedback_enabled", boolean) { result = result.copy(hapticFeedbackEnabled = it) }
        read("landscape_confirm_enabled", boolean) { result = result.copy(landscapeConfirmEnabled = it) }
        read("pause_in_landscape", boolean) { result = result.copy(pauseInLandscape = it) }
        read("bottom_yields_to_keyboard", boolean) { result = result.copy(bottomYieldsToKeyboard = it) }
        read("sides_yield_to_keyboard", boolean) { result = result.copy(sidesYieldToKeyboard = it) }
        read("side_position", { raw -> SidePosition.entries.firstOrNull { it.name == raw } }) {
            result = result.copy(sidePosition = it)
        }
        read("circle_to_search_enabled", boolean) { result = result.copy(circleToSearchEnabled = it) }
        read("circle_to_search_hold_ms", long(SettingsLimits.CIRCLE_TO_SEARCH_HOLD_MS)) {
            result = result.copy(circleToSearchHoldMs = it)
        }
        read("circle_to_search_follows_system_timing", boolean) {
            result = result.copy(circleToSearchFollowsSystemTiming = it)
        }
        return Decoded(result, ignored)
    }
}
