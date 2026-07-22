import 'package:flutter/material.dart';

class SmokeResetColors {
  static const Color accentGreen = Color(0xFF72A982);
  static const Color slateBlue = Color(0xFF6A8EAE);
  static const Color backgroundLight = Color(0xFFF7F9F8);
  static const Color backgroundDark = Color(0xFF12181F);
  static const Color cardLight = Color(0xFFFFFFFF);
  static const Color cardDark = Color(0xFF1E2630);
  static const Color cardBorderLight = Color(0xFFE2E8F0);
  static const Color cardBorderDark = Color(0xFF2E3A48);
}

class DashboardAndSettingsFlow extends StatefulWidget {
  final VoidCallback onReplayQuiz;

  const DashboardAndSettingsFlow({Key? key, required this.onReplayQuiz}) : super(key: key);

  @override
  State<DashboardAndSettingsFlow> createState() => _DashboardAndSettingsFlowState();
}

class _DashboardAndSettingsFlowState extends State<DashboardAndSettingsFlow> {
  bool _isDarkMode = false;
  bool _isRussian = true;

  int _basePuffs = 400;
  int _targetDays = 15;
  String _nicotine = '2%';
  String _history = '1-2 года';

  int _puffsCounted = 24;
  int _currentDay = 1;

  int get _day1Limit => (_basePuffs * 0.85).round();
  double get _decreaseStep => _day1Limit / (_targetDays > 0 ? _targetDays : 1);
  int get _currentDayLimit => (_day1Limit - (_currentDay - 1) * _decreaseStep).round().clamp(0, 9999);
  int get _savedMoney => (((_basePuffs * _currentDay - _puffsCounted) / 300.0) * 450 + 130).round().clamp(150, 99999);
  int get _lungAdaptation => ((_currentDay / (_targetDays > 0 ? _targetDays : 1)) * 100).round().clamp(12, 100);

