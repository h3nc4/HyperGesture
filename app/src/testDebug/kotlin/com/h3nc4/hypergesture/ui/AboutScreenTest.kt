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
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.performClick
import com.h3nc4.hypergesture.language.AppLanguage
import com.h3nc4.hypergesture.settings.GestureSettingsRepository
import com.h3nc4.hypergesture.setup.setupState
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner

@RunWith(RobolectricTestRunner::class)
class AboutScreenTest {

    @get:Rule
    val compose = createAndroidComposeRule<ComponentActivity>()

    private fun model(): AppModel {
        val app = compose.activity.applicationContext
        return AppModel(app, GestureSettingsRepository(app), app.setupState, CoroutineScope(Job() + Dispatchers.Unconfined))
    }

    @Test
    fun `picking a language on the about screen applies it to the activity`() {
        val model = model()
        compose.setContent { Column { AboutScreen(model) } }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals("de", AppLanguage.current(compose.activity))
    }

    @Test
    fun `picking a language with no activity behind the screen changes nothing`() {
        val model = model()
        val app = compose.activity.applicationContext
        compose.setContent {
            CompositionLocalProvider(LocalContext provides app) { Column { AboutScreen(model) } }
        }

        compose.onNodeWithTag(TestTags.LANGUAGE_ROW).performClick()
        compose.onNodeWithTag(TestTags.languageOption("de")).performClick()

        assertEquals(null, AppLanguage.current(app))
    }
}
