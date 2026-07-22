package com.smokereset.ui.quiz

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowForward
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Warning
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.InactiveDot
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun MethodologyExplainerScreen(
    slideIndex: Int, // 0 -> M1, 1 -> M2, 2 -> M3
    onNextClick: () -> Unit,
    onBackClick: () -> Unit,
    onSkipClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val progress = when (slideIndex) {
        0 -> 0.66f
        1 -> 0.83f
        2 -> 1.00f
        else -> 0.66f
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xFFF7F9F8))
            .statusBarsPadding()
            .navigationBarsPadding()
    ) {
        // Top Linear Progress Bar
        LinearProgressIndicator(
            progress = { progress },
            modifier = Modifier.fillMaxWidth().height(4.dp),
            color = AccentGreen,
            trackColor = Color(0xFFE2E8F0)
        )

        // Top Navigation Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp)
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = onBackClick) {
                Icon(Icons.Default.ChevronLeft, contentDescription = "Назад", tint = Color(0xFF1E293B))
            }

            TextButton(onClick = onSkipClick) {
                Text("Пропустить", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Color(0xFF94A3B8))
            }
        }

        // Explainer Slide Content
        Column(
            modifier = Modifier
                .fillMaxSize()
                .weight(1f)
                .padding(28.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            when (slideIndex) {
                0 -> SlideM1Content()
                1 -> SlideM2Content()
                2 -> SlideM3Content()
            }
        }

        // Footer Controls: 3-Dot Indicators & Pill Action Button
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(80.dp)
                .padding(horizontal = 24.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // 3-Dot Page Indicator
            Row(verticalAlignment = Alignment.CenterVertically) {
                repeat(3) { idx ->
                    val isActive = idx == slideIndex
                    val width = if (isActive) 24.dp else 8.dp
                    Box(
                        modifier = Modifier
                            .padding(end = 6.dp)
                            .height(8.dp)
                            .width(width)
                            .clip(RoundedCornerShape(4.dp))
                            .background(if (isActive) AccentGreen else InactiveDot)
                    )
                }
            }

            // Action Button
            Button(
                onClick = onNextClick,
                modifier = Modifier
                    .height(48.dp)
                    .shadow(6.dp, RoundedCornerShape(24.dp)),
                shape = RoundedCornerShape(24.dp),
                colors = ButtonDefaults.buttonColors(containerColor = AccentGreen),
                contentPadding = PaddingValues(horizontal = 24.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = if (slideIndex == 2) "Продолжить" else "Далее",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Icon(
                        imageVector = Icons.Default.ArrowForward,
                        contentDescription = null,
                        tint = Color.White,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
    }
}

@Composable
private fun SlideM1Content() {
    Box(
        modifier = Modifier
            .size(110.dp)
            .clip(RoundedCornerShape(32.dp))
            .background(Color(0xFFFEE2E2)),
        contentAlignment = Alignment.Center
    ) {
        Icon(Icons.Default.Warning, contentDescription = null, tint = Color(0xFFEF4444), modifier = Modifier.size(56.dp))
    }

    Spacer(modifier = Modifier.height(28.dp))

    val titleAnnotated = buildAnnotatedString {
        withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
            append("Резкий отказ")
        }
        append(" от вредной привычки почти всегда ")
        withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
            append("приводит к срыву")
        }
    }

    Text(text = titleAnnotated, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B), textAlign = TextAlign.Center, lineHeight = 30.sp)

    Spacer(modifier = Modifier.height(16.dp))

    Text(
        text = "Организму сложно справиться с внезапными изменениями. Появляется сильнейшая ломка, заставляющая возобновить привычку.",
        fontSize = 15.sp, color = Color(0xFF64748B), textAlign = TextAlign.Center, lineHeight = 22.sp
    )
}

@Composable
private fun SlideM2Content() {
    Box(
        modifier = Modifier
            .size(110.dp)
            .clip(RoundedCornerShape(32.dp))
            .background(AccentGreen.copy(alpha = 0.2f)),
        contentAlignment = Alignment.Center
    ) {
        Icon(Icons.Default.BarChart, contentDescription = null, tint = AccentGreen, modifier = Modifier.size(56.dp))
    }

    Spacer(modifier = Modifier.height(28.dp))

    val titleAnnotated = buildAnnotatedString {
        append("SmokeReset использует метод ")
        withStyle(SpanStyle(color = AccentGreen, fontWeight = FontWeight.ExtraBold)) {
            append("постепенного бросания")
        }
    }

    Text(text = titleAnnotated, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B), textAlign = TextAlign.Center, lineHeight = 30.sp)

    Spacer(modifier = Modifier.height(16.dp))

    Text(
        text = "Мы построим ваш личный план бросания, опираясь на силу вашей привычки и срок, за который вы хотите бросить.",
        fontSize = 15.sp, color = Color(0xFF64748B), textAlign = TextAlign.Center, lineHeight = 22.sp
    )
}

@Composable
private fun SlideM3Content() {
    Box(
        modifier = Modifier
            .size(110.dp)
            .clip(RoundedCornerShape(32.dp))
            .background(AccentGreen.copy(alpha = 0.2f)),
        contentAlignment = Alignment.Center
    ) {
        Icon(Icons.Default.Refresh, contentDescription = null, tint = AccentGreen, modifier = Modifier.size(56.dp))
    }

    Spacer(modifier = Modifier.height(28.dp))

    val titleAnnotated = buildAnnotatedString {
        append("Привычка парить останется в прошлом. ")
        withStyle(SpanStyle(color = AccentGreen, fontWeight = FontWeight.ExtraBold)) {
            append("Навсегда")
        }
    }

    Text(text = titleAnnotated, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B), textAlign = TextAlign.Center, lineHeight = 30.sp)

    Spacer(modifier = Modifier.height(16.dp))

    Text(
        text = "Плавный отказ позволит организму легко привыкнуть к изменениям — вы не только окончательно бросите, но и навсегда избавитесь от тяги к парению!",
        fontSize = 15.sp, color = Color(0xFF64748B), textAlign = TextAlign.Center, lineHeight = 22.sp
    )
}
