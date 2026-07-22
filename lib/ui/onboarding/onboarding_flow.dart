import 'package:flutter/material.dart';

// Brand Color Palette Constants
class SmokeResetColors {
  static const Color accentGreen = Color(0xFF72A982);
  static const Color slateBlue = Color(0xFF6A8EAE);
  static const Color background = Color(0xFFF7F9F8);
  static const Color textPrimary = Color(0xFF1E293B);
  static const Color textSecondary = Color(0xFF64748B);
  static const Color cardFill = Color(0xFFFFFFFF);
  static const Color inactiveDot = Color(0xFFCBD5E1);
}

enum OnboardingStage { welcome, carousel, mainApp }

class OnboardingFlowContainer extends StatefulWidget {
  final VoidCallback onFinish;

  const OnboardingFlowContainer({Key? key, required this.onFinish}) : super(key: key);

  @override
  State<OnboardingFlowContainer> createState() => _OnboardingFlowContainerState();
}

class _OnboardingFlowContainerState extends State<OnboardingFlowContainer> {
  OnboardingStage _stage = OnboardingStage.welcome;

  @override
  Widget build(BuildContext context) {
    switch (_stage) {
      case OnboardingStage.welcome:
        return FlutterWelcomeScreen(
          onStart: () => setState(() => _stage = OnboardingStage.carousel),
        );
      case OnboardingStage.carousel:
        return FlutterOnboardingCarousel(
          onFinish: widget.onFinish,
          onBack: () => setState(() => _stage = OnboardingStage.welcome),
        );
      case OnboardingStage.mainApp:
        return const SizedBox.shrink();
    }
  }
}

// -----------------------------------------------------------------------------
// SCREEN 1: WELCOME SCREEN
// -----------------------------------------------------------------------------
class FlutterWelcomeScreen extends StatelessWidget {
  final VoidCallback onStart;

