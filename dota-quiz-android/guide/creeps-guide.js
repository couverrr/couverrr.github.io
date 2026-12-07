(function(){const CREEPS=[["melee","Крип ближнего боя","Melee Creep","lane","Волна","Radiant и Dire","Ближний бой",{"Здоровье":550.0,"Броня":2.0,"Дальность атаки":100.0,"Скорость":325.0,"Опыт":57.0,"Уровень":3.0,"Урон атаки":[19.0,23.0],"Золото":[34.0,39.0]},[],"Идёт впереди волны и атакует в ближнем бою.",{"Здоровье":700.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":325.0,"Опыт":25.0,"Уровень":1.0,"Урон атаки":[41.0,49.0],"Золото":[20.0,26.0]}],["ranged","Крип дальнего боя","Ranged Creep","lane","Волна","Radiant и Dire","Дальний бой",{"Здоровье":300.0,"Броня":0.0,"Дальность атаки":500.0,"Скорость":325.0,"Опыт":69.0,"Уровень":5.0,"Мана":500.0,"Урон атаки":[21.0,26.0],"Золото":[43.0,52.0]},[],"Атакует из-за передней линии. Начиная с 35:00 в каждую волну добавляется ещё один дальний крип.",{"Здоровье":475.0,"Броня":1.0,"Дальность атаки":500.0,"Скорость":325.0,"Опыт":22.0,"Уровень":5.0,"Мана":500.0,"Урон атаки":[46.0,51.0],"Золото":[19.0,25.0]}],["flagbearer","Знаменосец","Flagbearer Creep","lane","Волна","Radiant и Dire","Ближний бой",{"Здоровье":550.0,"Броня":2.0,"Дальность атаки":100.0,"Скорость":325.0,"Опыт":57.0,"Уровень":3.0,"Сопротивление магии (%)":40.0,"Урон атаки":[19.0,23.0],"Золото":[34.0,39.0]},["Inspiration Aura"],"Вариант крипа ближнего боя с повышенным сопротивлением магии. После 30:00 появляется в каждой волне.",{"Здоровье":700.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":325.0,"Опыт":25.0,"Уровень":1.0,"Сопротивление магии (%)":40.0,"Урон атаки":[41.0,49.0],"Золото":[20.0,26.0]}],["siege","Осадный крип","Siege Creep","lane","Волна","Radiant и Dire","Дальний бой",{"Здоровье":935.0,"Броня":0.0,"Дальность атаки":690.0,"Скорость":325.0,"Опыт":88.0,"Уровень":4.0,"Сопротивление магии (%)":80.0,"Урон атаки":[35.0,46.0],"Золото":[59.0,72.0]},[],"Атакует с большой дистанции и особенно полезен против строений. До 30:00 появляется по одному каждые 5 минут; с 30:00 — по одному каждые 2 минуты 30 секунд, а с 60:00 — по два.",{"Здоровье":935.0,"Броня":0.0,"Дальность атаки":690.0,"Скорость":325.0,"Опыт":88.0,"Уровень":4.0,"Сопротивление магии (%)":80.0,"Урон атаки":[51.0,62.0],"Золото":[59.0,72.0]}],["kobold","Кобольд","Kobold","small","Кобольды","Radiant","Ближний бой",{"Здоровье":280.0,"Броня":0.0,"Дальность атаки":100.0,"Скорость":290.0,"Опыт":18.0,"Уровень":1.0,"Урон атаки":[18.0,19.0],"Золото":[6.0,8.0]},["Prospecting Aura"],"",null],["kobold-tunneler","Кобольд-солдат","Kobold Soldier","small","Кобольды","Radiant","Ближний бой",{"Здоровье":325.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":17.0,"Уровень":1.0,"Урон атаки":[22.0,23.0],"Золото":[11.0,13.0]},["Steal Weapon"],"",null],["kobold-taskmaster","Кобольд-надсмотрщик","Kobold Foreman","small","Кобольды","Radiant","Ближний бой",{"Здоровье":400.0,"Броня":2.0,"Дальность атаки":110.0,"Скорость":330.0,"Опыт":30.0,"Уровень":2.0,"Урон атаки":[24.0,26.0],"Золото":[19.0,21.0]},["Speed Aura"],"",null],["forest-troll-berserker","Холмовой тролль-берсерк","Hill Troll Berserker","small","Холмовые тролли","Radiant","Дальний бой",{"Здоровье":500.0,"Броня":1.0,"Дальность атаки":450.0,"Скорость":270.0,"Опыт":28.0,"Уровень":2.0,"Урон атаки":[28.0,37.0],"Золото":[16.0,18.0]},[],"Встречается и в смешанном малом лагере с кобольдами.",null],["forest-troll-high-priest","Холмовой тролль-жрец","Hill Troll Priest","small","Холмовые тролли","Radiant","Дальний бой",{"Здоровье":450.0,"Броня":0.0,"Дальность атаки":500.0,"Скорость":290.0,"Опыт":28.0,"Уровень":2.0,"Мана":500.0,"Урон атаки":[28.0,34.0],"Золото":[16.0,18.0]},["Heal","Heal Amplification Aura"],"",null],["gnoll-assassin","Вул-убийца","Vhoul Assassin","small","Вулы","Dire","Дальний бой",{"Здоровье":400.0,"Броня":1.0,"Дальность атаки":500.0,"Скорость":270.0,"Опыт":30.0,"Уровень":2.0,"Урон атаки":[25.0,27.0],"Золото":[16.0,18.0]},["Envenomed Weapon"],"",null],["ghost","Призрак","Ghost","small","Призраки","Dire","Дальний бой",{"Здоровье":500.0,"Броня":2.0,"Дальность атаки":400.0,"Скорость":320.0,"Опыт":42.0,"Уровень":3.0,"Мана":400.0,"Урон атаки":[38.0,43.0],"Золото":[23.0,25.0]},["Frost Attack"],"",null],["fel-beast","Падший дух","Fell Spirit","small","Призраки","Dire","Ближний бой",{"Здоровье":400.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":350.0,"Опыт":26.0,"Уровень":2.0,"Мана":200.0,"Урон атаки":[14.0,15.0],"Золото":[16.0,18.0]},["Vex"],"",null],["harpy-scout","Гарпия-разведчица","Harpy Scout","small","Гарпии","Dire","Дальний бой",{"Здоровье":400.0,"Броня":1.0,"Дальность атаки":300.0,"Скорость":280.0,"Опыт":26.0,"Уровень":2.0,"Мана":200.0,"Урон атаки":[28.0,34.0],"Золото":[14.0,16.0]},["Take Off"],"",null],["harpy-storm","Гарпия-чародейка","Harpy Stormcrafter","small","Гарпии","Dire","Дальний бой",{"Здоровье":500.0,"Броня":2.0,"Дальность атаки":450.0,"Скорость":310.0,"Опыт":42.0,"Уровень":3.0,"Мана":125.0,"Урон атаки":[30.0,36.0],"Золото":[25.0,27.0]},["Chain Lightning"],"",null],["giant-wolf","Гигантский волк","Giant Wolf","medium","Волки","Radiant","Ближний бой",{"Здоровье":500.0,"Броня":1.0,"Дальность атаки":90.0,"Скорость":350.0,"Опыт":40.0,"Уровень":3.0,"Мана":200.0,"Урон атаки":[15.0,17.0],"Золото":[18.0,22.0]},["Intimidate"],"",null],["alpha-wolf","Волк-вожак","Alpha Wolf","medium","Волки","Radiant","Ближний бой",{"Здоровье":600.0,"Броня":3.0,"Дальность атаки":90.0,"Скорость":350.0,"Опыт":60.0,"Уровень":5.0,"Урон атаки":[27.0,29.0],"Золото":[32.0,34.0]},["Critical Strike","Packleader's Aura"],"",null],["ogre-mauler","Огр-громила","Ogre Bruiser","medium","Огры","Radiant","Ближний бой",{"Здоровье":800.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":32.0,"Уровень":2.0,"Урон атаки":[22.0,24.0],"Золото":[22.0,26.0]},["Ogre Smash!"],"",null],["ogre-magi","Огр-ледяной маг","Ogre Frostmage","medium","Огры","Radiant","Ближний бой",{"Здоровье":600.0,"Броня":0.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":48.0,"Уровень":3.0,"Мана":400.0,"Урон атаки":[18.0,20.0],"Золото":[28.0,32.0]},["Ice Armor"],"",null],["radigull","Радигалл","Radigull","medium","Радигаллы","Radiant","Дальний бой",{"Здоровье":800.0,"Броня":0.0,"Дальность атаки":400.0,"Скорость":310.0,"Опыт":62.0,"Уровень":4.0,"Мана":400.0,"Сопротивление магии (%)":30.0,"Урон атаки":[30.0,32.0],"Золото":[34.0,36.0]},["Eggstremism"],"",null],["satyr-trickster","Сатир-изгоняющий","Satyr Banisher","medium","Сатиры","Dire","Дальний бой",{"Здоровье":300.0,"Броня":0.0,"Дальность атаки":280.0,"Скорость":300.0,"Опыт":30.0,"Уровень":2.0,"Мана":500.0,"Урон атаки":[10.0,12.0],"Золото":[15.0,17.0]},["Purge"],"",null],["satyr-soulstealer","Сатир-похититель маны","Satyr Mindstealer","medium","Сатиры","Dire","Ближний бой",{"Здоровье":600.0,"Броня":2.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":40.0,"Уровень":4.0,"Мана":300.0,"Урон атаки":[21.0,23.0],"Золото":[16.0,18.0]},["Mana Burn","Mana Aura"],"Встречается также в большом лагере сатиров.",null],["mud-golem","Глиняный голем","Mud Golem","medium","Глиняные големы","Dire","Ближний бой",{"Здоровье":750.0,"Броня":0.0,"Дальность атаки":100.0,"Скорость":310.0,"Опыт":32.0,"Уровень":4.0,"Мана":400.0,"Сопротивление магии (%)":30.0,"Урон атаки":[24.0,26.0],"Золото":[19.0,21.0]},["Hurl Big Boulder","Shard Split"],"При гибели распадается на два осколка.",null],["mud-golem-split","Осколок голема","Shard Golem","medium","Глиняные големы","Dire","Ближний бой",{"Здоровье":250.0,"Броня":0.0,"Дальность атаки":100.0,"Скорость":310.0,"Опыт":18.0,"Уровень":4.0,"Мана":400.0,"Сопротивление магии (%)":33.0,"Урон атаки":[10.0,14.0],"Золото":[6.0,10.0]},["Hurl Boulder"],"Появляется после гибели глиняного голема, а не как отдельный крип при появлении лагеря.",null],["odobenus-footman","Одобенус-пехотинец","Odobenus Footman","medium","Одобенусы","Dire","Ближний бой",{"Здоровье":500.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":350.0,"Опыт":40.0,"Уровень":3.0,"Мана":200.0,"Урон атаки":[16.0,18.0],"Золото":[18.0,22.0]},["Odobenus Blight"],"",null],["odobenus-frostmage","Одобенус-ледяной маг","Odobenus Frostmage","medium","Одобенусы","Dire","Ближний бой",{"Здоровье":600.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":350.0,"Опыт":60.0,"Уровень":5.0,"Мана":300.0,"Урон атаки":[26.0,30.0],"Золото":[32.0,34.0]},["Snowball Shot"],"",null],["centaur-outrunner","Кентавр-скороход","Centaur Courser","large","Кентавры","Radiant","Ближний бой",{"Здоровье":350.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":32.0,"Уровень":2.0,"Урон атаки":[18.0,20.0],"Золото":[16.0,18.0]},["Cloak Aura"],"",null],["centaur-khan","Кентавр-завоеватель","Centaur Conqueror","large","Кентавры","Radiant","Ближний бой",{"Здоровье":1100.0,"Броня":4.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":90.0,"Уровень":5.0,"Мана":200.0,"Урон атаки":[49.0,55.0],"Золото":[49.0,54.0]},["War Stomp"],"",null],["wildkin","Дикокрыл","Wildwing","large","Дикокрылы","Radiant","Ближний бой",{"Здоровье":350.0,"Броня":2.0,"Дальность атаки":128.0,"Скорость":300.0,"Опыт":26.0,"Уровень":1.0,"Мана":200.0,"Урон атаки":[18.0,20.0],"Золото":[16.0,18.0]},["Tornado"],"",null],["enraged-wildkin","Разъярённый дикокрыл","Wildwing Ripper","large","Дикокрылы","Radiant","Ближний бой",{"Здоровье":950.0,"Броня":4.0,"Дальность атаки":128.0,"Скорость":320.0,"Опыт":90.0,"Уровень":5.0,"Мана":400.0,"Урон атаки":[50.0,56.0],"Золото":[52.0,58.0]},["Hurricane","Toughness Aura"],"",null],["eimermole","Эймермол","Eimermole","large","Эймермолы","Radiant","Ближний бой",{"Здоровье":700.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":66.0,"Уровень":4.0,"Урон атаки":[39.0,44.0],"Золото":[30.0,38.0]},["Miner's Aura"],"",null],["eimermole-foreman","Эймермол-бригадир","Eimermole Foreman","large","Эймермолы","Radiant","Ближний бой",{"Здоровье":950.0,"Броня":4.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":90.0,"Уровень":5.0,"Мана":300.0,"Урон атаки":[49.0,55.0],"Золото":[62.0,66.0]},["Miner's Slam"],"",null],["satyr-hellcaller","Сатир-мучитель","Satyr Tormenter","large","Сатиры","Dire","Ближний бой",{"Здоровье":1100.0,"Броня":2.0,"Дальность атаки":100.0,"Скорость":290.0,"Опыт":90.0,"Уровень":6.0,"Мана":400.0,"Урон атаки":[49.0,55.0],"Золото":[60.0,66.0]},["Shockwave","Unholy Aura"],"",null],["polar-furbolg-champion","Адский медведь","Hellbear","large","Адские медведи","Dire","Ближний бой",{"Здоровье":700.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":66.0,"Уровень":4.0,"Урон атаки":[39.0,44.0],"Золото":[30.0,38.0]},["Swiftness Aura","Death Throe: Rush"],"",null],["polar-furbolg-ursa-warrior","Адский медведь-крушитель","Hellbear Smasher","large","Адские медведи","Dire","Ближний бой",{"Здоровье":950.0,"Броня":4.0,"Дальность атаки":100.0,"Скорость":320.0,"Опыт":90.0,"Уровень":5.0,"Мана":300.0,"Урон атаки":[49.0,55.0],"Золото":[62.0,66.0]},["Thunder Clap","Death Throe: Power"],"",null],["dark-troll","Тёмный тролль-ловец","Dark Troll Trapper","large","Тёмные тролли","Dire","Дальний бой",{"Здоровье":500.0,"Броня":0.0,"Дальность атаки":250.0,"Скорость":270.0,"Опыт":42.0,"Уровень":3.0,"Мана":200.0,"Урон атаки":[24.0,27.0],"Золото":[17.0,19.0]},["Ensnare"],"",null],["dark-troll-warlord","Тёмный тролль-призыватель","Dark Troll Summoner","large","Тёмные тролли","Dire","Дальний бой",{"Здоровье":1100.0,"Броня":4.0,"Дальность атаки":250.0,"Скорость":300.0,"Опыт":90.0,"Уровень":6.0,"Мана":250.0,"Урон атаки":[40.0,45.0],"Золото":[40.0,46.0]},["Raise Dead"],"",null],["black-drake","Древний чёрный дракончик","Ancient Black Drake","ancient","Чёрные драконы","Обе стороны","Дальний бой",{"Здоровье":950.0,"Броня":2.0,"Дальность атаки":300.0,"Скорость":350.0,"Опыт":95.0,"Уровень":3.0,"Сопротивление магии (%)":25.0,"Урон атаки":[20.0,22.0],"Золото":[37.0,43.0]},["Magic Amplification Aura"],"",null],["black-dragon","Древний чёрный дракон","Ancient Black Dragon","ancient","Чёрные драконы","Обе стороны","Дальний бой",{"Здоровье":2000.0,"Броня":4.0,"Дальность атаки":300.0,"Скорость":300.0,"Опыт":124.0,"Уровень":6.0,"Мана":500.0,"Сопротивление магии (%)":30.0,"Урон атаки":[62.0,68.0],"Золото":[76.0,80.0]},["Searing Swoop","Splash Attack","Dragonhide Aura"],"",null],["rock-golem","Древний каменный голем","Ancient Rock Golem","ancient","Каменные големы","Обе стороны","Ближний бой",{"Здоровье":800.0,"Броня":4.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":95.0,"Уровень":5.0,"Мана":400.0,"Сопротивление магии (%)":30.0,"Урон атаки":[22.0,24.0],"Золото":[33.0,39.0]},["Weakening Aura"],"",null],["granite-golem","Древний гранитный голем","Ancient Granite Golem","ancient","Каменные големы","Обе стороны","Ближний бой",{"Здоровье":1500.0,"Броня":8.0,"Дальность атаки":128.0,"Скорость":270.0,"Опыт":124.0,"Уровень":6.0,"Мана":600.0,"Сопротивление магии (%)":30.0,"Урон атаки":[80.0,84.0],"Золото":[68.0,72.0]},["Granite Aura"],"",null],["frostbitten-golem","Древний морозный голем","Ancient Frostbitten Golem","ancient","Ледяной лагерь","Обе стороны","Ближний бой",{"Здоровье":900.0,"Броня":7.0,"Дальность атаки":100.0,"Скорость":300.0,"Опыт":95.0,"Уровень":5.0,"Сопротивление магии (%)":30.0,"Урон атаки":[29.0,31.0],"Золото":[37.0,43.0]},["Time Warp Aura"],"",null],["ice-shaman","Древний ледяной шаман","Ancient Ice Shaman","ancient","Ледяной лагерь","Обе стороны","Дальний бой",{"Здоровье":1500.0,"Броня":3.0,"Дальность атаки":500.0,"Скорость":290.0,"Опыт":124.0,"Уровень":6.0,"Мана":400.0,"Сопротивление магии (%)":30.0,"Урон атаки":[58.0,62.0],"Золото":[76.0,80.0]},["Icefire Bomb"],"",null],["ogre-seal","Древний огр-тюлень","Ancient Ogre Seal","ancient","Огры-тюлени","Обе стороны","Ближний бой",{"Здоровье":1700.0,"Броня":3.0,"Дальность атаки":150.0,"Скорость":270.0,"Опыт":124.0,"Уровень":6.0,"Мана":400.0,"Сопротивление магии (%)":30.0,"Урон атаки":[60.0,65.0],"Золото":[68.0,72.0]},["Seal Flop"],"",null],["ogre-seal-pup","Детёныш древнего огра-тюленя","Ancient Ogre Seal Pup","ancient","Огры-тюлени","Обе стороны","Ближний бой",{"Здоровье":800.0,"Броня":3.0,"Дальность атаки":128.0,"Скорость":270.0,"Опыт":95.0,"Уровень":5.0,"Мана":400.0,"Сопротивление магии (%)":50.0,"Урон атаки":[32.0,34.0],"Золото":[38.0,44.0]},["Seal of Disapproval Aura"],"",null],["tadpole","Головастик","Pollywog","flood","Затопленные лагеря","Обе стороны","Ближний бой",{"Здоровье":400.0,"Броня":1.0,"Дальность атаки":100.0,"Скорость":270.0,"Опыт":30.0,"Уровень":2.0,"Мана":200.0,"Урон атаки":[19.0,21.0],"Золото":[17.0,19.0]},["Riverborn Aura"],"",null],["froglet","Болотная лягушка","Boglet","flood","Затопленные лагеря","Обе стороны","Ближний бой",{"Здоровье":700.0,"Броня":2.0,"Дальность атаки":100.0,"Скорость":290.0,"Опыт":42.0,"Уровень":4.0,"Мана":300.0,"Урон атаки":[22.0,24.0],"Золото":[25.0,29.0]},["Arm of the Deep","Riverborn Aura"],"",null],["grown-frog","Квакун","Croaker","flood","Затопленные лагеря","Обе стороны","Ближний бой",{"Здоровье":900.0,"Броня":3.0,"Дальность атаки":100.0,"Скорость":300.0,"Опыт":55.0,"Уровень":4.0,"Мана":350.0,"Урон атаки":[41.0,46.0],"Золото":[37.0,41.0]},["Tendrils of the Deep","Riverborn Aura"],"",null],["ancient-frog","Древний квакун","Ancient Croaker","flood","Затопленные лагеря","Обе стороны","Ближний бой",{"Здоровье":1250.0,"Броня":5.0,"Дальность атаки":100.0,"Скорость":300.0,"Опыт":104.0,"Уровень":5.0,"Мана":450.0,"Сопротивление магии (%)":30.0,"Урон атаки":[60.0,64.0],"Золото":[53.0,56.0]},["Congregations of the Deep","Riverborn Aura"],"",null],["froglet-mage","Ученик болотного мага","Marshmage Apprentice","flood","Затопленные лагеря","Обе стороны","Дальний бой",{"Здоровье":700.0,"Броня":2.0,"Дальность атаки":250.0,"Скорость":290.0,"Опыт":42.0,"Уровень":4.0,"Мана":300.0,"Урон атаки":[24.0,27.0],"Золото":[25.0,29.0]},["Water Bubble (Small)","Riverborn Aura"],"",null],["grown-frog-mage","Болотный маг","Marshmage","flood","Затопленные лагеря","Обе стороны","Дальний бой",{"Здоровье":900.0,"Броня":3.0,"Дальность атаки":250.0,"Скорость":300.0,"Опыт":55.0,"Уровень":4.0,"Мана":350.0,"Урон атаки":[40.0,45.0],"Золото":[37.0,41.0]},["Water Bubble (Medium)","Riverborn Aura"],"",null],["ancient-frog-mage","Древний болотный маг","Ancient Marshmage","flood","Затопленные лагеря","Обе стороны","Дальний бой",{"Здоровье":1250.0,"Броня":5.0,"Дальность атаки":500.0,"Скорость":300.0,"Опыт":104.0,"Уровень":5.0,"Мана":450.0,"Сопротивление магии (%)":30.0,"Урон атаки":[58.0,62.0],"Золото":[53.0,56.0]},["Water Bubble (Large)","Riverborn Aura"],"",null]];
(()=>{
"use strict";
const Activity=window.DOTA_GUIDE_ACTIVITY;
const section=document.getElementById("creep-page"),list=document.getElementById("creep-results"),find=document.getElementById("creep-search"),tabs=document.getElementById("creep-filters"),status=document.getElementById("creep-count");
if(!section||!list)return;
const {lang,isEnglish:english,t}=window.DOTA_LOCALE;
const locale=window.DOTA_CREEPS_EN;
const kinds={lane:t("Линейные","Lane Creeps"),small:t("Малые лагеря","Small Camps"),medium:t("Средние лагеря","Medium Camps"),large:t("Большие лагеря","Large Camps"),ancient:t("Древние","Ancients"),flood:t("Затопленные лагеря","Flooded Camps")};
const localized=row=>english?(locale?.rows?.[row[0]]||row):row;
const K=ru=>english?(locale?.labels?.[ru]||ru):ru;
const blurb={
 lane:t("Крипы обеих команд идут по линиям волнами. Базовые параметры Radiant и Dire одинаковы.","Both teams' creeps march down the lanes in waves. Radiant and Dire share the same base stats."),
 small:t("Эти нейтралы обитают в малых лагерях. Состав лагерей зависит от стороны карты.","These neutral creeps spawn in small camps. Camp lineups depend on the side of the map."),
 medium:t("Эти нейтралы обитают в средних лагерях. У Radiant и Dire разные наборы лагерей.","These neutral creeps spawn in medium camps. Radiant and Dire have different camp lineups."),
 large:t("Эти нейтралы обитают в больших лагерях. У Радиант и Дайр разные наборы лагерей.","These neutral creeps spawn in large camps. Radiant and Dire have different camp lineups."),
 ancient:t("Древние нейтралы могут появляться по обе стороны карты.","Ancient neutral creeps can spawn on either side of the map."),
 flood:t("В затопленных лагерях обитают амфибии. По ходу матча их состав меняется.","Flooded camps are home to amphibious creeps. Their lineups change as the match progresses.")
};
const lookup=new Map(CREEPS.map(row=>[row[0],row]));
const el=(tag,cls,value)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(value!=null)a.textContent=value;return a;};
const norm=s=>s.toLocaleLowerCase("ru").replace(/ё/g,"е").trim();
const nf=new Intl.NumberFormat(lang,{maximumFractionDigits:2});
const fmt=v=>Array.isArray(v)?(v[0]===v[1]?nf.format(v[0]):nf.format(v[0])+"–"+nf.format(v[1])):nf.format(v);
const routeName=slug=>"#creep-"+slug;
const dataLabel=(stats,id)=>fmt(stats[K(id)]??stats[id]);
let type=["lane","neutral"].includes(Activity.selection("type"))?Activity.selection("type"):"", active="",ready=false,last=null;
const iconPaths={
 lane:"M6 4l12 12m0-12L6 16m0-2l4 4m4-4l4 4M5 19l2 2m10-2l2 2",
 small:"M5 17c0-6 4-10 14-12-1 9-5 14-11 13m-4 3l10-10",
 medium:"M4 20l5-13 3 5 4-8 4 16H4zm2-6h12",
 large:"M4 20l6-14 3 6 3-8 4 16H4zm3-6h4m4 0h3",
 ancient:"M12 3l7 5v8l-7 5-7-5V8l7-5zm0 0v18m-7-13l7 4 7-4",
 flood:"M3 9c3 0 3-3 6-3s3 3 6 3 3-3 6-3M3 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3"
};
function icon(kind){
 const box=el("span","creep-icon creep-icon--"+kind);box.setAttribute("aria-hidden","true");
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
 svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","1.7");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");
 const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d",iconPaths[kind]);svg.append(path);box.append(svg);return box;
}
function makeCard(record){
 const [id,name,en,kind,camp,side,attack,stats]=record;
 const a=el("a","creep-card");a.href=Activity.href(routeName(id));
 const copy=el("span","creep-card-copy");
 copy.append(el("b","",name),el("small","",kind==="lane"?(english?camp+" · "+side:en):camp+" · "+side),el("small","creep-card-stats",dataLabel(stats,"Здоровье")+t(" ОЗ · "," HP · ")+dataLabel(stats,"Золото")+t(" золота"," gold")));
 const arrow=el("span","creep-arrow","›");arrow.setAttribute("aria-hidden","true");a.append(icon(kind),copy,arrow);return a;
}
function render(){
 const q=norm(find.value),frag=document.createDocumentFragment();let count=0;
 for(const [kind,name] of Object.entries(kinds)){
  if(active&&kind!==active||type==="lane"&&kind!=="lane"||type==="neutral"&&kind==="lane")continue;
  const rows=CREEPS.filter(r=>r[3]===kind&&(!q||norm([r[1],r[2],r[4],r[5],localized(r)[1],localized(r)[4],localized(r)[5]].join(" ")).includes(q)));
  if(!rows.length)continue;
  count+=rows.length;
  const part=el("section","item-subgroup"),h=el("h3","item-group-title",name);
  h.append(el("span","item-group-count",rows.length));part.append(h,el("p","creep-guide-note",blurb[kind]));
  const grid=el("div","creep-grid");grid.append(...rows.map(r=>makeCard(localized(r))));part.append(grid);frag.append(part);
 }
 list.replaceChildren(frag);
 if(!count)list.append(el("p","item-empty",t("Крипы не найдены. Проверь название или выбери другой лагерь.","No creeps found. Check the name or try a different camp.")));
 status.textContent=(q?t("Найдено: ","Found: "):t("В разделе: ","In this section: "))+count;
}
function filters(){
 const primary=document.getElementById("creep-types");
 primary.replaceChildren();tabs.replaceChildren();
 const button=(parent,label,on,apply)=>{
  const b=el("button","item-chip",label);b.type="button";b.setAttribute("aria-pressed",String(on));
  b.onclick=apply;parent.append(b);return b;
 };
 const groups=[["",t("Все","All")],["lane",t("Линия","Lane")],["neutral",t("Нейтральные","Neutral")]];
 for(const [key,label] of groups)button(primary,label,key===type,()=>{
  type=key;active="";Activity.setSelection("type",key);filters();render();
  [...primary.children][groups.findIndex(x=>x[0]===key)].focus({preventScroll:true});
 });
 tabs.hidden=type!=="neutral";
 if(type==="neutral") for(const [key,label] of [["",t("Все лагеря","All camps")],...Object.entries(kinds).filter(([id])=>id!=="lane")]){
  let chip;chip=button(tabs,label,key===active,()=>{
   active=key;for(const b of tabs.children)b.setAttribute("aria-pressed",String(b===chip));render();
  });
 }
}
function info(label,stats){
 const s=el("section","part");s.append(el("h2","",label));
 const dl=el("dl","numbers");
 for(const key of ["Здоровье","Мана","Урон атаки","Броня","Сопротивление магии (%)","Дальность атаки","Скорость","Золото","Опыт","Уровень"]){
  const value=stats[K(key)]??stats[key];if(value==null)continue;
  const d=el("div");d.append(el("dt","",K(key)),el("dd","",fmt(value)));dl.append(d);
 }
 s.append(dl);return s;
}
function show(record){
 const back=el("a","back",t("← Все крипы","← All creeps"));back.href=Activity.catalogUp("#creeps",{type:record?.[3]==="lane"?"lane":record?"neutral":""});
 const h=el("h1","",record?.[1]||t("Крип не найден","Creep not found"));h.id="creep-page-title";h.tabIndex=-1;
 section.replaceChildren(back);
 if(record){
  const [id,name,en,kind,camp,side,attack,stats,skills,note,upgrade]=record;
  const hero=el("div","creep-header"),copy=el("div");
  copy.append(el("p","eyebrow",kinds[kind]+" · "+side),h,el("p","creep-en",english?attack:en+" · "+attack),el("span","badge",camp));
  hero.append(copy,icon(kind));section.append(hero);
  if(note)section.append(el("p","creep-intro",note));
  section.append(info(t("Базовые характеристики","Base Stats"),stats));
  if(skills.length){
   const s=el("section","part");const ul=el("ul","creep-skills");
   ul.append(...skills.map(name=>el("li","",name)));s.append(el("h2","",t("Способности","Abilities")),ul);section.append(s);
  }
  if(upgrade){
   const s=info(t("После уничтожения казарм","After Barracks Are Destroyed"),upgrade);
   if(kind==="lane"&&id!=="siege")s.append(el("p","creep-guide-note",t("Базовые значения усиленной и мега-версии этого крипа в игровых файлах совпадают.","The upgraded and mega versions of this creep share the same base stats in the game files.")));
   section.append(s);
  }
  section.append(el("p","catalog-source",t("Указаны базовые значения из игровых файлов. С течением матча характеристики и награда могут меняться.","These are base values from the game files. Stats and bounties can change during a match.")));
 }else{section.append(h,el("p","intro",t("Вернись к списку, чтобы найти нужного крипа.","Return to the list to find a creep.")));}
 document.body.classList.add("creep-view-open");section.hidden=false;
 document.title=h.textContent+t(" · Справочник Dota 2"," · Dota 2 Guide");
 h.focus({preventScroll:true});window.scrollTo(0,0);
}
function route(){
 const hash=Activity.route();
 if(hash.startsWith("#creep-")){show(lookup.get(hash.slice(7))?localized(lookup.get(hash.slice(7))):undefined);return;}
 section.hidden=true;document.body.classList.remove("creep-view-open");
 if(hash!=="#creeps")return;
 document.title=t("Крипы · Справочник Dota 2","Creeps · Dota 2 Guide");
 if(!ready){ready=true;filters();render();}
 if(last){const prev=last;last=null;requestAnimationFrame(()=>{
  if(Activity.route()!=="#creeps")return;
  if(prev.link.isConnected)prev.link.focus({preventScroll:true});window.scrollTo(0,prev.y);
 });}
}
find.addEventListener("input",render);
list.addEventListener("click",ev=>{
 const a=ev.target.closest(".creep-card");
 if(a&&ev.button===0&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey) last={link:a,y:window.scrollY};
});
window.addEventListener("hashchange",route);route();
})();

})();
