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

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class LanguagesTest {

    private val res = File("src/main/res")

    private val configured = Regex("""android:name="([^"]+)"""")
        .findAll(File(res, "xml/locales_config.xml").readText())
        .map { it.groupValues[1] }
        .toList()

    // The platform's old codes and the resource qualifiers differ from the BCP 47 tags the system lists.
    private val directoryTag = mapOf("in" to "id", "iw" to "he", "pt" to "pt-BR", "zh-rCN" to "zh-CN")

    @Test
    fun `the picker lists exactly the locales the system lists`() {
        assertEquals(configured.sorted(), Languages.tags.sorted())
    }

    @Test
    fun `every translation directory has a locale and every locale but English a directory`() {
        val directories = res.listFiles().orEmpty()
            .filter { it.name.startsWith("values-") && File(it, "strings.xml").exists() }
            .map { it.name.removePrefix("values-") }
            .map { directoryTag[it] ?: it }
        assertEquals((configured - "en").sorted(), directories.sorted())
    }

    @Test
    fun `system default leads and each language is named in itself`() {
        val options = Languages.options("System default")
        assertNull(options.first().tag)
        assertEquals("System default", options.first().label)
        val byTag = options.associate { it.tag to it.label }
        assertEquals("Deutsch", byTag["de"])
        assertEquals("Português (Brasil)", byTag["pt-BR"])
        assertEquals("Español", byTag["es"])
        assertEquals(Languages.tags.size + 1, options.size)
        assertEquals(options.size, options.map { it.label }.toSet().size)
    }

    @Test
    fun `languages are sorted by their native name`() {
        val labels = Languages.options("System default").drop(1).map { it.label }
        assertTrue(labels.indexOf("Deutsch") < labels.indexOf("English"))
        assertTrue(labels.indexOf("English") < labels.indexOf("Español"))
        assertTrue(labels.indexOf("Español") < labels.indexOf("Français"))
    }

    @Test
    fun `a system tag maps to the listed language it belongs to`() {
        assertEquals("pt-BR", Languages.match("pt-BR"))
        assertEquals("pt-BR", Languages.match("pt-PT"))
        assertEquals("he", Languages.match("iw"))
        assertEquals("zh-CN", Languages.match("zh-Hans-CN"))
        assertNull(Languages.match("sw"))
        assertNull(Languages.match(""))
        assertNull(Languages.match(null))
    }
}
