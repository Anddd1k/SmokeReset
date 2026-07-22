import 'package:flutter/material.dart';

class SmokeResetColors {
  static const Color accentGreen = Color(0xFF72A982);
  static const Color slateBlue = Color(0xFF6A8EAE);
  static const Color background = Color(0xFFF7F9F8);
  static const Color textPrimary = Color(0xFF1E293B);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color cardBorder = Color(0xFFE2E8F0);
}

enum GoalStage { timeframe, dailyPuffs, nicotine, calculation, finished }

class GoalParametersFlow extends StatefulWidget {
  final VoidCallback onComplete;

  const GoalParametersFlow({Key? key, required this.onComplete}) : super(key: key);

  @override
  State<GoalParametersFlow> createState() => _GoalParametersFlowState();
}

class _GoalParametersFlowState extends State<GoalParametersFlow> {
  GoalStage _stage = GoalStage.timeframe;
  int _targetDays = 30;
  bool _isCustomDays = false;
  final TextEditingController _customController = TextEditingController();
  String _dailyPuffs = '300 - 500';
  int _basePuffs = 400;
  String _nicotineStrength = '2%';
  int _microcopyIdx = 0;

  final List<String> _microcopies = [
    'Анализируем ваши ответы...',
    'Рассчитываем ежедневное снижение лимита...',
    'Формируем график безопасной адаптации...',
    'Подготавливаем персональный план SmokeReset...'
  ];

  double get _progress {
    switch (_stage) {
      case GoalStage.timeframe: return 0.88;
      case GoalStage.dailyPuffs: return 0.94;
      case GoalStage.nicotine: return 0.98;
      case GoalStage.calculation: return 1.00;
      case GoalStage.finished: return 1.00;
    }
  }

