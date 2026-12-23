// ===========================================
// Академия Эфира — актуальный сценарий курсовой работы
// Перенос в DSL преподавательского движка.
// Условные варианты проверяются в сценах-переходах;
// числовые коды используются вместо строковых значений.
// ===========================================

window.STORY_TEXT = `

[meta]
title="Академия Эфира"
projectId=academy-ether-final
lang=ru
startScene=sc01_road
mode=debug
window=vertical
blurBackground=true
transition=fade
transitionMs=180
aboutEnabled=true
aboutTitle="Об игре"
aboutText="Академия Эфира — нелинейная визуальная новелла о принятии себя, доверии и магическом равновесии.[br][br]Сценарий: курсовая работа."

[bg]
# Вертикальные фоны 10:16, 1200 × 1920.
academy_dead_park file=assets/backgrounds/academy_dead_park_center.webp focusx=0.500
academy_dead_park_left file=assets/backgrounds/academy_dead_park_left.webp focusx=0.500
academy_dead_park_right file=assets/backgrounds/academy_dead_park_right.webp focusx=0.500
academy_exit_corridor file=assets/backgrounds/academy_exit_corridor_center.webp focusx=0.500
academy_exit_corridor_left file=assets/backgrounds/academy_exit_corridor_left.webp focusx=0.500
academy_exit_corridor_right file=assets/backgrounds/academy_exit_corridor_right.webp focusx=0.500
academy_exterior file=assets/backgrounds/academy_exterior.webp focusx=0.500
academy_library file=assets/backgrounds/academy_library_center.webp focusx=0.500
academy_library_left file=assets/backgrounds/academy_library_left.webp focusx=0.500
academy_library_right file=assets/backgrounds/academy_library_right.webp focusx=0.500
academy_main_hall file=assets/backgrounds/academy_main_hall.webp focusx=0.500
academy_water_canals file=assets/backgrounds/academy_water_canals.webp focusx=0.500
carriage_to_academy file=assets/backgrounds/carriage_to_academy.webp focusx=0.500
central_tower_crystal_chamber file=assets/backgrounds/central_tower_crystal_chamber_center.webp focusx=0.500
central_tower_crystal_chamber_left file=assets/backgrounds/central_tower_crystal_chamber_left.webp focusx=0.500
central_tower_crystal_chamber_right file=assets/backgrounds/central_tower_crystal_chamber_right.webp focusx=0.500
central_tower_service_gate file=assets/backgrounds/central_tower_service_gate_center.webp focusx=0.500
central_tower_service_gate_left file=assets/backgrounds/central_tower_service_gate_left.webp focusx=0.500
central_tower_service_gate_right file=assets/backgrounds/central_tower_service_gate_right.webp focusx=0.500
dean_hidden_passage file=assets/backgrounds/dean_hidden_passage.webp focusx=0.500
dean_secret_room file=assets/backgrounds/dean_secret_room.webp focusx=0.500
dream_corridor file=assets/backgrounds/dream_corridor.webp focusx=0.500
dream_corridor_trap file=assets/backgrounds/dream_corridor_trap_center.webp focusx=0.500
dream_corridor_trap_left file=assets/backgrounds/dream_corridor_trap_left.webp focusx=0.500
dream_corridor_trap_right file=assets/backgrounds/dream_corridor_trap_right.webp focusx=0.500
ether_common_room file=assets/backgrounds/ether_common_room_center.webp focusx=0.500
ether_common_room_left file=assets/backgrounds/ether_common_room_left.webp focusx=0.500
ether_common_room_right file=assets/backgrounds/ether_common_room_right.webp focusx=0.500
ether_investigation_room file=assets/backgrounds/ether_investigation_room_center.webp focusx=0.500
ether_investigation_room_left file=assets/backgrounds/ether_investigation_room_left.webp focusx=0.500
ether_investigation_room_right file=assets/backgrounds/ether_investigation_room_right.webp focusx=0.500
ether_observatory_exterior file=assets/backgrounds/ether_observatory_exterior.webp focusx=0.500
ether_practice_room file=assets/backgrounds/ether_practice_room.webp focusx=0.500
exam_hall file=assets/backgrounds/exam_hall_center.webp focusx=0.500
exam_hall_left file=assets/backgrounds/exam_hall_left.webp focusx=0.500
exam_hall_right file=assets/backgrounds/exam_hall_right.webp focusx=0.500
holt_office file=assets/backgrounds/holt_office_center.webp focusx=0.500
holt_office_left file=assets/backgrounds/holt_office_left.webp focusx=0.500
holt_office_right file=assets/backgrounds/holt_office_right.webp focusx=0.500
kane_office file=assets/backgrounds/kane_office.webp focusx=0.500
library_forbidden_door file=assets/backgrounds/library_forbidden_door.webp focusx=0.500
library_restricted_archive file=assets/backgrounds/library_restricted_archive.webp focusx=0.500
library_service_staircase file=assets/backgrounds/library_service_staircase.webp focusx=0.500
locked_stairs_corridor file=assets/backgrounds/locked_stairs_corridor.webp focusx=0.500
locked_stairs_corridor_closed file=assets/backgrounds/locked_stairs_corridor_closed.webp focusx=0.500
lucid_dream_training file=assets/backgrounds/lucid_dream_training.webp focusx=0.500
lyra_dream_room file=assets/backgrounds/lyra_dream_room.webp focusx=0.500
mark_emotion_room file=assets/backgrounds/mark_emotion_room.webp focusx=0.500
nika_probability_room file=assets/backgrounds/nika_probability_room.webp focusx=0.500
tom_room file=assets/backgrounds/tom_room.webp focusx=0.500
underground_pendulum_chamber file=assets/backgrounds/underground_pendulum_chamber_center.webp focusx=0.500
underground_pendulum_chamber_left file=assets/backgrounds/underground_pendulum_chamber_left.webp focusx=0.500
underground_pendulum_chamber_right file=assets/backgrounds/underground_pendulum_chamber_right.webp focusx=0.500
underground_water_passage file=assets/backgrounds/underground_water_passage.webp focusx=0.500
veld_classroom file=assets/backgrounds/veld_classroom_center.webp focusx=0.500
veld_classroom_left file=assets/backgrounds/veld_classroom_left.webp focusx=0.500
veld_classroom_right file=assets/backgrounds/veld_classroom_right.webp focusx=0.500
act3_tower_service_corridor file=assets/backgrounds/act3_tower_service_corridor.webp focusx=0.500
act3_tower_rune_lock file=assets/backgrounds/act3_tower_rune_lock.webp focusx=0.500
act3_tower_final_barrier file=assets/backgrounds/act3_tower_final_barrier.webp focusx=0.500
act3_elemental_diversion_hall file=assets/backgrounds/act3_elemental_diversion_hall_center.webp focusx=0.500
act3_elemental_diversion_hall_left file=assets/backgrounds/act3_elemental_diversion_hall_left.webp focusx=0.500
act3_elemental_diversion_hall_right file=assets/backgrounds/act3_elemental_diversion_hall_right.webp focusx=0.500
act3_ending_common file=assets/backgrounds/act3_ending_common.webp focusx=0.500
act3_ending_spark file=assets/backgrounds/act3_ending_spark.webp focusx=0.500
act3_ending_guardian file=assets/backgrounds/act3_ending_guardian_center.webp focusx=0.500
act3_ending_guardian_left file=assets/backgrounds/act3_ending_guardian_left.webp focusx=0.500
act3_ending_guardian_right file=assets/backgrounds/act3_ending_guardian_right.webp focusx=0.500
act3_ending_quiet file=assets/backgrounds/act3_ending_quiet.webp focusx=0.500
act3_ending_grey file=assets/backgrounds/act3_ending_grey.webp focusx=0.500

# Постановочные иллюстрации V6
academy_water_canals_cg file=assets/backgrounds/academy_water_canals_cg.webp focusx=0.500
central_tower_crystal_chamber_cg file=assets/backgrounds/central_tower_crystal_chamber_cg.webp focusx=0.500
ether_investigation_room_cg file=assets/backgrounds/ether_investigation_room_cg.webp focusx=0.500
holt_office_cg file=assets/backgrounds/holt_office_cg.webp focusx=0.500
mark_emotion_room_cg file=assets/backgrounds/mark_emotion_room_cg.webp focusx=0.500
nika_probability_room_cg file=assets/backgrounds/nika_probability_room_cg.webp focusx=0.500
veld_classroom_cg file=assets/backgrounds/veld_classroom_cg.webp focusx=0.500

[char]
tom name="Том" color=#9B8FCF
lira name="Лира" color=#FF8FB1
mark name="Марк" color=#6FA8DC
nika name="Ника" color=#A8D08D
veld name="Профессор Вельд" color=#C9A227
holt name="Директор Холт" color=#8B0000
alex name="Алекс" color=#E06666
mira name="Мира" color=#76A5AF
kane name="Магистр Кейн" color=#674EA7
grey name="Серый" color=#666666
ren name="Рен" color=#8E7CC3
elian name="Элиан Вейр" color=#B7A67A
student name="Студент" color=#FFFFFF
librarian name="Библиотекарь" color=#CCCCCC


# Спрайты и индивидуальная привязка к нижней границе экрана.
alex emotion=angry file=assets/characters/alex/alex_angry.webp pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
alex emotion=confident file=assets/characters/alex/alex_confident.webp pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex emotion=neutral file=assets/characters/alex/alex_neutral.webp pos=center focusx=0.502302 focusy=0.371358 scale=0.742715
alex emotion=sincere file=assets/characters/alex/alex_sincere.webp pos=center focusx=0.494936 focusy=0.371872 scale=0.743745
alex emotion=worried file=assets/characters/alex/alex_worried.webp pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
elian emotion=calm file=assets/characters/elian/elian_calm.webp pos=center focusx=0.501381 focusy=0.372130 scale=0.744260
elian emotion=hopeful file=assets/characters/elian/elian_hopeful.webp pos=center focusx=0.504604 focusy=0.371101 scale=0.742202
elian emotion=pained file=assets/characters/elian/elian_pained.webp pos=center focusx=0.505525 focusy=0.371872 scale=0.743745
elian emotion=warning file=assets/characters/elian/elian_warning.webp pos=center focusx=0.500921 focusy=0.371101 scale=0.742202
grey emotion=aggressive file=assets/characters/grey/grey_aggressive.webp pos=center focusx=0.500000 focusy=0.251038 scale=0.502075
grey emotion=defeated file=assets/characters/grey/grey_defeated.webp pos=center focusx=0.552415 focusy=0.279968 scale=0.559936
grey emotion=mocking file=assets/characters/grey/grey_mocking.webp pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
grey emotion=neutral file=assets/characters/grey/grey_neutral.webp pos=center focusx=0.505003 focusy=0.377519 scale=0.755038
grey emotion=threatening file=assets/characters/grey/grey_threatening.webp pos=center focusx=0.498681 focusy=0.334665 scale=0.669329
grey emotion=weakened file=assets/characters/grey/grey_weakened.webp pos=center focusx=0.503849 focusy=0.370251 scale=0.741850
holt emotion=angry file=assets/characters/holt/holt_angry.webp pos=center focusx=0.500000 focusy=0.370588 scale=0.741176
holt emotion=neutral file=assets/characters/holt/holt_neutral.webp pos=center focusx=0.500386 focusy=0.371811 scale=0.743623
holt emotion=remorseful file=assets/characters/holt/holt_remorseful.webp pos=center focusx=0.500455 focusy=0.372937 scale=0.745874
holt emotion=thoughtful file=assets/characters/holt/holt_thoughtful.webp pos=center focusx=0.500921 focusy=0.372130 scale=0.744260
kane emotion=angry file=assets/characters/kane/kane_angry.webp pos=center focusx=0.532774 focusy=0.370588 scale=0.741176
kane emotion=defeated file=assets/characters/kane/kane_defeated.webp pos=center focusx=0.503337 focusy=0.371828 scale=0.743657
kane emotion=neutral file=assets/characters/kane/kane_neutral.webp pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
kane emotion=persuasive file=assets/characters/kane/kane_persuasive.webp pos=center focusx=0.491660 focusy=0.372006 scale=0.744012
kane emotion=remorseful file=assets/characters/kane/kane_remorseful.webp pos=center focusx=0.505004 focusy=0.372862 scale=0.745724
kane emotion=scared file=assets/characters/kane/kane_scared.webp pos=center focusx=0.500000 focusy=0.372006 scale=0.744012
lira emotion=dream_focus file=assets/characters/lira/lira_dream_focus.webp pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira emotion=happy file=assets/characters/lira/lira_happy.webp pos=center focusx=0.540977 focusy=0.372591 scale=0.745183
lira emotion=neutral file=assets/characters/lira/lira_neutral.webp pos=center focusx=0.491071 focusy=0.375235 scale=0.750470
lira emotion=playful file=assets/characters/lira/lira_playful.webp pos=center focusx=0.536206 focusy=0.374167 scale=0.748334
lira emotion=sad file=assets/characters/lira/lira_sad.webp pos=center focusx=0.496763 focusy=0.375043 scale=0.750087
lira emotion=scared file=assets/characters/lira/lira_scared.webp pos=center focusx=0.500294 focusy=0.374634 scale=0.749268
lira emotion=supportive file=assets/characters/lira/lira_supportive.webp pos=center focusx=0.491071 focusy=0.375235 scale=0.750470
mark emotion=emotion_focus file=assets/characters/mark/mark_emotion_focus.webp pos=center focusx=0.508138 focusy=0.372042 scale=0.744083
mark emotion=neutral file=assets/characters/mark/mark_neutral.webp pos=center focusx=0.533203 focusy=0.371313 scale=0.742627
mark emotion=protective_anger file=assets/characters/mark/mark_protective_anger.webp pos=center focusx=0.493164 focusy=0.345069 scale=0.690139
mark emotion=remorse file=assets/characters/mark/mark_remorse.webp pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark emotion=sarcastic file=assets/characters/mark/mark_sarcastic.webp pos=center focusx=0.511719 focusy=0.370588 scale=0.741176
mark emotion=serious file=assets/characters/mark/mark_serious.webp pos=center focusx=0.519531 focusy=0.372407 scale=0.744813
mark emotion=warm_smile file=assets/characters/mark/mark_warm_smile.webp pos=center focusx=0.524414 focusy=0.370588 scale=0.741176
mark emotion=worry file=assets/characters/mark/mark_worry.webp pos=center focusx=0.523438 focusy=0.370588 scale=0.741176
mira emotion=alarmed file=assets/characters/mira/mira_alarmed.webp pos=center focusx=0.457643 focusy=0.372647 scale=0.745294
mira emotion=defiant file=assets/characters/mira/mira_defiant.webp pos=center focusx=0.499023 focusy=0.373261 scale=0.746523
mira emotion=neutral file=assets/characters/mira/mira_neutral.webp pos=center focusx=0.482965 focusy=0.371872 scale=0.743745
mira emotion=relieved file=assets/characters/mira/mira_relieved.webp pos=center focusx=0.457643 focusy=0.370844 scale=0.741689
mira emotion=thoughtful file=assets/characters/mira/mira_thoughtful.webp pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
nika emotion=hopeful file=assets/characters/nika/nika_hopeful.webp pos=center focusx=0.503223 focusy=0.373425 scale=0.746850
nika emotion=neutral file=assets/characters/nika/nika_neutral.webp pos=center focusx=0.502302 focusy=0.373685 scale=0.747370
nika emotion=overwhelmed file=assets/characters/nika/nika_overwhelmed.webp pos=center focusx=0.511971 focusy=0.373425 scale=0.746850
nika emotion=resolute file=assets/characters/nika/nika_resolute.webp pos=center focusx=0.520258 focusy=0.372388 scale=0.744777
nika emotion=thoughtful file=assets/characters/nika/nika_thoughtful.webp pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
ren emotion=alarmed file=assets/characters/ren/ren_alarmed.webp pos=center focusx=0.500000 focusy=0.374997 scale=0.749994
ren emotion=determined file=assets/characters/ren/ren_determined.webp pos=center focusx=0.512408 focusy=0.371874 scale=0.743748
ren emotion=grateful file=assets/characters/ren/ren_grateful.webp pos=center focusx=0.501840 focusy=0.373429 scale=0.746858
ren emotion=nervous file=assets/characters/ren/ren_nervous.webp pos=center focusx=0.494020 focusy=0.373167 scale=0.746334
ren emotion=neutral file=assets/characters/ren/ren_neutral.webp pos=center focusx=0.508740 focusy=0.372391 scale=0.744782
veld emotion=concerned file=assets/characters/veld/veld_concerned.webp pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
veld emotion=fascinated file=assets/characters/veld/veld_fascinated.webp pos=center focusx=0.576408 focusy=0.308304 scale=0.616609
veld emotion=focused file=assets/characters/veld/veld_focused.webp pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
veld emotion=fullbody file=assets/characters/veld/veld_fullbody.webp pos=center focusx=0.500000 focusy=0.461280 scale=0.942710
veld emotion=guilty file=assets/characters/veld/veld_guilty.webp pos=center focusx=0.496076 focusy=0.353546 scale=0.707093
veld emotion=happy file=assets/characters/veld/veld_happy.webp pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
veld emotion=neutral file=assets/characters/veld/veld_neutral.webp pos=center focusx=0.508779 focusy=0.373389 scale=0.746777
veld emotion=reassuring file=assets/characters/veld/veld_reassuring.webp pos=center focusx=0.499706 focusy=0.372600 scale=0.745200
veld emotion=side file=assets/characters/veld/veld_side.webp pos=center focusx=0.507130 focusy=0.373251 scale=0.746501
veld emotion=very_serious file=assets/characters/veld/veld_very_serious.webp pos=center focusx=0.491221 focusy=0.371828 scale=0.743655

[var]
# Отношения и доверие
rel_lira = 0
rel_mark = 0
rel_nika = 0
rel_mira = 0
rel_alex = 0
rel_ren = 0
trust_holt = 0
trust_veld = 0


# Выборы первого акта, которые продолжают влиять на последующие главы
first_bond = 0
tour_route = 0
lesson_topic = 0
practice_style = 0
shared_dream = 0
entry_method = 0

# Порядок событий первого дня; при первом Эхе сбрасывается.
a1_lesson_done = 0
a1_hall_done = 0

# Развитие Тома
resonance_control = 0
self_acceptance = 0
echo_strain = 0
skill_dream = 0
skill_emotion = 0
skill_probability = 0

# Улики
clue_ren = 0
clue_test = 0
clue_dean = 0
clue_dean_timeline = 0
clue_holt = 0
dean_known = 0
mira_met = 0
kane_met = 0
clue_grey = 0
clue_lira = 0
clue_mark = 0
clue_book = 0
clue_kane = 0
clue_siphon = 0
clue_mira = 0
clue_veld = 0
clue_artifact = 0
diary_taken = 0
evidence_veld = 0
signal_frequency_known = 0
ren_trace_found = 0

# Сюжетные флаги и маршруты
honesty = 0
holt_question = 0
basement_trace = 0
floor_ring_found = 0
stairs_found = 0
probability_map_found = 0
kane_suspicion = 0
alex_incident = 0
alex_spoke = 0
old_bond = 0
old_tour = 0
old_first = 0
archive_way = 0
old_archive = 0
team_way = 0
old_team = 0
old_plan = 0
echo1_used = 0
echo2_used = 0
echo3_used = 0
dean_echo_found = 0
artifact_taken = 0
route_mira = 0
route_patch = 0
route_kane = 0
route_count = 0
proof_strength = 0
evidence_count = 0
team_all = 0
team_ready = 0
solo_route = 0
solo_attack = 0
selected_ally = 0
ally_count = 0
plan = 0
alert = 0
quiet_entry = 0
holt_key = 0
kane_understood = 0
kane_offer = 0
kane_redeemed = 0
dean_saved = 0
self_sacrifice = 0
core_sealed = 0
ending_choice = 0

# Технические переменные контрольных точек. Они нужны для ручного отката Эха.
a1_ready = 0
a1_clue_dean = 0
a1_trust_holt = 0
a1_self_acceptance = 0
a1_resonance_control = 0
a1_rel_ren = 0
a1_clue_ren = 0
a1_clue_holt = 0
a1_floor_ring_found = 0
a1_basement_trace = 0
a1_stairs_found = 0
a1_probability_map_found = 0
a1_ren_trace_found = 0
a2_ready = 0
a2_clue_dean = 0
a2_clue_dean_timeline = 0
a2_clue_kane = 0
a2_clue_ren = 0
a2_rel_nika = 0
a2_rel_mira = 0
a2_rel_alex = 0
a2_rel_ren = 0
a2_clue_veld = 0
a2_evidence_veld = 0
a2_mira_met = 0
a2_clue_book = 0
a2_clue_siphon = 0
a2_clue_mira = 0
a2_rel_lira = 0
a2_rel_mark = 0
a2_resonance_control = 0
a2_proof_strength = 0
a3_ready = 0
a3_rel_lira = 0
a3_rel_mark = 0
a3_rel_nika = 0
a3_rel_mira = 0
a3_rel_alex = 0
a3_rel_ren = 0
a3_trust_holt = 0
a3_team_all = 0
a3_kane_understood = 0
a3_kane_offer = 0
a3_kane_redeemed = 0
a3_resonance_control = 0
a3_clue_kane = 0
a3_clue_siphon = 0
a3_clue_holt = 0
a3_proof_strength = 0
a3_dean_echo_found = 0

[scene]
# ============================================================
# АКТ I. ЧЁРНЫЙ КОНВЕРТ
# ============================================================

# sc01_road
scene sc01_road
bg carriage_to_academy
hide all
"Утром дилижанс поднимается к академии «Кристалл Стихий». За окном четыре башни обступают центральный шпиль. В руках у меня чёрный конверт с печатью пустого круга — приглашение на испытание. Все здесь владеют стихиями, а я не могу зажечь даже искру."
"Напротив сидит худой веснушчатый первокурсник, который без конца теребит рукав."
show ren nervous pos=center focusx=0.494020 focusy=0.373167 scale=0.746334
ren: "Я Рен. Ты тоже на испытание?"
menu
choice "Признаться, что мне тоже страшно"
  hide all
  set rel_ren = rel_ren + 1
  set clue_ren = 1
  hide all
  tom: "Я тоже боюсь провалиться. Только заранее сдаваться не хочу."
  show ren grateful pos=center focusx=0.501840 focusy=0.373429 scale=0.746858
  ren: "У меня рядом с защитными печатями всё гаснет. Значит, я не один такой."
  goto sc01b
choice "Разрядить обстановку шуткой"
  show ren grateful pos=center focusx=0.501840 focusy=0.373429 scale=0.746858
  tom: "Если нас выгонят, откроем магическую школу для белок."
  "Рен усмехается, но снова стискивает ремень сумки. Мы ещё чужие друг другу."
  hide all
  bg academy_exterior
  hide all
  "У ворот мы выходим из дилижанса. Рен торопится к регистрации, и я следую за ним."
  goto sc02a
choice "Расспросить о его странной магии"
  hide all
  set clue_ren = 1
  set rel_ren = rel_ren + 1
  show ren neutral pos=center focusx=0.508740 focusy=0.372500 scale=0.745000
  ren: "Я прохожу мимо печатей — и они отключаются. Все думают, будто я нарочно."
  tom: "Похоже, нам обоим придётся доказать, что мы не ошибка."
  goto sc01b
end

# sc01_arrival_choice
scene sc01b
bg academy_exterior
hide all
"У ворот Рен замечает защитную печать у входа. До начала испытания ещё есть несколько минут."
menu
choice "Подойти к печати вместе с Реном"
  hide all
  set ren_trace_found = 1
  set rel_ren = rel_ren + 1
  bg academy_exit_corridor_right
  show ren alarmed pos=right focusx=0.585226 focusy=0.373000 scale=0.746000
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу. Раньше я думал, что это из-за меня."
  "Я запоминаю след. Нужно успеть на испытание."
  goto sc02a
choice "Не задерживаться и идти на испытание"
  goto sc02a
end

# sc02_test
scene sc02a
hide all
bg exam_hall
"После регистрации начинается испытание. Кандидаты по очереди зажигают пламя. Когда наступает моя очередь, вместо искры появляется туман: он связывает чужие огни серебряными нитями. Все вспыхивают разом, центральный кристалл на миг темнеет."
bg exam_hall_left
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Остановитесь. Что вы только что сделали?"
bg exam_hall_right
show veld fascinated pos=right focusx=0.636000 focusy=0.311000 scale=0.462000
veld: "Это не провал. Это резонанс."
menu
choice "Честно сказать, что я не управлял эффектом"
  hide all
  set honesty = 1
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  bg exam_hall
  hide all
  tom: "Я не управлял этим. Даже не понял, что сделал. Но готов разобраться."
  bg exam_hall_left
  show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
  holt: "Честный ответ. Не самый спокойный, зато полезный."
choice "Скрыть растерянность и назвать это ошибкой"
  hide all
  bg exam_hall_left
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  "Я пытаюсь убедить директора, что это случайная ошибка."
  holt: "Отговорки не делают нестабильную магию безопаснее."
  "Вельд смотрит на серебряные нити. Его молчание тревожит сильнее замечания директора."
choice "Попытаться повторить резонанс"
  hide all
  set resonance_control = resonance_control + 1
  bg exam_hall
  hide all
  "Я пробую снова: улавливаю ритм чужих заклинаний. Пламя гаснет и вновь загорается — на секунду поток подчиняется мне."
  bg exam_hall_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты перенаправляешь энергию, не создавая её. Запомни это."
end
goto sc02b

# sc02_wait
scene sc02b
if ren_trace_found == 1 -> sc03a
if clue_ren == 0 -> sc03a
bg academy_exit_corridor
hide all
"Пока преподаватели обсуждают результаты, я замечаю Рена у входа."
menu
choice "Сверить увиденное на испытании с рассказом Рена"
  hide all
  set ren_trace_found = 1
  set rel_ren = rel_ren + 1
  bg academy_exit_corridor_right
  show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
  ren: "Смотри, у печати серебряная пыль. Она тянется к центральному корпусу, а не ко мне."
  "Запоминаю след и возвращаюсь ждать решения преподавателей."
  goto sc03a
choice "Дождаться вызова к директору"
  goto sc03a
end

# sc03_council
scene sc03a
hide all
bg holt_office_cg
"После испытания преподаватели обсуждают результаты; к полудню меня вызывают в кабинет Холта, где уже находится Вельд. За окнами видны башни Игниса, Аквы, Терры и Вента, а пятого факультета на гербе нет."
bg holt_office_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
holt: "Мы решили зачислить тебя на Эфир. Там изучают способности, которые не укладываются в привычную систему."
menu
choice "Согласиться, но потребовать объяснений"
  hide all
  set trust_holt = trust_holt + 1
  bg holt_office
  hide all
  tom: "Я пойду, но не хочу снова быть просто странным исключением."
  bg holt_office_right
  show veld reassuring pos=right focusx=0.572561 focusy=0.372600 scale=0.745200
  veld: "Тогда будем разбираться вместе. Сначала покажу тебе факультет, а потом поговорим о твоей магии."
choice "Спросить, могу ли отказаться"
  hide all
  bg holt_office
  hide all
  tom: "А если я не хочу быть экспериментом?"
  bg holt_office_right
  show veld reassuring pos=right focusx=0.572561 focusy=0.372600 scale=0.745200
  veld: "Мы не собираемся превращать тебя в эксперимент. Приходи на Эфир и задавай вопросы, даже если они неудобны."
choice "Попросить протокол испытания"
  hide all
  set clue_test = 1
  bg holt_office
  hide all
  "На записи я вижу, как энергия остальных студентов уходит к центральному кристаллу. Вельд неожиданно закрывает протокол."
  tom: "Почему поток идёт не ко мне?"
  bg holt_office_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Вот что нам предстоит выяснить."
end
goto sc04a

# sc04_envelope
scene sc04a
bg holt_office
hide all
"Холт возвращает мне чёрный конверт. Теперь в нём пропуск в обсерваторию и записка: «Не будите то, что спит под академией»."
bg holt_office_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
holt: "Это предупреждение, а не загадка для развлечения."
menu
choice "Спросить, почему Эфир изолирован"
  hide all
  set trust_holt = trust_holt + 1
  set holt_question = 1
  show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
  holt: "Когда-то я называл изоляцию осторожностью. Теперь уже не уверен, что это не был страх."
choice "Узнать, кто написал записку"
  hide all
  set clue_dean = 1
  set dean_known = 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Записка осталась от Элиана Вейра, декана Эфира. Он пропал год назад."
  "На обороте вижу инициалы Э. В. и след серебристой пыли."
choice "Молча забрать конверт и присмотреться к Холту"
  hide all
  set clue_holt = 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  "Я замечаю ожог в форме кольца на запястье Холта. Директор торопливо прячет руку."
end
goto sc05a

# sc05_anchor_init
scene sc05a
set a1_ready = 1
set a1_clue_dean = clue_dean
set a1_trust_holt = trust_holt
set a1_self_acceptance = self_acceptance
set a1_resonance_control = resonance_control
set a1_rel_ren = rel_ren
set a1_clue_ren = clue_ren
set a1_clue_holt = clue_holt
set a1_floor_ring_found = floor_ring_found
set a1_basement_trace = basement_trace
set a1_stairs_found = stairs_found
set a1_probability_map_found = probability_map_found
set a1_ren_trace_found = ren_trace_found
goto sc05b

# sc05_main
scene sc05b
bg ether_observatory_exterior
hide all
show veld fullbody pos=center focusx=0.500000 focusy=0.610000 scale=0.795000
"Вельд ведёт меня через старый парк к обсерватории с потрескавшимся куполом. Здесь, вдали от главного корпуса, и находится Эфир."
bg ether_common_room
hide all
"Внутри тепло: горит камин, на стенах звёздные карты, а рядом с диваном стоит маятник с треснувшим циферблатом."
bg ether_common_room_right
show veld reassuring pos=right focusx=0.572561 focusy=0.372600 scale=0.745200
veld: "Добро пожаловать в Эфир. Дом старый, но своих не предаёт."
hide all
bg ether_common_room_left
show lira playful pos=left focusx=0.458175 focusy=0.374167 scale=0.748334
"Вельд оставляет меня знакомиться с учениками. Лира сидит на подлокотнике дивана, Марк чинит лампу, Ника ловит чашку за миг до падения."
lira: "Я работаю со снами. Марк — с эмоциями, Ника — с вероятностями. А ты кто?"
tom: "Пока не знаю."
bg ether_common_room_right
show nika neutral pos=right focusx=0.567891 focusy=0.373685 scale=0.747370
nika: "Не знать — тоже один из вариантов."
goto sc06a

# sc05_main_echo
scene sc05c
bg ether_observatory_exterior
hide all
show veld fullbody pos=center focusx=0.500000 focusy=0.610000 scale=0.795000
"Вельд ведёт меня через старый парк к обсерватории с потрескавшимся куполом. Здесь, вдали от главного корпуса, и находится Эфир."
bg ether_common_room
hide all
"Внутри тепло: горит камин, на стенах звёздные карты, а рядом с диваном стоит маятник с треснувшим циферблатом."
bg ether_common_room_right
show veld reassuring pos=right focusx=0.572561 focusy=0.372600 scale=0.745200
veld: "Добро пожаловать в Эфир. Дом старый, но своих не предаёт."
hide all
bg ether_common_room
hide all
"Маятник ударяет против хода времени. Я снова в обсерватории, в тот самый день, когда Вельд привёл меня сюда впервые."
set self_acceptance = self_acceptance + 1
hide all
bg ether_common_room_left
show lira playful pos=left focusx=0.458175 focusy=0.374167 scale=0.748334
"Вельд оставляет меня знакомиться с учениками. Лира сидит на подлокотнике дивана, Марк чинит лампу, Ника ловит чашку за миг до падения."
lira: "Я работаю со снами. Марк — с эмоциями, Ника — с вероятностями. А ты кто?"
tom: "Пока не знаю."
bg ether_common_room_right
show nika neutral pos=right focusx=0.567891 focusy=0.373685 scale=0.747370
nika: "Не знать — тоже один из вариантов."
hide all
bg ether_common_room_left
show lira playful pos=left focusx=0.458175 focusy=0.374167 scale=0.748334
"Я уже слышал эти слова. Могу подойти иначе: они не помнят прежнего разговора."
goto sc06b

# sc06_first_choice
scene sc06a
bg ether_common_room_left
show lira playful pos=left focusx=0.458175 focusy=0.374167 scale=0.748334
menu
choice "Принять помощь Лиры и спросить о снах"
  hide all
  set first_bond = 1
  set rel_lira = rel_lira + 1
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Хочешь узнать, как работают сны? У нас есть правило: чужую дверь открывают только с разрешения. Даже во сне."
  "С ней легко разговаривать: впервые меня слушают без насмешки."
  hide all
  bg ether_common_room
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07i
  choice "Осмотреть другую часть обсерватории"
    goto sc07a
  choice "Сначала разобраться с резонансом у Вельда"
    goto sc06g
  choice "Сначала пойти в главный корпус"
    goto sc06h
  end
choice "Помочь Марку и расспросить об эмоциях"
  hide all
  set first_bond = 2
  set rel_mark = rel_mark + 1
  bg ether_common_room_right
  show mark neutral pos=right focusx=0.595053 focusy=0.372500 scale=0.745000
  mark: "Я могу чувствовать чужой страх, но помогать — не значит забирать его без спроса. Запомни."
  "Я держу лампу, пока он осторожно соединяет провод."
  hide all
  bg ether_common_room
  hide all
  menu
  choice "Продолжить разговор с Марком в комнате практики"
    goto sc07n
  choice "Осмотреть другую часть обсерватории"
    goto sc07a
  choice "Сначала разобраться с резонансом у Вельда"
    goto sc06g
  choice "Сначала пойти в главный корпус"
    goto sc06h
  end
choice "Поговорить с Никой о вероятностях"
  hide all
  set first_bond = 3
  set rel_nika = rel_nika + 1
  bg ether_common_room_right
  show nika overwhelmed pos=right focusx=0.577606 focusy=0.373425 scale=0.746850
  nika: "С чашкой всё просто: я увидела несколько исходов. Но выбирать между ними всё равно приходится самой."
  "Её рука всё ещё дрожит после пойманной чашки."
  hide all
  bg ether_common_room
  hide all
  menu
  choice "Посмотреть карту вероятностей Ники"
    goto sc07s
  choice "Осмотреть другую часть обсерватории"
    goto sc07a
  choice "Сначала разобраться с резонансом у Вельда"
    goto sc06g
  choice "Сначала пойти в главный корпус"
    goto sc06h
  end
choice "Осмотреть комнату и старый пол"
  hide all
  set first_bond = 4
  set basement_trace = 1
  set floor_ring_found = 1
  bg ether_common_room
  hide all
  "Под ковром обнаруживается металлическое кольцо люка со старой печатью. Я запоминаю место."
  hide all
  menu
  choice "Проверить лестницу и старую печать"
    goto sc07x
  choice "Осмотреть другую часть обсерватории"
    goto sc07a
  choice "Сначала разобраться с резонансом у Вельда"
    goto sc06g
  choice "Сначала пойти в главный корпус"
    goto sc06h
  end
end

# sc06_first_choice_echo
scene sc06b
show lira playful pos=left focusx=0.458175 focusy=0.374167 scale=0.748334
if old_bond == 1
  hide all
  menu
  choice "Помочь Марку и расспросить об эмоциях"
    goto sc06d
  choice "Поговорить с Никой о вероятностях"
    goto sc06e
  choice "Осмотреть комнату и старый пол"
    goto sc06f
  end
end
if old_bond == 2
  hide all
  menu
  choice "Принять помощь Лиры и спросить о снах"
    goto sc06c
  choice "Поговорить с Никой о вероятностях"
    goto sc06e
  choice "Осмотреть комнату и старый пол"
    goto sc06f
  end
end
if old_bond == 3
  hide all
  menu
  choice "Принять помощь Лиры и спросить о снах"
    goto sc06c
  choice "Помочь Марку и расспросить об эмоциях"
    goto sc06d
  choice "Осмотреть комнату и старый пол"
    goto sc06f
  end
end
if old_bond == 4
  hide all
  menu
  choice "Принять помощь Лиры и спросить о снах"
    goto sc06c
  choice "Помочь Марку и расспросить об эмоциях"
    goto sc06d
  choice "Поговорить с Никой о вероятностях"
    goto sc06e
  end
end
menu
choice "Принять помощь Лиры и спросить о снах"
  goto sc06c
choice "Помочь Марку и расспросить об эмоциях"
  goto sc06d
choice "Поговорить с Никой о вероятностях"
  goto sc06e
choice "Осмотреть комнату и старый пол"
  goto sc06f
end

# sc06_lira_echo
scene sc06c
set first_bond = 1
set rel_lira = rel_lira + 1
show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
lira: "Хочешь узнать, как работают сны? У нас есть правило: чужую дверь открывают только с разрешения. Даже во сне."
"С ней легко разговаривать: впервые меня слушают без насмешки."
hide all
bg ether_common_room
hide all
goto sc06i

# sc06_mark_echo
scene sc06d
set first_bond = 2
set rel_mark = rel_mark + 1
bg ether_common_room_right
show mark neutral pos=right focusx=0.595053 focusy=0.372500 scale=0.745000
mark: "Я могу чувствовать чужой страх, но помогать — не значит забирать его без спроса. Запомни."
"Я держу лампу, пока он осторожно соединяет провод."
hide all
bg ether_common_room
hide all
goto sc06i

# sc06_nika_echo
scene sc06e
set first_bond = 3
set rel_nika = rel_nika + 1
bg ether_common_room_right
show nika overwhelmed pos=right focusx=0.577606 focusy=0.373425 scale=0.746850
nika: "С чашкой всё просто: я увидела несколько исходов. Но выбирать между ними всё равно приходится самой."
"Её рука всё ещё дрожит после пойманной чашки."
hide all
bg ether_common_room
hide all
goto sc06i

# sc06_room_echo
scene sc06f
set first_bond = 4
set basement_trace = 1
set floor_ring_found = 1
bg ether_common_room
hide all
"Под ковром обнаруживается металлическое кольцо люка со старой печатью. Я запоминаю место."
hide all
goto sc06i

# sc06_start_class
scene sc06g
set old_first = 2
goto sc08a

# sc06_start_hall
scene sc06h
set old_first = 3
goto sc10a

# sc06_replan
scene sc06i
if old_first == 0
  hide all
  menu
  choice "Начать с занятия"
    goto sc08e
  choice "Начать с главного корпуса"
    goto sc10e
  end
end
if old_first == 2
  hide all
  menu
  choice "Начать с экскурсии"
    goto sc07e
  choice "Начать с главного корпуса"
    goto sc10e
  end
end
menu
choice "Начать с экскурсии"
  goto sc07e
choice "Начать с занятия"
  goto sc08e
end

# sc07_tour
scene sc07a
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
menu
choice "Пойти с Лирой в зал снов"
  goto sc07i
choice "Зайти к Марку на практику эмоций"
  goto sc07n
choice "Посмотреть карту вероятностей Ники"
  goto sc07s
choice "Проверить запертую дверь и лестницу"
  goto sc07x
end

# sc07_tour_step2
scene sc07b
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
menu
choice "Пойти с Лирой в зал снов"
  hide all
  set tour_route = 1
  set rel_lira = rel_lira + 1
  set clue_lira = 1
  bg lyra_dream_room
  "Лира приглашает меня в зал снов и объясняет, как устроена её магия."
  show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
  lira: "Сон показывает решение, но никого не заставляет его принять."
  "За одной дверью слышен детский смех; Лира поспешно отступает."
choice "Зайти к Марку на практику эмоций"
  hide all
  set tour_route = 2
  set rel_mark = rel_mark + 1
  set clue_mark = 1
  hide all
  bg mark_emotion_room_cg
  "В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
  bg mark_emotion_room
  show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
  mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
  "Его сдержанность впервые кажется не холодностью, а осторожностью."
choice "Посмотреть карту вероятностей Ники"
  hide all
  set tour_route = 3
  set rel_nika = rel_nika + 1
  set probability_map_found = 1
  set basement_trace = 1
  hide all
  bg nika_probability_room_cg
  "Ника показывает свою карту."
  bg nika_probability_room
  show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
  nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
choice "Проверить запертую дверь и лестницу"
  hide all
  set tour_route = 4
  set stairs_found = 1
  set basement_trace = 1
  set clue_dean = 1
  hide all
  "Осматриваю старый замок. К моему удивлению, он не заперт."
  bg locked_stairs_corridor
  "Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
end
goto sc10d

# sc07_tour_step4
scene sc07c
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
menu
choice "Пойти с Лирой в зал снов"
  hide all
  set tour_route = 1
  set rel_lira = rel_lira + 1
  set clue_lira = 1
  bg lyra_dream_room
  "Лира приглашает меня в зал снов и объясняет, как устроена её магия."
  show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
  lira: "Сон показывает решение, но никого не заставляет его принять."
  "За одной дверью слышен детский смех; Лира поспешно отступает."
choice "Зайти к Марку на практику эмоций"
  hide all
  set tour_route = 2
  set rel_mark = rel_mark + 1
  set clue_mark = 1
  hide all
  bg mark_emotion_room_cg
  "В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
  bg mark_emotion_room
  show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
  mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
  "Его сдержанность впервые кажется не холодностью, а осторожностью."
choice "Посмотреть карту вероятностей Ники"
  hide all
  set tour_route = 3
  set rel_nika = rel_nika + 1
  set probability_map_found = 1
  set basement_trace = 1
  hide all
  bg nika_probability_room_cg
  "Ника показывает свою карту."
  bg nika_probability_room
  show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
  nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
choice "Проверить запертую дверь и лестницу"
  hide all
  set tour_route = 4
  set stairs_found = 1
  set basement_trace = 1
  set clue_dean = 1
  hide all
  "Осматриваю старый замок. К моему удивлению, он не заперт."
  bg locked_stairs_corridor
  "Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
end
goto sc08d

# sc07_tour_step6
scene sc07d
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
menu
choice "Пойти с Лирой в зал снов"
  hide all
  set tour_route = 1
  set rel_lira = rel_lira + 1
  set clue_lira = 1
  bg lyra_dream_room
  "Лира приглашает меня в зал снов и объясняет, как устроена её магия."
  show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
  lira: "Сон показывает решение, но никого не заставляет его принять."
  "За одной дверью слышен детский смех; Лира поспешно отступает."
choice "Зайти к Марку на практику эмоций"
  hide all
  set tour_route = 2
  set rel_mark = rel_mark + 1
  set clue_mark = 1
  hide all
  bg mark_emotion_room_cg
  "В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
  bg mark_emotion_room
  show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
  mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
  "Его сдержанность впервые кажется не холодностью, а осторожностью."
choice "Посмотреть карту вероятностей Ники"
  hide all
  set tour_route = 3
  set rel_nika = rel_nika + 1
  set probability_map_found = 1
  set basement_trace = 1
  hide all
  bg nika_probability_room_cg
  "Ника показывает свою карту."
  bg nika_probability_room
  show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
  nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
choice "Проверить запертую дверь и лестницу"
  hide all
  set tour_route = 4
  set stairs_found = 1
  set basement_trace = 1
  set clue_dean = 1
  hide all
  "Осматриваю старый замок. К моему удивлению, он не заперт."
  bg locked_stairs_corridor
  "Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
end
goto sc12a

# sc07_tour_echo
scene sc07e
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
if old_tour == 1
  hide all
  menu
  choice "Зайти к Марку на практику эмоций"
    goto sc07o
  choice "Посмотреть карту вероятностей Ники"
    goto sc07t
  choice "Проверить запертую дверь и лестницу"
    goto sc07y
  end
end
if old_tour == 2
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07j
  choice "Посмотреть карту вероятностей Ники"
    goto sc07t
  choice "Проверить запертую дверь и лестницу"
    goto sc07y
  end
end
if old_tour == 3
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07j
  choice "Зайти к Марку на практику эмоций"
    goto sc07o
  choice "Проверить запертую дверь и лестницу"
    goto sc07y
  end
end
if old_tour == 4
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07j
  choice "Зайти к Марку на практику эмоций"
    goto sc07o
  choice "Посмотреть карту вероятностей Ники"
    goto sc07t
  end
end
menu
choice "Пойти с Лирой в зал снов"
  goto sc07j
choice "Зайти к Марку на практику эмоций"
  goto sc07o
choice "Посмотреть карту вероятностей Ники"
  goto sc07t
choice "Проверить запертую дверь и лестницу"
  goto sc07y
end

# sc07_tour_echo_step2
scene sc07f
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
if old_tour == 1
  hide all
  menu
  choice "Зайти к Марку на практику эмоций"
    goto sc07p
  choice "Посмотреть карту вероятностей Ники"
    goto sc07u
  choice "Проверить запертую дверь и лестницу"
    goto sc07z
  end
end
if old_tour == 2
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07k
  choice "Посмотреть карту вероятностей Ники"
    goto sc07u
  choice "Проверить запертую дверь и лестницу"
    goto sc07z
  end
end
if old_tour == 3
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07k
  choice "Зайти к Марку на практику эмоций"
    goto sc07p
  choice "Проверить запертую дверь и лестницу"
    goto sc07z
  end
end
if old_tour == 4
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07k
  choice "Зайти к Марку на практику эмоций"
    goto sc07p
  choice "Посмотреть карту вероятностей Ники"
    goto sc07u
  end
end
menu
choice "Пойти с Лирой в зал снов"
  goto sc07k
choice "Зайти к Марку на практику эмоций"
  goto sc07p
choice "Посмотреть карту вероятностей Ники"
  goto sc07u
choice "Проверить запертую дверь и лестницу"
  goto sc07z
end

# sc07_tour_echo_step4
scene sc07g
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
if old_tour == 1
  hide all
  menu
  choice "Зайти к Марку на практику эмоций"
    goto sc07q
  choice "Посмотреть карту вероятностей Ники"
    goto sc07v
  choice "Проверить запертую дверь и лестницу"
    goto sc07z1
  end
end
if old_tour == 2
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07l
  choice "Посмотреть карту вероятностей Ники"
    goto sc07v
  choice "Проверить запертую дверь и лестницу"
    goto sc07z1
  end
end
if old_tour == 3
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07l
  choice "Зайти к Марку на практику эмоций"
    goto sc07q
  choice "Проверить запертую дверь и лестницу"
    goto sc07z1
  end
end
if old_tour == 4
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07l
  choice "Зайти к Марку на практику эмоций"
    goto sc07q
  choice "Посмотреть карту вероятностей Ники"
    goto sc07v
  end
end
menu
choice "Пойти с Лирой в зал снов"
  goto sc07l
choice "Зайти к Марку на практику эмоций"
  goto sc07q
choice "Посмотреть карту вероятностей Ники"
  goto sc07v
choice "Проверить запертую дверь и лестницу"
  goto sc07z1
end

# sc07_tour_echo_step6
scene sc07h
bg locked_stairs_corridor_closed
hide all
"У меня есть время осмотреть обсерваторию. За книжными полками — коридор с запертой дверью; по словам Ники, в разных вариантах будущего он ведёт в разные места."
if old_tour == 1
  hide all
  menu
  choice "Зайти к Марку на практику эмоций"
    goto sc07r
  choice "Посмотреть карту вероятностей Ники"
    goto sc07w
  choice "Проверить запертую дверь и лестницу"
    goto sc07z2
  end
end
if old_tour == 2
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07m
  choice "Посмотреть карту вероятностей Ники"
    goto sc07w
  choice "Проверить запертую дверь и лестницу"
    goto sc07z2
  end
end
if old_tour == 3
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07m
  choice "Зайти к Марку на практику эмоций"
    goto sc07r
  choice "Проверить запертую дверь и лестницу"
    goto sc07z2
  end
end
if old_tour == 4
  hide all
  menu
  choice "Пойти с Лирой в зал снов"
    goto sc07m
  choice "Зайти к Марку на практику эмоций"
    goto sc07r
  choice "Посмотреть карту вероятностей Ники"
    goto sc07w
  end
end
menu
choice "Пойти с Лирой в зал снов"
  goto sc07m
choice "Зайти к Марку на практику эмоций"
  goto sc07r
choice "Посмотреть карту вероятностей Ники"
  goto sc07w
choice "Проверить запертую дверь и лестницу"
  goto sc07z2
end

# sc07_lira
scene sc07i
set tour_route = 1
set rel_lira = rel_lira + 1
set clue_lira = 1
bg lyra_dream_room
"Лира приглашает меня в зал снов и объясняет, как устроена её магия."
show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira: "Сон показывает решение, но никого не заставляет его принять."
"За одной дверью слышен детский смех; Лира поспешно отступает."
goto sc05d

# sc07_lira_echo
scene sc07j
set tour_route = 1
set rel_lira = rel_lira + 1
set clue_lira = 1
bg lyra_dream_room
"Лира приглашает меня в зал снов и объясняет, как устроена её магия."
show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira: "Сон показывает решение, но никого не заставляет его принять."
"За одной дверью слышен детский смех; Лира поспешно отступает."
goto sc05e

# sc07_lira_echo_step2
scene sc07k
set tour_route = 1
set rel_lira = rel_lira + 1
set clue_lira = 1
bg lyra_dream_room
"Лира приглашает меня в зал снов и объясняет, как устроена её магия."
show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira: "Сон показывает решение, но никого не заставляет его принять."
"За одной дверью слышен детский смех; Лира поспешно отступает."
goto sc10h

# sc07_lira_echo_step4
scene sc07l
set tour_route = 1
set rel_lira = rel_lira + 1
set clue_lira = 1
bg lyra_dream_room
"Лира приглашает меня в зал снов и объясняет, как устроена её магия."
show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira: "Сон показывает решение, но никого не заставляет его принять."
"За одной дверью слышен детский смех; Лира поспешно отступает."
goto sc08h

# sc07_lira_echo_step6
scene sc07m
set tour_route = 1
set rel_lira = rel_lira + 1
set clue_lira = 1
bg lyra_dream_room
"Лира приглашает меня в зал снов и объясняет, как устроена её магия."
show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
lira: "Сон показывает решение, но никого не заставляет его принять."
"За одной дверью слышен детский смех; Лира поспешно отступает."
goto sc12b

# sc07_mark
scene sc07n
set tour_route = 2
set rel_mark = rel_mark + 1
set clue_mark = 1
hide all
bg mark_emotion_room_cg
"В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
bg mark_emotion_room
show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
"Его сдержанность впервые кажется не холодностью, а осторожностью."
goto sc05d

# sc07_mark_echo
scene sc07o
set tour_route = 2
set rel_mark = rel_mark + 1
set clue_mark = 1
hide all
bg mark_emotion_room_cg
"В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
bg mark_emotion_room
show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
"Его сдержанность впервые кажется не холодностью, а осторожностью."
goto sc05e

# sc07_mark_echo_step2
scene sc07p
set tour_route = 2
set rel_mark = rel_mark + 1
set clue_mark = 1
hide all
bg mark_emotion_room_cg
"В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
bg mark_emotion_room
show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
"Его сдержанность впервые кажется не холодностью, а осторожностью."
goto sc10h

# sc07_mark_echo_step4
scene sc07q
set tour_route = 2
set rel_mark = rel_mark + 1
set clue_mark = 1
hide all
bg mark_emotion_room_cg
"В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
bg mark_emotion_room
show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
"Его сдержанность впервые кажется не холодностью, а осторожностью."
goto sc08h

# sc07_mark_echo_step6
scene sc07r
set tour_route = 2
set rel_mark = rel_mark + 1
set clue_mark = 1
hide all
bg mark_emotion_room_cg
"В комнате практики Марк объясняет, почему осторожен с чужими чувствами."
bg mark_emotion_room
show mark remorse pos=center focusx=0.528646 focusy=0.372772 scale=0.745545
mark: "Два года назад я перенёс свой страх другому человеку. Я больше так не поступлю."
"Его сдержанность впервые кажется не холодностью, а осторожностью."
goto sc12b

# sc07_nika
scene sc07s
set tour_route = 3
set rel_nika = rel_nika + 1
set probability_map_found = 1
set basement_trace = 1
hide all
bg nika_probability_room_cg
"Ника показывает свою карту."
bg nika_probability_room
show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
goto sc05d

# sc07_nika_echo
scene sc07t
set tour_route = 3
set rel_nika = rel_nika + 1
set probability_map_found = 1
set basement_trace = 1
hide all
bg nika_probability_room_cg
"Ника показывает свою карту."
bg nika_probability_room
show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
goto sc05e

# sc07_nika_echo_step2
scene sc07u
set tour_route = 3
set rel_nika = rel_nika + 1
set probability_map_found = 1
set basement_trace = 1
hide all
bg nika_probability_room_cg
"Ника показывает свою карту."
bg nika_probability_room
show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
goto sc10h

# sc07_nika_echo_step4
scene sc07v
set tour_route = 3
set rel_nika = rel_nika + 1
set probability_map_found = 1
set basement_trace = 1
hide all
bg nika_probability_room_cg
"Ника показывает свою карту."
bg nika_probability_room
show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
goto sc08h

# sc07_nika_echo_step6
scene sc07w
set tour_route = 3
set rel_nika = rel_nika + 1
set probability_map_found = 1
set basement_trace = 1
hide all
bg nika_probability_room_cg
"Ника показывает свою карту."
bg nika_probability_room
show nika thoughtful pos=center focusx=0.527624 focusy=0.373685 scale=0.747370
nika: "Смотри. Коридор раздваивается на бумаге, хотя в доме он один. Кто-то обрезал остальные пути."
goto sc12b

# sc07_stairs
scene sc07x
set tour_route = 4
set stairs_found = 1
set basement_trace = 1
set clue_dean = 1
bg locked_stairs_corridor_closed
hide all
"Осматриваю старый замок. К моему удивлению, он не заперт."
bg locked_stairs_corridor
"Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
goto sc05d

# sc07_stairs_echo
scene sc07y
set tour_route = 4
set stairs_found = 1
set basement_trace = 1
set clue_dean = 1
hide all
"Осматриваю старый замок. К моему удивлению, он не заперт."
bg locked_stairs_corridor
"Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
goto sc05e

# sc07_stairs_echo_step2
scene sc07z
set tour_route = 4
set stairs_found = 1
set basement_trace = 1
set clue_dean = 1
hide all
"Осматриваю старый замок. К моему удивлению, он не заперт."
bg locked_stairs_corridor
"Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
goto sc10h

# sc07_stairs_echo_step4
scene sc07z1
set tour_route = 4
set stairs_found = 1
set basement_trace = 1
set clue_dean = 1
hide all
"Осматриваю старый замок. К моему удивлению, он не заперт."
bg locked_stairs_corridor
"Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
goto sc08h

# sc07_stairs_echo_step6
scene sc07z2
set tour_route = 4
set stairs_found = 1
set basement_trace = 1
set clue_dean = 1
hide all
"Осматриваю старый замок. К моему удивлению, он не заперт."
bg locked_stairs_corridor
"Открываю дверь: за ней лестница к запертому подземному помещению. На ступени лежит ткань с прежним гербом Эфира."
goto sc12b

# sc05_before_class_after_tour
scene sc05d
bg ether_common_room
hide all
"После экскурсии я возвращаюсь в гостиную. До вечера ещё есть время."
menu
choice "Сначала пойти на занятие к Вельду"
  goto sc08b
choice "Сначала сходить в главный корпус"
  goto sc10b
end

# sc05_before_class_after_tour_echo_step1
scene sc05e
bg ether_common_room
hide all
"После экскурсии я возвращаюсь в гостиную. До вечера ещё есть время."
menu
choice "Сначала пойти на занятие к Вельду"
  goto sc08f
choice "Сначала сходить в главный корпус"
  goto sc10f
end

# sc05_before_class_after_hall
scene sc05f
bg ether_common_room
hide all
"Вернувшись из главного корпуса, я решаю, чем заняться до вводного занятия."
menu
choice "Осмотреть обсерваторию"
  goto sc07c
choice "Не откладывать занятие с Вельдом"
  goto sc08c
end

# sc05_before_class_after_hall_echo_step4
scene sc05g
bg ether_common_room
hide all
"Вернувшись из главного корпуса, я решаю, чем заняться до вводного занятия."
menu
choice "Осмотреть обсерваторию"
  goto sc07g
choice "Не откладывать занятие с Вельдом"
  goto sc08g
end

# sc05_after_class
scene sc05h
bg ether_common_room
hide all
"После практики можно ещё осмотреть обсерваторию или сразу отправиться в главный корпус."
menu
choice "Осмотреть обсерваторию"
  goto sc07b
choice "Пойти в главный корпус"
  goto sc10c
end

# sc05_after_class_echo_step2
scene sc05i
bg ether_common_room
hide all
"После практики можно ещё осмотреть обсерваторию или сразу отправиться в главный корпус."
menu
choice "Осмотреть обсерваторию"
  goto sc07f
choice "Пойти в главный корпус"
  goto sc10g
end

# sc05_after_class_hall
scene sc05j
bg ether_common_room
hide all
"И занятие, и дела в главном корпусе позади. До вечера осталось немного свободного времени."
menu
choice "Осмотреть обсерваторию, пока не стемнело"
  goto sc07d
choice "Оставить экскурсию на потом и отдохнуть"
  goto sc12a
end

# sc05_after_class_hall_echo_step6
scene sc05k
bg ether_common_room
hide all
"И занятие, и дела в главном корпусе позади. До вечера осталось немного свободного времени."
menu
choice "Осмотреть обсерваторию, пока не стемнело"
  goto sc07h
choice "Оставить экскурсию на потом и отдохнуть"
  goto sc12b
end

# sc08_lesson
scene sc08a
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09a

# sc08_lesson_step1
scene sc08b
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09b

# sc08_lesson_step4
scene sc08c
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09c

# sc08_lesson_step5
scene sc08d
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09d

# sc08_lesson_echo
scene sc08e
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09e

# sc08_lesson_echo_step1
scene sc08f
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09f

# sc08_lesson_echo_step4
scene sc08g
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09g

# sc08_lesson_echo_step5
scene sc08h
set a1_lesson_done = 1
hide all
bg veld_classroom_cg
"Вельд находит время для моего вводного занятия. Он ставит четыре стихийных кристалла вокруг прозрачной сферы; мой туман связывает их, не прибавляя энергии."
bg veld_classroom_left
show veld neutral pos=right focusx=0.611037 focusy=0.373389 scale=0.746777
veld: "Эфир — не пятая стихия, Том. Он соединяет остальные. Элиан Вейр первым понял, что эти связи ослабевают."
set dean_known = 1
menu
choice "Расспросить об исчезнувшем декане"
  hide all
  set clue_dean = 1
  set lesson_topic = 1
  show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
  veld: "В отчёте написано, что Элиан уехал. Но его вещи остались. Я не поверил ни одной строке."
choice "Узнать пределы резонанса"
  hide all
  set lesson_topic = 2
  set resonance_control = resonance_control + 1
  bg veld_classroom_right
  show veld focused pos=right focusx=0.563115 focusy=0.370897 scale=0.741795
  veld: "Ты не можешь создать силу. Можешь только направить чужую — и заплатить за перегрузку."
choice "Спросить, что скрыто под академией"
  hide all
  set lesson_topic = 3
  set clue_veld = 1
  bg veld_classroom_right
  show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
  veld: "Контур Баланса должен распределять потоки. Если замкнуть его неверно, он станет насосом."
choice "Узнать, почему Вельд остался здесь"
  hide all
  set lesson_topic = 4
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Я участвовал в прежнем исследовании. Остался здесь, потому что однажды уже промолчал."
end
goto sc09h

# sc09_practice
scene sc09a
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc05h

# sc09_practice_step1
scene sc09b
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc10d

# sc09_practice_step4
scene sc09c
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc05j

# sc09_practice_step5
scene sc09d
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc12a

# sc09_practice_echo
scene sc09e
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc05i

# sc09_practice_echo_step1
scene sc09f
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc10h

# sc09_practice_echo_step4
scene sc09g
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc05k

# sc09_practice_echo_step5
scene sc09h
bg ether_practice_room
hide all
"После объяснений Вельд предлагает попробовать резонанс на практике и ведёт меня в тренировочную комнату. Два кристалла звенят на разных частотах, будто натянутые струны."
show veld side pos=right focusx=0.605000 focusy=0.373251 scale=0.746501
veld: "Не заставляй их подчиняться. Найди способ согласовать."
menu
choice "Мягко синхронизировать оба потока"
  hide all
  set practice_style = 1
  set resonance_control = resonance_control + 1
  set self_acceptance = self_acceptance + 1
  show veld happy pos=center focusx=0.556282 focusy=0.324754 scale=0.649508
  "Звон становится ровным. Вельд впервые улыбается без привычной рассеянности."
choice "Ослабить опасный источник ради другого"
  hide all
  set practice_style = 2
  set resonance_control = resonance_control + 1
  show veld focused pos=center focusx=0.500382 focusy=0.370897 scale=0.741795
  "Один кристалл тускнеет, второй стабилизируется. Я чувствую цену безопасного, но неполного решения."
choice "Удерживать всё силой"
  hide all
  set practice_style = 3
  hide all
  "Резонанс срывается. Вельд успевает закрыть кристаллы щитом."
  show veld concerned pos=center focusx=0.500657 focusy=0.372391 scale=0.744781
  veld: "Научись отпускать, прежде чем сможешь удержать."
end
goto sc12b

# sc10_alex
scene sc10a
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11a

# sc10_alex_step1
scene sc10b
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11b

# sc10_alex_step2
scene sc10c
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11c

# sc10_alex_step3
scene sc10d
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11d

# sc10_alex_echo
scene sc10e
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11e

# sc10_alex_echo_step1
scene sc10f
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11f

# sc10_alex_echo_step2
scene sc10g
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11g

# sc10_alex_echo_step3
scene sc10h
set a1_hall_done = 1
bg academy_main_hall
hide all
"Мы с Лирой и Марком отправляемся в главный корпус: мне ещё нужно узнать, где получать учебные принадлежности. В холле староста Игниса Алекс показывает огненный шар. Пламя на миг проседает, но он делает вид, будто ничего не произошло."
hide all
student: "Алекс, покажи ещё раз!"
show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
alex: "Эфир? Слышал, вы даже искру зажечь не можете."
"Лира напрягается; Марк жестом предлагает не ввязываться в спор."
menu
choice "Ответить спокойно и указать на сбой"
  hide all
  set rel_alex = rel_alex + 1
  set alex_spoke = 1
  hide all
  tom: "Я хотя бы не скрываю, когда магия идёт не так."
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  alex: "Следи лучше за своей."
choice "Проигнорировать насмешку"
  show alex confident pos=center focusx=0.498158 focusy=0.371615 scale=0.743230
  "Я прохожу мимо. За спиной слышится ещё один короткий треск огня."
choice "Вмешаться резонансом в гневе"
  hide all
  set alex_incident = 1
  set alex_spoke = 1
  hide all
  "Я срываю огненный шар; гаснут светильники, и несколько студентов отступают."
  show alex angry pos=center focusx=0.528520 focusy=0.372983 scale=0.745965
  alex: "Это была шутка! Ты что творишь?"
choice "Спросить Алекса, часто ли гаснет огонь"
  hide all
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  set alex_spoke = 1
  "Я говорю тише, чтобы окружающие не слышали вопроса о его огне."
  show alex worried pos=center focusx=0.503683 focusy=0.370588 scale=0.741176
  alex: "Да, огонь слабеет. Но если узнают, меня перестанут считать лучшим. Ни слова другим."
end
goto sc11h

# sc11_aftermath
scene sc11a
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11i
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11i

# sc11_aftermath_step1
scene sc11b
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11j
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11j

# sc11_aftermath_step2
scene sc11c
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11k
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11k

# sc11_aftermath_step3
scene sc11d
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11l
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11l

# sc11_aftermath_echo
scene sc11e
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11m
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11m

# sc11_aftermath_echo_step1
scene sc11f
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11n
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11n

# sc11_aftermath_echo_step2
scene sc11g
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11o
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11o

# sc11_aftermath_echo_step3
scene sc11h
bg academy_exit_corridor_left
show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
"Разговор с Алексом заканчивается, и я направляюсь к выходу. В коридоре меня останавливает Холт: он тоже видел сбой."
if alex_incident == 1
  show holt angry pos=left focusx=0.379946 focusy=0.370588 scale=0.741176
  holt: "Гнев делает чужую магию твоим оружием. Ты должен научиться отвечать за последствия."
  goto sc11p
end
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
holt: "Ты заметил опасность, которую другие предпочли не видеть. Что намерен делать?"
goto sc11p

# sc11_choices
scene sc11i
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc05f
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc05f
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc05f
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc05f

# sc11_choices_step1
scene sc11j
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc08d
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc08d
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc08d
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc08d

# sc11_choices_step2
scene sc11k
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc05j
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc05j
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc05j
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc05j

# sc11_choices_step3
scene sc11l
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc12a
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc12a
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc12a
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc12a

# sc11_choices_echo
scene sc11m
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc05g
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc05g
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc05g
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc05g

# sc11_choices_echo_step1
scene sc11n
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc08h
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc08h
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc08h
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc08h

# sc11_choices_echo_step2
scene sc11o
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc05k
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc05k
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc05k
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc05k

# sc11_choices_echo_step3
scene sc11p
show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
menu
choice "Признать ошибку или обратиться к Холту честно"
  hide all
  set trust_holt = trust_holt + 1
  set self_acceptance = self_acceptance + 1
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Признать риск — первый шаг. Дальше нужны доказательства, не догадки."
choice "Сверить странные сбои с рассказом Рена"
  hide all
  if ren_trace_found == 1
    hide all
    bg academy_exit_corridor_right
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "След у печати всё ещё тянется к центральному корпусу. И теперь ты тоже заметил сбой. Значит, стоит искать причину там."
    "Мы договариваемся сверить наблюдения позже."
    goto sc12b
  end
  if clue_ren == 0
    hide all
    bg academy_exit_corridor_right
    show ren nervous pos=right focusx=0.559595 focusy=0.373167 scale=0.746334
    "Рен не доверяет мне настолько, чтобы показывать следы, но обещает сообщить о следующем сбое."
    goto sc12b
  end
  set rel_ren = rel_ren + 1
  set ren_trace_found = 1
  set clue_ren = 1
  bg academy_exit_corridor
  "Попрощавшись с Холтом, я нахожу Рена у защитной печати."
  bg academy_exit_corridor_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Видишь серебряную пыль у печати? Она тянется к центральному корпусу."
  "Его наблюдение становится первой уликой вне Эфира."
choice "Попробовать поговорить с Алексом наедине"
  hide all
  if rel_alex < 1
    show alex neutral pos=left focusx=0.436301 focusy=0.371358 scale=0.742715
    "Алекс отказывается разговаривать при свидетелях. Доверие не завоёвывают за один вечер."
    goto sc12b
  end
  set rel_alex = rel_alex + 1
  set clue_kane = 1
  bg academy_exit_corridor
  "Я дожидаюсь, пока Алекс останется без своих слушателей, и возвращаюсь к разговору об огне."
  bg academy_exit_corridor_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Мой огонь слабеет неделями. Я не хочу снова стать никем."
  tom: "Тогда проблема не в нашем факультете. Она в самой академии."
choice "Уйти и разобраться самому"
  hide all
  bg ether_observatory_exterior
  hide all
  "Я не задерживаюсь у выхода и отправляюсь обратно в обсерваторию. Ответов пока нет."
end
goto sc12b

# sc12_first_dream
scene sc12a
hide all
bg ether_observatory_exterior
"К вечеру я уже в обсерватории. Пора отдохнуть."
bg tom_room
"В своей комнате я вспоминаю странные сбои и наконец засыпаю."
bg dream_corridor
"Сон переносит меня в коридор бесконечных дверей. На пороге стоит человек в сером плаще."
show grey mocking pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
grey: "Тебе не место среди них. Ты не способен даже зажечь свет."
tom: "Кто ты?"
grey: "Тот голос, который ты слышишь, когда остаёшься один."
show grey mocking pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
menu
choice "Задать Серому вопрос"
  goto sc12c
choice "Признать страх, но не подчиниться ему"
  goto sc12d
choice "Сдаться голосу Серого и повторить день (Эхо 1)"
  goto sc12_surrender
choice "Проснуться усилием воли"
  goto sc12e
end

# sc12_first_dream_echo
scene sc12b
hide all
bg ether_observatory_exterior
"К вечеру я уже в обсерватории. Пора отдохнуть."
bg tom_room
"В своей комнате я вспоминаю странные сбои и наконец засыпаю."
bg dream_corridor
"Сон переносит меня в коридор бесконечных дверей. На пороге стоит человек в сером плаще."
show grey mocking pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
grey: "Тебе не место среди них. Ты не способен даже зажечь свет."
tom: "Кто ты?"
grey: "Тот голос, который ты слышишь, когда остаёшься один."
show grey mocking pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
"Я узнаю этот сон. Ту же ловушку дважды мне не предложат."
show grey mocking pos=center focusx=0.490242 focusy=0.370588 scale=0.741176
menu
choice "Задать Серому вопрос"
  goto sc12c
choice "Признать страх и проснуться"
  goto sc12d
choice "Уцепиться за воспоминание прежнего дня"
  hide all
  set clue_grey = 1
  hide all
  "Я помню две версии одного дня и теперь понимаю: время нельзя отматывать без цены."
  goto sc13a
end

# sc12_talk
scene sc12c
set clue_grey = 1
show grey neutral pos=center focusx=0.505003 focusy=0.377519 scale=0.755038
grey: "Я не предсказываю будущее. Я всего лишь твой страх стать ненужным."
menu
choice "Оттолкнуть его слова"
  goto sc12e
choice "Принять страх, не отдавая ему власть"
  goto sc12d
end

# sc12_accept_fear
scene sc12d
set self_acceptance = self_acceptance + 2
set clue_grey = 1
show grey weakened pos=center focusx=0.503849 focusy=0.370251 scale=0.741850
tom: "Я боюсь, но это не делает меня пустым местом."
goto sc13a

# sc12_wake
scene sc12e
set self_acceptance = self_acceptance + 1
hide all
"Я вырываюсь из сна, помня взгляд Серого."
goto sc13a

# sc12_surrender
scene sc12_surrender
set old_bond = first_bond
set old_tour = tour_route
set echo1_used = 1
set echo_strain = echo_strain + 1
set rel_lira = 0
set rel_mark = 0
set rel_nika = 0
set rel_alex = 0
set trust_veld = 0
set resonance_control = a1_resonance_control
set self_acceptance = a1_self_acceptance
set rel_ren = a1_rel_ren
set trust_holt = a1_trust_holt
set clue_ren = a1_clue_ren
set clue_holt = a1_clue_holt
set clue_dean = a1_clue_dean
set floor_ring_found = a1_floor_ring_found
set basement_trace = a1_basement_trace
set stairs_found = a1_stairs_found
set probability_map_found = a1_probability_map_found
set ren_trace_found = a1_ren_trace_found
set first_bond = 0
set tour_route = 0
set lesson_topic = 0
set practice_style = 0
set a1_lesson_done = 0
set a1_hall_done = 0
set clue_lira = 0
set clue_mark = 0
set clue_veld = 0
set clue_kane = 0
set alex_incident = 0
set alex_spoke = 0
set clue_grey = 0
show grey threatening pos=center focusx=0.498681 focusy=0.334665 scale=0.669329
"Коридор исчезает. Серый возвращает меня к моменту первого знакомства с Эфиром, но память о прожитом дне остаётся."
goto sc05c

# sc13_wake
scene sc13a
bg tom_room
hide all
"На следующее утро я просыпаюсь в своей комнате. На подоконнике видна полоска серой пыли — слишком реальная для обычного сна."
bg ether_common_room
"Я выхожу в гостиную, где уже собрались друзья. Рассказать ли им о ночном сне?"
menu
choice "Довериться Лире"
  hide all
  set rel_lira = rel_lira + 1
  set shared_dream = 1
  set clue_grey = 1
  bg ether_common_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Сны иногда показывают то, чего мы боимся назвать. Я помогу разобраться."
  goto sc14a
choice "Попросить Марка объяснить ощущения"
  hide all
  set rel_mark = rel_mark + 1
  set shared_dream = 2
  bg ether_common_room_right
  show mark warm_smile pos=right focusx=0.568649 focusy=0.370588 scale=0.741176
  mark: "Чужой страх нельзя вырезать из человека. Но рядом можно остаться."
  goto sc14a
choice "Обсудить странный сон с Никой"
  hide all
  set rel_nika = rel_nika + 1
  set shared_dream = 3
  if echo1_used == 1
    hide all
    set clue_grey = 1
    bg ether_common_room_right
    show nika overwhelmed pos=right focusx=0.577606 focusy=0.373425 scale=0.746850
    nika: "Ты уже проходил этот день. Я вижу след, хотя сама ничего не помню."
    goto sc14a
  end
  bg ether_common_room_right
  show nika thoughtful pos=right focusx=0.593214 focusy=0.373685 scale=0.747370
  nika: "Я вижу разрыв вероятностей. Похоже, сон не совсем сон."
  goto sc14a
choice "Промолчать"
  goto sc14a
end

# sc14_morning
scene sc14a
bg ether_common_room
hide all
"За утренним разговором я решаю попросить друзей о небольшой практике. Их магия снов, чувств и вероятностей может помочь мне лучше понять собственный резонанс."
menu
choice "Учиться у Лиры входить в собственный сон"
  hide all
  set skill_dream = 1
  set rel_lira = rel_lira + 1
  bg lyra_dream_room
  "Мы устраиваемся в зале снов. Лира предлагает закрыть глаза и сосредоточиться на знакомом образе двери."
  show lira dream_focus pos=center focusx=0.414605 focusy=0.350711 scale=0.701423
  lira: "Найди дверь, Том. И помни: во сне её нельзя открыть за другого."
  bg lucid_dream_training
  hide all
  "В этом управляемом сне я впервые сам выбираю направление. Через несколько минут возвращаюсь к обычной реальности."
choice "Разобраться с эмоциональной магией Марка"
  hide all
  set skill_emotion = 1
  set rel_mark = rel_mark + 1
  bg mark_emotion_room
  "Марк приглашает меня в свою комнату для короткого упражнения с эмоциями."
  show mark emotion_focus pos=center focusx=0.508138 focusy=0.372042 scale=0.744083
  mark: "Не пытайся убрать страх. Дай человеку возможность выдержать его самому."
  "Мой туман мягко отделяет одно чувство от другого."
choice "Изучить развилки вероятностей с Никой"
  hide all
  set skill_probability = 1
  set rel_nika = rel_nika + 1
  bg nika_probability_room
  "Ника раскладывает передо мной карту возможных путей."
  show nika resolute pos=center focusx=0.520258 focusy=0.372388 scale=0.744777
  nika: "Выбор остаётся твоим, даже если увидишь десять исходов."
  "На карте возникают три тропы, а под ними — одна чёрная точка."
end
goto sc15a

# sc15_library
scene sc15a
bg academy_library
hide all
"После утренней практики я иду в библиотеку главного корпуса: хочу найти сведения о резонансе и работах Элиана. За железной дверью — Запретная секция. Библиотекарь внимательно изучает мой пропуск Эфира."
hide all
librarian: "Работы декана Вейра? Его книгу недавно запрашивал магистр Кейн. Но Запретная секция закрыта распоряжением администрации."
"Кейн появляется за стеллажами с карточкой выдачи в руках."
bg academy_library_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
kane: "Я слышал о твоём испытании, Том. Не советую интересоваться закрытыми архивами."
set kane_met = 1
set clue_kane = 1
menu
choice "Попросить библиотекаря показать каталог"
  hide all
  set clue_book = 1
  bg academy_library
  hide all
  "В журнале я нахожу номер книги «Первый Контур». Последнюю выдачу оформили после исчезновения Элиана."
  hide all
  librarian: "Владелец карточки предпочёл не оставлять подписи. Но я узнаю печать Кейна."
choice "Проследить за карточкой выдачи Кейна"
  hide all
  set clue_kane = 1
  set kane_suspicion = 1
  bg library_service_staircase
  show kane neutral pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
  "Я наблюдаю, как Кейн убирает книгу в кожаный футляр и сворачивает к служебной лестнице. За ним тянется едва заметная чёрная нить."
choice "Осмотреть дверь Запретной секции"
  hide all
  set clue_dean = 1
  bg library_forbidden_door
  hide all
  "На железной двери я замечаю свежие царапины и знак Эфира под слоем краски. Кто-то пытался открыть её недавно."
end
goto sc16a

# sc16_anchor_init
scene sc16a
set a2_ready = 1
set a2_clue_dean = clue_dean
set a2_clue_dean_timeline = clue_dean_timeline
set a2_clue_kane = clue_kane
set a2_clue_ren = clue_ren
set a2_rel_nika = rel_nika
set a2_rel_mira = rel_mira
set a2_rel_alex = rel_alex
set a2_rel_ren = rel_ren
set a2_clue_veld = clue_veld
set a2_evidence_veld = evidence_veld
set a2_mira_met = mira_met
set a2_clue_book = clue_book
set a2_clue_siphon = clue_siphon
set a2_clue_mira = clue_mira
set a2_rel_lira = rel_lira
set a2_rel_mark = rel_mark
set a2_resonance_control = resonance_control
set a2_proof_strength = proof_strength
goto sc16b

# sc16_main
scene sc16b
bg library_forbidden_door
hide all
"У входа в Запретную секцию слышно тиканье старого механизма. Прежде чем продолжить поиски, надо решить, как получить доступ к записям Вейра."
hide all
menu
choice "Попросить доступ по правилам библиотеки"
  hide all
  set archive_way = 1
  set clue_dean_timeline = 1
  set clue_dean = 1
  bg academy_library
  hide all
  "Я возвращаюсь к библиотекарю и прошу хотя бы сверить даты в доступных записях."
  librarian: "Последняя запись Элиана датирована ночью эксперимента. На следующий день архив уже опечатали."
  "У меня теперь есть дата, которую Кейн не сможет легко объяснить."
choice "Пробраться к закрытому каталогу"
  hide all
  set archive_way = 2
  set clue_book = 1
  set kane_suspicion = 1
  bg library_restricted_archive
  hide all
  "Когда появляется возможность, я проскальзываю в закрытый архив. Нахожу страницу схемы с четырьмя входами и одним стоком, но срабатывает сторожевой знак; приходится поспешно выйти."
choice "Следовать за Кейном и искать документ"
  hide all
  set archive_way = 3
  set clue_kane = 1
  set clue_siphon = 1
  bg library_service_staircase
  hide all
  "У служебной лестницы Кейн оставляет короб с журналами. Дождавшись его ухода, читаю ведомость: кристаллы еженедельно переносят к центральной башне."
end
goto sc17a

# sc16_main_echo
scene sc16c
bg library_forbidden_door
hide all
"У входа в Запретную секцию слышно тиканье старого механизма. Прежде чем продолжить поиски, надо решить, как получить доступ к записям Вейра."
hide all
"Я помню, к какой полке меня привела другая версия этих событий."
if old_archive == 1
  hide all
  menu
  choice "Восстановить маршрут книги по памяти Эха"
    goto sc16g
  choice "Пробраться к закрытому каталогу"
    goto sc16e
  choice "Следовать за Кейном"
    goto sc16f
  end
end
if old_archive == 2
  hide all
  menu
  choice "Восстановить маршрут книги по памяти Эха"
    goto sc16g
  choice "Попросить доступ у библиотекаря"
    goto sc16d
  choice "Следовать за Кейном"
    goto sc16f
  end
end
if old_archive == 3
  hide all
  menu
  choice "Восстановить маршрут книги по памяти Эха"
    goto sc16g
  choice "Попросить доступ у библиотекаря"
    goto sc16d
  choice "Пробраться к закрытому каталогу"
    goto sc16e
  end
end
menu
choice "Восстановить маршрут книги по памяти Эха"
  goto sc16g
choice "Попросить доступ у библиотекаря"
  goto sc16d
choice "Пробраться к закрытому каталогу"
  goto sc16e
choice "Следовать за Кейном"
  goto sc16f
end

# sc16_librarian_echo
scene sc16d
set archive_way = 1
set clue_dean_timeline = 1
set clue_dean = 1
bg academy_library
hide all
"Я возвращаюсь к библиотекарю и прошу хотя бы сверить даты в доступных записях."
librarian: "Последняя запись Элиана датирована ночью эксперимента. На следующий день архив уже опечатали."
"У меня теперь есть дата, которую Кейн не сможет легко объяснить."
goto sc17b

# sc16_restricted_echo
scene sc16e
set archive_way = 2
set clue_book = 1
set kane_suspicion = 1
bg library_restricted_archive
hide all
"Когда появляется возможность, я проскальзываю в закрытый архив. Нахожу страницу схемы с четырьмя входами и одним стоком, но срабатывает сторожевой знак; приходится поспешно выйти."
goto sc17b

# sc16_follow_kane_echo
scene sc16f
set archive_way = 3
set clue_kane = 1
set clue_siphon = 1
bg library_service_staircase
hide all
"У служебной лестницы Кейн оставляет короб с журналами. Дождавшись его ухода, читаю ведомость: кристаллы еженедельно переносят к центральной башне."
goto sc17b

# sc16_memory
scene sc16g
set clue_book = 1
set clue_dean_timeline = 1
bg academy_library
hide all
"По памяти петли я нахожу скрытую карточку и описание изменения маршрута кристаллов."
goto sc17b

# sc17_search_routes
scene sc17a
bg academy_library
hide all
"В читальном зале я встречаю Нику и показываю ей то, что удалось узнать. Она отмечает возможные связи между исчезновением декана, закрытым архивом и центральной башней."
bg academy_library_right
show nika thoughtful pos=right focusx=0.593214 focusy=0.373685 scale=0.747370
nika: "Похоже, все эти следы ведут к центру. Но нам ещё нужно понять почему."
menu
choice "Проверить хронологию исчезновения Элиана"
  hide all
  set clue_dean = 1
  set clue_dean_timeline = 1
  bg academy_library
  hide all
  "Сверяю доступные записи: последняя отметка Элиана совпадает с днём закрытия Контура. Версия о его добровольном отъезде вызывает всё больше сомнений."
choice "Проследить путь кристаллов"
  hide all
  set clue_siphon = 1
  bg academy_library
  hide all
  "По доступным сведениям восстанавливаю схему: кристаллы факультетов направляют силу в одну точку, а обратный поток почти исчез."
choice "Разобрать страницу о временных петлях"
  hide all
  if clue_book == 0
    hide all
    bg academy_library
    hide all
    "Без точного номера книги удаётся найти лишь повреждённую запись о выдаче. След снова ведёт к Кейну."
    set clue_kane = 1
    goto sc18a
  end
  set clue_grey = 1
  bg academy_library
  hide all
  "Элиан писал о резонансных откатах: память сохраняется, а каждый повтор разрушает связь с Эфиром."
end
goto sc18a

# sc17_search_routes_echo
scene sc17b
bg academy_library
hide all
"В читальном зале я встречаю Нику и показываю ей то, что удалось узнать. Она отмечает возможные связи между исчезновением декана, закрытым архивом и центральной башней."
bg academy_library_right
show nika thoughtful pos=right focusx=0.593214 focusy=0.373685 scale=0.747370
nika: "Похоже, все эти следы ведут к центру. Но нам ещё нужно понять почему."
menu
choice "Проверить хронологию исчезновения Элиана"
  hide all
  set clue_dean = 1
  set clue_dean_timeline = 1
  bg academy_library
  hide all
  "Сверяю доступные записи: последняя отметка Элиана совпадает с днём закрытия Контура. Версия о его добровольном отъезде вызывает всё больше сомнений."
choice "Проследить путь кристаллов"
  hide all
  set clue_siphon = 1
  bg academy_library
  hide all
  "По доступным сведениям восстанавливаю схему: кристаллы факультетов направляют силу в одну точку, а обратный поток почти исчез."
choice "Разобрать страницу о временных петлях"
  hide all
  if clue_book == 0
    hide all
    bg academy_library
    hide all
    "Без точного номера книги удаётся найти лишь повреждённую запись о выдаче. След снова ведёт к Кейну."
    set clue_kane = 1
    goto sc18b
  end
  set clue_grey = 1
  bg academy_library
  hide all
  "Элиан писал о резонансных откатах: память сохраняется, а каждый повтор разрушает связь с Эфиром."
end
goto sc18b

# sc18_kane_office
scene sc18a
bg kane_office
hide all
"Закончив поиски в библиотеке, я отправляюсь к Кейну за объяснениями. Магистр принимает меня в кабинете с закрытыми шторами. На столе лежит схема Контура с перечёркнутым знаком Эфира."
show kane persuasive pos=center focusx=0.491660 focusy=0.372006 scale=0.744012
kane: "Любопытство иногда опаснее незнания. Чего ты хочешь?"
menu
choice "Спросить об исчезнувшем Элиане"
  hide all
  set clue_kane = 1
  show kane neutral pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
  kane: "Он решил, что академии можно помочь, нарушив её правила. Это стоило ему слишком дорого."
  if clue_dean_timeline == 1
    hide all
    set proof_strength = proof_strength + 1
    show kane scared pos=center focusx=0.500000 focusy=0.372006 scale=0.744012
    tom: "Записи говорят, что он был здесь в ночь исчезновения. Вы скрываете правду."
    "Впервые Кейн не находит ответа сразу."
    goto sc19a
  end
choice "Предъявить подозрения о кристаллах"
  hide all
  if clue_siphon == 0
    hide all
    "Без журнала Кейн легко отводит вопрос. Я ухожу, решив искать подтверждения вне его кабинета."
    goto sc19a
  end
  set clue_kane = 1
  set kane_suspicion = 1
  hide all
  tom: "На схеме четыре источника и один сток. Почему энергия не возвращается?"
  show kane persuasive pos=center focusx=0.491660 focusy=0.372006 scale=0.744012
  kane: "Потому что иногда, чтобы спасти целое, приходится взять у каждого понемногу."
choice "Притвориться, что ищу учебник"
  hide all
  set kane_suspicion = 1
  show kane neutral pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
  kane: "Учебники на втором этаже. А запрещённые архивы оставь старшим."
  "Я выхожу и ещё у двери слышу, как Кейн просит усилить охрану."
choice "Обвинить Кейна прямо"
  hide all
  set kane_suspicion = 1
  show kane scared pos=center focusx=0.500000 focusy=0.372006 scale=0.744012
  kane: "Ты ещё не знаешь, что я пытаюсь предотвратить."
  "Его слова звучат не как угроза, а как признание в страхе."
end
goto sc19a

# sc18_kane_office_echo
scene sc18b
bg kane_office
hide all
"Закончив поиски в библиотеке, я отправляюсь к Кейну за объяснениями. Магистр принимает меня в кабинете с закрытыми шторами. На столе лежит схема Контура с перечёркнутым знаком Эфира."
show kane persuasive pos=center focusx=0.491660 focusy=0.372006 scale=0.744012
kane: "Любопытство иногда опаснее незнания. Чего ты хочешь?"
menu
choice "Спросить об исчезнувшем Элиане"
  hide all
  set clue_kane = 1
  show kane neutral pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
  kane: "Он решил, что академии можно помочь, нарушив её правила. Это стоило ему слишком дорого."
  if clue_dean_timeline == 1
    hide all
    set proof_strength = proof_strength + 1
    show kane scared pos=center focusx=0.500000 focusy=0.372006 scale=0.744012
    tom: "Записи говорят, что он был здесь в ночь исчезновения. Вы скрываете правду."
    "Впервые Кейн не находит ответа сразу."
    goto sc19b
  end
choice "Предъявить подозрения о кристаллах"
  hide all
  if clue_siphon == 0
    hide all
    "Без журнала Кейн легко отводит вопрос. Я ухожу, решив искать подтверждения вне его кабинета."
    goto sc19b
  end
  set clue_kane = 1
  set kane_suspicion = 1
  hide all
  tom: "На схеме четыре источника и один сток. Почему энергия не возвращается?"
  show kane persuasive pos=center focusx=0.491660 focusy=0.372006 scale=0.744012
  kane: "Потому что иногда, чтобы спасти целое, приходится взять у каждого понемногу."
choice "Притвориться, что ищу учебник"
  hide all
  set kane_suspicion = 1
  show kane neutral pos=center focusx=0.502674 focusy=0.373251 scale=0.746501
  kane: "Учебники на втором этаже. А запрещённые архивы оставь старшим."
  "Я выхожу и ещё у двери слышу, как Кейн просит усилить охрану."
choice "Обвинить Кейна прямо"
  hide all
  set kane_suspicion = 1
  show kane scared pos=center focusx=0.500000 focusy=0.372006 scale=0.744012
  kane: "Ты ещё не знаешь, что я пытаюсь предотвратить."
  "Его слова звучат не как угроза, а как признание в страхе."
end
goto sc19b

# sc19_investigation_hub
scene sc19a
bg ether_investigation_room
hide all
"После разговора с Кейном возвращаюсь в обсерваторию и передаю Вельду то, что выяснил. Профессор отмечает на карте три направления; за оставшуюся часть дня мы успеем проверить не все."
menu
choice "Проверить водные каналы Аквы"
  goto sc19c
choice "Исследовать мёртвый участок парка"
  goto sc19g
choice "Проследить за Кейном"
  goto sc19k
end

# sc19_investigation_hub_echo
scene sc19b
bg ether_investigation_room
hide all
"После разговора с Кейном возвращаюсь в обсерваторию и передаю Вельду то, что выяснил. Профессор отмечает на карте три направления; за оставшуюся часть дня мы успеем проверить не все."
menu
choice "Проверить водные каналы Аквы"
  goto sc19e
choice "Исследовать мёртвый участок парка"
  goto sc19i
choice "Проследить за Кейном"
  goto sc19m
end

# sc19a_mira
scene sc19c
hide all
bg academy_water_canals_cg
"Я отправляюсь к водным каналам и обращаюсь к Мире из Аквы. Она показывает участок, где вода больше не удерживает следы вчерашних заклинаний."
set mira_met = 1
bg academy_water_canals
show mira alarmed pos=center focusx=0.457643 focusy=0.372647 scale=0.745294
mira: "Вода никуда не делась. Она теряет магическую память. Кто-то забирает способность откликаться."
menu
choice "Поверить Мире и вместе снять показания"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set rel_mira = rel_mira + 1
  set clue_mira = 1
  show mira relieved pos=center focusx=0.457643 focusy=0.370844 scale=0.741689
  "Мира записывает показания вместе со мной. Её данные подтверждают отток к центральной башне."
choice "Настаивать на измерениях и независимом доказательстве"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set clue_mira = 1
  set proof_strength = proof_strength + 1
  show mira thoughtful pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
  mira: "Правильно, что хочешь проверить. Давай снимем показания: доверие не заменяет точных данных."
choice "Поспешить обратно с её наблюдением"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  show mira neutral pos=center focusx=0.482965 focusy=0.371872 scale=0.743745
  "Я запоминаю её рассказ, но не забираю журнал измерений. Позднее может не хватить именно бумаги."
end
goto sc20a

# sc19a_mira_step1
scene sc19d
hide all
bg academy_water_canals_cg
"Я отправляюсь к водным каналам и обращаюсь к Мире из Аквы. Она показывает участок, где вода больше не удерживает следы вчерашних заклинаний."
set mira_met = 1
bg academy_water_canals
show mira alarmed pos=center focusx=0.457643 focusy=0.372647 scale=0.745294
mira: "Вода никуда не делась. Она теряет магическую память. Кто-то забирает способность откликаться."
menu
choice "Поверить Мире и вместе снять показания"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set rel_mira = rel_mira + 1
  set clue_mira = 1
  show mira relieved pos=center focusx=0.457643 focusy=0.370844 scale=0.741689
  "Мира записывает показания вместе со мной. Её данные подтверждают отток к центральной башне."
choice "Настаивать на измерениях и независимом доказательстве"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set clue_mira = 1
  set proof_strength = proof_strength + 1
  show mira thoughtful pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
  mira: "Правильно, что хочешь проверить. Давай снимем показания: доверие не заменяет точных данных."
choice "Поспешить обратно с её наблюдением"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  show mira neutral pos=center focusx=0.482965 focusy=0.371872 scale=0.743745
  "Я запоминаю её рассказ, но не забираю журнал измерений. Позднее может не хватить именно бумаги."
end
goto sc21a

# sc19a_mira_echo
scene sc19e
hide all
bg academy_water_canals_cg
"Я отправляюсь к водным каналам и обращаюсь к Мире из Аквы. Она показывает участок, где вода больше не удерживает следы вчерашних заклинаний."
set mira_met = 1
bg academy_water_canals
show mira alarmed pos=center focusx=0.457643 focusy=0.372647 scale=0.745294
mira: "Вода никуда не делась. Она теряет магическую память. Кто-то забирает способность откликаться."
menu
choice "Поверить Мире и вместе снять показания"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set rel_mira = rel_mira + 1
  set clue_mira = 1
  show mira relieved pos=center focusx=0.457643 focusy=0.370844 scale=0.741689
  "Мира записывает показания вместе со мной. Её данные подтверждают отток к центральной башне."
choice "Настаивать на измерениях и независимом доказательстве"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set clue_mira = 1
  set proof_strength = proof_strength + 1
  show mira thoughtful pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
  mira: "Правильно, что хочешь проверить. Давай снимем показания: доверие не заменяет точных данных."
choice "Поспешить обратно с её наблюдением"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  show mira neutral pos=center focusx=0.482965 focusy=0.371872 scale=0.743745
  "Я запоминаю её рассказ, но не забираю журнал измерений. Позднее может не хватить именно бумаги."
end
goto sc20b

# sc19a_mira_echo_step1
scene sc19f
hide all
bg academy_water_canals_cg
"Я отправляюсь к водным каналам и обращаюсь к Мире из Аквы. Она показывает участок, где вода больше не удерживает следы вчерашних заклинаний."
set mira_met = 1
bg academy_water_canals
show mira alarmed pos=center focusx=0.457643 focusy=0.372647 scale=0.745294
mira: "Вода никуда не делась. Она теряет магическую память. Кто-то забирает способность откликаться."
menu
choice "Поверить Мире и вместе снять показания"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set rel_mira = rel_mira + 1
  set clue_mira = 1
  show mira relieved pos=center focusx=0.457643 focusy=0.370844 scale=0.741689
  "Мира записывает показания вместе со мной. Её данные подтверждают отток к центральной башне."
choice "Настаивать на измерениях и независимом доказательстве"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  set clue_mira = 1
  set proof_strength = proof_strength + 1
  show mira thoughtful pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
  mira: "Правильно, что хочешь проверить. Давай снимем показания: доверие не заменяет точных данных."
choice "Поспешить обратно с её наблюдением"
  hide all
  set route_mira = 1
  set route_count = route_count + 1
  show mira neutral pos=center focusx=0.482965 focusy=0.371872 scale=0.743745
  "Я запоминаю её рассказ, но не забираю журнал измерений. Позднее может не хватить именно бумаги."
end
goto sc21b

# sc19b_dead_patch
scene sc19g
bg academy_dead_park
hide all
"В другой части академического парка фонари погасли, а трава посерела. Вода течёт, но кристаллы рядом не откликаются на неё."
menu
choice "Взять образец и измерить резонанс"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  hide all
  "Пустота в почве совпадает с ритмом оттока кристаллов. Моя магия впервые находит источник, а не только след."
choice "Спросить Вельда о прежнем эксперименте"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set evidence_veld = 1
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  "Я прошу Вельда подойти к мёртвому участку и объяснить, напоминает ли это прежний опыт."
  bg academy_dead_park_right
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Холт, Элиан и я строили Контур ради равновесия. Тогда мы ещё не знали, во что он превратится."
choice "Попробовать привлечь Алекса к проверке огня"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  if rel_alex < 1
    hide all
    bg academy_dead_park_left
    show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
    "Алекс отказывается помогать. Я фиксирую мёртвый участок сам, но не получаю независимого свидетельства Игниса."
    goto sc20a
  end
  set rel_alex = rel_alex + 1
  set clue_siphon = 1
  "Алекс соглашается проверить, как его магия ведёт себя на этом участке."
  bg academy_dead_park_left
  show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
  alex: "Мой огонь гаснет здесь раньше, чем я успеваю произнести формулу. Значит, проблема реальная."
end
goto sc20a

# sc19b_dead_patch_step1
scene sc19h
bg academy_dead_park
hide all
"В другой части академического парка фонари погасли, а трава посерела. Вода течёт, но кристаллы рядом не откликаются на неё."
menu
choice "Взять образец и измерить резонанс"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  hide all
  "Пустота в почве совпадает с ритмом оттока кристаллов. Моя магия впервые находит источник, а не только след."
choice "Спросить Вельда о прежнем эксперименте"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set evidence_veld = 1
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  "Я прошу Вельда подойти к мёртвому участку и объяснить, напоминает ли это прежний опыт."
  bg academy_dead_park_right
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Холт, Элиан и я строили Контур ради равновесия. Тогда мы ещё не знали, во что он превратится."
choice "Попробовать привлечь Алекса к проверке огня"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  if rel_alex < 1
    hide all
    bg academy_dead_park_left
    show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
    "Алекс отказывается помогать. Я фиксирую мёртвый участок сам, но не получаю независимого свидетельства Игниса."
    goto sc21a
  end
  set rel_alex = rel_alex + 1
  set clue_siphon = 1
  "Алекс соглашается проверить, как его магия ведёт себя на этом участке."
  bg academy_dead_park_left
  show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
  alex: "Мой огонь гаснет здесь раньше, чем я успеваю произнести формулу. Значит, проблема реальная."
end
goto sc21a

# sc19b_dead_patch_echo
scene sc19i
bg academy_dead_park
hide all
"В другой части академического парка фонари погасли, а трава посерела. Вода течёт, но кристаллы рядом не откликаются на неё."
menu
choice "Взять образец и измерить резонанс"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  hide all
  "Пустота в почве совпадает с ритмом оттока кристаллов. Моя магия впервые находит источник, а не только след."
choice "Спросить Вельда о прежнем эксперименте"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set evidence_veld = 1
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  "Я прошу Вельда подойти к мёртвому участку и объяснить, напоминает ли это прежний опыт."
  bg academy_dead_park_right
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Холт, Элиан и я строили Контур ради равновесия. Тогда мы ещё не знали, во что он превратится."
choice "Попробовать привлечь Алекса к проверке огня"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  if rel_alex < 1
    hide all
    bg academy_dead_park_left
    show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
    "Алекс отказывается помогать. Я фиксирую мёртвый участок сам, но не получаю независимого свидетельства Игниса."
    goto sc20b
  end
  set rel_alex = rel_alex + 1
  set clue_siphon = 1
  "Алекс соглашается проверить, как его магия ведёт себя на этом участке."
  bg academy_dead_park_left
  show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
  alex: "Мой огонь гаснет здесь раньше, чем я успеваю произнести формулу. Значит, проблема реальная."
end
goto sc20b

# sc19b_dead_patch_echo_step1
scene sc19j
bg academy_dead_park
hide all
"В другой части академического парка фонари погасли, а трава посерела. Вода течёт, но кристаллы рядом не откликаются на неё."
menu
choice "Взять образец и измерить резонанс"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  hide all
  "Пустота в почве совпадает с ритмом оттока кристаллов. Моя магия впервые находит источник, а не только след."
choice "Спросить Вельда о прежнем эксперименте"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  set evidence_veld = 1
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  "Я прошу Вельда подойти к мёртвому участку и объяснить, напоминает ли это прежний опыт."
  bg academy_dead_park_right
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Холт, Элиан и я строили Контур ради равновесия. Тогда мы ещё не знали, во что он превратится."
choice "Попробовать привлечь Алекса к проверке огня"
  hide all
  set route_patch = 1
  set route_count = route_count + 1
  if rel_alex < 1
    hide all
    bg academy_dead_park_left
    show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
    "Алекс отказывается помогать. Я фиксирую мёртвый участок сам, но не получаю независимого свидетельства Игниса."
    goto sc21b
  end
  set rel_alex = rel_alex + 1
  set clue_siphon = 1
  "Алекс соглашается проверить, как его магия ведёт себя на этом участке."
  bg academy_dead_park_left
  show alex worried pos=left focusx=0.437546 focusy=0.370588 scale=0.741176
  alex: "Мой огонь гаснет здесь раньше, чем я успеваю произнести формулу. Значит, проблема реальная."
end
goto sc21b

# sc19c_kane_watch
scene sc19k
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"У служебных ворот центральной башни я устраиваюсь так, чтобы не попасться страже. Вскоре Кейн появляется с ящиком кристаллов."
menu
choice "Следовать за ним и запомнить маршрут"
  goto sc19o
choice "Попросить Рена или Алекса отвлечь охрану"
  hide all
  if rel_ren >= 1
    hide all
    set rel_ren = rel_ren + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_ren = 1
    set clue_kane = 1
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "Я отвлеку печать, а ты посмотри, куда уходят кристаллы. Только осторожно."
    "Пока Рен отвлекает внимание охраны, я замечаю, куда уносят ящик."
    goto sc20a
  end
  if rel_alex >= 1
    hide all
    set rel_alex = rel_alex + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_kane = 1
    bg central_tower_service_gate_left
    show alex confident pos=left focusx=0.432204 focusy=0.371615 scale=0.743230
    alex: "Я покажу огонь стражникам. Один раз, и мы в расчёте."
    "Пользуюсь его сигналом и слежу за движением кристаллов."
    goto sc20a
  end
  bg central_tower_service_gate
  hide all
  "Ни Рен, ни Алекс не готовы рисковать без доверия. Приходится наблюдать издалека."
  goto sc19o
choice "Проследить за потоками собственным резонансом"
  hide all
  set route_kane = 1
  set route_count = route_count + 1
  if resonance_control < 1
    hide all
    bg central_tower_service_gate
    hide all
    "Слабый контроль не позволяет удержать нити. Я запоминаю лишь направление под башней."
    goto sc20a
  end
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  bg central_tower_service_gate
  hide all
  "Я вижу четыре потока, насильно сведённые в один."
  goto sc20a
end

# sc19c_kane_watch_step1
scene sc19l
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"У служебных ворот центральной башни я устраиваюсь так, чтобы не попасться страже. Вскоре Кейн появляется с ящиком кристаллов."
menu
choice "Следовать за ним и запомнить маршрут"
  goto sc19p
choice "Попросить Рена или Алекса отвлечь охрану"
  hide all
  if rel_ren >= 1
    hide all
    set rel_ren = rel_ren + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_ren = 1
    set clue_kane = 1
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "Я отвлеку печать, а ты посмотри, куда уходят кристаллы. Только осторожно."
    "Пока Рен отвлекает внимание охраны, я замечаю, куда уносят ящик."
    goto sc21a
  end
  if rel_alex >= 1
    hide all
    set rel_alex = rel_alex + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_kane = 1
    bg central_tower_service_gate_left
    show alex confident pos=left focusx=0.432204 focusy=0.371615 scale=0.743230
    alex: "Я покажу огонь стражникам. Один раз, и мы в расчёте."
    "Пользуюсь его сигналом и слежу за движением кристаллов."
    goto sc21a
  end
  bg central_tower_service_gate
  hide all
  "Ни Рен, ни Алекс не готовы рисковать без доверия. Приходится наблюдать издалека."
  goto sc19p
choice "Проследить за потоками собственным резонансом"
  hide all
  set route_kane = 1
  set route_count = route_count + 1
  if resonance_control < 1
    hide all
    bg central_tower_service_gate
    hide all
    "Слабый контроль не позволяет удержать нити. Я запоминаю лишь направление под башней."
    goto sc21a
  end
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  bg central_tower_service_gate
  hide all
  "Я вижу четыре потока, насильно сведённые в один."
  goto sc21a
end

# sc19c_kane_watch_echo
scene sc19m
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"У служебных ворот центральной башни я устраиваюсь так, чтобы не попасться страже. Вскоре Кейн появляется с ящиком кристаллов."
menu
choice "Следовать за ним и запомнить маршрут"
  goto sc19q
choice "Попросить Рена или Алекса отвлечь охрану"
  hide all
  if rel_ren >= 1
    hide all
    set rel_ren = rel_ren + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_ren = 1
    set clue_kane = 1
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "Я отвлеку печать, а ты посмотри, куда уходят кристаллы. Только осторожно."
    "Пока Рен отвлекает внимание охраны, я замечаю, куда уносят ящик."
    goto sc20b
  end
  if rel_alex >= 1
    hide all
    set rel_alex = rel_alex + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_kane = 1
    bg central_tower_service_gate_left
    show alex confident pos=left focusx=0.432204 focusy=0.371615 scale=0.743230
    alex: "Я покажу огонь стражникам. Один раз, и мы в расчёте."
    "Пользуюсь его сигналом и слежу за движением кристаллов."
    goto sc20b
  end
  bg central_tower_service_gate
  hide all
  "Ни Рен, ни Алекс не готовы рисковать без доверия. Приходится наблюдать издалека."
  goto sc19q
choice "Проследить за потоками собственным резонансом"
  hide all
  set route_kane = 1
  set route_count = route_count + 1
  if resonance_control < 1
    hide all
    bg central_tower_service_gate
    hide all
    "Слабый контроль не позволяет удержать нити. Я запоминаю лишь направление под башней."
    goto sc20b
  end
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  bg central_tower_service_gate
  hide all
  "Я вижу четыре потока, насильно сведённые в один."
  goto sc20b
end

# sc19c_kane_watch_echo_step1
scene sc19n
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"У служебных ворот центральной башни я устраиваюсь так, чтобы не попасться страже. Вскоре Кейн появляется с ящиком кристаллов."
menu
choice "Следовать за ним и запомнить маршрут"
  goto sc19r
choice "Попросить Рена или Алекса отвлечь охрану"
  hide all
  if rel_ren >= 1
    hide all
    set rel_ren = rel_ren + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_ren = 1
    set clue_kane = 1
    show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
    ren: "Я отвлеку печать, а ты посмотри, куда уходят кристаллы. Только осторожно."
    "Пока Рен отвлекает внимание охраны, я замечаю, куда уносят ящик."
    goto sc21b
  end
  if rel_alex >= 1
    hide all
    set rel_alex = rel_alex + 1
    set route_kane = 1
    set route_count = route_count + 1
    set clue_kane = 1
    bg central_tower_service_gate_left
    show alex confident pos=left focusx=0.432204 focusy=0.371615 scale=0.743230
    alex: "Я покажу огонь стражникам. Один раз, и мы в расчёте."
    "Пользуюсь его сигналом и слежу за движением кристаллов."
    goto sc21b
  end
  bg central_tower_service_gate
  hide all
  "Ни Рен, ни Алекс не готовы рисковать без доверия. Приходится наблюдать издалека."
  goto sc19r
choice "Проследить за потоками собственным резонансом"
  hide all
  set route_kane = 1
  set route_count = route_count + 1
  if resonance_control < 1
    hide all
    bg central_tower_service_gate
    hide all
    "Слабый контроль не позволяет удержать нити. Я запоминаю лишь направление под башней."
    goto sc21b
  end
  set resonance_control = resonance_control + 1
  set clue_siphon = 1
  bg central_tower_service_gate
  hide all
  "Я вижу четыре потока, насильно сведённые в один."
  goto sc21b
end

# sc19c_follow
scene sc19o
set route_kane = 1
set route_count = route_count + 1
set clue_kane = 1
set clue_siphon = 1
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"Я вижу, как ящик опускают под центральную башню. Оттуда не доносится ни единого обратного импульса."
goto sc20a

# sc19c_follow_step1
scene sc19p
set route_kane = 1
set route_count = route_count + 1
set clue_kane = 1
set clue_siphon = 1
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"Я вижу, как ящик опускают под центральную башню. Оттуда не доносится ни единого обратного импульса."
goto sc21a

# sc19c_follow_echo
scene sc19q
set route_kane = 1
set route_count = route_count + 1
set clue_kane = 1
set clue_siphon = 1
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"Я вижу, как ящик опускают под центральную башню. Оттуда не доносится ни единого обратного импульса."
goto sc20b

# sc19c_follow_echo_step1
scene sc19r
set route_kane = 1
set route_count = route_count + 1
set clue_kane = 1
set clue_siphon = 1
bg central_tower_service_gate_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
"Я вижу, как ящик опускают под центральную башню. Оттуда не доносится ни единого обратного импульса."
goto sc21b

# sc20_second_lead
scene sc20a
bg ether_investigation_room
hide all
"Возвращаюсь к карте в обсерватории. Одно направление уже проверено; пока не стемнело, нужно сверить результат с независимым источником."
if route_mira == 1
  hide all
  menu
  choice "Проверить мёртвый участок парка"
    goto sc19h
  choice "Проследить за Кейном"
    goto sc19l
  end
end
if route_patch == 1
  hide all
  menu
  choice "Сверить данные с каналами Аквы и Мирой"
    goto sc19d
  choice "Проследить за Кейном"
    goto sc19l
  end
end
hide all
menu
choice "Проверить водные каналы Аквы"
  goto sc19d
choice "Исследовать мёртвый участок парка"
  goto sc19h
end

# sc20_second_lead_echo_step1
scene sc20b
bg ether_investigation_room
hide all
"Возвращаюсь к карте в обсерватории. Одно направление уже проверено; пока не стемнело, нужно сверить результат с независимым источником."
if route_mira == 1
  hide all
  menu
  choice "Проверить мёртвый участок парка"
    goto sc19j
  choice "Проследить за Кейном"
    goto sc19n
  end
end
if route_patch == 1
  hide all
  menu
  choice "Сверить данные с каналами Аквы и Мирой"
    goto sc19f
  choice "Проследить за Кейном"
    goto sc19n
  end
end
hide all
menu
choice "Проверить водные каналы Аквы"
  goto sc19f
choice "Исследовать мёртвый участок парка"
  goto sc19j
end

# sc21_evidence_board
scene sc21a
set evidence_count = clue_dean_timeline + clue_book + clue_siphon + clue_kane + clue_mira + clue_ren + clue_test + clue_holt + evidence_veld
bg ether_investigation_room
hide all
"К вечеру я возвращаюсь в гостиную после второй проверки. На столе — карта и собранные материалы. Следы указывают на Контур Баланса, но уверенность зависит от того, какие подтверждения удалось найти."
menu
choice "Сопоставить улики и сделать осторожный вывод"
  hide all
  if evidence_count >= 3 -> sc21c
  if evidence_count >= 2 -> sc21e
  set proof_strength = 1
  hide all
  "Связь очевидна, но фактов пока мало."
choice "Попросить Лиру и Марка проверить мой вывод"
  hide all
  set rel_lira = rel_lira + 1
  set rel_mark = rel_mark + 1
  bg ether_investigation_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Давай сверим твои наблюдения с нашими. Даже во сне нельзя судить обо всём по одному образу."
  bg ether_investigation_room_right
  show mark sarcastic pos=right focusx=0.544618 focusy=0.372500 scale=0.745000
  mark: "Согласен. Не будем принимать страх за доказательство."
  if evidence_count >= 3 -> sc21c
  if evidence_count >= 1 -> sc21e
  set proof_strength = 1
choice "Положиться на первое впечатление"
  hide all
  set proof_strength = 1
  bg ether_investigation_room_right
  show nika overwhelmed pos=right focusx=0.577606 focusy=0.373425 scale=0.746850
  "Я слишком тороплюсь с выводом. Ника молчит, и это молчание настораживает."
end
goto sc22a

# sc21_evidence_board_echo
scene sc21b
set evidence_count = clue_dean_timeline + clue_book + clue_siphon + clue_kane + clue_mira + clue_ren + clue_test + clue_holt + evidence_veld
bg ether_investigation_room
hide all
"К вечеру я возвращаюсь в гостиную после второй проверки. На столе — карта и собранные материалы. Следы указывают на Контур Баланса, но уверенность зависит от того, какие подтверждения удалось найти."
menu
choice "Сопоставить улики и сделать осторожный вывод"
  hide all
  if evidence_count >= 3 -> sc21d
  if evidence_count >= 2 -> sc21f
  set proof_strength = 1
  hide all
  "Связь очевидна, но фактов пока мало."
choice "Попросить Лиру и Марка проверить мой вывод"
  hide all
  set rel_lira = rel_lira + 1
  set rel_mark = rel_mark + 1
  bg ether_investigation_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Давай сверим твои наблюдения с нашими. Даже во сне нельзя судить обо всём по одному образу."
  bg ether_investigation_room_right
  show mark sarcastic pos=right focusx=0.544618 focusy=0.372500 scale=0.745000
  mark: "Согласен. Не будем принимать страх за доказательство."
  if evidence_count >= 3 -> sc21d
  if evidence_count >= 1 -> sc21f
  set proof_strength = 1
choice "Положиться на первое впечатление"
  hide all
  set proof_strength = 1
  bg ether_investigation_room_right
  show nika overwhelmed pos=right focusx=0.577606 focusy=0.373425 scale=0.746850
  "Я слишком тороплюсь с выводом. Ника молчит, и это молчание настораживает."
end
goto sc22b

# sc21_proof_three
scene sc21c
set proof_strength = 3
bg ether_investigation_room
hide all
"Мы можем показать, что потоки не теряются сами: их направляют в центральный кристалл."
goto sc22a

# sc21_proof_three_echo
scene sc21d
set proof_strength = 3
bg ether_investigation_room
hide all
"Мы можем показать, что потоки не теряются сами: их направляют в центральный кристалл."
goto sc22b

# sc21_proof_two
scene sc21e
set proof_strength = 2
bg ether_investigation_room
hide all
"Версия убедительна, хотя некоторые детали остаются скрытыми."
goto sc22a

# sc21_proof_two_echo
scene sc21f
set proof_strength = 2
bg ether_investigation_room
hide all
"Версия убедительна, хотя некоторые детали остаются скрытыми."
goto sc22b

# sc22_trap
scene sc22a
bg ether_common_room
hide all
"Отложив бумаги, я присаживаюсь у камина передохнуть. Усталость берёт своё: я ненадолго засыпаю прямо в гостиной."
bg dream_corridor_trap
"Во сне я снова в обсерватории, но теперь любая дверь ведёт обратно в один коридор. Серый ждёт у лестницы, стены сжимаются с каждым шагом."
bg dream_corridor_trap_left
show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
grey: "Здесь не поможет сила. Ты либо изменишь путь, либо вернёшься назад."
if skill_dream == 1
  show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
  menu
  choice "Открыть новую дверь с помощью навыка Лиры"
    hide all
    set resonance_control = resonance_control + 1
    bg dream_corridor_trap
    "Вспоминаю утреннее занятие с Лирой. В этом сне её совет звучит почти как живой голос."
    bg dream_corridor_trap_left
    show lira dream_focus pos=left focusx=0.326109 focusy=0.350711 scale=0.701423
    lira: "Ты можешь представить дверь, но шагнуть должен сам."
    "Я раскрываю проход там, где его не было."
    goto sc23a
  choice "Разорвать ловушку грубой силой"
    goto sc22c
  choice "Сдаться и вернуться к библиотеке (Эхо 2)"
    goto sc22_surrender
  end
end
if skill_emotion == 1
  show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
  menu
  choice "Разделить страх по совету Марка"
    hide all
    set rel_mark = rel_mark + 1
    bg dream_corridor_trap
    "Вспоминаю, чему утром учил Марк. Его слова звучат в моей памяти."
    bg dream_corridor_trap_right
    show mark emotion_focus pos=right focusx=0.602105 focusy=0.372042 scale=0.744083
    mark: "Страх не враг. Дай ему пройти сквозь тебя."
    "Стены перестают давить, когда я признаю, что боюсь."
    goto sc23a
  choice "Разорвать ловушку грубой силой"
    goto sc22c
  choice "Сдаться и вернуться к библиотеке (Эхо 2)"
    goto sc22_surrender
  end
end
show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
menu
choice "Выбрать разрыв между вероятностями"
  hide all
  set rel_nika = rel_nika + 1
  bg dream_corridor_trap
  "Вместо того чтобы искать правильную дверь, я вспоминаю совет Ники."
  bg dream_corridor_trap_right
  show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
  nika: "Выбери исход, даже если не можешь доказать, что он лучший."
  "Я шагаю в промежуток между двумя версиями коридора."
  goto sc23a
choice "Разорвать ловушку грубой силой"
  goto sc22c
choice "Сдаться и вернуться к библиотеке (Эхо 2)"
  goto sc22_surrender
end

# sc22_trap_echo
scene sc22b
bg ether_common_room
hide all
"Отложив бумаги, я присаживаюсь у камина передохнуть. Усталость берёт своё: я ненадолго засыпаю прямо в гостиной."
bg dream_corridor_trap
"Во сне я снова в обсерватории, но теперь любая дверь ведёт обратно в один коридор. Серый ждёт у лестницы, стены сжимаются с каждым шагом."
bg dream_corridor_trap_left
show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
grey: "Здесь не поможет сила. Ты либо изменишь путь, либо вернёшься назад."
hide all
bg dream_corridor_trap
hide all
"В памяти остаётся карта прошлого сна. Повторять Эхо нельзя, но его урок остаётся со мной."
bg dream_corridor_trap_left
show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
menu
choice "Использовать изученный навык и память Эха"
  hide all
  set self_acceptance = self_acceptance + 1
  bg dream_corridor_trap
  show grey defeated pos=center focusx=0.552709 focusy=0.219000 scale=0.438000
  "Я использую память о прошлой ошибке и выхожу без нового отката."
  goto sc23a
choice "Прорваться силой"
  goto sc22c
end

# sc22_force
scene sc22c
if resonance_control < 1
  show grey aggressive pos=center focusx=0.500000 focusy=0.200500 scale=0.401000
  "Выход даётся ценой боли. Связь с Эфиром едва не рвётся."
  goto sc23a
end
set resonance_control = resonance_control - 1
bg dream_corridor_trap
hide all
"Я вырываюсь, оставив на ладони серебряный ожог."
goto sc23a

# sc22_surrender
scene sc22_surrender
set old_archive = archive_way
set echo2_used = 1
set echo_strain = echo_strain + 1
set clue_dean = a2_clue_dean
set clue_dean_timeline = a2_clue_dean_timeline
set clue_kane = a2_clue_kane
set clue_ren = a2_clue_ren
set rel_nika = a2_rel_nika
set rel_mira = a2_rel_mira
set rel_alex = a2_rel_alex
set rel_ren = a2_rel_ren
set rel_lira = a2_rel_lira
set rel_mark = a2_rel_mark
set clue_veld = a2_clue_veld
set evidence_veld = a2_evidence_veld
set mira_met = a2_mira_met
set clue_book = a2_clue_book
set clue_siphon = a2_clue_siphon
set clue_mira = a2_clue_mira
set resonance_control = a2_resonance_control
set proof_strength = a2_proof_strength
set route_mira = 0
set route_patch = 0
set route_kane = 0
set route_count = 0
set evidence_count = 0
set kane_suspicion = 0
show grey threatening pos=left focusx=0.404749 focusy=0.334665 scale=0.669329
"Коридор схлопывается. Время возвращает меня в библиотеку; память остаётся, но Эфир становится нестабильнее."
goto sc16c

# sc23_after_trap
scene sc23a
bg ether_common_room
hide all
"Я открываю глаза на диване в гостиной. Лира, Марк и Ника рядом: для них прошло несколько минут, для меня — целая развилка жизни."
menu
choice "Рассказать всё троим"
  hide all
  set team_all = 1
  set rel_lira = rel_lira + 1
  set rel_mark = rel_mark + 1
  set rel_nika = rel_nika + 1
  bg ether_common_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Дальше идём вместе."
  bg ether_common_room_right
  show mark protective_anger pos=right focusx=0.599034 focusy=0.313500 scale=0.627000
  mark: "Только не решай за нас, чем рисковать."
  show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
  nika: "Я выберу свою часть пути."
  goto sc24a
choice "Довериться одному из них"
  goto sc23b
choice "Скрыть пережитое"
  hide all
  set team_all = 0
  bg ether_common_room_left
  show lira scared pos=left focusx=0.428520 focusy=0.374634 scale=0.749268
  "Я говорю, что просто задремал и увидел кошмар. Лира не верит, что всё так просто, но не настаивает."
  goto sc24a
end

# sc23_one
scene sc23b
menu
choice "Рассказать Лире"
  hide all
  set rel_lira = rel_lira + 1
  bg ether_common_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Если сон вернётся, позови меня. Не прячься за дверью в одиночку."
choice "Рассказать Марку"
  hide all
  set rel_mark = rel_mark + 1
  bg ether_common_room_right
  show mark warm_smile pos=right focusx=0.568649 focusy=0.370588 scale=0.741176
  mark: "Спасибо, что доверил мне то, чего боишься."
choice "Рассказать Нике"
  hide all
  set rel_nika = rel_nika + 1
  bg ether_common_room_right
  show nika thoughtful pos=right focusx=0.593214 focusy=0.373685 scale=0.747370
  nika: "Повтор не гарантирует правильного выбора. Но теперь мы хотя бы знаем о нём."
end
goto sc24a

# sc24_dean_signal
scene sc24a
bg underground_pendulum_chamber
hide all
"Когда я прихожу в себя, Вельд зовёт меня вниз: у старого маятника появился необычный сигнал. Под обсерваторией, в треснувшем кристалле, слышится голос сквозь помехи."
hide all
elian: "Если кто-то слышит... Контур не распределяет силу. Он удерживает меня."
bg underground_pendulum_chamber_right
show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
veld: "Элиан? Это ты? Я думал, что потерял тебя навсегда."
menu
choice "Попросить Вельда рассказать всю историю"
  hide all
  set clue_veld = 1
  set trust_veld = trust_veld + 1
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Мы трое — Холт, Элиан и я — строили первый Контур ради равновесия. Когда опыт сорвался, Кейн обещал всё исправить, но продолжил вытягивать силу. Послушай: этот ритм можно запомнить."
  set signal_frequency_known = 1
  goto sc25a
choice "Настроить резонанс на голос"
  hide all
  if resonance_control < 1 -> sc24c
  set signal_frequency_known = 1
  set resonance_control = resonance_control + 1
  bg underground_pendulum_chamber
  hide all
  "Я ловлю прерывистый ритм голоса. В нём слышна просьба найти комнату Элиана."
  goto sc25a
choice "Восстановить запись по картам и заметкам"
  hide all
  if skill_probability == 1 -> sc24b
  if clue_book == 1 -> sc24b
  goto sc24c
end

# sc24_record_success
scene sc24b
set dean_echo_found = 1
set signal_frequency_known = 1
bg underground_pendulum_chamber
hide all
"Опираясь на изученные материалы, восстанавливаю последнее сообщение декана и частоту его голоса."
goto sc25a

# sc24_failed
scene sc24c
show veld concerned pos=right focusx=0.597277 focusy=0.372391 scale=0.744781
"Сигнал срывается. Вельд уверен: остались другие следы, ведущие в тайную комнату."
goto sc25a

# sc25_hidden_way
scene sc25a
bg dean_hidden_passage
hide all
"Мы обследуем примыкающие к залу коридоры. Под гостиной находится скрытый вход в кабинет Элиана; теперь нужно найти способ обойти или открыть его печать."
if stairs_found == 1
  hide all
  menu
  choice "Спуститься по лестнице, найденной в обсерватории"
    hide all
    set entry_method = 5
    set quiet_entry = 1
    bg locked_stairs_corridor
    hide all
    "Старая лестница приводит прямо к боковой двери комнаты."
    goto sc26a
  choice "Проверить ещё один путь через старый механизм"
    goto sc25b
  choice "Войти силой"
    goto sc25f
  end
end
if probability_map_found == 1
  hide all
  menu
  choice "Следовать карте вероятностей Ники"
    hide all
    set entry_method = 6
    set quiet_entry = 1
    hide all
    "Карта Ники показывает существующий лишь в одном варианте коридор. Я выбираю его."
    goto sc26a
  choice "Проверить другие зацепки"
    goto sc25b
  choice "Войти силой"
    goto sc25f
  end
end
goto sc25b

# sc25_other_methods
scene sc25b
if clue_mira == 1
  hide all
  menu
  choice "Попросить Миру найти водный канал к комнате"
    hide all
    set entry_method = 2
    set quiet_entry = 1
    set rel_mira = rel_mira + 1
    bg underground_water_passage
    "Я обращаюсь к Мире за помощью. Она проводит меня вдоль подземного водного канала, к боковому входу."
    show mira thoughtful pos=center focusx=0.478361 focusy=0.372647 scale=0.745294
    mira: "Там, где вода помнит дорогу, всегда есть проход."
    "За поворотом обнаруживается путь к кабинету Элиана."
    goto sc26a
  choice "Проверить старую защёлку или сигнал"
    hide all
    if floor_ring_found == 1 -> sc25d
    if signal_frequency_known == 1 -> sc25c
    goto sc25e
  choice "Войти силой"
    goto sc25f
  end
end
if signal_frequency_known == 1 -> sc25c
if floor_ring_found == 1 -> sc25d
goto sc25e

# sc25_menu_signal
scene sc25c
menu
choice "Открыть печать частотой голоса Элиана"
  hide all
  set entry_method = 3
  set quiet_entry = 1
  set resonance_control = resonance_control + 1
  hide all
  "Механизм открывается в ритме уцелевшего голоса Элиана."
  goto sc26a
choice "Войти силой"
  goto sc25f
end

# sc25_menu_ring
scene sc25d
menu
choice "Открыть механизм под кольцом пола"
  hide all
  set entry_method = 1
  set quiet_entry = 1
  hide all
  "Кольцо сдвигает защёлку старого люка. Моя ранняя находка наконец пригодилась."
  goto sc26a
choice "Войти силой"
  goto sc25f
end

# sc25_menu_force
scene sc25e
menu
choice "Открыть проход силой, рискуя привлечь охрану"
  goto sc25f
end

# sc25_open_force
scene sc25f
set entry_method = 4
set alert = 1
hide all
"Печать поддаётся, но по коридору прокатывается тревожный звон."
goto sc26a

# sc26_dean_room
scene sc26a
bg dean_secret_room
hide all
"Наконец я оказываюсь в кабинете Элиана. Здесь дневник, схемы четырёх потоков и артефакт остаточных видений. На фотографии Элиан, Вельд и Холт стоят рядом с первым Контуром."
"В дневнике написано: «Если я исчезну, не позволяйте одному человеку держать все нити»."
menu
choice "Забрать дневник и хронологию эксперимента"
  hide all
  set diary_taken = 1
  set clue_dean = 1
  set clue_dean_timeline = 1
  set proof_strength = proof_strength + 1
  hide all
  "Я забираю дневник: записи подтверждают, что Кейн продолжил опыт после исчезновения Элиана."
choice "Взять артефакт с остаточным видением"
  hide all
  set artifact_taken = 1
  set clue_artifact = 1
  set dean_echo_found = 1
  hide all
  "Артефакт показывает Элиана, уходящего в кристалл, чтобы удержать обрыв потока."
choice "Изучить устройство Контура и сохранить чертёж"
  hide all
  set clue_siphon = 1
  set proof_strength = proof_strength + 1
  hide all
  "Сохраняю чертёж. Он раскрывает причину ошибки: принудительный единый центр превратил Контур в ловушку."
end
goto sc27a

# sc27_dean_message
scene sc27a
bg underground_pendulum_chamber
hide all
"С найденными сведениями я возвращаюсь к подземному маятнику, где ждёт Вельд. Из треснувшего кристалла снова доносится голос Элиана."
if artifact_taken == 1
  hide all
  "Артефакт откликается на голос и на миг воссоздаёт облик декана."
  bg underground_pendulum_chamber_left
  show elian warning pos=left focusx=0.434875 focusy=0.371101 scale=0.742202
  elian: "Не пытайся заменить Кейна собой. Один человек не должен становиться центром всех потоков."
  goto sc27b
end
goto sc27b

# sc27_message
scene sc27b
bg underground_pendulum_chamber
hide all
"Вельд наконец объясняет, почему голос звучит из кристалла: Элиан стал живым якорем Контура, пытаясь остановить опыт. Его сознание всё ещё связано с центральным кристаллом."
bg underground_pendulum_chamber_right
show veld very_serious pos=right focusx=0.547116 focusy=0.371828 scale=0.743655
veld: "Мы обязаны ему жизнью. Но нельзя спасать его ценой целой академии."
menu
choice "Пообещать спасти Элиана"
  hide all
  set dean_echo_found = 1
  set self_acceptance = self_acceptance + 1
  bg underground_pendulum_chamber
  hide all
  tom: "Я попытаюсь вернуть его. Но не повторю ошибки Контура."
choice "Поставить безопасность факультетов выше спасения декана"
  hide all
  set proof_strength = proof_strength + 1
  bg underground_pendulum_chamber
  hide all
  tom: "Если придётся выбирать, я не пожертвую всеми факультетами ради одного человека."
  bg underground_pendulum_chamber_right
  show veld reassuring pos=right focusx=0.572561 focusy=0.372600 scale=0.745200
  veld: "Элиан сам сказал бы то же самое."
choice "Спросить Вельда, почему он молчал"
  hide all
  set trust_veld = 0
  bg underground_pendulum_chamber
  hide all
  tom: "Ты знал об опасности Контура и всё равно позволил нам идти вслепую."
  bg underground_pendulum_chamber_right
  show veld guilty pos=right focusx=0.600948 focusy=0.353546 scale=0.707093
  veld: "Да. И теперь правда должна принадлежать не мне одному."
end
goto sc27c

# sc27_return_to_observatory
scene sc27c
bg ether_investigation_room
hide all
"После ночной передышки мы встречаемся на рассвете у стола с уликами. Пора решить, кто пойдёт к башне."
hide all
set a3_ready = 1
set a3_rel_lira = rel_lira
set a3_rel_mark = rel_mark
set a3_rel_nika = rel_nika
set a3_rel_mira = rel_mira
set a3_rel_alex = rel_alex
set a3_rel_ren = rel_ren
set a3_trust_holt = trust_holt
set a3_team_all = team_all
set a3_kane_understood = kane_understood
set a3_kane_offer = kane_offer
set a3_kane_redeemed = kane_redeemed
set a3_resonance_control = resonance_control
set a3_clue_kane = clue_kane
set a3_clue_siphon = clue_siphon
set a3_clue_holt = clue_holt
set a3_proof_strength = proof_strength
set a3_dean_echo_found = dean_echo_found
goto sc28a

# sc27_return_to_observatory_echo
scene sc27d
bg ether_investigation_room
hide all
"После ночной передышки мы встречаемся на рассвете у стола с уликами. Пора решить, кто пойдёт к башне."
goto sc28b

# sc28_count_start
scene sc28a
set ally_count = (rel_lira >= 1) + (rel_mark >= 1) + (rel_nika >= 1) + (rel_mira >= 1) + (rel_alex >= 1) + (rel_ren >= 1)
hide all
bg ether_investigation_room_left
show lira neutral pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
"Лира, Марк и Ника ждут у карты. Мы можем обратиться и к другим ученикам — Мире, Алексу, Рену. Но кто из них готов пойти на такой риск вместе со мной?"
menu
choice "Показать все улики и собрать команду"
  hide all
  set team_way = 1
  set solo_route = 0
  set selected_ally = 0
  set team_all = 1
  if ally_count >= 3
    hide all
    set team_ready = 1
    set self_acceptance = self_acceptance + 1
    show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
    lira: "Ты не должен делать всё за нас."
    bg ether_investigation_room_right
    show mark serious pos=right focusx=0.552439 focusy=0.372407 scale=0.744813
    mark: "И мы не должны решать за тебя."
    show nika hopeful pos=right focusx=0.568858 focusy=0.373425 scale=0.746850
    nika: "Зато можем выбрать вместе."
    hide all
    bg ether_investigation_room_cg
    "Команда принимает общий план: каждый удержит свой участок Контура, а я свяжу потоки."
    goto sc29a
  end
  bg ether_investigation_room
  hide all
  "Собравшихся слишком мало, чтобы удержать четыре потока. Мы всё равно идём вместе, но риск остаётся."
  set team_ready = 0
  goto sc29a
choice "Попросить одного союзника идти со мной"
  goto sc28d
choice "Рассказать лишь часть правды и действовать осторожно"
  goto sc28h
choice "Идти одному"
  goto sc28j
end

# sc28_count_start_echo
scene sc28b
set ally_count = (rel_lira >= 1) + (rel_mark >= 1) + (rel_nika >= 1) + (rel_mira >= 1) + (rel_alex >= 1) + (rel_ren >= 1)
hide all
"Это то же утро: друзья ещё не успели выбрать план. Я помню неудачную одиночную атаку и могу изменить решение, но четвёртого Эха не будет."
if old_team == 1
  hide all
  menu
  choice "Довериться одному союзнику"
    goto sc28e
  choice "Продумать осторожный путь"
    goto sc28i
  choice "Всё равно идти одному"
    goto sc28k
  end
end
if old_team == 2
  hide all
  menu
  choice "Рассказать всем о петле и собрать команду"
    goto sc28c
  choice "Продумать осторожный путь"
    goto sc28i
  choice "Всё равно идти одному"
    goto sc28k
  end
end
if old_team == 3
  hide all
  menu
  choice "Рассказать всем о петле и собрать команду"
    goto sc28c
  choice "Довериться одному союзнику"
    goto sc28e
  choice "Всё равно идти одному"
    goto sc28k
  end
end
if old_team == 4
  hide all
  menu
  choice "Рассказать всем о петле и собрать команду"
    goto sc28c
  choice "Довериться одному союзнику"
    goto sc28e
  choice "Продумать осторожный путь"
    goto sc28i
  end
end
menu
choice "Рассказать всем о петле и собрать команду"
  goto sc28c
choice "Довериться одному союзнику"
  goto sc28e
choice "Продумать осторожный путь"
  goto sc28i
choice "Всё равно идти одному"
  goto sc28k
end

# sc28_echo_tell
scene sc28c
set self_acceptance = self_acceptance + 1
set team_all = 1
set solo_route = 0
set selected_ally = 0
hide all
"Я рассказываю, как проиграл в прежней версии. Никто не осуждает меня за страх."
if ally_count >= 3
  hide all
  set team_ready = 1
  set self_acceptance = self_acceptance + 1
  bg ether_investigation_room_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Ты не должен делать всё за нас."
  bg ether_investigation_room_right
  show mark serious pos=right focusx=0.552439 focusy=0.372407 scale=0.744813
  mark: "И мы не должны решать за тебя."
  show nika hopeful pos=right focusx=0.568858 focusy=0.373425 scale=0.746850
  nika: "Зато можем выбрать вместе."
  hide all
  bg ether_investigation_room_cg
  "Команда принимает общий план: каждый удержит свой участок Контура, а я свяжу потоки."
  goto sc29b
end
set team_ready = 0
goto sc29b

# sc28_one
scene sc28d
set team_way = 2
set team_all = 0
set team_ready = 0
set solo_route = 0
bg ether_investigation_room
hide all
"Не каждому я готов поручить риск, но могу попросить одного человека идти рядом."
menu
choice "Довериться Лире"
  hide all
  if rel_lira < 1 -> sc28f
  goto sc28l
choice "Довериться Марку"
  hide all
  if rel_mark < 1 -> sc28f
  goto sc28n
choice "Довериться Нике"
  hide all
  if rel_nika < 1 -> sc28f
  goto sc28r
choice "Довериться Мире"
  hide all
  if rel_mira < 1 -> sc28f
  goto sc28v
choice "Довериться Алексу"
  hide all
  if rel_alex < 1 -> sc28f
  goto sc28z
choice "Довериться Рену"
  hide all
  if rel_ren < 1 -> sc28f
  goto sc28z4
end

# sc28_one_echo
scene sc28e
set team_way = 2
set team_all = 0
set team_ready = 0
set solo_route = 0
hide all
"Не каждому я готов поручить риск, но могу попросить одного человека идти рядом."
menu
choice "Довериться Лире"
  hide all
  if rel_lira < 1 -> sc28g
  goto sc28m
choice "Довериться Марку"
  hide all
  if rel_mark < 1 -> sc28g
  goto sc28o
choice "Довериться Нике"
  hide all
  if rel_nika < 1 -> sc28g
  goto sc28s
choice "Довериться Мире"
  hide all
  if rel_mira < 1 -> sc28g
  goto sc28w
choice "Довериться Алексу"
  hide all
  if rel_alex < 1 -> sc28g
  goto sc28z1
choice "Довериться Рену"
  hide all
  if rel_ren < 1 -> sc28g
  goto sc28z5
end

# sc28_one_refused
scene sc28f
hide all
"Этот человек не готов доверить мне жизнь после всего, что между нами случилось. Пора выбрать другой путь."
hide all
if rel_lira < 1 -> sc28p
hide all
menu
choice "Довериться Лире"
  goto sc28l
choice "Рассмотреть другие варианты"
  goto sc28p
end

# sc28_one_refused_echo
scene sc28g
hide all
"Этот человек не готов доверить мне жизнь после всего, что между нами случилось. Пора выбрать другой путь."
hide all
if rel_lira < 1 -> sc28q
hide all
menu
choice "Довериться Лире"
  goto sc28m
choice "Рассмотреть другие варианты"
  goto sc28q
end

# sc28_cautious
scene sc28h
set team_way = 3
set team_all = 0
set team_ready = 0
set solo_route = 0
set selected_ally = 0
set self_acceptance = self_acceptance + 1
bg ether_investigation_room_right
show mark worry pos=right focusx=0.583623 focusy=0.370588 scale=0.741176
"Я показываю только необходимые схемы. Друзья соглашаются помочь снаружи, но общий резонанс остаётся неподготовленным."
goto sc29a

# sc28_cautious_echo
scene sc28i
set team_way = 3
set team_all = 0
set team_ready = 0
set solo_route = 0
set selected_ally = 0
set self_acceptance = self_acceptance + 1
bg ether_investigation_room_right
show mark worry pos=right focusx=0.583623 focusy=0.370588 scale=0.741176
"Я показываю только необходимые схемы. Друзья соглашаются помочь снаружи, но общий резонанс остаётся неподготовленным."
goto sc29b

# sc28_alone
scene sc28j
set team_way = 4
set team_all = 0
set team_ready = 0
set solo_route = 1
set selected_ally = 0
bg ether_investigation_room
hide all
"Я не прошу никого идти со мной. Складываю бумаги в сумку, готовясь отправиться к башне один. Серый будто улыбается в моём молчании."
goto sc29a

# sc28_alone_echo
scene sc28k
set team_way = 4
set team_all = 0
set team_ready = 0
set solo_route = 1
set selected_ally = 0
hide all
"Я не прошу никого идти со мной. Складываю бумаги в сумку, готовясь отправиться к башне один. Серый будто улыбается в моём молчании."
goto sc29b

# sc29_plan
scene sc29a
bg ether_investigation_room
hide all
"На карте видны четыре пути к башне. Пока я в обсерватории, нужно выбрать план: скрытность, отвлечение охраны, знания или скорость."
menu
choice "Тихо пройти по старым коридорам"
  hide all
  set plan = 1
  if clue_mira == 1 -> sc29d
  if basement_trace == 1 -> sc29d
  if skill_dream == 1 -> sc29d
  set alert = 1
  hide all
  "Без надёжной схемы путь придётся искать наугад. Риск потревожить охранную печать слишком велик."
choice "Отвлечь охрану у зала стихий"
  hide all
  set plan = 2
  if team_ready == 1 -> sc29g
  if selected_ally >= 1 -> sc29g
  set alert = 1
  hide all
  "Без союзника отвлекающий манёвр слишком заметен."
choice "Расшифровать руны и открыть служебную дверь"
  hide all
  set plan = 3
  if clue_book == 1 -> sc29j
  if artifact_taken == 1 -> sc29j
  if skill_probability == 1 -> sc29j
  set alert = 1
  hide all
  "Пытаюсь разобрать знаки на схеме, но ошибаюсь в их порядке. Если действовать так у двери, охранный кристалл поднимет тревогу."
choice "Рискнуть и идти без подготовки"
  hide all
  set plan = 4
  set alert = 1
  hide all
  "Я выбираю скорость вместо осторожности. Двери отзовутся на резонанс, но незамеченным не пройти."
end
goto sc30a

# sc29_plan_echo
scene sc29b
bg ether_investigation_room
hide all
"На карте видны четыре пути к башне. Пока я в обсерватории, нужно выбрать план: скрытность, отвлечение охраны, знания или скорость."
if old_plan == 1
  hide all
  menu
  choice "Отвлечь охрану у зала стихий"
    goto sc29f
  choice "Расшифровать руны и открыть служебную дверь"
    goto sc29i
  choice "Рискнуть и идти без подготовки"
    goto sc29l
  end
end
if old_plan == 2
  hide all
  menu
  choice "Тихо пройти по старым коридорам"
    goto sc29c
  choice "Расшифровать руны и открыть служебную дверь"
    goto sc29i
  choice "Рискнуть и идти без подготовки"
    goto sc29l
  end
end
if old_plan == 3
  hide all
  menu
  choice "Тихо пройти по старым коридорам"
    goto sc29c
  choice "Отвлечь охрану у зала стихий"
    goto sc29f
  choice "Рискнуть и идти без подготовки"
    goto sc29l
  end
end
if old_plan == 4
  hide all
  menu
  choice "Тихо пройти по старым коридорам"
    goto sc29c
  choice "Отвлечь охрану у зала стихий"
    goto sc29f
  choice "Расшифровать руны и открыть служебную дверь"
    goto sc29i
  end
end
menu
choice "Тихо пройти по старым коридорам"
  goto sc29c
choice "Отвлечь охрану у зала стихий"
  goto sc29f
choice "Расшифровать руны и открыть служебную дверь"
  goto sc29i
choice "Рискнуть и идти без подготовки"
  goto sc29l
end

# sc29_stealth_echo
scene sc29c
set plan = 1
if clue_mira == 1 -> sc29e
if basement_trace == 1 -> sc29e
if skill_dream == 1 -> sc29e
set alert = 1
hide all
"Без надёжной схемы путь придётся искать наугад. Риск потревожить охранную печать слишком велик."
goto sc30b

# sc29_stealth_good
scene sc29d
set quiet_entry = 1
hide all
"Найденные сведения позволяют наметить тихий путь и обойти часть охраны."
goto sc30a

# sc29_stealth_good_echo
scene sc29e
set quiet_entry = 1
hide all
"Найденные сведения позволяют наметить тихий путь и обойти часть охраны."
goto sc30b

# sc29_diversion_echo
scene sc29f
set plan = 2
if team_ready == 1 -> sc29h
if selected_ally >= 1 -> sc29h
set alert = 1
hide all
"Без союзника отвлекающий манёвр слишком заметен."
goto sc30b

# sc29_diversion_good
scene sc29g
set quiet_entry = 1
hide all
"Союзники приготовят сигнал у зала стихий, пока я пройду к кристаллу."
goto sc30a

# sc29_diversion_good_echo
scene sc29h
set quiet_entry = 1
hide all
"Союзники приготовят сигнал у зала стихий, пока я пройду к кристаллу."
goto sc30b

# sc29_runes_echo
scene sc29i
set plan = 3
if clue_book == 1 -> sc29k
if artifact_taken == 1 -> sc29k
if skill_probability == 1 -> sc29k
set alert = 1
hide all
"Пытаюсь разобрать знаки на схеме, но ошибаюсь в их порядке. Если действовать так у двери, охранный кристалл поднимет тревогу."
goto sc30b

# sc29_runes_good
scene sc29j
set quiet_entry = 1
hide all
"Изученные сведения позволяют восстановить порядок знаков и подготовить способ открыть служебный вход без разрушения печатей."
goto sc30a

# sc29_runes_good_echo
scene sc29k
set quiet_entry = 1
hide all
"Изученные сведения позволяют восстановить порядок знаков и подготовить способ открыть служебный вход без разрушения печатей."
goto sc30b

# sc29_improvised_echo
scene sc29l
set plan = 4
set alert = 1
hide all
"Я выбираю скорость вместо осторожности. Двери отзовутся на резонанс, но незамеченным не пройти."
goto sc30b

# sc30_holt
scene sc30a
bg holt_office
hide all
"Прежде чем идти к башне, я направляюсь в главный корпус и прошу разговора с Холтом. В кабинете показываю ему фотографию первого эксперимента из комнаты декана."
bg holt_office_left
show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
holt: "Мы называли Контур страховкой. Когда Элиан исчез, я испугался повторения и изолировал Эфир. Кейн продолжил опыт без нашего согласия."
menu
choice "Попросить Холта признать ошибку и помочь"
  hide all
  if trust_holt < 1 -> sc30c
  set holt_key = 1
  set trust_holt = trust_holt + 1
  show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
  holt: "Ты прав. Возьми ключ от служебной двери. Остальное зависит от вас."
choice "Предъявить собранные доказательства"
  hide all
  if proof_strength < 2 -> sc30c
  set holt_key = 1
  set clue_holt = 1
  show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
  holt: "Документы подтверждают то, от чего я отворачивался. Возьми ключ."
choice "Упрекнуть директора в трусости"
  hide all
  set clue_holt = 1
  set trust_holt = 0
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Моё молчание было ошибкой. Но страхом нельзя заставить меня стать лучше."
choice "Спросить, боялся ли он стать вторым якорем"
  hide all
  set trust_holt = trust_holt + 1
  set clue_holt = 1
  show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
  holt: "Я едва не стал вторым якорем. Поэтому боялся Эфира и называл страх заботой. Возьми ключ: пора перестать прятаться за запретами."
  set holt_key = 1
end
goto sc31a

# sc30_holt_echo
scene sc30b
bg holt_office
hide all
"Прежде чем идти к башне, я направляюсь в главный корпус и прошу разговора с Холтом. В кабинете показываю ему фотографию первого эксперимента из комнаты декана."
bg holt_office_left
show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
holt: "Мы называли Контур страховкой. Когда Элиан исчез, я испугался повторения и изолировал Эфир. Кейн продолжил опыт без нашего согласия."
menu
choice "Попросить Холта признать ошибку и помочь"
  hide all
  if trust_holt < 1 -> sc30d
  set holt_key = 1
  set trust_holt = trust_holt + 1
  show holt neutral pos=left focusx=0.402499 focusy=0.371811 scale=0.743623
  holt: "Ты прав. Возьми ключ от служебной двери. Остальное зависит от вас."
choice "Предъявить собранные доказательства"
  hide all
  if proof_strength < 2 -> sc30d
  set holt_key = 1
  set clue_holt = 1
  show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
  holt: "Документы подтверждают то, от чего я отворачивался. Возьми ключ."
choice "Упрекнуть директора в трусости"
  hide all
  set clue_holt = 1
  set trust_holt = 0
  show holt thoughtful pos=left focusx=0.435057 focusy=0.372130 scale=0.744260
  holt: "Моё молчание было ошибкой. Но страхом нельзя заставить меня стать лучше."
choice "Спросить, боялся ли он стать вторым якорем"
  hide all
  set trust_holt = trust_holt + 1
  set clue_holt = 1
  show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
  holt: "Я едва не стал вторым якорем. Поэтому боялся Эфира и называл страх заботой. Возьми ключ: пора перестать прятаться за запретами."
  set holt_key = 1
end
goto sc31b

# sc30_hesitates
scene sc30c
show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
holt: "Я не могу исправить всё одним признанием. У тебя есть другие пути в башню."
goto sc31a

# sc30_hesitates_echo
scene sc30d
show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
holt: "Я не могу исправить всё одним признанием. У тебя есть другие пути в башню."
goto sc31b

# sc31_prepare
scene sc31a
bg central_tower_service_gate
hide all
"Выйдя от Холта, я направляюсь к центральной башне. У служебного входа слышен низкий гул: под нами работают механизмы Контура."
if plan == 1 -> sc31c
if plan == 2 -> sc31i
if plan == 3 -> sc31m
goto sc31s

# sc31_prepare_echo
scene sc31b
bg central_tower_service_gate
hide all
"Выйдя от Холта, я направляюсь к центральной башне. У служебного входа слышен низкий гул: под нами работают механизмы Контура."
if plan == 1 -> sc31d
if plan == 2 -> sc31j
if plan == 3 -> sc31n
goto sc31t

# sc31_stealth
scene sc31c
bg act3_tower_service_corridor
hide all
"Я выбираю намеченный служебный коридор. Вода Аквы проходит под полом, над дверью мерцает сторожевой знак."
menu
choice "Ориентироваться по найденным следам и карте"
  hide all
  if clue_mira == 1 -> sc31e
  if stairs_found == 1 -> sc31e
  if probability_map_found == 1 -> sc31e
  set alert = 1
  hide all
  "Найденных отметок не хватает: сторожевая печать вспыхивает у меня за спиной."
choice "Прикрыть вход завесой снов"
  hide all
  if skill_dream == 1 -> sc31g
  if selected_ally == 1 -> sc31g
  if team_ready == 1 -> sc31g
  set alert = 1
  hide all
  "Завеса распадается раньше, чем удаётся миновать пост. Охрана слышит шаги."
choice "Быстро проскочить мимо охраны"
  hide all
  set alert = 1
  hide all
  "Я успеваю внутрь, но тревожная руна вспыхивает над аркой."
end
goto sc32a

# sc31_stealth_echo
scene sc31d
bg act3_tower_service_corridor
hide all
"Я выбираю намеченный служебный коридор. Вода Аквы проходит под полом, над дверью мерцает сторожевой знак."
menu
choice "Ориентироваться по найденным следам и карте"
  hide all
  if clue_mira == 1 -> sc31f
  if stairs_found == 1 -> sc31f
  if probability_map_found == 1 -> sc31f
  set alert = 1
  hide all
  "Найденных отметок не хватает: сторожевая печать вспыхивает у меня за спиной."
choice "Прикрыть вход завесой снов"
  hide all
  if skill_dream == 1 -> sc31h
  if selected_ally == 1 -> sc31h
  if team_ready == 1 -> sc31h
  set alert = 1
  hide all
  "Завеса распадается раньше, чем удаётся миновать пост. Охрана слышит шаги."
choice "Быстро проскочить мимо охраны"
  hide all
  set alert = 1
  hide all
  "Я успеваю внутрь, но тревожная руна вспыхивает над аркой."
end
goto sc32b

# sc31_map_success
scene sc31e
set quiet_entry = 1
hide all
"Старые следы складываются в безопасный маршрут. Я не ожидал, что мелкие наблюдения окажутся важнее силы."
goto sc32a

# sc31_map_success_echo
scene sc31f
set quiet_entry = 1
hide all
"Старые следы складываются в безопасный маршрут. Я не ожидал, что мелкие наблюдения окажутся важнее силы."
goto sc32b

# sc31_dream_success
scene sc31g
set quiet_entry = 1
"Сонная завеса скрывает проход. Я вспоминаю слова Лиры."
show lira happy pos=center focusx=0.540977 focusy=0.372591 scale=0.745183
lira: "Иногда лучший проход — тот, которого никто не ждёт."
goto sc32a

# sc31_dream_success_echo
scene sc31h
set quiet_entry = 1
"Сонная завеса скрывает проход. Я вспоминаю слова Лиры."
show lira happy pos=center focusx=0.540977 focusy=0.372591 scale=0.745183
lira: "Иногда лучший проход — тот, которого никто не ждёт."
goto sc32b

# sc31_diversion
scene sc31i
bg act3_elemental_diversion_hall
hide all
"От служебного входа я направляюсь в зал стихий. Здесь можно отвлечь охрану. Кому поручить эту часть плана?"
menu
choice "Попросить Марка успокоить испуганных студентов"
  hide all
  if rel_mark < 1 -> sc31k
  bg act3_elemental_diversion_hall_right
  show mark emotion_focus pos=right focusx=0.602105 focusy=0.372042 scale=0.744083
  mark: "Я помогу им не паниковать. Но не стану заставлять их ничего не чувствовать."
  set quiet_entry = 1
  goto sc32a
choice "Доверить Алексу огненный сигнал"
  hide all
  if rel_alex < 1 -> sc31k
  bg act3_elemental_diversion_hall_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Сейчас мой огонь нужен не для похвалы. Смотри и проходи."
  set quiet_entry = 1
  goto sc32a
choice "Попросить Рена вывести младших из зоны печатей"
  hide all
  if rel_ren < 1 -> sc31k
  bg act3_elemental_diversion_hall_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Я поведу первокурсников в обход. Печати будут сбоить там, где никого нет."
  set quiet_entry = 1
  set clue_ren = 1
  goto sc32a
choice "Создать отвлекающий резонанс самому"
  goto sc31k
end

# sc31_diversion_echo
scene sc31j
bg act3_elemental_diversion_hall
hide all
"От служебного входа я направляюсь в зал стихий. Здесь можно отвлечь охрану. Кому поручить эту часть плана?"
menu
choice "Попросить Марка успокоить испуганных студентов"
  hide all
  if rel_mark < 1 -> sc31l
  bg act3_elemental_diversion_hall_right
  show mark emotion_focus pos=right focusx=0.602105 focusy=0.372042 scale=0.744083
  mark: "Я помогу им не паниковать. Но не стану заставлять их ничего не чувствовать."
  set quiet_entry = 1
  goto sc32b
choice "Доверить Алексу огненный сигнал"
  hide all
  if rel_alex < 1 -> sc31l
  bg act3_elemental_diversion_hall_left
  show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
  alex: "Сейчас мой огонь нужен не для похвалы. Смотри и проходи."
  set quiet_entry = 1
  goto sc32b
choice "Попросить Рена вывести младших из зоны печатей"
  hide all
  if rel_ren < 1 -> sc31l
  bg act3_elemental_diversion_hall_right
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Я поведу первокурсников в обход. Печати будут сбоить там, где никого нет."
  set quiet_entry = 1
  set clue_ren = 1
  goto sc32b
choice "Создать отвлекающий резонанс самому"
  goto sc31l
end

# sc31_div_solo
scene sc31k
set alert = 1
hide all
"Без напарника я создаю слишком мощный импульс. Сигнал срабатывает, но охрана замечает меня."
goto sc32a

# sc31_div_solo_echo
scene sc31l
set alert = 1
hide all
"Без напарника я создаю слишком мощный импульс. Сигнал срабатывает, но охрана замечает меня."
goto sc32b

# sc31_runes
scene sc31m
bg act3_tower_rune_lock
hide all
"По служебному пути я добираюсь до замка из четырёх переплетённых знаков. Каждый требует другого способа чтения."
menu
choice "Восстановить порядок по записям Элиана"
  hide all
  if clue_book == 1 -> sc31o
  if artifact_taken == 1 -> sc31o
  goto sc31q
choice "Воспользоваться картой вероятностей"
  hide all
  if skill_probability == 1 -> sc31o
  if selected_ally == 3 -> sc31o
  goto sc31q
choice "Вскрыть замок резонансом"
  goto sc31q
end

# sc31_runes_echo
scene sc31n
bg act3_tower_rune_lock
hide all
"По служебному пути я добираюсь до замка из четырёх переплетённых знаков. Каждый требует другого способа чтения."
menu
choice "Восстановить порядок по записям Элиана"
  hide all
  if clue_book == 1 -> sc31p
  if artifact_taken == 1 -> sc31p
  goto sc31r
choice "Воспользоваться картой вероятностей"
  hide all
  if skill_probability == 1 -> sc31p
  if selected_ally == 3 -> sc31p
  goto sc31r
choice "Вскрыть замок резонансом"
  goto sc31r
end

# sc31_rune_success
scene sc31o
set quiet_entry = 1
hide all
"Четыре знака расходятся, не затронув защитный контур."
goto sc32a

# sc31_rune_success_echo
scene sc31p
set quiet_entry = 1
hide all
"Четыре знака расходятся, не затронув защитный контур."
goto sc32b

# sc31_rune_force
scene sc31q
set alert = 1
hide all
"Замок уступает, но часть рун ломается. В глубине башни слышится ответный звон."
goto sc32a

# sc31_rune_force_echo
scene sc31r
set alert = 1
hide all
"Замок уступает, но часть рун ломается. В глубине башни слышится ответный звон."
goto sc32b

# sc31_improvised
scene sc31s
bg act3_tower_rune_lock
hide all
"Без надёжного плана я добираюсь до защитного кольца. Здесь ещё можно выбрать скорость или осторожность."
menu
choice "Подождать и найти момент между импульсами"
  hide all
  if resonance_control >= 1
    hide all
    set quiet_entry = 1
    hide all
    "Между двумя вспышками я проскальзываю внутрь. Ошибка в плане не стала обязательным поражением."
    goto sc32a
  end
  set alert = 1
  hide all
  "Я пропускаю один из ритмов, и печать фиксирует присутствие."
choice "Разорвать печать резонансом"
  hide all
  set alert = 1
  hide all
  "Печать рушится, оставляя за мной шумный след."
end
goto sc32a

# sc31_improvised_echo
scene sc31t
bg act3_tower_rune_lock
hide all
"Без надёжного плана я добираюсь до защитного кольца. Здесь ещё можно выбрать скорость или осторожность."
menu
choice "Подождать и найти момент между импульсами"
  hide all
  if resonance_control >= 1
    hide all
    set quiet_entry = 1
    hide all
    "Между двумя вспышками я проскальзываю внутрь. Ошибка в плане не стала обязательным поражением."
    goto sc32b
  end
  set alert = 1
  hide all
  "Я пропускаю один из ритмов, и печать фиксирует присутствие."
choice "Разорвать печать резонансом"
  hide all
  set alert = 1
  hide all
  "Печать рушится, оставляя за мной шумный след."
end
goto sc32b

# sc32_barrier
scene sc32a
bg act3_tower_final_barrier
hide all
"Миную внешний пост и углубляюсь в башню. До центрального кристалла остаётся одна дверь: её держит печать Холта и защита, усиленная Кейном."
if holt_key == 1
  hide all
  menu
  choice "Открыть дверь ключом Холта"
    hide all
    set quiet_entry = 1
    hide all
    "Ключ поворачивается. Холт впервые помогает не приказом, а делом."
    goto sc33a
  choice "Осторожно развести потоки у печати"
    goto sc32c
  choice "Разбить защиту силой"
    goto sc32e
  end
end
hide all
menu
choice "Осторожно развести потоки у печати"
  goto sc32c
choice "Разбить защиту силой"
  goto sc32e
end

# sc32_barrier_echo
scene sc32b
bg act3_tower_final_barrier
hide all
"Миную внешний пост и углубляюсь в башню. До центрального кристалла остаётся одна дверь: её держит печать Холта и защита, усиленная Кейном."
if holt_key == 1
  hide all
  menu
  choice "Открыть дверь ключом Холта"
    hide all
    set quiet_entry = 1
    hide all
    "Ключ поворачивается. Холт впервые помогает не приказом, а делом."
    goto sc33b
  choice "Осторожно развести потоки у печати"
    goto sc32d
  choice "Разбить защиту силой"
    goto sc32f
  end
end
hide all
menu
choice "Осторожно развести потоки у печати"
  goto sc32d
choice "Разбить защиту силой"
  goto sc32f
end

# sc32_resonance
scene sc32c
if resonance_control < 1 -> sc32e
set resonance_control = resonance_control + 1
hide all
"Я не ломаю печать, а даю двум нитям разойтись. Дверь открывается без шума."
goto sc33a

# sc32_resonance_echo
scene sc32d
if resonance_control < 1 -> sc32f
set resonance_control = resonance_control + 1
hide all
"Я не ломаю печать, а даю двум нитям разойтись. Дверь открывается без шума."
goto sc33b

# sc32_force
scene sc32e
set alert = 1
hide all
"Дверь распахивается со звоном. Из камеры доносится голос Кейна: он уже ждёт."
goto sc33a

# sc32_force_echo
scene sc32f
set alert = 1
hide all
"Дверь распахивается со звоном. Из камеры доносится голос Кейна: он уже ждёт."
goto sc33b

# sc33_confront
scene sc33a
hide all
bg central_tower_crystal_chamber_cg
"За последней дверью — огромная подземная камера. Четыре стихийных потока сходятся в центральном кристалле; чёрные нити тянут из них силу. Внутри на миг проступает лицо Элиана. У механизма стоит Кейн."
bg central_tower_crystal_chamber_right
show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
kane: "Я хотел удержать академию от распада и вернуть декана. Теперь только Контур может её спасти."
bg central_tower_crystal_chamber_left
show grey mocking pos=left focusx=0.401951 focusy=0.370588 scale=0.741176
grey: "Послушай его. Один центр, одна воля. Наконец-то ты будешь нужен."
menu
choice "Выслушать мотивы Кейна"
  hide all
  set kane_understood = 1
  set self_acceptance = self_acceptance + 1
  bg central_tower_crystal_chamber_right
  show kane remorseful pos=right focusx=0.558951 focusy=0.372862 scale=0.745724
  kane: "Я боялся, что без Элиана всё рухнет. Каждый день обещал себе, что завтра остановлюсь."
  tom: "Страх объясняет твой поступок, но не даёт права решать за остальных."
choice "Предъявить доказательства оттока"
  hide all
  if proof_strength < 2
    hide all
    bg central_tower_crystal_chamber_right
    show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
    "Кейн отмахивается от моих разрозненных подозрений. Доказать ему ошибку пока нечем."
    goto sc34a
  end
  set kane_understood = 1
  set kane_offer = 1
  bg central_tower_crystal_chamber
  hide all
  tom: "Ты называешь это спасением, но четыре факультета теряют силу ради одного кристалла."
  bg central_tower_crystal_chamber_right
  show kane scared pos=right focusx=0.579800 focusy=0.372006 scale=0.744012
  kane: "А если перестать питать его, Элиан исчезнет окончательно. Что выберешь ты?"
choice "Потребовать немедленно остановить Контур"
  hide all
  set kane_suspicion = 1
  bg central_tower_crystal_chamber_right
  show kane angry pos=right focusx=0.649909 focusy=0.370588 scale=0.741176
  kane: "А если остановка Контура убьёт декана? Ты не знаешь, какую ответственность я несу."
choice "Спросить, что он предлагает мне"
  hide all
  set kane_offer = 1
  bg central_tower_crystal_chamber_right
  show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
  kane: "Помоги мне удержать центр, Том. Никто больше не будет называть тебя бесполезным."
  "Его предложение слишком похоже на слова Серого."
end
goto sc34a

# sc33_confront_echo
scene sc33b
hide all
bg central_tower_crystal_chamber_cg
"За последней дверью — огромная подземная камера. Четыре стихийных потока сходятся в центральном кристалле; чёрные нити тянут из них силу. Внутри на миг проступает лицо Элиана. У механизма стоит Кейн."
bg central_tower_crystal_chamber_right
show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
kane: "Я хотел удержать академию от распада и вернуть декана. Теперь только Контур может её спасти."
bg central_tower_crystal_chamber_left
show grey mocking pos=left focusx=0.401951 focusy=0.370588 scale=0.741176
grey: "Послушай его. Один центр, одна воля. Наконец-то ты будешь нужен."
menu
choice "Выслушать мотивы Кейна"
  hide all
  set kane_understood = 1
  set self_acceptance = self_acceptance + 1
  bg central_tower_crystal_chamber_right
  show kane remorseful pos=right focusx=0.558951 focusy=0.372862 scale=0.745724
  kane: "Я боялся, что без Элиана всё рухнет. Каждый день обещал себе, что завтра остановлюсь."
  tom: "Страх объясняет твой поступок, но не даёт права решать за остальных."
choice "Предъявить доказательства оттока"
  hide all
  if proof_strength < 2
    hide all
    bg central_tower_crystal_chamber_right
    show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
    "Кейн отмахивается от моих разрозненных подозрений. Доказать ему ошибку пока нечем."
    goto sc34b
  end
  set kane_understood = 1
  set kane_offer = 1
  bg central_tower_crystal_chamber
  hide all
  tom: "Ты называешь это спасением, но четыре факультета теряют силу ради одного кристалла."
  bg central_tower_crystal_chamber_right
  show kane scared pos=right focusx=0.579800 focusy=0.372006 scale=0.744012
  kane: "А если перестать питать его, Элиан исчезнет окончательно. Что выберешь ты?"
choice "Потребовать немедленно остановить Контур"
  hide all
  set kane_suspicion = 1
  bg central_tower_crystal_chamber_right
  show kane angry pos=right focusx=0.649909 focusy=0.370588 scale=0.741176
  kane: "А если остановка Контура убьёт декана? Ты не знаешь, какую ответственность я несу."
choice "Спросить, что он предлагает мне"
  hide all
  set kane_offer = 1
  bg central_tower_crystal_chamber_right
  show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
  kane: "Помоги мне удержать центр, Том. Никто больше не будет называть тебя бесполезным."
  "Его предложение слишком похоже на слова Серого."
end
goto sc34b

# sc34_last_loop
scene sc34a
bg central_tower_crystal_chamber
hide all
"Спор не останавливает механизм: Контур трещит, а потоки становятся всё сильнее. Пора действовать, иначе за меня снова решит страх."
if artifact_taken == 1 -> sc34c
hide all
bg central_tower_crystal_chamber_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
menu
choice "Атаковать в одиночку и попытаться удержать весь поток (Эхо 3)"
  goto sc34_attack
choice "Позвать союзников для совместного действия"
  goto sc34e
choice "Говорить с Кейном, а не побеждать его"
  goto sc34f
end

# sc34_last_loop_echo
scene sc34b
bg central_tower_crystal_chamber
hide all
"Спор не останавливает механизм: Контур трещит, а потоки становятся всё сильнее. Пора действовать, иначе за меня снова решит страх."
hide all
"Я помню, как одиночная атака оборвала эту версию событий. Ещё один откат невозможен."
if artifact_taken == 1
  hide all
  bg central_tower_crystal_chamber_right
  show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
  menu
  choice "Позвать союзников"
    goto sc34e
  choice "Говорить с Кейном"
    goto sc34f
  choice "Показать видение Элиана"
    goto sc34i
  end
end
hide all
bg central_tower_crystal_chamber_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
menu
choice "Позвать союзников"
  goto sc34e
choice "Говорить с Кейном"
  goto sc34f
end

# sc34_with_artifact
scene sc34c
bg central_tower_crystal_chamber_right
show kane neutral pos=right focusx=0.564765 focusy=0.373251 scale=0.746501
menu
choice "Атаковать в одиночку и попытаться удержать весь поток (Эхо 3)"
  goto sc34_attack
choice "Позвать союзников для совместного действия"
  goto sc34e
choice "Говорить с Кейном, а не побеждать его"
  goto sc34f
choice "Показать Кейну видение из артефакта Элиана"
  goto sc34i
end

# sc34_attack
scene sc34_attack
set old_team = team_way
set old_plan = plan
set echo3_used = 1
set echo_strain = echo_strain + 1
set rel_lira = a3_rel_lira
set rel_mark = a3_rel_mark
set rel_nika = a3_rel_nika
set rel_mira = a3_rel_mira
set rel_alex = a3_rel_alex
set rel_ren = a3_rel_ren
set trust_holt = a3_trust_holt
set team_all = a3_team_all
set kane_understood = a3_kane_understood
set kane_offer = a3_kane_offer
set kane_redeemed = a3_kane_redeemed
set resonance_control = a3_resonance_control
set clue_kane = a3_clue_kane
set clue_siphon = a3_clue_siphon
set clue_holt = a3_clue_holt
set proof_strength = a3_proof_strength
set dean_echo_found = a3_dean_echo_found
set plan = 0
set alert = 0
set quiet_entry = 0
set holt_key = 0
set team_ready = 0
set solo_route = 0
set selected_ally = 0
set dean_saved = 0
set self_sacrifice = 0
set core_sealed = 0
bg central_tower_crystal_chamber
hide all
"Я хватаю все четыре потока. Резонанс срывается: время разворачивается к рассвету, когда мы ещё не выбрали план и не собрали команду."
goto sc27d

# sc34_call_team
scene sc34e
if solo_route == 1
  hide all
  set alert = 1
  bg central_tower_crystal_chamber
  hide all
  "Я ушёл один и не оставил друзьям пути ко мне."
  goto sc35a
end
if team_ready == 1
  hide all
  set self_acceptance = self_acceptance + 1
  bg central_tower_crystal_chamber
  "Я подаю знак союзникам. Они занимают свои места у Контура, как мы и договорились."
  bg central_tower_crystal_chamber_left
  show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
  lira: "Мы здесь."
  bg central_tower_crystal_chamber_right
  show mark serious pos=right focusx=0.552439 focusy=0.372407 scale=0.744813
  mark: "Каждый держит своё."
  show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
  nika: "А ты свяжи наши решения, не забирая их."
  goto sc35a
end
if selected_ally >= 1
  hide all
  if selected_ally == 1
    hide all
    bg central_tower_crystal_chamber_left
    show lira dream_focus pos=left focusx=0.326109 focusy=0.350711 scale=0.701423
    lira: "Я удержу дверь сна открытой. Остальное — твой выбор."
    goto sc35a
  end
  if selected_ally == 2
    show mark emotion_focus pos=right focusx=0.602105 focusy=0.372042 scale=0.744083
    mark: "Я разделю страх, но не стану командовать твоими чувствами."
    goto sc35a
  end
  if selected_ally == 3
    show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
    nika: "Я выбираю путь рядом с тобой, даже без гарантии."
    goto sc35a
  end
  if selected_ally == 4
    hide all
    bg central_tower_crystal_chamber_left
    show mira defiant pos=left focusx=0.425152 focusy=0.373261 scale=0.746523
    mira: "Вода показывает, куда утекает энергия. Не тяни её к себе."
    goto sc35a
  end
  if selected_ally == 5
    hide all
    bg central_tower_crystal_chamber_left
    show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
    alex: "Мой огонь ещё не погас. Держи направление!"
    goto sc35a
  end
  show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
  ren: "Я отключу защитные печати, пока вы работаете. Только не оставляйте там младших."
  goto sc35a
end
set alert = 1
bg central_tower_crystal_chamber
hide all
"Я зову друзей, но без общего плана никто не может безопасно принять весь поток."
goto sc35a

# sc34_talk_kane
scene sc34f
if kane_understood == 0 -> sc34h
if proof_strength >= 2 -> sc34g
if clue_artifact == 1 -> sc34g
goto sc34h

# sc34_kane_redeemed
scene sc34g
set kane_redeemed = 1
bg central_tower_crystal_chamber_right
show kane defeated pos=right focusx=0.573855 focusy=0.372500 scale=0.745000
kane: "Я думал, что без меня всё погибнет. Но это и есть ошибка — решать одному за всех."
"Кейн отводит руку от механизма. Впервые поток перестаёт сопротивляться."
goto sc35a

# sc34_kane_closed
scene sc34h
show kane angry pos=right focusx=0.649909 focusy=0.370588 scale=0.741176
kane: "Ты хочешь убедить меня словами, когда на чаше весов жизнь Элиана?"
"Он не готов помогать без подтверждения и понимания причины."
goto sc35a

# sc34_artifact
scene sc34i
if artifact_taken == 0 -> sc34h
set dean_echo_found = 1
set clue_artifact = 1
bg central_tower_crystal_chamber
"Я поднимаю артефакт, найденный в кабинете Элиана. Остаточное видение становится различимо даже на фоне бушующего потока."
bg central_tower_crystal_chamber_left
show elian warning pos=left focusx=0.434875 focusy=0.371101 scale=0.742202
elian: "Кейн, отпусти центр. Я не хотел, чтобы ради меня лишали силы других."
if kane_understood == 1 -> sc34g
goto sc35a

# sc35_free_dean
scene sc35a
bg central_tower_crystal_chamber_left
show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
"Когда внимание возвращается к кристаллу, внутри него проявляется Элиан. Теперь нужно решить, как освободить живого якоря и не погубить академию."
if resonance_control >= 2 && (team_ready == 1 || clue_book == 1 || skill_probability == 1)
  show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
  menu
  choice "Синхронизировать четыре потока и вывести Элиана"
    goto sc35b
  choice "Попросить Кейна освободить живой якорь"
    goto sc35c
  choice "Освободить декана ценой собственной магии"
    goto sc35d
  choice "Запечатать кристалл и отступить"
    goto sc35e
  end
end
show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
menu
choice "Попросить Кейна помочь исправить механизм"
  goto sc35c
choice "Освободить декана ценой собственной магии"
  goto sc35d
choice "Запечатать кристалл и отступить"
  goto sc35e
end

# sc35_sync_success
scene sc35b
set dean_saved = 1
bg central_tower_crystal_chamber
hide all
"Я нахожу правильный ритм четырёх потоков и постепенно развожу их. Кристалл освобождает человека, который стал его якорем."
bg central_tower_crystal_chamber_left
show elian hopeful pos=left focusx=0.438558 focusy=0.371101 scale=0.742202
elian: "Всё это время я ждал, что кто-нибудь поймёт: связь нельзя заменить властью."
goto sc36a

# sc35_kane_help
scene sc35c
if kane_redeemed == 0
  hide all
  bg central_tower_crystal_chamber_right
  show kane angry pos=right focusx=0.649909 focusy=0.370588 scale=0.741176
  "Кейн не готов отказаться от единоличного контроля. Мне придётся выбрать другой способ."
  if resonance_control >= 2 && (team_ready == 1 || clue_book == 1 || skill_probability == 1)
    hide all
    bg central_tower_crystal_chamber_left
    show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
    menu
    choice "Синхронизировать четыре потока и вывести Элиана"
      goto sc35b
    choice "Освободить декана ценой собственной магии"
      goto sc35d
    choice "Запечатать кристалл и отступить"
      goto sc35e
    end
  end
  hide all
  bg central_tower_crystal_chamber_left
  show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
  menu
  choice "Освободить декана ценой собственной магии"
    goto sc35d
  choice "Запечатать кристалл и отступить"
    goto sc35e
  end
end
set dean_saved = 1
bg central_tower_crystal_chamber_right
show kane remorseful pos=right focusx=0.558951 focusy=0.372862 scale=0.745724
kane: "Я запустил эту ловушку. Значит, должен помочь её остановить."
"Он снимает блокировку; Элиан падает на каменную площадку — живой."
goto sc36a

# sc35_sacrifice
scene sc35d
set dean_saved = 1
set self_sacrifice = 1
set resonance_control = 0
bg central_tower_crystal_chamber
hide all
"Я отдаю всю связь с Эфиром, чтобы освободить Элиана. Когда он делает вдох, серебряный туман исчезает из моих ладоней."
bg central_tower_crystal_chamber_left
show elian pained pos=left focusx=0.439616 focusy=0.371872 scale=0.743745
elian: "Ты не должен был платить один. Но я сделаю всё, чтобы эта жертва не была напрасной."
goto sc36a

# sc35_seal
scene sc35e
set dean_saved = 0
set core_sealed = 1
bg central_tower_crystal_chamber
hide all
"Я временно запираю печать вокруг кристалла, не покидая камеры. Элиан остаётся внутри; теперь нужно решить судьбу самого механизма."
goto sc36a

# sc36_final_choice
scene sc36a
bg central_tower_crystal_chamber_left
show grey mocking pos=left focusx=0.401951 focusy=0.370588 scale=0.741176
"Внешние потоки всё ещё связаны с кристаллом. Нужно решить, что делать с оставшейся энергией и самим Контуром. Серый шепчет, что легче всего подчинить всё себе."
if self_sacrifice == 1 -> sc36b
if core_sealed == 1 -> sc36b
if kane_offer == 1
  hide all
  bg central_tower_crystal_chamber_right
  show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
  menu
  choice "Разделить силу между всеми, кто согласился помочь"
    goto sc36c
  choice "Вернуть силу академии, оставив себе только искру"
    goto sc36d
  choice "Стать новым стражем Эфира"
    goto sc36e
  choice "Разрушить центральный кристалл"
    goto sc36f
  choice "Принять предложение Кейна и поддержать Контур"
    hide all
    set ending_choice = 5
    show kane persuasive pos=right focusx=0.545731 focusy=0.372006 scale=0.744012
    tom: "Мы с тобой сможем удержать центр, Кейн."
    goto sc37a
  end
end
show grey mocking pos=left focusx=0.401951 focusy=0.370588 scale=0.741176
menu
choice "Разделить силу между всеми, кто согласился помочь"
  goto sc36c
choice "Вернуть силу академии, оставив себе только искру"
  goto sc36d
choice "Стать новым стражем Эфира"
  goto sc36e
choice "Разрушить центральный кристалл"
  goto sc36f
end

# sc36_restricted
scene sc36b
bg central_tower_crystal_chamber
menu
choice "Вернуть силу академии, оставив себе только искру"
  goto sc36d
choice "Разрушить центральный кристалл"
  goto sc36f
end

# sc36_share
scene sc36c
set ending_choice = 1
bg central_tower_crystal_chamber
hide all
tom: "Мы не будем повторять ошибку Кейна. Разделим ответственность."
goto sc37a

# sc36_return
scene sc36d
set ending_choice = 2
bg central_tower_crystal_chamber
hide all
tom: "Сила вернётся факультетам. Мне останется только то, что нельзя отнять — мой выбор."
goto sc37a

# sc36_guardian
scene sc36e
set ending_choice = 3
bg central_tower_crystal_chamber
hide all
tom: "Я стану стражем. Не хозяином — хранителем границы."
goto sc37a

# sc36_destroy
scene sc36f
set ending_choice = 4
bg central_tower_crystal_chamber
hide all
tom: "Лучше трудное новое начало, чем вечная ловушка."
goto sc37a

# sc37_endings
scene sc37a
if ending_choice == 1
  hide all
  if team_ready == 0 -> scEnd_grey_circle
  if resonance_control < 2 -> scEnd_grey_circle
  if self_acceptance < 2 -> scEnd_grey_circle
  if proof_strength < 2 -> scEnd_grey_circle
  if kane_understood == 0 -> scEnd_grey_circle
  if kane_redeemed == 0 -> scEnd_grey_circle
  if dean_saved == 0 -> scEnd_grey_circle
  if echo_strain >= 3 -> scEnd_grey_circle
  goto scEnd_common_resonance
end
if ending_choice == 2 -> scEnd_spark
if ending_choice == 3
  hide all
  if resonance_control < 2 -> scEnd_grey_circle
  if self_acceptance < 2 -> scEnd_grey_circle
  if echo_strain >= 2 -> scEnd_grey_circle
  goto scEnd_guardian
end
if ending_choice == 4 -> scEnd_quiet_crystal
if ending_choice == 5 -> scEnd_grey_circle
goto scEnd_grey_circle

# scEnd_common_resonance
scene scEnd_common_resonance
bg central_tower_crystal_chamber
hide all
"Следуя общему плану, мы разводим четыре потока по факультетам. Каждый союзник удерживает свою часть, а я связываю наши усилия, не присваивая ни одну стихию."
bg central_tower_crystal_chamber_left
show elian calm pos=left focusx=0.409264 focusy=0.372500 scale=0.745000
elian: "Контур больше не ловушка. Спасибо, что сумели действовать вместе."
bg central_tower_crystal_chamber_right
show kane remorseful pos=right focusx=0.558951 focusy=0.372862 scale=0.745724
kane: "Я принимаю ответственность. И больше не стану решать за других."
bg central_tower_crystal_chamber_left
show holt remorseful pos=left focusx=0.436421 focusy=0.372937 scale=0.745874
holt: "Эфир был изолирован по моей ошибке. С сегодняшнего дня это изменится."
hide all
bg act3_ending_common
"В последующие дни решение Холта становится началом перемен: обсерватория возвращается к жизни как полноправный факультет. Я больше не считаю свою магию неправильной."
"КОНЦОВКА A: ОБЩИЙ РЕЗОНАНС — ИСТИННАЯ"
goto scEnd_final

# scEnd_spark
scene scEnd_spark
bg central_tower_crystal_chamber
hide all
"Я направляю оставшуюся энергию обратно к факультетам. Контур перестаёт высасывать силу. Моей прежней способности соединять потоки больше нет."
if self_sacrifice == 1 -> scEnd_spark_sacrifice
if dean_saved == 1 -> scEnd_spark_dean
goto scEnd_spark_close

# scEnd_spark_sacrifice
scene scEnd_spark_sacrifice
bg act3_ending_spark
hide all
"Когда мы возвращаемся в обсерваторию, Элиан уже свободен, но моя связь с Эфиром исчезла. Теперь мне предстоит учиться жить без неё."
show elian pained pos=center focusx=0.505525 focusy=0.371872 scale=0.743745
elian: "Ты отдал больше, чем должен был. Теперь мы обязаны дать тебе место среди нас."
goto scEnd_spark_close

# scEnd_spark_dean
scene scEnd_spark_dean
bg act3_ending_spark
"После остановки Контура мы встречаемся с Элианом в обсерватории."
show elian hopeful pos=center focusx=0.504604 focusy=0.371101 scale=0.742202
elian: "Ты вернул мне жизнь. Академия не забудет этого."
"Мы начинаем восстанавливать факультет вместе."
goto scEnd_spark_close

# scEnd_spark_close
scene scEnd_spark_close
if team_ready == 1 -> scEnd_spark_friends
if selected_ally >= 1 -> scEnd_spark_friend
bg act3_ending_spark
hide all
"В обсерватории я остаюсь наедине со своими мыслями. Утрата прежней силы больше не кажется мне поражением."
goto scEnd_spark_title

# scEnd_spark_friends
scene scEnd_spark_friends
bg act3_ending_spark
hide all
"Когда я возвращаюсь к друзьям, они остаются рядом. Даже утратив прежнюю силу, я могу просить о помощи и сам помогать другим."
goto scEnd_spark_title

# scEnd_spark_friend
scene scEnd_spark_friend
bg act3_ending_spark
hide all
"В обсерватории рядом остаётся тот, кому я доверился. Даже слабая искра бывает началом, а не концом."
goto scEnd_spark_title

# scEnd_spark_title
scene scEnd_spark_title
hide all
"КОНЦОВКА B: ИСКРА"
goto scEnd_final

# scEnd_guardian
scene scEnd_guardian
bg act3_ending_guardian
hide all
"Я принимаю роль стража Эфира. Мне удаётся удержать центральный поток, не лишая факультеты силы. Со временем становится ясно: к обычной студенческой жизни я пока не вернусь."
if team_ready == 1 -> scEnd_guardian_team
if selected_ally >= 1 -> scEnd_guardian_friend
"В башне я остаюсь один. Иногда одиночество — тоже цена сделанного выбора."
goto scEnd_guardian_title

# scEnd_guardian_team
scene scEnd_guardian_team
"Позже друзья приходят ко мне в башню."
bg act3_ending_guardian_left
show lira sad pos=left focusx=0.438910 focusy=0.375043 scale=0.750087
lira: "Мы будем возвращаться, пока не найдём способ тебя освободить."
bg act3_ending_guardian_right
show mark warm_smile pos=right focusx=0.568649 focusy=0.370588 scale=0.741176
mark: "Твоя ответственность не означает, что ты снова остался один."
goto scEnd_guardian_title

# scEnd_guardian_friend
scene scEnd_guardian_friend
hide all
"Раз в несколько дней ко мне поднимается близкий союзник. Башня больше не кажется полной тишиной."
goto scEnd_guardian_title

# scEnd_guardian_title
scene scEnd_guardian_title
bg act3_ending_guardian
hide all
"КОНЦОВКА C: СТРАЖ ЭФИРА"
goto scEnd_final

# scEnd_quiet_crystal
scene scEnd_quiet_crystal
bg act3_ending_quiet
hide all
"Кристалл раскалывается, и отток прекращается. Вместе с ним исчезает привычная система передачи стихийной силы. Магия остаётся, но академии предстоит научиться обходиться без общего источника."
if dean_saved == 1 -> scEnd_quiet_saved
"Когда осколки гаснут, я слышу дыхание Элиана. Связь с Контуром разорвана. Декан жив, но слишком слаб, чтобы подняться. Вельд помогает мне отнести его в лазарет. После нескольких дней лечения Элиан узнаёт нас и просит принести свои записи."
goto scEnd_quiet_title

# scEnd_quiet_saved
scene scEnd_quiet_saved
hide all
"Элиан успел выйти до разрушения. В последующие дни он помогает выстроить новую систему преподавания — без принудительного центра."
goto scEnd_quiet_title

# scEnd_quiet_title
scene scEnd_quiet_title
hide all
"КОНЦОВКА D: ТИХИЙ КРИСТАЛЛ"
goto scEnd_final

# scEnd_grey_circle
scene scEnd_grey_circle
bg act3_ending_grey
hide all
"Вместо свободного обмена сила снова замыкается на одном центре. Контур на миг затихает, но затем вновь втягивает потоки факультетов."
show grey threatening pos=center focusx=0.498681 focusy=0.334665 scale=0.669329
grey: "Ты хотел стать нужным. Теперь без тебя система не работает."
"Проходит время, и я всё реже отличаю собственные желания от голоса Серого. На стене появляется тот же пустой круг, что был на моём конверте."
hide all
"КОНЦОВКА E: СЕРЫЙ КРУГ — ПЛОХАЯ"
goto scEnd_final

# scEnd_final
scene scEnd_final
hide all
"История завершена. Для нового прохождения воспользуйтесь кнопкой перезапуска игры: она начнёт сюжет с исходными характеристиками."

# sc28_accept_lira
scene sc28l
set selected_ally = 1
bg ether_investigation_room_left
show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
lira: "Я покажу дверь, но выйти из неё нам придётся вместе."
goto sc29a

# sc28_accept_lira_echo
scene sc28m
set selected_ally = 1
bg ether_investigation_room_left
show lira supportive pos=left focusx=0.429983 focusy=0.375235 scale=0.750470
lira: "Я покажу дверь, но выйти из неё нам придётся вместе."
goto sc29b

# sc28_accept_mark
scene sc28n
set selected_ally = 2
bg ether_investigation_room_right
show mark warm_smile pos=right focusx=0.568649 focusy=0.370588 scale=0.741176
mark: "Я помогу тебе справляться со страхом, если ты позволишь мне быть рядом."
goto sc29a

# sc28_accept_mark_echo
scene sc28o
set selected_ally = 2
bg ether_investigation_room_right
show mark warm_smile pos=right focusx=0.568649 focusy=0.370588 scale=0.741176
mark: "Я помогу тебе справляться со страхом, если ты позволишь мне быть рядом."
goto sc29b

# sc28_check_mark
scene sc28p
if rel_mark < 1 -> sc28t
hide all
menu
choice "Довериться Марку"
  goto sc28n
choice "Рассмотреть другие варианты"
  goto sc28t
end

# sc28_check_mark_echo
scene sc28q
if rel_mark < 1 -> sc28u
hide all
menu
choice "Довериться Марку"
  goto sc28o
choice "Рассмотреть другие варианты"
  goto sc28u
end

# sc28_accept_nika
scene sc28r
set selected_ally = 3
bg ether_investigation_room_right
show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
nika: "Я не вижу безопасного будущего. Но выбираю идти с тобой."
goto sc29a

# sc28_accept_nika_echo
scene sc28s
set selected_ally = 3
bg ether_investigation_room_right
show nika resolute pos=right focusx=0.586076 focusy=0.372388 scale=0.744777
nika: "Я не вижу безопасного будущего. Но выбираю идти с тобой."
goto sc29b

# sc28_check_nika
scene sc28t
if rel_nika < 1 -> sc28x
hide all
menu
choice "Довериться Нике"
  goto sc28r
choice "Рассмотреть другие варианты"
  goto sc28x
end

# sc28_check_nika_echo
scene sc28u
if rel_nika < 1 -> sc28y
hide all
menu
choice "Довериться Нике"
  goto sc28s
choice "Рассмотреть другие варианты"
  goto sc28y
end

# sc28_accept_mira
scene sc28v
set selected_ally = 4
bg ether_investigation_room_left
show mira thoughtful pos=left focusx=0.412589 focusy=0.372647 scale=0.745294
mira: "У меня есть карта каналов. И я знаю, как проверять собственные выводы."
goto sc29a

# sc28_accept_mira_echo
scene sc28w
set selected_ally = 4
bg ether_investigation_room_left
show mira thoughtful pos=left focusx=0.412589 focusy=0.372647 scale=0.745294
mira: "У меня есть карта каналов. И я знаю, как проверять собственные выводы."
goto sc29b

# sc28_check_mira
scene sc28x
if rel_mira < 1 -> sc28z2
hide all
menu
choice "Довериться Мире"
  goto sc28v
choice "Рассмотреть другие варианты"
  goto sc28z2
end

# sc28_check_mira_echo
scene sc28y
if rel_mira < 1 -> sc28z3
hide all
menu
choice "Довериться Мире"
  goto sc28w
choice "Рассмотреть другие варианты"
  goto sc28z3
end

# sc28_accept_alex
scene sc28z
set selected_ally = 5
bg ether_investigation_room_left
show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
alex: "Не думай, что мне вдруг понравился Эфир. Просто кто-то должен показать огню дорогу."
goto sc29a

# sc28_accept_alex_echo
scene sc28z1
set selected_ally = 5
bg ether_investigation_room_left
show alex sincere pos=left focusx=0.429026 focusy=0.371872 scale=0.743745
alex: "Не думай, что мне вдруг понравился Эфир. Просто кто-то должен показать огню дорогу."
goto sc29b

# sc28_check_alex
scene sc28z2
if rel_alex < 1 -> sc28z6
hide all
menu
choice "Довериться Алексу"
  goto sc28z
choice "Рассмотреть другие варианты"
  goto sc28z6
end

# sc28_check_alex_echo
scene sc28z3
if rel_alex < 1 -> sc28z7
hide all
menu
choice "Довериться Алексу"
  goto sc28z1
choice "Рассмотреть другие варианты"
  goto sc28z7
end

# sc28_accept_ren
scene sc28z4
set selected_ally = 6
bg ether_investigation_room_right
show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
ren: "Я боюсь, но печати реагируют на меня. Может, впервые это пригодится."
goto sc29a

# sc28_accept_ren_echo
scene sc28z5
set selected_ally = 6
bg ether_investigation_room_right
show ren determined pos=right focusx=0.578105 focusy=0.371874 scale=0.743748
ren: "Я боюсь, но печати реагируют на меня. Может, впервые это пригодится."
goto sc29b

# sc28_check_ren
scene sc28z6
if rel_ren < 1 -> sc28z8
hide all
menu
choice "Довериться Рену"
  goto sc28z4
choice "Рассмотреть другие варианты"
  goto sc28z8
end

# sc28_check_ren_echo
scene sc28z7
if rel_ren < 1 -> sc28z9
hide all
menu
choice "Довериться Рену"
  goto sc28z5
choice "Рассмотреть другие варианты"
  goto sc28z9
end

# sc28_alternative
scene sc28z8
hide all
"Если я не возьму с собой одного союзника, нужно иначе подготовить выход к башне."
menu
choice "Попросить друзей помочь снаружи"
  goto sc28h
choice "Идти одному"
  goto sc28j
end

# sc28_alternative_echo
scene sc28z9
hide all
"Если я не возьму с собой одного союзника, нужно иначе подготовить выход к башне."
if old_team == 3 -> sc28k
if old_team == 4 -> sc28i
menu
choice "Попросить друзей помочь снаружи"
  goto sc28i
choice "Идти одному"
  goto sc28k
end

`;