  @override
  Widget build(BuildContext context) {
    final bgColor = _isDarkMode ? SmokeResetColors.backgroundDark : SmokeResetColors.backgroundLight;
    final cardBg = _isDarkMode ? SmokeResetColors.cardDark : SmokeResetColors.cardLight;
    final borderColor = _isDarkMode ? SmokeResetColors.cardBorderDark : SmokeResetColors.cardBorderLight;
    final textPrimary = _isDarkMode ? Colors.white : const Color(0xFF1E293B);
    final textSecondary = _isDarkMode ? const Color(0xFF94A3B8) : const Color(0xFF64748B);

    return Scaffold(
      backgroundColor: bgColor,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            children: [
              // Top Header
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Image.asset('/logo.png', height: 32, errorBuilder: (_, __, ___) => const Text('SMOKERESET', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen))),
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: SmokeResetColors.accentGreen.withOpacity(0.15),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Text(
                          _isRussian ? 'День $_currentDay' : 'Day $_currentDay',
                          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen),
                        ),
                      ),
                      const SizedBox(width: 8),
                      IconButton(
                        icon: Icon(Icons.settings, color: textPrimary),
                        onPressed: _showSettingsBottomSheet,
                      ),
                    ],
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // Card 1: "ВАША ИНДИВИДУАЛЬНАЯ ЦЕЛЬ"
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: cardBg,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: borderColor),
                ),
                child: Column(
                  crossAxisAlignment: CrossAlignment.start,
                  children: [
                    const Row(
                      children: [
                        Icon(Icons.track_changes, color: SmokeResetColors.accentGreen, size: 16),
                        SizedBox(width: 6),
                        Text(
                          'ВАША ИНДИВИДУАЛЬНАЯ ЦЕЛЬ',
                          style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen, letterSpacing: 0.8),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(child: _buildSummaryItem(_isRussian ? 'Срок отучения' : 'Timeframe', '$_targetDays дней', textPrimary, textSecondary)),
                        Expanded(child: _buildSummaryItem(_isRussian ? 'Базовый расход' : 'Base Puffs', '300 - 500 затяжек', textPrimary, textSecondary)),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        Expanded(child: _buildSummaryItem(_isRussian ? 'Крепость девайса' : 'Nicotine', _nicotine, textPrimary, textSecondary)),
                        Expanded(child: _buildSummaryItem(_isRussian ? 'Стаж парения' : 'History', _history, textPrimary, textSecondary)),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // Card 2: COUNTER & ACTION HUB
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: cardBg,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: borderColor),
                ),
                child: Column(
                  children: [
                    Stack(
                      alignment: Alignment.center,
                      children: [
                        SizedBox(
                          width: 140,
                          height: 140,
                          child: CircularProgressIndicator(
                            value: (_puffsCounted / _currentDayLimit).clamp(0.0, 1.0),
                            strokeWidth: 8,
                            backgroundColor: borderColor,
                            valueColor: const AlwaysStoppedAnimation<Color>(SmokeResetColors.accentGreen),
                          ),
                        ),
                        Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text('$_puffsCounted', style: TextStyle(fontSize: 34, fontWeight: FontWeight.bold, color: textPrimary)),
                            Text(_isRussian ? 'из $_currentDayLimit затяжек' : 'of $_currentDayLimit puffs', style: TextStyle(fontSize: 12, color: textSecondary)),
                          ],
                        ),
                      ],
                    ),
                    const SizedBox(height: 20),
                    ElevatedButton.icon(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: SmokeResetColors.accentGreen,
                        minimumSize: const Size(double.infinity, 52),
                        shape: RoundedCornerShape(26),
                      ),
                      onPressed: () => setState(() => _puffsCounted++),
                      icon: const Icon(Icons.add, color: Colors.white),
                      label: Text(_isRussian ? '+1 Затяжка' : '+1 Puff', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white)),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // Metrics Row
              Row(
                children: [
                  Expanded(
                    child: _buildMetricTile(
                      icon: Icons.attach_money,
                      value: '$_savedMoney ₽',
                      label: _isRussian ? 'Сэкономлено' : 'Money Saved',
                      cardBg: cardBg,
                      borderColor: borderColor,
                      textPrimary: textPrimary,
                      textSecondary: textSecondary,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _buildMetricTile(
                      icon: Icons.favorite,
                      value: '$_lungAdaptation%',
                      label: _isRussian ? 'Адаптация лёгких' : 'Lung Recovery',
                      cardBg: cardBg,
                      borderColor: borderColor,
                      textPrimary: textPrimary,
                      textSecondary: textSecondary,
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSummaryItem(String label, String value, Color textColor, Color textSecondary) {
    return Column(
      crossAxisAlignment: CrossAlignment.start,
      children: [
        Text(label, style: TextStyle(fontSize: 11, color: textSecondary)),
        Text(value, style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: textColor)),
      ],
    );
  }

  Widget _buildMetricTile({
    required IconData icon,
    required String value,
    required String label,
    required Color cardBg,
    required Color borderColor,
    required Color textPrimary,
    required Color textSecondary,
  }) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: cardBg, borderRadius: BorderRadius.circular(18), border: Border.all(color: borderColor)),
      child: Column(
        crossAxisAlignment: CrossAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: SmokeResetColors.accentGreen, size: 20),
              const SizedBox(width: 4),
              Text(value, style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: textPrimary)),
            ],
          ),
          const SizedBox(height: 4),
          Text(label, style: TextStyle(fontSize: 12, color: textSecondary)),
        ],
      ),
    );
  }

  void _showSettingsBottomSheet() {
    showModalBottomSheet(
      context: context,
      backgroundColor: _isDarkMode ? SmokeResetColors.cardDark : Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setSheetState) {
            return Padding(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(_isRussian ? 'Настройки' : 'Settings', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                      IconButton(icon: const Icon(Icons.close), onPressed: () => Navigator.pop(context)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(_isRussian ? 'ТЕМА ОФОРМЛЕНИЯ' : 'APPEARANCE THEME', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton.icon(
                          style: OutlinedButton.styleFrom(backgroundColor: !_isDarkMode ? SmokeResetColors.accentGreen.withOpacity(0.15) : null),
                          onPressed: () { setState(() => _isDarkMode = false); setSheetState(() {}); },
                          icon: const Icon(Icons.light_mode),
                          label: Text(_isRussian ? 'Светлая' : 'Light'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          style: OutlinedButton.styleFrom(backgroundColor: _isDarkMode ? SmokeResetColors.accentGreen.withOpacity(0.15) : null),
                          onPressed: () { setState(() => _isDarkMode = true); setSheetState(() {}); },
                          icon: const Icon(Icons.dark_mode),
                          label: Text(_isRussian ? 'Тёмная' : 'Dark'),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(_isRussian ? 'ЯЗЫК ПРИЛОЖЕНИЯ' : 'APP LANGUAGE', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          style: OutlinedButton.styleFrom(backgroundColor: _isRussian ? SmokeResetColors.accentGreen.withOpacity(0.15) : null),
                          onPressed: () { setState(() => _isRussian = true); setSheetState(() {}); },
                          child: const Text('Русский (RU)'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton(
                          style: OutlinedButton.styleFrom(backgroundColor: !_isRussian ? SmokeResetColors.accentGreen.withOpacity(0.15) : null),
                          onPressed: () { setState(() => _isRussian = false); setSheetState(() {}); },
                          child: const Text('English (EN)'),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),
                  Text(_isRussian ? 'СБРОС ДАННЫХ' : 'RESET DATA', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.red)),
                  const SizedBox(height: 8),
                  InkWell(
                    onTap: () {
                      Navigator.pop(context);
                      _showConfirmResetDialog();
                    },
                    borderRadius: BorderRadius.circular(14),
                    child: Container(
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                        color: Colors.red.withOpacity(0.08),
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(color: Colors.red.withOpacity(0.3)),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.refresh, color: Colors.red),
                          const SizedBox(width: 10),
                          Column(
                            crossAxisAlignment: CrossAlignment.start,
                            children: [
                              Text(_isRussian ? 'Пройти опрос заново' : 'Retake entire quiz', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.red)),
                              Text(_isRussian ? 'Сбросить параметры и пересчитать план' : 'Reset parameters and recalculate plan', style: const TextStyle(fontSize: 11, color: Colors.grey)),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  void _showConfirmResetDialog() {
    showDialog(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: Text(_isRussian ? 'Сбросить прогресс?' : 'Reset progress?'),
          content: Text(
            _isRussian
                ? 'Вы действительно хотите пройти опрос заново? Текущий прогресс и статистика затяжек будут сброшены.'
                : 'Are you sure you want to retake the quiz? Your current progress and puff count statistics will be reset.',
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: Text(_isRussian ? 'Отмена' : 'Cancel'),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
              onPressed: () {
                Navigator.pop(context);
                widget.onReplayQuiz();
              },
              child: Text(_isRussian ? 'Сбросить' : 'Reset', style: const TextStyle(color: Colors.white)),
            ),
          ],
        );
      },
    );
  }
}
