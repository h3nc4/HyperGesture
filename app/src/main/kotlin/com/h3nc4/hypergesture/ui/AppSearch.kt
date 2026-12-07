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

import java.text.Collator
import java.text.Normalizer
import java.util.Locale

/** One row of the picker. An app with several launcher icons is listed once. */
internal data class AppChoice(val packageName: String, val label: String)

// Primary strength, so case and accents never split Câmera from Camera.
internal fun appChoices(found: List<AppChoice>, ownPackage: String, locale: Locale = Locale.getDefault()): List<AppChoice> {
    val collator = Collator.getInstance(locale).apply { strength = Collator.PRIMARY }
    return found.filter { it.packageName != ownPackage }
        .distinctBy { it.packageName }
        .sortedWith(compareBy(collator, AppChoice::label).thenBy { it.packageName })
}

internal fun List<AppChoice>.matching(query: String): List<AppChoice> {
    val wanted = folded(query.trim())
    if (wanted.isEmpty()) return this
    return filter { folded(it.label).contains(wanted) || folded(it.packageName).contains(wanted) }
}

private val marks = Regex("\\p{Mn}+")

private fun folded(text: String): String =
    marks.replace(Normalizer.normalize(text, Normalizer.Form.NFD), "").lowercase(Locale.ROOT)
