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

# With the keeper on, a pause other than landscape brings the buttons back until it ends. Expects a device
# prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
geometry

TILE="${PKG}/.setup.PauseTileService"
GESTURE_TILE="${PKG}/.setup.GestureTileService"
fsg_before="$("${ADB_BIN}" shell settings get global force_fsg_nav_bar | tr -d '\r')"
mode_before="$("${ADB_BIN}" shell settings get secure navigation_mode | tr -d '\r')"
rotation_before="$("${ADB_BIN}" shell wm user-rotation | tr -d '\r')"

# A failed case can leave the pause or the keeper on, which every later suite would trip on.
tile_paused=''
keeper_used=''
landscape_used=''
restore_device() {
  if [ -n "${tile_paused}" ]; then
    "${ADB_BIN}" shell cmd statusbar click-tile "${TILE}" >/dev/null 2>&1 || true
  fi
  case "${rotation_before}" in
    'lock '*) "${ADB_BIN}" shell wm user-rotation "${rotation_before}" >/dev/null 2>&1 || true ;;
    *) "${ADB_BIN}" shell wm user-rotation free >/dev/null 2>&1 || true ;;
  esac
  if [ -n "${landscape_used}" ]; then
    # shellcheck disable=SC2310 # a switch left on is the case this cleanup exists for
    { set_landscape_pause false; } >/dev/null 2>&1 || true
  fi
  if [ -n "${keeper_used}" ]; then
    # shellcheck disable=SC2310 # a switch left on is the case this cleanup exists for
    { open_setup switch_keep_navigation && set_toggle_id switch_keep_navigation false; } >/dev/null 2>&1 || true
    "${ADB_BIN}" shell cmd statusbar remove-tile "${GESTURE_TILE}" >/dev/null 2>&1 || true
    "${ADB_BIN}" shell settings delete global hypergesture_integration >/dev/null 2>&1 || true
    "${ADB_BIN}" shell pm revoke "${PKG}" "${PERMISSION}" >/dev/null 2>&1 || true
    restore_setting global force_fsg_nav_bar "${fsg_before}"
    restore_setting secure navigation_mode "${mode_before}"
  fi
  "${ADB_BIN}" shell cmd statusbar remove-tile "${TILE}" >/dev/null 2>&1 || true
}
trap restore_device INT TERM EXIT

# On a fresh device the first stream arrives stretched, and here that stream is the scroll to the keeper switch.
warm_input

# expect_bar <description> <force_fsg_nav_bar> <navigation_mode> - up to ten seconds for both to read so.
expect_bar() {
  bar_try=1
  while [ "${bar_try}" -le 20 ]; do
    fsg="$("${ADB_BIN}" shell settings get global force_fsg_nav_bar | tr -d '\r')"
    mode="$("${ADB_BIN}" shell settings get secure navigation_mode | tr -d '\r')"
    if [ "${fsg}" = "$2" ] && [ "${mode}" = "$3" ]; then
      pass "$1"
      return 0
    fi
    sleep 0.5
    bar_try=$((bar_try + 1))
  done
  fail "$1 (force_fsg_nav_bar=${fsg} navigation_mode=${mode}, expected $2 and $3)"
}

# expect_bar_stays <description> <force_fsg_nav_bar> <navigation_mode> - both still read so after three seconds.
expect_bar_stays() {
  sleep 3
  fsg="$("${ADB_BIN}" shell settings get global force_fsg_nav_bar | tr -d '\r')"
  mode="$("${ADB_BIN}" shell settings get secure navigation_mode | tr -d '\r')"
  if [ "${fsg}" = "$2" ] && [ "${mode}" = "$3" ]; then
    pass "$1"
  else
    fail "$1 (force_fsg_nav_bar=${fsg} navigation_mode=${mode}, expected $2 and $3)"
  fi
}

set_landscape_pause() {
  open_screen row_gesture_settings switch_pause_in_landscape
  set_toggle_id switch_pause_in_landscape "$1"
}

echo >&2
echo "== with the keeper on, a pause brings the buttons back until it ends ==" >&2
if ! "${ADB_BIN}" shell dumpsys package "${PKG}" 2>/dev/null | grep -q 'pkgFlags=.*DEBUGGABLE'; then
  echo "   release build, which ignores the integration override, so this suite has nothing to reach" >&2
  exit 0
fi
keeper_used=1
"${ADB_BIN}" shell settings put global hypergesture_integration hyperos >/dev/null
"${ADB_BIN}" shell pm grant "${PKG}" "${PERMISSION}"
"${ADB_BIN}" shell cmd statusbar add-tile "${GESTURE_TILE}" >/dev/null
"${ADB_BIN}" shell cmd statusbar add-tile "${TILE}" >/dev/null
open_setup switch_keep_navigation
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_toggle_id switch_keep_navigation true; then
  pass "the keeper is switched on"
else
  fail "could not switch the keeper on"
fi
expect_bar "the keeper hides the bar" 1 2
leave_app
reset_log
"${ADB_BIN}" shell cmd statusbar click-tile "${TILE}" >/dev/null
tile_paused=1
expect_bar "a pause brings the buttons back" 0 0
assert_log "the buttons coming back is logged" 'NAVIGATION_BUTTONS_BACK'
reset_log
"${ADB_BIN}" shell cmd statusbar click-tile "${TILE}" >/dev/null
tile_paused=''
expect_bar "the end of the pause hides the bar again" 1 2
assert_log "the bar hidden again is logged" 'NAVIGATION_RESTORED'
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' || true
assert_log "the strips come back with the bar hidden" 'STRIPS_RESUMED'

echo >&2
echo "== a landscape pause leaves the bar hidden, and a pause by hand still brings the buttons back ==" >&2
"${ADB_BIN}" shell wm user-rotation lock 0 >/dev/null
landscape_used=1
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_landscape_pause true; then
  pass "pause in landscape is switched on"
else
  fail "could not switch pause in landscape on"
fi
# shellcheck disable=SC2310 # a timeout shows as the failed cases that follow
wait_strip 0 || echo "   portrait never settled before the landscape case" >&2
reset_log
"${ADB_BIN}" shell wm user-rotation lock 1 >/dev/null
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_PAUSED LANDSCAPE' || true
assert_log "the turn to landscape pauses" 'STRIPS_PAUSED LANDSCAPE'
expect_bar_stays "the landscape pause leaves the bar hidden" 1 2
assert_no_log "the landscape pause writes no buttons back" 'NAVIGATION_BUTTONS_BACK'
"${ADB_BIN}" shell cmd statusbar click-tile "${TILE}" >/dev/null
tile_paused=1
expect_bar "a pause by hand in landscape brings the buttons back" 0 0
"${ADB_BIN}" shell cmd statusbar click-tile "${TILE}" >/dev/null
tile_paused=''
expect_bar "its end hides the bar again in landscape" 1 2
reset_log
"${ADB_BIN}" shell wm user-rotation lock 0 >/dev/null
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' || true
assert_log "the turn back to portrait resumes" 'STRIPS_RESUMED'
expect_bar_stays "portrait keeps the bar hidden" 1 2
# shellcheck disable=SC2310 # the failure is reported below
if set_landscape_pause false; then
  landscape_used=''
  pass "pause in landscape is switched off again"
else
  fail "could not switch pause in landscape off"
fi
open_setup switch_keep_navigation
# shellcheck disable=SC2310 # the failure is reported below
if set_toggle_id switch_keep_navigation false; then
  pass "the keeper is switched off again"
else
  fail "could not switch the keeper off"
fi

report "PAUSE KEEPER"
