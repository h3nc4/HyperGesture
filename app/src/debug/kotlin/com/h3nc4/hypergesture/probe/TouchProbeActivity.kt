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

package com.h3nc4.hypergesture.probe

import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.util.Log
import android.view.MotionEvent
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController

/** A full-screen window that logs every touch it receives, standing in for a multi-touch game. */
class TouchProbeActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(View(this).apply { setBackgroundColor(Color.DKGRAY) })
        window.insetsController?.apply {
            hide(WindowInsets.Type.systemBars())
            systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
    }

    override fun dispatchTouchEvent(event: MotionEvent): Boolean {
        val pointers = (0 until event.pointerCount).joinToString(" ") { index ->
            "id${event.getPointerId(index)}@${event.getX(index).toInt()},${event.getY(index).toInt()}"
        }
        Log.i(TAG, "PROBE ${MotionEvent.actionToString(event.actionMasked)} index=${event.actionIndex} $pointers down=${event.downTime} t=${event.eventTime}")
        return true
    }

    private companion object {
        const val TAG = "HyperGestureProbe"
    }
}
