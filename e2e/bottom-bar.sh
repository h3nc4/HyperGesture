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

# A tap on an app's bottom bar lands once, at the default and the minimum edge height. Gesture
# navigation leaves a thin inset, so there the strip is the edge height tall and no more. Needs a
# device from e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry
warm_input

PROBE="${PKG}/.probe.BottomBarProbeActivity"
DEFAULT_DP=20
MIN_DP=8
MAX_DP=64
DPI="$("${ADB_BIN}" shell wm density | tr -d '\r' | awk -F': *' '{print $2}' | tail -1)"

# nav_mode_now - 0 for three buttons, 2 for gestures.
nav_mode_now() {
  setting secure navigation_mode
}

# switch_nav <gestural|threebutton> <mode> - System UI took up to 35 s to notice a switch after boot.
switch_nav() {
  "${ADB_BIN}" shell cmd overlay enable-exclusive --category "com.android.internal.systemui.navbar.$1" >/dev/null 2>&1 || true
  nav_try=1
  while [ "${nav_try}" -le 45 ]; do
    nav_now="$(nav_mode_now)"
    [ "${nav_now}" = "$2" ] && return 0
    sleep 1
    nav_try=$((nav_try + 1))
  done
  return 1
}

# strip_moved <frame> - waits up to 40 s for the bottom strip to leave that frame, since the strips
# refit some time after the mode setting changes.
strip_moved() {
  moved_try=1
  while [ "${moved_try}" -le 40 ]; do
    now_frame="$(bottom_strip_frame)"
    if [ -n "${now_frame}" ] && [ "${now_frame}" != "$1" ]; then
      return 0
    fi
    sleep 1
    moved_try=$((moved_try + 1))
  done
  return 1
}

# gesture_zone - the rows at the bottom of the display from which the launcher takes a swipe.
gesture_zone() {
  "${ADB_BIN}" shell dumpsys activity service com.android.quickstep.TouchInteractionService 2>/dev/null | tr -d '\r' |
    sed -n 's/^ *mNavBarGesturalHeight=\([0-9]*\).*/\1/p' | head -1
}

# restart_launcher - a turn under three buttons leaves the launcher a zone taller than the minimum
# strip, which it keeps under gesture navigation until it restarts.
restart_launcher() {
  launcher="$("${ADB_BIN}" shell cmd role get-role-holders android.app.role.HOME | tr -d '\r' | head -1)"
  "${ADB_BIN}" shell am force-stop "${launcher}" >/dev/null 2>&1 || true
  zone_try=1
  while [ "${zone_try}" -le 20 ]; do
    sleep 1
    zone="$(gesture_zone)"
    [ -n "${zone}" ] && return 0
    zone_try=$((zone_try + 1))
  done
  return 1
}

# nav_inset - the rows the navigation bar takes at the bottom of the display.
nav_inset() {
  "${ADB_BIN}" shell dumpsys window 2>/dev/null | tr -d '\r' |
    sed -n 's/.*InsetsSource .* type=navigationBars frame=\[[0-9]*,\([0-9]*\)\]\[[0-9]*,\([0-9]*\)\].*sideHint=BOTTOM.*/\1 \2/p' |
    head -1 | awk '{print $2 - $1}'
}

# dp_px <dp> - that many dp in pixels, rounded down as the service rounds the edge height.
dp_px() {
  echo $(($1 * DPI / 160))
}

# read_strip [<height>] - sets STRIP_H from two equal reads, and with a height waits up to 40 s for
# the strip to come within 2 px of it, as the slider stores a fraction of a dp. False when it never did.
read_strip() {
  last=''
  strip_try=1
  while [ "${strip_try}" -le 40 ]; do
    frame="$(bottom_strip_frame)"
    if [ -n "${frame}" ] && [ "${frame}" = "${last}" ]; then
      # shellcheck disable=SC2086 # the four bounds are meant to split
      set -- "${1:-}" ${frame}
      STRIP_H=$(($5 - $3))
      if [ -z "$1" ] || { [ "${STRIP_H}" -ge $(($1 - 2)) ] && [ "${STRIP_H}" -le $(($1 + 2)) ]; }; then
        return 0
      fi
    fi
    last="${frame}"
    sleep 1
    strip_try=$((strip_try + 1))
  done
  return 1
}

# slider_node - the bottom edge height slider on Gesture settings, with the value it shows in SLIDER_DP.
slider_node() {
  open_screen row_gesture_settings slider_bottom_edge_height
  # shellcheck disable=SC2310 # a missing slider is reported by the caller
  node="$(find_id slider_bottom_edge_height)" || return 1
  SLIDER_DP="$(awk '
    /resource-id="slider_bottom_edge_height"/ { print shown; exit }
    { if (match($0, /text="[0-9]+ dp"/)) { shown = substr($0, RSTART + 6, RLENGTH - 7); sub(/ dp/, "", shown) } }
  ' "${LOG_DIR}/found_nodes")"
  printf '%s\n' "${node}" | sed -n 's/.*bounds="\[\([0-9]*\),\([0-9]*\)\]\[\([0-9]*\),\([0-9]*\)\]".*/\1 \2 \3 \4/p'
}

