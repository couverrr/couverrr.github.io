package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object BuildQuizData {
    val all: List<QuizRecipeModel> by lazy { part0() + part1() }

    private fun part0(): List<QuizRecipeModel> = listOf(
        QuizRecipeModel("bracer", listOf("circlet", "gauntlets")),
        QuizRecipeModel("wraith_band", listOf("circlet", "slippers")),
        QuizRecipeModel("null_talisman", listOf("circlet", "mantle")),
        QuizRecipeModel("phase_boots", listOf("boots", "chainmail", "blades_of_attack")),
        QuizRecipeModel("arcane_boots", listOf("boots", "ring_of_basilius", "wizard_hat")),
        QuizRecipeModel("tranquil_boots", listOf("boots", "wind_lace", "ring_of_regen")),
        QuizRecipeModel("spirit_vessel", listOf("urn_of_shadows", "diadem")),
        QuizRecipeModel("force_staff", listOf("staff_of_wizardry", "fluffy_hat")),
        QuizRecipeModel("hurricane_pike", listOf("force_staff", "dragon_lance")),
        QuizRecipeModel("lotus_orb", listOf("pers", "platemail", "energy_booster")),
        QuizRecipeModel("black_king_bar", listOf("mithril_hammer", "ogre_axe")),
        QuizRecipeModel("manta", listOf("yasha", "diadem")),
        QuizRecipeModel("sphere", listOf("pers", "ultimate_orb")),
        QuizRecipeModel("sange", listOf("ogre_axe", "belt_of_strength")),
        QuizRecipeModel("yasha", listOf("blade_of_alacrity", "boots_of_elves")),
        QuizRecipeModel("kaya", listOf("staff_of_wizardry", "robe")),
        QuizRecipeModel("cyclone", listOf("staff_of_wizardry", "void_stone", "wind_lace")),
        QuizRecipeModel("ultimate_scepter", listOf("point_booster", "staff_of_wizardry", "ogre_axe", "blade_of_alacrity")),
        QuizRecipeModel("dragon_lance", listOf("blade_of_alacrity", "belt_of_strength")),
        QuizRecipeModel("aether_lens", listOf("energy_booster", "void_stone")),
        QuizRecipeModel("veil_of_discord", listOf("voodoo_mask", "robe", "fluffy_hat")),
        QuizRecipeModel("blade_mail", listOf("broadsword", "splintmail")),
        QuizRecipeModel("maelstrom", listOf("mithril_hammer", "gloves")),
        QuizRecipeModel("mjollnir", listOf("maelstrom", "hyperstone")),
        QuizRecipeModel("radiance", listOf("relic", "talisman_of_evasion"))
    )

    private fun part1(): List<QuizRecipeModel> = listOf(
        QuizRecipeModel("vladmir", listOf("buckler", "ring_of_basilius", "lifesteal", "blades_of_attack")),
        QuizRecipeModel("assault", listOf("buckler", "hyperstone", "platemail")),
        QuizRecipeModel("heart", listOf("reaver", "ring_of_tarrasque")),
        QuizRecipeModel("sheepstick", listOf("mystic_staff", "tiara_of_selemene")),
        QuizRecipeModel("orchid", listOf("oblivion_staff", "claymore"))
    )
}
