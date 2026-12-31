# HyperGesture

> Edge gestures for Xiaomi HyperOS, so you can keep the launcher you actually like.

HyperOS ties its gesture navigation to the stock launcher. Switch to Nova, Niagara or Lawnchair and the phone drops you back to three buttons. HyperGesture brings the gestures back with one app, without root, ADB, Shizuku or a computer. It works on any phone with Android 11 or newer.

If you do have ADB or Shizuku, one optional permission lets HyperGesture also keep the navigation bar hidden after HyperOS brings it back. Grant it with `pm grant com.h3nc4.hypergesture android.permission.WRITE_SECURE_SETTINGS` from `adb shell` or from a Shizuku shell such as `rish`.

**[Download the latest release](https://github.com/h3nc4/HyperGesture/releases/latest)** · [hypergesture.h3nc4.com](https://hypergesture.h3nc4.com), the install guide in 23 languages

⚠️ If Play Protect blocks the install, the site's [install steps](https://hypergesture.h3nc4.com/#install) explain it. If the gestures stop, a notification leads back to the Accessibility switch, and the app's Troubleshooting screen has the fixes.

## Gestures

| Gesture | Does |
| --- | --- |
| Swipe in from the left or right edge | Back |
| Swipe up from the bottom edge | Home |
| Swipe up from the bottom and hold | Recent apps |
| Swipe right or left along the bottom edge | Previous or next app, once app switching is on |
| Touch and hold the middle of the bottom edge | Circle to Search, once it is on |

In landscape the first bottom swipe only shows a pill, and a second one within 2 seconds goes Home, as HyperOS does in games. Every distance and delay is adjustable in the app's Gesture settings, and so is the side strips' place on their edge, at the top, middle or bottom. The settings can be exported to a text file and imported back through the system file picker, with no permission.

Each edge has its own switch in Gesture settings, so the bottom edge can be turned off and left to a third-party gesture app or launcher while Back from the sides keeps working. The gestures can also step aside for a full-screen game that touches near the edges would freeze. **Pause in landscape** in Gesture settings removes the edge strips while the screen is sideways, and the **Pause gestures** tile in Control Center removes them until it is tapped again or the phone restarts. With **Keep the bar hidden** on, the navigation buttons come back for as long as a pause lasts, except a landscape pause, which leaves the bar hidden so a game starting sideways keeps the screen size it reads. **Apps without gestures** lists your apps to tick, and the strips stay away while a ticked app is in front. A pinned app pauses them as well, so the system's own unpin stays in reach.

Some apps, such as banking apps, refuse to run while any accessibility service is on. **Apps without the service** lists apps to tick, and HyperGesture switches its service off while a ticked app is in front and back on once you leave it. It writes the service out of Android's enabled list and back, so it needs the `WRITE_SECURE_SETTINGS` grant that **Keep the bar hidden** uses and the usage access that app switching uses, both given with one `adb` command each. There are no gestures while the service is off. A notice shows in the shade, and the buttons return if **Keep the bar hidden** is on. If the phone restarts or HyperGesture is updated or opened meanwhile, the service goes back at once.

## Install

1. Install `hypergesture.apk` from [the latest release](https://github.com/h3nc4/HyperGesture/releases/latest).
2. Allow restricted settings under Settings › Apps › HyperGesture › ⋮ › **Allow restricted settings**.
3. Turn it on under Settings › Accessibility › **HyperGesture**, then open the app. Its setup checklist covers the rest.

## Privacy

Gestures need an accessibility service. This one watches thin strips along the screen edges and turns a swipe into Back, Home, Recents or an app switch. Its configuration withholds window content, so it never reads the screen or what you type. It doesn't receive accessibility events either, until you tick an app under **Apps without gestures** or **Apps without the service**. From then on, and only while any app is ticked in either list, Android tells it when a window changes, and it reads the package name of that window's app, such as `com.android.settings`, to see whether a ticked app is in front. It reads nothing else from the window and never logs or saves that name. Usage access is how it sees the app in front while the service is off. Nothing about the apps you open leaves the phone, and the list you tick is left out of backups. The app goes online only for an update check that stays off until you turn it on, and then asks GitHub for the latest release. It has no ads, analytics or account.

## What it can't do

It can't switch on HyperOS's own gesture navigation, since only the system is allowed to do that. It can open the navigation settings so you can hide the three-button bar. HyperOS brings the bar back after a reboot or a launcher change, and the optional **Keep the bar hidden** switch hides it again once the permission above is granted. [docs/hyperos-navigation.md](docs/hyperos-navigation.md) has the details, and [docs/development.md](docs/development.md) covers working on the code.

## Language support

HyperGesture follows your system language, or the per-app language setting, in English, Brazilian Portuguese and Russian.

It also has Arabic, Bengali, Chinese (Simplified), Czech, Dutch, French, German, Hebrew, Hindi, Indonesian, Italian, Japanese, Polish, Romanian, Spanish, Thai, Turkish, Ukrainian, Urdu and Vietnamese, translated with DeepL. Native speakers are welcome to review them and contribute fixes to `app/src/main/res/values-<language>/strings.xml`.

## Contributors

- Henrique Almeida ([@h3nc4](https://github.com/h3nc4)), author and maintainer
- Victor Eduardo ([@victoresidoro](https://github.com/victoresidoro)), Circle to Search, the Control Center tile, edge to edge, wrapping labels, the settings backup, the side edge position, the creeping press rule, the bottom strip floor and the system snapshot of the Copy log
- DNikulshin ([@DNikulshin](https://github.com/DNikulshin)), Russian translation
- monosans ([@monosans](https://github.com/monosans)), Russian translation, the instant strip move when the keyboard hides and the restart of a listed service that HyperOS killed
- stupidgiant ([@stupidgiant](https://github.com/stupidgiant)), the check that ignores a palm on the edge

Circle to Search starts the way [MiCTS](https://github.com/parallelcc/MiCTS) and [CTSLauncher](https://github.com/chenxiaolong/CTSLauncher) do. Everyone who has sent code is on [the contributors page](https://github.com/h3nc4/HyperGesture/graphs/contributors).

## License

<!-- vale off -->
HyperGesture is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. See [LICENSE](LICENSE).

HyperGesture is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with HyperGesture. If not, see <https://www.gnu.org/licenses/>.
<!-- vale on -->

Copyright (C) 2026 Henrique Almeida and the contributors above.
