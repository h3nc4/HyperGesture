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

import android.app.Activity
import androidx.compose.foundation.layout.Box
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.testTagsAsResourceId
import com.h3nc4.hypergesture.R
import com.h3nc4.hypergesture.language.AppLanguage
import com.h3nc4.hypergesture.language.LanguageOption
import com.h3nc4.hypergesture.language.Languages

/** The top bar's language button, which applies a pick to the activity behind it. */
@Composable
internal fun LanguageButton() {
    val context = LocalContext.current
    val systemDefault = stringResource(R.string.language_system_default)
    val options = remember(systemDefault) { Languages.options(systemDefault) }
    val activity = context as? Activity
    LanguageMenu(options, AppLanguage.current(context)) { tag -> activity?.let { AppLanguage.choose(it, tag) } }
}

/** An icon button that opens a menu of every language, which grows from the end edge so it stays on screen. */
@Composable
internal fun LanguageMenu(options: List<LanguageOption>, selected: String?, onSelect: (String?) -> Unit) {
    var open by remember { mutableStateOf(false) }
    Box {
        IconButton(onClick = { open = true }, modifier = Modifier.testTag(TestTags.LANGUAGE_BUTTON)) {
            Icon(painterResource(R.drawable.ic_language), contentDescription = stringResource(R.string.label_language))
        }
        // The menu is a window of its own, so it needs its own switch for tags to become resource ids.
        DropdownMenu(
            expanded = open,
            onDismissRequest = { open = false },
            modifier = Modifier
                .testTag(TestTags.LANGUAGE_MENU)
                .semantics { testTagsAsResourceId = true },
        ) {
            options.forEach { option ->
                DropdownMenuItem(
                    text = { Text(option.label) },
                    onClick = {
                        open = false
                        if (option.tag != selected) onSelect(option.tag)
                    },
                    modifier = Modifier
                        .testTag(TestTags.languageOption(option.tag))
                        .semantics { this.selected = option.tag == selected },
                )
            }
        }
    }
}
