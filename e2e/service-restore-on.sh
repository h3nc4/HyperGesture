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

# With the grant and the switch on, the service taken out of enabled_accessibility_services is put back.
# A second removal within a minute stays, one listed but crashed is started again, and without the grant
# nothing is written. Needs a debug build.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
start_service_suite

echo >&2
echo "== switched on, a removal is put back ==" >&2
open_setup switch_restore_service
# shellcheck disable=SC2310 # the failure is reported, and the later cases then fail too
set_toggle_id switch_restore_service true || fail "could not turn the switch on"
leave_app
reset_log
remove_service
expect_bound "the service is back in the setting and bound"
assert_log "the restore is logged" 'SERVICE_RESTORED'
recorded="$("${ADB_BIN}" shell run-as "${PKG}" cat files/last_failure.txt 2>/dev/null | tr -d '\r' || true)"
case "${recorded}" in
  *'label: service restore'*'SERVICE_RESTORED'*) pass "the restore is in the failure record" ;;
  *) fail "the failure record holds no restore: ${recorded:-nothing}" ;;
esac

echo >&2
echo "== removed again within a minute, it stays off ==" >&2
reset_log
remove_service
expect_off "a second removal is left alone"
assert_log "the hold is logged" 'SERVICE_KEPT_OFF'
turn_on

echo >&2
echo "== listed but crashed, opening the app starts it again ==" >&2
crash_service
# shellcheck disable=SC2310 # the predicate's answer is the result
if listed && service_crashed; then
  pass "the crashed service is still listed"
else
  fail "could not leave the service listed and crashed"
fi
reset_log
open_home
expect_bound "the crashed service is listed anew"
assert_log "the restart is logged" 'SERVICE_RESTORED'
sleep 2
assert_log "the service is connected again" 'SERVICE_CONNECTED'
# shellcheck disable=SC2310 # the predicate's answer is the result
if service_crashed; then
  fail "the service still counts as crashed"
else
  pass "the service no longer counts as crashed"
fi
leave_app

echo >&2
echo "== without the grant, a removal writes nothing ==" >&2
"${ADB_BIN}" shell pm revoke "${PKG}" "${PERMISSION}" >/dev/null 2>&1 || true
turn_on
reset_log
remove_service
expect_off "nothing is written without the grant"
assert_no_log "no restore is logged" 'SERVICE_RESTORED\|SERVICE_NOT_RESTORED'
turn_on

echo >&2
echo "== the switch goes back off for the suites after this one ==" >&2
"${ADB_BIN}" shell pm grant "${PKG}" "${PERMISSION}"
open_setup switch_restore_service
# shellcheck disable=SC2310 # the failure is reported below
if set_toggle_id switch_restore_service false; then
  pass "the switch is off again"
else
  fail "could not turn the switch off"
fi

report "SERVICE RESTORE ON"
