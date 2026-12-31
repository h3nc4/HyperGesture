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
import org.junit.Assert.assertNull
import org.junit.Test

class ForegroundFilterTest {

    private val launchable = setOf("com.example.game", "com.example.launcher", "com.h3nc4.hypergesture", "com.ime.keys")
    private val filter = ForegroundFilter(
        ownPackage = "com.h3nc4.hypergesture",
        keyboards = { setOf("com.ime.keys") },
        isApp = { it in launchable },
    )

    private fun stateChange(packageName: CharSequence?) =
        filter.foreground(AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED, packageName)

    @Test
    fun `an app window coming to the front names its package`() {
        assertEquals("com.example.game", stateChange("com.example.game"))
        assertEquals("com.example.launcher", stateChange("com.example.launcher"))
    }

    @Test
    fun `another event type is never a new foreground app`() {
        listOf(
            AccessibilityEvent.TYPE_NOTIFICATION_STATE_CHANGED,
            AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED,
            AccessibilityEvent.TYPE_WINDOWS_CHANGED,
            AccessibilityEvent.TYPE_VIEW_CLICKED,
        ).forEach { assertNull(filter.foreground(it, "com.example.game")) }
    }

    @Test
    fun `the keyboard, the shade and our own windows are ignored`() {
        assertNull(stateChange("com.ime.keys"))
        assertNull(stateChange("com.android.systemui"))
        assertNull(stateChange("com.h3nc4.hypergesture"))
    }

    @Test
    fun `a pop-up from a package without a launcher or home screen is ignored`() {
        assertNull(stateChange("android"))
        assertNull(stateChange("com.android.permissioncontroller"))
    }

    @Test
    fun `an event without a package name is ignored`() {
        assertNull(stateChange(null))
        assertNull(stateChange(""))
        assertNull(stateChange(" "))
    }

    @Test
    fun `the keyboards are read again for each event`() {
        var keyboards = emptySet<String>()
        val switching = ForegroundFilter("com.h3nc4.hypergesture", { keyboards }, { true })
        assertEquals("com.ime.keys", switching.foreground(AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED, "com.ime.keys"))
        keyboards = setOf("com.ime.keys")
        assertNull(switching.foreground(AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED, "com.ime.keys"))
    }

    @Test
    fun `the keyboard packages come from the enabled input methods setting`() {
        assertEquals(
            setOf("com.google.android.inputmethod.latin", "com.example.keys"),
            keyboardPackages(
                "com.google.android.inputmethod.latin/com.android.inputmethod.latin.LatinIME;-921088104" +
                    ":com.example.keys/.Ime",
            ),
        )
    }

    @Test
    fun `a missing or malformed setting names no keyboard`() {
        assertEquals(emptySet<String>(), keyboardPackages(null))
        assertEquals(emptySet<String>(), keyboardPackages(""))
        assertEquals(emptySet<String>(), keyboardPackages("::;1:/.Ime"))
    }

    private fun systemPane(
        packageName: CharSequence?,
        contentChanges: Int = AccessibilityEvent.CONTENT_CHANGE_TYPE_PANE_APPEARED,
        eventType: Int = AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED,
    ) = filter.systemPane(eventType, packageName, contentChanges)

    @Test
    fun `a system UI pane tells when it comes up and when it goes`() {
        assertEquals(true, systemPane("com.android.systemui"))
        assertEquals(false, systemPane("com.android.systemui", AccessibilityEvent.CONTENT_CHANGE_TYPE_PANE_DISAPPEARED))
    }

    @Test
    fun `the camera dot and a new pane title are no change of the pane`() {
        assertNull(systemPane("com.android.systemui", AccessibilityEvent.CONTENT_CHANGE_TYPE_UNDEFINED))
        assertNull(systemPane("com.android.systemui", AccessibilityEvent.CONTENT_CHANGE_TYPE_PANE_TITLE))
    }

    @Test
    fun `no other window or event type is a system UI pane`() {
        assertNull(systemPane("com.example.game"))
        assertNull(systemPane(null))
        assertNull(systemPane("com.android.systemui", eventType = AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED))
    }
}
