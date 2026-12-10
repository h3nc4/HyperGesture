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

import androidx.activity.ComponentActivity
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.test.assertContentDescriptionEquals
import androidx.compose.ui.test.assertIsNotSelected
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import com.h3nc4.hypergesture.language.AppLanguage
import com.h3nc4.hypergesture.language.Languages
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class LanguageMenuTest {

    @get:Rule
    val compose = createAndroidComposeRule<ComponentActivity>()

    private val options = Languages.options("System default")

    @Test
    fun `the button is described as the language and the menu starts closed`() {
        compose.setContent { LanguageMenu(options, null) {} }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).assertContentDescriptionEquals("Language")
        compose.onNodeWithTag(TestTags.LANGUAGE_MENU).assertDoesNotExist()
    }

    @Test
    fun `the chosen language is the one marked selected`() {
        compose.setContent { LanguageMenu(options, "pt-BR") {} }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("pt-BR")).assertIsSelected()
        compose.onNodeWithTag(TestTags.languageOption("de")).assertIsNotSelected()
    }

    @Test
    fun `no choice marks system default`() {
        compose.setContent { LanguageMenu(options, null) {} }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption(null)).assertIsSelected()
    }

    @Test
    fun `every option has its own tag and picking one reports its tag`() {
        val picked = mutableListOf<String?>()
        compose.setContent { LanguageMenu(options, null) { picked += it } }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("ar")).assertExists()
        compose.onNodeWithTag(TestTags.languageOption(null)).assertExists()
        compose.onNodeWithText("Español").performClick()
        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals(listOf<String?>("es", "de"), picked)
    }

    @Test
    fun `picking the language already chosen reports nothing`() {
        val picked = mutableListOf<String?>()
        compose.setContent { LanguageMenu(options, "fr") { picked += it } }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("fr")).performClick()

        assertEquals(emptyList<String?>(), picked)
    }

    @Test
    fun `the option tags are language_option_ followed by the tag`() {
        assertEquals("language_option_pt-BR", TestTags.languageOption("pt-BR"))
        assertEquals("language_option_system", TestTags.languageOption(null))
    }

    @Test
    fun `picking a language in the top bar button applies it to the activity`() {
        compose.setContent { LanguageButton() }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals("de", AppLanguage.current(compose.activity))
    }

    @Test
    fun `picking a language with no activity behind the button changes nothing`() {
        val app = compose.activity.applicationContext
        compose.setContent { CompositionLocalProvider(LocalContext provides app) { LanguageButton() } }

        compose.onNodeWithTag(TestTags.LANGUAGE_BUTTON).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals(null, AppLanguage.current(app))
    }
}
