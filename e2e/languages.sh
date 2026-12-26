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

# Every locale in locales_config.xml opens every screen without a crash. A crash is a fatal exception of the app
# in logcat, a new app pid, or a screen whose own tag never shows. Expects a device prepared by e2e/device.sh.

set -e

# shellcheck source-path=SCRIPTDIR
# shellcheck source=lib
. "$(dirname -- "$0")/lib"

require_adb
geometry

LOCALES_XML='app/src/main/res/xml/locales_config.xml'
RES_DIR='app/src/main/res'
SCREENS_KT='app/src/main/kotlin/com/h3nc4/hypergesture/ui/MainActivity.kt'

# One line per Screen: its name, the home row that opens it and the tags of which any one marks it. A tag ending
# in an underscore is a prefix. About has no tag of its own that every device shows, so it takes the back arrow.
SCREEN_TABLE='HOME - service_status
SETUP row_setup screen_setup
APP_SWITCHING row_app_switching usage_access
CIRCLE_TO_SEARCH row_circle_to_search switch_circle_to_search
UPDATES row_updates screen_updates
GESTURE_SETTINGS row_gesture_settings switch_bottom_yields_to_keyboard
EXCLUDED_APPS row_excluded_apps excluded_apps_search
SERVICE_OFF_APPS row_service_off_apps service_off_search
TROUBLESHOOTING row_troubleshooting grant_state_
ABOUT row_about nav_back'

sdk="$("${ADB_BIN}" shell getprop ro.build.version.sdk | tr -d '\r')"
base_pid=''
language_dirty=''
battery_allowed=''
on_home=''
ROW_NODES=''

# Home shows the Setup row once the required steps are done, and the battery step is one of them. Exempting
# the app from battery optimisation is how a device does it without a tap, and the cleanup undoes it.
allow_battery() {
  if "${ADB_BIN}" shell cmd deviceidle whitelist 2>/dev/null | grep -q "${PKG}"; then
    return 0
  fi
  "${ADB_BIN}" shell cmd deviceidle whitelist "+${PKG}" >/dev/null 2>&1 || true
  battery_allowed=1
}

# Home reads the battery exemption when it resumes, so the first Setup visit of a run would scroll past a row that
# is not there yet. Waiting for the row here costs one launch, where that visit costs a minute.
await_setup_row() {
  setup_try=1
  while [ "${setup_try}" -le 4 ]; do
    open_home
    # shellcheck disable=SC2310 # a row not there yet is the signal to launch again
    if has_tag "${HOME_NODES}" row_setup; then
      return 0
    fi
    setup_try=$((setup_try + 1))
  done
  echo "   no Setup row on home after the battery exemption" >&2
}

app_locale() {
  "${ADB_BIN}" shell cmd locale get-app-locales "${PKG}" 2>/dev/null | tr -d '\r' |
    sed -n 's/.*\[\(.*\)\].*/\1/p' | head -1
}

locale_of_dir() {
  case "$1" in
    values-in) echo 'id' ;;
    values-iw) echo 'he' ;;
    values-pt) echo 'pt-BR' ;;
    values-*-r*) echo "${1#values-}" | sed 's/-r/-/' ;;
    *) echo "${1#values-}" ;;
  esac
}

declared_locales() {
  sed -n 's/.*<locale android:name="\([^"]*\)".*/\1/p' "${LOCALES_XML}"
}

# translated_locales - one tag per values-* directory that names a language, so night and the like are left out.
translated_locales() {
  for dir in "${RES_DIR}"/values-*; do
    name="$(basename "${dir}")"
    case "${name}" in
      values-[a-z][a-z] | values-[a-z][a-z][a-z] | values-[a-z][a-z]-r[A-Z][A-Z]) locale_of_dir "${name}" ;;
      *) ;;
    esac
  done
}

nth_line() {
  printf '%s\n' "$1" | sed -n "$2p"
}

