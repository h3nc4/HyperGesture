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

package com.h3nc4.hypergesture.ui

/** Read by the e2e suites as resource ids, so renaming one breaks a suite. */
internal object TestTags {
    const val NAV_BACK = "nav_back"
    const val SERVICE_STATUS = "service_status"
    const val SCREEN_SETUP = "screen_setup"
    const val ROW_SETUP = "row_setup"
    const val ROW_APP_SWITCHING = "row_app_switching"
    const val ROW_CIRCLE_TO_SEARCH = "row_circle_to_search"
    const val ROW_UPDATES = "row_updates"
    const val ROW_GESTURE_SETTINGS = "row_gesture_settings"
    const val ROW_EXCLUDED_APPS = "row_excluded_apps"
    const val ROW_SERVICE_OFF_APPS = "row_service_off_apps"
    const val ROW_TROUBLESHOOTING = "row_troubleshooting"
    const val ROW_ABOUT = "row_about"
    const val SWITCH_APP_SWITCH = "switch_app_switch"
    const val SWITCH_CIRCLE_TO_SEARCH = "switch_circle_to_search"
    const val SWITCH_LANDSCAPE_CONFIRM = "switch_landscape_confirm"
    const val SWITCH_PAUSE_IN_LANDSCAPE = "switch_pause_in_landscape"
    const val SWITCH_BOTTOM_EDGE = "switch_bottom_edge"
    const val SLIDER_LEFT_EDGE_WIDTH = "slider_left_edge_width"
    const val SLIDER_RIGHT_EDGE_WIDTH = "slider_right_edge_width"
    const val SLIDER_BOTTOM_EDGE_HEIGHT = "slider_bottom_edge_height"
    const val SWITCH_BOTTOM_YIELDS_TO_KEYBOARD = "switch_bottom_yields_to_keyboard"
    const val SWITCH_SIDES_YIELD_TO_KEYBOARD = "switch_sides_yield_to_keyboard"
    const val SWITCH_RESTORE_SERVICE = "switch_restore_service"
    const val USAGE_ACCESS = "usage_access"
    const val DIAG_CIRCLE_TO_SEARCH_FAILURE = "diag_circle_to_search_failure"
    const val DIAG_STUCK_STREAM = "diag_stuck_stream"
    const val SCREEN_UPDATES = "screen_updates"
    const val SWITCH_UPDATE_CHECK = "switch_update_check"
    const val SWITCH_UPDATE_NOTIFY = "switch_update_notify"
    const val UPDATE_STATUS = "update_status"
    const val UPDATE_CHECK_NOW = "update_check_now"
    const val UPDATE_INSTALL = "update_install"
    const val UPDATE_ALLOW_INSTALLS = "update_allow_installs"
    const val SWITCH_KEEP_NAVIGATION = "switch_keep_navigation"
    const val KEEP_NAVIGATION_GRANT = "keep_navigation_grant"
    const val GRANT_STATE = "grant_state"
    const val EXCLUDED_APPS_SEARCH = "excluded_apps_search"
    const val LANGUAGE_BUTTON = "language_button"
    const val LANGUAGE_MENU = "language_menu"

    /** Each language's menu entry adds its tag to it, language_option_pt-BR, and system for the system's own. */
    const val LANGUAGE_OPTION = "language_option_"

    fun languageOption(tag: String?): String = LANGUAGE_OPTION + (tag ?: "system")

    /** Each app's row on Apps without gestures adds its package name to it. */
    const val EXCLUDED_APP = "excluded_app_"
    const val SERVICE_OFF_SEARCH = "service_off_search"
    const val SERVICE_OFF_APP = "service_off_app_"

    /** The step's I did it and Undo buttons add _confirm and _undo to it. */
    const val STEP_RECENTS_LOCK = "step_recents_lock"
}
