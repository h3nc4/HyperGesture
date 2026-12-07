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

package com.h3nc4.hypergesture.pause

import android.app.ActivityManager
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class LockTaskFollowTest {

    private val delays = mutableListOf<Long>()
    private val pending = mutableListOf<() -> Unit>()
    private val failures = mutableListOf<Throwable>()
    private val changes = mutableListOf<Boolean>()

    private fun follow(read: () -> Int) = LockTaskFollow(
        read = read,
        schedule = { delay, recheck ->
            delays += delay
            pending += recheck
        },
        cancelRecheck = { pending.clear() },
        onFailure = failures::add,
        onChange = changes::add,
    )

    private fun runPending() {
        val due = pending.toList()
        pending.clear()
        due.forEach { it() }
    }

    @Test
    fun `no lock schedules no reread`() {
        val subject = follow { ActivityManager.LOCK_TASK_MODE_NONE }
        assertFalse(subject.check())
        assertFalse(subject.locked)
        assertEquals(0, pending.size)
    }

    @Test
    fun `a pinned app and a kiosk lock both count as locked`() {
        assertTrue(follow { ActivityManager.LOCK_TASK_MODE_PINNED }.check())
        assertTrue(follow { ActivityManager.LOCK_TASK_MODE_LOCKED }.check())
    }

    @Test
    fun `a held lock is read again on a slowing timer that stops at its cap`() {
        val subject = follow { ActivityManager.LOCK_TASK_MODE_PINNED }
        subject.check()
        repeat(5) { runPending() }
        assertEquals(listOf(1_000L, 2_000L, 4_000L, 8_000L, 8_000L, 8_000L), delays)
        assertEquals(emptyList<Boolean>(), changes)
    }

    @Test
    fun `the reread that finds the pin gone reports it once and stops`() {
        var mode = ActivityManager.LOCK_TASK_MODE_PINNED
        val subject = follow { mode }
        subject.check()
        runPending()
        mode = ActivityManager.LOCK_TASK_MODE_NONE
        runPending()
        assertEquals(listOf(false), changes)
        assertFalse(subject.locked)
        assertEquals(0, pending.size)
    }

    @Test
    fun `a new pin starts the timer fast again`() {
        var mode = ActivityManager.LOCK_TASK_MODE_PINNED
        val subject = follow { mode }
        subject.check()
        runPending()
        runPending()
        mode = ActivityManager.LOCK_TASK_MODE_NONE
        subject.check()
        mode = ActivityManager.LOCK_TASK_MODE_PINNED
        subject.check()
        assertEquals(1_000L, delays.last())
    }

    @Test
    fun `a read outside the timer keeps one reread pending and reports nothing`() {
        val subject = follow { ActivityManager.LOCK_TASK_MODE_PINNED }
        subject.check()
        subject.check()
        assertEquals(1, pending.size)
        assertEquals(emptyList<Boolean>(), changes)
    }

    @Test
    fun `a failed read keeps the last answer`() {
        var fail = false
        val subject = follow {
            if (fail) throw SecurityException("refused")
            ActivityManager.LOCK_TASK_MODE_PINNED
        }
        subject.check()
        fail = true
        runPending()
        assertTrue(subject.locked)
        assertEquals(1, failures.size)
        assertEquals(1, pending.size)
        assertEquals(emptyList<Boolean>(), changes)
    }

    @Test
    fun `a failed first read counts as no lock`() {
        val subject = follow { throw IllegalStateException("gone") }
        assertFalse(subject.check())
        assertEquals(0, pending.size)
    }

    @Test
    fun `stop cancels the reread and forgets the lock`() {
        val subject = follow { ActivityManager.LOCK_TASK_MODE_PINNED }
        subject.check()
        subject.stop()
        assertFalse(subject.locked)
        assertEquals(0, pending.size)
    }
}
