package com.smokereset.ui.goal

import androidx.compose.animation.Crossfade
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import kotlinx.coroutines.delay

val microcopyMessages = listOf(
    "Анализируем ваши ответы...",
    "Рассчитываем ежедневное снижение лимита...",
    "Формируем график безопасной адаптации...",
    "Подготавливаем персональный план SmokeReset..."
)

@Composable
fun PlanCalculationScreen(
    onCalculationComplete: () -> Unit,
    modifier: Modifier = Modifier
) {
    var messageIdx by remember { mutableStateOf(0) }

    LaunchedEffect(Unit) {
        repeat(3) {
            delay(800)
            messageIdx = (messageIdx + 1) % microcopyMessages.size
        }
        delay(600)
        onCalculationComplete()
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xFFF7F9F8))
            .padding(32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        // App Branding Text / Logo placeholder
        Text(
            text = "SMOKERESET",
            fontSize = 20.sp,
            fontWeight = FontWeight.ExtraBold,
            color = AccentGreen,
            letterSpacing = 2.sp
        )

        Spacer(modifier = Modifier.height(48.dp))

        // Animated Spinner
        CircularProgressIndicator(
            modifier = Modifier.size(72.dp),
            color = AccentGreen,
            strokeWidth = 6.dp
        )

        Spacer(modifier = Modifier.height(36.dp))

        // Headline
        Text(
            text = "Составляем ваш персональный план SmokeReset...",
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold,
            color = Color(0xFF1E293B),
            textAlign = TextAlign.Center,
            lineHeight = 28.sp
        )

        Spacer(modifier = Modifier.height(16.dp))

        // Microcopy Status Text
        Crossfade(targetState = microcopyMessages[messageIdx], label = "microcopy") { text ->
            Text(
                text = text,
                fontSize = 14.sp,
                fontWeight = FontWeight.SemiBold,
                color = AccentGreen,
                textAlign = TextAlign.Center
            )
        }
    }
}
