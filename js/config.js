/**
 * 救護安全活俠傳 — 全域設定檔
 * ------------------------------------------------------------
 * 教官可直接使用記事本／文字編輯器修改以下設定，存檔後重整網頁即可生效。
 */
window.GAME_CONFIG = {
  appTitle: "活著返隊",
  appSubtitleEn: "All Buddies Come Back Home!",
  appSubtitleZh: "全部弟兄，平安回家・多卷救護安全實務演練",
  appSubtitle: "All Buddies Come Back Home!｜全部弟兄，平安回家",
  version: "3.6.0",
  handbookEdition: "2026 年 7 月初版",
  shareUrl: "https://le67-cell.github.io/safetyforEms/",
  shareHashtags: "#活著返隊 #救護安全 #消防救護 #AllBuddiesComeBackHome",
  crisisTimerSeconds: 15,
  highStressCrisisTimerSeconds: 10,

  /**
   * 教官模式 PIN 碼（避免學員手機自學時誤開劇透或跳關）
   * 教官可自行於此處更改為任意 4~8 碼數字。
   */
  instructorPin: "7119",

  /**
   * 預設玩家代號（武俠諧音梗）
   */
  defaultPlayerName: "趙安返",

  /**
   * Google 表單自動預填回報設定（零後端伺服器，離線也能玩）
   * ------------------------------------------------------------
   * 設定步驟（詳細圖文說明請見 README.md）：
   * 1. 在 Google 表單建立 7 個簡答題（順序不拘）：
   *    (1) 學員代號／姓名 (2) 執勤身分 (3) 關卡與突發事件
   *    (4) 最終稱號與結局 (5) 四項狀態數值 (6) 個人防護著裝狀態 (7) 曾觸發失誤與復盤紀錄
   * 2. 點表單右上角「⋮」→「取得預先填入的連結」→ 每格隨便填字按「取得連結」。
   * 3. 網址中 `viewform` 前面的網址貼到 formUrl，各欄位對應的 `entry.數字` 填入下方 entries。
   * 4. 將 enabled 改為 true 即可啟用一鍵帶入提交！
   */
  googleForm: {
    enabled: false,
    formUrl: "", // 範例："https://docs.google.com/forms/d/e/你的表單ID/viewform"
    entries: {
      playerName: "entry.100000001",
      roleLabel: "entry.100000002",
      caseAndEvent: "entry.100000003",
      endingTitle: "entry.100000004",
      statsSummary: "entry.100000005",
      ppeSummary: "entry.100000006",
      mistakesLog: "entry.100000007"
    }
  },

  /**
   * 半自動 Google Flow 資產檔案槽清單
   * ------------------------------------------------------------
   * 你在 Google Flow 產完圖後，直接存成相同檔名覆蓋 assets/ 資料夾內的預設佔位圖，
   * 重新整理瀏覽器 (F5) 即自動套用。亦自動相容 .png / .webp / .jpg。
   */
  assetSlots: {
    characters: {
      senior_calm: "assets/characters/senior_calm.png",
      senior_serious: "assets/characters/senior_serious.png",
      senior_armored: "assets/characters/senior_armored.png",
      senior_smile: "assets/characters/senior_smile.png",
      partner_eager: "assets/characters/partner_eager.png",
      partner_shocked: "assets/characters/partner_shocked.png",
      police_tense: "assets/characters/police_tense.png",
      patient_agitated: "assets/characters/patient_agitated.png",
      family_anxious: "assets/characters/family_anxious.png",
      player_avatar: "assets/characters/player_avatar.png",
      c2_friend_anxious: "assets/characters/c2_friend_anxious.png",
      c2_er_doctor: "assets/characters/c2_er_doctor.png",
      c3_nurse_casual: "assets/characters/c3_nurse_casual.png",
      c3_nurse_vest: "assets/characters/c3_nurse_vest.png",
      c3_nurse_hospital: "assets/characters/c3_nurse_hospital.png",
      c3_bystander_umbrella: "assets/characters/c3_bystander_umbrella.png",
      c4_grandma_weak: "assets/characters/c4_grandma_weak.png",
      c4_family_winter: "assets/characters/c4_family_winter.png",
      c5_stone_stern: "assets/characters/c5_stone_stern.png",
      c5_stone_warm: "assets/characters/c5_stone_warm.png",
      c5_nurse_rain_tense: "assets/characters/c5_nurse_rain_tense.png",
      c5_sp_pt1: "assets/characters/c5_sp_pt1.png",
      c5_sp_pt2: "assets/characters/c5_sp_pt2.png",
      c5_sp_pt3: "assets/characters/c5_sp_pt3.png",
      c5_sp_pt4: "assets/characters/c5_sp_pt4.png",
      c5_sp_crowd: "assets/characters/c5_sp_crowd.png",
      c6_elder_cough: "assets/characters/c6_elder_cough.png",
      c6_relative_anxious: "assets/characters/c6_relative_anxious.png",
      c7_elder_dyspnea: "assets/characters/c7_elder_dyspnea.png",
      c7_family_urgent: "assets/characters/c7_family_urgent.png",
      c8_injured_ff: "assets/characters/c8_injured_ff.png",
      c8_rescue_liaison: "assets/characters/c8_rescue_liaison.png",
      c9_pregnant_mother: "assets/characters/c9_pregnant_mother.png",
      c9_refusal_relative: "assets/characters/c9_refusal_relative.png",
      c9_toddler_quiet: "assets/characters/c9_toddler_quiet.png",
      c10_senior_exhausted: "assets/characters/c10_senior_exhausted.png",
      c10_police_tactical: "assets/characters/c10_police_tactical.png"
    },
    scenes: {
      title_key_visual: "assets/scenes/title_key_visual.jpg",
      station_night: "assets/scenes/station_night.jpg",
      alley_arrival: "assets/scenes/alley_arrival.jpg",
      apt_4f_door: "assets/scenes/apt_4f_door.jpg",
      apt_livingroom: "assets/scenes/apt_livingroom.jpg",
      station_dawn: "assets/scenes/station_dawn.jpg",
      c2_restaurant_2f: "assets/scenes/c2_restaurant_2f.jpg",
      c2_narrow_stairs: "assets/scenes/c2_narrow_stairs.jpg",
      c2_ambulance_er: "assets/scenes/c2_ambulance_er.jpg",
      c3_rainy_road_crash: "assets/scenes/c3_rainy_road_crash.jpg",
      c3_er_ambulance_bay: "assets/scenes/c3_er_ambulance_bay.jpg",
      c4_winter_apt_balcony: "assets/scenes/c4_winter_apt_balcony.jpg",
      c4_er_triage_counter: "assets/scenes/c4_er_triage_counter.jpg",
      c4_act_detector_pov: "assets/scenes/c4_act_detector_pov.jpg",
      c4_act_detector_wear: "assets/scenes/c4_act_detector_wear.jpg",
      c4_act_apt_cutaway: "assets/scenes/c4_act_apt_cutaway.jpg",
      c4_act_o2_workbench: "assets/scenes/c4_act_o2_workbench.jpg",
      c4_act_o2_flowmeter: "assets/scenes/c4_act_o2_flowmeter.jpg",
      c4_act_o2_prime_valve: "assets/scenes/c4_act_o2_prime_valve.jpg",
      c4_act_o2_bag_collapse: "assets/scenes/c4_act_o2_bag_collapse.jpg",
      c4_act_o2_perfect_warm: "assets/scenes/c4_act_o2_perfect_warm.jpg",
      c1_act_gear_table: "assets/scenes/c1_act_gear_table.jpg",
      c1_act_apt4f_cutaway: "assets/scenes/c1_act_apt4f_cutaway.jpg",
      c2_act_chair_inspect: "assets/scenes/c2_act_chair_inspect.jpg",
      c2_act_patient_chair_strap: "assets/scenes/c2_act_patient_chair_strap.jpg",
      c2_act_strap_secured: "assets/scenes/c2_act_strap_secured.jpg",
      c2_act_stair_cutaway: "assets/scenes/c2_act_stair_cutaway.jpg",
      c2_act_stretcher_load: "assets/scenes/c2_act_stretcher_load.jpg",
      c2_act_stretcher_locked_ok: "assets/scenes/c2_act_stretcher_locked_ok.jpg",
      c3_act_road_gear_check: "assets/scenes/c3_act_road_gear_check.jpg",
      c3_act_cones_distance: "assets/scenes/c3_act_cones_distance.jpg",
      c3_act_road_25d_cutaway: "assets/scenes/c3_act_road_25d_cutaway.jpg",
      c5_market_crash_rain: "assets/scenes/c5_market_crash_rain.jpg",
      c5_market_cutaway_zones: "assets/scenes/c5_market_cutaway_zones.jpg",
      c5_ccp_triage_rain: "assets/scenes/c5_ccp_triage_rain.jpg",
      c5_ccp_triage_25d_bg: "assets/scenes/c5_ccp_triage_25d_bg.jpg",
      c5_act_tourniquet_base: "assets/scenes/c5_act_tourniquet_base.jpg",
      c5_act_tourniquet_mid: "assets/scenes/c5_act_tourniquet_mid.jpg",
      c5_act_tourniquet_done: "assets/scenes/c5_act_tourniquet_done.jpg",
      c6_apt3f_door_mist: "assets/scenes/c6_apt3f_door_mist.jpg",
      c6_apt3f_cutaway: "assets/scenes/c6_apt3f_cutaway.jpg",
      c6_cabin_airflow_before: "assets/scenes/c6_cabin_airflow_before.jpg",
      c6_cabin_airflow_after: "assets/scenes/c6_cabin_airflow_after.jpg",
      c6_ppe_decon_bench: "assets/scenes/c6_ppe_decon_bench.jpg",
      c6_er_wash_sink: "assets/scenes/c6_er_wash_sink.jpg",
      c7_karaoke_hall: "assets/scenes/c7_karaoke_hall.jpg",
      c7_o2_pressure_bench: "assets/scenes/c7_o2_pressure_bench.jpg",
      c7_cabin_drug_before: "assets/scenes/c7_cabin_drug_before.jpg",
      c7_cabin_drug_after: "assets/scenes/c7_cabin_drug_after.jpg",
      c7_garage_nearmiss_desk: "assets/scenes/c7_garage_nearmiss_desk.jpg",
      c8_flashback_steel_beam: "assets/scenes/c8_flashback_steel_beam.jpg",
      c8_factory_fire_night: "assets/scenes/c8_factory_fire_night.jpg",
      c8_coldzone_cutaway: "assets/scenes/c8_coldzone_cutaway.jpg",
      c8_ff_cool_before: "assets/scenes/c8_ff_cool_before.jpg",
      c8_ff_cool_after: "assets/scenes/c8_ff_cool_after.jpg",
      c8_cabin_unsecured: "assets/scenes/c8_cabin_unsecured.jpg",
      c8_cabin_zero_proj: "assets/scenes/c8_cabin_zero_proj.jpg",
      c9_quiet_livingroom: "assets/scenes/c9_quiet_livingroom.jpg",
      c9_peds_inspect_closeup: "assets/scenes/c9_peds_inspect_closeup.jpg",
      c9_preg_pose_before: "assets/scenes/c9_preg_pose_before.jpg",
      c9_preg_pose_after: "assets/scenes/c9_preg_pose_after.jpg",
      c9_epcr_duty_desk: "assets/scenes/c9_epcr_duty_desk.jpg",
      c10_fatigue_duty_desk: "assets/scenes/c10_fatigue_duty_desk.jpg",
      c10_copilot_road_pov: "assets/scenes/c10_copilot_road_pov.jpg",
      c10_terminal_staging: "assets/scenes/c10_terminal_staging.jpg",
      c10_warmzone_25d_bg: "assets/scenes/c10_warmzone_25d_bg.jpg",
      c10_coldzone_25d_bg: "assets/scenes/c10_coldzone_25d_bg.jpg",
      c10_washbay_gu_back: "assets/scenes/c10_washbay_gu_back.jpg"
    },
    endings: {
      be1_hotzone: "assets/endings/be1_hotzone.jpg",
      be2a_cross_redline: "assets/endings/be2a_cross_redline.jpg",
      be2b_door_locked: "assets/endings/be2b_door_locked.jpg",
      be3_barehand_knife: "assets/endings/be3_barehand_knife.jpg",
      be4_trapped: "assets/endings/be4_trapped.jpg",
      be5_shut_door: "assets/endings/be5_shut_door.jpg",
      be6_positional_asphyxia: "assets/endings/be6_positional_asphyxia.jpg",
      be7_dog_stairs: "assets/endings/be7_dog_stairs.jpg",
      ending_safe_return: "assets/endings/ending_safe_return.jpg",
      c2_be1_strap_slip: "assets/endings/c2_be1_strap_slip.jpg",
      c2_be2_waist_injury: "assets/endings/c2_be2_waist_injury.jpg",
      c2_be3_hide_incident: "assets/endings/c2_be3_hide_incident.jpg",
      c2_be4_stretcher_unlock: "assets/endings/c2_be4_stretcher_unlock.jpg",
      c2_be5_missed_deterioration: "assets/endings/c2_be5_missed_deterioration.jpg",
      c3_be1_intersection_crash: "assets/endings/c3_be1_intersection_crash.jpg",
      c3_be2_crush_zone: "assets/endings/c3_be2_crush_zone.jpg",
      c3_be3_no_vest_lane: "assets/endings/c3_be3_no_vest_lane.jpg",
      c3_be4_ev_thermal: "assets/endings/c3_be4_ev_thermal.jpg",
      c3_be5_reentry_gear: "assets/endings/c3_be5_reentry_gear.jpg",
      c3_ending_er_dawn: "assets/endings/c3_ending_er_dawn.jpg",
      c4_be1_detector_off: "assets/endings/c4_be1_detector_off.jpg",
      c4_be2_stay_indoors: "assets/endings/c4_be2_stay_indoors.jpg",
      c4_be3_spark_reentry: "assets/endings/c4_be3_spark_reentry.jpg",
      c4_be4_spo2_trap: "assets/endings/c4_be4_spo2_trap.jpg",
      c4_be5_missed_family: "assets/endings/c4_be5_missed_family.jpg",
      c4_ending_er_handover: "assets/endings/c4_ending_er_handover.jpg",
      c5_be1_hotzone_shock: "assets/endings/c5_be1_hotzone_shock.jpg",
      c5_be2_black_tag_ohca: "assets/endings/c5_be2_black_tag_ohca.jpg",
      c5_be3_bleed_shock: "assets/endings/c5_be3_bleed_shock.jpg",
      c5_be4_gridlock_chaos: "assets/endings/c5_be4_gridlock_chaos.jpg",
      c5_end_stone_soymilk: "assets/endings/c5_end_stone_soymilk.jpg",
      c6_be1_door_droplet: "assets/endings/c6_be1_door_droplet.jpg",
      c6_be2_hand_residue: "assets/endings/c6_be2_hand_residue.jpg",
      c6_be3_chlorine_fume: "assets/endings/c6_be3_chlorine_fume.jpg",
      c6_be4_squeeze_needle: "assets/endings/c6_be4_squeeze_needle.jpg",
      c6_end_mist_dawn: "assets/endings/c6_end_mist_dawn.jpg",
      c7_be1_unstopped_neb: "assets/endings/c7_be1_unstopped_neb.jpg",
      c7_be2_unflipped_ntg: "assets/endings/c7_be2_unflipped_ntg.jpg",
      c7_be3_wrong_brown_amp: "assets/endings/c7_be3_wrong_brown_amp.jpg",
      c7_be4_silent_coverup: "assets/endings/c7_be4_silent_coverup.jpg",
      c7_end_manual_dusk: "assets/endings/c7_end_manual_dusk.jpg",
      c8_be1_blind_redlight: "assets/endings/c8_be1_blind_redlight.jpg",
      c8_be2_trapped_heat: "assets/endings/c8_be2_trapped_heat.jpg",
      c8_be3_silent_airway: "assets/endings/c8_be3_silent_airway.jpg",
      c8_be4_flying_monitor: "assets/endings/c8_be4_flying_monitor.jpg",
      c8_end_honest_night: "assets/endings/c8_end_honest_night.jpg",
      c9_be1_quiet_illusion: "assets/endings/c9_be1_quiet_illusion.jpg",
      c9_be2_supine_hypotension: "assets/endings/c9_be2_supine_hypotension.jpg",
      c9_be3_unwitnessed_blank: "assets/endings/c9_be3_unwitnessed_blank.jpg",
      c9_be4_tampered_record: "assets/endings/c9_be4_tampered_record.jpg",
      c9_end_addendum_dawn: "assets/endings/c9_end_addendum_dawn.jpg",
      c10_be1_microsleep: "assets/endings/c10_be1_microsleep.jpg",
      c10_be2_warmzone_overload: "assets/endings/c10_be2_warmzone_overload.jpg",
      c10_be3_trigger_mistake: "assets/endings/c10_be3_trigger_mistake.jpg",
      c10_be4_silent_wall: "assets/endings/c10_be4_silent_wall.jpg",
      c10_end_dawn_soymilk: "assets/endings/c10_end_dawn_soymilk.jpg",
      epilogue_all_buddies_dawn: "assets/endings/epilogue_all_buddies_dawn.jpg",
      epilogue_zhiwei_breakfast: "assets/endings/epilogue_zhiwei_breakfast.jpg"
    },
    sprites25d: {
      idle: "assets/sprites/emt_sp_idle.png",
      run1: "assets/sprites/emt_sp_run1.png",
      run2: "assets/sprites/emt_sp_run2.png",
      kneel: "assets/sprites/emt_sp_kneel.png",
      cpr1: "assets/sprites/emt_sp_cpr1.png",
      cpr2: "assets/sprites/emt_sp_cpr2.png",
      carry: "assets/sprites/emt_sp_carry.png"
    },
    sprites25dReady: {
      idle: true,
      run1: true,
      run2: true,
      kneel: true,
      cpr1: true,
      cpr2: true,
      carry: true
    },
    sprites25dSheet: "assets/sprites/emt_sp_sheet.png",
    sprites25dSheetReady: true,
    sprites25dMeta: {
      normalized: true,
      frameSize: 384,
      groundY: 364,
      frameOrder: ["idle", "run1", "run2", "kneel", "cpr1", "cpr2", "carry"],
      anchors: {
        cprHand: { u: 0.6191, v: 0.8847 }
      }
    },
    /**
     * 跨卷多角色 2.5D 精靈集（供 Arena25D 依角色自動載入獨立精靈表與掌根錨點；未產圖前自動退避至 emt 基準集，零 404）
     */
    spriteSets: {
      emt: {
        label: "主角救護員（趙安返）",
        frames: {
          idle: "assets/sprites/emt_sp_idle.png",
          run1: "assets/sprites/emt_sp_run1.png",
          run2: "assets/sprites/emt_sp_run2.png",
          kneel: "assets/sprites/emt_sp_kneel.png",
          cpr1: "assets/sprites/emt_sp_cpr1.png",
          cpr2: "assets/sprites/emt_sp_cpr2.png",
          carry: "assets/sprites/emt_sp_carry.png"
        },
        ready: {
          idle: true,
          run1: true,
          run2: true,
          kneel: true,
          cpr1: true,
          cpr2: true,
          carry: true
        },
        sheet: "assets/sprites/emt_sp_sheet.png",
        sheetReady: true,
        meta: {
          normalized: true,
          frameSize: 384,
          groundY: 364,
          frameOrder: ["idle", "run1", "run2", "kneel", "cpr1", "cpr2", "carry"],
          anchors: {
            cprHand: { u: 0.6191, v: 0.8847 }
          }
        }
      },
      gu: {
        label: "顧安泉（老顧・資深 EMT-P）",
        fallbackSet: "emt",
        frames: {
          idle: "assets/sprites/gu_sp_idle.png",
          run1: "assets/sprites/gu_sp_run1.png",
          run2: "assets/sprites/gu_sp_run2.png",
          kneel: "assets/sprites/gu_sp_kneel.png",
          cpr1: "assets/sprites/gu_sp_cpr1.png",
          cpr2: "assets/sprites/gu_sp_cpr2.png",
          carry: "assets/sprites/gu_sp_carry.png"
        },
        ready: {
          idle: true,
          run1: true,
          run2: true,
          kneel: true,
          cpr1: true,
          cpr2: true,
          carry: true
        },
        sheet: "assets/sprites/gu_sp_sheet.png",
        sheetReady: true,
        meta: {
          normalized: true,
          frameSize: 384,
          groundY: 364,
          frameOrder: ["idle", "run1", "run2", "kneel", "cpr1", "cpr2", "carry"],
          anchors: {
            cprHand: { u: 0.6082, v: 0.8913 }
          }
        }
      },
      v10: {
        label: "卷十跨機關現場精靈集",
        frames: {
          police_guard: "assets/sprites/v10_sp_police_guard.png",
          police_rear: "assets/sprites/v10_sp_police_rear.png",
          pt_chest: "assets/sprites/v10_sp_pt_chest.png",
          pt_armed: "assets/sprites/v10_sp_pt_armed.png"
        },
        ready: {
          police_guard: true,
          police_rear: true,
          pt_chest: true,
          pt_armed: true
        },
        sheet: "assets/sprites/v10_sp_sheet.png",
        sheetReady: true,
        meta: {
          normalized: true,
          frameSize: 384,
          groundY: 364,
          frameOrder: ["police_guard", "police_rear", "pt_chest", "pt_armed"],
          anchors: {}
        }
      }
    }
  },

  /**
   * 全十卷系列總目錄（供雙篇幅開案抽屜與全系列生涯印章牆使用；嚴守零劇透，僅呈現中性篇名與純案件派遣資訊）
   */
  seriesParts: [
    { id: "part1", label: "基礎防線篇", rangeLabel: "卷一～五" },
    { id: "part2", label: "進階終章篇", rangeLabel: "卷六～十" }
  ],
  seriesCatalog: [
    { num: 1, part: "part1", id: "case01_violence_apt", volumeTag: "第一卷", shortTitle: "深夜四樓", title: "第一卷《深夜四樓》", themeBadge: "夜間住宅派遣" },
    { num: 2, part: "part1", id: "case02_stair_carry", volumeTag: "第二卷", shortTitle: "深夜階梯", title: "第二卷《深夜階梯：鬆脫的扣環》", themeBadge: "老舊建物搬運" },
    { num: 3, part: "part1", id: "case03_rainy_road", volumeTag: "第三卷", shortTitle: "雨夜路口", title: "第三卷《雨夜路口：車道上的紅藍燈》", themeBadge: "雨夜道路事故" },
    { num: 4, part: "part1", id: "case04_winter_co", volumeTag: "第四卷", shortTitle: "寒夜急病", title: "第四卷《寒夜急病：99% 的假象》", themeBadge: "寒流住宅急病" },
    { num: 5, part: "part1", id: "case05_market_mci", volumeTag: "第五卷", shortTitle: "雨暮市場", title: "第五卷《雨暮市場：十二道身影》", themeBadge: "多人傷病現場" },
    { num: 6, part: "part2", id: "case06_mist_cough", volumeTag: "第六卷", shortTitle: "霧夜咳聲", title: "第六卷《霧夜咳聲：門後的防線》", themeBadge: "凌晨住宅急病", dispatchTeaser: "凌晨 03:20 濕冷微雨，老舊公寓三樓獨居長輩劇烈咳嗽發燒，連夜趕來的親屬開門招手催促快進房……" },
    { num: 7, part: "part2", id: "case07_breath_page", volumeTag: "第七卷", shortTitle: "喘息之間", title: "第七卷《喘息之間：翻開的那一頁》", themeBadge: "午後呼吸困難", dispatchTeaser: "午後 14:35 悶熱社區卡拉 OK 廳，七旬長輩突感極度喘不過氣、端坐冒冷汗，家屬急催快來處理……" },
    { num: 8, part: "part2", id: "case08_beyond_fireline", volumeTag: "第八卷", shortTitle: "火線之外", title: "第八卷《火線之外：滾燙的背影》", themeBadge: "火警外圍待命", dispatchTeaser: "深夜 22:40 悶濕夏夜，工業區外圍鐵皮工廠傳出火警濃煙與局部塌陷通報，救護車奉派隨同水箱車前往支援……" },
    { num: 9, part: "part2", id: "case09_quiet_cry", volumeTag: "第九卷", shortTitle: "安靜的哭聲", title: "第九卷《安靜的哭聲：簽不下來的那張單》", themeBadge: "夜間住宅通報", dispatchTeaser: "晚間 21:15 安靜住宅區透天厝，鄰居協助報案指三歲幼童在家中摔落、懷孕八個月的母親受驚腹痛不適……" },
    { num: 10, part: "part2", id: "case10_before_dawn", volumeTag: "第十卷", shortTitle: "破曉之前", title: "第十卷《破曉之前：全部弟兄，平安回家》", themeBadge: "跨夜聯防終章", dispatchTeaser: "凌晨 03:05，連跑多趟大夜班的分隊警鈴再響——轉運站大廳傳出持械騷動，勤指中心急派救護組前往外圍集結……" }
  ],
  grandEndingConfig: {
    unlockMode: "all_10_cleared",
    requiredClearCount: 10,
    title: "全部弟兄，平安回家"
  },

  /**
   * 常駐執勤小隊人物誌（跨卷共用；僅收錄執勤班底，不提前曝光或標籤化各卷病患與家屬）
   */
  squadProfiles: [
    {
      id: "player",
      name: "趙安返",
      alias: "玩家預設代號（諧音：平安返隊）",
      roleBadge: "警消（EMT）／救護協勤",
      spriteKey: "player_avatar",
      isAvatar: true,
      duty: "由你扮演之第一線主手或協勤守望夥伴；可於首頁自由替換為學員自己的姓名或代號。",
      traits: "冷靜觀察現場細節、在壓力與催促下守住救護安全底線，讓學長、同梯與病患都能穩穩過關。",
      quote: "「救人之前先把退路跟扣環看清楚，全部弟兄平安回家才算結案。」",
      growthNotes: [
        { caseId: "case05_market_mci", note: "於雨暮市場守住紅 A 與冷區防線，記住石頭學長那句「勇猛是一時的，安全才是全部」。" },
        { caseId: "case06_mist_cough", note: "凌晨霧夜在門檻外守住感控防線與後艙氣流，急診外果斷拉住郝衝避免針扎私了。" },
        { caseId: "case07_breath_page", note: "憑藥物手冊與兩次挑戰攔下老顧的定錨錯藥，真正與資深學長平起平坐守住病人安全。" },
        { caseId: "case08_beyond_fireline", note: "在火場上風冷區急脫重裝降溫、依藍籤攔停禁忌止痛針並鎖死後艙零拋射物，穩穩接住負傷消防同袍。" },
        { caseId: "case09_quiet_cry", note: "在無聲客廳抓出小兒早期休克與兒虐線索、請警員見證保護母子左側臥送醫，更在清晨值班台攔住私改已簽章公文書。" },
        { caseId: "case10_before_dawn", note: "破曉前攔下疲勞硬撐駕駛、跨機關聯防平安結案，更在清洗槽前替卸下防備的老顧綁上心理的止血帶，正式接棒成為分隊支柱。" }
      ]
    },
    {
      id: "senior",
      name: "顧安泉（老顧）",
      alias: "分隊安全守門人（諧音：顧安全）",
      roleBadge: "資深 EMT-P 帶隊學長",
      spriteKey: "senior_calm",
      isAvatar: false,
      duty: "帶隊官與臨床指導員，負責把關全隊安全紅線、跨單位協調與事故後公正文化復盤。",
      traits: "語氣帶點冷幽默、表面看似隨和，實際上緊盯每個安全細節；鼓勵後輩與協勤隨時開口提醒盲點。",
      quote: "「點班表不要只打勾，要真的測試過。活著返隊永遠比搶快重要。」",
      growthNotes: [
        { caseId: "case07_breath_page", note: "在後輩喊出第二次停時坦然認錯並帶頭簽下非懲罰幾近錯誤通報，將藥物手冊定為全隊防呆標準。" },
        { caseId: "case08_beyond_fireline", note: "火場外圍救援負傷同袍後，於凌晨清洗區首度卸下十年前被石頭學長推開的心結，坦誠接納團隊守望。" },
        { caseId: "case09_quiet_cry", note: "夜間無聲兒虐案件後雖穩住母子與公文書防線，卻在清晨看著沒動半口的飯糰陷入罕見沉默，壓抑多年的負荷正悄悄累積。" },
        { caseId: "case10_before_dawn", note: "破曉清洗槽前接受後輩遞上的溫水與四四四四呼吸陪伴，終於卸下完美學長包袱、主動連結心理復健並與石頭學長面對面解開十年心結。" }
      ]
    },
    {
      id: "partner",
      name: "郝衝",
      alias: "熱血急先鋒（諧音：好衝）",
      roleBadge: "同梯警消 EMT",
      spriteKey: "partner_eager",
      isAvatar: false,
      duty: "負責駕駛、器材搬運與第一線支援，救人心切、行動力極強，是團隊守望最常需要拉住煞車的夥伴。",
      traits: "古道熱腸、最怕耽誤病人時間，高壓下容易因急著救人忽略裝備實測或貿然硬扛；只要夥伴點醒就能立刻配合。",
      quote: "「時間緊迫我先衝前面啦——欸對不起學長，差點又忘了先看退路！」",
      growthNotes: [
        { caseId: "case06_mist_cough", note: "親歷針扎暴觸後徹底戒掉求快回套針頭的慣性，學會把不逞強與照規矩通報放在第一位。" },
        { caseId: "case09_quiet_cry", note: "差兩公分就要私改已簽章電子救護紀錄表時被主角一把按住，徹底明白法定公文書『原欄不動、依法補述』的鐵律。" },
        { caseId: "case10_before_dawn", note: "凌晨接手方向盤沉穩落實逐段停煞防禦駕駛，返隊後更真誠挺住卸防的老顧，從衝鋒菜鳥蛻變成值得託付背後的可靠同梯。" }
      ]
    },
    {
      id: "police",
      name: "高剛警員",
      alias: "轄區戒護後盾（諧音：剛直）",
      roleBadge: "轄區支援員警",
      spriteKey: "police_tense",
      isAvatar: false,
      duty: "高風險暴力、失控住宅或交通戒護案件之警消合作窗口，負責先期排除暴力威脅與現場警戒。",
      traits: "剛直盡責、臨場警戒心高；有時執法口吻偏硬，需要救護同仁私下溝通分工與互補降階。",
      quote: "「這現場有風險，你們站我身後，等我確認安全再接手處置。」",
      growthNotes: [
        { caseId: "case10_before_dawn", note: "凌晨轉運站率轄區快打警力與消防組成滾動 T 字武力保護圈，以直白語言跨機關聯防，護送全組與傷患平安撤出暖區。" }
      ]
    },
    {
      id: "nurse",
      name: "林芝薇",
      alias: "急診小師妹（諧音：見微知著）",
      roleBadge: "轄區急診室護理師／新進救護志工",
      spriteKey: "c3_nurse_hospital",
      isAvatar: false,
      duty: "轄區醫院急診室護理師，於第三卷雨夜路口結緣後利用排休報名加入救護志工，第五卷起正式於冷區參與協勤守望與交班支援。",
      traits: "細心敏銳、臨床判斷紮實且嚴守院外感控（不穿護師服出院）；遇緊急傷患熱心向前，亦虛心配合消防團隊現場指揮。",
      quote: "「急診室靠團隊、現場更靠先把防線守好——能跟大家一起守住冷區，我真的學到好多！」",
      growthNotes: [
        { caseId: "case03_rainy_road", note: "雨夜路口一役親身體會車道安全紀律，從院端急診與分隊結下跨專業信任。" },
        { caseId: "case05_market_mci", note: "正式穿上救護志工反光背心投入冷區協勤，嚴守院外不著護師服的感控底線。" },
        { caseId: "case09_quiet_cry", note: "在微雨清晨帶來受驚母子妥善安置的安心消息，也終於對主角說出當初排休報名志工藏在心底的那一半理由。" },
        { caseId: "case10_before_dawn", note: "凌晨轉運站嚴守冷區感控與安全分線並肩接駁傷患，破曉輪班結束後終於迎來那頓不被警鈴打斷的溫熱早餐。" }
      ]
    },
    {
      id: "stone",
      name: "石守正（石頭學長）",
      alias: "鐵血退休老前輩（諧音：死守底線）",
      roleBadge: "帶傷退休資深老學長",
      spriteKey: "c5_stone_stern",
      isAvatar: false,
      duty: "顧安泉剛下分隊時的帶隊學長；昔日衝鋒陷陣留下終身膝腰舊傷而拄手杖退休，常提著熱豆漿與飯糰繞回分隊抽檢裝備、提醒後輩守住安全紅線。",
      traits: "脾氣跟石頭一樣硬、嘴巴極壞不留情面，實際上比誰都怕年輕弟兄走他的老路；罵完轉身默默塞熱豆漿給大家暖手。",
      quote: "「看清楚我這條腿——勇猛是一時的，安全才是全部。東西吃完，平安下班！」",
      growthNotes: [
        { caseId: "case08_beyond_fireline", note: "十年前雨夜鐵皮倉儲火場推開年輕老顧、硬扛崩落鋼梁的真相揭曉——他把那句安全紅線交棒給了整個分隊。" },
        { caseId: "case10_before_dawn", note: "破曉時分提著兩袋熱豆漿拄拐走進分隊，十年來第一次與老顧面對面坐下說開心結，親眼見證那只舊銀哨交棒到新世代手上。" }
      ]
    }
  ],

  /**
   * 事故結局（BE）老顧「分隊茶水間備忘」（已解鎖 BE 後於圖鑑顯示，公正文化短句不說教）
   */
  beTeaComments: {
    be1_hotzone: "「裝備少戴一樣、警察還沒到就想衝，熱血不會幫你擋刀。多等兩分鐘，命才是自己的。」",
    be2a_cross_redline: "「沒穿高風險防護裝備絕不踏進熱區——協勤守好外圍警戒，本身就是救全隊。」",
    be2b_door_locked: "「進屋永遠要替自己留退路，腳或門擋頂著門扇，別讓人把最後一道出口反鎖。」",
    be3_barehand_knife: "「看到刀子第一動作是拉開距離往外撤，我們是救護員，徒手奪刀只會多一個傷患。」",
    be4_trapped: "「站位背對牆角又擋住門，等於自己把自己關進籠子。隨時讓出口在自己背後兩步內。」",
    be5_shut_door: "「門一關上，外頭員警跟搭檔根本看不到裡面發生什麼事，也進不來救你。」",
    be6_positional_asphyxia: "「壓制完一定立刻翻正看呼吸，趴姿悶住胸口幾分鐘就會出人命，救人不能變成壓傷人。」",
    be7_dog_stairs: "「深夜老舊樓梯間沒燈又遇惡犬，撤退路線沒先照亮，踩空摔下去比被咬更慘。」",
    c2_be1_strap_slip: "「扣環沒拉到有聲音、兩手沒先收在胸前，一上斜坡病人就滑給你看——石頭學長以前就是為這個翻臉的。」",
    c2_be2_waist_injury: "「硬彎腰扛這一次也許撐得住，但腰椎報銷是跟著你一輩子的。用腳發力、喊支援不丟臉。」",
    c2_be3_hide_incident: "「差點出事卻悶不吭聲，下次換別班弟兄踩同一個坑。講出來復盤，大家才一起變安全。」",
    c2_be4_stretcher_unlock: "「擔架推上車沒聽見地板鎖喀噠咬死、沒回拉確認，急煞車時整張床會直接飛出來。」",
    c2_be5_missed_deterioration: "「交班前跟車上都要再量一次生命徵象，病人不會照著五分鐘前的數字停在原地。」",
    c3_be1_intersection_crash: "「鳴笛開警燈不等於十字路口會自動淨空——紅燈前放慢停看確認來車，差三秒平安過關。」",
    c3_be2_crush_zone: "「車跟車中間是最容易被追撞夾擊的死角，永遠別把自己的腿夾在兩台車中間。」",
    c3_be3_no_vest_lane: "「雨夜穿深色衣服蹲在馬路上跟隱形沒兩樣，熟人幫忙照樣先請退白線外、穿上反光背心。」",
    c3_be4_ev_thermal: "「路面油膜冒煙又聞到焦味，先撤人跟呼叫水箱車，不要拿自己跟病人去賭下一秒會不會起火。」",
    c3_be5_reentry_gear: "「器材掉了可以再補，人衝回車道撿東西被撞就補不回來了。」",
    c4_be1_detector_off: "「偵測器沒長按開機確認歸零，掛在胸前就只是塑膠裝飾品——點班表不要只打勾，要真的測試過。」",
    c4_be2_stay_indoors: "「警報響了還在屋內問東問西，無色無味的一氧化碳不會等你問完才讓你頭暈。」",
    c4_be3_spark_reentry: "「濃氣室內開電燈、按門鈴或沒背空氣呼吸器衝回去，一點火花或幾口毒氣就能帶走全組。」",
    c4_be4_spo2_trap: "「血氧機 99% 會騙人！一氧化碳中毒照樣顯示滿分，別被儀器數字唬住而關掉高流量氧氣。」",
    c4_be5_missed_family: "「同一間屋子吹同一個陽台的廢氣，阿嬤倒了，同住家人很可能也已經在頭暈噁心，一定要一起問清楚。」",
    c5_be1_hotzone_shock: "「聽到呼救就往垂落電線跟歪斜鋼架底下衝，石頭學長當年那條腿就是這樣賠進去的——先停三秒排危害，人活著才救得到人。」",
    c5_be2_black_tag_ohca: "「十幾個人受傷、支援車三分鐘就到，這是多重傷病患不是系統崩潰——沒明顯死亡徵象的 OHCA 是紅 A 要立刻救，絕不能亂掛黑牌。」",
    c5_be3_bleed_shock: "「止血帶一定要避開關節放在傷口近心端 5 到 8 公分、束帶穿日字環拉緊先不入槽、旋桿旋緊先入 C 型固定槽再摸遠端脈搏、收整橫向魔鬼氈寫時間，雨天順手蓋毛毯防失溫，少一步都可能讓病人休克。」",
    c5_be4_gridlock_chaos: "「第一台車只顧埋頭救人卻沒開無線電報全局跟設單向動線，後面五台支援車卡死在巷口，全場一起賠進去。」",
    c6_be1_door_droplet: "「家屬一急著招手，腳步最容易不自覺跨過門檻——先在門外通風處停三十秒問清接觸史、做好高階防護密合測試，全組才不會一起倒。」",
    c6_be2_hand_residue: "「穿防護裝大家都很謹慎，最容易中招的是脫裝備那兩分鐘。最髒的先脫、罩住臉的最後才拿，每脫一層就洗手。」",
    c6_be3_chlorine_fume: "「漂白水混到酒精或酸性清潔劑會直接放毒氣、拿噴瓶往車廂噴全吸進肺裡——開門通風用抹布沾濕擦才安全。」",
    c6_be4_squeeze_needle: "「被針扎一點都不丟臉，丟臉的是硬擠傷口又想貼塊紗布私了。流動清水加肥皂沖洗、當場依法通報把握黃金投藥窗口，誰都不必自己硬扛。」",
    c7_be1_unstopped_neb: "「連跑多趟疲勞時連老鳥都會被家屬一句氣喘鎖死——看到粉紅泡沫痰跟手冊紅框禁忌，不管對面幾年資歷都要敢喊第二次停。」",
    c7_be2_unflipped_ntg: "「翻對紅頁籤只贏一半，真正會咬人的細節全在背面——自服顆數上限跟開瓶六個月效期，沒翻過頁絕對不算對完藥。」",
    c7_be3_wrong_brown_amp: "「長得一模一樣的深棕色一毫克安瓿最容易拿錯：沒心跳黑籤走靜脈整支，有脈搏過敏休克綠籤一定是大腿肌肉打半支。」",
    c7_be4_silent_coverup: "「替學長留面子把幾近錯誤吞下來，系統的洞就還在那裡等下一班踩。寫進非懲罰通報表，才能保護整個分隊。」",
    c8_be1_blind_redlight: "「前面水箱車過了紅燈不代表路口自動為你淨空——民眾不知道後面還有第二台車，車組跟車一樣要逐段停煞、按鳴喇叭。」",
    c8_be2_trapped_heat: "「防火衣原本是隔熱用的，弟兄核心體溫破四十度還不先脫重裝大量濡濕搧風，只塞兩包冰袋就上車等於把人悶在裡面。」",
    c8_be3_silent_airway: "「看自己弟兄喊痛誰都心軟，但昏迷指數掉到十三分、頭盔凹了還帶吸入喘鳴——翻完藍籤禁忌該停就停，別讓止痛針關掉他的呼吸。」",
    c8_be4_flying_monitor: "「手冊裡監視器急煞砸斷同仁鎖骨不是編出來的故事——越十萬火急，開車前把監視器鎖死、雜物收清、安全帶扣上那十秒越不能省。」",
    c9_be1_quiet_illusion: "「會大哭大鬧的小孩至少氣道跟力氣還在，真正最嚇人的是軟綿綿一聲不吭的孩子——前三十秒看外觀、呼吸跟膚色，絕別被不哭騙過去。」",
    c9_be2_supine_hypotension: "「懷孕過二十週一平躺，沉重子宮直接壓住下腔靜脈血壓就往下掉。左側躺、右背墊高十幾公分，這個動作往往就能把母子一起救回來。」",
    c9_be3_unwitnessed_blank: "「不是有人肯簽拒送單就能收隊走人。當事人明顯受壓迫、小孩又有休克跟可疑痕跡時，叫高剛來做公務見證與保護，才是真的守法又救人。」",
    c9_be4_tampered_record: "「急診簽章後的救護紀錄表就是法定公文書，私改原欄位一不小心就是刑法二百一十三條。原欄一字不動、走補述欄寫清時間原因再通知醫院，才是鐵律。」",
    c10_be1_microsleep: "「連醒十七小時開救護車就跟酒駕沒兩樣，時速六十打瞌睡四秒車就失控衝出七十公尺——撐不住就換手、副駕一定要幫看盲點跟平板。」",
    c10_be2_warmzone_overload: "「暖區講的是快進快出跟武力保護，扛著氧氣瓶和大急救箱只會拖垮全隊；沒有防彈裝備更絕不能越過冷區那條線。」",
    c10_be3_trigger_mistake: "「露械一律優先交給警察處理，救護員千萬別手癢去退彈匣拉滑套——走火一發誰都擔不起，必要時包裹護住扳機整包點交。」",
    c10_be4_silent_wall: "「求助不是軟弱，通報也不是抓耙子——發現平常最穩的弟兄突然沉默反覆發呆，遞杯溫水陪他呼吸、幫他接上保密的 EAP 或 1925，就是心理的止血帶。」"
  },

  /**
   * 聲音與動畫預設設定
   * - defaultMuted: true（預設靜音，避免值班室或教室突然出聲，由使用者點右上角開啟並記憶偏好）
   * - useCustomFiles: false（預設走內建零相依 Web Audio 合成；若於 assets/audio/ 放入自訂 MP3 再改為 true）
   */
  audio: {
    defaultMuted: true,
    defaultBgmVolume: 0.35,
    defaultSfxVolume: 0.55,
    defaultBgmStyle: "modern",
    useCustomFiles: true,
    customFiles: {
      station: "assets/audio/bgm_station.m4a",
      tension: "assets/audio/bgm_tension.m4a",
      victory: "assets/audio/bgm_victory.m4a",
      nighttalk: "assets/audio/bgm_nighttalk.m4a",
      finale_dawn: "assets/audio/bgm_finale_dawn.m4a"
    },
    customTrackGains: {
      station: 1.00,
      tension: 1.00,
      victory: 1.00,
      nighttalk: 1.00,
      finale_dawn: 1.00
    },
    defaultVoiceEnabled: true,
    defaultVoiceVolume: 0.90,
    voiceClips: {
      "nt01_01": "assets/audio/voice/nt01_01.m4a",
      "nt01_02": "assets/audio/voice/nt01_02.m4a",
      "nt01_c1": "assets/audio/voice/nt01_c1.m4a",
      "nt01_06": "assets/audio/voice/nt01_06.m4a",
      "nt01_08": "assets/audio/voice/nt01_08.m4a",
      "nt02_01": "assets/audio/voice/nt02_01.m4a",
      "nt02_c1": "assets/audio/voice/nt02_c1.m4a",
      "nt03_01": "assets/audio/voice/nt03_01.m4a",
      "nt03_c1": "assets/audio/voice/nt03_c1.m4a",
      "nt03_05": "assets/audio/voice/nt03_05.m4a",
      "nt04_01": "assets/audio/voice/nt04_01.m4a",
      "nt04_06": "assets/audio/voice/nt04_06.m4a",
      "nt04_c1": "assets/audio/voice/nt04_c1.m4a",
      "nt04_07": "assets/audio/voice/nt04_07.m4a",
      "nt05_01": "assets/audio/voice/nt05_01.m4a",
      "nt05_c1": "assets/audio/voice/nt05_c1.m4a",
      "nt05_06": "assets/audio/voice/nt05_06.m4a",
      "nt05_10": "assets/audio/voice/nt05_10.m4a",
      "nt06_01": "assets/audio/voice/nt06_01.m4a",
      "nt06_c1": "assets/audio/voice/nt06_c1.m4a",
      "nt06_06": "assets/audio/voice/nt06_06.m4a",
      "nt06_09": "assets/audio/voice/nt06_09.m4a",
      "nt07_01": "assets/audio/voice/nt07_01.m4a",
      "nt07_c1": "assets/audio/voice/nt07_c1.m4a",
      "nt07_06": "assets/audio/voice/nt07_06.m4a",
      "nt07_09": "assets/audio/voice/nt07_09.m4a",
      "nt08_01": "assets/audio/voice/nt08_01.m4a",
      "nt08_c1": "assets/audio/voice/nt08_c1.m4a",
      "nt08_09": "assets/audio/voice/nt08_09.m4a",
      "nt09_01": "assets/audio/voice/nt09_01.m4a",
      "nt09_c1": "assets/audio/voice/nt09_c1.m4a",
      "nt09_08a2": "assets/audio/voice/nt09_08a2.m4a",
      "nt09_08b2": "assets/audio/voice/nt09_08b2.m4a",
      "nt09_09": "assets/audio/voice/nt09_09.m4a",
      "nt10_01": "assets/audio/voice/nt10_01.m4a",
      "nt10_c1": "assets/audio/voice/nt10_c1.m4a",
      "nt10_08a2": "assets/audio/voice/nt10_08a2.m4a",
      "nt10_08b2": "assets/audio/voice/nt10_08b2.m4a",
      "nt10_09": "assets/audio/voice/nt10_09.m4a"
    }
  },

  /**
   * 四項個人防護裝備設定（由介面 HUD 即時亮燈呈現）
   */
  ppeCatalog: [
    {
      id: "mask",
      name: "口罩",
      shortName: "口罩",
      tier: "standard",
      icon: "mask",
      desc: "基礎標準防護（PPE）：防範飛沫、吐口水與呼吸道暴露風險（全體必備）。"
    },
    {
      id: "gloves",
      name: "手套",
      shortName: "手套",
      tier: "standard",
      icon: "gloves",
      desc: "基礎標準防護（PPE）：防範血體液接觸與抓傷污染；高風險現場優先使用防割／防刺手套（全體必備）。"
    },
    {
      id: "vest",
      name: "防穿刺背心",
      shortName: "防穿刺背心",
      tier: "highrisk",
      icon: "vest",
      desc: "高風險暴力防護：優先配發第一線警消（EMT）；義消／救護志工視餘件穿著，無此裝備絕不踏入熱區（手冊 p.116）。"
    },
    {
      id: "helmet",
      name: "救助頭盔",
      shortName: "救助頭盔",
      tier: "highrisk",
      icon: "helmet",
      desc: "高風險頭部防護：優先配發第一線警消（EMT）；防門扇撞擊、墜落物與鈍擊（手冊 p.68、p.116）。"
    }
  ]
};
