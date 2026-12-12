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

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import com.h3nc4.hypergesture.R

@Composable
internal fun ServiceOffAppsScreen(model: AppModel) {
    val context = LocalContext.current
    if (!model.serviceOffGranted) {
        FootNote(stringResource(R.string.service_off_needs_grants))
        AdbGrants { readServiceOffGrants(context) }
    }
    AppPicker(
        body = stringResource(R.string.service_off_apps_body),
        selected = model.serviceOffApps,
        searchTag = TestTags.SERVICE_OFF_SEARCH,
        rowTag = TestTags.SERVICE_OFF_APP,
        onToggle = model::setServiceOff,
    )
}

@Composable
internal fun serviceOffAppsSummary(count: Int): String =
    if (count == 0) {
        stringResource(R.string.excluded_apps_none)
    } else {
        pluralStringResource(R.plurals.excluded_apps_summary, count, count)
    }
