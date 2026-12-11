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

# With the bottom switch off the bottom edge passes touches through and the sides still go back.
# Needs a device from e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry

# A failed case would leave the switch off for every later suite.
restore_switch() {
  LAST_STRIP=RIGHT
  # shellcheck disable=SC2310 # a switch left off is the case this cleanup exists for
  { open_screen row_gesture_settings switch_bottom_edge && set_toggle_id switch_bottom_edge true; } >/dev/null 2>&1 || true
}
trap restore_switch INT TERM EXIT

# set_bottom <true|false> - the Bottom edge switch on the Gesture settings screen.
set_bottom() {
  open_screen row_gesture_settings switch_bottom_edge
  set_toggle_id switch_bottom_edge "$1"
}

warm_input

echo >&2
echo "== the bottom edge works while its switch is on ==" >&2
open_test_app
reset_log
swipe $((WIDTH / 2)) "${BOTTOM_Y}" $((WIDTH / 2)) $((HEIGHT - 600)) 120
sleep 2
assert_log "a bottom swipe fires Home" "GESTURE_FIRED BOTTOM Home"

echo >&2
echo "== the bottom edge passes touches through while its switch is off ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_bottom false; then
  pass "the bottom edge switch is off"
  LAST_STRIP=RIGHT
else
  fail "could not switch the bottom edge off"
fi
sleep 3
open_test_app
reset_log
swipe $((WIDTH / 2)) "${BOTTOM_Y}" $((WIDTH / 2)) $((HEIGHT - 600)) 120
sleep 2
assert_no_log "a bottom swipe fires nothing" "GESTURE_FIRED BOTTOM"
assert_no_log "the bottom strip is not installed" "strip BOTTOM installed"

echo >&2
echo "== the side edges still go back with the bottom edge off ==" >&2
open_test_app
reset_log
swipe 2 "${MID_Y}" 300 "${MID_Y}" 120
sleep 2
assert_log "a left swipe fires Back" "GESTURE_FIRED LEFT Back"
open_test_app
reset_log
swipe "${RIGHT_X}" "${MID_Y}" $((RIGHT_X - 300)) "${MID_Y}" 120
sleep 2
assert_log "a right swipe fires Back" "GESTURE_FIRED RIGHT Back"

echo >&2
echo "== the bottom edge works again once its switch is back on ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the case below then fails too
if set_bottom true; then
  pass "the bottom edge switch is on"
  LAST_STRIP=BOTTOM
else
  fail "could not switch the bottom edge on"
fi
sleep 3
open_test_app
reset_log
swipe $((WIDTH / 2)) "${BOTTOM_Y}" $((WIDTH / 2)) $((HEIGHT - 600)) 120
sleep 2
assert_log "a bottom swipe fires Home again" "GESTURE_FIRED BOTTOM Home"

report "BOTTOM EDGE"
