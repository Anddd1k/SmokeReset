package com.smokereset.domain

import kotlin.math.max
import kotlin.math.roundToInt

data class FinancialPlanResult(
    val weeklySpendRub: Int,
    val baseWeeklyPuffs: Int,
    val costPerPuff: Double,
    val dailySavedPuffs: Int,
    val dailyMoneySaved: Int,
    val totalMoneySaved: Int
)

object FinancialCalculator {

    fun calculateFinancials(
        weeklySpendRub: Int,
        baseDailyPuffs: Int,
        puffsCountedToday: Int,
        currentDay: Int = 1
    ): FinancialPlanResult {
        // 1. Base Weekly Puffs = Base Daily Puffs * 7
        val baseWeeklyPuffs = max(1, baseDailyPuffs * 7)

        // 2. Cost per Puff = W_spend / Base_Weekly_Puffs
        val costPerPuff = weeklySpendRub.toDouble() / baseWeeklyPuffs

        // 3. Daily Saved Puffs = Math.max(0, Base_Daily_Puffs - Puffs_Counted_Today)
        val dailySavedPuffs = max(0, baseDailyPuffs - puffsCountedToday)

        // 4. Daily Money Saved = Daily_Saved_Puffs * Cost_per_puff (Never negative)
        val dailyMoneySaved = max(0, (dailySavedPuffs * costPerPuff).roundToInt())

        // 5. Total Money Saved (Cumulative sum across days)
        val totalMoneySaved = max(0, (dailyMoneySaved + (currentDay - 1) * (baseDailyPuffs * 0.15 * costPerPuff)).roundToInt())

        return FinancialPlanResult(
            weeklySpendRub = weeklySpendRub,
            baseWeeklyPuffs = baseWeeklyPuffs,
            costPerPuff = costPerPuff,
            dailySavedPuffs = dailySavedPuffs,
            dailyMoneySaved = dailyMoneySaved,
            totalMoneySaved = totalMoneySaved
        )
    }
}
