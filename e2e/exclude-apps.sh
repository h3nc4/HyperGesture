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

# An app ticked in Apps without gestures pauses the strips while it is in front, and the service
# asks for window events only while the list has an app. Expects a device prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry

EXCLUDED='com.android.settings'
ROW="excluded_app_${EXCLUDED}"
# accessibility_service_config.xml asks for no event types, which dumpsys prints as an empty value.
MAIN_EVENT_TYPES=''
WATCHING_EVENT_TYPES='TYPE_WINDOW_STATE_CHANGED'

# A failed case can leave Settings ticked, which every later suite opening Settings would read as missing strips.
ticked=''
restore_device() {
  if [ -n "${ticked}" ]; then
    # shellcheck disable=SC2310 # best effort on the way out
    set_excluded false >/dev/null 2>&1 || true
  fi
  "${ADB_BIN}" shell input keyevent KEYCODE_HOME >/dev/null 2>&1 || true
}
trap restore_device INT TERM EXIT

# event_types - the eventTypes value dumpsys accessibility shows for our bound service.
event_types() {
  "${ADB_BIN}" shell dumpsys accessibility 2>/dev/null | tr -d '\r' |
    sed -n 's/.*Service\[label=HyperGesture,.* eventTypes=\([^,]*\),.*/\1/p' | head -1
}

# has_event_types - whether dumpsys shows a bound service of ours at all.
has_event_types() {
  "${ADB_BIN}" shell dumpsys accessibility 2>/dev/null | tr -d '\r' |
    grep -q 'Service\[label=HyperGesture,.* eventTypes='
}

# expect_event_types <description> <value> - up to ten seconds for dumpsys to show that value.
expect_event_types() {
  types_try=1
  shown=''
  while [ "${types_try}" -le 20 ]; do
    # shellcheck disable=SC2310 # a missing service is the retry signal, not an error
    if has_event_types; then
      shown="$(event_types)"
      if [ "${shown}" = "$2" ]; then
        pass "$1"
        return 0
      fi
    fi
    sleep 0.5
    types_try=$((types_try + 1))
  done
  fail "$1 (eventTypes='${shown}', expected '$2')"
}

# set_excluded <true|false> - ticks or unticks Settings, found through the picker's search.
set_excluded() {
  open_screen row_excluded_apps excluded_apps_search
  # shellcheck disable=SC2310 # a missing field shows as the toggle failing below
  tap_id excluded_apps_search || true
  sleep 1
  "${ADB_BIN}" shell input text Settings >/dev/null
  sleep 1
  set_toggle_id "${ROW}" "$1"
}

open_excluded() {
  "${ADB_BIN}" shell am start -W -a android.settings.SETTINGS >/dev/null 2>&1 || true
}

leave_to_launcher() {
  "${ADB_BIN}" shell input keyevent KEYCODE_HOME >/dev/null
}

echo >&2
echo "== with an empty list the service asks for the event types it has on main ==" >&2
expect_event_types "no event types with nothing excluded" "${MAIN_EVENT_TYPES}"
leave_to_launcher
# shellcheck disable=SC2310 # a timeout shows as the failed cases that follow
wait_strip 0 || echo "   the strips never settled before the cases" >&2
reset_log
open_excluded
sleep 3
assert_no_log "Settings does not pause while nothing is excluded" 'STRIPS_PAUSED'
leave_to_launcher

echo >&2
echo "== a ticked app pauses the strips while it is in front ==" >&2
ticked=1
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_excluded true; then
  pass "Settings is ticked in Apps without gestures"
else
  fail "could not tick Settings in Apps without gestures"
fi
expect_event_types "window changes are asked for while an app is excluded" "${WATCHING_EVENT_TYPES}"
leave_to_launcher
# shellcheck disable=SC2310 # a timeout shows as the failed cases that follow
wait_strip 0 || echo "   the strips never came back on the launcher" >&2
reset_log
open_excluded
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_PAUSED EXCLUDED_APP' || true
assert_log "opening Settings pauses" 'STRIPS_PAUSED EXCLUDED_APP'
gone_try=1
count="$(overlay_count)"
while [ "${gone_try}" -le 20 ] && [ "${count}" -ne 0 ]; do
  sleep 0.5
  gone_try=$((gone_try + 1))
  count="$(overlay_count)"
done
if [ "${count}" -eq 0 ]; then
  pass "Settings in front has no window of ours over it"
else
  fail "Settings in front left ${count} overlay windows"
fi
assert_no_log "the package of the app in front is never logged" "${EXCLUDED}"

echo >&2
echo "== leaving the ticked app resumes ==" >&2
reset_log
leave_to_launcher
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'STRIPS_RESUMED' || true
assert_log "the launcher in front resumes" 'STRIPS_RESUMED'
# shellcheck disable=SC2310 # a timeout is the failed case, reported below
if wait_strip 0; then
  pass "the strips are back on the launcher"
else
  fail "the strips are back on the launcher (no bottom strip within 30 s)"
fi

echo >&2
echo "== unticking the last app restores the event types of main ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the case below then fails too
if set_excluded false; then
  ticked=''
  pass "Settings is unticked"
else
  fail "could not untick Settings"
fi
expect_event_types "no event types once the list is empty again" "${MAIN_EVENT_TYPES}"
leave_to_launcher
reset_log
open_excluded
sleep 3
assert_no_log "Settings no longer pauses" 'STRIPS_PAUSED'
leave_to_launcher

report "EXCLUDE APPS"
