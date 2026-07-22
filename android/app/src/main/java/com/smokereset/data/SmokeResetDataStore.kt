package com.smokereset.data

import android.content.Context
import androidx.datastore.preferences.core.*
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

val Context.dataStore by preferencesDataStore(name = "smokereset_preferences")

data class PersistedUserSettings(
    val isDarkMode: Boolean,
    val currentLanguage: String,
    val isOnboardingCompleted: Boolean
)

data class PersistedUserProfile(
    val targetDays: Int,
    val basePuffRange: String,
    val basePuffs: Int,
    val nicotinePercentage: String,
    val smokingHistory: String,
    val weeklyExpenseRub: Int,
    val startDateTimestamp: Long
)

data class PersistedDailyLog(
    val currentDate: String,
    val todayPuffsLogged: Int
)

class SmokeResetDataStore(private val context: Context) {

    companion object {
        val KEY_IS_DARK_MODE = booleanPreferencesKey("is_dark_mode")
        val KEY_LANGUAGE = stringPreferencesKey("language")
        val KEY_ONBOARDING_COMPLETED = booleanPreferencesKey("onboarding_completed")

        val KEY_TARGET_DAYS = intPreferencesKey("target_days")
        val KEY_BASE_PUFF_RANGE = stringPreferencesKey("base_puff_range")
        val KEY_BASE_PUFFS = intPreferencesKey("base_puffs")
        val KEY_NICOTINE_STR = stringPreferencesKey("nicotine_str")
        val KEY_SMOKING_HISTORY = stringPreferencesKey("smoking_history")
        val KEY_WEEKLY_EXPENSE = intPreferencesKey("weekly_expense")
        val KEY_START_DATE_TS = longPreferencesKey("start_date_ts")

        val KEY_CURRENT_DATE = stringPreferencesKey("current_date")
        val KEY_TODAY_PUFFS = intPreferencesKey("today_puffs")
    }

    val userSettingsFlow: Flow<PersistedUserSettings> = context.dataStore.data.map { prefs ->
        PersistedUserSettings(
            isDarkMode = prefs[KEY_IS_DARK_MODE] ?: false,
            currentLanguage = prefs[KEY_LANGUAGE] ?: "ru",
            isOnboardingCompleted = prefs[KEY_ONBOARDING_COMPLETED] ?: false
        )
    }

    val userProfileFlow: Flow<PersistedUserProfile> = context.dataStore.data.map { prefs ->
        PersistedUserProfile(
            targetDays = prefs[KEY_TARGET_DAYS] ?: 15,
            basePuffRange = prefs[KEY_BASE_PUFF_RANGE] ?: "300 - 500",
            basePuffs = prefs[KEY_BASE_PUFFS] ?: 400,
            nicotinePercentage = prefs[KEY_NICOTINE_STR] ?: "2%",
            smokingHistory = prefs[KEY_SMOKING_HISTORY] ?: "1-2 года",
            weeklyExpenseRub = prefs[KEY_WEEKLY_EXPENSE] ?: 1750,
            startDateTimestamp = prefs[KEY_START_DATE_TS] ?: System.currentTimeMillis()
        )
    }

    val dailyLogFlow: Flow<PersistedDailyLog> = context.dataStore.data.map { prefs ->
        PersistedDailyLog(
            currentDate = prefs[KEY_CURRENT_DATE] ?: "",
            todayPuffsLogged = prefs[KEY_TODAY_PUFFS] ?: 0
        )
    }

    suspend fun saveUserSettings(isDarkMode: Boolean, language: String, isOnboardingCompleted: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[KEY_IS_DARK_MODE] = isDarkMode
            prefs[KEY_LANGUAGE] = language
            prefs[KEY_ONBOARDING_COMPLETED] = isOnboardingCompleted
        }
    }

    suspend fun saveUserProfile(
        targetDays: Int,
        basePuffRange: String,
        basePuffs: Int,
        nicotineStr: String,
        smokingHistory: String,
        weeklyExpenseRub: Int
    ) {
        context.dataStore.edit { prefs ->
            prefs[KEY_TARGET_DAYS] = targetDays
            prefs[KEY_BASE_PUFF_RANGE] = basePuffRange
            prefs[KEY_BASE_PUFFS] = basePuffs
            prefs[KEY_NICOTINE_STR] = nicotineStr
            prefs[KEY_SMOKING_HISTORY] = smokingHistory
            prefs[KEY_WEEKLY_EXPENSE] = weeklyExpenseRub
            prefs[KEY_START_DATE_TS] = System.currentTimeMillis()
            prefs[KEY_ONBOARDING_COMPLETED] = true
        }
    }

    suspend fun incrementTodayPuffs(currentDate: String, newTotal: Int) {
        context.dataStore.edit { prefs ->
            prefs[KEY_CURRENT_DATE] = currentDate
            prefs[KEY_TODAY_PUFFS] = newTotal
        }
    }
}
