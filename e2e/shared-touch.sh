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

# A strip touch made while another finger holds the app is never replayed, since the framework
# cancels every real finger down when a gesture is injected. Needs a device from e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry
warm_input
multitouch

PROBE="${PKG}/.probe.TouchProbeActivity"
MID_X=$((WIDTH / 2))
# The held finger's last move, which only an app still tracking that finger receives.
LAST_X=$((MID_X + 80))
LEFT_Y=$((MID_Y + 300))

# The window that logs every touch it receives exists in debug builds alone. Release builds test on home.
# Hidden bars otherwise put a one-time confirmation in front of the probe, holding focus.
confirmations_before="$(setting secure immersive_mode_confirmations)"
"${ADB_BIN}" shell settings put secure immersive_mode_confirmations confirmed >/dev/null 2>&1 || true
probe=''

# The probe shares the app's task, so a later launcher intent brings it back. The full-screen confirmation can hold focus over it.
restore_device() {
  back_try=1
  while [ "${back_try}" -le 5 ]; do
    windows="$("${ADB_BIN}" shell dumpsys window 2>/dev/null || true)"
    printf '%s\n' "${windows}" | grep -qE '(mCurrentFocus|mFocusedApp).*TouchProbeActivity' || break
    "${ADB_BIN}" shell input keyevent KEYCODE_BACK >/dev/null 2>&1 || true
    sleep 1
    back_try=$((back_try + 1))
  done
  restore_setting secure immersive_mode_confirmations "${confirmations_before}"
}
trap restore_device INT TERM EXIT

started="$("${ADB_BIN}" shell am start -W -n "${PROBE}" 2>&1 || true)"
if printf '%s\n' "${started}" | grep -q '^Status: ok'; then
  probe='1'
  echo "   the touch probe logs what the app below the strips receives" >&2
else
  echo "   no touch probe in this build, so only the service's own decisions are checked" >&2
fi

open_target() {
  if [ -z "${probe}" ]; then
    open_test_app
    return 0
  fi
  "${ADB_BIN}" shell am start -W -n "${PROBE}" >/dev/null 2>&1 || true
  focus_try=1
  while [ "${focus_try}" -le 10 ]; do
    windows="$("${ADB_BIN}" shell dumpsys window 2>/dev/null || true)"
    if printf '%s\n' "${windows}" | grep -qE 'mCurrentFocus.*TouchProbeActivity'; then
      sleep 1
      return 0
    fi
    sleep 1
    focus_try=$((focus_try + 1))
  done
  echo "   the touch probe never took focus, in front:" >&2
  printf '%s\n' "${windows}" | sed -n 's/^ *\(mCurrentFocus\|mFocusedApp\)/     \1/p' >&2
}

probe_log() {
  "${ADB_BIN}" logcat -d -s HyperGestureProbe:I 2>/dev/null || true
}

# assert_held_finger_kept - the app never lost the held finger and saw its last move and its lift.
assert_held_finger_kept() {
  [ -n "${probe}" ] || return 0
  seen="$(probe_log)"
  if printf '%s\n' "${seen}" | grep -q "PROBE ACTION_DOWN .*@${MID_X},${MID_Y}"; then
    pass "the app received the held finger"
  else
    fail "the app received the held finger"
  fi
  if printf '%s\n' "${seen}" | grep -q 'ACTION_CANCEL'; then
    fail "the app kept the held finger (it got ACTION_CANCEL)"
    printf '%s\n' "${seen}" | sed 's/^/        /' >&2
  else
    pass "the app kept the held finger"
  fi
  if printf '%s\n' "${seen}" | grep -q "PROBE ACTION_UP .*@${LAST_X},"; then
    pass "the held finger's last move and lift reached the app"
  else
    fail "the held finger's last move and lift reached the app"
    printf '%s\n' "${seen}" | sed 's/^/        /' >&2
  fi
}

# strip_took_it - the strip took the second finger and decided about its replay. The dispatcher
# sometimes hands a finger that joins a touch to the app instead, and then nothing is replayed.
strip_took_it() {
  log_has 'REPLAY_SKIPPED_SHARED\|REPLAY_DISPATCHED\|REPLAY_REFUSED'
}

