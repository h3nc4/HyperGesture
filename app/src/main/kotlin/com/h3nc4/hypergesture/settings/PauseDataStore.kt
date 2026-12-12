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


package com.h3nc4.hypergesture.settings

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import com.h3nc4.hypergesture.pause.ExcludedApps
import com.h3nc4.hypergesture.pause.ManualPause
import com.h3nc4.hypergesture.pause.ServiceOffApps

private val Context.pauseDataStore: DataStore<Preferences> by resettingPreferencesDataStore("pause")

val Context.manualPause: ManualPause
    get() = ManualPause(pauseDataStore)

// The pause file is left out of every backup. The list stays on the phone.
val Context.excludedApps: ExcludedApps
    get() = ExcludedApps(pauseDataStore)

val Context.serviceOffApps: ServiceOffApps
    get() = ServiceOffApps(pauseDataStore)
