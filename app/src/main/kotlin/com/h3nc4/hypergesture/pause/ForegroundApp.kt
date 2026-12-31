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

/** `accessibility_service_config.xml` asks for no events, so an empty list restores exactly that. */
const val NO_EVENT_TYPES = 0

fun windowEventTypes(watching: Boolean): Int =
    if (watching) AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED else NO_EVENT_TYPES

/** Reads which app came to the front from an event's type, package name and content changes, and from nothing else. */
class ForegroundFilter(
    private val ownPackage: String,
    private val keyboards: () -> Set<String>,
    private val isApp: (String) -> Boolean,
) {

    // Null for the keyboard, the shade, our own windows, and any dialog, toast or pop-up from a package
    // without a launcher or home screen, since none of those replaces the app in front.
    fun foreground(eventType: Int, packageName: CharSequence?): String? {
        if (eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return null
        val name = packageName?.toString()?.takeIf { it.isNotBlank() } ?: return null
        if (name == ownPackage || name == SYSTEM_UI || name in keyboards()) return null
        return name.takeIf(isApp)
    }

    /**
     * Whether the lock screen or the shade has come up, both panes of the system UI. Its other window changes
     * leave the app in front, such as the lock screen going away or the dot that says the camera is in use.
     */
    fun lockScreen(eventType: Int, packageName: CharSequence?, contentChanges: Int): Boolean =
        eventType == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED && packageName?.toString() == SYSTEM_UI &&
            contentChanges and AccessibilityEvent.CONTENT_CHANGE_TYPE_PANE_APPEARED != 0

    private companion object {
        const val SYSTEM_UI = "com.android.systemui"
    }
}

/** The packages of `Settings.Secure.ENABLED_INPUT_METHODS`, stored as `pkg/class;subtype:pkg/class`. */
fun keyboardPackages(enabledInputMethods: String?): Set<String> =
    enabledInputMethods.orEmpty()
        .split(':')
        .map { it.substringBefore(';').substringBefore('/').trim() }
        .filter { it.isNotEmpty() }
        .toSet()

/** Whether the app in front is excluded. It remembers a package only while that package is on the list. */
class AppExclusion {

    private var excluded: Set<String> = emptySet()
    private var front: String? = null

    val watching: Boolean get() = excluded.isNotEmpty()

    val holds: Boolean get() = front != null

    // The app in front stays unknown until the next window change, so a newly listed app holds from then.
    fun exclude(packages: Set<String>) {
        excluded = packages
        if (front !in packages) front = null
    }

    fun moved(packageName: String) {
        front = packageName.takeIf { it in excluded }
    }
}
