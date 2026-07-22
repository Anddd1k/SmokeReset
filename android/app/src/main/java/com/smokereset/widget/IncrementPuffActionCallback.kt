package com.smokereset.widget

import android.content.Context
import androidx.glance.GlanceId
import androidx.glance.action.ActionParameters
import androidx.glance.appwidget.action.ActionCallback
import androidx.glance.appwidget.updateAll
import com.smokereset.data.SmokeResetRepository

class IncrementPuffActionCallback : ActionCallback {
    override async fun onAction(
        context: Context,
        glanceId: GlanceId,
        parameters: ActionParameters
    ) {
        val repository = SmokeResetRepository(context)
        repository.incrementTodayPuff()

        // Re-render Glance Widget
        SmokeResetWidget().updateAll(context)
    }
}
