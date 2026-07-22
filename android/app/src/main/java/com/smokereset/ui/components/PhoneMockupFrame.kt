package com.smokereset.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.TrendingDown
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.SecondaryBlue

@Composable
fun PhoneMockupFrame(
    mockupType: String,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier
            .width(230.dp)
            .height(340.dp)
            .shadow(16.dp, RoundedCornerShape(32.dp)),
        shape = RoundedCornerShape(32.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = androidx.compose.foundation.BorderStroke(5.dp, Color(0xFF1E293B))
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xFFF8FAFC)),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Speaker Notch
            Box(
                modifier = Modifier
                    .width(60.dp)
                    .height(10.dp)
                    .clip(RoundedCornerShape(bottomStart = 8.dp, bottomEnd = 8.dp))
                    .background(Color(0xFF1E293B))
            )

            // Header Title
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(modifier = Modifier.size(6.dp).clip(RoundedCornerShape(3.dp)).background(AccentGreen))
                Text("SMOKERESET", fontSize = 10.sp, fontWeight = FontWeight.Bold, color = SecondaryBlue)
                Box(modifier = Modifier.size(10.dp, 6.dp).clip(RoundedCornerShape(2.dp)).background(SecondaryBlue))
            }

            // Screen Content View per slide type
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(10.dp),
                contentAlignment = Alignment.Center
            ) {
                when (mockupType) {
                    "chart" -> ChartMockupView()
                    "counter" -> CounterMockupView()
                    "timeline" -> TimelineMockupView()
                    "widget" -> WidgetMockupView()
                }
            }
        }
    }
}

@Composable
private fun ChartMockupView() {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("План сокращения", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
        Spacer(modifier = Modifier.height(8.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(90.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(Color.White)
                .padding(8.dp),
            horizontalArrangement = Arrangement.SpaceAround,
            verticalAlignment = Alignment.Bottom
        ) {
            Box(Modifier.width(14.dp).height(70.dp).clip(RoundedCornerShape(6.dp)).background(SecondaryBlue))
            Box(Modifier.width(14.dp).height(50.dp).clip(RoundedCornerShape(6.dp)).background(SecondaryBlue))
            Box(Modifier.width(14.dp).height(35.dp).clip(RoundedCornerShape(6.dp)).background(AccentGreen))
            Box(Modifier.width(14.dp).height(20.dp).clip(RoundedCornerShape(6.dp)).background(AccentGreen))
        }
        Spacer(modifier = Modifier.height(8.dp))
        Row(
            modifier = Modifier
                .clip(RoundedCornerShape(10.dp))
                .background(AccentGreen.copy(alpha = 0.15f))
                .padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Default.TrendingDown, contentDescription = null, tint = AccentGreen, modifier = Modifier.size(14.dp))
            Spacer(modifier = Modifier.width(4.dp))
            Text("-40% затяжек за 10 дней", fontSize = 10.sp, fontWeight = FontWeight.Bold, color = AccentGreen)
        }
    }
}

@Composable
private fun CounterMockupView() {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("Лимит на сегодня", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
        Spacer(modifier = Modifier.height(8.dp))
        Box(
            modifier = Modifier
                .size(80.dp)
                .clip(RoundedCornerShape(40.dp))
                .border(4.dp, SecondaryBlue, RoundedCornerShape(40.dp))
                .background(Color.White),
            contentAlignment = Alignment.Center
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text("14 / 25", fontSize = 15.sp, fontWeight = FontWeight.ExtraBold, color = Color(0xFF1E293B))
                Text("затяжек", fontSize = 9.sp, color = Color(0xFF64748B))
            }
        }
        Spacer(modifier = Modifier.height(8.dp))
        Row(
            modifier = Modifier
                .clip(RoundedCornerShape(16.dp))
                .background(AccentGreen)
                .padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Default.Add, contentDescription = null, tint = Color.White, modifier = Modifier.size(14.dp))
            Spacer(modifier = Modifier.width(4.dp))
            Text("+1 Затяжка", fontSize = 10.sp, fontWeight = FontWeight.Bold, color = Color.White)
        }
    }
}

@Composable
private fun TimelineMockupView() {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("Прогресс снижения", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
        Spacer(modifier = Modifier.height(6.dp))
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .background(Color.White)
                .padding(8.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Default.CheckCircle, contentDescription = null, tint = AccentGreen, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(6.dp))
                Text("День 1: 30 затяжек", fontSize = 9.sp, color = Color(0xFF64748B))
            }
            Spacer(modifier = Modifier.height(4.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Default.CheckCircle, contentDescription = null, tint = AccentGreen, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(6.dp))
                Text("День 5: 22 затяжки", fontSize = 9.sp, color = Color(0xFF64748B))
            }
            Spacer(modifier = Modifier.height(4.dp))
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(6.dp))
                    .background(SecondaryBlue.copy(alpha = 0.15f))
                    .padding(2.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Default.CheckCircle, contentDescription = null, tint = SecondaryBlue, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(6.dp))
                Text("Сегодня: 18 затяжек", fontSize = 9.sp, fontWeight = FontWeight.Bold, color = SecondaryBlue)
            }
        }
    }
}

@Composable
private fun WidgetMockupView() {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text("Виджет рабочего стола", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1E293B))
        Spacer(modifier = Modifier.height(6.dp))
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .background(Color.White)
                .border(1.dp, Color(0xFFE2E8F0), RoundedCornerShape(12.dp))
                .padding(8.dp)
        ) {
            Text("SmokeReset Widget", fontSize = 9.sp, fontWeight = FontWeight.Bold, color = AccentGreen)
            Spacer(modifier = Modifier.height(4.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("14 / 25", fontSize = 14.sp, fontWeight = FontWeight.ExtraBold, color = SecondaryBlue)
                Icon(Icons.Default.Add, contentDescription = null, tint = SecondaryBlue, modifier = Modifier.size(18.dp))
            }
        }
        Spacer(modifier = Modifier.height(6.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(8.dp))
                .background(SecondaryBlue.copy(alpha = 0.15f))
                .padding(6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Default.Notifications, contentDescription = null, tint = SecondaryBlue, modifier = Modifier.size(14.dp))
            Spacer(modifier = Modifier.width(6.dp))
            Text("Шторка: «Быстрый плюс»", fontSize = 9.sp, fontWeight = FontWeight.Bold, color = SecondaryBlue)
        }
    }
}
