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

package com.h3nc4.hypergesture.setup

import com.h3nc4.hypergesture.MemoryDataStore
import com.h3nc4.hypergesture.navigation.KeptSetting
import com.h3nc4.hypergesture.navigation.SettingsAccess
import com.h3nc4.hypergesture.pause.ServiceOffApps
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class ServiceOffPauseTest {

    private class FakeSettings(override var granted: Boolean = true) : SettingsAccess {
        val values = mutableMapOf<String, String?>()
        var failServiceListWrites = false

        override fun read(setting: KeptSetting) = values[setting.key]

        override fun write(setting: KeptSetting) {
            check(!(failServiceListWrites && setting.key == "enabled_accessibility_services")) { "denied" }
            values[setting.key] = setting.value
        }
    }

    private val settings = FakeSettings().apply {
        values["enabled_accessibility_services"] = "com.other/.Reader:com.h3nc4.hypergesture/com.h3nc4.Service"
    }
    private val apps = ServiceOffApps(MemoryDataStore())
    private val pause = ServiceOffPause(settings, apps, "com.h3nc4.hypergesture", "com.h3nc4.Service")

    private val services get() = settings.values["enabled_accessibility_services"]

    @Test
    fun `begin takes only this service out and records the app`() = runBlocking {
        pause.begin("com.bank") { true }
        assertEquals("com.other/.Reader", services)
        assertEquals("com.bank", apps.pausedFor())
        assertFalse(pause.listed())
    }

    @Test
    fun `end puts the service back beside the others and clears the marker`() = runBlocking {
        pause.begin("com.bank") { true }
        pause.end()
        assertEquals("com.other/.Reader:com.h3nc4.hypergesture/com.h3nc4.Service", services)
        assertEquals("1", settings.values["accessibility_enabled"])
        assertNull(apps.pausedFor())
        assertTrue(pause.listed())
    }

    @Test
    fun `end with no pause writes nothing`() = runBlocking {
        val before = services
        pause.end()
        assertEquals(before, services)
    }

    @Test
    fun `a watcher that cannot start leaves the service on`() = runBlocking {
        pause.begin("com.bank") { false }
        assertTrue(pause.listed())
        assertNull(apps.pausedFor())
    }

    @Test
    fun `without the grant nothing changes`() = runBlocking {
        settings.granted = false
        pause.begin("com.bank") { true }
        assertTrue(pause.listed())
        assertNull(apps.pausedFor())
    }

    @Test
    fun `a removal that fails after the watcher started puts the service back`() = runBlocking {
        settings.failServiceListWrites = true
        var started = false
        pause.begin("com.bank") { started = true; true }
        assertTrue(started)
        assertNull(apps.pausedFor())
        assertTrue(pause.listed())
    }

    @Test
    fun `begin drops blank entries and tolerates an empty list`() = runBlocking {
        settings.values["enabled_accessibility_services"] = ":com.other/.Reader::com.h3nc4.hypergesture/com.h3nc4.Service:"
        pause.begin("com.bank") { true }
        assertEquals("com.other/.Reader", services)
        pause.end()
        settings.values["enabled_accessibility_services"] = null
        pause.begin("com.bank") { true }
        assertEquals("", services)
    }
}
