#!/bin/sh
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

# An app ticked in Apps without the service runs with the accessibility service switched off, and the
# service comes back once another app is in front. Needs a debug build from e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
start_service_suite
"${ADB_BIN}" shell appops set "${PKG}" GET_USAGE_STATS allow >/dev/null

APP='com.android.settings'
ROW="service_off_app_${APP}"
ticked=''

restore_apps() {
  if [ -n "${ticked}" ]; then
    # shellcheck disable=SC2310 # best effort on the way out
    set_listed false >/dev/null 2>&1 || true
  fi
  "${ADB_BIN}" shell appops set "${PKG}" GET_USAGE_STATS default >/dev/null 2>&1 || true
  restore_device
}
trap restore_apps INT TERM EXIT

# set_listed <true|false> - ticks or unticks Settings, found through the picker's search.
set_listed() {
  leave_app
  confirm_required_steps
  open_screen row_service_off_apps service_off_search
  # shellcheck disable=SC2310 # a missing field shows as the toggle failing below
  tap_id service_off_search || true
  sleep 1
  "${ADB_BIN}" shell input text Settings >/dev/null
  sleep 1
  set_toggle_id "${ROW}" "$1"
}

# expect_service <on|off> <description> - up to twenty seconds for the list and the binding to agree.
expect_service() {
  service_try=1
  while [ "${service_try}" -le 20 ]; do
    # shellcheck disable=SC2310 # a false predicate is the retry signal, not an error
    if [ "$1" = 'on' ] && listed && service_bound; then
      pass "$2 (after about $((service_try / 2))s)"
      return 0
    fi
    # shellcheck disable=SC2310 # a false predicate is the retry signal, not an error
    if [ "$1" = 'off' ] && ! listed && ! service_bound; then
      pass "$2 (after about $((service_try / 2))s)"
      return 0
    fi
    sleep 0.5
    service_try=$((service_try + 1))
  done
  # shellcheck disable=SC2310 # an unreadable setting prints as empty, which the message shows
  now="$(services || true)"
  fail "$2 (enabled_accessibility_services reads '${now}')"
}

echo >&2
echo "== a ticked app is opened with the service on ==" >&2
ticked=1
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if set_listed true; then
  pass "Settings is ticked in Apps without the service"
else
  fail "could not tick Settings in Apps without the service"
fi
leave_app
expect_service on "the service is on before the app opens"

echo >&2
echo "== the service is off while the app is in front ==" >&2
reset_log
"${ADB_BIN}" shell am start -W -a android.settings.SETTINGS >/dev/null 2>&1 || true
expect_service off "the service leaves the list and unbinds with the app in front"
sleep 4
# shellcheck disable=SC2310 # the predicate's answer is the result
if ! listed; then
  pass "the service stays off while the app stays in front"
else
  fail "the service came back with the app still in front"
fi

echo >&2
echo "== the service is back once the app is gone ==" >&2
"${ADB_BIN}" shell input keyevent KEYCODE_HOME >/dev/null
expect_service on "the service is listed and bound again after leaving the app"

echo >&2
echo "== an unticked app leaves the service alone ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the case below then fails too
if set_listed false; then
  ticked=''
  pass "Settings is unticked"
else
  fail "could not untick Settings"
fi
leave_app
"${ADB_BIN}" shell am start -W -a android.settings.SETTINGS >/dev/null 2>&1 || true
sleep 5
# shellcheck disable=SC2310 # the predicate's answer is the result
if listed; then
  pass "the service stays on with an unlisted app in front"
else
  fail "the service went off for an app that is not ticked"
fi
leave_app

report "SERVICE OFF APPS"
