package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object StandardQuizNeutral {
    val all: List<QuizNeutralItemModel> by lazy { part0() + part1() + part2() }

    private fun part0(): List<QuizNeutralItemModel> = listOf(
        QuizNeutralItemModel("ash_legion_shield", R.string.quiz_item_ash_legion_shield, listOf(1)),
        QuizNeutralItemModel("chipped_vest", R.string.quiz_item_chipped_vest, listOf(1)),
        QuizNeutralItemModel("dormant_curio", R.string.quiz_item_dormant_curio, listOf(1)),
        QuizNeutralItemModel("foragers_kit", R.string.quiz_item_foragers_kit, listOf(1)),
        QuizNeutralItemModel("kobold_cup", R.string.quiz_item_kobold_cup, listOf(1)),
        QuizNeutralItemModel("polliwog_charm", R.string.quiz_item_polliwog_charm, listOf(1)),
        QuizNeutralItemModel("possessed_mask", R.string.quiz_item_possessed_mask, listOf(1)),
        QuizNeutralItemModel("red_ledger", R.string.quiz_item_red_ledger, listOf(1)),
        QuizNeutralItemModel("seeds_of_serenity", R.string.quiz_item_seeds_of_serenity, listOf(1)),
        QuizNeutralItemModel("stonefeather_satchel", R.string.quiz_item_stonefeather_satchel, listOf(1)),
        QuizNeutralItemModel("pogo_stick", R.string.quiz_item_pogo_stick, listOf(1)),
        QuizNeutralItemModel("weighted_dice", R.string.quiz_item_weighted_dice, listOf(1)),
        QuizNeutralItemModel("brick", R.string.quiz_item_brick, listOf(2)),
        QuizNeutralItemModel("crippling_crossbow", R.string.quiz_item_crippling_crossbow, listOf(2)),
        QuizNeutralItemModel("defiant_shell", R.string.quiz_item_defiant_shell, listOf(2)),
        QuizNeutralItemModel("gunpowder_gauntlets", R.string.quiz_item_gunpowder_gauntlets, listOf(2)),
        QuizNeutralItemModel("imp_claw", R.string.quiz_item_imp_claw, listOf(2)),
        QuizNeutralItemModel("jidi_pollen_bag", R.string.quiz_item_jidi_pollen_bag, listOf(2)),
        QuizNeutralItemModel("mana_draught", R.string.quiz_item_mana_draught, listOf(2)),
        QuizNeutralItemModel("metamorphic_mandible", R.string.quiz_item_metamorphic_mandible, listOf(2)),
        QuizNeutralItemModel("partisans_brand", R.string.quiz_item_partisans_brand, listOf(2)),
        QuizNeutralItemModel("psychic_headband", R.string.quiz_item_psychic_headband, listOf(2)),
        QuizNeutralItemModel("safety_bubble", R.string.quiz_item_safety_bubble, listOf(2)),
        QuizNeutralItemModel("spellslinger", R.string.quiz_item_spellslinger, listOf(2)),
        QuizNeutralItemModel("balmhook", R.string.quiz_item_balmhook, listOf(3))
    )

    private fun part1(): List<QuizNeutralItemModel> = listOf(
        QuizNeutralItemModel("ceremonial_robe", R.string.quiz_item_ceremonial_robe, listOf(3)),
        QuizNeutralItemModel("dandelion_amulet", R.string.quiz_item_dandelion_amulet, listOf(3)),
        QuizNeutralItemModel("enchanters_bauble", R.string.quiz_item_enchanters_bauble, listOf(3)),
        QuizNeutralItemModel("harmonizer", R.string.quiz_item_harmonizer, listOf(3)),
        QuizNeutralItemModel("idol_of_screeauk", R.string.quiz_item_idol_of_screeauk, listOf(3)),
        QuizNeutralItemModel("prophets_pendulum", R.string.quiz_item_prophets_pendulum, listOf(3)),
        QuizNeutralItemModel("rattlecage", R.string.quiz_item_rattlecage, listOf(3)),
        QuizNeutralItemModel("revenants_brooch", R.string.quiz_item_revenants_brooch, listOf(3)),
        QuizNeutralItemModel("serrated_shiv", R.string.quiz_item_serrated_shiv, listOf(3)),
        QuizNeutralItemModel("stormcrafter", R.string.quiz_item_stormcrafter, listOf(3)),
        QuizNeutralItemModel("vile_phial", R.string.quiz_item_vile_phial, listOf(3)),
        QuizNeutralItemModel("demonicon", R.string.quiz_item_demonicon, listOf(4)),
        QuizNeutralItemModel("conjurers_catalyst", R.string.quiz_item_conjurers_catalyst, listOf(4)),
        QuizNeutralItemModel("dezun_bloodrite", R.string.quiz_item_dezun_bloodrite, listOf(4)),
        QuizNeutralItemModel("divine_regalia", R.string.quiz_item_divine_regalia, listOf(4)),
        QuizNeutralItemModel("fallen_sky", R.string.quiz_item_fallen_sky, listOf(4)),
        QuizNeutralItemModel("flicker", R.string.quiz_item_flicker, listOf(4)),
        QuizNeutralItemModel("giants_ring", R.string.quiz_item_giants_ring, listOf(4)),
        QuizNeutralItemModel("helm_of_the_hivemind", R.string.quiz_item_helm_of_the_hivemind, listOf(4)),
        QuizNeutralItemModel("mind_breaker", R.string.quiz_item_mind_breaker, listOf(4)),
        QuizNeutralItemModel("minotaur_horn", R.string.quiz_item_minotaur_horn, listOf(4)),
        QuizNeutralItemModel("riftshadow_prism", R.string.quiz_item_riftshadow_prism, listOf(4)),
        QuizNeutralItemModel("heavy_blade", R.string.quiz_item_heavy_blade, listOf(4)),
        QuizNeutralItemModel("enhancement_alert", R.string.quiz_item_enhancement_alert, listOf(1, 1, 2, 2, 3, 3)),
        QuizNeutralItemModel("enhancement_audacious", R.string.quiz_item_enhancement_audacious, listOf(4))
    )

    private fun part2(): List<QuizNeutralItemModel> = listOf(
        QuizNeutralItemModel("enhancement_brawny", R.string.quiz_item_enhancement_brawny, listOf(1, 1, 2, 2, 3, 3)),
        QuizNeutralItemModel("enhancement_crude", R.string.quiz_item_enhancement_crude, listOf(2, 3)),
        QuizNeutralItemModel("enhancement_evolved", R.string.quiz_item_enhancement_evolved, listOf(4)),
        QuizNeutralItemModel("enhancement_feverish", R.string.quiz_item_enhancement_feverish, listOf(4)),
        QuizNeutralItemModel("enhancement_fleetfooted", R.string.quiz_item_enhancement_fleetfooted, listOf(4)),
        QuizNeutralItemModel("enhancement_greedy", R.string.quiz_item_enhancement_greedy, listOf(3)),
        QuizNeutralItemModel("enhancement_hulking", R.string.quiz_item_enhancement_hulking, listOf(4)),
        QuizNeutralItemModel("enhancement_keen_eyed", R.string.quiz_item_enhancement_keen_eyed, listOf(2, 3)),
        QuizNeutralItemModel("enhancement_manic", R.string.quiz_item_enhancement_manic, listOf(4)),
        QuizNeutralItemModel("enhancement_mystical", R.string.quiz_item_enhancement_mystical, listOf(1, 1, 2, 2, 3, 3)),
        QuizNeutralItemModel("enhancement_nimble", R.string.quiz_item_enhancement_nimble, listOf(2, 3)),
        QuizNeutralItemModel("enhancement_quickened", R.string.quiz_item_enhancement_quickened, listOf(1, 2, 3)),
        QuizNeutralItemModel("enhancement_timeless", R.string.quiz_item_enhancement_timeless, listOf(4)),
        QuizNeutralItemModel("enhancement_titanic", R.string.quiz_item_enhancement_titanic, listOf(2, 3)),
        QuizNeutralItemModel("enhancement_tough", R.string.quiz_item_enhancement_tough, listOf(1, 1, 2, 2, 3, 3)),
        QuizNeutralItemModel("enhancement_vampiric", R.string.quiz_item_enhancement_vampiric, listOf(4)),
        QuizNeutralItemModel("enhancement_vital", R.string.quiz_item_enhancement_vital, listOf(1, 2))
    )
}
