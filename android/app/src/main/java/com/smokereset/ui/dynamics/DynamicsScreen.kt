package com.smokereset.ui.dynamics

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue
import java.util.Calendar

@Composable
fun DynamicsScreen(
    isDarkTheme: Boolean,
    isRussian: Boolean,
    todayPuffs: Int,
    todayLimit: Int,
    historicalLogs: Map<String, Int>,
    onOpenSettingsClick: () -> Unit,
    onNavigateHome: () -> Unit,
    modifier: Modifier = Modifier
) {
    val cardBg = if (isDarkTheme) Color(0xFF1E2630) else Color.White
    val textColor = if (isDarkTheme) Color(0xFFF8FAFC) else Color(0xFF1E293B)
    val textMuted = if (isDarkTheme) Color(0xFF94A3B8) else Color(0xFF64748B)

    var selectedDayIdx by remember { mutableStateOf<Int?>(null) }

    // Dynamic day calculations
    val calendar = Calendar.getInstance()
    val currentDayOfWeek = (calendar.get(Calendar.DAY_OF_WEEK) + 5) % 7 // 0 = Mon, 6 = Sun
    val daysList = listOf("Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс")

    val weeklyPuffs = daysList.mapIndexed { idx, _ ->
        if (idx == currentDayOfWeek) todayPuffs
        else 0 // Real user logs only
    }

    val totalWeeklySum = weeklyPuffs.sum()
    val maxScale = maxOf(todayLimit, todayPuffs, 10)

    Scaffold(
        bottomBar = {
            NavigationBar(containerColor = cardBg, tonalElevation = 4.dp) {
                NavigationBarItem(
                    selected = false,
                    onClick = onNavigateHome,
                    icon = { Icon(Icons.Default.Home, contentDescription = "Главная") },
                    label = { Text(if (isRussian) "Главная" else "Home") }
                )
                NavigationBarItem(
                    selected = true,
                    onClick = {},
                    icon = { Icon(Icons.Default.BarChart, contentDescription = "Динамика") },
                    label = { Text(if (isRussian) "Динамика" else "Dynamics") },
                    colors = NavigationBarItemDefaults.colors(indicatorColor = AccentGreen.copy(alpha = 0.15f))
                )
            }
        }
    ) { paddingValues ->
        Column(
            modifier = modifier
                .fillMaxSize()
                .background(if (isDarkTheme) Color(0xFF12181F) else Color(0xFFF7F9F8))
                .padding(paddingValues)
                .verticalScroll(rememberScrollState())
                .padding(16.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("SMOKERESET", fontSize = 18.sp, fontWeight = FontWeight.ExtraBold, color = AccentGreen)
                IconButton(onClick = onOpenSettingsClick) {
                    Icon(Icons.Default.Settings, contentDescription = "Настройки", tint = textColor)
                }
            }

            Spacer(modifier = Modifier.height(16.dp))
            Text(if (isRussian) "Динамика" else "Dynamics", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = textColor)
            Text(if (isRussian) "Отслеживайте снижение зависимости в реальном времени" else "Track your habit reduction in real time", fontSize = 13.sp, color = textMuted)
            Spacer(modifier = Modifier.height(18.dp))

            // Card 1: Weekly Chart
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = cardBg)
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text(if (isRussian) "Затяжки, эта неделя" else "Puffs, this week", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = textColor)
                        Text("$totalWeeklySum затяжек", fontSize = 18.sp, fontWeight = FontWeight.ExtraBold, color = AccentGreen)
                    }

                    selectedDayIdx?.let { idx ->
                        Spacer(modifier = Modifier.height(8.dp))
                        val p = weeklyPuffs[idx]
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = AccentGreen.copy(alpha = 0.12f),
                            border = androidx.compose.foundation.BorderStroke(1.dp, AccentGreen)
                        ) {
                            Row(modifier = Modifier.fillMaxWidth().padding(10.dp), horizontalArrangement = Arrangement.SpaceBetween) {
                                val dayName = listOf("Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье")[idx]
                                Text(dayName, fontSize = 12.sp, fontWeight = FontWeight.Bold, color = textColor)
                                Text("$p / $todayLimit затяжек", fontSize = 12.sp, fontWeight = FontWeight.ExtraBold, color = SecondaryBlue)
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth().height(120.dp),
                        horizontalArrangement = Arrangement.SpaceAround,
                        verticalAlignment = Alignment.Bottom
                    ) {
                        daysList.forEachIndexed { idx, day ->
                            val p = weeklyPuffs[idx]
                            val hRatio = (p.toFloat() / maxScale).coerceIn(0.04f, 1.0f)
                            val isOver = p > todayLimit
                            val isSelected = selectedDayIdx == idx

                            Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.clickable { selectedDayIdx = idx }) {
                                Box(
                                    modifier = Modifier
                                        .width(22.dp)
                                        .fillMaxHeight(hRatio)
                                        .clip(RoundedCornerShape(topStart = 6.dp, topEnd = 6.dp))
                                        .border(if (isSelected) 2.dp else 0.dp, textColor, RoundedCornerShape(topStart = 6.dp, topEnd = 6.dp))
                                        .background(if (p == 0) AccentGreen.copy(alpha = 0.3f) else if (isOver) Color(0xFFE57373) else AccentGreen)
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(day, fontSize = 11.sp, color = textMuted, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }
    }
}
