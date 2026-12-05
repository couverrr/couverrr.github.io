package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object TalentQuizData {
    val all: List<QuizTalentModel> by lazy { part0() }

    private fun part0(): List<QuizTalentModel> = listOf(
        QuizTalentModel("axe", R.array.quiz_talents_axe),
        QuizTalentModel("crystal_maiden", R.array.quiz_talents_crystal_maiden),
        QuizTalentModel("juggernaut", R.array.quiz_talents_juggernaut),
        QuizTalentModel("pudge", R.array.quiz_talents_pudge),
        QuizTalentModel("lina", R.array.quiz_talents_lina),
        QuizTalentModel("slark", R.array.quiz_talents_slark)
    )
}
