package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object DailyChallenges {
    val all: List<DailyChallengeModel> by lazy { part0() }

    private fun part0(): List<DailyChallengeModel> = listOf(
        DailyChallengeModel(null, R.string.dota_daily_0, 1),
        DailyChallengeModel(null, R.string.dota_daily_1, 8),
        DailyChallengeModel("standard", R.string.dota_daily_2, 3),
        DailyChallengeModel("truth", R.string.dota_daily_3, 3),
        DailyChallengeModel("talent", R.string.dota_daily_4, 3)
    )
}
