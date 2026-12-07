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

# A finger resting on the left strip leaves the right edge working after half a second.
# Needs a device from e2e/device.sh, and sendevent because `input` has only one finger.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry
warm_input

# slide <x> - moves the finger of the last slot named sideways, in display pixels.
slide() {
  ev 3 53 $(($1 * TOUCH_MAX_X / (WIDTH - 1)))
  ev 0 0 0
}

multitouch

echo >&2
echo "== a right swipe goes back while a finger rests on the left strip ==" >&2
open_home
reset_log
rest="$(finger 0 100 2 "${MID_Y}")"
send "${rest}"
sleep 0.8
# Every sendevent is a process, so a few long steps keep the swipe quick enough to arm.
swipe_batch="$(finger 1 101 "${RIGHT_X}" "${MID_Y}")"
for step in 1 2 3 4 5; do
  swipe_batch="${swipe_batch}$(slide $((RIGHT_X - step * 60)))"
done
swipe_batch="${swipe_batch}$(lift 1)"
send "${swipe_batch}"
sleep 2
assert_log "the other edges came back while the left strip held the touch" "OTHER_EDGES_LIVE while LEFT"
assert_log "the right swipe fires Back" "GESTURE_FIRED RIGHT Back"
rest="$(lift 0 last)"
send "${rest}"
sleep 1
assert_no_log "the resting finger fires nothing" "GESTURE_FIRED LEFT"

echo >&2
echo "== every strip takes touches again once both fingers lift ==" >&2
open_home
reset_log
swipe 2 "${MID_Y}" 300 "${MID_Y}" 120
sleep 2
assert_log "a left swipe afterwards still fires Back" "GESTURE_FIRED LEFT Back"

report "OTHER EDGES"
