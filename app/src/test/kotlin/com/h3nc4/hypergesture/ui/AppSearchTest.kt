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

import org.junit.Assert.assertEquals
import org.junit.Test
import java.util.Locale

class AppSearchTest {

    private val found = listOf(
        AppChoice("com.example.zebra", "zebra"),
        AppChoice("com.h3nc4.hypergesture", "HyperGesture"),
        AppChoice("com.example.camera", "Camera"),
        AppChoice("com.example.camera", "Camera"),
        AppChoice("com.android.settings", "Settings"),
        AppChoice("com.example.apple", "apple"),
    )

    private val choices = appChoices(found, ownPackage = "com.h3nc4.hypergesture")

    @Test
    fun `apps are sorted by label ignoring case, listed once and without HyperGesture`() {
        assertEquals(listOf("apple", "Camera", "Settings", "zebra"), choices.map { it.label })
    }

    @Test
    fun `two apps with one label keep a stable order by package`() {
        val twins = appChoices(listOf(AppChoice("b.pkg", "Notes"), AppChoice("a.pkg", "Notes")), "own")
        assertEquals(listOf("a.pkg", "b.pkg"), twins.map { it.packageName })
    }

    @Test
    fun `a blank search shows every app`() {
        assertEquals(choices, choices.matching(""))
        assertEquals(choices, choices.matching("  "))
    }

    @Test
    fun `a search matches the label or the package name, ignoring case`() {
        assertEquals(listOf("Settings"), choices.matching(" sett ").map { it.label })
        assertEquals(listOf("Settings"), choices.matching("com.android").map { it.label })
        assertEquals(listOf("Camera"), choices.matching("CAM").map { it.label })
    }

    @Test
    fun `a search with no match shows nothing`() {
        assertEquals(emptyList<AppChoice>(), choices.matching("nothing like it"))
    }

    @Test
    fun `accented labels sort beside their plain letters, whatever their case`() {
        val apps = listOf(
            AppChoice("a.contacts", "Contatos"),
            AppChoice("a.camera", "Câmera"),
            AppChoice("a.chrome", "Chrome"),
            AppChoice("a.files", "arquivos"),
            AppChoice("a.agenda", "Agenda"),
        )
        assertEquals(
            listOf("Agenda", "arquivos", "Câmera", "Chrome", "Contatos"),
            appChoices(apps, "own", Locale.forLanguageTag("pt-BR")).map { it.label },
        )
    }

    @Test
    fun `labels equal at primary strength keep a stable order by package`() {
        val twins = appChoices(listOf(AppChoice("b.pkg", "Câmera"), AppChoice("a.pkg", "camera")), "own", Locale.ROOT)
        assertEquals(listOf("a.pkg", "b.pkg"), twins.map { it.packageName })
    }

    @Test
    fun `a search ignores accents on either side`() {
        val apps = appChoices(listOf(AppChoice("a.camera", "Câmera"), AppChoice("a.chrome", "Chrome")), "own")
        assertEquals(listOf("Câmera"), apps.matching("camer").map { it.label })
        assertEquals(listOf("Câmera"), apps.matching("CÂM").map { it.label })
    }
}
