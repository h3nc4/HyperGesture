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

# A shown keyboard leaves every strip at full size unless its switch under Keyboard in Gesture settings is on,
# and that switch steps aside only its own strips. Expects a device prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
geometry

BOTTOM_SWITCH='switch_bottom_yields_to_keyboard'
SIDES_SWITCH='switch_sides_yield_to_keyboard'

# A failed case can leave a switch on or the service off, which every later suite would trip on.
switched=''
restore_device() {
  "${ADB_BIN}" shell input keyevent KEYCODE_HOME >/dev/null 2>&1 || true
  # shellcheck disable=SC2310 # an unbound service is what this restores
  if ! service_bound >/dev/null 2>&1; then
    # shellcheck disable=SC2310 # best effort on the way out
    turn_on >/dev/null 2>&1 || true
  fi
  if [ -n "${switched}" ]; then
    # shellcheck disable=SC2310 # switches left on are the case this cleanup exists for
    { set_switches false false; } >/dev/null 2>&1 || true
    "${ADB_BIN}" shell input keyevent KEYCODE_HOME >/dev/null 2>&1 || true
  fi
}
trap restore_device INT TERM EXIT

# set_switches <bottom true|false> <sides true|false> - both switches on the Gesture settings screen.
set_switches() {
  switched=1
  open_screen row_gesture_settings "${BOTTOM_SWITCH}"
  # shellcheck disable=SC2310 # the caller reports a switch that did not turn
  set_toggle_id "${BOTTOM_SWITCH}" "$1" && set_toggle_id "${SIDES_SWITCH}" "$2"
}

# keyboard_up - focuses the search field on Excluded apps. The service reads the keyboard at a touch, so
# the field is tapped again until it logs one.
keyboard_up() {
  open_screen row_excluded_apps excluded_apps_search
  up_try=1
  while [ "${up_try}" -le 4 ]; do
    # shellcheck disable=SC2310 # a missing field is the retry signal
    tap_id excluded_apps_search || true
    # shellcheck disable=SC2310 # a timeout is the retry signal
    if wait_log 'KEYBOARD_SHOWN' 8; then
      return 0
    fi
    up_try=$((up_try + 1))
  done
  return 1
}

# keyboard_down - the first Back only closes the keyboard.
keyboard_down() {
  "${ADB_BIN}" shell input keyevent KEYCODE_BACK >/dev/null
  # shellcheck disable=SC2310 # a timeout is reported by the assertion that follows
  wait_log 'KEYBOARD_HIDDEN' || true
}

# last_sizes <SHOWN|HIDDEN> - the three strip sizes of the latest such line, left then right then bottom.
last_sizes() {
  gesture_log | sed -n "s/.*KEYBOARD_$1 .*strips //p" | tail -1
}

# part <1|2|3> <sizes> - one strip's WxH.
part() {
  printf '%s\n' "$2" | awk -v n="$1" '{print $n}'
}

# expect_fit <description> <sizes> <sides full|short> <bottom full|short> - against the sizes read with no keyboard.
expect_fit() {
  fit_ok=1
  for fit_strip in 1 2 3; do
    if [ "${fit_strip}" -eq 3 ]; then
      fit_want="$4"
    else
      fit_want="$3"
    fi
    case "${fit_strip}" in
      1) fit_full="${FULL_LEFT}" ;;
      2) fit_full="${FULL_RIGHT}" ;;
      *) fit_full="${FULL_BOTTOM}" ;;
    esac
    fit_now="$(part "${fit_strip}" "$2")"
    fit_now_h="${fit_now#*x}"
    fit_full_h="${fit_full#*x}"
    if [ "${fit_want}" = full ] && [ "${fit_now}" != "${fit_full}" ]; then
      fit_ok=''
    fi
    if [ "${fit_want}" = short ] && [ "${fit_now_h}" -ge "${fit_full_h}" ]; then
      fit_ok=''
    fi
  done
  if [ -n "${fit_ok}" ]; then
    pass "$1"
  else
    fail "$1 (strips ${2:-unread}, full are ${FULL_LEFT} ${FULL_RIGHT} ${FULL_BOTTOM}, wanted sides $3 and bottom $4)"
  fi
}

# expect_restored <description> - the keyboard is gone and the strips are back to their full sizes.
expect_restored() {
  hidden="$(last_sizes HIDDEN)"
  if [ "${hidden}" = "${FULL_LEFT} ${FULL_RIGHT} ${FULL_BOTTOM}" ]; then
    pass "$1"
  else
    fail "$1 (strips '${hidden:-unread}', full are ${FULL_LEFT} ${FULL_RIGHT} ${FULL_BOTTOM})"
  fi
}

# case_with <description> <bottom true|false> <sides true|false> <sides full|short> <bottom full|short>
case_with() {
  echo >&2
  echo "== $1 ==" >&2
  # shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
  if set_switches "$2" "$3"; then
    pass "bottom is $2 and sides are $3"
  else
    fail "could not set the switches to $2 and $3"
  fi
  reset_log
  # shellcheck disable=SC2310 # the failure is reported below
  keyboard_up || fail "the keyboard never showed"
  shown="$(last_sizes SHOWN)"
  if "${ADB_BIN}" shell dumpsys input_method 2>/dev/null | grep -q 'mInputShown=true'; then
    pass "the system shows a keyboard"
  else
    fail "the system shows no keyboard"
  fi
  assert_log "the keyboard is logged with its top" 'KEYBOARD_SHOWN top=[0-9]\{3,\} strips'
  expect_fit "with the keyboard up, sides are $4 and bottom is $5" "${shown}" "$4" "$5"
  keyboard_down
  assert_log "the hidden keyboard is logged" 'KEYBOARD_HIDDEN'
  expect_restored "hiding the keyboard restores every strip"
}

# On a fresh device the first stream arrives stretched, and here that stream is the scroll to Gesture settings.
warm_input

echo >&2
echo "== the default leaves every strip full size under a keyboard ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_switches false false; then
  pass "both switches are off"
else
  fail "could not switch both off"
fi
reset_log
# shellcheck disable=SC2310 # the failure is reported below
keyboard_up || fail "the keyboard never showed"
shown="$(last_sizes SHOWN)"
keyboard_down
hidden="$(last_sizes HIDDEN)"
FULL_LEFT="$(part 1 "${hidden}")"
FULL_RIGHT="$(part 2 "${hidden}")"
FULL_BOTTOM="$(part 3 "${hidden}")"
bottom_h="${FULL_BOTTOM#*x}"
if [ "${bottom_h}" = "${strip_h}" ]; then
  pass "the strips read with no keyboard are the ones installed at bind"
else
  fail "the bottom strip reads '${FULL_BOTTOM}' with no keyboard, installed at ${strip_h} px"
fi
expect_fit "with the keyboard up, sides are full and bottom is full" "${shown}" full full

case_with "the bottom switch steps only the bottom strip aside" true false full short
case_with "the side switch steps only the side strips aside" false true short full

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

report "KEYBOARD"
