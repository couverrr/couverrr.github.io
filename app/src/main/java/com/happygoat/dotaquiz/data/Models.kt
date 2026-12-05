package com.happygoat.dotaquiz.data

import android.content.Context

enum class PrimaryAttribute { STRENGTH, AGILITY, INTELLIGENCE, UNIVERSAL }
enum class AttackType { MELEE, RANGED }
enum class DamageType { MAGICAL, PHYSICAL, PURE }
enum class MetricKind { STAT, MANA, HEALTH, COOLDOWN, CHARGE_RESTORE }
enum class ItemGroup { BASIC, UPGRADE, NEUTRAL }
enum class AghanimKind { SHARD, SCEPTER, OTHER }

data class ImageModel(val resourceName: String, val url: String, val fallbackUrl: String? = null) {
    fun imageId(context: Context): Int = context.resources.getIdentifier(resourceName, "drawable", context.packageName)
}
data class AttributeStat(val base: Double, val gain: Double)
data class HeroStats(val strength: AttributeStat, val agility: AttributeStat, val intelligence: AttributeStat, val moveSpeed: Double, val attackRange: Double, val armor: Double)
data class MetricModel(val labelId: Int, val valueId: Int, val rawValue: String, val kind: MetricKind = MetricKind.STAT)
data class AghanimUpgradeModel(val kind: AghanimKind, val nameId: Int, val descriptionId: Int, val metrics: List<MetricModel>)
data class FacetModel(val nameId: Int, val descriptionId: Int)
data class AbilityModel(
    val slug: String, val nameId: Int, val image: ImageModel, val categoryId: Int,
    val descriptionId: Int, val mechanicsId: Int, val metrics: List<MetricModel>,
    val damageTypes: List<DamageType>, val aghanimUpgrades: List<AghanimUpgradeModel>,
    val listedInGuide: Boolean = true, val innate: Boolean = false
) {
    val cooldown: String? get() = metrics.firstOrNull { it.kind == MetricKind.COOLDOWN }?.rawValue
    val manacost: String? get() = metrics.firstOrNull { it.kind == MetricKind.MANA }?.rawValue
    val healthcost: String? get() = metrics.firstOrNull { it.kind == MetricKind.HEALTH }?.rawValue
    val chargeRestore: String? get() = metrics.firstOrNull { it.kind == MetricKind.CHARGE_RESTORE }?.rawValue
    val stats: List<MetricModel> get() = metrics.filter { it.kind == MetricKind.STAT }
    val costs: List<MetricModel> get() = metrics.filter { it.kind != MetricKind.STAT }
    val hasAghanim: Boolean get() = aghanimUpgrades.isNotEmpty()
}
data class HeroModel(
    val id: Int, val slug: String, val nameId: Int, val image: ImageModel,
    val primaryAttribute: PrimaryAttribute, val attackType: AttackType, val stats: HeroStats,
    val abilities: List<AbilityModel>, val talentsId: Int, val facets: List<FacetModel>,
    val talentFirstOnLeft: Boolean = false
) {
    val moveSpeed: Double get() = stats.moveSpeed
    val innateAbility: AbilityModel? get() = abilities.firstOrNull { it.innate }
    fun name(context: Context): String = context.getString(nameId)
    fun talents(context: Context): List<String> = context.resources.getStringArray(talentsId).toList()
    fun imageId(context: Context): Int = image.imageId(context)
}
data class RecipeComponentModel(val itemSlug: String?, val nameId: Int, val count: Int, val unitCost: Int?, val recipeScroll: Boolean)
data class ItemAbilityModel(val type: String, val nameId: Int, val descriptionId: Int, val cooldown: String?, val manacost: String?, val healthcost: String?)
data class ItemModel(
    val id: Int?, val slug: String, val nameId: Int, val image: ImageModel,
    val group: ItemGroup, val categoryId: Int, val cost: Int?, val stats: List<MetricModel>,
    val abilitiesRu: List<ItemAbilityModel>, val abilitiesEn: List<ItemAbilityModel>,
    val notesId: Int, val buildsFrom: List<List<RecipeComponentModel>>, val buildsInto: List<String>,
    val tiers: List<String>, val descriptionId: Int, val officialLore: Boolean
) {
    fun name(context: Context): String = context.getString(nameId)
    fun imageId(context: Context): Int = image.imageId(context)
    fun abilities(language: String): List<ItemAbilityModel> = if (language.startsWith("en", true)) abilitiesEn else abilitiesRu
}
data class CreepModel(val slug: String, val nameId: Int, val kind: String, val campId: Int, val sideId: Int, val attackTypeId: Int,
    val stats: List<MetricModel>, val abilitiesId: Int, val descriptionId: Int, val upgradedStats: List<MetricModel>)
data class QuizAbilityModel(val slug: String, val nameId: Int, val image: ImageModel, val cooldown: List<Double>?, val manacost: List<Double>?)
data class QuizHeroModel(val slug: String, val nameId: Int, val attribute: PrimaryAttribute, val moveSpeed: Double, val abilities: List<QuizAbilityModel>)
data class QuizShopItemModel(val slug: String, val nameId: Int, val cost: Int?)
data class QuizNeutralItemModel(val slug: String, val nameId: Int, val tiers: List<Int>)
data class TruthStatementModel(val heroSlug: String, val statementId: Int, val isTrue: Boolean, val explanationId: Int)
data class QuizTalentModel(val heroSlug: String, val talentsId: Int)
data class QuizRecipeModel(val itemSlug: String, val components: List<String>)
data class InvokeSpellModel(val slug: String, val nameId: Int, val orbs: String, val image: ImageModel)
data class DailyChallengeModel(val mode: String?, val descriptionId: Int, val target: Int)
