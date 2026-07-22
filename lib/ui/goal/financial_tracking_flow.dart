import 'package:flutter/material.dart';

class SmokeResetColors {
  static const Color accentGreen = Color(0xFF72A982);
  static const Color slateBlue = Color(0xFF6A8EAE);
  static const Color background = Color(0xFFF7F9F8);
  static const Color textPrimary = Color(0xFF1E293B);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color cardBorder = Color(0xFFE2E8F0);
}

class FinancialTrackingFlow extends StatefulWidget {
  final Function(int weeklySpend, double costPerPuff) onSpendSelected;
  final VoidCallback onSkip;

  const FinancialTrackingFlow({
    Key? key,
    required this.onSpendSelected,
    required this.onSkip,
  }) : super(key: key);

  @override
  State<FinancialTrackingFlow> createState() => _FinancialTrackingFlowState();
}

class _FinancialTrackingFlowState extends State<FinancialTrackingFlow> {
  String _selectedRange = '1 000 - 2 500 ₽';
  int _weeklySpendRub = 1750;
  bool _isCustomSelected = false;
  final TextEditingController _customController = TextEditingController();

  void _submitSpend(int spendRub) {
    // Assuming base weekly puffs = 400 * 7 = 2800
    final costPerPuff = spendRub / 2800.0;
    widget.onSpendSelected(spendRub, costPerPuff);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SmokeResetColors.background,
      body: SafeArea(
        child: Column(
          children: [
            const LinearProgressIndicator(
              value: 0.98,
              backgroundColor: SmokeResetColors.cardBorder,
              valueColor: AlwaysStoppedAnimation<Color>(SmokeResetColors.accentGreen),
              minHeight: 4,
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    icon: const Icon(Icons.arrow_back_ios, color: SmokeResetColors.textPrimary, size: 20),
                    onPressed: () => Navigator.pop(context),
                  ),
                  TextButton(
                    onPressed: widget.onSkip,
                    child: const Text('Пропустить', style: TextStyle(color: Color(0xFF94A3B8), fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24.0),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAlignment.start,
                  children: [
                    RichText(
                      text: const TextSpan(
                        style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: SmokeResetColors.textPrimary, height: 1.3),
                        children: [
                          TextSpan(text: 'Сколько вы тратите', style: TextStyle(color: SmokeResetColors.slateBlue)),
                          TextSpan(text: ' на парение в неделю?'),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
                    _buildOptionCard('До 1 000 ₽', !_isCustomSelected && _selectedRange == 'До 1 000 ₽', () {
                      setState(() { _isCustomSelected = false; _selectedRange = 'До 1 000 ₽'; _weeklySpendRub = 750; });
                      _submitSpend(750);
                    }),
                    _buildOptionCard('1 000 - 2 500 ₽', !_isCustomSelected && _selectedRange == '1 000 - 2 500 ₽', () {
                      setState(() { _isCustomSelected = false; _selectedRange = '1 000 - 2 500 ₽'; _weeklySpendRub = 1750; });
                      _submitSpend(1750);
                    }),
                    _buildOptionCard('2 500 - 5 000 ₽', !_isCustomSelected && _selectedRange == '2 500 - 5 000 ₽', () {
                      setState(() { _isCustomSelected = false; _selectedRange = '2 500 - 5 000 ₽'; _weeklySpendRub = 3750; });
                      _submitSpend(3750);
                    }),
                    _buildOptionCard('Более 5 000 ₽', !_isCustomSelected && _selectedRange == 'Более 5 000 ₽', () {
                      setState(() { _isCustomSelected = false; _selectedRange = 'Более 5 000 ₽'; _weeklySpendRub = 6000; });
                      _submitSpend(6000);
                    }),
                    _buildOptionCard('Указать точную сумму', _isCustomSelected, () {
                      setState(() => _isCustomSelected = true);
                    }),
                    if (_isCustomSelected) ...[
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Expanded(
                            child: TextField(
                              controller: _customController,
                              keyboardType: TextInputType.number,
                              decoration: const InputDecoration(
                                hintText: 'Например, 1850',
                                border: OutlineInputBorder(),
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          const Text('₽ / неделя', style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold)),
                        ],
                      ),
                      const SizedBox(height: 8),
                      ElevatedButton(
                        style: ElevatedButton.styleFrom(backgroundColor: SmokeResetColors.accentGreen),
                        onPressed: () {
                          final val = int.tryParse(_customController.text);
                          if (val != null && val >= 100 && val <= 50000) {
                            _submitSpend(val);
                          }
                        },
                        child: const Text('Подтвердить', style: TextStyle(color: Colors.white)),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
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
              Text(
                label,
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: isSelected ? FontWeight.bold : FontWeight.w600,
                  color: isSelected ? SmokeResetColors.accentGreen : SmokeResetColors.textPrimary,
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