# set_height <dp> - taps the slider where that height should sit, and nudges until it shows it.
set_height() {
  # shellcheck disable=SC2310 # a missing slider is reported below
  bounds="$(slider_node)" || bounds=''
  if [ -z "${bounds}" ]; then
    fail "the bottom edge height slider is on Gesture settings"
    return 1
  fi
  # shellcheck disable=SC2086 # the four bounds are meant to split
  set -- "$1" ${bounds}
  span=$(($4 - $2))
  slider_y=$((($3 + $5) / 2))
  x=$(($2 + span * ($1 - MIN_DP) / (MAX_DP - MIN_DP)))
  height_try=1
  while [ "${height_try}" -le 6 ]; do
    if [ "$1" -le "${MIN_DP}" ]; then
      # The slider ignores a tap on its first few dozen pixels, so the thumb is dragged past them.
      "${ADB_BIN}" shell input swipe $((($2 + $4) / 2)) "${slider_y}" 0 "${slider_y}" 400 >/dev/null
    else
      "${ADB_BIN}" shell input tap "${x}" "${slider_y}" >/dev/null
    fi
    sleep 2
    # shellcheck disable=SC2310 # a slider gone from the screen shows no value, which the check below reports
    slider_node >/dev/null || true
    if [ "${SLIDER_DP}" = "$1" ]; then
      pass "the bottom edge height reads $1 dp"
      return 0
    fi
    x=$((x + ($1 - ${SLIDER_DP:-$1}) * span / (MAX_DP - MIN_DP)))
    height_try=$((height_try + 1))
  done
  fail "the bottom edge height reads $1 dp (got ${SLIDER_DP:-nothing})"
  return 1
}

probe_log() {
  "${ADB_BIN}" logcat -d -s HyperGestureProbe:I 2>/dev/null | tr -d '\r' || true
}

# open_probe - opens the bottom bar and sets BAR_TOP, BAR_BOTTOM and BAR_X from its middle button.
open_probe() {
  reset_log
  started="$("${ADB_BIN}" shell am start -W -n "${PROBE}" 2>&1 || true)"
  printf '%s\n' "${started}" | grep -q '^Status: ok' || return 1
  bar_try=1
  while [ "${bar_try}" -le 10 ]; do
    bar="$(probe_log | sed -n 's/.*PROBE_BAR .*calls=\([0-9]*\),\([0-9]*\),\([0-9]*\),\([0-9]*\).*/\1 \2 \3 \4/p' | tail -1)"
    if [ -n "${bar}" ]; then
      # shellcheck disable=SC2086 # the four bounds are meant to split
      set -- ${bar}
      BAR_X=$((($1 + $3) / 2))
      BAR_TOP="$2"
      BAR_BOTTOM="$4"
      sleep 1
      return 0
    fi
    sleep 1
    bar_try=$((bar_try + 1))
  done
  return 1
}

# tap_bar <description> <y> <replayed|direct> - one tap on the middle button, which must click once.
tap_bar() {
  reset_log
  "${ADB_BIN}" shell input tap "${BAR_X}" "$2" >/dev/null
  sleep 2
  seen="$(probe_log)"
  clicks="$(printf '%s\n' "${seen}" | grep -c 'PROBE_CLICK calls' || true)"
  if [ "${clicks}" = '1' ]; then
    pass "$1 clicks the button once"
  else
    fail "$1 clicks the button once (got ${clicks})"
    probe_log | sed 's/^/        /' >&2
    gesture_log | sed 's/^/        /' >&2
  fi
  if [ "$3" = 'direct' ]; then
    assert_no_log "$1 reaches the app without a replay" "REPLAY_DISPATCHED"
  else
    assert_log "$1 is replayed to the app" "REPLAY_COMPLETED"
  fi
}

# leave_probe - the probe shares the app's task, so the app would open on it again.
leave_probe() {
  back_try=1
  while [ "${back_try}" -le 5 ]; do
    "${ADB_BIN}" shell dumpsys window 2>/dev/null | grep -qE 'mCurrentFocus.*BottomBarProbeActivity' || return 0
    "${ADB_BIN}" shell input keyevent KEYCODE_BACK >/dev/null 2>&1 || true
    sleep 1
    back_try=$((back_try + 1))
  done
}

