package com.smokereset.ui.onboarding

import androidx.lifecycle.ViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

enum class OnboardingStage {
    WELCOME,
    CAROUSEL,
    QUIZ,
    MAIN_APP
}

class OnboardingViewModel : ViewModel() {
    private val _stage = MutableStateFlow(OnboardingStage.WELCOME)
    val stage: StateFlow<OnboardingStage> = _stage.asStateFlow()

    fun navigateToCarousel() {
        _stage.value = OnboardingStage.CAROUSEL
    }

    fun navigateToQuiz() {
        _stage.value = OnboardingStage.QUIZ
    }

    fun navigateToWelcome() {
        _stage.value = OnboardingStage.WELCOME
    }

    fun completeOnboarding() {
        _stage.value = OnboardingStage.MAIN_APP
    }
}
