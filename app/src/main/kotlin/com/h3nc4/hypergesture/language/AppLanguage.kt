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

import android.app.Activity
import android.app.LocaleManager
import android.content.Context
import android.content.res.Configuration
import android.os.Build
import android.os.LocaleList
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import com.h3nc4.hypergesture.settings.resettingPreferencesDataStore
import kotlinx.coroutines.runBlocking
import java.util.Locale

private val Context.languageDataStore: DataStore<Preferences> by resettingPreferencesDataStore("language")

private val Context.languageStore: LanguageStore
    get() = LanguageStore(languageDataStore)

/** Android 13 keeps the choice and applies it to the whole app. Below that the app does both. */
internal object AppLanguage {

    private val systemDoesIt = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU

    private class Holder(var tag: String?)

    @Volatile
    private var cached: Holder? = null

    /** The tag the user picked, or null for the system language. */
    fun current(context: Context): String? =
        if (systemDoesIt) {
            val locales = context.getSystemService(LocaleManager::class.java).applicationLocales
            Languages.match(locales.takeUnless { it.isEmpty }?.get(0)?.toLanguageTag())
        } else {
            holder(context).tag
        }

    /** Applies [tag] and recreates [activity], which re-resolves every string and the layout direction. */
    fun choose(activity: Activity, tag: String?) {
        if (systemDoesIt) {
            // The system recreates the activity itself.
            activity.getSystemService(LocaleManager::class.java).applicationLocales =
                tag?.let(LocaleList::forLanguageTags) ?: LocaleList.getEmptyLocaleList()
        } else {
            val context = activity.applicationContext
            runBlocking { context.languageStore.set(tag) }
            holder(context).tag = tag
            activity.recreate()
        }
    }

    /** [base] in the chosen language, for attachBaseContext. A no-op where the system already does it. */
    fun wrap(base: Context): Context {
        if (systemDoesIt) return base
        val tag = holder(base).tag ?: return base
        return base.withLanguage(tag)
    }

    // A context is wrapped before any coroutine runs, so the first read blocks once on a small file.
    private fun holder(context: Context): Holder =
        cached ?: synchronized(this) {
            cached ?: Holder(runBlocking { context.applicationContext.languageStore.read() }).also { cached = it }
        }
}

/** A context whose resources and layout direction follow [tag] while everything else tracks the system. */
internal fun Context.withLanguage(tag: String): Context {
    val configuration = Configuration().apply { setLocales(LocaleList(Locale.forLanguageTag(tag))) }
    return createConfigurationContext(configuration)
}
