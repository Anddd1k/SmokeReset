package com.smokereset.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// Brand Color Palette Definitions
val AccentGreen = Color(0xFF72A982)       // Soft Mint / Sage Green (Growth/Reset)
val SecondaryBlue = Color(0xFF6A8EAE)     // Muted Slate Blue (Smoke/Calm)
val SlateBlue = Color(0xFF6A8EAE)
val AppBackground = Color(0xFFF7F9F8)     // Soft, clean neutral off-white
val TextPrimary = Color(0xFF1E293B)       // Dark Slate for crisp readability
val TextSecondary = Color(0xFF64748B)     // Muted Gray-Blue for subheadings
val CardFill = Color(0xFFFFFFFF)          // Pure White
val InactiveDot = Color(0xFFCBD5E1)       // Inactive carousel dot

private val LightColorScheme = lightColorScheme(
    primary = AccentGreen,
    secondary = SecondaryBlue,
    background = AppBackground,
    surface = CardFill,
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = TextPrimary,
    onSurface = TextPrimary
)

private val DarkColorScheme = darkColorScheme(
    primary = AccentGreen,
    secondary = SecondaryBlue,
    background = Color(0xFF0F172A),
    surface = Color(0xFF1E293B),
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = Color(0xFFF8FAFC),
    onSurface = Color(0xFFF8FAFC)
)

@Composable
fun SmokeResetTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme

    MaterialTheme(
        colorScheme = colorScheme,
        content = content
    )
}
