# Development

Everything a contributor needs. For what the app is and how to use it, see the [README](../README.md).

## Stack

- **Language.** Kotlin, JDK 21
- **Build.** Gradle with the Android Gradle Plugin, both provided by the Dev Container and pinned there to one version
- **Gestures.** `AccessibilityService` plus `TYPE_ACCESSIBILITY_OVERLAY` edge strips, which don't need the "draw over other apps" permission
- **UI.** Jetpack Compose, Material 3
- **Persistence.** DataStore Preferences, no database
- **Quality.** JUnit over a device-free recognizer, Android lint, shellcheck, SonarQube, and an emulator-driven gesture suite

Versions are pinned in `gradle/libs.versions.toml`, and Renovate raises the bumps in grouped pull requests. `minSdk` is 30 because the edge overlays need `WindowMetrics` insets and `setSystemGestureExclusionRects`. The emulator runs API 36 rather than matching `compileSdk`, because no API 37 `google_apis` x86_64 system image is published yet.

## Repository layout

```text
app/
  src/main/kotlin/com/h3nc4/hypergesture/
    gesture/      Pure, Android-free recognition (unit tested)
    service/      AccessibilityService, edge overlays, global actions
    navigation/   NavigationIntegration + HyperOS/generic implementations
    settings/     DataStore-backed configuration
    diagnostics/  Local-only device/state snapshot
    boot/         BOOT_COMPLETED observer
    setup/        Control Center tiles and the setup checklist (unit tested)
    pause/        Pause reasons and whether the strips show (unit tested)
    update/       Opt-in update check, the only network code
    ui/           MainActivity with its back stack, one file per screen, theme
  src/test/kotlin/            Recognizer tests (plain JVM, no device)
docker/           Dev container and APK build images
scripts/          Entrypoint, hooks, sonar, version, emulator and E2E helpers
docs/             This file and the platform investigations
site/             The website, an Astro build served as Worker static assets
.github/          CI workflows
```

## Dev container

The host doesn't need a JDK or an Android SDK. The container has the whole toolchain, and Android Studio is never required.

Build the image once by hand with `docker build -f docker/dev.Dockerfile -t "$(scripts/devcontainer-image.sh)" .`. After that the merge is the release.

The image is versioned by a build id rather than semver. The tag in the image key of `.devcontainer.json` is a whole number that only CI writes. A pull request that changes the Dockerfile gets that pin moved to the next id in a commit of its own, and its checks run in a candidate image built from the branch. Once it reaches main, CI publishes the pinned id and moves `:latest`. The GitHub Container Registry is the only record of a release.

There is nothing to decide, by design. Semver would promise a kind of compatibility that no box of build tools can honour, and nobody stays on an older one. The number only has to be ordered and unique. Renovate can bump a base image digest or a pinned tool with no human in the loop, and the release follows on merge. The pin and the change behind it merge together, so main only pins an image built from its own tree.

Note `bash -c`, not `-lc`, when running commands in the container: a login shell sources `/etc/profile`, which replaces `PATH` and drops the SDK directories.

## Commands

Gradle is the only task runner for the app. Node appears only in `site/`, the website, and runs in a container.

```sh
gradle assembleDebug   # build
gradle test            # unit tests (GestureTracker decision logic)
gradle lint            # Android lint
gradle jacocoTestReport
shellcheck -o all -x e2e/lib e2e/*.sh scripts/*.sh scripts/hooks/*
./e2e/run.sh              # gesture tests against a headless emulator
./scripts/emulator-vnc.sh # emulator on a browser-viewable display, installs the APK
./scripts/build-apk.sh    # signed release APK via docker/apk.Dockerfile
```

## Screens

Home shows the status and the rows that lead to every other screen, each one level deep under a Material 3 top app bar with a back arrow. Its Features group holds App switching, Circle to Search and Updates, each a split row whose label opens the screen and whose switch turns the feature on or off in place. About holds the version, the links and the credits. The back stack is a list of `Screen` values in `MainActivity`, saved with `rememberSaveable` and popped by `BackHandler`, without a navigation library. Navigation 3 is the upgrade if a screen ever needs a second level or a deep link. `AppModel` holds what the screens show and reads it again on every resume.

