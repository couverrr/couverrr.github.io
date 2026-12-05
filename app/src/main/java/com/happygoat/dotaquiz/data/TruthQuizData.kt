package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object TruthQuizData {
    val all: List<TruthStatementModel> by lazy { part0() }

    private fun part0(): List<TruthStatementModel> = listOf(
        TruthStatementModel("axe", R.string.quiz_truth_0_statement, true, R.string.quiz_truth_0_explanation),
        TruthStatementModel("axe", R.string.quiz_truth_1_statement, false, R.string.quiz_truth_1_explanation),
        TruthStatementModel("axe", R.string.quiz_truth_2_statement, true, R.string.quiz_truth_2_explanation),
        TruthStatementModel("pudge", R.string.quiz_truth_3_statement, false, R.string.quiz_truth_3_explanation),
        TruthStatementModel("pudge", R.string.quiz_truth_4_statement, true, R.string.quiz_truth_4_explanation),
        TruthStatementModel("pudge", R.string.quiz_truth_5_statement, false, R.string.quiz_truth_5_explanation),
        TruthStatementModel("slark", R.string.quiz_truth_6_statement, true, R.string.quiz_truth_6_explanation),
        TruthStatementModel("slark", R.string.quiz_truth_7_statement, false, R.string.quiz_truth_7_explanation),
        TruthStatementModel("slark", R.string.quiz_truth_8_statement, true, R.string.quiz_truth_8_explanation),
        TruthStatementModel("crystal_maiden", R.string.quiz_truth_9_statement, false, R.string.quiz_truth_9_explanation),
        TruthStatementModel("crystal_maiden", R.string.quiz_truth_10_statement, true, R.string.quiz_truth_10_explanation),
        TruthStatementModel("crystal_maiden", R.string.quiz_truth_11_statement, false, R.string.quiz_truth_11_explanation),
        TruthStatementModel("lina", R.string.quiz_truth_12_statement, true, R.string.quiz_truth_12_explanation),
        TruthStatementModel("lina", R.string.quiz_truth_13_statement, false, R.string.quiz_truth_13_explanation),
        TruthStatementModel("lina", R.string.quiz_truth_14_statement, true, R.string.quiz_truth_14_explanation),
        TruthStatementModel("juggernaut", R.string.quiz_truth_15_statement, false, R.string.quiz_truth_15_explanation),
        TruthStatementModel("juggernaut", R.string.quiz_truth_16_statement, true, R.string.quiz_truth_16_explanation),
        TruthStatementModel("juggernaut", R.string.quiz_truth_17_statement, false, R.string.quiz_truth_17_explanation)
    )
}
