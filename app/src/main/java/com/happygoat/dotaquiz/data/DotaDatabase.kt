package com.happygoat.dotaquiz.data

object DotaDatabase {
    val strengthHeroes get() = StrengthHeroes.all
    val agilityHeroes get() = AgilityHeroes.all
    val intelligenceHeroes get() = IntelligenceHeroes.all
    val universalHeroes get() = UniversalHeroes.all
    val heroes: List<HeroModel> by lazy { strengthHeroes + agilityHeroes + intelligenceHeroes + universalHeroes }
    val basicItems get() = BasicItems.all
    val upgradeItems get() = UpgradeItems.all
    val neutralItems get() = NeutralItems.all
    val items: List<ItemModel> by lazy { basicItems + upgradeItems + neutralItems }
    val creeps get() = Creeps.all
    val heroBySlug: Map<String, HeroModel> by lazy { heroes.associateBy { it.slug } }
    val itemBySlug: Map<String, ItemModel> by lazy { items.associateBy { it.slug } }
    val creepBySlug: Map<String, CreepModel> by lazy { creeps.associateBy { it.slug } }
}
object QuizDatabase {
    const val ROUND_LIMIT = 15
    const val LIVES = 3
    val roundTimes = listOf(15, 20, 25, 30, 0)
    val standardHeroes get() = StandardQuizHeroes.all
    val shopItems get() = StandardQuizShop.all
    val neutralItems get() = StandardQuizNeutral.all
    val truthStatements get() = TruthQuizData.all
    val talentHeroes get() = TalentQuizData.all
    val itemRecipes get() = BuildQuizData.all
    val invokeSpells get() = InvokeQuizData.all
    val dailyChallenges get() = DailyChallenges.all
}