# bar_cases <dp> <strip height> - a tap on the bar just above where a strip of that height ends, and one
# inside it. A strip taller than its height setting allows takes the first tap and replays it.
bar_cases() {
  strip_top=$((HEIGHT - $2))
  [ -n "${probe}" ] || return 0
  # shellcheck disable=SC2310 # the failure is reported here
  if ! open_probe; then
    fail "at $1 dp the bottom bar probe opens"
    return 0
  fi
  above=$((strip_top - 8))
  if [ "${above}" -gt $((BAR_TOP + 4)) ]; then
    tap_bar "at $1 dp, a tap on the bar above the strip" "${above}" direct
  else
    fail "at $1 dp the strip leaves the bar room above it (strip ${strip_top}, bar ${BAR_TOP}-${BAR_BOTTOM})"
  fi
  # Stock gesture navigation drops an injected tap inside its own zone now and then, with no strip involved.
  inside_end="${BAR_BOTTOM}"
  if [ $((HEIGHT - base)) -lt "${inside_end}" ]; then
    inside_end=$((HEIGHT - base))
  fi
  if [ "${strip_top}" -lt $((inside_end - 4)) ]; then
    tap_bar "at $1 dp, a tap on the bar inside the strip" $(((strip_top + inside_end) / 2)) replayed
  else
    echo "   at $1 dp the strip stays under the bar, so no tap lands on both" >&2
  fi
  leave_probe
}

# The bottom bar probe exists in debug builds alone. Release builds check the strip's height.
probe=''
started="$("${ADB_BIN}" shell am start -W -n "${PROBE}" 2>&1 || true)"
if printf '%s\n' "${started}" | grep -q '^Status: ok'; then
  probe='1'
  leave_probe
else
  echo "   no bottom bar probe in this build, so only the strip's height is checked" >&2
fi

nav_before="$(nav_mode_now)"
restore_device() {
  leave_probe
  # shellcheck disable=SC2310 # cleanup carries on whatever the height did
  set_height "${DEFAULT_DP}" >/dev/null 2>&1 || true
  if [ "${nav_before}" = '0' ]; then
    gestural_frame="$(bottom_strip_frame)"
    # shellcheck disable=SC2310 # cleanup carries on whatever the mode did
    switch_nav threebutton 0 || true
    # shellcheck disable=SC2310 # the next suite measures the strip it finds
    strip_moved "${gestural_frame}" || true
  fi
}
trap restore_device INT TERM EXIT

echo >&2
echo "== gesture navigation leaves a thin inset under the strip ==" >&2
frame_before="$(bottom_strip_frame)"
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
if switch_nav gestural 2; then
  pass "the emulator uses gesture navigation"
else
  nav_now="$(nav_mode_now)"
  fail "the emulator uses gesture navigation (navigation_mode=${nav_now})"
fi
if [ "${nav_before}" != '2' ]; then
  # shellcheck disable=SC2310 # the failure is reported here
  if strip_moved "${frame_before}"; then
    pass "the strips refit to gesture navigation"
  else
    fail "the strips refit to gesture navigation (still ${frame_before})"
  fi
fi
# shellcheck disable=SC2310 # the failure is reported here
if restart_launcher; then
  pass "the launcher takes swipes from the bottom ${zone}px"
else
  fail "the launcher came back after its restart"
fi
open_test_app

echo >&2
echo "== at the default height the bottom bar takes one tap ==" >&2
# shellcheck disable=SC2310 # an unsettled strip is read as it stands, and the checks below report it
read_strip || true
default_h="${STRIP_H}"
base=$((default_h - $(dp_px "${DEFAULT_DP}")))
inset="$(nav_inset)"
if [ "${base}" -ge "${inset:-0}" ]; then
  pass "the strip rises its height above a ${base}px base, which covers the ${inset}px navigation bar"
else
  fail "the strip rises its height above the ${inset}px navigation bar (base ${base}px)"
fi
bar_cases "${DEFAULT_DP}" "${default_h}"

echo >&2
echo "== at the minimum height the bottom bar takes one tap ==" >&2
# shellcheck disable=SC2310 # the failure is reported, and the cases below then fail too
set_height "${MIN_DP}" || true
open_test_app
want_h=$((default_h - $(dp_px "${DEFAULT_DP}") + $(dp_px "${MIN_DP}")))
# shellcheck disable=SC2310 # the failure is reported here
if read_strip "${want_h}"; then
  pass "the minimum height makes the strip ${STRIP_H}px tall, near the ${want_h}px it allows"
else
  fail "the minimum height makes the strip ${want_h}px tall (got ${STRIP_H})"
fi
bar_cases "${MIN_DP}" "${want_h}"

echo >&2
echo "== a swipe from the minimum strip still goes home ==" >&2
open_test_app
reset_log
swipe $((WIDTH / 2)) $((HEIGHT - want_h + 4)) $((WIDTH / 2)) $((HEIGHT - 600)) 120
sleep 2
assert_log "a bottom swipe fires Home" "GESTURE_FIRED BOTTOM Home"

report "BOTTOM BAR"
