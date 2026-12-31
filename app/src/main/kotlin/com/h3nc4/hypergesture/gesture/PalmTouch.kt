// Copyright (C) 2026  stupidgiant (@stupidgiant)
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

package com.h3nc4.hypergesture.gesture

private const val PALM_TOUCH_MM = 20f
private const val MM_PER_INCH = 25.4f

/** A phone that reports no touch size gives [touchMajorPx] as 0, which is never a palm. */
fun isPalm(touchMajorPx: Float, dotsPerInch: Float): Boolean =
    touchMajorPx > PALM_TOUCH_MM * dotsPerInch / MM_PER_INCH
