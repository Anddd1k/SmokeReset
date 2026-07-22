import 'package:flutter/material.dart';

class SmokeResetColors {
  static const Color accentGreen = Color(0xFF72A982);
  static const Color slateBlue = Color(0xFF6A8EAE);
  static const Color background = Color(0xFFF7F9F8);
  static const Color textPrimary = Color(0xFF1E293B);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color cardBorder = Color(0xFFE2E8F0);
  static const Color inactiveDot = Color(0xFFCBD5E1);
}

enum QuizStage { q1, q2, q3, m1, m2, m3, finished }

class QuizAndMethodologyFlow extends StatefulWidget {
  final VoidCallback onFlowComplete;

  const QuizAndMethodologyFlow({Key? key, required this.onFlowComplete}) : super(key: key);

  @override
  State<QuizAndMethodologyFlow> createState() => _QuizAndMethodologyFlowState();
}

class _QuizAndMethodologyFlowState extends State<QuizAndMethodologyFlow> {
  QuizStage _stage = QuizStage.q1;
  String? _durationChoice;
  String? _frequencyChoice;
  String? _attemptsChoice;

  double get _progress {
    switch (_stage) {
      case QuizStage.q1: return 0.16;
      case QuizStage.q2: return 0.33;
      case QuizStage.q3: return 0.50;
      case QuizStage.m1: return 0.66;
      case QuizStage.m2: return 0.83;
      case QuizStage.m3: return 1.00;
      case QuizStage.finished: return 1.00;
    }
  }

  void _nextStage() {
    setState(() {
      switch (_stage) {
        case QuizStage.q1: _stage = QuizStage.q2; break;
        case QuizStage.q2: _stage = QuizStage.q3; break;
        case QuizStage.q3: _stage = QuizStage.m1; break;
        case QuizStage.m1: _stage = QuizStage.m2; break;
        case QuizStage.m2: _stage = QuizStage.m3; break;
        case QuizStage.m3:
          _stage = QuizStage.finished;
          widget.onFlowComplete();
          break;
        case QuizStage.finished: break;
      }
    });
  }

  void _prevStage() {
    setState(() {
      switch (_stage) {
        case QuizStage.q1: Navigator.pop(context); break;
        case QuizStage.q2: _stage = QuizStage.q1; break;
        case QuizStage.q3: _stage = QuizStage.q2; break;
        case QuizStage.m1: _stage = QuizStage.q3; break;
        case QuizStage.m2: _stage = QuizStage.m1; break;
        case QuizStage.m3: _stage = QuizStage.m2; break;
        case QuizStage.finished: break;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SmokeResetColors.background,
      body: SafeArea(
        child: Column(
          children: [
            // Top Linear Progress Bar
            LinearProgressIndicator(
              value: _progress,
              backgroundColor: SmokeResetColors.cardBorder,
              valueColor: const AlwaysStoppedAnimation<Color>(SmokeResetColors.accentGreen),
              minHeight: 4,
            ),

            // Top Header Bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    icon: const Icon(Icons.arrow_back_ios, color: SmokeResetColors.textPrimary, size: 20),
                    onPressed: _prevStage,
                  ),
                  TextButton(
                    onPressed: () => setState(() => _stage = QuizStage.m1),
                    child: const Text(
                      'Пропустить',
                      style: TextStyle(color: Color(0xFF94A3B8), fontWeight: FontWeight.bold),
                    ),
                  ),
                ],
              ),
            ),

            // Main Body Content
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24.0),
                child: _buildStageContent(),
              ),
            ),

            // Footer Navigation for Explainer Slides
            if (_stage == QuizStage.m1 || _stage == QuizStage.m2 || _stage == QuizStage.m3)
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    // 3-Dot Page Indicator
                    Row(
                      children: List.generate(3, (idx) {
                        final activeIdx = _stage == QuizStage.m1 ? 0 : (_stage == QuizStage.m2 ? 1 : 2);
                        final isActive = idx == activeIdx;
                        return AnimatedContainer(
                          duration: const Duration(milliseconds: 250),
                          margin: const EdgeInsets.only(right: 6),
                          width: isActive ? 24 : 8,
                          height: 8,
                          decoration: BoxDecoration(
                            color: isActive ? SmokeResetColors.accentGreen : SmokeResetColors.inactiveDot,
                            borderRadius: BorderRadius.circular(4),
                          ),
                        );
                      }),
                    ),