# held_then_tap <x> <y> - a finger held mid-screen, a tap there while it stays down, then the
# held finger moves and lifts.
held_then_tap() {
  hold="$(finger 0 300 "${MID_X}" "${MID_Y}")"
  tap="$(finger 1 301 "$1" "$2")"
  up="$(lift 1)"
  last_move="$(move 0 "${LAST_X}" "${MID_Y}")"
  release="$(lift 0 last)"
  send "${hold}"
  sleep 0.4
  send "${tap}${up}"
  sleep 1
  send "${last_move}"
  sleep 0.3
  send "${release}"
  sleep 1
}

# strip_middle_y - the middle of the bottom strip as placed now. Hidden bars shrink it to its own height.
strip_middle_y() {
  frame="$(bottom_strip_frame)"
  # shellcheck disable=SC2086 # the four bounds are meant to split
  set -- ${frame}
  echo $((($2 + $4) / 2))
}

# earlier_finger <strip> <x> <y|bottom> - up to three tries, as the dispatcher may route the tap past
# the strip. "bottom" reads the bottom strip's place once the app is up.
earlier_finger() {
  echo >&2
  echo "== a tap on the $1 strip while a finger holds the app is not replayed ==" >&2
  try=1
  while [ "${try}" -le 3 ]; do
    open_target
    tap_y="$3"
    if [ "${tap_y}" = 'bottom' ]; then
      tap_y="$(strip_middle_y)"
    fi
    reset_log
    held_then_tap "$2" "${tap_y}"
    # shellcheck disable=SC2310 # a tap the strip never saw is the retry signal
    if strip_took_it; then
      break
    fi
    echo "   the tap went straight to the app (try ${try} of 3), trying again" >&2
    try=$((try + 1))
  done
  assert_log "the $1 strip skips the replay for the earlier finger" "REPLAY_SKIPPED_SHARED $1 earlier_finger"
  assert_no_log "nothing is injected while the finger holds the app" "REPLAY_DISPATCHED"
  assert_held_finger_kept
}

earlier_finger LEFT 2 "${LEFT_Y}"
earlier_finger BOTTOM $((MID_X + 200)) bottom

echo >&2
echo "== a strip finger lifted after another finger joined in the app is not replayed ==" >&2
open_target
reset_log
# One batch. The strip finger lifts well inside the quiet limit, past which its replay is skipped anyway.
strip_finger="$(finger 1 311 2 "${LEFT_Y}")"
hold="$(finger 0 310 "${MID_X}" "${MID_Y}")"
up="$(lift 1)"
last_move="$(move 0 "${LAST_X}" "${MID_Y}")"
release="$(lift 0 last)"
send "${strip_finger}${hold}"
send "${up}"
sleep 1
send "${last_move}"
sleep 0.3
send "${release}"
sleep 1
assert_log "the left strip skips the replay for the later finger" "REPLAY_SKIPPED_SHARED LEFT later_finger"
assert_no_log "nothing is injected while the finger holds the app" "REPLAY_DISPATCHED"
assert_held_finger_kept

echo >&2
echo "== a lone tap on a strip still reaches the app ==" >&2
open_target
reset_log
tap="$(finger 0 320 2 "${LEFT_Y}")"
release="$(lift 0 last)"
send "${tap}${release}"
sleep 2
assert_log "the lone tap is replayed" "REPLAY_COMPLETED"
assert_no_log "the lone tap is not taken for a shared one" "REPLAY_SKIPPED_SHARED"
if [ -n "${probe}" ]; then
  seen="$(probe_log)"
  if printf '%s\n' "${seen}" | grep -qE 'PROBE ACTION_DOWN index=0 id0@[0-9],'; then
    pass "the replayed tap reached the app at the edge"
  else
    fail "the replayed tap reached the app at the edge"
    printf '%s\n' "${seen}" | sed 's/^/        /' >&2
  fi
fi

report "SHARED TOUCH"
