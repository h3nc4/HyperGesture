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

package com.h3nc4.hypergesture.language

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map

/** The chosen language tag, absent while the app follows the system. Read only below Android 13. */
internal class LanguageStore(private val store: DataStore<Preferences>) {

    val tag: Flow<String?> = store.data.map { it[TAG] }

    suspend fun read(): String? = tag.first()

    suspend fun set(tag: String?) {
        store.edit { if (tag == null) it.remove(TAG) else it[TAG] = tag }
    }

    private companion object {
        val TAG = stringPreferencesKey("language_tag")
    }
}
