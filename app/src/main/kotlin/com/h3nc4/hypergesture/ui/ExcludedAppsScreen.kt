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

import android.content.Context
import android.content.Intent
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.Checkbox
import androidx.compose.material3.ListItem
import androidx.compose.material3.ListItemDefaults
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.core.graphics.drawable.toBitmap
import com.h3nc4.hypergesture.R
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

private class LaunchableApps(val choices: List<AppChoice>, val icons: Map<String, ImageBitmap>)

@Composable
internal fun ExcludedAppsScreen(model: AppModel) {
    AppPicker(
        body = stringResource(R.string.excluded_apps_body),
        selected = model.excludedApps,
        searchTag = TestTags.EXCLUDED_APPS_SEARCH,
        rowTag = TestTags.EXCLUDED_APP,
        onToggle = model::setExcluded,
    )
}

@Composable
internal fun AppPicker(
    body: String,
    selected: Set<String>,
    searchTag: String,
    rowTag: String,
    onToggle: (String, Boolean) -> Unit,
) {
    val context = LocalContext.current
    val apps by produceState<LaunchableApps?>(null) {
        value = withContext(Dispatchers.IO) { launchableApps(context) }
    }
    var query by rememberSaveable { mutableStateOf("") }
    FootNote(body)
    OutlinedTextField(
        value = query,
        onValueChange = { query = it },
        label = { Text(stringResource(R.string.excluded_apps_search)) },
        singleLine = true,
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp)
            .testTag(searchTag),
    )
    val loaded = apps ?: return
    val shown = loaded.choices.matching(query)
    if (shown.isEmpty()) FootNote(stringResource(R.string.excluded_apps_no_match))
    shown.forEach { app ->
        val checked = app.packageName in selected
        ListItem(
            headlineContent = { Text(app.label) },
            leadingContent = {
                Box(Modifier.size(ICON_DP.dp)) {
                    loaded.icons[app.packageName]?.let { Image(it, contentDescription = null) }
                }
            },
            trailingContent = { Checkbox(checked = checked, onCheckedChange = null) },
            colors = ListItemDefaults.colors(containerColor = Color.Transparent),
            modifier = Modifier
                .testTag(rowTag + app.packageName)
                .toggleable(value = checked, role = Role.Checkbox) { onToggle(app.packageName, it) },
        )
    }
}

@Composable
internal fun excludedAppsSummary(count: Int): String =
    if (count == 0) {
        stringResource(R.string.excluded_apps_none)
    } else {
        pluralStringResource(R.plurals.excluded_apps_summary, count, count)
    }

// Launcher apps only, which the manifest's queries element makes visible without QUERY_ALL_PACKAGES.
private fun launchableApps(context: Context): LaunchableApps {
    val pm = context.packageManager
    val found = pm.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
    val choices = appChoices(
        found.map { AppChoice(it.activityInfo.packageName, it.loadLabel(pm).toString()) },
        context.packageName,
    )
    val sizePx = (ICON_DP * context.resources.displayMetrics.density).toInt()
    val icons = found.mapNotNull { info ->
        runCatching { info.loadIcon(pm).toBitmap(sizePx, sizePx).asImageBitmap() }.getOrNull()
            ?.let { info.activityInfo.packageName to it }
    }.toMap()
    return LaunchableApps(choices, icons)
}

private const val ICON_DP = 40
