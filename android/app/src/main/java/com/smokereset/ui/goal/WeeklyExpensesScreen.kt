package com.smokereset.ui.goal

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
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
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun WeeklyExpensesScreen(
    selectedSpendRange: String,
    customSpendInput: String,
    onSelectSpendPreset: (String, Int) -> Unit,
    onCustomSpendChange: (String) -> Unit,
    onConfirmCustomSpend: () -> Unit,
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
        // Progress Indicator Bar
        LinearProgressIndicator(
            progress = { 0.98f },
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

        // Screen Body
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            val titleAnnotated = buildAnnotatedString {
                withStyle(SpanStyle(color = SecondaryBlue, fontWeight = FontWeight.ExtraBold)) {
                    append("Сколько вы тратите")
                }
                append(" на парение в неделю?")
            }

            Text(text = titleAnnotated, fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
            Spacer(modifier = Modifier.height(24.dp))

            listOf(
                Triple("До 1 000 ₽", 750, "До 1 000 ₽ в неделю"),
                Triple("1 000 - 2 500 ₽", 1750, "1 000 - 2 500 ₽ в неделю"),
                Triple("2 500 - 5 000 ₽", 3750, "2 500 - 5 000 ₽ в неделю"),
                Triple("Более 5 000 ₽", 6000, "Более 5 000 ₽ в неделю")
            ).forEach { (range, avg, label) ->
                val isSelected = !isCustomSelected && selectedSpendRange == range
                OptionCard(label = label, isSelected = isSelected) {
                    isCustomSelected = false
                    onSelectSpendPreset(range, avg)
                }
            }

            OptionCard(label = "Указать точную сумму", isSelected = isCustomSelected) {
                isCustomSelected = true
            }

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
                                value = customSpendInput,
                                onValueChange = onCustomSpendChange,
                                modifier = Modifier.weight(1f),
                                placeholder = { Text("Например, 1850") },
                                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                                singleLine = true
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("₽ / неделя", fontSize = 15.sp, fontWeight = FontWeight.Bold, color = Color(0xFF64748B))
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                        Button(
                            onClick = onConfirmCustomSpend,
                            modifier = Modifier.fillMaxWidth(),
                            colors = ButtonDefaults.buttonColors(containerColor = AccentGreen)
                        ) {
                            Text("Подтвердить", color = Color.White, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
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