  void _startCalculation() {
    setState(() => _stage = GoalStage.calculation);
    Future.doWhile(() async {
      await Future.delayed(const Duration(milliseconds: 750));
      if (_microcopyIdx < _microcopies.length - 1) {
        setState(() => _microcopyIdx++);
        return true;
      }
      return false;
    });

    Future.delayed(const Duration(milliseconds: 3000), () {
      setState(() => _stage = GoalStage.finished);
      widget.onComplete();
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_stage == GoalStage.calculation) {
      return Scaffold(
        backgroundColor: SmokeResetColors.background,
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(32.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Image.asset('/logo.png', width: 180, errorBuilder: (_, __, ___) => const Text('SMOKERESET', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen))),
                const SizedBox(height: 36),
                const CircularProgressIndicator(color: SmokeResetColors.accentGreen, strokeWidth: 5),
                const SizedBox(height: 28),
                const Text(
                  'Составляем ваш персональный план SmokeReset...',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary),
                ),
                const SizedBox(height: 12),
                AnimatedSwitcher(
                  duration: const Duration(milliseconds: 300),
                  child: Text(
                    _microcopies[_microcopyIdx],
                    key: ValueKey(_microcopyIdx),
                    style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: SmokeResetColors.accentGreen),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }

    return Scaffold(
      backgroundColor: SmokeResetColors.background,
      body: SafeArea(
        child: Column(
          children: [
            LinearProgressIndicator(
              value: _progress,
              backgroundColor: SmokeResetColors.cardBorder,
              valueColor: const AlwaysStoppedAnimation<Color>(SmokeResetColors.accentGreen),
              minHeight: 4,
            ),

            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    icon: const Icon(Icons.arrow_back_ios, color: SmokeResetColors.textPrimary, size: 20),
                    onPressed: () {
                      setState(() {
                        if (_stage == GoalStage.dailyPuffs) _stage = GoalStage.timeframe;
                        else if (_stage == GoalStage.nicotine) _stage = GoalStage.dailyPuffs;
                        else Navigator.pop(context);
                      });
                    },
                  ),
                  TextButton(
                    onPressed: () {
                      if (_stage == GoalStage.timeframe) setState(() => _stage = GoalStage.dailyPuffs);
                      else if (_stage == GoalStage.dailyPuffs) setState(() => _stage = GoalStage.nicotine);
                      else _startCalculation();
                    },
                    child: const Text('Пропустить', style: TextStyle(color: Color(0xFF94A3B8), fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ),

            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24.0),
                child: _buildStageBody(),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStageBody() {
    switch (_stage) {
      case GoalStage.timeframe:
        return Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAlignment.start,
          children: [
            RichText(
              text: const TextSpan(
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.3),
                children: [
                  TextSpan(text: 'За сколько дней', style: TextStyle(color: SmokeResetColors.slateBlue)),
                  TextSpan(text: ' вы хотите бросить?'),
                ],
              ),
            ),
            const SizedBox(height: 24),
            _buildOptionCard('7 дней (1 неделя)', !_isCustomDays && _targetDays == 7, () {
              setState(() { _isCustomDays = false; _targetDays = 7; _stage = GoalStage.dailyPuffs; });
            }),
            _buildOptionCard('15 дней', !_isCustomDays && _targetDays == 15, () {
              setState(() { _isCustomDays = false; _targetDays = 15; _stage = GoalStage.dailyPuffs; });
            }),
            _buildOptionCard('30 дней (1 месяц)', !_isCustomDays && _targetDays == 30, () {
              setState(() { _isCustomDays = false; _targetDays = 30; _stage = GoalStage.dailyPuffs; });
            }),
            _buildOptionCard('Указать свой вариант', _isCustomDays, () {
              setState(() => _isCustomDays = true);
            }),
            if (_isCustomDays) ...[
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _customController,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(
                        hintText: 'Например, 45',
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  const Text('дней', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                ],
              ),
              const SizedBox(height: 8),
              ElevatedButton(
                style: ElevatedButton.styleFrom(backgroundColor: SmokeResetColors.accentGreen),
                onPressed: () {
                  final val = int.tryParse(_customController.text);
                  if (val != null && val >= 3 && val <= 180) {
                    setState(() { _targetDays = val; _stage = GoalStage.dailyPuffs; });
                  }
                },
                child: const Text('Подтвердить', style: TextStyle(color: Colors.white)),
              ),
            ],
          ],
        );

      case GoalStage.dailyPuffs:
        return Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAlignment.start,
          children: [
            RichText(
              text: const TextSpan(
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.3),
                children: [
                  TextSpan(text: 'Сколько затяжек', style: TextStyle(color: SmokeResetColors.slateBlue)),
                  TextSpan(text: ' в день вы делаете примерно?'),
                ],
              ),
            ),
            const SizedBox(height: 24),
            _buildOptionCard('100 - 300 (Лёгкое парение)', _dailyPuffs == '100 - 300', () {
              setState(() { _dailyPuffs = '100 - 300'; _basePuffs = 200; _stage = GoalStage.nicotine; });
            }),
            _buildOptionCard('300 - 500 (Среднее парение)', _dailyPuffs == '300 - 500', () {
              setState(() { _dailyPuffs = '300 - 500'; _basePuffs = 400; _stage = GoalStage.nicotine; });
            }),
            _buildOptionCard('500 - 800 (Интенсивное парение)', _dailyPuffs == '500 - 800', () {
              setState(() { _dailyPuffs = '500 - 800'; _basePuffs = 650; _stage = GoalStage.nicotine; });
            }),
            _buildOptionCard('800+ (Очень частое парение)', _dailyPuffs == '800+', () {
              setState(() { _dailyPuffs = '800+'; _basePuffs = 900; _stage = GoalStage.nicotine; });
            }),
          ],
        );

      case GoalStage.nicotine:
        return Column(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAlignment.start,
          children: [
            RichText(
              text: const TextSpan(
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.3),
                children: [
                  TextSpan(text: 'Какая '),
                  TextSpan(text: 'крепость', style: TextStyle(color: SmokeResetColors.accentGreen)),
                  TextSpan(text: ' у вашего девайса?'),
                ],
              ),
            ),
            const SizedBox(height: 24),
            _buildOptionCard('2% (20 мг/мл — Стандарт)', _nicotineStrength == '2%', () {
              setState(() => _nicotineStrength = '2%');
              _startCalculation();
            }),
            _buildOptionCard('3% (30 мг/мл — Средняя)', _nicotineStrength == '3%', () {
              setState(() => _nicotineStrength = '3%');
              _startCalculation();
            }),
            _buildOptionCard('5% (50 мг/мл — Высокая)', _nicotineStrength == '5%', () {
              setState(() => _nicotineStrength = '5%');
              _startCalculation();
            }),
            _buildOptionCard('Не знаю / Без никотина', _nicotineStrength.contains('Без'), () {
              setState(() => _nicotineStrength = 'Без никотина');
              _startCalculation();
            }),
          ],
        );

      default:
        return const SizedBox.shrink();
    }
  }

  Widget _buildOptionCard(String label, bool isSelected, VoidCallback onTap) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12.0),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: onTap,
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
              Expanded(
                child: Text(
                  label,
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: isSelected ? FontWeight.bold : FontWeight.w600,
                    color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.textPrimary,
                  ),
                ),
              ),
              Icon(
                isSelected ? Icons.radio_button_checked : Icons.radio_button_off,
                color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.cardBorder,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
