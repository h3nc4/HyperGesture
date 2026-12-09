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

import java.text.Collator
import java.util.Locale

/** One entry of the picker. A null [tag] means follow the system. */
internal data class LanguageOption(val tag: String?, val label: String)

/** The locales of res/xml/locales_config.xml, which a test keeps in step with that file. */
internal object Languages {
    val tags: List<String> = listOf(
        "en", "ar", "bn", "cs", "de", "es", "fr", "he", "hi", "id", "it", "ja",
        "nl", "pl", "pt-BR", "ro", "ru", "th", "tr", "uk", "ur", "vi", "zh-CN",
    )

    /** The language in its own tongue, so a reader who cannot read the screen still finds theirs. */
    fun nativeName(tag: String): String {
        val locale = Locale.forLanguageTag(tag)
        val name = locale.getDisplayName(locale)
        return name.take(1).uppercase(locale) + name.drop(1)
    }

    /** The system entry first, then every language by its native name. */
    fun options(systemLabel: String): List<LanguageOption> {
        val collator = Collator.getInstance(Locale.ROOT)
        val sorted = tags.map { LanguageOption(it, nativeName(it)) }.sortedWith { a, b -> collator.compare(a.label, b.label) }
        return listOf(LanguageOption(null, systemLabel)) + sorted
    }

    /** The listed tag a system-chosen language tag stands for, or null when none does. */
    fun match(requested: String?): String? {
        if (requested.isNullOrBlank()) return null
        val locale = Locale.forLanguageTag(requested)
        return tags.firstOrNull { Locale.forLanguageTag(it) == locale }
            ?: tags.firstOrNull { Locale.forLanguageTag(it).language == locale.language }
    }
}
