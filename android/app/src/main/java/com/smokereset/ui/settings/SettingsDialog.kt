package com.smokereset.ui.settings

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AlertTriangle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.Language
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen

@Composable
fun SettingsDialog(
    isDarkTheme: Boolean,
    isRussian: Boolean,
    onToggleTheme: (Boolean) -> Unit,
    onToggleLanguage: (Boolean) -> Unit,
    onConfirmResetProgress: () -> Unit,
    onDismiss: () -> Unit
) {
    var showConfirmResetDialog by remember { mutableStateOf(false) }

    AlertDialog(
        onDismissRequest = onDismiss,
        confirmButton = {},
        dismissButton = {},
        shape = RoundedCornerShape(24.dp),
        containerColor = if (isDarkTheme) Color(0xFF1E2630) else Color.White,
        text = {
            Column(modifier = Modifier.padding(8.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = if (isRussian) "Настройки" else "Settings",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (isDarkTheme) Color.White else Color(0xFF1E293B)
                    )
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Закрыть", tint = if (isDarkTheme) Color.White else Color(0xFF1E293B))
                    }
                }

                Spacer(modifier = Modifier.height(16.dp))

                // Theme Section
                Text(
                    text = if (isRussian) "ТЕМА ОФОРМЛЕНИЯ" else "APPEARANCE THEME",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF64748B)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SettingCard(
                        title = if (isRussian) "Светлая" else "Light",
                        isSelected = !isDarkTheme,
                        icon = Icons.Default.LightMode,
                        modifier = Modifier.weight(1f)
                    ) { onToggleTheme(false) }

                    SettingCard(
                        title = if (isRussian) "Тёмная" else "Dark",
                        isSelected = isDarkTheme,
                        icon = Icons.Default.DarkMode,
                        modifier = Modifier.weight(1f)
                    ) { onToggleTheme(true) }
                }

                Spacer(modifier = Modifier.height(16.dp))

                // Language Section
                Text(
                    text = if (isRussian) "ЯЗЫК ПРИЛОЖЕНИЯ" else "APP LANGUAGE",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFF64748B)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SettingCard(
                        title = "Русский",
                        isSelected = isRussian,
                        icon = Icons.Default.Language,
                        modifier = Modifier.weight(1f)
                    ) { onToggleLanguage(true) }

                    SettingCard(
                        title = "English",
                        isSelected = !isRussian,
                        icon = Icons.Default.Language,
                        modifier = Modifier.weight(1f)
                    ) { onToggleLanguage(false) }
                }

                Spacer(modifier = Modifier.height(16.dp))

                // Danger Zone Section
                Text(
                    text = if (isRussian) "СБРОС ДАННЫХ" else "DANGER ZONE / RESET DATA",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFFEF4444)
                )

                Spacer(modifier = Modifier.height(8.dp))

                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(14.dp))
                        .border(1.5.dp, Color(0xFFEF4444).copy(alpha = 0.3f), RoundedCornerShape(14.dp))
                        .clickable { showConfirmResetDialog = true },
                    color = Color(0xFFEF4444).copy(alpha = 0.08f)
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(Icons.Default.Refresh, contentDescription = null, tint = Color(0xFFEF4444))
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text(
                                text = if (isRussian) "Пройти опрос заново" else "Retake entire quiz",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFFEF4444)
                            )
                            Text(
                                text = if (isRussian) "Сбросить параметры и пересчитать план" else "Reset parameters and recalculate plan",
                                fontSize = 11.sp,
                                color = Color(0xFF64748B)
                            )
                        }
                    }
                }
            }
        }
    )

    if (showConfirmResetDialog) {
        AlertDialog(
            onDismissRequest = { showConfirmResetDialog = false },
            icon = { Icon(Icons.Default.AlertTriangle, contentDescription = null, tint = Color(0xFFEF4444)) },
            title = {
                Text(
                    text = if (isRussian) "Сбросить прогресс?" else "Reset progress?",
                    fontWeight = FontWeight.Bold,
                    fontSize = 18.sp
                )
            },
            text = {
                Text(
                    text = if (isRussian)
                        "Вы действительно хотите пройти опрос заново? Текущий прогресс и статистика затяжек будут сброшены."
                    else
                        "Are you sure you want to retake the quiz? Your current progress and puff count statistics will be reset.",
                    fontSize = 13.sp,
                    color = Color(0xFF64748B)
                )
            },
            confirmButton = {
                Button(
                    onClick = {
                        showConfirmResetDialog = false
                        onConfirmResetProgress()
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFEF4444))
                ) {
                    Text(if (isRussian) "Сбросить" else "Reset", color = Color.White, fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                OutlinedButton(onClick = { showConfirmResetDialog = false }) {
                    Text(if (isRussian) "Отмена" else "Cancel", fontWeight = FontWeight.Bold)
                }
            }
        )
    }
}

@Composable
private fun SettingCard(
    title: String,
    isSelected: Boolean,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(12.dp))
            .border(1.5.dp, if (isSelected) AccentGreen else Color(0xFFE2E8F0), RoundedCornerShape(12.dp))
            .background(if (isSelected) AccentGreen.copy(alpha = 0.15f) else Color.Transparent)
            .clickable(onClick = onClick)
            .padding(12.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(icon, contentDescription = null, tint = if (isSelected) AccentGreen else Color(0xFF64748B), modifier = Modifier.size(16.dp))
            Spacer(modifier = Modifier.width(6.dp))
            Text(title, fontSize = 13.sp, fontWeight = FontWeight.Bold, color = if (isSelected) AccentGreen else Color(0xFF1E293B))
        }
    }
}
