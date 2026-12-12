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

package com.h3nc4.hypergesture.update

import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.async
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class UpdateControllerTest {

    private class FakeSource(var answer: FetchResult) : ReleaseSource {
        var calls = 0
        var whileFetching: suspend () -> Unit = {}
        override suspend fun latest(): FetchResult {
            calls++
            whileFetching()
            return answer
        }
    }

    private class FakeDownloader(var answer: DownloadResult) : ApkDownloader {
        var calls = 0
        var whileDownloading: suspend () -> Unit = {}
        override suspend fun download(asset: ReleaseAsset, onProgress: (Int?) -> Unit): DownloadResult {
            calls++
            onProgress(50)
            whileDownloading()
            onProgress(100)
            return answer
        }
    }

    private class FakeInstaller(var allowed: Boolean, var refusal: String? = null) : ApkInstaller {
        val installed = mutableListOf<File>()
        var crash: Exception? = null
        var whileInstalling: suspend () -> Unit = {}
        override fun canInstall() = allowed
        override suspend fun install(file: File): String? {
            whileInstalling()
            crash?.let { throw it }
            installed += file
            return refusal
        }
    }

    private class FakeNotifier : UpdateNotifier {
        val offers = mutableListOf<CheckResult.Available>()
        override fun available(offer: CheckResult.Available) {
            offers += offer
        }
    }

    private class FakeStore(
        var on: Boolean,
        var last: Long? = null,
        var body: String? = null,
        var notify: Boolean = true,
    ) : UpdateStore {
        var whileReadingSwitch: suspend () -> Unit = {}
        var whileReadingCache: suspend () -> Unit = {}
        override suspend fun enabled(): Boolean {
            whileReadingSwitch()
            return on
        }
        override suspend fun setEnabled(enabled: Boolean) {
            on = enabled
        }
        override suspend fun notify() = notify
        override suspend fun setNotify(notify: Boolean) {
            this.notify = notify
        }
        override suspend fun lastAttemptMs() = last
        override suspend fun recordAttempt(atMs: Long, body: String?) {
            last = atMs
            if (body != null) this.body = body
        }
        override suspend fun cachedBody(): String? {
            whileReadingCache()
            return body
        }
    }

    private val notifier = FakeNotifier()
    private val release = fixture()
    private val tag = ReleaseParser.parse(release).tag
    private val apk = File("hypergesture.apk")

    private val source = FakeSource(FetchResult.Ok(release))
    private val downloader = FakeDownloader(DownloadResult.Ok(apk, verified = true))
    private val installer = FakeInstaller(allowed = true)
    private var now = 10 * UpdateSchedule.INTERVAL_MS
    private var installedVersion = "0.0.1"

    private fun controller(store: FakeStore) = UpdateController(
        source = source,
        downloader = downloader,
        installer = installer,
        store = store,
        notifier = notifier,
        installedVersion = { installedVersion },
        clock = { now },
    )

    private val UpdateController.phase get() = state.value.phase

    @Test
    fun `switched off, opening the app makes no request`() = runBlocking {
        val controller = controller(FakeStore(on = false))
        controller.onAppOpen()
        controller.checkNow()
        controller.downloadAndInstall()
        assertEquals(0, source.calls)
        assertEquals(0, downloader.calls)
    }

    @Test
    fun `switched on, the first open checks and offers a newer release`() = runBlocking {
        val store = FakeStore(on = true)
        val controller = controller(store)
        controller.onAppOpen()
        assertEquals(1, source.calls)
        assertEquals(tag, controller.state.value.offer?.tag)
        assertEquals(now, store.last)
        assertEquals(release, store.body)
    }

    @Test
    fun `a found release posts one notice and the notice switch starts on`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        assertTrue(controller.state.value.notify)
        assertEquals(listOf(tag), notifier.offers.map { it.tag })
    }

    @Test
    fun `with the notice switch off the check still runs and posts nothing`() = runBlocking {
        val controller = controller(FakeStore(on = true, notify = false))
        controller.onAppOpen()
        assertEquals(1, source.calls)
        assertEquals(tag, controller.state.value.offer?.tag)
        assertTrue(notifier.offers.isEmpty())
    }

    @Test
    fun `turning the notice switch off is remembered and the check keeps running`() = runBlocking {
        val store = FakeStore(on = true, last = now - 1000, body = release)
        val controller = controller(store)
        controller.onAppOpen()
        controller.setNotify(false)
        assertFalse(store.notify)
        assertFalse(controller.state.value.notify)
        assertTrue(controller.state.value.enabled)
        now += UpdateSchedule.INTERVAL_MS
        controller.onAppOpen()
        assertEquals(1, source.calls)
        assertTrue(notifier.offers.isEmpty())
    }

    @Test
    fun `turning the notice switch back on is remembered`() = runBlocking {
        val store = FakeStore(on = true, notify = false)
        val controller = controller(store)
        controller.onAppOpen()
        controller.setNotify(true)
        assertTrue(store.notify)
        assertTrue(controller.state.value.notify)
    }

    @Test
    fun `a cached answer posts no notice`() = runBlocking {
        val controller = controller(FakeStore(on = true, last = now - 1000, body = release))
        controller.onAppOpen()
        assertEquals(tag, controller.state.value.offer?.tag)
        assertTrue(notifier.offers.isEmpty())
    }

    @Test
    fun `switching the check off stops it and keeps the notice choice`() = runBlocking {
        val store = FakeStore(on = true, notify = false)
        val controller = controller(store)
        controller.onAppOpen()
        controller.setEnabled(false)
        assertFalse(controller.state.value.enabled)
        assertFalse(controller.state.value.notify)
        assertFalse(store.notify)
    }

    @Test
    fun `a second open on the same day shows the cached answer without a request`() = runBlocking {
        val store = FakeStore(on = true, last = now - 1000, body = release)
        val controller = controller(store)
        controller.onAppOpen()
        assertEquals(0, source.calls)
        assertEquals(tag, controller.state.value.offer?.tag)
    }

    @Test
    fun `check now ignores the daily limit`() = runBlocking {
        val controller = controller(FakeStore(on = true, last = now - 1000))
        controller.onAppOpen()
        controller.checkNow()
        assertEquals(1, source.calls)
    }

    @Test
    fun `installed release newer than github is up to date`() = runBlocking {
        installedVersion = "999.0.0"
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        assertEquals(UpdatePhase.Checked(CheckResult.UpToDate(tag)), controller.phase)
        assertNull(controller.state.value.offer)
    }

    @Test
    fun `check now reports the version installed at that moment`() = runBlocking {
        installedVersion = "999.0.0"
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        installedVersion = "0.0.1"
        controller.checkNow()
        assertEquals("0.0.1", controller.state.value.installedVersion)
        assertEquals(tag, controller.state.value.offer?.tag)
    }

    @Test
    fun `turning the switch on checks at once and off clears the offer`() = runBlocking {
        val store = FakeStore(on = false)
        val controller = controller(store)
        controller.onAppOpen()
        controller.setEnabled(true)
        assertEquals(1, source.calls)
        controller.setEnabled(false)
        assertEquals(UpdateState(enabled = false), controller.state.value)
        assertEquals(false, store.on)
    }

    @Test
    fun `every failed check is reported`() = runBlocking {
        val cases = mapOf(
            FetchResult.NoNetwork("timeout") to CheckFailure.NoNetwork("timeout"),
            FetchResult.RateLimited(7) to CheckFailure.RateLimited(7),
            FetchResult.HttpError(502) to CheckFailure.Http(502),
            FetchResult.Unreadable("too long") to CheckFailure.BadResponse("too long"),
        )
        for ((answer, failure) in cases) {
            source.answer = answer
            val controller = controller(FakeStore(on = true))
            controller.onAppOpen()
            assertEquals(UpdatePhase.CheckFailed(failure), controller.phase)
        }
        source.answer = FetchResult.Ok("<html>")
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        assertTrue(controller.phase.let { it is UpdatePhase.CheckFailed && it.failure is CheckFailure.BadResponse })
    }

    @Test
    fun `no releases at all reads as nothing published`() = runBlocking {
        source.answer = FetchResult.NotFound
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        assertEquals(UpdatePhase.Checked(CheckResult.NothingPublished), controller.phase)
    }

    @Test
    fun `install waits for the unknown apps permission and resumes once granted`() = runBlocking {
        installer.allowed = false
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.PermissionNeeded, controller.phase)
        assertEquals(0, downloader.calls)

        installer.allowed = true
        controller.onResume()
        assertEquals(UpdatePhase.Confirming, controller.phase)
        assertEquals(listOf(apk), installer.installed)
    }

    @Test
    fun `a checksum mismatch never reaches the installer`() = runBlocking {
        downloader.answer = DownloadResult.ChecksumMismatch
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.DownloadFailed(DownloadResult.ChecksumMismatch), controller.phase)
        assertTrue(installer.installed.isEmpty())
    }

    @Test
    fun `installer refusing the session is reported`() = runBlocking {
        installer.refusal = "no space"
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.InstallNotStarted("no space"), controller.phase)
    }

    @Test
    fun `the system's answer ends the install and keeps the offer for a retry`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        controller.onInstallOutcome(InstallOutcome.Declined)
        assertEquals(UpdatePhase.InstallEnded(InstallOutcome.Declined), controller.phase)
        assertEquals(tag, controller.state.value.offer?.tag)
    }

    @Test
    fun `a check already running is not started again`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        source.whileFetching = {
            assertTrue(controller.state.value.busy)
            controller.checkNow()
        }
        controller.onAppOpen()
        assertEquals(1, source.calls)
    }

    @Test
    fun `nothing else starts while a download runs`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        downloader.whileDownloading = {
            assertEquals(UpdatePhase.Downloading(50), controller.phase)
            controller.checkNow()
            controller.downloadAndInstall()
        }
        controller.downloadAndInstall()
        assertEquals(1, source.calls)
        assertEquals(1, downloader.calls)
    }

    @Test
    fun `an install waiting on the system prompt blocks a second one`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.Confirming, controller.phase)
        controller.downloadAndInstall()
        controller.checkNow()
        assertEquals(1, downloader.calls)
        assertEquals(1, source.calls)
    }

    @Test
    fun `a same-day open with no usable cached answer shows nothing`() = runBlocking {
        for (body in listOf(null, "<html>")) {
            val controller = controller(FakeStore(on = true, last = now - 1000, body = body))
            controller.onAppOpen()
            assertEquals(UpdatePhase.Idle, controller.phase)
            assertNull(controller.state.value.offer)
        }
        assertEquals(0, source.calls)
    }

    @Test
    fun `resuming leaves the phase alone unless the permission was the wait`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.onResume()
        assertEquals(0, downloader.calls)

        installer.allowed = false
        controller.downloadAndInstall()
        controller.onResume()
        assertEquals(UpdatePhase.PermissionNeeded, controller.phase)
        assertEquals(0, downloader.calls)
    }

    @Test
    fun `returning without an answer to the prompt frees the offer for another try`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.Confirming, controller.phase)
        controller.onResume()
        assertEquals(UpdatePhase.Idle, controller.phase)
        assertFalse(controller.state.value.busy)
        assertEquals(tag, controller.state.value.offer?.tag)
        controller.downloadAndInstall()
        assertEquals(2, downloader.calls)
    }

    @Test
    fun `an answer arriving after the resume still ends the install`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        controller.onResume()
        controller.onInstallOutcome(InstallOutcome.Declined)
        assertEquals(UpdatePhase.InstallEnded(InstallOutcome.Declined), controller.phase)
    }

    @Test
    fun `an install answer broadcast by the system reaches the screen`() = runBlocking {
        val received = async(start = CoroutineStart.UNDISPATCHED) { InstallEvents.outcomes.first() }
        InstallEvents.emit(InstallOutcome.Installed)
        assertEquals(InstallOutcome.Installed, received.await())
    }

    @Test
    fun `an asset without a digest is refused before any download`() = runBlocking {
        source.answer = FetchResult.Ok(release.replace(Regex("\"digest\":\"[^\"]*\","), ""))
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.DownloadFailed(DownloadResult.Unverified), controller.phase)
        assertEquals(0, downloader.calls)
        assertTrue(installer.installed.isEmpty())
    }

    @Test
    fun `an unverified download never reaches the installer`() = runBlocking {
        downloader.answer = DownloadResult.Ok(apk, verified = false)
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.DownloadFailed(DownloadResult.Unverified), controller.phase)
        assertTrue(installer.installed.isEmpty())
    }

    @Test
    fun `an unexpected error during a check ends it as failed`() = runBlocking {
        source.whileFetching = { throw IllegalStateException("boom") }
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        assertEquals(UpdatePhase.CheckFailed(CheckFailure.Unexpected("boom")), controller.phase)
        assertFalse(controller.state.value.busy)
    }

    @Test
    fun `an unexpected error while downloading or installing ends the attempt`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        downloader.whileDownloading = { throw IllegalStateException("disk gone") }
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.DownloadFailed(DownloadResult.Failed("disk gone")), controller.phase)

        downloader.whileDownloading = {}
        installer.crash = SecurityException("denied")
        controller.downloadAndInstall()
        assertEquals(UpdatePhase.InstallNotStarted("denied"), controller.phase)
        assertFalse(controller.state.value.busy)
    }

    @Test
    fun `turning updates off during a download never opens the installer`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        downloader.whileDownloading = { controller.setEnabled(false) }
        controller.downloadAndInstall()
        assertTrue(installer.installed.isEmpty())
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `turning updates off while the installer opens leaves the switch off`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        controller.onAppOpen()
        installer.whileInstalling = { controller.setEnabled(false) }
        controller.downloadAndInstall()
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `turning updates off while the app opens makes no request`() = runBlocking {
        val store = FakeStore(on = true)
        val controller = controller(store)
        store.whileReadingSwitch = {
            store.whileReadingSwitch = {}
            controller.setEnabled(false)
        }
        controller.onAppOpen()
        assertEquals(0, source.calls)
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `turning updates off while the cached answer loads leaves no offer`() = runBlocking {
        val store = FakeStore(on = true, last = now - 1000, body = release)
        val controller = controller(store)
        store.whileReadingCache = { controller.setEnabled(false) }
        controller.onAppOpen()
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `turning updates off during the opening check leaves no offer`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        source.whileFetching = { controller.setEnabled(false) }
        controller.onAppOpen()
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `a check failing after updates were turned off reports nothing`() = runBlocking {
        val controller = controller(FakeStore(on = true))
        source.whileFetching = {
            controller.setEnabled(false)
            throw IllegalStateException("boom")
        }
        controller.onAppOpen()
        assertEquals(UpdateState(enabled = false), controller.state.value)
    }

    @Test
    fun `cancelling a check is not reported as a failure`() = runBlocking {
        source.whileFetching = { throw CancellationException("switched off") }
        val controller = controller(FakeStore(on = true))
        val thrown = runCatching { controller.onAppOpen() }.exceptionOrNull()
        assertTrue(thrown is CancellationException)
        assertEquals(UpdatePhase.Checking, controller.phase)
    }
}
