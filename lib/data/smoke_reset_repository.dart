import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';

class SmokeResetRepositoryFlutter {
  static const String _keyDarkMode = 'key_dark_mode';
  static const String _keyLanguage = 'key_language';
  static const String _keyOnboardingDone = 'key_onboarding_completed';
  static const String _keyTargetDays = 'key_target_days';
  static const String _keyBasePuffs = 'key_base_puffs';
  static const String _keyPuffsRange = 'key_puffs_range';
  static const String _keyNicotine = 'key_nicotine';
  static const String _keyWeeklySpend = 'key_weekly_spend';
  static const String _keyStartTimestamp = 'key_start_timestamp';
  static const String _keyLastDate = 'key_last_date';
  static const String _keyTodayPuffs = 'key_today_puffs';
  static const String _keyHistoryJson = 'key_history_json';

  static String get _todayStr {
    final now = DateTime.now();
    return '${now.year}-${now.month.toString().padLeft(2, '0')}-${now.day.toString().padLeft(2, '0')}';
  }

  static Future<bool> isOnboardingCompleted() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_keyOnboardingDone) ?? false;
  }

  static Future<void> saveQuizProfile({
    required int targetDays,
    required int basePuffs,
    required String puffsRange,
    required String nicotine,
    required double weeklySpend,
  }) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt(_keyTargetDays, targetDays);
    await prefs.setInt(_keyBasePuffs, basePuffs);
    await prefs.setString(_keyPuffsRange, puffsRange);
    await prefs.setString(_keyNicotine, nicotine);
    await prefs.setDouble(_keyWeeklySpend, weeklySpend);
    await prefs.setInt(_keyStartTimestamp, DateTime.now().millisecondsSinceEpoch);
    await prefs.setBool(_keyOnboardingDone, true);
  }

  static Future<int> getTodayPuffsWithMidnightSync() async {
    final prefs = await SharedPreferences.getInstance();
    final today = _todayStr;
    final lastSavedDate = prefs.getString(_keyLastDate) ?? today;
    final count = prefs.getInt(_keyTodayPuffs) ?? 0;

    if (lastSavedDate == today) {
      return count;
    } else {
      // Midnight transition sync
      final historyStr = prefs.getString(_keyHistoryJson) ?? '{}';
      Map<String, dynamic> history = jsonDecode(historyStr);
      history[lastSavedDate] = count;
      await prefs.setString(_keyHistoryJson, jsonEncode(history));
      await prefs.setString(_keyLastDate, today);
      await prefs.setInt(_keyTodayPuffs, 0);
      return 0;
    }
  }

  static Future<void> incrementPuff() async {
    final prefs = await SharedPreferences.getInstance();
    final current = await getTodayPuffsWithMidnightSync();
    await prefs.setInt(_keyTodayPuffs, current + 1);
  }

  static Future<void> clearAllData() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }
}
