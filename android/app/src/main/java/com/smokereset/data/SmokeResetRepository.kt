package com.smokereset.data

import android.content.Context
import android.content.SharedPreferences
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

data class UserSettings(
    val isDarkMode: Boolean = false,
    val currentLanguage: String = "ru",
    val isOnboardingCompleted: Boolean = false
)

data class UserProfile(
    val targetDays: Int = 15,
    val dailyPuffsRange: String = "300 - 500",
    val basePuffs: Int = 400,
    val nicotineStrength: String = "2%",
    val duration: String = "1-2 года",
    val weeklySpendRub: Double = 1750.0,
    val startDateTimestamp: Long = System.currentTimeMillis()
)

data class DailyProgress(
    val currentDate: String = getCurrentDateString(),
    val todayPuffsLogged: Int = 0,
    val historicalLogsJson: String = "{}"
)

fun getCurrentDateString(): String {
    return SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
}

class SmokeResetRepository(context: Context) {
    private val prefs: SharedPreferences = context.getSharedPreferences("smokereset_prefs", Context.MODE_PRIVATE)

    private val _settingsState = MutableStateFlow(loadSettings())
    val settingsState: StateFlow<UserSettings> = _settingsState.asStateFlow()

    private val _profileState = MutableStateFlow(loadProfile())
    val profileState: StateFlow<UserProfile> = _profileState.asStateFlow()

    private val _dailyProgressState = MutableStateFlow(loadDailyProgressWithDateSync())
    val dailyProgressState: StateFlow<DailyProgress> = _dailyProgressState.asStateFlow()

    fun updateSettings(isDarkMode: Boolean? = null, language: String? = null, onboardingCompleted: Boolean? = null) {
        val current = _settingsState.value
        val updated = current.copy(
            isDarkMode = isDarkMode ?: current.isDarkMode,
            currentLanguage = language ?: current.currentLanguage,
            isOnboardingCompleted = onboardingCompleted ?: current.isOnboardingCompleted
        )
        _settingsState.value = updated
        saveSettings(updated)
    }

    fun saveQuizProfile(
        targetDays: Int,
        basePuffs: Int,
        puffsRange: String,
        nicotine: String,
        duration: String,
        weeklySpendRub: Double
    ) {
        val updated = UserProfile(
            targetDays = targetDays,
            basePuffs = basePuffs,
            dailyPuffsRange = puffsRange,
            nicotineStrength = nicotine,
            duration = duration,
            weeklySpendRub = weeklySpendRub,
            startDateTimestamp = System.currentTimeMillis()
        )
        _profileState.value = updated
        saveProfile(updated)
        updateSettings(onboardingCompleted = true)
    }

    fun incrementTodayPuff() {
        val current = loadDailyProgressWithDateSync()
        val updated = current.copy(todayPuffsLogged = current.todayPuffsLogged + 1)
        _dailyProgressState.value = updated
        saveDailyProgress(updated)
    }

    fun resetAllData() {
        prefs.edit().clear().apply()
        _settingsState.value = UserSettings()
        _profileState.value = UserProfile()
        _dailyProgressState.value = DailyProgress()
    }

    private fun loadSettings(): UserSettings {
        return UserSettings(
            isDarkMode = prefs.getBoolean("key_dark_mode", false),
            currentLanguage = prefs.getString("key_language", "ru") ?: "ru",
            isOnboardingCompleted = prefs.getBoolean("key_onboarding_completed", false)
        )
    }

    private fun saveSettings(settings: UserSettings) {
        prefs.edit()
            .putBoolean("key_dark_mode", settings.isDarkMode)
            .putString("key_language", settings.currentLanguage)
            .putBoolean("key_onboarding_completed", settings.isOnboardingCompleted)
            .apply()
    }

    private fun loadProfile(): UserProfile {
        return UserProfile(
            targetDays = prefs.getInt("key_target_days", 15),
            dailyPuffsRange = prefs.getString("key_puffs_range", "300 - 500") ?: "300 - 500",
            basePuffs = prefs.getInt("key_base_puffs", 400),
            nicotineStrength = prefs.getString("key_nicotine", "2%") ?: "2%",
            duration = prefs.getString("key_duration", "1-2 года") ?: "1-2 года",
            weeklySpendRub = prefs.getFloat("key_weekly_spend", 1750f).toDouble(),
            startDateTimestamp = prefs.getLong("key_start_timestamp", System.currentTimeMillis())
        )
    }

    private fun saveProfile(profile: UserProfile) {
        prefs.edit()
            .putInt("key_target_days", profile.targetDays)
            .putString("key_puffs_range", profile.dailyPuffsRange)
            .putInt("key_base_puffs", profile.basePuffs)
            .putString("key_nicotine", profile.nicotineStrength)
            .putString("key_duration", profile.duration)
            .putFloat("key_weekly_spend", profile.weeklySpendRub.toFloat())
            .putLong("key_start_timestamp", profile.startDateTimestamp)
            .apply()
    }

    private fun loadDailyProgressWithDateSync(): DailyProgress {
        val todayStr = getCurrentDateString()
        val lastSavedDate = prefs.getString("key_last_date", todayStr) ?: todayStr
        val lastLoggedCount = prefs.getInt("key_today_puffs", 0)
        val historyJsonStr = prefs.getString("key_history_json", "{}") ?: "{}"

        return if (lastSavedDate == todayStr) {
            DailyProgress(currentDate = todayStr, todayPuffsLogged = lastLoggedCount, historicalLogsJson = historyJsonStr)
        } else {
            // Midnight transition: Archive yesterday's puffs to history JSON
            val historyJson = try { JSONObject(historyJsonStr) } catch (e: Exception) { JSONObject() }
            historyJson.put(lastSavedDate, lastLoggedCount)
            val updatedHistoryStr = historyJson.toString()

            val syncedProgress = DailyProgress(currentDate = todayStr, todayPuffsLogged = 0, historicalLogsJson = updatedHistoryStr)
            saveDailyProgress(syncedProgress)
            syncedProgress
        }
    }

    private fun saveDailyProgress(progress: DailyProgress) {
        prefs.edit()
            .putString("key_last_date", progress.currentDate)
            .putInt("key_today_puffs", progress.todayPuffsLogged)
            .putString("key_history_json", progress.historicalLogsJson)
            .apply()
    }
}