## Pausing the strips

`pause/StripPause` holds the set of `PauseReason`s, and the strips show only while it is empty. A pause removes every window the service puts up, so nothing of HyperGesture sits over the app underneath. The service reads the landscape reason from the geometry each install measures, and the manual reason from the store the pause tile writes, which a boot clears. An install that finds a reason holding removes the overlay and returns no strips, `StripInstaller` skips its retry for it, and home reads `PAUSED` rather than `DEGRADED`. `KeeperDuty` turns the keeper's switch and the pause reasons into what the keeper does, so with the switch on a pause writes the buttons back through `ButtonRestore` and its end hides the bar again, and a new reason gets that for free. The landscape reason alone keeps the bar hidden, because buttons written back while a game starts sideways change the display bounds it reads, and some games crash on that. The excluded-app reason comes from `TYPE_WINDOW_STATE_CHANGED` events. The service sets them in `serviceInfo` only while the list in the pause store contains an app, and with an empty list its event types return to the none that `accessibility_service_config.xml` declares. `pause/ForegroundFilter` reads only the event type and package name. It drops the keyboard, SystemUI, HyperGesture's own windows and any package without a launcher or home activity, which covers system dialogs and pop-ups, and toasts arrive as another event type. `pause/AppExclusion` remembers the app in front only while it is on the list, so a newly ticked app holds from its next window change. Adding a reason takes one more `PauseReason` entry with its tile subtitle in `PauseTileFace.subtitleOf`, its home line and diagnostics name in `pause/PauseText`, and a source that calls `pause.set(reason, holds)` then `installer.run()` when that returns true.

A pinned app, or a kiosk lock, pauses the strips too. Lock Task mode refuses Home, Recents and every app switch while `performGlobalAction` still reports success, and no API lets HyperGesture unpin. With the strips gone the system's own unpin gesture or buttons are reachable, and the keeper's pause brings the buttons back when it hid them. No callback reports the mode, so `pause/LockTaskFollow` reads `getLockTaskModeState()` at each strip touch down, on every install and display change, and while a lock holds on a timer that starts at 1 s and slows to 8 s. A touch that finds the pin shows a short hint instead of its gesture. Only the system toast marks an unpin as an event, and hearing it would mean subscribing to every app's notifications and toasts. The timer reads the unpin instead, and the only event type in `serviceInfo` stays the window change, set only while the excluded-app list contains an app.

## Apps without the service

Some banking apps refuse to run while any accessibility service is enabled, and they read `AccessibilityManager.getEnabledAccessibilityServiceList` or the `enabled_accessibility_services` and `accessibility_enabled` secure settings to find out. A bound service always shows in those, and nothing it declares hides it, so the only fix is for the service not to be enabled while the app is in front. Without a grant a service can only call `disableSelf()`, which cannot switch it back on. With `WRITE_SECURE_SETTINGS`, the grant the keeper and the service restore already use, the app writes itself out of the list and back in.

`pause/ServiceOffApps` holds the list and, as `service_off_for`, the package the service is out for. `setup/ServiceOffPause` does the write. When a ticked app comes to the front, which the service learns from the same window events as `AppExclusion`, it records the package, starts `service/ServiceOffWatcher` and then removes itself, in that order, because the removal unbinds the service that made the call. The watcher is a foreground service of type `specialUse`, since a cached process is frozen and a service that is off hears no events. It polls once a second and reads the usage events of apps with a launcher entry, and of HyperGesture, and ends the pause once the latest one is not ticked. `pause/pauseOver` takes that decision, and an empty read keeps the pause. `StopNotifier` returns early while the marker is set, so a service taken out for an app posts no stop notice and is not restored by `ServiceRestore`.

