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

import androidx.compose.ui.test.assert
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.v2.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import com.h3nc4.hypergesture.language.Languages
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class LanguageRowTest {

    @get:Rule
    val compose = createComposeRule()

    private val options = Languages.options("System default")

    @Test
    fun `the row names the chosen language`() {
        compose.setContent { LanguageRow(options, "pt-BR") {} }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).assert(hasText("Português (Brasil)"))
    }

    @Test
    fun `the row names the system choice when none is made`() {
        compose.setContent { LanguageRow(options, null) {} }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).assert(hasText("System default"))
    }

    @Test
    fun `every option has its own tag and picking one reports its tag`() {
        val picked = mutableListOf<String?>()
        compose.setContent { LanguageRow(options, null) { picked += it } }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).performClick()
        compose.onNodeWithTag(TestTags.languageOption("ar")).assertExists()
        compose.onNodeWithTag(TestTags.languageOption(null)).assertExists()
        compose.onNodeWithText("Español").performClick()
        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals(listOf<String?>("es", "de"), picked)
    }

    @Test
    fun `picking the language already chosen reports nothing`() {
        val picked = mutableListOf<String?>()
        compose.setContent { LanguageRow(options, "fr") { picked += it } }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).performClick()
        compose.onNodeWithTag(TestTags.languageOption("fr")).performClick()

        assertEquals(emptyList<String?>(), picked)
    }

    @Test
    fun `the option tags are language_option_ followed by the tag`() {
        assertEquals("language_option_pt-BR", TestTags.languageOption("pt-BR"))
        assertEquals("language_option_system", TestTags.languageOption(null))
    }
}
