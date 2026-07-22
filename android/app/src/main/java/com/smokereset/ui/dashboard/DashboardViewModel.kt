package com.smokereset.ui.dashboard

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.smokereset.data.SmokeResetDataStore
import com.smokereset.domain.FinancialCalculator
import com.smokereset.domain.QuitPlanEngine
import com.smokereset.domain.UserQuitPlan
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

data class DashboardUiState(
    val plan: UserQuitPlan = QuitPlanEngine.calculateQuitPlan(400, 15, "2%", "1-2 года"),
    val puffsCounted: Int = 0,
    val savedMoneyRub: Int = 0,
    val isDarkTheme: Boolean = false,
    val isRussian: Boolean = true,
    val isOnboardingCompleted: Boolean = false
)

class DashboardViewModel(
    private val dataStore: SmokeResetDataStore
) : ViewModel() {

    private val dateFormat = SimpleDateFormat("yyyy-MM-dd", Locale.US)

    val uiState: StateFlow<DashboardUiState> = combine(
        dataStore.userSettingsFlow,
        dataStore.userProfileFlow,
        dataStore.dailyLogFlow
    ) { settings, profile, daily ->
        val todayStr = dateFormat.format(Date())

        // Midnight Reset Logic
        val currentPuffs = if (daily.currentDate == todayStr) daily.todayPuffsLogged else 0

        val daysElapsed = Math.max(1, ((System.currentTimeMillis() - profile.startDateTimestamp) / (1000 * 60 * 60 * 24)).toInt() + 1)
        val quitPlan = QuitPlanEngine.calculateQuitPlan(
            basePuffs = profile.basePuffs,
            targetDays = profile.targetDays,
            nicotineStrength = profile.nicotinePercentage,
            durationHistory = profile.smokingHistory,
            currentDay = daysElapsed,
            puffsCounted = currentPuffs
        )

        val financials = FinancialCalculator.calculateFinancials(
            weeklySpendRub = profile.weeklyExpenseRub,
            baseDailyPuffs = profile.basePuffs,
            puffsCountedToday = currentPuffs,
            currentDay = daysElapsed
        )

        DashboardUiState(
            plan = quitPlan,
            puffsCounted = currentPuffs,
            savedMoneyRub = financials.totalMoneySaved,
            isDarkTheme = settings.isDarkMode,
            isRussian = settings.currentLanguage == "ru",
            isOnboardingCompleted = settings.isOnboardingCompleted
        )
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), DashboardUiState())

    fun onAddPuffClicked() {
        viewModelScope.launch {
            val todayStr = dateFormat.format(Date())
            val newPuffTotal = uiState.value.puffsCounted + 1
            dataStore.incrementTodayPuffs(todayStr, newPuffTotal)
        }
    }
}
