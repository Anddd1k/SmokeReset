import 'dart:convert';

class SmokeResetStorageKeys {
  static const String settings = 'SMOKERESET_SETTINGS_V1';
  static const String profile = 'SMOKERESET_PROFILE_V1';
  static const String daily = 'SMOKERESET_DAILY_V1';
}

class PersistedStateModel {
  final bool isDarkMode;
  final String language;
  final bool isOnboardingCompleted;
  final int targetDays;
  final int basePuffs;
  final String nicotine;
  final int weeklySpendRub;
  final int todayPuffs;
  final String currentDate;

  PersistedStateModel({
    required this.isDarkMode,
    required this.language,
    required this.isOnboardingCompleted,
    required this.targetDays,
    required this.basePuffs,
    required this.nicotine,
    required this.weeklySpendRub,
    required this.todayPuffs,
    required this.currentDate,
  });

  Map<String, dynamic> toJson() => {
        'isDarkMode': isDarkMode,
        'language': language,
        'isOnboardingCompleted': isOnboardingCompleted,
        'targetDays': targetDays,
        'basePuffs': basePuffs,
        'nicotine': nicotine,
        'weeklySpendRub': weeklySpendRub,
        'todayPuffs': todayPuffs,
        'currentDate': currentDate,
      };

  factory PersistedStateModel.fromJson(Map<String, dynamic> json) {
    return PersistedStateModel(
      isDarkMode: json['isDarkMode'] ?? false,
      language: json['language'] ?? 'ru',
      isOnboardingCompleted: json['isOnboardingCompleted'] ?? false,
      targetDays: json['targetDays'] ?? 15,
      basePuffs: json['basePuffs'] ?? 400,
      nicotine: json['nicotine'] ?? '2%',
      weeklySpendRub: json['weeklySpendRub'] ?? 1750,
      todayPuffs: json['todayPuffs'] ?? 0,
      currentDate: json['currentDate'] ?? DateTime.now().toString().split(' ')[0],
    );
  }
}

class SmokeResetStorageRepository {
  static final Map<String, String> _memoryStorage = {};

  static Future<void> saveState(PersistedStateModel state) async {
    _memoryStorage[SmokeResetStorageKeys.settings] = jsonEncode(state.toJson());
  }

  static Future<PersistedStateModel?> loadState() async {
    final raw = _memoryStorage[SmokeResetStorageKeys.settings];
    if (raw == null) return null;
    return PersistedStateModel.fromJson(jsonDecode(raw));
  }
}
