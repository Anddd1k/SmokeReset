package com.smokereset.ui.goal

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowForward
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun GoalParametersScreen(
    step: Int, // 1: Timeframe, 2: Daily Puffs, 3: Nicotine Strength
    targetDays: Int,
    customDaysInput: String,
    dailyPuffsRange: String,
    nicotineStrength: String,
    onSelectTimeframe: (Int) -> Unit,
    onCustomDaysChange: (String) -> Unit,
    onConfirmCustomDays: () -> Unit,
    onSelectDailyPuffs: (String, Int) -> Unit,
    onSelectNicotine: (String) -> Unit,
    onBackClick: () -> Unit,
    onSkipClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    var isCustomSelected by remember { mutableStateOf(false) }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xFFF7F9F8))
            .statusBarsPadding()
            .navigationBarsPadding()
    ) {
        // Linear Progress Bar
        val progress = when (step) {
            1 -> 0.88f
            2 -> 0.94f
            3 -> 0.98f
            else -> 0.88f
        }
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

        // Screen Body Content
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            when (step) {
                1 -> TimeframeStepView(
                    selectedDays = targetDays,
                    customDaysInput = customDaysInput,
                    isCustomSelected = isCustomSelected,
                    onSelectPreset = { days ->
                        isCustomSelected = false
                        onSelectTimeframe(days)
                    },
                    onSelectCustom = { isCustomSelected = true },
                    onCustomDaysChange = onCustomDaysChange,
                    onConfirmCustomDays = onConfirmCustomDays
                )
                2 -> DailyPuffsStepView(
                    selectedRange = dailyPuffsRange,
                    onSelectRange = onSelectDailyPuffs
                )
                3 -> NicotineStrengthStepView(
                    selectedNicotine = nicotineStrength,
                    onSelectNicotine = onSelectNicotine
                )
            }
        }
    }
}

@Composable
private fun TimeframeStepView(
    selectedDays: Int,
    customDaysInput: String,
    isCustomSelected: Boolean,
    onSelectPreset: (Int) -> Unit,
    onSelectCustom: () -> Unit,
    onCustomDaysChange: (String) -> Unit,
    onConfirmCustomDays: () -> Unit
) {
    val titleAnnotated = buildAnnotatedString {
        withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
            append("За сколько дней")
        }
        append(" вы хотите бросить?")
    }

    Text(text = titleAnnotated, fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
    Spacer(modifier = Modifier.height(24.dp))

    listOf(
        7 to "7 дней (1 неделя)",
        15 to "15 дней",
        30 to "30 дней (1 месяц)"
    ).forEach { (days, label) ->
        val isSelected = !isCustomSelected && selectedDays == days
        OptionCard(label = label, isSelected = isSelected) { onSelectPreset(days) }
    }

    OptionCard(label = "Указать свой вариант", isSelected = isCustomSelected) { onSelectCustom() }

    if (isCustomSelected) {
        Spacer(modifier = Modifier.height(12.dp))
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            border = androidx.compose.foundation.BorderStroke(2.dp, AccentGreen)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    OutlinedTextField(
                        value = customDaysInput,
                        onValueChange = onCustomDaysChange,
                        modifier = Modifier.weight(1f),
                        placeholder = { Text("Например, 45") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("дней", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Color(0xFF64748B))
                }
                Spacer(modifier = Modifier.height(8.dp))
                Button(
                    onClick = onConfirmCustomDays,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(containerColor = AccentGreen)
                ) {
                    Text("Подтвердить", color = Color.White, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

@Composable
private fun DailyPuffsStepView(
    selectedRange: String,
    onSelectRange: (String, Int) -> Unit
) {
    val titleAnnotated = buildAnnotatedString {
        withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
            append("Сколько затяжек")
        }
        append(" в день вы делаете примерно?")
    }

    Text(text = titleAnnotated, fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
    Spacer(modifier = Modifier.height(24.dp))

    listOf(
        Triple("100 - 300", "Лёгкое парение", 200),
        Triple("300 - 500", "Среднее парение", 400),
        Triple("500 - 800", "Интенсивное парение", 650),
        Triple("800+", "Очень частое парение", 900)
    ).forEach { (range, sub, base) ->
        val isSelected = selectedRange == range
        OptionCard(label = "$range ($sub)", isSelected = isSelected) { onSelectRange(range, base) }
    }
}

@Composable
private fun NicotineStrengthStepView(
    selectedNicotine: String,
    onSelectNicotine: (String) -> Unit
) {
    val titleAnnotated = buildAnnotatedString {
        append("Какая ")
        withStyle(SpanStyle(color = AccentGreen, fontWeight = FontWeight.ExtraBold)) {
            append("крепость")
        }
        append(" у вашего девайса?")
    }

    Text(text = titleAnnotated, fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
    Spacer(modifier = Modifier.height(24.dp))

    listOf(
        "2%" to "20 мг/мл — Стандарт",
        "3%" to "30 мг/мл — Средняя",
        "5%" to "50 мг/мл — Высокая",
        "Не знаю / Без никотина" to "Безникотиновая жидкость"
    ).forEach { (nic, sub) ->
        val isSelected = selectedNicotine == nic
        OptionCard(label = "$nic ($sub)", isSelected = isSelected) { onSelectNicotine(nic) }
    }
}

@Composable
private fun OptionCard(label: String, isSelected: Boolean, onClick: () -> Unit) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 6.dp)
            .clip(RoundedCornerShape(16.dp))
            .border(1.5.dp, if (isSelected) AccentGreen else Color(0xFFE2E8F0), RoundedCornerShape(16.dp))
            .clickable(onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = if (isSelected) AccentGreen.copy(alpha = 0.12f) else Color.White)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(18.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = label,
                fontSize = 16.sp,
                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.SemiBold,
                color = if (isSelected) AccentGreen else Color(0xFF1E293B)
            )

            RadioButton(
                selected = isSelected,
                onClick = null,
                colors = RadioButtonDefaults.colors(selectedColor = AccentGreen)
            )
        }
    }
}