A force stop, an update or a reboot can leave the marker set with no watcher running. `BootCompletedReceiver`, `PackageReplacedReceiver` and every refresh of the app model call `ServiceOffPause.end`, which puts the service back whatever the watcher is doing. The keeper writes the buttons back as the service unbinds and hides the bar again as it binds. The buttons show inside the app with no extra code. `e2e/service-off-apps.sh` ticks Settings and opens it. It then reads the list and the binding through `dumpsys accessibility`, first with Settings in front and again after Home.

## Testing

Two layers, because they catch different things.

**Unit tests** (`gradle test`) cover `GestureTracker`, the pure decision logic. They do not need a device or Robolectric, because `GestureTracker` has no `android.*` imports at all. The hold timer is driven by calling `onHoldElapsed()` directly, so no clock is involved. `LandscapeConfirm`, which decides whether a landscape bottom swipe goes ahead or shows the pill first, takes each timestamp as an argument for the same reason.

**End-to-end** (`./e2e/run.sh`) drives a headless emulator through the whole path:

- boots the emulator and installs the APK
- enables the accessibility service
- injects real swipes with `adb shell input`, and two fingers at once with `sendevent`
- rotates the display to landscape for the pill, and back to portrait afterwards
- pauses the strips by rotation and through the pause tile, with `cmd statusbar click-tile`
- opens and leaves Settings once it is ticked in Apps without gestures, with the service's event types read from `dumpsys accessibility` before and after
- pins the test app with `am task lock`, reading the lock mode back from `dumpsys activity`
- focuses the search field on Excluded apps to raise the keyboard, and reads the strip sizes the service logs as `KEYBOARD_SHOWN` and `KEYBOARD_HIDDEN` with each Keyboard switch off and on

It then asserts on two independent signals: logcat (did *our* service decide correctly) and `dumpsys` (did the system state actually change). It needs `/dev/kvm` and the debug APK from `gradle assembleDebug`:

```sh
docker run --rm --device /dev/kvm -u "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "${HOST_ROOT:-$PWD}:/workspaces/hypergesture" -w /workspaces/hypergesture \
  --entrypoint /bin/bash "$(scripts/devcontainer-image.sh)" \
  -c './e2e/run.sh'
```

Suite names after the flags run only those suites, such as `./e2e/run.sh navigation back-revert`, and with none it runs all twenty-five. CI builds the debug APK once and splits the suites across eight jobs, each booting its own emulator. The language suite takes six more, so the `Gesture end-to-end` check passes only when all fourteen do. `-k` leaves the emulator running for interactive poking. `-p hypergesture.apk` runs the suite against a release build. R8 obfuscation and shrinking can break things no JVM test sees. The release workflow runs every suite against the signed APK it built and publishes nothing unless they all pass. A pull request runs them and a push to main does not, since the squash merge is the tree that pull request already passed. The `deps` pull request skips them while it is a draft and runs them when it is marked ready for the weekly promotion. CI also runs them every night on main, and on a manual run of the `HyperGesture Gesture E2E` workflow, with every suite against the minified APK signed with the debug key. It has already caught one such bug: log and diagnostics strings built from `::class.simpleName` came out as `a`/`b`/`c` once minified, so `GestureAction` has an explicit `id`. R8 also strips every `Log.d` and `Log.v` call from a release build, so a line the suite greps for logs at info or above. The nightly and manual runs build the minified APK once and split the suites and the languages across nineteen jobs. `landscape-confirm`, `pause` and `bottom-bar` share one emulator in that order, because a turned display once broke `bottom-bar` and no other shard showed it.

The emulator's stock launcher takes a swipe that starts in its own gesture zone, and the strip then logs `CANCELLED`. A rotation under three-button navigation can leave that zone at 126 px after a switch to gesture navigation, where a fresh launcher uses 84 px. The 105 px strip of the 8 dp minimum width lies inside the taller zone. `e2e/bottom-bar.sh` restarts the launcher after the switch for that reason.

