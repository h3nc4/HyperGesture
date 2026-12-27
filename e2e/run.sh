#!/bin/sh
#
# Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
#
# This file is part of HyperGesture.
#
# This program is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with this program.  If not, see <https://www.gnu.org/licenses/>.

# Every suite, in one command, against one emulator. This is what CI runs.
#
# One suite alone costs seconds instead of a boot:
#   e2e/emulator.sh && e2e/device.sh && e2e/app-switch.sh && e2e/emulator.sh -s
#
# Usage: e2e/run.sh [-a avd] [-b] [-p apk] [-k] [suite ...]
#   suite  run only these suites, by name (default: every suite)
#   -a  AVD name (default: hypergesture)
#   -b  build the debug APK while the emulator boots
#   -p  APK to test (default: debug). Point at hypergesture.apk to catch R8 breakage.
#   -k  keep the emulator running afterwards
#
# From the host, add: docker run --rm --device /dev/kvm ... -c './e2e/run.sh'

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

keep=''
build=''
boot=''
apk_arg=''
usage="usage: $0 [-a avd] [-b] [-p apk] [-k] [suite ...]"

while getopts 'a:bp:kh' opt; do
  case "${opt}" in
    a) AVD="${OPTARG}" ;;
    b) build='1' ;;
    p) apk_arg="${OPTARG}" ;;
    k) keep='1' ;;
    h)
      echo "${usage}"
      exit 0
      ;;
    *)
      echo "${usage}" >&2
      exit 2
      ;;
  esac
done
shift $((OPTIND - 1))

# keyboard stays ahead of other-edges and shared-touch, since a sendevent leaves the emulator's keyboard with no height until a reboot.
all_suites='navigation app-switch back-revert status-refresh circle-to-search landscape-confirm pause exclude-apps pinned-apps stop-notice navigation-keeper keyguard keyboard keyboard-restart other-edges bottom-edge shared-touch bottom-bar recents-lock screen-repair service-restore service-restore-on service-off-apps pause-keeper languages'
suites="${all_suites}"
if [ "$#" -gt 0 ]; then
  suites="$*"
fi
for suite in ${suites}; do
  case " ${all_suites} " in
    *" ${suite} "*) ;;
    *)
      echo "no suite named ${suite}, pick from: ${all_suites}" >&2
      exit 2
      ;;
  esac
done

export AVD

logger=''

cleanup() {
  if [ -n "${boot}" ]; then
    kill "${boot}" >/dev/null 2>&1 || true
  fi
  if [ -n "${logger}" ]; then
    pkill -P "${logger}" >/dev/null 2>&1 || true
    kill "${logger}" >/dev/null 2>&1 || true
  fi
  if [ -z "${keep}" ]; then
    e2e/emulator.sh -s >/dev/null 2>&1 || true
  else
    echo "Emulator left running (-k). Stop it with: e2e/emulator.sh -s" >&2
  fi
}

# Set before the boot, so a boot that times out still takes its emulator down.
trap cleanup INT TERM EXIT
if [ -n "${build}" ]; then
  e2e/emulator.sh &
  boot="$!"
  # The boot is the longer of the two, so the build takes the CPU the emulator leaves.
  nice -n 10 gradle --no-daemon assembleDebug
  wait "${boot}"
  boot=''
else
  e2e/emulator.sh
fi

# shellcheck disable=SC2086 # an empty apk argument must vanish, not become an empty string
e2e/device.sh ${apk_arg:+-p "${apk_arg}"}

# Every case clears logcat, so this stream is all a failed run leaves behind. It is filtered on
# the device to what tells a lost touch from a lost log, since a whole buffer can drop the link.
: >"${LOG_DIR}/logcat.txt"
(
  while :; do
    "${ADB_BIN}" logcat -v threadtime HyperGesture:V HyperGestureE2E:V HyperGestureProbe:I AndroidRuntime:E \
      ActivityManager:I ActivityTaskManager:I WindowManager:W InputDispatcher:W '*:S' \
      >>"${LOG_DIR}/logcat.txt" 2>/dev/null || true
    sleep 1
  done
) &
logger="$!"

worst=0
for suite in ${suites}; do
  echo >&2
  echo "################ ${suite} ################" >&2
  # The emulator can drop its adb connection mid-transfer, and adb reads offline until it reconnects.
  timeout 60 "${ADB_BIN}" wait-for-device || true
  "${ADB_BIN}" shell log -t HyperGestureE2E "suite ${suite}" >/dev/null 2>&1 || true
  if ! "e2e/${suite}.sh"; then
    worst=1
  fi
done

echo >&2
echo "================ E2E RESULT ================" >&2
if [ "${worst}" -ne 0 ]; then
  echo "a suite failed, see its report above" >&2
  exit 1
fi
echo "every end-to-end suite passed" >&2
