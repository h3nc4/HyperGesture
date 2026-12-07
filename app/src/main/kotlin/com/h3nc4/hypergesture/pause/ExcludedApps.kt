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
import androidx.datastore.preferences.core.stringSetPreferencesKey
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map

class ExcludedApps(private val store: DataStore<Preferences>) {

    val packages: Flow<Set<String>> = store.data.map { it[KEY] ?: emptySet() }.distinctUntilChanged()

    suspend fun set(packageName: String, excluded: Boolean) {
        store.edit { preferences ->
            val current = preferences[KEY] ?: emptySet()
            val updated = if (excluded) current + packageName else current - packageName
            if (updated.isEmpty()) preferences.remove(KEY) else preferences[KEY] = updated
        }
    }

    private companion object {
        val KEY = stringSetPreferencesKey("excluded_apps")
    }
}