A `sendevent` write to the emulator's touch devices, which `other-edges` and `shared-touch` make, leaves the keyboard with no height for the rest of that boot. The system still reports it shown, with the IME inset visible, but the inset is zero rows tall and Gboard draws only a small floating toolbar. `KeyboardWatch` reads that as no keyboard and so doesn't log `KEYBOARD_SHOWN`, which is the right answer for it. One tap on `/dev/input/event2` after a fresh boot is enough. `adb root`, R8 (the debug APK fails too), an explicit finger tool type, force-stopping Gboard and toggling `show_ime_with_hard_keyboard` neither cause it nor clear it, and `adb shell input tap` never reaches those devices. Only a reboot clears it, and why the framework changes Gboard's mode is not found. The proof is `./e2e/run.sh keyboard`, which passes on a fresh emulator, against `./e2e/run.sh shared-touch keyboard`, which fails every case that needs a keyboard. So `keyboard` runs ahead of both suites in `e2e/run.sh`, and no CI shard puts it after one.

`e2e/languages.sh` checks that every locale opens every screen without a crash. It reads the locales from `res/xml/locales_config.xml`, which covers a new locale with no edit, and fails when a `values-*` directory has no locale entry or the reverse. `values-pt`, `values-in`, `values-iw` and `values-zh-rCN` stand for `pt-BR`, `id`, `he` and `zh-CN`. For each locale it picks the language in the menu behind the icon in the top bar of home, then opens every `Screen` with `open_screen`. A crash is a `FATAL EXCEPTION` of the app in logcat, an app pid that changed, or a screen whose own tag never shows. Logcat is cleared per locale and read after each screen, and a failure reports its locale and screen. Setup and About have no tag of their own that every device shows, and the suite takes the back arrow as the sign. Home shows the Setup row only once the required steps are done. The suite exempts the app from battery optimisation for the run to get that row, and it sets the language back to System default on exit. A locale costs about a minute and a half. `LANGUAGE_SHARD=k/n` runs every nth locale from the kth, CI runs eleven shards in their own jobs, and `./e2e/run.sh languages` alone takes the whole list in about forty minutes. `TranslatedPluralsTest` already covers plurals on the JVM and the suite leaves them out.

A release build ignores the debug overrides that `e2e/device.sh` writes, so for a release APK the script turns app switching on through the app's own toggle, the way a user would, and the app-switch suite runs in full. That keeps an R8 break in the toggle, its DataStore write or the recognizer visible as a failing case, where a skip would hide all three. The cost is a dependency on the screen. The app turns its Compose test tags into resource ids. The script finds the switch by its `switch_app_switch` tag in a `uiautomator` dump and taps it. A layout that drops the tag fails the run before any gesture is tried. Every suite selects rows by tag through `find_id`, `tap_id`, `text_of_id` and `set_toggle_id` in `e2e/lib`, with the tags in `ui/TestTags.kt`. Moving a row or rewording its label leaves the suites working. The Recents hold also keeps its 100 ms default, since its override is debug-only as well. Installing over a build signed with another key uninstalls it first, so the release and debug runs can share one emulator, and on a phone that wipes the installed copy and its settings. The app opens on whichever screen was last showing, so `open_home` taps the back arrow until home, and `open_screen <row tag>` goes from home to a nested screen.

The update check has JVM tests of its own. A saved Releases API response in `app/src/test/resources`, captured from the real endpoint, feeds the parser, and fakes of the network, store and installer interfaces drive the controller through each outcome.

Every bug found on a real device so far was in the Android integration, not the recognizer:

- overlay windows not receiving touches
- strips left permanently inert after a gesture fired
- coordinates measured against the wrong display

None of that is reachable from a JVM test.

Each stop of the service and each change to the navigation setting goes to `stop_log.txt` as one line, and Troubleshooting shows the newest ones. A switch-off, by the user or by HyperOS, is caught as the service unbinds. A force-stop or another kill doesn't run any code in the dying process. The next start reads its reason from `ApplicationExitInfo` instead. An update is recorded by the new version, on `ACTION_MY_PACKAGE_REPLACED`. A change to `force_fsg_nav_bar` or `navigation_mode` is logged with its old and new values and how it was seen: live, as the service started, at boot, or written by HyperGesture itself. `e2e/stop-notice.sh` checks that a switch-off, a navigation change, a force-stop and an update each leave their own line. The file is in the same directory as `stuck_streams.txt`:

