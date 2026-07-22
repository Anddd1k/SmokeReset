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

class DynamicsScreenFlow extends StatefulWidget {
  final int todayPuffs;
  final int todayLimit;
  final VoidCallback onNavigateHome;
  final VoidCallback onOpenSettings;

  const DynamicsScreenFlow({
    Key? key,
    required this.todayPuffs,
    required this.todayLimit,
    required this.onNavigateHome,
    required this.onOpenSettings,
  }) : super(key: key);

  @override
  State<DynamicsScreenFlow> createState() => _DynamicsScreenFlowState();
}

class _DynamicsScreenFlowState extends State<DynamicsScreenFlow> {
  final bool _isDarkMode = false;
  final bool _isRussian = true;
  int? _selectedBarIdx;

  @override
  Widget build(BuildContext context) {
    final bgColor = _isDarkMode ? SmokeResetColors.backgroundDark : SmokeResetColors.backgroundLight;
    final cardBg = _isDarkMode ? SmokeResetColors.cardDark : SmokeResetColors.cardLight;
    final borderColor = _isDarkMode ? SmokeResetColors.cardBorderDark : SmokeResetColors.cardBorderLight;
    final textPrimary = _isDarkMode ? Colors.white : const Color(0xFF1E293B);
    final textSecondary = _isDarkMode ? const Color(0xFF94A3B8) : const Color(0xFF64748B);

    final now = DateTime.now();
    final todayIdx = (now.weekday - 1) % 7; // 0 = Mon, 6 = Sun
    final days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

    final weeklyPuffs = List.generate(7, (idx) => idx == todayIdx ? widget.todayPuffs : 0);
    final totalWeeklySum = weeklyPuffs.reduce((a, b) => a + b);
    final maxScale = (widget.todayLimit > widget.todayPuffs ? widget.todayLimit : widget.todayPuffs).clamp(10, 9999);

    return Scaffold(
      backgroundColor: bgColor,
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: 1,
        selectedItemColor: SmokeResetColors.accentGreen,
        unselectedItemColor: Colors.grey,
        onTap: (idx) {
          if (idx == 0) widget.onNavigateHome();
        },
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Главная'),
          BottomNavigationBarItem(icon: Icon(Icons.bar_chart), label: 'Динамика'),
        ],
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Image.asset('/logo.png', height: 32, errorBuilder: (_, __, ___) => const Text('SMOKERESET', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen))),
                  IconButton(icon: Icon(Icons.settings, color: textPrimary), onPressed: widget.onOpenSettings),
                ],
              ),
              const SizedBox(height: 16),
              Text(_isRussian ? 'Динамика' : 'Dynamics', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: textPrimary)),
              Text(_isRussian ? 'Отслеживайте снижение зависимости в реальном времени' : 'Track your habit reduction in real time', style: TextStyle(fontSize: 13, color: textSecondary)),
              const SizedBox(height: 18),

              // Weekly Bar Chart Card
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(color: cardBg, borderRadius: BorderRadius.circular(20), border: Border.all(color: borderColor)),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(_isRussian ? 'Затяжки, эта неделя' : 'Puffs, this week', style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: textPrimary)),
                        Text('$totalWeeklySum затяжек', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen)),
                      ],
                    ),

                    if (_selectedBarIdx != null) ...[
                      const SizedBox(height: 10),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                        decoration: BoxDecoration(
                          color: SmokeResetColors.accentGreen.withOpacity(0.12),
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: SmokeResetColors.accentGreen),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(days[_selectedBarIdx!], style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: textPrimary)),
                            Text(
                              '${weeklyPuffs[_selectedBarIdx!]} / ${widget.todayLimit} затяжек',
                              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: SmokeResetColors.slateBlue),
                            ),
                          ],
                        ),
                      ),
                    ],

                    const SizedBox(height: 16),
                    SizedBox(
                      height: 120,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceAround,
                        crossAxisAlignment: CrossAlignment.end,
                        children: List.generate(7, (idx) {
                          final p = weeklyPuffs[idx];
                          final isSelected = _selectedBarIdx == idx;
                          final isOver = p > widget.todayLimit;
                          final hRatio = (p / maxScale).clamp(0.04, 1.0);

                          return GestureDetector(
                            onTap: () => setState(() => _selectedBarIdx = idx),
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                Container(
                                  width: 22,
                                  height: 90.0 * hRatio,
                                  decoration: BoxDecoration(
                                    color: p == 0 ? SmokeResetColors.accentGreen.withOpacity(0.3) : (isOver ? Colors.redAccent : SmokeResetColors.accentGreen),
                                    borderRadius: const BorderRadius.vertical(top: Radius.circular(6)),
                                    border: isSelected ? Border.all(color: textPrimary, width: 2) : null,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(days[idx], style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: textSecondary)),
                              ],
                            ),
                          );
                        }),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
