package com.happygoat.dotaquiz.data

import com.happygoat.dotaquiz.R

object InvokeQuizData {
    val all: List<InvokeSpellModel> by lazy { part0() }

    private fun part0(): List<InvokeSpellModel> = listOf(
        InvokeSpellModel("invoker_cold_snap", R.string.quiz_invoke_cold_snap, "QQQ", ImageModel("pic_ability_invoker_cold_snap", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_cold_snap.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_ghost_walk", R.string.quiz_invoke_ghost_walk, "QQW", ImageModel("pic_ability_invoker_ghost_walk", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ghost_walk.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_ice_wall", R.string.quiz_invoke_ice_wall, "QQE", ImageModel("pic_ability_invoker_ice_wall", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_ice_wall.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_tornado", R.string.quiz_invoke_tornado, "QWW", ImageModel("pic_ability_invoker_tornado", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_tornado.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_deafening_blast", R.string.quiz_invoke_deafening_blast, "QWE", ImageModel("pic_ability_invoker_deafening_blast", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_deafening_blast.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_forge_spirit", R.string.quiz_invoke_forge_spirit, "QEE", ImageModel("pic_ability_invoker_forge_spirit", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_forge_spirit.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_emp", R.string.quiz_invoke_emp, "WWW", ImageModel("pic_ability_invoker_emp", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_emp.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_alacrity", R.string.quiz_invoke_alacrity, "WWE", ImageModel("pic_ability_invoker_alacrity", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_alacrity.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_chaos_meteor", R.string.quiz_invoke_chaos_meteor, "WEE", ImageModel("pic_ability_invoker_chaos_meteor", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_chaos_meteor.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png")),
        InvokeSpellModel("invoker_sun_strike", R.string.quiz_invoke_sun_strike, "EEE", ImageModel("pic_ability_invoker_sun_strike", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/abilities/invoker_sun_strike.png", "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png"))
    )
}
