package com.smokereset.ui.onboarding

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowForward
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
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
import com.smokereset.ui.components.PhoneMockupFrame
import com.smokereset.ui.theme.AccentGreen
import com.smokereset.ui.theme.InactiveDot
import com.smokereset.ui.theme.SecondaryBlue
import kotlinx.coroutines.launch

data class OnboardingSlideData(
    val id: Int,
    val titlePrefix: String,
    val titleHighlight: String,
    val titleSuffix: String,
    val highlightColor: Color,
    val text: String,
    val mockupType: String
)

val onboardingSlides = listOf(
    OnboardingSlideData(
        id = 0,
        titlePrefix = "SmokeReset поможет бросить ",
        titleHighlight = "без усилий и навсегда",
        titleSuffix = "",
        highlightColor = AccentGreen,
        text = "Резкий отказ почти всегда приводит к срыву. Мы используем метод постепенного бросания, чтобы организм успевал адаптироваться и не испытывал стресса.",
        mockupType = "chart"
    ),
    OnboardingSlideData(
        id = 1,
        titlePrefix = "",
        titleHighlight = "Отмечайте затяжки",
        titleSuffix = " и не превышайте дневной лимит",
        highlightColor = SecondaryBlue,
        text = "В отличие от резкого отказа, вы не будете ощущать лишений и сильных ограничений — соблюдать лимит будет нетрудно, а видеть ежедневный прогресс — бесценно!",
        mockupType = "counter"
    ),
    OnboardingSlideData(
        id = 2,
        titlePrefix = "Каждый день лимит ",
        titleHighlight = "будет уменьшаться",
        titleSuffix = ", пока вы не бросите!",
        highlightColor = AccentGreen,
        text = "Процесс может идти как плавно, так и немного интенсивней — это зависит от желаемого срока отказа и силы вашей привычки.",
        mockupType = "timeline"
    ),
    OnboardingSlideData(
        id = 3,
        titlePrefix = "Быстрый доступ ",
        titleHighlight = "в один клик",
        titleSuffix = " с виджетами и уведомлениями",
        highlightColor = SecondaryBlue,
        text = "Фиксируйте затяжки в один клик прямо с рабочего стола или шторки уведомлений, не тратя время на вход в приложение.",
        mockupType = "widget"
    )
)

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun OnboardingCarouselScreen(
    onFinishOnboarding: () -> Unit,
    onBackToWelcome: () -> Unit,
    modifier: Modifier = Modifier
) {
    val pagerState = rememberPagerState(pageCount = { onboardingSlides.size })
    val coroutineScope = rememberCoroutineScope()

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(Color(0xFFF7F9F8))
            .statusBarsPadding()
            .navigationBarsPadding()
    ) {
        // Top Bar: Back Chevron & Skip Button
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(
                onClick = {
                    if (pagerState.currentPage > 0) {
                        coroutineScope.launch { pagerState.animateScrollToPage(pagerState.currentPage - 1) }
                    } else {
                        onBackToWelcome()
                    }
                }
            ) {
                Icon(Icons.Default.ChevronLeft, contentDescription = "Назад", tint = Color(0xFF1E293B))
            }

            TextButton(onClick = onFinishOnboarding) {
                Text("Пропустить", fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = Color(0xFF64748B))
            }
        }

        // Horizontal Carousel Pager
        HorizontalPager(
            state = pagerState,
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
        ) { pageIndex ->
            val slide = onboardingSlides[pageIndex]

            Column(
                modifier = Modifier.fillMaxSize(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                // Upper Half (55% height approx): Phone Mockup Showcase Frame
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(0.55f),
                    contentAlignment = Alignment.Center
                ) {
                    PhoneMockupFrame(mockupType = slide.mockupType)
                }

                // Lower Half (45% height approx): Title & Description Text
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(0.45f)
                        .padding(horizontal = 28.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    val annotatedTitle = buildAnnotatedString {
                        append(slide.titlePrefix)
                        withStyle(SpanStyle(color = slide.highlightColor, fontWeight = FontWeight.ExtraBold)) {
                            append(slide.titleHighlight)
                        }
                        append(slide.titleSuffix)
                    }

                    Text(
                        text = annotatedTitle,
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF1E293B),
                        textAlign = TextAlign.Center,
                        lineHeight = 28.sp
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = slide.text,
                        fontSize = 14.sp,
                        color = Color(0xFF64748B),
                        textAlign = TextAlign.Center,
                        lineHeight = 22.sp
                    )
                }
            }
        }

        // Footer Controls: 4-Dot Indicators & "Далее" Button
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(80.dp)
                .padding(horizontal = 24.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Animated Dot Indicators (Active: extended pill in #72A982; Inactive: small circle in #CBD5E1)
            Row(verticalAlignment = Alignment.CenterVertically) {
                onboardingSlides.forEachIndexed { index, _ ->
                    val isActive = pagerState.currentPage == index
                    val widthAnimated by animateDpAsState(
                        targetValue = if (isActive) 24.dp else 8.dp,
                        label = "dotWidth"
                    )

                    Box(
                        modifier = Modifier
                            .padding(end = 6.dp)
                            .height(8.dp)
                            .width(widthAnimated)
                            .clip(RoundedCornerShape(4.dp))
                            .background(if (isActive) AccentGreen else InactiveDot)
                    )
                }
            }

            // "Далее" Action Button (Pill-shaped, #72A982)
            Button(
                onClick = {
                    if (pagerState.currentPage < onboardingSlides.size - 1) {
                        coroutineScope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) }
                    } else {
                        onFinishOnboarding()
                    }
                },
                modifier = Modifier
                    .height(48.dp)
                    .shadow(6.dp, RoundedCornerShape(24.dp)),
                shape = RoundedCornerShape(24.dp),
                colors = ButtonDefaults.buttonColors(containerColor = AccentGreen),
                contentPadding = PaddingValues(horizontal = 24.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = if (pagerState.currentPage == onboardingSlides.size - 1) "Начать путь" else "Далее",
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
