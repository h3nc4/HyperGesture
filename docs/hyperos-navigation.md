# HyperOS navigation

The gesture service does not depend on any of this. Everything here concerns the optional second capability: getting HyperOS to hide its three-button navigation bar.

## Current behaviour

`navigation/HyperOSNavigationIntegration.kt` fires the vendor settings intent:

```kotlin
startActivity(
    Intent("com.android.settings.NAVIGATION_MODE_SETTINGS")
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
)
```

Confirmed working on a Redmi 14 running Android 16 and HyperOS OS3.0. It opens the navigation-mode screen and the user taps the option. `adb shell am start` reaches that screen by the same `ActivityManager.startActivity` path, so no privileged permission is involved.

On a POCO X7 Pro running Android 17 and HyperOS 4 the same screen opens, but with a third-party launcher choosing gesture navigation there changes nothing and the buttons stay.

Choosing gesture navigation there hides the bar and gains screen space. It does not give a third-party launcher working native gestures, so HyperGesture's own recognizer remains the thing that performs navigation.

## Keeping the bar hidden

HyperOS shows the bar again after a reboot or a launcher change. The opt-in **Keep the bar hidden** switch on the setup screen puts it back, once the user has granted the app `WRITE_SECURE_SETTINGS` from a computer:

```bash
adb shell pm grant com.h3nc4.hypergesture android.permission.WRITE_SECURE_SETTINGS
```

On a Xiaomi phone that grant also needs the Mi-account "USB debugging (Security settings)" toggle. Shizuku's server runs as the same `adb shell` user, so a Shizuku route would need that toggle too, plus a helper app at runtime. The grant gives the same privilege with neither.

`navigation/NavigationKeeper.kt` writes two settings and reads them back:

| Table | Key | Value |
| --- | --- | --- |
| global | `force_fsg_nav_bar` | `1`, the MIUI full-screen gestures switch |
| secure | `navigation_mode` | `2`, gestural in AOSP |

It runs inside the accessibility service. It writes once when the service binds, which also covers boot, and again whenever a `ContentObserver` sees either setting change. It never polls. Turning the switch off unregisters the observer. Without the grant the screen shows the command in place of the switch.

The buttons come back whenever gestures stop, because a phone with neither gestures nor buttons has no way home. The service writes `0` to both keys as it unbinds, and a kill that skips the unbind is caught at the next boot or app resume, through a flag the keeper sets before it hides the bar.

The emulator suite `e2e/navigation-keeper.sh` covers the grant, the switch, a reset of each key, the buttons coming back on an unbind and on a kill, and a rebind. The emulator is not HyperOS. The suite sets the debug-only `hypergesture_integration` global setting to `hyperos` to reach the HyperOS integration. Whether these two keys alone hide the bar on HyperOS is answered under "Checked on the Redmi Note 15 Pro" below.

## Checked on the Redmi Note 15 Pro

One pass on a Redmi Note 15 Pro (`25080RABDC`) running HyperOS OS3.0 and Android 16, with HyperGesture 2.4.0 and Niagara as the home app.

- **Keys alone hide the bar.** With both keys at `0` the three-button bar shows. Turning **Keep the bar hidden** on writes `force_fsg_nav_bar=1` and `navigation_mode=2`, and the bar goes. `cmd overlay list` shows `threebutton`, `transparent` and `gestural` all disabled, so no overlay command is needed.
- **Reboot.** HyperOS resets both keys to `0` at boot, the bar shows for about two seconds, and the keeper writes them back as the service starts. The user did not open the app.
- **Launcher change.** Switching the home app to the system launcher and back to Niagara leaves the bar hidden both times. `stop_log.txt` shows HyperOS flipping `force_fsg_nav_bar` to `0`, seen live, and the keeper writing `1` back within the same second.
- **Usage access.** Returning from the system usage access screen turns the app switching row on without a tap.

## Force stop with the keeper on

