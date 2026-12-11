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
# shellcheck source-path=SCRIPTDIR source=keyboard-lib
. e2e/keyboard-lib

require_adb
geometry

trap restore_device INT TERM EXIT

# On a fresh device the first stream arrives stretched, and here that stream is the scroll to Gesture settings.
warm_input

read_full_sizes

case_with "the bottom switch steps only the bottom strip aside" true false full short
case_with "the side switch steps only the side strips aside" false true short full

report "KEYBOARD"
