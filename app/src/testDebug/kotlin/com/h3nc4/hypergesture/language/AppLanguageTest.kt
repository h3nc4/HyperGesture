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

import android.view.View
import androidx.activity.ComponentActivity
import androidx.test.core.app.ApplicationProvider
import com.h3nc4.hypergesture.R
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
class AppLanguageTest {

    private val context get() = ApplicationProvider.getApplicationContext<android.app.Application>()

    @Test
    fun `a language context resolves strings and the layout direction in that language`() {
        assertEquals("Idioma", context.withLanguage("pt-BR").getString(R.string.label_language))
        assertEquals("Sprache", context.withLanguage("de").getString(R.string.label_language))
        val arabic = context.withLanguage("ar")
        assertEquals("اللغة", arabic.getString(R.string.label_language))
        assertEquals(View.LAYOUT_DIRECTION_RTL, arabic.resources.configuration.layoutDirection)
        assertEquals(View.LAYOUT_DIRECTION_LTR, context.withLanguage("en").resources.configuration.layoutDirection)
    }

    @Test
    fun `the system language is the choice until one is made`() {
        assertNull(AppLanguage.current(context))
        assertEquals(context, AppLanguage.wrap(context))
    }

    @Test
    fun `the system keeps the choice and recreates the activity from Android 13`() {
        val activity = Robolectric.buildActivity(ComponentActivity::class.java).setup().get()
        AppLanguage.choose(activity, "pt-BR")
        assertEquals("pt-BR", AppLanguage.current(activity))
        AppLanguage.choose(activity, null)
        assertNull(AppLanguage.current(activity))
    }

    @Test
    @Config(sdk = [30])
    fun `below Android 13 the app keeps the choice and wraps every context with it`() {
        val activity = Robolectric.buildActivity(ComponentActivity::class.java).setup().get()
        AppLanguage.choose(activity, "de")
        assertEquals("de", AppLanguage.current(activity))
        assertEquals("Sprache", AppLanguage.wrap(context).getString(R.string.label_language))
        AppLanguage.choose(activity, null)
        assertNull(AppLanguage.current(activity))
        assertEquals(context, AppLanguage.wrap(context))
    }
}
