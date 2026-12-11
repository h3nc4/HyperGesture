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

# A restart of the service with the keyboard open fits the strips at once, and switches turned back off give
# full strips again. Expects a device prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib
# shellcheck source-path=SCRIPTDIR source=keyboard-lib
. e2e/keyboard-lib

require_adb
geometry

trap restore_device INT TERM EXIT

# On a fresh device the first stream arrives stretched, and here that stream is the scroll to Gesture settings.
warm_input

read_full_sizes

echo >&2
echo "== a restart of the service with the keyboard open fits at once ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_switches true true; then
  pass "both switches are on"
else
  fail "could not switch both on"
fi
reset_log
# shellcheck disable=SC2310 # the failure is reported below
keyboard_up || fail "the keyboard never showed"
shown="$(last_sizes SHOWN)"
expect_fit "with both on, every strip is short" "${shown}" short short
reset_log
# shellcheck disable=SC2310 # the failure is reported below
set_service off || fail "the service did not unbind"
# shellcheck disable=SC2310 # the failure is reported below
set_service on || fail "the service did not bind again"
# shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
wait_log 'KEYBOARD_SHOWN' 10 || true
assert_log "the new strips log the keyboard with no touch" 'KEYBOARD_SHOWN top=[0-9]\{3,\} strips'
shown="$(last_sizes SHOWN)"
expect_fit "the new strips are fitted to the open keyboard" "${shown}" short short
keyboard_down
expect_restored "hiding the keyboard restores every strip"

case_with "switches back off give full strips again" false false full full

report "KEYBOARD RESTART"