  const FlutterWelcomeScreen({Key? key, required this.onStart}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SmokeResetColors.background,
      body: SafeArea(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            // Top Section
            Padding(
              padding: const EdgeInsets.only(top: 16.0),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                decoration: BoxDecoration(
                  color: SmokeResetColors.accentGreen.withOpacity(0.12),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: const Text(
                  'SMOKERESET',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.bold,
                    color: SmokeResetColors.accentGreen,
                    letterSpacing: 1.2,
                  ),
                ),
              ),
            ),

            // Center Section
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 28.0),
              child: Column(
                children: [
                  Container(
                    width: 110,
                    height: 110,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(24),
                      gradient: LinearGradient(
                        colors: [
                          SmokeResetColors.slateBlue.withOpacity(0.15),
                          SmokeResetColors.accentGreen.withOpacity(0.15),
                        ],
                      ),
                    ),
                    child: const Icon(
                      Icons.eco,
                      size: 54,
                      color: SmokeResetColors.accentGreen,
                    ),
                  ),
                  const SizedBox(height: 36),
                  const Text(
                    'Поздравляем!',
                    style: TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                      color: SmokeResetColors.textPrimary,
                    ),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 16),
                  RichText(
                    textAlign: TextAlign.center,
                    text: const TextSpan(
                      children: [
                        TextSpan(
                          text: 'Вы на верном пути',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                            color: SmokeResetColors.accentGreen,
                          ),
                        ),
                        TextSpan(
                          text: ' — скоро привычка парить останется в прошлом!',
                          style: TextStyle(
                            fontSize: 16,
                            color: SmokeResetColors.textSecondary,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            // Bottom Section: Pill button
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 32.0),
              child: SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: SmokeResetColors.accentGreen,
                    elevation: 4,
                    shape: RoundedCornerShape(28),
                  ),
                  onPressed: onStart,
                  child: const Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        'Начать',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
                      ),
                      SizedBox(width: 8),
                      Icon(Icons.arrow_forward, color: Colors.white, size: 20),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// -----------------------------------------------------------------------------
// SCREEN 2: ONBOARDING CAROUSEL (4 Slides)
// -----------------------------------------------------------------------------
class SlideItemData {
  final String titlePrefix;
  final String titleHighlight;
  final String titleSuffix;
  final Color highlightColor;
  final String text;
  final String mockupType;

  SlideItemData({
    required this.titlePrefix,
    required this.titleHighlight,
    required this.titleSuffix,
    required this.highlightColor,
    required this.text,
    required this.mockupType,
  });
}

class FlutterOnboardingCarousel extends StatefulWidget {
  final VoidCallback onFinish;
  final VoidCallback onBack;

  const FlutterOnboardingCarousel({Key? key, required this.onFinish, required this.onBack}) : super(key: key);

  @override
  State<FlutterOnboardingCarousel> createState() => _FlutterOnboardingCarouselState();
}

class _FlutterOnboardingCarouselState extends State<FlutterOnboardingCarousel> {
  final PageController _pageController = PageController();
  int _currentIndex = 0;

  final List<SlideItemData> _slides = [
    SlideItemData(
      titlePrefix: 'SmokeReset поможет бросить ',
      titleHighlight: 'без усилий и навсегда',
      titleSuffix: '',
      highlightColor: SmokeResetColors.accentGreen,
      text: 'Резкий отказ почти всегда приводит к срыву. Мы используем метод постепенного бросания, чтобы организм успевал адаптироваться и не испытывал стресса.',
      mockupType: 'chart',
    ),
    SlideItemData(
      titlePrefix: '',
      titleHighlight: 'Отмечайте затяжки',
      titleSuffix: ' и не превышайте дневной лимит',
      highlightColor: SmokeResetColors.slateBlue,
      text: 'В отличие от резкого отказа, вы не будете ощущать лишений и сильных ограничений — соблюдать лимит будет нетрудно, а видеть ежедневный прогресс — бесценно!',
      mockupType: 'counter',
    ),
    SlideItemData(
      titlePrefix: 'Каждый день лимит ',
      titleHighlight: 'будет уменьшаться',
      titleSuffix: ', пока вы не бросите!',
      highlightColor: SmokeResetColors.accentGreen,
      text: 'Процесс может идти как плавно, так и немного интенсивней — это зависит от желаемого срока отказа и силы вашей привычки.',
      mockupType: 'timeline',
    ),
    SlideItemData(
      titlePrefix: 'Быстрый доступ ',
      titleHighlight: 'в один клик',
      titleSuffix: ' с виджетами и уведомлениями',
      highlightColor: SmokeResetColors.slateBlue,
      text: 'Фиксируйте затяжки в один клик прямо с рабочего стола или шторки уведомлений, не тратя время на вход в приложение.',
      mockupType: 'widget',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SmokeResetColors.background,
      body: SafeArea(
        child: Column(
          children: [
            // Top Bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton(
                    icon: const Icon(Icons.arrow_back_ios, color: SmokeResetColors.textPrimary, size: 20),
                    onPressed: () {
                      if (_currentIndex > 0) {
                        _pageController.previousPage(
                          duration: const Duration(milliseconds: 300),
                          curve: Curves.easeInOut,
                        );
                      } else {
                        widget.onBack();
                      }
                    },
                  ),
                  TextButton(
                    onPressed: widget.onFinish,
                    child: const Text(
                      'Пропустить',
                      style: TextStyle(color: SmokeResetColors.textSecondary, fontWeight: FontWeight.bold),
                    ),
                  ),
                ],
              ),
            ),

            // Carousel Body
            Expanded(
              child: PageView.builder(
                controller: _pageController,
                itemCount: _slides.length,
                onPageChanged: (idx) => setState(() => _currentIndex = idx),
                itemBuilder: (context, index) {
                  final slide = _slides[index];
                  return Column(
                    children: [
                      // Upper 55% Height Phone Mockup Container
                      Expanded(
                        flex: 55,
                        child: Center(
                          child: Container(
                            width: 210,
                            height: 320,
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(32),
                              border: Border.all(color: SmokeResetColors.textPrimary, width: 5),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withOpacity(0.1),
                                  blurRadius: 16,
                                  offset: const Offset(0, 8),
                                ),
                              ],
                            ),
                            child: Column(
                              children: [
                                Container(
                                  width: 50,
                                  height: 8,
                                  decoration: const BoxDecoration(
                                    color: SmokeResetColors.textPrimary,
                                    borderRadius: BorderRadius.only(
                                      bottomLeft: Radius.circular(6),
                                      bottomRight: Radius.circular(6),
                                    ),
                                  ),
                                ),
                                const Padding(
                                  padding: EdgeInsets.all(8.0),
                                  child: Text(
                                    'SMOKERESET',
                                    style: TextStyle(
                                      fontSize: 10,
                                      fontWeight: FontWeight.bold,
                                      color: SmokeResetColors.slateBlue,
                                    ),
                                  ),
                                ),
                                Expanded(
                                  child: Center(
                                    child: Icon(
                                      slide.mockupType == 'chart'
                                          ? Icons.show_chart
                                          : slide.mockupType == 'counter'
                                              ? Icons.timer
                                              : slide.mockupType == 'timeline'
                                                  ? Icons.calendar_today
                                                  : Icons.widgets,
                                      size: 64,
                                      color: slide.highlightColor,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),

                      // Lower 45% Height Text Container
                      Expanded(
                        flex: 45,
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 28.0),
                          child: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              RichText(
                                textAlign: TextAlign.center,
                                text: TextSpan(
                                  style: const TextStyle(
                                    fontSize: 22,
                                    fontWeight: FontWeight.bold,
                                    color: SmokeResetColors.textPrimary,
                                    height: 1.3,
                                  ),
                                  children: [
                                    TextSpan(text: slide.titlePrefix),
                                    TextSpan(
                                      text: slide.titleHighlight,
                                      style: TextStyle(color: slide.highlightColor, fontWeight: FontWeight.w800),
                                    ),
                                    TextSpan(text: slide.titleSuffix),
                                  ],
                                ),
                              ),
                              const SizedBox(height: 12),
                              Text(
                                slide.text,
                                textAlign: TextAlign.center,
                                style: const TextStyle(
                                  fontSize: 14,
                                  color: SmokeResetColors.textSecondary,
                                  height: 1.5,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  );
                },
              ),
            ),

            // Footer Controls
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  // Page Indicators (Extended active pill)
                  Row(
                    children: List.generate(_slides.length, (idx) {
                      final isActive = idx == _currentIndex;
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

                  // Button "Далее"
                  ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: SmokeResetColors.accentGreen,
                      shape: RoundedCornerShape(24),
                      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
                    ),
                    onPressed: () {
                      if (_currentIndex < _slides.length - 1) {
                        _pageController.nextPage(
                          duration: const Duration(milliseconds: 300),
                          curve: Curves.easeInOut,
                        );
                      } else {
                        widget.onFinish();
                      }
                    },
                    child: Row(
                      children: [
                        Text(
                          _currentIndex == _slides.length - 1 ? 'Начать путь' : 'Далее',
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
}