```sh
adb shell cat /sdcard/Android/data/com.h3nc4.hypergesture/files/stop_log.txt
```

The stop notice depends on Autostart for a reboot. With Autostart on, a service that HyperOS left off at boot gets the **Gestures stopped** notice from `BootCompletedReceiver`, and tapping it opens HyperGesture's page under Accessibility. With Autostart off, the same reboot on the Redmi Note 15 Pro posts nothing. The app's process then starts only when SystemUI binds the quick settings tile, and the notice is not posted. A force stop is the reliable way to test this, since it removes the service from the setting without running the unbind that would post the notice early. A notice already posted for the same stop is not posted again after the reboot.

The strips can still be left held by a touch stream that never ends, as seen on the Redmi 14. `service/StreamHold.kt` releases them after 2 s without a touch event. A finger kept that still loses only its replay. Once a replay has started, the limit is 9065 ms from its start instead, the longest replay hold plus one second. Each release appends a report with the recent overlay events to `stuck_streams.txt`, and Troubleshooting shows the latest one. The file is in app-specific external storage. `adb pull` reads it from a release build, where `run-as` cannot:

```sh
adb pull /sdcard/Android/data/com.h3nc4.hypergesture/files/stuck_streams.txt
```

The gesture settings have a Keyboard group with one switch for the bottom strip and one for the side strips, both off by default. Off, a strip keeps its full size over a shown keyboard and a swipe out of the keyboard works, at the cost of lag on a key at the edge. On, the strip steps aside. The side strips end at the keyboard's top and the bottom strip keeps only the navigation-bar inset, which is one pixel when the bar is hidden. Each switch acts alone, and a change refits the strips through the reinstall every settings write causes. A held key then repeats at once, and the keyboard gets keys typed by two thumbs near an edge in the order they were pressed. The IME is below every overlay in Z order, and the window manager gives a window only the insets of windows above it, so `service/KeyboardWatch.kt` reads the IME insets of the display's window metrics at every touch down anywhere. Its `FLAG_WATCH_OUTSIDE_TOUCH` window hears each one as `ACTION_OUTSIDE` without coordinates. While a keyboard shows, `service/KeyboardFollow.kt` reads the insets again every 500 ms. The strips then grow back within a second of an app hiding its keyboard with no touch. The rereads stop at the first read without a keyboard. A push signal for that exists only as `TYPE_WINDOWS_CHANGED` for the IME window, and the framework tracks windows for a service only when it declares both `canRetrieveWindowContent` and `flagRetrieveInteractiveWindows`. The first lets the service read the screen, which the privacy section of the README rules out. `TYPE_WINDOW_STATE_CHANGED` arrives without that access, but a window sends it on gaining focus, which the IME window doesn't do.

A touch on a strip that is plainly not a gesture still waits for its release before its replay. Handing it back while the finger is down with `StrokeDescription.continueStroke` cannot work, because the framework's `MotionEventInjector` cancels an injected gesture at every real touch event. An emulator probe confirmed it. The first continuation was cancelled at the finger's first move and the last one at its release, so a vertical scroll that starts in a side strip still plays back after the finger lifts.

A strip touch made while another finger is on the screen is dropped rather than replayed. The same `MotionEventInjector` cancels every real finger still down when a gesture is injected, and the app under them then ignores those fingers until all of them lift, which froze the controls of multi-touch games. Strips watch outside touches, whose down time is that of the whole touch, so `gesture/SharedTouch.kt` knows the strip finger joined a touch already under way when no outside window heard a touch begin at its own down time. A strip also gets a move whenever any finger of a split touch changes, and a move that leaves its own pointer as it was means another finger went down, moved or lifted. `e2e/shared-touch.sh` checks both on the touch probe, a debug-only activity at `app/src/debug` that logs every touch it receives.