                    // Next / Continue Pill Button
                    ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: SmokeResetColors.accentGreen,
                        shape: RoundedCornerShape(24),
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
                      ),
                      onPressed: _nextStage,
                      child: Row(
                        children: [
                          Text(
                            _stage == QuizStage.m3 ? 'Продолжить' : 'Далее',
                            style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold, color: Colors.white),
                          ),
                          const SizedBox(width: 6),
                          const Icon(Icons.arrow_forward, color: Colors.white, size: 18),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildStageContent() {
    switch (_stage) {
      case QuizStage.q1:
        return _buildQuizQuestion(
          titlePrefix: 'Как давно',
          titleSuffix: ' вы уже парите?',
          options: ['Менее 1 месяца', '1-6 месяцев', '6-12 месяцев', '1-2 года', 'Более 2 лет'],
          selectedVal: _durationChoice,
          onSelect: (val) {
            setState(() => _durationChoice = val);
            Future.delayed(const Duration(milliseconds: 200), _nextStage);
          },
        );

      case QuizStage.q2:
        return _buildQuizQuestion(
          titlePrefix: 'Как часто',
          titleSuffix: ' вы парите?',
          options: ['Редко', 'Довольно часто', 'Постоянно', 'Не выпускаю из рук'],
          selectedVal: _frequencyChoice,
          onSelect: (val) {
            setState(() => _frequencyChoice = val);
            Future.delayed(const Duration(milliseconds: 200), _nextStage);
          },
        );

      case QuizStage.q3:
        return _buildQuizQuestion(
          titlePrefix: 'Вы ',
          titleHighlight: 'уже пробовали',
          titleSuffix: ' бросить парить?',
          options: ['Нет', 'Да, 1-2 раза', 'Да, много раз'],
          selectedVal: _attemptsChoice,
          onSelect: (val) {
            setState(() => _attemptsChoice = val);
            Future.delayed(const Duration(milliseconds: 200), _nextStage);
          },
        );

      case QuizStage.m1:
        return _buildExplainerCard(
          icon: Icons.warning_amber_rounded,
          iconColor: Colors.red,
          bgColor: Colors.red.shade50,
          titlePrefix: 'Резкий отказ',
          titleMiddle: ' от вредной привычки почти всегда ',
          titleSuffix: 'приводит к срыву',
          highlightColor: SmokeResetColors.slateBlue,
          body: 'Организму сложно справиться с внезапными изменениями. Появляется сильнейшая ломка, заставляющая возобновить привычку.',
        );

      case QuizStage.m2:
        return _buildExplainerCard(
          icon: Icons.bar_chart_rounded,
          iconColor: SmokeResetColors.accentGreen,
          bgColor: SmokeResetColors.accentGreen.withOpacity(0.15),
          titlePrefix: 'SmokeReset использует метод ',
          titleSuffix: 'постепенного бросания',
          highlightColor: SmokeResetColors.accentGreen,
          body: 'Мы построим ваш личный план бросания, опираясь на силу вашей привычки и срок, за который вы хотите бросить.',
        );

      case QuizStage.m3:
        return _buildExplainerCard(
          icon: Icons.refresh_rounded,
          iconColor: SmokeResetColors.accentGreen,
          bgColor: SmokeResetColors.accentGreen.withOpacity(0.15),
          titlePrefix: 'Привычка парить останется в прошлом. ',
          titleSuffix: 'Навсегда',
          highlightColor: SmokeResetColors.accentGreen,
          body: 'Плавный отказ позволит организму легко привыкнуть к изменениям — вы не только окончательно бросите, но и навсегда избавитесь от тяги к парению!',
        );

      case QuizStage.finished:
        return const Center(child: Text('План сформирован!'));
    }
  }

  Widget _buildQuizQuestion({
    required String titlePrefix,
    String? titleHighlight,
    required String titleSuffix,
    required List<String> options,
    required String? selectedVal,
    required Function(String) onSelect,
  }) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      crossAxisAlignment: CrossAlignment.start,
      children: [
        RichText(
          text: TextSpan(
            style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.3),
            children: [
              TextSpan(text: titlePrefix, style: const TextStyle(color: SmokeResetColors.slateBlue)),
              if (titleHighlight != null)
                TextSpan(text: titleHighlight, style: const TextStyle(color: SmokeResetColors.slateBlue)),
              TextSpan(text: titleSuffix),
            ],
          ),
        ),
        const SizedBox(height: 28),
        ...options.map((opt) {
          final isSelected = selectedVal == opt;
          return Padding(
            padding: const EdgeInsets.only(bottom: 12.0),
            child: InkWell(
              borderRadius: BorderRadius.circular(16),
              onTap: () => onSelect(opt),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
                decoration: BoxDecoration(
                  color: isSelected ? SmokeResetColors.accentGreen.withOpacity(0.12) : Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(
                    color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.cardBorder,
                    width: 1.5,
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      opt,
                      style: TextStyle(
                        fontSize: 16,
                        fontWeight: isSelected ? FontWeight.bold : FontWeight.w600,
                        color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.textPrimary,
                      ),
                    ),
                    Icon(
                      isSelected ? Icons.radio_button_checked : Icons.radio_button_off,
                      color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.inactiveDot,
                    ),
                  ],
                ),
              ),
            ),
          );
        }).toList(),
      ],
    );
  }

  Widget _buildExplainerCard({
    required IconData icon,
    required Color iconColor,
    required Color bgColor,
    required String titlePrefix,
    String? titleMiddle,
    required String titleSuffix,
    required Color highlightColor,
    required String body,
  }) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Container(
          width: 110,
          height: 110,
          decoration: BoxDecoration(color: bgColor, borderRadius: BorderRadius.circular(32)),
          child: Icon(icon, size: 56, color: iconColor),
        ),
        const SizedBox(height: 28),
        RichText(
          textAlign: TextAlign.center,
          text: TextSpan(
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.35),
            children: [
              TextSpan(text: titlePrefix, style: TextStyle(color: highlightColor)),
              if (titleMiddle != null) TextSpan(text: titleMiddle),
              TextSpan(text: titleSuffix, style: TextStyle(color: highlightColor)),
            ],
          ),
        ),
        const SizedBox(height: 16),
        Text(
          body,
          textAlign: TextAlign.center,
          style: const TextStyle(fontSize: 15, color: SmokeResetColors.textSecondary, height: 1.6),
        ),
      ],
    );
  }
}
