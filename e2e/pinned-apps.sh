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

# A pinned app pauses the strips and the unpin resumes them. With the keeper on, the pause brings
# the buttons back for the unpin. Expects a device prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
geometry

KEEPER_STORE='files/datastore/navigation_keeper.preferences_pb'

original_fsg="$(setting global force_fsg_nav_bar)"
original_mode="$(setting secure navigation_mode)"

debuggable=''
if "${ADB_BIN}" shell dumpsys package "${PKG}" 2>/dev/null | grep -q 'pkgFlags=.*DEBUGGABLE'; then
  debuggable=1
fi

# keeper_store <on|off> - the keeper switch, written to its store while the app is stopped. A
# debuggable build lets run-as write it, and the bytes are one DataStore boolean named enabled.
keeper_store() {
  "${ADB_BIN}" shell am force-stop "${PKG}" >/dev/null
  if [ "$1" = 'on' ]; then
    "${ADB_BIN}" shell run-as "${PKG}" sh -c \
      "'mkdir -p files/datastore && printf \"\\012\\015\\012\\007enabled\\022\\002\\010\\001\" >${KEEPER_STORE}'"
  else
    "${ADB_BIN}" shell run-as "${PKG}" rm -f "${KEEPER_STORE}" >/dev/null 2>&1 || true
  fi
}

restore_device() {
  "${ADB_BIN}" shell am task lock stop >/dev/null 2>&1 || true
  if [ -n "${debuggable}" ]; then
    keeper_store off
    "${ADB_BIN}" shell settings delete global hypergesture_integration >/dev/null 2>&1 || true
    "${ADB_BIN}" shell pm revoke "${PKG}" "${PERMISSION}" >/dev/null 2>&1 || true
    restore_setting global force_fsg_nav_bar "${original_fsg}"
    restore_setting secure navigation_mode "${original_mode}"
    # The force-stop can leave the service listed but not running, so the next suite would log that stop.
    reset_log
    # shellcheck disable=SC2310 # a cleanup that fails has nothing left to report
    { set_service off && set_service on && wait_log 'SERVICE_CONNECTED'; } || true
  fi
}
trap restore_device INT TERM EXIT

# lock_mode - NONE, PINNED or LOCKED, as the activity manager holds it.
lock_mode() {
  "${ADB_BIN}" shell dumpsys activity activities 2>/dev/null | tr -d '\r' |
    sed -n 's/.*mLockTaskModeState=\([A-Z]*\).*/\1/p' | head -1
}

# pin_test_app - opens the app and pins its task the way Recents does, through startSystemLockTaskMode.
pin_test_app() {
  open_test_app
  task="$("${ADB_BIN}" shell dumpsys activity activities 2>/dev/null | tr -d '\r' |
    sed -n "s/.*\* Task{[0-9a-f]* #\([0-9]*\) .*${PKG}.*/\1/p" | head -1)"
  if [ -z "${task}" ]; then
    fail "no task of ${PKG} to pin"
    return 1
  fi
  "${ADB_BIN}" shell am task lock "${task}" >/dev/null
  pin_try=1
  mode=''
  while [ "${pin_try}" -le 10 ]; do
    mode="$(lock_mode)"
    if [ "${mode}" = 'PINNED' ]; then
      return 0
    fi
    sleep 0.5
    pin_try=$((pin_try + 1))
  done
  fail "task ${task} did not pin, the mode reads '${mode}'"
  return 1
}

unpin() {
  "${ADB_BIN}" shell am task lock stop >/dev/null
}

"${ADB_BIN}" shell am task lock stop >/dev/null 2>&1 || true
warm_input

echo >&2
echo "== pinned, a bottom swipe pauses the strips instead of going Home ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
pin_test_app && pass "the test app is pinned"
reset_log
swipe $((WIDTH / 2)) "${BOTTOM_Y}" $((WIDTH / 2)) $((HEIGHT - 600)) 120
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_PAUSED PINNED' || true
assert_log "the touch down finds the pin and pauses" 'STRIPS_PAUSED PINNED'
assert_log "the touch shows the unpin hint" 'LOCK_TASK_HINT'
assert_no_log "no gesture fires while pinned" 'GESTURE_FIRED'
expect_no_overlay "the pause leaves no window of ours"
front="$(resumed_activity)"
case "${front}" in
  *"${PKG}"*) pass "the pinned app stays in front" ;;
  *) fail "the pinned app left the front: ${front}" ;;
esac

echo >&2
echo "== the unpin resumes the strips ==" >&2
reset_log
unpin
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' 40 || true
assert_log "the reread after the unpin resumes" 'STRIPS_RESUMED'
# shellcheck disable=SC2310 # a timeout is reported below
if wait_strip 0; then
  pass "the strips are back after the unpin"
else
  fail "no bottom strip within 30 s of the unpin"
fi

echo >&2
echo "== a pin already held when the service binds pauses it at once ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
pin_test_app && pass "the test app is pinned again"
# shellcheck disable=SC2310 # the failure is reported below
set_service off || fail "the service did not unbind"
reset_log
# shellcheck disable=SC2310 # the failure is reported below
set_service on || fail "the service did not bind again"
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_PAUSED PINNED' || true
assert_log "the first install finds the pin" 'STRIPS_PAUSED PINNED'
assert_no_log "a pin found with no touch shows no hint" 'LOCK_TASK_HINT'
expect_no_overlay "the bound service puts up no window"
reset_log
unpin
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' 40 || true
assert_log "the unpin resumes the bound service" 'STRIPS_RESUMED'
# shellcheck disable=SC2310 # a timeout shows as the failed cases that follow
wait_strip 0 || echo "   the strips never came back after the second unpin" >&2

if [ -z "${debuggable}" ]; then
  echo "   release build, which ignores the integration override, so the keeper cases are skipped" >&2
  report "PINNED APPS"
  exit
fi

echo >&2
echo "== with the keeper on, a pin brings the buttons back and the unpin hides them again ==" >&2
"${ADB_BIN}" shell settings put global hypergesture_integration hyperos >/dev/null
"${ADB_BIN}" shell pm grant "${PKG}" "${PERMISSION}"
keeper_store on
# shellcheck disable=SC2310 # the failure is reported below
set_service on || fail "the service did not bind with the keeper on"
expect_settings "the keeper hides the bar before the pin" 1 2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
pin_test_app && pass "the test app is pinned with the keeper on"
reset_log
swipe $((WIDTH / 2)) "${BOTTOM_Y}" $((WIDTH / 2)) $((HEIGHT - 600)) 120
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_PAUSED PINNED' || true
assert_log "the pin pauses with the keeper on" 'STRIPS_PAUSED PINNED'
expect_settings "the buttons are back while pinned" 0 0
reset_log
unpin
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' 40 || true
assert_log "the unpin resumes with the keeper on" 'STRIPS_RESUMED'
expect_settings "the keeper hides the bar again after the unpin" 1 2

report "PINNED APPS"