A force stop, by HyperOS or by the user, kills the process before it can write to Settings. Both keys stay at `1` and `2`, and the service leaves `enabled_accessibility_services`. On the Redmi Note 15 Pro the user then has neither the bar nor working system gestures, and the edge swipes do nothing. Niagara's own swipes still open its app list.

The app is not safe against this, and it cannot defend itself from inside, since a stopped app doesn't receive broadcasts and its alarms and jobs are cancelled. The **Keep the bar hidden** row says so beside its switch, in every language. Opening HyperGesture from Niagara's app list ends it. The resume reads the kill flag the keeper set, writes `0` to both keys, and the bar returns within seconds. The same resume posts the stop notice.

## Turning gestures back on

HyperOS takes HyperGesture out of `enabled_accessibility_services` on events such as Ultra Battery Saver. With the same grant, the opt-in switch named **Turn gestures back on**, below the keeper's, puts it back and sets `accessibility_enabled` to `1`. Without the grant nothing is written and the setup screen shows the grant command alone.

A removal by HyperOS and one by the user in Settings are the same write to the same setting, and nothing in either marks who made it. So the restore has its own switch, off by default. A removal within a minute of a restore is taken as the user's. The app leaves it and records it, so neither boot nor an app resume puts it back until the service runs again. The same rule stops a loop with a ROM that keeps removing it.

HyperOS also kills apps as the user clears Recents, unless they are locked there. With Autostart off it then refuses to start the service again (`AutoStartManagerService: Reject RestartService`), and Android lists it under `Crashed services` in `dumpsys accessibility`. The service stays in `enabled_accessibility_services`, but Android won't bind it until the switch goes off and on. The same restore does that when it finds the service listed and not running after three seconds. The user's own switch-off never leaves it listed, so the one-minute rule doesn't apply.

`setup/ServiceRestore.kt` holds the check, which runs on the stop notice's path: as the service unbinds, at boot and on each app resume. A force stop also drops the service from the setting, and a stopped app doesn't get broadcasts until the user opens it. The restore then happens at that app resume. Each restore, and each removal the app leaves alone, goes to the failure record in Diagnostics.

The emulator suite `e2e/service-restore.sh` covers the switch shown off and a removal left alone while it is off. `e2e/service-restore-on.sh` covers a removal put back, a second removal left alone, a crashed service started again and a removal without the grant.

## TODO: apply the overlay directly

Opening a settings window is a poor substitute for doing the thing. The state to reach is this one:

```bash
cmd overlay enable com.android.internal.systemui.navbar.gestural
```

`cmd overlay list` shows the current state.

This is blocked because the call needs `android.permission.CHANGE_OVERLAY_PACKAGES`, which is signature-level, so only the platform signer can hold it. If a route ever appears that does not require a signature permission, replacing the settings intent with a direct overlay call is the change to make.

## Routes already closed

| Route | Why it fails |
| --- | --- |
| `cmd overlay enable ...` from the app | `CHANGE_OVERLAY_PACKAGES` is signature-level |
| Writing `Settings.Secure` `navigation_mode` without a grant | `WRITE_SECURE_SETTINGS` is signature, privileged or development, and only adb grants the last |
| Shizuku | Apache-2.0 and legally forkable, yet its privileged server still has to be started by ADB or root, and it runs as the same user the adb grant comes from |

Community consensus through 2025 and 2026 is that no ADB-free way exists to force native gestures for a third-party launcher. Lawnchair closed its own issue on this as not planned.

## Also unfinished

Auto-clicking the toggle once the settings screen opens, using the app's own accessibility service (`findAccessibilityNodeInfosByText` with `ACTION_CLICK`). That needs only public APIs and no extra permission, but it is fragile:

- labels are localised
- view ids change between builds
- HyperOS versions drift

Do it only as best-effort, with a manual fallback.

HyperOS also resets the navigation mode across a reboot. `boot/BootCompletedReceiver.kt` logs the mode it finds at warn level, which this ROM keeps while it drops info logs. Only the keeper above restores the mode, and only after the grant. The same receiver writes the buttons back when the keeper had hidden them and the service did not return with the boot, and it posts the stop notice.
