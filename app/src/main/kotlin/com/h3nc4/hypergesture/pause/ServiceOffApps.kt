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

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.core.stringSetPreferencesKey
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map

/** Apps that run with the accessibility service switched off, and the app it is off for right now. */
class ServiceOffApps(private val store: DataStore<Preferences>) {

    val packages: Flow<Set<String>> = store.data.map { it[APPS] ?: emptySet() }.distinctUntilChanged()

    suspend fun set(packageName: String, listed: Boolean) {
        store.edit { preferences ->
            val current = preferences[APPS] ?: emptySet()
            val updated = if (listed) current + packageName else current - packageName
            if (updated.isEmpty()) preferences.remove(APPS) else preferences[APPS] = updated
        }
    }

    suspend fun pausedFor(): String? = store.data.first()[PAUSED_FOR]

    suspend fun markPaused(packageName: String?) {
        store.edit { if (packageName == null) it.remove(PAUSED_FOR) else it[PAUSED_FOR] = packageName }
    }

    private companion object {
        val APPS = stringSetPreferencesKey("service_off_apps")
        val PAUSED_FOR = stringPreferencesKey("service_off_for")
    }
}

/** An empty read keeps the pause, since usage events can lag the app coming to the front. */
fun pauseOver(listed: Set<String>, frontPackages: List<String>): Boolean =
    frontPackages.lastOrNull()?.let { it !in listed } ?: false
