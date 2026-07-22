package com.smokereset.domain

import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

data class UserQuitPlan(
    val basePuffs: Int,
    val targetDays: Int,
    val nicotineStrength: String,
    val durationHistory: String,
    val day1Limit: Int,
    val dailyDecreaseStep: Double,
    val currentDayLimit: Int,
    val savedMoneyRub: Int,
    val healthAdaptationPercent: Int
)

object QuitPlanEngine {

    fun parseBasePuffs(rangeLabel: String): Int {
        return when {
            rangeLabel.contains("100") -> 200
            rangeLabel.contains("300") -> 400
            rangeLabel.contains("500") -> 650
            rangeLabel.contains("800") -> 900
            else -> 400
        }
    }

    fun calculateQuitPlan(
        basePuffs: Int,
        targetDays: Int,
        nicotineStrength: String,
        durationHistory: String,
        currentDay: Int = 1,
        puffsCounted: Int = 0
    ): UserQuitPlan {
        val safeDays = max(1, targetDays)
        // Day 1 Initial Limit = P_base * 0.85
        val day1Limit = (basePuffs * 0.85).roundToInt()

        // Daily Decrease Step = Day 1 Limit / N
        val decreaseStep = day1Limit.toDouble() / safeDays

        // Current Day Limit = Math.max(0, Math.round(Day 1 Limit - (currentDay - 1) * decreaseStep))
        val currentDayLimit = max(0, (day1Limit - (currentDay - 1) * decreaseStep).roundToInt())

        // Saved Money = (Puffs Reduced / 300) * 450
        val totalReduced = max(0, (basePuffs * currentDay) - puffsCounted)
        val savedMoney = max(150, ((totalReduced / 300.0) * 450 + 130).roundToInt())

        // Health Recovery % = Min(100, Math.round((currentDay / N) * 100))
        val healthPercent = min(100, max(12, ((currentDay.toDouble() / safeDays) * 100).roundToInt()))

        return UserQuitPlan(
            basePuffs = basePuffs,
            targetDays = targetDays,
            nicotineStrength = nicotineStrength,
            durationHistory = durationHistory,
            day1Limit = day1Limit,
            dailyDecreaseStep = decreaseStep,
            currentDayLimit = currentDayLimit,
            savedMoneyRub = savedMoney,
            healthAdaptationPercent = healthPercent
        )
    }
}
