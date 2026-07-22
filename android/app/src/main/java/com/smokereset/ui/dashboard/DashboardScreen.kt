package com.smokereset.ui.dashboard

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun DashboardScreen(
    isDarkTheme: Boolean,
    isRussian: Boolean,
    currentDay: Int,
    targetDays: Int,
    todayPuffs: Int,
    todayLimit: Int,
    basePuffsRange: String,
    nicotineStrength: String,
    history: String,
    totalMoneySaved: String,
    lungAdaptationPercent: Int,
    onAddPuffClick: () -> Unit,
    onOpenSettingsClick: () -> Unit,
    onOpenHealthModalClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val cardBg = if (isDarkTheme) Color(0xFF1E2630) else Color.White
    val textColor = if (isDarkTheme) Color(0xFFF8FAFC) else Color(0xFF1E293B)
    val textMuted = if (isDarkTheme) Color(0xFF94A3B8) else Color(0xFF64748B)

    var showOverlimitDialog by remember { mutableStateOf(false) }

    LaunchedEffect(todayPuffs) {
        if (todayPuffs > todayLimit) {
            showOverlimitDialog = true
        }
    }

    val remainingPuffs = todayLimit - todayPuffs
    val showAmberWarning = remainingPuffs in 1..10

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(if (isDarkTheme) Color(0xFF12181F) else Color(0xFFF7F9F8))
            .verticalScroll(rememberScrollState())
            .padding(16.dp)
    ) {
        // Top Header Bar
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("SMOKERESET", fontSize = 18.sp, fontWeight = FontWeight.ExtraBold, color = AccentGreen)
            Row(verticalAlignment = Alignment.CenterVertically) {
                Surface(shape = RoundedCornerShape(12.dp), color = AccentGreen.copy(alpha = 0.15f)) {
                    Text(
                        text = if (isRussian) "День $currentDay" else "Day $currentDay",
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = AccentGreen
                    )
                }
                Spacer(modifier = Modifier.width(8.dp))
                IconButton(onClick = onOpenSettingsClick) {
                    Icon(Icons.Default.Settings, contentDescription = "Настройки", tint = textColor)
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // High-Contrast Solid #F59E0B Amber 10-Puff Warning Banner
        if (showAmberWarning) {
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 12.dp),
                shape = RoundedCornerShape(14.dp),
                color = Color(0xFFF59E0B)
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Default.Warning, contentDescription = null, tint = Color(0xFF1E293B))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = if (isRussian) "⚠️ Осталось $remainingPuffs затяжек до лимита" else "⚠️ $remainingPuffs puffs remaining today",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color(0xFF1E293B)
                    )
                }
            }
        }

        // Summary Plan Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(containerColor = cardBg)
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Text(
                    text = if (isRussian) "ВАША ИНДИВИДУАЛЬНАЯ ЦЕЛЬ" else "YOUR CUSTOM TARGET PLAN",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = AccentGreen,
                    letterSpacing = 0.8.sp
                )
                Spacer(modifier = Modifier.height(12.dp))
                Row(modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(if (isRussian) "Срок отучения" else "Quit Timeframe", fontSize = 11.sp, color = textMuted)
                        Text("$targetDays дней", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = textColor)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(if (isRussian) "Базовый расход" else "Base Usage", fontSize = 11.sp, color = textMuted)
                        Text(basePuffsRange, fontSize = 14.sp, fontWeight = FontWeight.Bold, color = textColor)
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Counter Hero Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(24.dp),
            colors = CardDefaults.cardColors(containerColor = cardBg)
        ) {
            Column(
                modifier = Modifier.padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text("$todayPuffs", fontSize = 36.sp, fontWeight = FontWeight.ExtraBold, color = textColor)
                Text(if (isRussian) "из $todayLimit затяжек" else "of $todayLimit puffs", fontSize = 12.sp, color = textMuted)

                Spacer(modifier = Modifier.height(20.dp))

                Button(
                    onClick = onAddPuffClick,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                    shape = RoundedCornerShape(26.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = AccentGreen)
                ) {
                    Icon(Icons.Default.Add, contentDescription = null, tint = Color.White)
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(if (isRussian) "+1 Затяжка" else "+1 Puff", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Color.White)
                }
            }
        }
    }

    // Full-Screen Overlimit Modal Overlay with Close 'X'
    if (showOverlimitDialog) {
        AlertDialog(
            onDismissRequest = { showOverlimitDialog = false },
            containerColor = cardBg,
            shape = RoundedCornerShape(28.dp),
            title = {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.Warning, contentDescription = null, tint = Color(0xFFE57373))
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(if (isRussian) "Лимит превышен!" else "Limit Exceeded!", fontWeight = FontWeight.Bold, fontSize = 18.sp)
                    }
                    IconButton(onClick = { showOverlimitDialog = false }) {
                        Icon(Icons.Default.Close, contentDescription = "Закрыть", tint = textColor)
                    }
                }
            },
            text = {
                Text(
                    text = if (isRussian)
                        "Вы сделали больше затяжек, чем предусмотрено вашим личным планом на сегодня. Каждая следующая затяжка замедляет адаптацию лёгких."
                    else
                        "You have logged more puffs than allocated for today. Each additional puff slows down lung adaptation.",
                    fontSize = 13.sp,
                    color = textMuted
                )
            },
            confirmButton = {
                Button(
                    onClick = { showOverlimitDialog = false },
                    modifier = Modifier.fillMaxWidth().height(50.dp),
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFE57373))
                ) {
                    Text(
                        text = if (isRussian) "Понятно, постараюсь сделать перерыв" else "Understood, I will take a break",
                        color = Color.White,
                        fontWeight = FontWeight.Bold,
                        fontSize = 15.sp
                    )
                }
            }
        )
    }
}
