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

# With the grant and the switch off, the service taken out of enabled_accessibility_services stays out.
# e2e/service-restore-on.sh covers the switch turned on. Needs a debug build from e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"
# shellcheck source-path=SCRIPTDIR source=service-lib
. e2e/service-lib

require_adb
start_service_suite

echo >&2
echo "== granted, the switch shows and starts off ==" >&2
open_setup switch_restore_service
# shellcheck disable=SC2310 # a missing node is a result, reported below
node="$(find_id switch_restore_service || true)"
case "${node}" in
  *'checked="false"'*) pass "the switch shows, turned off" ;;
  *) fail "the switch is missing or on after the grant: ${node:-nothing}" ;;
esac

echo >&2
echo "== switched off, a removal stays ==" >&2
remove_service
expect_off "nothing is written while the switch is off"
turn_on

report "SERVICE RESTORE"