The bottom strip is the edge width tall above whichever is higher, the navigation bar inset or the bottom of the system's mandatory gesture zone. In gesture navigation the system claims a swipe that starts in that zone even above the bar, so a strip ending inside it never sees the swipe. The strip used to have a fixed floor of 52 dp in place of the measured zone, which made the edge width do nothing below about 30 dp, so a thin strip still covered half of an app's bottom bar and every tap there waited for a replay. `e2e/bottom-bar.sh` switches the emulator to gesture navigation and sets the width with the slider on Gesture settings. At the default and the minimum width it taps the bottom bar of a debug-only activity twice, just above where the strip should end and inside it. Each tap must click once. The first is never replayed.

## Releasing

Signing material lives outside git:

- `android.keystore` at the repository root
- `KEYSTORE_PASSWORD` in `.env`, gitignored and sourced by `scripts/build-apk.sh`

```sh
./scripts/build-apk.sh 1.0.0   # produces ./hypergesture.apk
```

`scripts/build-apk.sh` passes the keystore and the password to Docker as BuildKit secrets, mounted for the one `RUN` that signs, so no layer and no build arg holds either. `.dockerignore` keeps every keystore out of the build context. With either piece missing, the release build is signed with the debug key rather than failing, so it still installs on an emulator. The `Lint, test and build` check runs `assembleRelease` that way on every pull request, so an R8 or proguard break fails there rather than at the tag.

CI and the release build run with `--dependency-verification=strict` against the checksums in `gradle/verification-metadata.xml`, while a local build only warns on a mismatch. On a Renovate pull request, CI regenerates that file and pushes it to the branch before the checks run. After any other dependency bump, regenerate it inside the dev container and review the diff before committing it:

```sh
gradle --no-daemon --write-verification-metadata sha256 lint test jacocoTestReport assembleDebug assembleRelease
```

**Back up the keystore somewhere off this machine.** Android identifies an app by its signing certificate, so an update signed with a different key is refused by every device that already has HyperGesture on it, and the only recovery is a new package name. `android.keystore` and `.env` are gitignored and must never be committed, which also means git is not a backup: keep the key and its password in a password manager, `base64` the keystore if the manager only takes text.

Pushing a `v*.*.*` tag runs the same build in CI and attaches the APK to a GitHub release. That needs two repository secrets, `ANDROID_KEYSTORE_B64` (`base64 -w0 android.keystore`) and `KEYSTORE_PASSWORD`. Unlike a local build, CI stops with an error when either is missing rather than publishing an APK signed with the debug key. `scripts/check-release.sh` then fails the release before anything is published when the tag is not exactly `vMAJOR.MINOR.PATCH`, when `versionCode` is not above the one at the previous tag, or when the certificate `apksigner verify --print-certs` reports differs from the digest pinned in `site/src/facts.ts`. The build and the verify both run in the dev image resolved once to its digest. After a release, CI bumps `versionCode` on `main`, because Android refuses an install whose `versionCode` went backwards.

## Update check

The update check under `update/` is off by default and is the only code that opens a connection. The activity's view model runs it on app open at most once a day, plus **Check now** on the Updates screen, and home's Updates row reads **Update available** with the version once it finds a newer release. The accessibility service never calls it, and nothing runs it in the background. It asks `https://api.github.com/repos/h3nc4/HyperGesture/releases/latest` and compares the tag, `v1.2.3`, with the installed `versionName`, `1.2.3`, which `scripts/version.sh` writes from that same tag. `versionCode` plays no part, since the API doesn't publish it.