line_count() {
  printf '%s\n' "$1" | grep -c . || true
}

node_with() {
  printf '%s\n' "$1" | grep -m1 "resource-id=\"$2\"" || true
}

# has_tag <nodes> <tag> - a tag ending in an underscore matches any id that starts with it.
has_tag() {
  case "$2" in
    *_) printf '%s\n' "$1" | grep -q "resource-id=\"$2" ;;
    *) printf '%s\n' "$1" | grep -q "resource-id=\"$2\"" ;;
  esac
}

has_any_tag() {
  for any_tag in $2; do
    # shellcheck disable=SC2310 # a missing tag is the signal to try the next one
    if has_tag "$1" "${any_tag}"; then
      return 0
    fi
  done
  return 1
}

node_bounds() {
  printf '%s\n' "$1" | sed -n 's/.*bounds="\[\([0-9]*\),\([0-9]*\)\]\[\([0-9]*\),\([0-9]*\)\]".*/\1 \2 \3 \4/p'
}

# drag_menu <up|down> - drags the open menu's own list a little over half its height, clear of every edge strip.
drag_menu() {
  menu_bounds="$(node_bounds "$2")"
  # shellcheck disable=SC2086 # the four bounds are meant to split
  set -- "$1" ${menu_bounds}
  [ -n "${5:-}" ] || return 0
  menu_x=$((($2 + $4) / 2))
  menu_h=$(($5 - $3))
  if [ "$1" = 'up' ]; then
    "${ADB_BIN}" shell input swipe "${menu_x}" $(($3 + menu_h * 2 / 10)) "${menu_x}" $(($3 + menu_h * 8 / 10)) 300 >/dev/null
  else
    "${ADB_BIN}" shell input swipe "${menu_x}" $(($3 + menu_h * 8 / 10)) "${menu_x}" $(($3 + menu_h * 2 / 10)) 300 >/dev/null
  fi
  sleep 1
}

# option_cut <option> <menu> - up or down when the option is cut off at that edge of the menu. Its bounds then run
# into the menu's padding, and a tap at their centre may hit that padding and select nothing.
option_cut() {
  [ -n "$1" ] || return 0
  cut_option="$(node_bounds "$1")"
  cut_menu="$(node_bounds "$2")"
  # shellcheck disable=SC2086 # the eight bounds are meant to split
  set -- ${cut_option} ${cut_menu}
  if [ "$2" -le "$6" ]; then
    echo up
  elif [ "$4" -ge "$8" ]; then
    echo down
  fi
}

# The menu keeps its scroll position and uiautomator lists only the visible items, so the search starts at the top.
choose_option() {
  pick_try=1
  menu_wait=0
  while [ "${pick_try}" -le 14 ]; do
    pick_nodes="$(ui_nodes)"
    pick_menu="$(node_with "${pick_nodes}" language_menu)"
    if [ -z "${pick_menu}" ]; then
      # the first menu of a run can take longer to draw than a dump to read
      menu_wait=$((menu_wait + 1))
      if [ "${menu_wait}" -le 3 ]; then
        sleep 1
        continue
      fi
      echo "   the language menu is not open" >&2
      return 2
    fi
    menu_wait=0
    pick_node="$(node_with "${pick_nodes}" "language_option_$1")"
    pick_edge="$(option_cut "${pick_node}" "${pick_menu}")"
    if [ -n "${pick_node}" ] && [ -z "${pick_edge}" ]; then
      tap_node "${pick_node}"
      return 0
    fi
    if [ -n "${pick_edge}" ]; then
      drag_menu "${pick_edge}" "${pick_menu}"
    elif [ "${pick_try}" -eq 1 ]; then
      drag_menu up "${pick_menu}"
      drag_menu up "${pick_menu}"
      drag_menu up "${pick_menu}"
    else
      drag_menu down "${pick_menu}"
    fi
    pick_try=$((pick_try + 1))
  done
  echo "   no 'language_option_$1' in the menu" >&2
  return 1
}

