package com.smokereset.ui.quiz

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun HabitQuizScreen(
    questionStep: Int, // 1, 2, 3
    selectedOption: String?,
    onOptionSelected: (String) -> Unit,
    onBackClick: () -> Unit,
    onSkipClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val progress = when (questionStep) {
        1 -> 0.16f
        2 -> 0.33f
        3 -> 0.50f
        else -> 0f
    }

    val (highlightText, restText, options) = when (questionStep) {
        1 -> Triple(
            "Как давно",
            " вы уже парите?",
            listOf("Менее 1 месяца", "1-6 месяцев", "6-12 месяцев", "1-2 года", "Более 2 лет")
        )
        2 -> Triple(
            "Как часто",
            " вы парите?",
            listOf("Редко", "Довольно часто", "Постоянно", "Не выпускаю из рук")
        )
        else -> Triple(
            "уже пробовали",
            "Вы бросить парить?", // Handled in AnnotatedString
            listOf("Нет", "Да, 1-2 раза", "Да, много раз")
        )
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

        // Quiz Question Content
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            val titleAnnotated = buildAnnotatedString {
                if (questionStep == 3) {
                    append("Вы ")
                    withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
                        append("уже пробовали")
                    }
                    append(" бросить парить?")
                } else {
                    withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
                        append(highlightText)
                    }
                    append(restText)
                }
            }

            Text(
                text = titleAnnotated,
                fontSize = 24.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF1E293B),
                lineHeight = 32.sp
            )

            Spacer(modifier = Modifier.height(28.dp))

            // Option List Cards
            options.forEach { optionText ->
                val isSelected = selectedOption == optionText
                val borderColor = if (isSelected) AccentGreen else Color(0xFFE2E8F0)
                val bgColor = if (isSelected) AccentGreen.copy(alpha = 0.12f) else Color.White

                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 6.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .border(1.5.dp, borderColor, RoundedCornerShape(16.dp))
                        .clickable { onOptionSelected(optionText) },
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = bgColor),
                    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(18.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = optionText,
                            fontSize = 16.sp,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.SemiBold,
                            color = if (isSelected) AccentGreen else Color(0xFF1E293B)
                        )

                        RadioButton(
                            selected = isSelected,
                            onClick = null,
                            colors = RadioButtonDefaults.colors(selectedColor = AccentGreen, unselectedColor = Color(0xFFCBD5E1))
                        )
                    }
                }
            }
        }
    }
}