Redirects are followed by hand, so every hop has to be HTTPS to `api.github.com`, `github.com` or a `*.githubusercontent.com` asset host. `res/xml/network_security_config.xml` refuses cleartext and user-added certificates. The APK is written to `noBackupFilesDir` and has to match the asset's `digest`, and an asset GitHub published without one is refused before it downloads. A body longer than the asset's `size` is cut off. It then goes to `PackageInstaller` as a session that requires the user's confirmation, and the file is deleted once the session holds its copy. Coming back to the app with no answer from that prompt ends the wait, so a blocked or ignored prompt leaves **Download and install** free for another try. Android refuses that session when the APK is signed with another key, so a debug build cannot install a release. A debug build from main usually meets the earlier refusal, `INSTALL_FAILED_VERSION_DOWNGRADE`, because main's `versionCode` already sits past the released one.

A debuggable build reads its version from a global setting when one is set, so an emulator can test both answers without a rebuild:

```sh
adb shell settings put global hypergesture_version_name 0.9.0   # offered the latest release
adb shell settings put global hypergesture_version_name 99.0.0  # reads as up to date
adb shell settings delete global hypergesture_version_name
```

The last check time and answer sit in the `update_check` DataStore, so a second open on the same day doesn't send a request. **Check now** skips that limit.

## Website

`site/` builds hypergesture.h3nc4.com with Astro into static HTML and CSS, with no client JavaScript. The English strings are in `site/src/i18n/en.ts` and the Brazilian Portuguese ones in `site/src/i18n/pt.ts`, which render `/` and `/pt/` from the same components. Add a string to both files, since `pt.ts` is declared with the type of the English object and `npm run build` runs `astro check` first, which fails on a string missing from `pt.ts`.

The host has no Node, so run npm in the pinned image the site workflow uses:

```sh
node_image=docker.io/library/node:24.22.1-slim@sha256:55fb5f5a527ea2c5c4a95f963e48ef90aa38c7b346054fdc8ee9957a2b55d205
docker run --rm -it -u "$(id -u):$(id -g)" -e HOME=/tmp -v "${PWD}/site:/site" -w /site "${node_image}" npm ci
docker run --rm -it -u "$(id -u):$(id -g)" -e HOME=/tmp -v "${PWD}/site:/site" -w /site "${node_image}" npm run build
docker run --rm -it -u "$(id -u):$(id -g)" -e HOME=/tmp -v "${PWD}/site:/site" -w /site "${node_image}" npm run check
docker run --rm -it -u "$(id -u):$(id -g)" -e HOME=/tmp -v "${PWD}/site:/site" -w /site -p 4321:4321 "${node_image}" npx astro dev --host 0.0.0.0
```

`npm run check` fails when a built page weighs more than 100 KB with the font and every file it loads, when a link points at an id or a page missing from `dist/`, when a page lacks its `og:image` or the image file is missing, when a page contains a `<script>`, an inline event handler or a `javascript:` URL, which the zone's `script-src 'none'` blocks, or when `robots.txt` or a page listed in `sitemap.xml` is missing.

The link preview cards in `site/public/og/` are committed PNGs, rendered from `site/og/template.html` with the hero strings of each language. After changing that template or the hero strings, run `CHROME=<path to chrome-headless-shell> site/scripts/og-images.sh` after `npm ci` and commit both PNGs.

The version, the APK size and the signing certificate come from the `VERSION`, `APK_SIZE` and `CERT_SHA256` environment variables, read by `site/src/facts.ts` at build time. Unset, they fall back to v1.0.0. `MIN_ANDROID` sets the Android version and defaults to 11. The QR code for the APK link is generated during the build as inline SVG.

The site deploys as an assets-only Cloudflare Worker named `hypergesture-site`, with no script, on the custom domain in `site/wrangler.toml`. The `HyperGesture Site` workflow builds and checks it on every pull request, where its `Site build gate` job fails unless the build passed, and deploys on a push to main touching `site/`, reading the version and size of the latest release from the GitHub API. The release workflow calls the same workflow after publishing, with the version, size and certificate of the APK it built. Both deploys need the repository secret `CLOUDFLARE_API_TOKEN`. To deploy by hand, build first, then run `npx wrangler@<version> deploy` in `site/` with that token in the environment, taking the version from `wranglerVersion` in `.github/workflows/site.yaml`.
