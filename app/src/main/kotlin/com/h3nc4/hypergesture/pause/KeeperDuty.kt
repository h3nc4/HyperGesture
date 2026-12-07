// Copyright (C) 2026  Henrique Almeida <me@h3nc4.com>
//
// This file is part of HyperGesture.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.


package com.h3nc4.hypergesture.pause

/** What the navigation keeper does with the bar, from its switch and whether any pause holds. */
enum class KeeperDuty {
    OFF,
    KEEP,

    /** A pause hands the bar back, so a phone is never left with neither gestures nor buttons. */
    RELEASE,
    ;

    companion object {
        fun of(keeperOn: Boolean, paused: Boolean): KeeperDuty = when {
            !keeperOn -> OFF
            paused -> RELEASE
            else -> KEEP
        }
    }
}
