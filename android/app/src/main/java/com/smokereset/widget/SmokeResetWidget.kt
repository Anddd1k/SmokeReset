package com.smokereset.widget

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.actionRunCallback
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.LinearProgressIndicator
import androidx.glance.appwidget.cornerRadius
import androidx.glance.appwidget.provideContent
import androidx.glance.background
import androidx.glance.layout.*
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import com.smokereset.data.SmokeResetRepository

class SmokeResetWidget : GlanceAppWidget() {

    override async fun provideGlance(context: Context, id: GlanceId) {
        val repository = SmokeResetRepository(context)
        val dailyProgress = repository.dailyProgressState.value
        val userProfile = repository.profileState.value

        val todayCount = dailyProgress.todayPuffsLogged
        val day1Limit = (userProfile.basePuffs * 0.85).toInt()
        val todayLimit = maxOf(1, day1Limit)
        val progressRatio = (todayCount.toFloat() / todayLimit).coerceIn(0f, 1f)

        // Mascot Status Text & Accent Color Calculation
        val (mascotText, mascotColor) = when {
            todayCount >= todayLimit -> Pair("Лимит превышен... 🥺", Color(0xFFE57373))
            progressRatio >= 0.80f -> Pair("Осторожно, лимит близко! ⚠️", Color(0xFFFFB74D))
            else -> Pair("Всё под контролем 🌱", Color(0xFF72A982))
        }

        provideContent {
            WidgetContent(
                todayCount = todayCount,
                todayLimit = todayLimit,
                progressRatio = progressRatio,
                mascotText = mascotText,
                mascotColor = mascotColor
            )
        }
    }

    @Composable
    private fun WidgetContent(
        todayCount: Int,
        todayLimit: Int,
        progressRatio: Float,
        mascotText: String,
        mascotColor: Color
    ) {
        Column(
            modifier = GlanceModifier
                .fillMaxSize()
                .background(Color(0xFF1E2630))
                .cornerRadius(20.dp)
                .padding(16.dp),
            verticalAlignment = Alignment.Vertical.CenterVertically,
            horizontalAlignment = Alignment.Horizontal.CenterHorizontally
        ) {
            // Header Row
            Row(
                modifier = GlanceModifier.fillMaxWidth(),
                verticalAlignment = Alignment.Vertical.CenterVertically,
                horizontalAlignment = Alignment.Horizontal.SpaceBetween
            ) {
                Text(
                    text = "SmokeReset",
                    style = TextStyle(
                        color = androidx.glance.unit.ColorProvider(Color(0xFF72A982)),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold
                    )
                )

                Text(
                    text = "$todayCount / $todayLimit",
                    style = TextStyle(
                        color = androidx.glance.unit.ColorProvider(Color.White),
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }

            Spacer(modifier = GlanceModifier.height(6.dp))

            // Mascot Status Subtitle
            Text(
                text = mascotText,
                style = TextStyle(
                    color = androidx.glance.unit.ColorProvider(mascotColor),
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold
                )
            )

            Spacer(modifier = GlanceModifier.height(8.dp))

            // Progress Bar
            LinearProgressIndicator(
                progress = progressRatio,
                modifier = GlanceModifier
                    .fillMaxWidth()
                    .height(8.dp)
                    .cornerRadius(4.dp),
                color = androidx.glance.unit.ColorProvider(mascotColor),
                backgroundColor = androidx.glance.unit.ColorProvider(Color(0xFF2E3A48))
            )

            Spacer(modifier = GlanceModifier.height(10.dp))

            // "+1 Затяжка" Pill Button
            Box(
                modifier = GlanceModifier
                    .fillMaxWidth()
                    .height(42.dp)
                    .background(Color(0xFF72A982))
                    .cornerRadius(21.dp)
                    .clickable(actionRunCallback<IncrementPuffActionCallback>()),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "+1 Затяжка",
                    style = TextStyle(
                        color = androidx.glance.unit.ColorProvider(Color.White),
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold
                    )
                )
            }
        }
    }
}