# await_locale <tag or system> - the system reports that locale. Below Android 13 the app stores it and nothing reads it.
await_locale() {
  if [ "${sdk}" -lt 33 ]; then
    sleep 3
    return 0
  fi
  want="$1"
  if [ "${want}" = 'system' ]; then
    want=''
  fi
  locale_try=1
  while [ "${locale_try}" -le 30 ]; do
    held="$(app_locale)"
    if [ "${held}" = "${want}" ]; then
      return 0
    fi
    sleep 0.5
    locale_try=$((locale_try + 1))
  done
  echo "   the system reports '${held}' instead of '${want}'" >&2
  return 1
}

# tap_row <tag> - taps a row of the screen in front. A row the last dump of that screen showed clear of the
# bottom strip is tapped from that dump, since a screen Back returns to is as it was left.
tap_row() {
  row_node="$(node_with "${ROW_NODES:-}" "$1")"
  if [ -n "${row_node}" ]; then
    row_bounds="$(node_bounds "${row_node}")"
    row_size="$(screen_size)"
    # shellcheck disable=SC2086 # the four bounds are meant to split
    set -- "$1" ${row_bounds}
    if [ -n "${3:-}" ] && [ $((($3 + $5) / 2)) -lt $((${row_size#*x} - 260)) ]; then
      tap_node "${row_node}"
      return 0
    fi
  fi
  # shellcheck disable=SC2310 # a failure is reported by the caller
  row_node="$(find_id "$1")" || return 1
  ROW_NODES="$(cat "${LOG_DIR}/found_nodes" 2>/dev/null || true)"
  tap_node "${row_node}"
}

select_language() {
  language_dirty=1
  on_home=''
  # The button sits in the top bar of home, and every locale ends on a screen that went back to home.
  home_bar_nodes="$(ui_nodes)"
  # shellcheck disable=SC2310 # no button in front is the signal to go home
  if ! has_tag "${home_bar_nodes}" language_button; then
    open_home
    home_bar_nodes="${HOME_NODES}"
  fi
  ROW_NODES="${home_bar_nodes}"
  # The first tap of a run can land before the bar is ready and open nothing, so a menu that never opens is tapped for again.
  open_try=1
  while :; do
    # shellcheck disable=SC2310 # a failure is reported by the caller
    tap_row language_button || return 1
    sleep 0.5
    pick_status=0
    # shellcheck disable=SC2310 # the status tells a menu that never opened from a failed pick
    choose_option "$1" || pick_status=$?
    [ "${pick_status}" -eq 0 ] && break
    if [ "${pick_status}" -ne 2 ] || [ "${open_try}" -ge 3 ]; then
      return 1
    fi
    open_try=$((open_try + 1))
  done
  await_locale "$1"
}

reset_language() {
  if [ -z "${language_dirty}" ]; then
    return 0
  fi
  # shellcheck disable=SC2310 # a failed reset must not stop the cleanup
  select_language system >/dev/null 2>&1 || true
  if [ "${sdk}" -ge 33 ]; then
    "${ADB_BIN}" shell cmd locale set-app-locales "${PKG}" --locales '' >/dev/null 2>&1 || true
  fi
  language_dirty=''
}
cleanup() {
  reset_language
  if [ -n "${battery_allowed}" ]; then
    "${ADB_BIN}" shell cmd deviceidle whitelist "-${PKG}" >/dev/null 2>&1 || true
  fi
}
trap cleanup INT TERM EXIT

# fatal_logged - an uncaught exception or a native crash of the app is in logcat.
fatal_logged() {
  "${ADB_BIN}" logcat -d -b all -v brief AndroidRuntime:E DEBUG:F libc:F '*:S' 2>/dev/null | tr -d '\r' |
    grep -qE "Process: ${PKG},|Fatal signal [0-9]+ .*>>> ${PKG} "
}

app_pid() {
  "${ADB_BIN}" shell pidof "${PKG}" 2>/dev/null | tr -d '\r' | awk '{print $1}'
}

# crash_found <description> - reports a crash since logcat was last cleared or a pid other than the first one seen.
crash_found() {
  crashed=''
  # shellcheck disable=SC2310 # a quiet log is the good result
  if fatal_logged; then
    fail "$1 (FATAL EXCEPTION in logcat)"
    "${ADB_BIN}" logcat -d -b all -v brief AndroidRuntime:E '*:S' 2>/dev/null | tr -d '\r' |
      grep -A6 'FATAL EXCEPTION' | head -12 | sed 's/^/        /' >&2 || true
    crashed=1
  fi
  now_pid="$(app_pid)"
  if [ -z "${base_pid}" ]; then
    base_pid="${now_pid}"
  elif [ "${now_pid}" != "${base_pid}" ]; then
    fail "$1 (app pid changed from ${base_pid} to ${now_pid:-none})"
    base_pid="${now_pid}"
    crashed=1
  fi
  if [ -n "${crashed}" ]; then
    reset_log
    return 0
  fi
  return 1
}

check_alive() {
  # shellcheck disable=SC2310 # a crash is reported inside, and no crash is the pass
  if ! crash_found "$1"; then
    pass "$1"
  fi
}

visit_screen() {
  visit_try=1
  while [ "${visit_try}" -le 3 ]; do
    if [ -z "${on_home}" ] || [ "${visit_try}" -gt 1 ]; then
      open_home
      visit_nodes="${HOME_NODES}"
      ROW_NODES="${HOME_NODES}"
    fi
    if [ "$3" != '-' ]; then
      # shellcheck disable=SC2310 # a missing row is reported by the tag check below
      tap_row "$3" || echo "   no '$3' row on home" >&2
      sleep 0.5
      visit_nodes="$(ui_nodes)"
    fi
    on_home=''
    scroll_try=1
    while [ "${scroll_try}" -le 6 ]; do
      # shellcheck disable=SC2310 # a missing tag sends it to the next try
      if has_any_tag "${visit_nodes}" "$4" && { [ "$3" = '-' ] || has_tag "${visit_nodes}" nav_back; }; then
        check_alive "$1 $2"
        "${ADB_BIN}" shell input keyevent KEYCODE_BACK >/dev/null
        sleep 0.7
        on_home=1
        return 0
      fi
      if [ "$3" = '-' ]; then
        # home can come up scrolled past its status row, which no tap or back press undoes
        scroll_app up
        sleep 0.5
        visit_nodes="$(ui_nodes)"
        scroll_try=$((scroll_try + 1))
        continue
      fi
      # shellcheck disable=SC2310 # no back arrow means the tap missed and the screen is still home
      if ! has_tag "${visit_nodes}" nav_back; then
        break
      fi
      scroll_app down
      sleep 0.5
      visit_nodes="$(ui_nodes)"
      scroll_try=$((scroll_try + 1))
    done
    visit_try=$((visit_try + 1))
  done
  # shellcheck disable=SC2310 # a crash is reported inside, and none leaves the tag as the whole story
  crash_found "$1 $2" || true
  fail "$1 $2 (none of '$4' ever showed)"
  printf '%s\n' "${visit_nodes}" | grep -o 'resource-id="[^"]\{1,\}"' | sed 's/^/        /' >&2
  reset_log
}

test_locale() {
  locale_now="$1"
  echo >&2
  echo "== ${locale_now} ==" >&2
  reset_log
  # shellcheck disable=SC2310 # a failure is reported, and the screens still run in whatever language is up
  if select_language "${locale_now}"; then
    check_alive "${locale_now} selection"
  else
    fail "${locale_now} could not be selected through the dropdown"
    reset_log
  fi
  screen_n=1
  while [ "${screen_n}" -le "${screen_total}" ]; do
    screen_line="$(nth_line "${SCREEN_TABLE}" "${screen_n}")"
    # shellcheck disable=SC2086 # the fields are meant to split
    set -- ${screen_line}
    screen_name="$1"
    screen_row="$2"
    shift 2
    visit_screen "${locale_now}" "${screen_name}" "${screen_row}" "$*"
    screen_n=$((screen_n + 1))
  done
}

echo >&2
echo "== locales_config.xml, the values-* directories and the Screen enum agree ==" >&2
declared="$(declared_locales)"
translated="$(translated_locales)"
translated="$(printf '%s\nen\n' "${translated}" | sort -u)"
printf '%s\n' "${declared}" | sort -u >"${LOG_DIR}/locales.declared"
printf '%s\n' "${translated}" >"${LOG_DIR}/locales.translated"
if [ -z "${declared}" ]; then
  fail "no locale in ${LOCALES_XML}"
fi
no_directory="$(comm -23 "${LOG_DIR}/locales.declared" "${LOG_DIR}/locales.translated" | tr '\n' ' ')"
no_entry="$(comm -13 "${LOG_DIR}/locales.declared" "${LOG_DIR}/locales.translated" | tr '\n' ' ')"
if [ -z "${no_directory}" ]; then
  pass "every locale has a values directory"
else
  fail "no values-* directory for: ${no_directory}"
fi
if [ -z "${no_entry}" ]; then
  pass "every values directory has a locale entry"
else
  fail "no locale entry for: ${no_entry}"
fi
screens="$(sed -n '/enum class Screen/,/^}/p' "${SCREENS_KT}" | sed -n 's/^ *\([A-Z_]*\)(.*/\1/p' | sort)"
tabled="$(printf '%s\n' "${SCREEN_TABLE}" | awk '{print $1}' | sort)"
if [ "${screens}" = "${tabled}" ]; then
  pass "every Screen is in the table"
else
  fail "the table and the Screen enum differ, the enum has: ${screens}"
fi

# LANGUAGE_SHARD=k/n runs every nth locale from the kth, which is how CI spreads a minute and a half per locale.
shard="${LANGUAGE_SHARD:-1/1}"
shard_index="${shard%/*}"
shard_count="${shard#*/}"
case "${shard_index}${shard_count}" in
  '' | *[!0-9]*)
    fail "LANGUAGE_SHARD is '${shard}', which is not k/n"
    shard_index=1
    shard_count=1
    ;;
  *) ;;
esac
if [ "${shard_index}" -lt 1 ] || [ "${shard_index}" -gt "${shard_count}" ]; then
  fail "LANGUAGE_SHARD is '${shard}', and k must lie between 1 and n"
  shard_index=1
  shard_count=1
fi
screen_total="$(line_count "${SCREEN_TABLE}")"
locale_total="$(line_count "${declared}")"
allow_battery
await_setup_row
suite_start="$(date +%s)"
"${ADB_BIN}" shell log -t HyperGestureE2E "languages ${locale_total} locales" >/dev/null 2>&1 || true

locale_n=1
while [ "${locale_n}" -le "${locale_total}" ]; do
  if [ $(((locale_n - 1) % shard_count + 1)) -eq "${shard_index}" ]; then
    tag_now="$(nth_line "${declared}" "${locale_n}")"
    locale_start="$(date +%s)"
    test_locale "${tag_now}"
    locale_end="$(date +%s)"
    echo "   ${tag_now} took $((locale_end - locale_start)) s" >&2
  fi
  locale_n=$((locale_n + 1))
done

echo >&2
echo "== the suite leaves the system language alone ==" >&2
reset_language
if [ "${sdk}" -ge 33 ]; then
  held="$(app_locale)"
  if [ -z "${held}" ]; then
    pass "the app follows the system language again"
  else
    fail "the app still holds '${held}'"
  fi
fi
suite_end="$(date +%s)"
echo "   shard ${shard} took $((suite_end - suite_start)) s" >&2

report "LANGUAGES"
