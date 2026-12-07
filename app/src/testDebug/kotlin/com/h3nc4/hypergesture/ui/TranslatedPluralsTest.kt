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
import android.content.res.Configuration
import com.h3nc4.hypergesture.R
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import java.util.Locale

@RunWith(RobolectricTestRunner::class)
class TranslatedPluralsTest {

    private val tags = listOf(
        "en", "ar", "bn", "cs", "de", "es", "fr", "hi", "in", "it", "iw", "ja",
        "nl", "pl", "pt", "ro", "ru", "th", "tr", "uk", "ur", "vi", "zh-CN",
    )

    private fun localized(tag: String): Pair<Context, Locale> {
        val locale = Locale.forLanguageTag(tag)
        val base: Context = RuntimeEnvironment.getApplication()
        val configuration = Configuration(base.resources.configuration).apply { setLocale(locale) }
        return base.createConfigurationContext(configuration) to locale
    }

    // Totals up to 30 reach every plural category these languages use, Arabic's many and Romanian's other included.
    @Test
    fun `the setup count formats in every language and shows both numbers`() {
        val problems = tags.flatMap { tag ->
            val (context, locale) = localized(tag)
            (1..30).mapNotNull { total ->
                val done = total / 2
                val numbers = listOf(done, total).map { String.format(locale, "%d", it) }
                runCatching { context.resources.getQuantityString(R.plurals.setup_progress, total, done, total) }
                    .fold(
                        { text ->
                            val broken = !numbers.all(text::contains) || numbers.joinToString("") in text
                            "$tag $done of $total reads '$text'".takeIf { broken }
                        },
                        { "$tag $done of $total throws $it" },
                    )
            }.take(1)
        }
        assertEquals(emptyList<String>(), problems)
    }

    @Test
    fun `the other plurals format in every language`() {
        val problems = tags.flatMap { tag ->
            val (context, _) = localized(tag)
            (0..30).mapNotNull { count ->
                runCatching {
                    context.resources.getQuantityString(R.plurals.setup_recommended_left, count, count)
                    context.resources.getQuantityString(R.plurals.excluded_apps_summary, count, count)
                }.exceptionOrNull()?.let { "$tag $count throws $it" }
            }.take(1)
        }
        assertEquals(emptyList<String>(), problems)
    }
}
