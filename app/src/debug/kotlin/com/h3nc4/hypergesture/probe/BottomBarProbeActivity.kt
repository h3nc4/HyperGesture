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
import android.view.Gravity
import android.view.MotionEvent
import android.view.WindowInsets
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout

/** An edge-to-edge window with a bottom bar of buttons, laid out like a chat or mail app. */
class BottomBarProbeActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setDecorFitsSystemWindows(false)
        val density = resources.displayMetrics.density
        val bar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            setBackgroundColor(Color.DKGRAY)
            BUTTONS.forEach { name ->
                addView(
                    Button(this@BottomBarProbeActivity).apply {
                        text = name
                        tag = name
                        setOnClickListener { Log.i(TAG, "PROBE_CLICK $name") }
                    },
                    LinearLayout.LayoutParams(0, (BAR_DP * density).toInt(), 1f),
                )
            }
            setOnApplyWindowInsetsListener { view, insets ->
                view.setPadding(0, 0, 0, insets.getInsets(WindowInsets.Type.navigationBars()).bottom)
                insets
            }
        }
        setContentView(
            FrameLayout(this).apply {
                setBackgroundColor(Color.BLACK)
                addView(bar, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.BOTTOM))
            },
        )
        // The bounds of each button in display rows, for the suite to aim inside the strip.
        bar.viewTreeObserver.addOnGlobalLayoutListener {
            val at = IntArray(2)
            val bounds = (0 until bar.childCount).joinToString(" ") { index ->
                val button = bar.getChildAt(index)
                button.getLocationOnScreen(at)
                "${button.tag}=${at[0]},${at[1]},${at[0] + button.width},${at[1] + button.height}"
            }
            Log.i(TAG, "PROBE_BAR $bounds")
        }
    }

    override fun dispatchTouchEvent(event: MotionEvent): Boolean {
        Log.i(TAG, "PROBE ${MotionEvent.actionToString(event.actionMasked)} @${event.rawX.toInt()},${event.rawY.toInt()} t=${event.eventTime}")
        return super.dispatchTouchEvent(event)
    }

    private companion object {
        const val TAG = "HyperGestureProbe"
        const val BAR_DP = 56f
        val BUTTONS = listOf("chats", "calls", "settings")
    }
}
