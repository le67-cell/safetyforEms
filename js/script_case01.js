/**
 * 活著返隊｜All Buddies Come Back Home! — 第一卷劇本：《深夜四樓》
 * =========================================================================
 * 【本版強化重點】
 * 1. 轉盤標籤完全去劇透，僅呈現臨場突發感，不洩漏解法。
 * 2. 全劇本「真實合理誘答」升級：移除錯誤項輕率／偷懶詞彙，改為一線同仁出於熱忱、
 *    效率或慣性真的會猶豫的合理選擇；正確項去大禮包化、拉齊各選項字數與結構。
 * 3. 每局選項順序（含戰術圖 A/B/C 座標標籤）皆隨機洗牌。
 */
window.CASE_01 = {
  id: "case01_violence_apt",
  volumeTag: "第一卷",
  shortTitle: "深夜四樓",
  themeBadge: "深夜住宅・現場風險",
  title: "第一卷・深夜四樓：門後失控的嘶吼",
  subtitle: "凌晨老舊無電梯公寓現場｜警消與協勤二級分工演練",
  summary: "凌晨 01:40，無電梯老舊公寓四樓傳出嘶吼與摔物聲，家屬反鎖房內撥打 119 求援……",
  tacticalMapId: "apt4f",
  tacticalZoomTitle: "四樓玄關與客廳・空間配置圖",
  tacticalChoicePrefix: "站位",
  ppePanelLabel: "個人防護裝備（點擊看說明）",
  ppeSectionTitle: "個人防護著裝",
  ppeStatusLabels: { on: "已著裝", off: "未檢", unavailable: "無餘件" },
  startNode: "intro_station",
  stationTrackNodes: ["intro_station", "intro_dispatch", "intro_senior", "node1_prep", "node2a_park"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 20 },
  statLabels: {
    safety: "安全防護",
    control: "現場掌控",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 章〈安全文化與勤務準備〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 2 章〈團隊資源管理與情境感知〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 4 章〈操作與現場安全〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 6 章〈暴力預防與降階應對〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 12 章〈案例討論與整合學習〉",
    "參考教科書 第 3 章、第 11 章〈行為急症〉"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_calm" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯 EMT", defaultSprite: "partner_eager" },
    police: { id: "police", name: "高剛警員", title: "轄區支援員警", defaultSprite: "police_tense" },
    patient: { id: "patient", name: "四樓住戶", title: "現場個案（38歲男性）", defaultSprite: "patient_agitated" },
    family: { id: "family", name: "報案家屬", title: "現場配偶", defaultSprite: "family_anxious" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導接觸",
      summary: "擔任本趟第一線主手，負責現場風險判斷、跨單位協調、對話溝通與臨場處置決策。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "同層級志願協勤夥伴，負責主動提醒學長安全盲點、外圍守望、維護動線與團隊支援。"
    }
  ],

  chapters: [
    { id: "intro_station", label: "序幕：凌晨 01:38 分隊泡麵與警鈴" },
    { id: "node1_prep", label: "節點 1：發車前出勤整備" },
    { id: "node2a_park", label: "節點 2A：抵達老舊公寓巷口" },
    { id: "node2b_door", label: "節點 2B：四樓樓梯間鐵門外" },
    { id: "node3_police", label: "節點 3：轄區員警到場會合" },
    { id: "node4_tactical", label: "節點 4：四樓客廳巡檢與站位" },
    { id: "node5_defuse", label: "節點 5：客廳接觸與現場觀察" },
    { id: "node6_wheel", label: "節點 6：119 現場無線電突發插播" }
  ],

  /**
   * 現代 119 無線電突發頻道定義（完全無劇透，僅呈現臨場緊張感）
   */
  wheelEvents: [
    { id: "A", shortTitle: "桌邊異動", title: "突發狀況：桌邊異動驟起", instructorLabel: "桌邊美工刀突襲（撤退優先）", tag: "屋內氣氛驟變，有人摸向桌面", color: "#8f241f", targetNode: "eventA_intro" },
    { id: "B", shortTitle: "內外夾擊", title: "突發狀況：房門驟開與施壓", instructorLabel: "家屬衝出與關門施壓（掩護 vs 掩蔽）", tag: "房門突然打開，走廊也傳出騷動", color: "#7c4b1e", targetNode: "eventB_intro" },
    { id: "C", shortTitle: "異常掙扎", title: "突發狀況：狂冒冷汗與劇烈掙扎", instructorLabel: "低血糖偽裝與約束底線（禁趴姿）", tag: "狀況解除後病人突然劇烈反應", color: "#25495c", targetNode: "eventC_intro" },
    { id: "D", shortTitle: "梯間變故", title: "突發狀況：未拴犬隻與昏暗梯間", instructorLabel: "未拴犬隻與昏暗雜物樓梯撤離", tag: "房內竄出黑影，梯間燈光剛好熄滅", color: "#314a34", targetNode: "eventD_intro" }
  ],

  competencies: [
    { id: "prep_ppe", plainLabel: "出門前裝備有戴、工具先測過", label: "4S 事前整備與個人防護（口罩／手套／防穿刺背心／頭盔）", ref: "手冊 p.7, p.68, p.116" },
    { id: "scene_staging", plainLabel: "聽見異狀先煞車，不硬敲門", label: "停看聽聞感與明確威脅全員退守冷區（Staging）", ref: "手冊 p.68, p.107, p.113" },
    { id: "trm_comm", plainLabel: "不當眾漏氣，私下先對好口徑", label: "TRM 團隊守望、私下告誡與 One Voice 閉圈通報", ref: "手冊 p.25, p.114；參考教科書 p.334–335" },
    { id: "tactical_space", plainLabel: "進屋留好退路、協勤穩守門口", label: "動態安全距離、V/L 型站位與二級分工門口紅線", ref: "手冊 p.110–115；參考教科書 p.336" },
    { id: "crisis_response", plainLabel: "放軟語氣不硬碰，見刀先帶人撤", label: "DEFUSE 言語降階、撤退優先於反擊與安全底線", ref: "手冊 p.108–112；參考教科書 p.337, p.339" }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "這趟先喊卡・幸好只是演練",
      comment: "老顧按住你肩膀：「幸好這是演練，不是真的在四樓。剛才想幫人、想搶快我完全懂，但我們受了傷就幫不了下一個病人——喘口氣，點回溯再走一遍看看哪裡能早點煞車。」"
    },
    perfectEmt: {
      seal: "準時\n交班",
      title: "08:00 準時交班・全員平安下莊",
      comment: "老顧把鋁罐咖啡丟給你：「這趟穩。該等警察沒硬衝、進門先看退路、亮刀果斷帶隊撤——救護跑久了你就懂，平安交班去吃早餐，比什麼英雄事蹟都實在。」"
    },
    perfectVolunteer: {
      seal: "準時\n交班",
      title: "08:00 準時交班・最放心的門口搭檔",
      comment: "老顧拍拍你肩膀：「今天多虧你守住門口跟死角，還記得開口提醒我盯住退路。很多人以為來協勤就是要幫忙衝前面，其實守住大家回家的路，才是最難也最值錢的。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安下莊・差一點就更穩",
      comment: "老顧遞給你一杯水：「人都有安全回來就好！剛才那個小地方我自己菜鳥時期也踩過一次，下次出車前多瞄一眼，就完全沒問題了。」"
    },
    nearMiss: {
      seal: "八字\n夠重",
      title: "八字夠重・差點上新聞",
      comment: "老顧拉張塑膠椅坐你旁邊：「別臉臭啦，這趟人都沒事就是賺到。不過剛才那幾個瞬間真的算運氣好——趁記憶還新我們私下順一遍，下次遇到同樣的門就不會再冷汗直流。」"
    }
  },

  nearMissStamps: [
    {
      id: "nm_too_polite",
      flagKey: "politeTrap",
      seal: "過度\n禮貌",
      stampName: "過度禮貌・差點變人質",
      title: "過度禮貌・差點變人質",
      codexHint: "出於客氣打圓場或主動安撫插話，最後僥倖脫身",
      badgeNote: "熱心跟禮貌在平常是優點，但高壓現場別靠自己去當和事佬——把溝通留給單一主手，退路才不會亂掉！",
      comment: "老顧笑著搖頭遞給你熱茶：「你人太客氣了啦！平常待人以和為貴很好，但在情緒失控的現場搶著打圓場或遞水，反而容易把自己送進核心區。還好這趟平安回來，下次記得把開口權留給主手就好！」"
    },
    {
      id: "nm_lucky_news",
      minMistakes: 2,
      seal: "八字\n夠重",
      stampName: "八字夠重・差點上新聞",
      title: "八字夠重・差點上新聞",
      codexHint: "整趟出現 2 次以上非致命驚險狀況卻平安返隊",
      badgeNote: "今天運氣好沒出大事，趁記憶還新把下方提醒順一遍，別把運氣當常態！",
      comment: "老顧拉張塑膠椅坐你旁邊：「別臉臭啦，人都平安回來就是賺到。不過剛才那兩三個瞬間真的靠八字撐過去——我們把剛才的盲點順一遍記起來，下次就靠本事不靠運氣。」"
    }
  ],

  nodes: {
    // =========================================================================
    // 序幕：凌晨值班室日常 → 深夜派遣 → 上車叮嚀（短句快節奏打字機）
    // =========================================================================
    intro_station: {
      chapter: "序幕：凌晨 01:38 分隊值班室",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_smile",
      rightChar: "partner_eager",
      activeSide: "left",
      silentStart: true,
      typewriter: true,
      text: "凌晨 01:38，值班室只剩牆上時鐘滴答響。你剛把滾水沖進泡麵碗、壓上免洗筷，老顧端著保溫杯路過笑說：「這碗每次都泡不完，我賭三分鐘內警鈴一定響。」",
      next: "intro_dispatch"
    },

    intro_dispatch: {
      chapter: "序幕：深夜 01:40 派遣令",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "none",
      typewriter: true,
      onEnterSfx: "dispatch",
      text: "話才剛落——【嘟——嘟——】警鈴直接炸響！筷子還沒放下，119 勤指中心廣播已經蓋滿車庫：「救護出勤！○○巷老舊公寓四樓，38 歲男性酒後摔物大吼，太太反鎖房內報案，擔心傷人或自傷。」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：深夜 01:40 派遣令",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      typewriter: true,
      dynamicText: {
        emt: "老顧一把抓起無線電，瞄了眼已經衝去開門的郝衝，回頭對你說：「{{playerName}}，這趟你當主手。泡麵放著我等等回來幫你吃，發車前還有半分鐘，你先抓兩件重點弄好。」",
        volunteer: "老顧抓起外套朝你招手：「{{playerName}}，半夜來協勤連泡麵都沒吃到辛苦了！這件報案氣氛不太單純，前面我跟郝衝會扛，但多你一雙冷靜的眼睛差很多——發車前覺得還該補哪兩件事，直接開口提醒我就對了！」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1：出勤前整備（誘答升級：四個選項聽起來都有現場理由，不再一眼看出偷懶）
    // =========================================================================
    node1_prep: {
      type: "prep",
      chapter: "節點 1：車庫出勤前整備",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      maxActions: 2,
      dynamicText: {
        emt: "車庫鐵捲門正緩緩升起，發車前你決定先處理好哪【2 件事】？",
        volunteer: "老顧一邊發動救護車一邊看你：「還有點空檔，{{playerName}} 你覺得出門前我們先補哪【2 件事】最穩當？」"
      },
      rolePrepActions: {
        emt: [
          {
            id: "prep_ppe",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c1_act_gear_table",
              sceneAlt: "凌晨車庫救護裝備整備工作台",
              bannerTitle: "車庫裝備實測台：逐項點測防護具、無線電與手電筒",
              doneBanner: "全項個人防護與通聯照明實測完畢",
              completeBtnLabel: "完成裝備實測 →",
              defaultNote: "點選檯面上各件防護具與隨身工具確認完整，無線電與手電筒務必實際按測通電。",
              missNote: "點檯面上的防護裝備、無線電或手電筒實測確認。",
              items: [
                {
                  id: "vest",
                  title: "防穿刺戰術背心",
                  required: true,
                  x: 9, y: 38, w: 40, h: 52,
                  doneTag: "背心備妥",
                  note: "檢查背心魔鬼氈、防穿刺內襯與工具袋完好，先放副駕手邊，到場視風險立即著裝。"
                },
                {
                  id: "helmet",
                  title: "救助頭盔",
                  required: true,
                  x: 6, y: 27, w: 19, h: 32,
                  doneTag: "頭盔備妥",
                  note: "確認頭盔護目鏡片乾淨無裂痕、下巴扣帶可快速扣合，與背心同置手邊備用。"
                },
                {
                  id: "masks",
                  title: "醫用口罩",
                  required: true,
                  x: 49, y: 42, w: 23, h: 25,
                  doneTag: "口罩已戴",
                  note: "取出乾淨醫用口罩壓好鼻樑條配戴，落實基礎防護。"
                },
                {
                  id: "gloves",
                  title: "防護手套",
                  required: true,
                  x: 47, y: 62, w: 27, h: 32,
                  doneTag: "手套備妥",
                  note: "抽查雙手尺寸合手、無破損，備妥防護手套隨時換戴。"
                },
                {
                  id: "radio",
                  title: "手持無線電",
                  required: true,
                  pressMode: "hold",
                  holdMs: 620,
                  glowEffect: "radio_rx",
                  sfx: "detectorBoot",
                  x: 70, y: 37, w: 22, h: 31,
                  doneTag: "通聯正常",
                  shortPressNote: "只輕點一下測不到發話——請按住手持無線電約 0.6 秒實測電量與頻道收訊！",
                  note: "「滋——分隊頻道收訊滿格！」長按實測通聯清晰、電量充足，遇突發可即時求援。"
                },
                {
                  id: "flashlight",
                  title: "戰術 LED 手電筒",
                  required: true,
                  glowEffect: "beam",
                  sfx: "select",
                  x: 76, y: 65, w: 19, h: 26,
                  doneTag: "照明正常",
                  note: "「喀！」按下尾蓋開關，高亮度白光立即亮起——老舊暗巷與暗梯照明確認有電！"
                },
                {
                  id: "bg_amb",
                  title: "車庫待命 119 救護車",
                  required: false,
                  x: 20, y: 2, w: 35, h: 33,
                  note: "救護車已發動待命，先把檯面上這幾樣防護與照明工具逐一實測完再上車。"
                }
              ]
            },
            label: "先把隨身防護裝備清點整齊，並逐一按亮通聯與照明工具。",
            instructorHint: "正確（手冊 p.7 班前功能測試、p.116 基礎防護與高風險防具預置車上隨時取用）。",
            ppeOn: ["mask", "gloves"],
            ppeNote: {
              mask: "已配戴醫用口罩，備妥高風險防具放手邊",
              gloves: "已備妥防割／防護手套，手電筒與無線電實測通電"
            },
            feedback: "你俐落戴上口罩手套、把車上背心頭盔挪到手邊，並實際按亮手電筒跟無線電測通聯。「對，點班表不要只打勾，要真的測試過。」老顧滿意點頭。",
            stats: { safety: 6, control: 5, team: 5, stress: -5 },
            flags: { checkedPPE: true, hasFlashlight: true },
            competency: "prep_ppe"
          },
          {
            id: "prep_dispatch",
            label: "呼叫勤指追問現場樓層與屋內細節，同步評估是否增派單位。",
            instructorHint: "正確（手冊 p.105、p.116：4S 事前評估與預先申請警力支援）。",
            feedback: "勤指中心很快回報：「四樓無電梯老舊公寓、屋內疑有廚房刀械、沒有通報列管紀錄；高剛警員已同步前往！」提前掌握風險又叫好警力，心裡踏實許多。",
            stats: { safety: 5, control: 12, team: 5, stress: -5 },
            flags: { calledPoliceEarly: true, hasIntel: true }
          },
          {
            id: "prep_brief",
            label: "趁出車前三十秒跟老顧、郝衝對好誰是主手、誰看退路。",
            instructorHint: "優良選項（手冊 p.25 TRM 事前簡報 Brief、p.110 接觸與掩護分工及 One Voice）。",
            feedback: "三個人很快講好分工，老顧順勢敲了下郝衝：「聽到沒，沒確認安全前不准自己當先鋒！」三個人一下就有默契了。",
            stats: { safety: 4, control: 5, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "prep_rush",
            label: "太太反鎖很緊急、早班剛點過器材，先出車路上再整理裝備。",
            instructorHint: "逼真陷阱（用「搶救人時間／早班剛點過」合理化跳過班前確認與叫警，屬手冊 p.32 正常化偏差與 p.226 案例三）。",
            endsPrepImmediately: true,
            feedback: "郝衝一聽立刻催油門衝出車庫！老顧眉頭深鎖：「想搶時間幫家屬沒錯，但最怕覺得『早班點過應該沒事』又不先叫警察——裝備沒測、警力沒叫，到現場很容易吃大虧！」",
            stats: { safety: -12, control: -10, team: -10, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "出門前太趕、沒實測工具也沒先請勤指叫警察；遇到疑似衝突案件，多花三十秒準備反而更省後面收拾的時間。"
          }
        ],
        volunteer: [
          {
            id: "prep_ppe",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c1_act_gear_table",
              sceneAlt: "凌晨車庫救護裝備整備工作台",
              bannerTitle: "車庫裝備實測台：確認基礎防護、隨身工具與高風險裝備分工",
              doneBanner: "協勤基礎裝備與照明通聯確認完成",
              completeBtnLabel: "完成裝備確認 →",
              defaultNote: "老顧點頭授權：「基礎防護跟手電筒你先幫測過，高風險防具點一下放我跟郝衝手邊就好。」",
              missNote: "點選檯面上口罩手套、照明工具、無線電或高風險防具確認分工。",
              items: [
                {
                  id: "vest",
                  title: "防穿刺戰術背心",
                  required: true,
                  x: 9, y: 38, w: 40, h: 52,
                  doneTag: "交警消",
                  note: "防穿刺背心優先配發給第一線警消（老顧與郝衝）備妥；協勤無防穿刺裝備絕不跨入熱區。"
                },
                {
                  id: "helmet",
                  title: "救助頭盔",
                  required: true,
                  x: 6, y: 27, w: 19, h: 32,
                  doneTag: "交警消",
                  note: "救助頭盔同樣由第一線警消優先配用，幫確認扣帶完好後遞放前座手邊。"
                },
                {
                  id: "masks",
                  title: "醫用口罩",
                  required: true,
                  x: 49, y: 42, w: 23, h: 25,
                  doneTag: "口罩已戴",
                  note: "先配戴好乾淨醫用口罩，做好個人基礎防護。"
                },
                {
                  id: "gloves",
                  title: "防護手套",
                  required: true,
                  x: 47, y: 62, w: 27, h: 32,
                  doneTag: "手套備妥",
                  note: "檢查合手尺寸的防護手套隨身攜帶，方便協助外圍與器材遞送。"
                },
                {
                  id: "radio",
                  title: "手持無線電",
                  required: true,
                  pressMode: "hold",
                  holdMs: 620,
                  glowEffect: "radio_rx",
                  sfx: "detectorBoot",
                  x: 70, y: 37, w: 22, h: 31,
                  doneTag: "通聯正常",
                  shortPressNote: "只輕點一下測不到發話——請按住無線電約 0.6 秒幫學長實測電量與頻道收訊！",
                  note: "「滋——頻道清晰！」獲老顧授權實測無線電收訊與電量正常後交回團隊。"
                },
                {
                  id: "flashlight",
                  title: "戰術 LED 手電筒",
                  required: true,
                  glowEffect: "beam",
                  sfx: "select",
                  x: 76, y: 65, w: 19, h: 26,
                  doneTag: "照明正常",
                  note: "「喀！」按下開關確認強光正常，等等在昏暗樓梯間守望才看得清死角。"
                },
                {
                  id: "bg_amb",
                  title: "車庫待命 119 救護車",
                  required: false,
                  x: 20, y: 2, w: 35, h: 33,
                  note: "車庫內救護車已發動待命，確認完桌上裝備馬上上車出發。"
                }
              ]
            },
            label: "「學長，我先把基礎防護跟隨身照明測過，高風險裝備留給你們。」",
            instructorHint: "正確（警消優先配發防穿刺背心頭盔；協勤戴口罩手套並測亮手電筒，手冊 p.7, p.116）。",
            ppeOn: ["mask", "gloves"],
            ppeNote: {
              mask: "已戴好醫用口罩",
              gloves: "已備妥防護手套，手電筒已按亮實測"
            },
            feedback: "老顧笑著點頭：「提醒得剛好！防穿刺背心跟頭盔我跟郝衝放手邊，你把口罩手套戴好、手電筒測亮——我們先確認現場安全，沒高風險裝備就別硬往裡擠。」",
            stats: { safety: 6, control: 5, team: 12, stress: -5 },
            flags: { checkedPPE: true, hasFlashlight: true },
            competency: "prep_ppe"
          },
          {
            id: "prep_dispatch",
            label: "「報案提到擔心傷人，要不要請勤指追問細節並先通知警方？」",
            instructorHint: "正確（主動提醒帶隊官落實 4S 事前評估與先警後救，手冊 p.105, p.116）。",
            feedback: "「差點忘了先問屋內狀況跟叫警！」老顧立刻無線電聯繫勤指中心，很快回傳：四樓無電梯老舊公寓、屋裡疑有刀械，高剛警員已經同步出發！",
            stats: { safety: 5, control: 12, team: 10, stress: -5 },
            flags: { calledPoliceEarly: true, hasIntel: true }
          },
          {
            id: "prep_brief",
            label: "「出車前我們先講好等等上樓的分工，也提醒郝衝別走太快？」",
            instructorHint: "優良選項（協勤主動提醒落實 TRM 事前簡報與隊形默契，手冊 p.25, p.110）。",
            feedback: "老顧點頭：「沒錯！真有明確危險全員先退回樓下；就算狀況降溫，前面我來談，你幫大家顧好退路跟周遭動靜，順便幫我盯住郝衝。」",
            stats: { safety: 4, control: 5, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "prep_rush",
            label: "「家屬反鎖在房裡很急，早班才剛交接點完，我們先發車路上戴？」",
            instructorHint: "逼真陷阱（以「家屬很急／交接剛點完」取代功能性檢查與叫警，屬手冊 p.7, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝順勢一腳油門開出車庫！老顧嘆口氣看你：「關心家屬是好事，但協勤最關鍵的是幫我們踩住急躁的煞車——早班點過不等於現在有電，沒先叫警力也容易被動。」",
            stats: { safety: -12, control: -10, team: -10, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "太急著出車、只靠交接表沒實測工具也沒先請警察支援；高風險案發車前多花半分鐘確認，到場才不會手忙腳亂。"
          }
        ]
      },
      next: "node2a_park"
    },

    // =========================================================================
    // 節點 2A：巷口停車（超逼真誘答：連錯誤項都關了警報器，考的是死巷與視線外撤離！）
    // =========================================================================
    node2a_park: {
      chapter: "節點 2A：抵達老舊公寓巷口",
      scene: "alley_arrival",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      text: "救護車轉進狹窄暗巷口，四樓鐵窗亮著白燈、飄來陣陣爭吵聲。開車的郝衝放慢車速問：「警報器我先調小聲了，巷子勉強進得去，要直接開到樓下還是停巷口外？」",
      roleChoices: {
        emt: [
          {
            label: "警報器全關，停巷口外車頭朝外，車上先掃一圈再下車。",
            instructorHint: "正確（手冊 p.68 高風險案停視線外並關警報器避刺激；參考教科書 p.77 避免需倒車之停放）。",
            ppeOn: ["vest"],
            ppeNote: { vest: "抵達暗巷聽見樓上爭吵，警消第一線先穿好防穿刺背心" },
            stats: { safety: 6, control: 10, team: 5, stress: -5 },
            flags: { safeParking: true },
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "老顧點頭並順手把防穿刺背心扣好：「穩！停視線外又車頭朝外，真要撤車一腳油門就能開走，不用在窄巷倒車。頭盔帶著，先掃過周圍再上樓。」"
            },
            next: "node2b_door"
          },
          {
            label: "警報器先關掉，慢慢停公寓樓下門口，急送搬擔架較近。",
            instructorHint: "逼真誘答（雖然關了警報器很細心，但把車開進窄巷正門口既暴露在屋內視線下，緊急撤離時也無法調頭需危險倒車，手冊 p.68；參考教科書 p.77）。",
            ppeOn: ["vest"],
            ppeNote: { vest: "警消下車前已穿好防穿刺背心" },
            stats: { safety: -10, control: -15, team: -5, stress: 12 },
            flags: { safeParking: false },
            mistake: "車直接開進暗巷停樓下，看似省搬運步數，但萬一屋裡出狀況想快撤會卡在巷子裡倒不了車；下次先停巷口外、車頭朝外。",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "車才剛停到大門口，四樓窗簾立刻被猛力拉開往下瞪！老顧邊套上防穿刺背心邊低聲提醒：「記得關警報很好，但高風險案別把車塞進窄巷門口，被看光動態又沒法倒車快撤！」"
            },
            next: "node2b_door"
          }
        ],
        volunteer: [
          {
            label: "「學長，叫郝衝關警報停巷口外、車頭朝外先觀察？」",
            instructorHint: "正確（主動提醒停於視線外、全關警報器且免倒車，手冊 p.68；參考教科書 p.77）。",
            ppeUnavailable: ["vest"],
            ppeNote: { vest: "車上 2 套防穿刺背心已優先配發第一線警消（無餘件：協勤嚴守外圍）" },
            stats: { safety: 6, control: 10, team: 10, stress: -5 },
            flags: { safeParking: true },
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "「好判斷！郝衝停巷口外、車頭朝外全關警報！」老顧和郝衝套上車上唯二兩套防穿刺背心後對你笑：「高風險案寧可多走幾步，也絕不把車開進死巷斷後路。」"
            },
            next: "node2b_door"
          },
          {
            label: "「關警報不會吵到，要不要停樓下門口較順搬擔架？」",
            instructorHint: "逼真誘答（出於搬運效率好意且想到關警報，但忽略暴力現場「停放視線外」與「免倒車撤離」兩大原則，手冊 p.68；參考教科書 p.77）。",
            ppeUnavailable: ["vest"],
            ppeNote: { vest: "車上 2 套防穿刺背心已優先配發第一線警消（無餘件：協勤嚴守外圍）" },
            stats: { safety: -10, control: -15, team: -5, stress: 12 },
            flags: { safeParking: false },
            mistake: "建議把車停進暗巷樓下雖然體貼搬擔架，但高風險案件會直接被樓上盯著又難快撤；下次提醒停在巷口外、車頭朝外最保險。",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "車燈剛掃過樓下，四樓鐵窗立刻傳來拍打怒吼！老顧邊套防穿刺背心邊說：「關警報有想到不錯，但這種案子別把車開進死巷正門口，撤離路線比少走幾步重要得多！」"
            },
            next: "node2b_door"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 2B：四樓門外（三選項全都有真實救人動機與接近字數）
    // =========================================================================
    node2b_door: {
      chapter: "節點 2B：四樓樓梯間鐵門外",
      scene: "apt_4f_door",
      speaker: "narrator",
      leftChar: "senior_armored",
      rightChar: "partner_eager",
      activeSide: "right",
      text: "樓梯間昏暗狹窄、堆滿鞋櫃雨傘。剛上四樓轉角，刺鼻酒味從門縫竄出，屋內「匡噹！」玻璃炸裂，男子怒吼：「誰敢敲門我就拿菜刀砍出去！」最前面的郝衝手已經抬起來了……",
      roleChoices: {
        emt: [
          {
            label: "扣住郝衝手臂，全員退回三樓以下等警並無線電回報。",
            instructorHint: "正確（手冊 p.107 停看聽聞感＋AOJ 能力意圖已現屬熱區，全員退守冷區 Staging 先警後救，手冊 p.113）。",
            ppeOn: ["helmet"],
            ppeNote: { helmet: "面對持械威脅退守冷區時已同步扣戴救助頭盔" },
            stats: { safety: 7, control: 12, team: 10, stress: -5 },
            flags: { stagedProperly: true },
            competency: "scene_staging",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "你果斷扣住郝衝帶全員退下三樓、順手扣緊救助頭盔並用無線電回報。老顧點頭：「對！進門前先停看聽聞，喊拿菜刀就是熱區，警察還沒進來前誰都不准硬上。」"
            },
            next: "node3_police"
          },
          {
            label: "拉開郝衝不敲門，自己貼門邊側牆先低聲隔門安撫。",
            instructorHint: "逼真誘答（懂得側身不敲門，但在無警力戒護且鐵門未上鎖下滯留持刀熱區門外，極易遭突襲，手冊 p.113）。",
            ppeOn: ["helmet"],
            ppeNote: { helmet: "退回冷區後補扣救助頭盔" },
            stats: { safety: -18, control: -10, team: -5, stress: 15 },
            mistake: "聽見屋裡喊拿刀還留在門外隔門安撫，萬一門突然被踹開根本閃不及；有明確持刀威脅時直接退回樓下等警察。",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "門鎖突然「喀噠」一聲轉動！老顧一把將你們推下三樓並示意戴上頭盔：「知道側身貼牆很好，但門沒反鎖、裡面喊拿菜刀，沒武裝留在門口喊話一樣會出事！」"
            },
            next: "node3_police"
          },
          {
            label: "擔心太太流血，站鐵門前敲門喊 119 確認屋內傷況。",
            instructorHint: "觸發 BE-1〈無武裝闖熱區〉：正對門面敲門＋無視持刀威脅違反先警後救（手冊 p.110–113）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "聽見裡面喊拿刀還正對鐵門敲門，門從裡面踹開根本沒地方躲；遇持械威脅一定要先退下樓等警方控制。",
            triggerBE: "be1_hotzone"
          }
        ],
        volunteer: [
          {
            label: "拉住郝衝輕喊老顧，屋裡說有菜刀，全員先退三樓等警。",
            instructorHint: "正確（明確威脅下全員退守冷區，協勤勇敢拉住同梯並提醒帶隊官，手冊 p.25, p.107, p.113）。",
            ppeUnavailable: ["helmet"],
            ppeNote: { helmet: "車上 2 頂救助頭盔已優先配發第一線警消（無餘件：協勤不入熱區）" },
            stats: { safety: 7, control: 12, team: 15, stress: -5 },
            flags: { stagedProperly: true },
            competency: "scene_staging",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "「拉得好！全員先退回三樓以下！」老顧邊扣上頭盔邊呼叫無線電，回頭拍拍你：「聽到拿刀不管是警消還是協勤，一律先退樓下等警察排除。」"
            },
            next: "node3_police"
          },
          {
            label: "攔住郝衝別敲門，貼樓梯側牆放輕語氣隔門安撫大哥。",
            instructorHint: "逼真誘答（懂得不敲門且語氣緩和，但無防穿刺裝備卻滯留持刀熱區門外喊話極度危險，手冊 p.113）。",
            ppeUnavailable: ["helmet"],
            ppeNote: { helmet: "車上 2 頂救助頭盔已優先配發第一線警消（無餘件：協勤不入熱區）" },
            stats: { safety: -18, control: -10, team: -5, stress: 15 },
            mistake: "裡面已經喊拿刀、你又沒穿防穿刺裝備，停在門外安撫太冒險；遇到明確持刀威脅直接跟學長退下樓等警察就好。",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "門把猛然往下壓了一聲！老顧立刻護著大家退到三樓：「裡面喊拿菜刀，尤其你身上沒防刺背心也沒頭盔，絕對不能留在門口喊話當箭靶！」"
            },
            next: "node3_police"
          },
          {
            label: "擔心太太已受傷，先幫忙敲鐵門喊 119 並從門縫探看。",
            instructorHint: "觸發 BE-1〈無武裝闖熱區〉：正對門面敲門＋無視持刀威脅（手冊 p.110–113）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "擔心太太傷勢很正常，但屋裡已經喊拿刀還站門前敲門探看非常危險；有刀械威脅時全員都要先退樓下等警察。",
            triggerBE: "be1_hotzone"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：警方到場與跨專業協調（三個選項全都很客氣或出於尊重，真正考團隊守望！）
    // =========================================================================
    node3_police: {
      chapter: "節點 3：高剛警員到場會合",
      scene: "apt_4f_door",
      speaker: "police",
      leftChar: "police_tense",
      rightChar: "patient_agitated",
      activeSide: "left",
      dynamicText: {
        emt: "高剛警員先進門確認菜刀已放回流理台、住戶目前空手。老顧先把頭盔拎在手上免得壓迫對方，但警員語氣強硬地唸道：「半夜喝酒摔東西，鄰居全被你吵醒！」住戶瞬間瞪眼握拳！",
        volunteer: "高剛警員確認菜刀已放回流理台、住戶空手，老顧先取下頭盔免得刺激對方。門外的你清楚看到警員口氣偏硬正在唸人，對方眼神轉兇、喘氣握拳！你怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "走近高剛警員旁低聲請託換我單獨聊，請他幫忙盯雙手。",
            instructorHint: "正確（手冊 p.110 One Voice、p.114 表達疑慮、p.116 案例；參考教科書 p.335「公開稱讚、私下告誡」）。",
            stats: { safety: 6, control: 15, team: 15, stress: -5 },
            competency: "trm_comm",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "高剛警員立刻會意收住口氣、退後半步低聲回你：「好，這邊交給你談，我幫你盯住他雙手跟廚房那頭。」"
            },
            next: "node4_tactical"
          },
          {
            label: "在門邊笑著當面替雙方緩頰，請警員先收一下口氣好好聊。",
            instructorHint: "逼真誘答（雖語氣笑著緩頰，但在個案面前當眾糾正員警仍會破壞跨專業互信，且多人插話刺激情緒，參考教科書 p.335）。",
            stats: { safety: -8, control: -15, team: -20, stress: 12 },
            flags: { politeTrap: true },
            mistake: "在住戶面前直接叫警員收口氣，會讓警察很尷尬、現場口徑也亂掉；想換手溝通時，靠過去低聲私下拜託最有效。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "高剛警員臉色一沉，住戶更是越罵越兇！老顧趕忙圓場並拉你小聲說：「給彼此留點面子，就算笑著在住戶面前糾正警察，場面只會更僵，有話走近他耳邊講就好。」"
            },
            next: "node4_tactical"
          },
          {
            label: "尊重警方正在初步盤查控制，先不打斷等問完再上前。",
            instructorHint: "逼真誘答（以『尊重執法流程』為由沉默旁觀，卻放任暴力情緒曲線升溫至危機邊緣，手冊 p.25, p.106–107）。",
            stats: { safety: -5, control: -18, team: -10, stress: 15 },
            mistake: "看見住戶已經握拳快爆走卻不好意思打斷警員，氣氛只會越吵越僵；發現快失控時，主動走過去低聲提議換手聊。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "對罵聲越拉越高，住戶差點往廚房跨過去！老顧連忙上前私下向警員換手，回頭提醒你：「看到他瞪眼握拳就是快炸了，這時候走過去低聲提議換我們聊，警察其實很樂意。」"
            },
            next: "node4_tactical"
          }
        ],
        volunteer: [
          {
            label: "先不開口插話，輕拉老顧衣角低聲提醒對方已握拳喘氣。",
            instructorHint: "正確（落實 TRM 守望反映風險給帶隊官，由專職領導統一協調警方，維持指揮鏈與門口警戒，手冊 p.25, p.114）。",
            stats: { safety: 6, control: 12, team: 18, stress: -5 },
            competency: "trm_comm",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "老顧一聽就懂，立刻上前私下向高剛警員協調換手由救護端單獨對話降溫，回頭朝你比了個讚：「這樣就對了！看到狀況立刻提醒我，又不搶話插嘴。」"
            },
            next: "node4_tactical"
          },
          {
            label: "跨進門邊語氣溫和勸住戶先深呼吸坐下，替現場打圓場。",
            instructorHint: "逼真誘答（雖然語氣極為溫和善意，但協勤越界進屋搶話會破壞 One Voice 且拉近自身至危險距離，手冊 p.110）。",
            stats: { safety: -15, control: -15, team: -15, stress: 15 },
            flags: { politeTrap: true },
            mistake: "想幫忙緩和氣氛很熱心，但協勤跨進門邊插話會打亂主手節奏、還把自己送進危險距離；發現異狀輕拉老顧低聲說就好。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "住戶立刻轉頭怒瞪你：「這裡怎麼又多一個人指手畫腳！」老顧趕緊拉你退回玄關外：「現場只能由一個人對住戶講話，口氣再溫和也別自己跨進去插話，先悄悄提醒我就好！」"
            },
            next: "node4_tactical"
          },
          {
            label: "覺得學長跟警員很有經驗，怕多嘴打亂先安靜守梯口。",
            instructorHint: "逼真誘答（出於尊重資深人員而保持沉默，卻違背手冊 p.24–25 公正文化與 TRM：任何層級看到安全警兆都應主動發聲提醒）。",
            stats: { safety: -5, control: -15, team: -12, stress: 12 },
            mistake: "看到對方握拳要爆走卻怕多嘴沒出聲；安全不分菜鳥老鳥，有看到死角或怪怪的訊號，低聲拉學長提醒就對了。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "屋裡火氣瞬間衝高，老顧急忙介入協調，事後低聲跟你說：「別因為自己是協勤就把觀察吞回去——前面的人一專心容易沒注意到旁邊，就是靠你多一雙眼睛開口提醒！」"
            },
            next: "node4_tactical"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 4：四樓客廳無標點實景巡檢 → 空間站位決策（零黃圈、全物件可點）
    // =========================================================================
    node4_tactical: {
      type: "scene_inspect",
      mapId: "apt4f",
      zoomTitle: "四樓玄關與客廳・空間配置圖",
      chapter: "節點 4：四樓客廳巡檢與站位",
      scene: "apt_livingroom",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "left",
      sceneInspect: {
        requiredCount: 2,
        controlBonus: 15,
        cutawayMode: "photo_cutaway",
        cutawayScene: "c1_act_apt4f_cutaway",
        cutawayAlt: "台灣四樓老舊公寓玄關與客廳 2.5D 立體建築剖面圖",
        inspectPrompt: "進門前實景掃視：點擊屋內各處物件找出 2 處隱藏風險",
        decidePrompt: "2.5D 四樓格局：點圖上 A／B／C 預覽站位，再由下方執行",
        ctaInspectDone: "進入 2.5D 格局・決定站位 →",
        ctaInstructorSkip: "教官跳至 2.5D 格局 →",
        backLabel: "← 回看客廳實景",
        sceneAlt: "四樓老舊公寓客廳實景",
        defaultNote: "直接點擊屋內茶几、房門、沙發、窗戶、門鎖或地面酒瓶，逐一確認現場環境。",
        missNote: "這處牆面與地板暫無異狀，再往茶几雜物堆、後方隔間門或出口邊緣看看。",
        cutawayZones: {
          safe: { x: 28, y: 47, w: 14, h: 20, zoneTitle: "玄關鐵門內側" },
          trapped: { x: 63, y: 39, w: 14, h: 22, zoneTitle: "客廳深處房門旁" },
          crossfire: { x: 47, y: 61, w: 16, h: 20, zoneTitle: "茶几與酒瓶前側" },
          door_guard: { x: 15, y: 39, w: 15, h: 22, zoneTitle: "門外樓梯間轉角" },
          enter_room: { x: 44, y: 52, w: 15, h: 20, zoneTitle: "客廳內茶几旁" },
          close_door: { x: 30, y: 34, w: 12, h: 22, zoneTitle: "玄關防盜門扇處" }
        },
        objects: [
          {
            id: "hz_table",
            title: "雜亂茶几與報紙堆",
            isAnomaly: true,
            x: 24, y: 55, w: 32, h: 27,
            pinX: 48, pinY: 63,
            note: "發現異常！報紙與杯子邊緣露出一截反光細長金屬物——茶几上疑似還藏著美工刀或尖銳物，手邊隨時抓得到！"
          },
          {
            id: "hz_darkroom",
            title: "後方半開昏暗房門",
            isAnomaly: true,
            x: 71, y: 24, w: 12, h: 33,
            pinX: 77, pinY: 40,
            note: "發現異常！走廊盡頭這扇房門半開且裡面全黑，看不清還有沒有家屬、犬隻或其他人會突然衝出，屬高風險視線死角。"
          },
          {
            id: "obj_bottles",
            title: "地上碎裂玻璃酒瓶",
            isAnomaly: false,
            x: 47, y: 69, w: 20, h: 26,
            note: "地上有碎掉的綠色酒瓶與酒水，走動要小心別踩滑割傷，也要留心對方彎腰撿玻璃。"
          },
          {
            id: "obj_frontdoor",
            title: "右側玄關鐵門與門鎖",
            isAnomaly: false,
            x: 84, y: 2, w: 16, h: 96,
            note: "老舊金屬防盜門目前敞開，門框偏窄且暗鎖容易帶上卡死，必須確保門扇維持暢通。"
          },
          {
            id: "obj_sofa",
            title: "深色舊皮沙發",
            isAnomaly: false,
            x: 37, y: 42, w: 30, h: 28,
            note: "舊皮沙發靠牆擺放，若繞進沙發內側就會被茶几夾住、背對門口。"
          },
          {
            id: "obj_window",
            title: "左側鋁窗與窗型冷氣",
            isAnomaly: false,
            x: 24, y: 14, w: 19, h: 27,
            note: "鋁窗加裝防盜鐵窗且緊閉，無法作為第二逃生出口，唯一退路就是右側玄關大門。"
          },
          {
            id: "obj_tv",
            title: "電視與電器矮櫃",
            isAnomaly: false,
            x: 16, y: 46, w: 13, h: 42,
            note: "老式液晶電視與遙控器，線材雜亂但暫無立即異常。"
          },
          {
            id: "obj_cabinet",
            title: "門邊矮鞋櫃",
            isAnomaly: false,
            x: 80, y: 46, w: 10, h: 39,
            note: "門邊矮櫃放著零星雜物，不擋主通道但後撤時別絆到。"
          }
        ]
      },
      dynamicText: {
        emt: "高剛警員退後半步示意你接手。進門前先看清客廳每個角落，確認潛在死角與桌面異狀後，再決定站位：",
        volunteer: "老顧跟警員在客廳外緣展開對話。幫大家把屋內死角先掃過一遍，再決定你這趟協勤要守在哪裡："
      },
      roleChoices: {
        emt: [
          {
            geomId: "safe",
            label: "隔茶几留 2–3 公尺、側身錯開警員，身後直通大門。",
            instructorHint: "正確（手冊 p.110–114：2–3 公尺動態距離、茶几緩衝、V/L 型避火線交叉、位於個案與出口間；參考教科書 p.336 側身重心置中）。",
            stats: { safety: 7, control: 12, team: 10, stress: -5 },
            flags: { goodPosition: true, exitClear: true },
            competency: "tactical_space",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "你側身站穩、隔著茶几留好距離，和警員斜角錯開不站正對面，身後大門完全暢通。「漂亮！有緩衝、不擋警員視線又守住退路。」老顧暗自點頭。"
            },
            next: "node5_defuse"
          },
          {
            geomId: "trapped",
            label: "繞過茶几進沙發內側靠近住戶，就近看清有無玻璃割傷。",
            instructorHint: "失誤（縮短反應距離且背對玄關出口與廚房死角，退路被住戶與茶几截斷，手冊 p.110–111）。",
            stats: { safety: -25, control: -12, team: -5, stress: 18 },
            flags: { goodPosition: false, exitClear: false },
            mistake: "為了看清割傷繞進沙發內側、背對大門，萬一對方突然翻臉會完全退不出去；記得永遠讓自己站在「病人跟大門之間」。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你剛繞進沙發內側，住戶戒備地逼近半步，回門口的動線瞬間被他跟茶几卡死！老顧低聲急喝：「千萬別背對出口！永遠讓自己站在『住戶與大門之間』！」"
            },
            next: "node5_defuse"
          },
          {
            geomId: "crossfire",
            label: "站客廳左側與對面警員呈一直線，前後呼應盯住他雙手。",
            instructorHint: "失誤（與警員呈 180° 陷入『火線交叉』！一旦警方動用辣椒水或警械極易誤傷隊友，應採 V/L 型，手冊 p.113–114；參考教科書 p.336）。",
            stats: { safety: -20, control: -10, team: -15, stress: 15 },
            flags: { goodPosition: false, exitClear: true },
            mistake: "跟警員一左一右站成 180 度一直線，萬一警察噴辣椒水或壓制會直接波及自己人；站成斜角錯開最安全。",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "高剛警員立刻比手勢示意你換位：「別站我正對面！這叫火線交叉，待會萬一我噴辣椒水或壓制會直接打到你，我們兩個要斜角錯開站！」"
            },
            next: "node5_defuse"
          }
        ],
        volunteer: [
          {
            geomId: "door_guard",
            label: "守玄關門外不進客廳，腳擋防盜門並盯梯間與屋內死角。",
            instructorHint: "正確（二級分工紅線：潛在風險下協勤嚴守門口警戒位不深入屋內、防門反鎖、180 度守望，手冊 p.110–111）。",
            stats: { safety: 7, control: 10, team: 15, stress: -5 },
            flags: { goodPosition: true, exitClear: true },
            competency: "tactical_space",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "你穩守敞開的門框外卡好門擋防反鎖，一邊留意樓梯間避免鄰居闖入，一邊盯著客廳茶几與臥室門。老顧回頭對你點頭——守住門口跟退路，就是協勤最關鍵的位置。"
            },
            next: "node5_defuse"
          },
          {
            geomId: "enter_room",
            label: "提急救包進茶几旁靠老顧近些，方便即時遞紗布止血帶。",
            instructorHint: "觸發 BE-2A〈越界涉險〉：未著防穿刺裝備卻因熱心遞器材踏入潛在暴力屋內紅區。",
            stats: { safety: -50, control: -15, team: -15, stress: 25 },
            mistake: "想幫忙遞器材很熱心，但沒穿防穿刺背心就擠進客廳內側只會讓住戶更壓迫、自己也無處躲；協勤守住玄關門口就最幫得上忙。",
            triggerBE: "be2a_cross_redline"
          },
          {
            geomId: "close_door",
            label: "站門內順手將鐵門輕帶上留縫，免得吵鬧引鄰居圍觀。",
            instructorHint: "觸發 BE-2B〈退路反鎖〉：老舊防盜門帶上即自動扣鎖，切斷全隊緊急撤離動線（手冊 p.111）。",
            stats: { safety: -50, control: -20, team: -15, stress: 25 },
            mistake: "顧及對方隱私很貼心，但老舊防盜門一帶上就容易反鎖斷掉整隊退路；真有鄰居圍觀改在門外請大家退開就好，門絕不關上。",
            triggerBE: "be2b_door_locked"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：屋內接觸與現場觀察
    // =========================================================================
    node5_defuse: {
      chapter: "節點 5：客廳接觸與現場觀察",
      scene: "apt_livingroom",
      speaker: "patient",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "四樓住戶抱胸退了一步，聲音尖銳低吼：「你們全部都把我當瘋子看對不對？叫警察來抓我幹嘛！我沒事，全部給我出去！」你注意到他餘光正飄向茶几右下角。你怎麼回應？",
        volunteer: "老顧正放慢語速跟住戶對話。守在門口的你猛然瞥見茶几右下角報紙底下露出一截推出刀片的美工刀，而背對茶几的郝衝正要往前遞紗布。你立刻怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "退半步留出空間，放軟語氣說不是來抓人，請他雙手放桌上。",
            instructorHint: "正確（完整落實手冊 p.108–109 DEFUSE：拉開距離、建立信任、同理確認需求並清楚設下安全界線）。",
            stats: { safety: 6, control: 18, team: 10, stress: -8 },
            flags: { defusedWell: true },
            competency: "crisis_response",
            response: {
              speaker: "patient",
              leftChar: "senior_calm",
              rightChar: "patient_agitated",
              activeSide: "right",
              text: "你主動退半步、掌心微開，住戶緊繃的肩膀明顯鬆了些，喘著氣回：「……我只是跟她吵架氣不過，手剛才好像真的劃到玻璃。」"
            },
            next: "node6_wheel"
          },
          {
            label: "「大哥深呼吸，你太太很擔心，配合量血壓沒事就走。」",
            instructorHint: "逼真誘答（語氣極溫和，但踩中兩個高頻盲點：① 主動提起正在爭吵的『太太』戳中刺激引信；② 未設安全界線就急著要求量血壓，手冊 p.108–109）。",
            stats: { safety: -12, control: -22, team: -5, stress: 18 },
            flags: { defusedWell: false },
            mistake: "想安撫對方卻提到剛剛吵架的導火線「太太」，反而直接點燃怒火；講話時聚焦在「來幫你確認有沒有受傷」並請對方手放看得到的地方就好。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "patient_agitated",
              activeSide: "left",
              text: "一聽到「太太」，住戶怒火瞬間又冒上來：「她就是要報警抓我！」老顧壓低聲拉你一把：「別提剛吵架的人，先聊他手有沒有受傷、請他把雙手放在看得見的地方。」"
            },
            next: "node6_wheel"
          },
          {
            label: "「你坐著別動，我過去十秒鐘把脈看一下手傷就收隊。」",
            instructorHint: "逼真誘答（看似退讓安撫，卻未經同意跨入兩公尺攻擊半徑並試圖肢體碰觸，極易誘發防衛攻擊，手冊 p.108, p.224）。",
            stats: { safety: -22, control: -18, team: -5, stress: 18 },
            flags: { defusedWell: false },
            mistake: "想趕快量完脈搏收隊而直接靠近碰觸，反而把激動的對方逼急；情緒還沒穩下來前，寧可隔著安全距離多聊兩句也別硬伸手。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你剛往前一步，住戶本能猛力揮手推開大吼「別碰我！」老顧沉聲叫停：「沒取得合作前千萬別急著靠上去碰他，十秒鐘就夠他反擊受傷了！」"
            },
            next: "node6_wheel"
          }
        ],
        volunteer: [
          {
            label: "不和住戶對話，大喊通報茶几有刀並讓出玄關退路。",
            instructorHint: "正確（參考教科書 p.334「大聲通報、回覆確認」＋維持 One Voice 與門口退路暢通）。",
            stats: { safety: 6, control: 15, team: 18, stress: -5 },
            flags: { spottedKnife: true, defusedWell: true },
            competency: "crisis_response",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "「收到！我看到刀了，救護組往後退！」高剛警員立刻覆誦拉開戒備，郝衝也應聲急煞退回門口。"
            },
            next: "node6_wheel"
          },
          {
            label: "怕喊出來反提醒對方抓刀，趁他分心繞過去先悄悄收刀。",
            instructorHint: "逼真誘答（怕刺激對方的想法很常見，但無防穿刺裝備擅自靠近紅區徒手收刀且未通知隊友風險極高，手冊 p.114）。",
            stats: { safety: -25, control: -18, team: -15, stress: 22 },
            flags: { spottedKnife: false, exitClear: false },
            mistake: "怕打草驚蛇而自己悄悄繞過去收刀，沒防具又離刀太近非常危險；發現武器立刻大聲告訴老顧跟警員，讓全隊一起拉開距離最安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你才剛靠近茶几，住戶立刻警覺伸手護住桌面！老顧一把把你拉回門外：「看到武器一定要大聲通報讓警察知道！自己摸過去搶只會變成第一個受傷的人！」"
            },
            next: "node6_wheel"
          },
          {
            label: "溫和開口問要不要喝溫水轉移注意，讓大家先穩住場面。",
            instructorHint: "逼真誘答（看似體貼轉移焦點，卻破壞 One Voice 單一窗口且讓現場沒人知道茶几上藏著打開的美工刀，手冊 p.110, p.114）。",
            stats: { safety: -14, control: -15, team: -15, stress: 16 },
            flags: { spottedKnife: false, politeTrap: true },
            mistake: "想問喝水轉移注意力很客氣，卻沒把「茶几有刀」講出來，害老顧跟警員繼續暴露在未知危險裡；看到刀一定要馬上大聲示警。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "住戶轉頭不耐煩吼了一句「不用！」，同時老顧猛然發現茶几邊的刀片反光，神色凝重：「門口的任務是守望跟即時通報危險，千萬別自己插話而漏報武器！」"
            },
            next: "node6_wheel"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 6：現代 119 現場無線電突發插播
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：119 現場無線電突發插播",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      text: "救護現場沒有「一次安全就永遠安全」。按下【接收現場突發訊號】，面對動態升溫的突發考驗——唯有守住底線，才能讓所有弟兄平安返隊。"
    },

    // -------------------------------------------------------------------------
    // 突發 A：桌邊異動驟起
    // -------------------------------------------------------------------------
    eventA_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：桌邊異動驟起",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】樓下鄰居急促按門鈴隔空大罵，情緒瞬間炸開！住戶猛然抓起茶几上的美工刀揮舞逼近：「全都給我滾出去！」",
        volunteer: "【現場突變！】樓下鄰居急按門鈴大罵，徹底點燃屋內怒火！門口的你眼見住戶猛然抓起茶几美工刀朝老顧和郝衝揮舞逼近！"
      },
      roleChoices: {
        emt: [
          {
            label: "高聲示警有刀，沿預留退路立刻撤出門外交由警員接手。",
            instructorHint: "正確（手冊 p.111 防禦與撤退優先於反擊、p.113 撤至冷區交武裝警力排除）。",
            checkExitAndGear: true,
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你果斷大喊撤退、沿著暢通玄關迅速拉出門外安全距離，高剛警員隨即獲得空間喝令放刀並控制現場，全員平安無傷！"
            },
            next: "ending_evaluation"
          },
          {
            label: "怕郝衝閃不及，從側後方上前扣住持刀手腕助警壓制。",
            instructorHint: "觸發 BE-3〈熱血反傷與血體液暴露〉（出於救隊友心切仍違背手冊 p.111 撤退優先於反擊與 p.224 案例二徒手架住反傷）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "想救同梯很熱血，但我們身上沒警械，徒手撲上去搶刀只會多添一位傷患；亮刀當下大喊並拉大家先撤門外交給警方。",
            triggerBE: "be3_barehand_knife"
          },
          {
            label: "舉起雙手掌心朝外穩站原地，沉聲喊大哥冷靜把刀放下。",
            instructorHint: "逼真誘答（看似標準降階姿勢，但對方已持刀逼近屬『危機階段』，停在原地不動光講話極易被揮砍，必須邊說邊立即後撤，手冊 p.106, p.110）。",
            stats: { safety: -28, control: -15, stress: 25 },
            mistake: "口頭安撫是還沒亮刀前用的；一旦亮出刀子揮舞就是立即威脅，站原地喊冷靜太危險，第一秒就要邊喊邊往門外撤。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "刀鋒幾乎掃過急救包背帶！幸好高剛警員喝阻、老顧把你扯出門外才驚險避開。「看到刀逼近不能站著講話，邊喊邊往門外退才來得及！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "大聲示警屋內有刀，牢牢拉開玄關大門側身讓道接應撤離。",
            instructorHint: "正確（協勤最佳掩護：不衝進紅區添亂，第一時間撐開撤離動線接應前線安全退至冷區，手冊 p.111, p.113）。",
            checkExitAndGear: true,
            stats: { safety: 7, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你迅速拉開門扇清空梯口，老顧與郝衝兩秒內就順利撤出門外，讓高剛警員毫無顧忌地控制現場！老顧鬆了口氣：「門外有你幫我們開路，大家才能全身而退！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "見郝衝躲不及，舉硬殼急救包衝進客廳擋開對方手臂。",
            instructorHint: "觸發 BE-3〈熱血反傷與血體液暴露〉（雖出於掩護同袍與拿急救包，但無防穿刺裝備主動衝向利器極易重傷且妨礙警力，手冊 p.111, p.224）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "拿急救包衝進客廳想幫隊友擋刀太冒險，沒防具只會添傷患還擋到警方；守在門口把大門撐到最開接應撤退才是最大幫忙。",
            triggerBE: "be3_barehand_knife"
          },
          {
            label: "站玄關門框中高聲向屋裡喊話安撫，替學長分散注意。",
            instructorHint: "逼真誘答（看似幫學長分神喊話，卻正好堵在狹窄玄關門口擋住屋內警消緊急後撤動線，手冊 p.111）。",
            stats: { safety: -22, control: -15, team: -15, stress: 22 },
            mistake: "急著幫忙喊話卻站死在窄門正中央，反而擋住老顧跟郝衝往外撤的通道；記得把門拉開、人側到門外旁邊讓道。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧跟郝衝往外撤時差點跟你撞在門框上，幸好警員及時喝阻對方！老顧喘著氣說：「危機爆發時門口第一鐵則就是『拉開門、閃邊讓路』，站門中間會塞死退路！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 B：房門驟開與關門施壓（掩護 Cover vs 掩蔽 Concealment）
    // -------------------------------------------------------------------------
    eventB_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：房門驟開與施壓",
      scene: "apt_livingroom",
      speaker: "family",
      leftChar: "family_anxious",
      rightChar: "patient_agitated",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】臥室門突然打開，太太哭著衝出拉住郝衝，樓梯間也有鄰居湊上前圍觀！住戶抓起厚玻璃菸灰缸對門口怒吼：「把大門關上，別讓鄰居看笑話！」",
        volunteer: "【現場突變！】臥室門突然撞開，太太崩潰往玄關跑出，走廊兩名鄰居同時湊近探頭！住戶舉起厚玻璃菸灰缸暴吼：「門口的把大門關起來，別讓鄰居看！」"
      },
      roleChoices: {
        emt: [
          {
            label: "大門維持全開，退到水泥門柱後方並請門外帶開鄰居太太。",
            instructorHint: "正確（手冊 p.69, p.111：絕不關門斷退路、找水泥牆等硬『掩護 Cover』、疏散圍觀與家屬）。",
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "玻璃菸灰缸重砸在厚實水泥門柱上碎裂，全員平安無恙，鄰居跟家屬也被迅速帶往樓下。老顧笑著比讚：「不關門又找對硬門柱擋著，漂亮！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看鄰居圍觀最刺激他，先把大門虛掩隔開視線再好好談。",
            instructorHint: "觸發 BE-5〈自斷後路〉（看似合理的移除刺激源做法，但虛掩帶門反鎖會讓全隊陷入密閉危局，應改於門外疏散鄰居，手冊 p.111）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "為了隔開鄰居視線把大門帶上，反而把全隊關進密閉空間；圍觀刺激改由門外請鄰居退下樓處理，大門絕對不能關。",
            triggerBE: "be5_shut_door"
          },
          {
            label: "大門維持全開，立刻閃進客廳塑膠折疊拉門與窗簾後躲避。",
            instructorHint: "逼真誘答（記得不關門，但誤將僅遮視線的『掩蔽 Concealment』當成能物理擋擊的『掩護 Cover』，手冊 p.69, p.111）。",
            stats: { safety: -20, control: -10, stress: 18 },
            mistake: "塑膠拉門跟窗簾只能遮住視線、擋不住飛砸過來的硬物；遇到砸東西要躲水泥牆或實心門柱後面才真的擋得住。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "厚玻璃菸灰缸直接砸穿薄拉門，碎片擦過手肘！老顧趕忙把你拉到水泥柱後：「窗簾跟薄拉門只能擋視線，根本擋不住東西砸過來！要躲水泥牆、門柱這種硬的才擋得住！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "大門維持全開，請圍觀鄰居退下三樓並護太太退水泥牆後。",
            instructorHint: "正確（守住不關門底線、管理圍觀者與隔離干擾源，並選用水泥牆作硬掩護 Cover，手冊 p.69, p.111）。",
            stats: { safety: 7, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你果斷請鄰居退下樓、又把太太護在厚實水泥轉角後方，大門全程暢通！菸灰缸砸空後高剛警員隨即控場，老顧比了個讚：「外圍控場跟找硬掩護太穩了！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看鄰居圍觀快惹怒他，從門外把鐵門虛掩隔開外頭視線。",
            instructorHint: "觸發 BE-5〈自斷後路〉（老舊防盜門帶上即可能扣鎖且封死屋內人員撤退路線，應疏散門外鄰居而非關門，手冊 p.111）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "從門外幫忙把鐵門帶上看似體貼，卻直接堵住屋內隊友的逃生口；改把圍觀鄰居請下樓就好，門一定要保持打開。",
            triggerBE: "be5_shut_door"
          },
          {
            label: "大門維持全開，趕緊拉受驚太太蹲躲到梯廳大紙箱與布簾後。",
            instructorHint: "逼真誘答（記得不關門也護了家屬，但紙箱布簾僅是『掩蔽 Concealment』擋不住飛砸重物，須退至水泥牆『掩護 Cover』，手冊 p.69, p.111）。",
            stats: { safety: -20, control: -10, stress: 18 },
            mistake: "紙箱跟布簾擋不住飛出來的玻璃重物；帶家屬閃避時記得躲到水泥樓梯牆轉角後面才安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "飛出來的玻璃砸扁了紙箱！老顧急忙拉你們進水泥樓梯牆後：「紙箱跟布簾只能擋視線，遇到砸東西一定要找水泥牆這種硬的才擋得住！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 C：狂冒冷汗與劇烈掙扎
    // -------------------------------------------------------------------------
    eventC_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：狂冒冷汗與劇烈掙扎",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】警方控場後，住戶突然全身冒冷汗、手抖、語無倫次並猛踢擔架。太太急著補一句：「他有糖尿病，今晚喝酒沒吃飯！」現在須送醫，你怎麼做？",
        volunteer: "【現場突變！】警方控場準備送醫，住戶突然冒冷汗、手狂抖並劇烈踢打擔架！太太在旁急喊：「他有糖尿病，今晚喝酒沒吃飯！」現場手忙腳亂，你怎麼協助？"
      },
      roleChoices: {
        emt: [
          {
            label: "戴防護現場先測血糖血氧，必要時仰躺綁床架並盯緊呼吸。",
            instructorHint: "正確（參考教科書 p.339 低血糖常表現為行為異常、p.337 告知理由＋仰臥面朝上＋綁床架非床欄；手冊 p.112 防體位性窒息）。",
            checkStandardPPE: true,
            stats: { safety: 7, control: 18, team: 15, stress: -8 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "一驗血糖竟然只有 42 mg/dL！狂躁背後藏著致命低血糖！團隊先確認氣道與意識評估補糖並預報急診，告知理由後僅於防自傷時仰躺綁床架、全程緊盯呼吸後送，沒被「酒醉」第一印象騙過去！"
            },
            next: "ending_evaluation"
          },
          {
            label: "掙扎太兇怕翻床，先面朝下壓穩固定帶到一樓再翻正面。",
            instructorHint: "觸發 BE-6〈體位性窒息危機〉（看似『先撤冷區再翻正』很有效率，但嚴禁面朝下趴姿約束運送，極易在搬運途中窒息猝死，手冊 p.112）。",
            stats: { safety: -20, control: -55, team: -20, stress: 30 },
            mistake: "為了省事讓人面朝下趴著抬下樓，非常容易半路窒息猝死；就算再急也一定要讓人仰躺面朝上並盯緊呼吸。",
            triggerBE: "be6_positional_asphyxia"
          },
          {
            label: "屋裡太暗又有玻璃，先綁擔架床欄抬下樓上車再測血糖。",
            instructorHint: "逼真誘答（看似考量照明與玻璃很有道理，但踩了兩個實務地雷：① 延誤致命低血糖即時處置；② 約束帶綁在活動床欄不穩且難快拆，手冊 p.112；參考教科書 p.337, p.339）。",
            stats: { safety: -18, control: -22, team: -10, stress: 18 },
            mistake: "兩個細節下次記牢：約束帶要綁在堅固的「床架」不能綁活動床欄；而且糖尿病又冒冷汗，安全後現場就要立刻驗血糖。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧立刻喊停重綁：「兩個關鍵眉角！第一，約束帶只能綁在堅固『床架』不能綁活動床欄；第二，糖尿病加狂冒冷汗很可能是致命低血糖，安全解除當下就要立刻先驗！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "遞出血糖機提醒先測血糖，提議仰躺綁床架由我盯呼吸。",
            instructorHint: "正確（協勤發揮守望相助與器材支援價值：提醒低血糖線索＋提醒仰臥綁床架與盯呼吸，手冊 p.112, p.114；參考教科書 p.337, p.339）。",
            checkStandardPPE: true,
            stats: { safety: 7, control: 18, team: 18, stress: -8 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "老顧接過血糖機一測只有 42 mg/dL，驚呼：「還好你把太太的話聽進去了！我來評估補糖並告知保護固定理由，授權你專責在頭側盯緊呼吸和血氧，有變化馬上喊我！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看他踢打太兇，建議先背銬面朝下固定搬上車再翻正面。",
            instructorHint: "觸發 BE-6〈體位性窒息危機〉（即便預計上車再翻正，面朝下趴姿約束搬運過程即可能造成窒息猝死，手冊 p.112, p.114）。",
            stats: { safety: -20, control: -55, team: -20, stress: 30 },
            mistake: "背銬趴著抬下樓很容易在樓梯間就窒息出事；看到有人要這樣抬，一定要開口提醒翻成仰躺並盯呼吸。",
            triggerBE: "be6_positional_asphyxia"
          },
          {
            label: "為爭取時間先將雙手綁床欄，提議上車亮處再驗血糖。",
            instructorHint: "逼真誘答（出於熱心分勞，但約束帶不可固定於活動床欄，且糖尿病冒冷汗應提醒現場即刻測血糖，參考教科書 p.337, p.339）。",
            stats: { safety: -18, control: -22, team: -10, stress: 18 },
            mistake: "熱心幫忙固定很棒，但約束帶要綁「床架」別綁活動床欄；聽到糖尿病加狂冒冷汗，馬上遞出血糖機提醒先測。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧立刻伸手解開重綁：「約束帶千萬不能綁在活動『床欄』，要綁在『床架』才能快拆又穩固！而且太太說有糖尿病又冒冷汗，現在安全了就要先測血糖！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 D：未拴犬隻與昏暗雜物梯
    // -------------------------------------------------------------------------
    eventD_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：未拴犬隻與昏暗梯間",
      scene: "apt_4f_door",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】半掩房門猛然撞開，一隻受驚沒拴繩的大狗狂吠撲進客廳！住戶不肯制止，全隊必須撤離——偏偏四樓樓梯間感應燈剛好熄滅，階梯邊全是鞋櫃雨傘！",
        volunteer: "【現場突變！】半掩房門突然撞開，一隻沒拴繩的大狗狂吠往門口猛衝！老顧喊大家撤離——這秒身後四樓樓梯間的感應燈突然熄滅，階梯旁堆滿鞋櫃雨傘！"
      },
      roleChoices: {
        emt: [
          {
            label: "面向狗用急救包擋開、退過門帶門阻隔，開手電筒下樓。",
            instructorHint: "正確（手冊 p.29 犬隻危害、p.110–111 以器材與門扇阻隔防禦、光源不足開照明防踩空雜物梯）。",
            stats: { safety: 7, control: 15, team: 16, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你沉著拿硬殼急救包隔開撲咬、退過門檻後反手帶門隔住大狗，手電筒照亮鞋櫃邊緣，全隊一步步平安退回三樓，請警方通知住戶把狗繫好！"
            },
            next: "ending_evaluation"
          },
          {
            label: "狗撲到眼前來不及開燈，背對快步先衝下三樓避開撲咬。",
            instructorHint: "觸發 BE-7〈摸黑踩空摔傷／犬咬危機〉（背對快跑會刺激犬隻追咬，且無照明衝進雜物樓梯極易踩空翻滾重傷，手冊 p.29, p.110–111）。",
            stats: { safety: -58, control: -20, stress: 30 },
            mistake: "背對大狗摸黑衝下雜物樓梯超容易踩空摔傷；面對狗用急救包和門板隔開，把手電筒開亮再一步步下樓。",
            triggerBE: "be7_dog_stairs"
          },
          {
            label: "靠厚手套趁狗沒站穩彎腰抓項圈拉住，掩護隊友先撤離。",
            instructorHint: "逼真誘答（看似靠厚手套掩護隊友很英勇，但受驚大型犬咬合力極強，絕不可徒手抓扯，應以器材／門扇阻隔撤離，手冊 p.29, p.111）。",
            stats: { safety: -24, control: -15, team: -10, stress: 20 },
            mistake: "一般工作手套擋不住受驚大型犬的咬力；下次直接用硬殼急救包跟門扇隔開就好，別伸手抓項圈。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "大狗猛然回頭低吼差點咬穿手套，所幸老顧拿急救包橫擋隔開！「一般手套擋不住大型犬咬力！用急救包跟門板隔開就好，千萬別伸手去抓牠！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "開手電筒照亮昏暗階梯與鞋櫃喊別跑，待學長退出帶門。",
            instructorHint: "正確（協勤最佳掩護：搶先照明雜物梯防隊友踩空，並配合帶門阻隔犬隻，手冊 p.29, p.110–111）。",
            stats: { safety: 7, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "手電筒光束瞬間照亮整段雜物階梯，老顧與郝衝拿急救包擋著狗穩步退出，你順手「砰」地帶門把狗隔在裡面！老顧大笑：「這盞燈跟這道門關得太神了！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "為幫學長清空樓梯空間，轉身快步先下三樓幫大家讓路。",
            instructorHint: "觸發 BE-7〈摸黑踩空摔傷／犬咬危機〉（雖出於讓路好意，但熄燈雜物梯摸黑快跑極易絆倒滾落重傷，手冊 p.110–111）。",
            stats: { safety: -58, control: -20, stress: 30 },
            mistake: "想幫學長讓路但熄燈後摸黑衝下雜物梯超危險；先按亮手電筒把鞋櫃跟階梯照清楚，再帶大家穩穩下樓。",
            triggerBE: "be7_dog_stairs"
          },
          {
            label: "養在屋裡的狗聽得懂安撫，在門邊蹲低伸手安撫拉住項圈。",
            instructorHint: "逼真誘答（平常對溫馴犬隻有效，但在主人情緒失控高壓現場犬隻會強烈護主攻擊陌生人，應以門扇阻隔撤離，手冊 p.29）。",
            stats: { safety: -24, control: -15, team: -10, stress: 20 },
            mistake: "平常溫馴的大狗在主人激動時會強烈護主咬陌生人；直接用門把狗隔開就好，別蹲下去伸手摸。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "大狗猛撲低吼險些咬上手腕，老顧趕緊用急救包推開拉你下樓：「主人情緒激動時狗會護主咬陌生人，千萬別伸手去摸，直接用門隔開最安全！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    }
  },

  badEndings: {
    be1_hotzone: {
      id: "be1_hotzone",
      stamp: "闖入熱區",
      title: "事故結局 BE-1：無武裝闖入熱區",
      scene: "apt_4f_door",
      summary: "你站到鐵門前敲門的瞬間，鐵門從內猛力被踹開撞中胸肩，屋內男子情緒失控揮舞菜刀衝出！狹窄昏暗的樓梯轉角毫無迴避距離，團隊陷入險境、隊員摔落階梯掛彩，任務被迫緊急中止。",
      vestNoteIfWorn: "（註：雖然事前穿了防穿刺背心與救助頭盔擋下部分撞擊，但人仍被撞摔樓梯掛彩——防具是最後保險，絕不是硬敲門的通行證！）",
      violatedRules: [
        "【動態二級分工紅線】出現明確暴力／持械威脅時，不論警消（EMT）或救護協勤（義消／志工），一律全員退守安全冷區等待警方排除。",
        "【《救護安全手冊》p.113 分段分區】有已知直接威脅處屬「熱區（Hot Zone）」，僅配備武裝之執法人員能先行進入，救護人員應於冷區 Staging 待命。",
        "【《救護安全手冊》p.110–111 門前站位】敲門前應執行「停看聽聞感」與 AOJ 判斷，絕不可正對門面站立。"
      ],
      justCulture: "「我知道你剛才是怕裡面太太已經流血、想快點幫人，這份熱心沒錯。但我們身上沒有警械，聽見裡面喊拿刀還站門前敲門，門一踹開根本閃不了——先退三樓等警察來，不是膽小，是讓大家都有命繼續救下一個人。」"
    },
    be2a_cross_redline: {
      id: "be2a_cross_redline",
      stamp: "越界涉險",
      title: "事故結局 BE-2A：協勤越界踏入紅區",
      scene: "apt_livingroom",
      summary: "未著防穿刺裝備的你提著急救包踏入狹窄客廳內側，突然多出的人影與近距離壓迫感徹底點燃住戶恐慌！對方猛然推翻茶几，碎玻璃四濺劃傷小腿與前臂，現場瞬間失控。",
      violatedRules: [
        "【二級分工安全紅線】在「潛在風險」暴力住宅現場，由警消（EMT）主導接觸，救護協勤（義消／志工）應嚴守玄關門口警戒位，絕不深入屋內。",
        "【裝備配賦底線】車上防穿刺背心與救助頭盔優先配發第一線警消，無防穿刺裝備之協勤人員更不可進入潛在衝突核心區。",
        "【《救護安全手冊》p.110 接觸與掩護】多人擠進狹窄空間會削弱掩護視角，並對躁動個案形成圍堵壓迫感。"
      ],
      justCulture: "「別自責，我知道你是想趕快把器材遞給我幫忙。但你身上沒有防穿刺背心，這間客廳又這麼擠，多一個人進來他反而更覺得被圍攻。你穩穩守在玄關幫我們顧門、盯死角，對全隊的幫助遠比擠進來大得多。」"
    },
    be2b_door_locked: {
      id: "be2b_door_locked",
      stamp: "退路反鎖",
      title: "事故結局 BE-2B：防盜門反鎖切斷退路",
      scene: "apt_livingroom",
      summary: "你出於好意想顧及住戶隱私、順手帶上玄關舊式防盜鐵門——「喀噠」一聲，老舊暗鎖自動彈扣！下一秒屋內氣氛突變，全隊回頭急尋出口卻卡在門鎖前動彈不得！",
      violatedRules: [
        "【《救護安全手冊》p.69、p.111 撤退動線】進入任何室內高風險現場前，必須確保至少一條暢通無阻的撤退路線（Egress Path），絕不可讓大門關上或反鎖。",
        "【《救護安全手冊》p.106 居安思危】「居」即評估居住環境之介入與撤離空間；門口警戒位最核心任務之一就是確實擋門防鎖死。"
      ],
      justCulture: "「怕吵到鄰居、顧對方隱私很體貼，我菜鳥時期也差點順手帶過一次門。但老舊公寓的暗鎖一帶上就很容易卡死，裡面一翻臉我們全變甕中捉鱉。下次用腳或門擋把門卡開，有鄰居探頭改在門外請他們退下去就好。」"
    },
    be3_barehand_knife: {
      id: "be3_barehand_knife",
      stamp: "熱血反傷",
      title: "事故結局 BE-3：徒手奪刀與血體液暴露危機",
      scene: "apt_livingroom",
      summary: "你衝上前試圖架住揮舞美工刀的住戶手臂——混亂推擠中，對方反手一劃割破袖口見血，同時遭指甲抓傷！高剛警員緊急壓制後，你被迫即刻後送急診並面臨血體液暴露風險評估。",
      noPpeExtra: "（額外提醒：前面漏戴了口罩或手套，遭抓傷見血後回醫院還得啟動血體液暴露通報與預防性投藥評估，真的得不償失！）",
      violatedRules: [
        "【《救護安全手冊》p.111 防禦與撤退優先於反擊】救護與協勤人員皆無武裝，面對持械攻擊絕不可主動近身奪刀或強行壓制，應立即撤離交由警方排除。",
        "【《救護安全手冊》p.104、p.110 最高指導原則】持刀時即便 6 公尺都不夠安全，能多遠就離多遠。",
        "【《救護安全手冊》p.224 案例二】貿然上前架住躁動個案，極易反遭抓傷見血並衍生血體液感染暴露風險。"
      ],
      justCulture: "「看到隊友快被砍、本能想衝上去救人，這份義氣我懂。但美工刀一劃就是動脈見血，我們徒手撲上去反而讓高剛警員投鼠忌器沒法動用警械。遇到亮刀大喊一聲、拉開門帶全部人往外撤，才是真的救了隊友！」"
    },
    be4_trapped: {
      id: "be4_trapped",
      stamp: "受困死角",
      title: "事故結局 BE-4：站位失誤導致退路受阻",
      scene: "apt_livingroom",
      summary: "美工刀亮出的瞬間你想立即撤退——卻因稍早在節點 4 深入沙發內側背對出口，逃生路線正好被茶几與持刀住戶完全封死！你倉皇攀撞傢俱躲避遭碎玻璃劃傷，幸賴警員介入才驚險脫身。",
      roleSummary: {
        emt: "美工刀亮出的瞬間你想立即撤退——卻因稍早深入沙發內側背對出口，逃生路線被茶几與持刀住戶完全封死！你倉皇躲避遭碎玻璃劃傷，幸賴警員介入才驚險脫身。",
        volunteer: "美工刀亮出的瞬間你想立刻後撤——卻因稍早違背門口守望分工、擅自踏進屋內彎腰靠近茶几收刀，加上未先測試手電筒，動線被住戶與茶几截斷而受困險象環生！"
      },
      violatedRules: [
        "【《救護安全手冊》p.110–111 退路想定】撤退必須在進屋前就規劃完成；永遠讓自己站在「個案與安全出口之間」。",
        "【前因後果連結】安全是環環相扣的：前期站位掉以輕心，突發危機時即使想撤也無路可退。"
      ],
      justCulture: "「剛才你亮刀當下想撤退，反應本身完全正確——壞就壞在前面為了看傷口走進沙發內側，把大門留到他身後。以後進陌生屋子養成一個習慣：每跨一步先瞄一眼大門，問自己『現在出事我兩秒退得出去嗎？』」"
    },
    be5_shut_door: {
      id: "be5_shut_door",
      stamp: "自斷後路",
      title: "事故結局 BE-5：順從關門陷入密閉危局",
      scene: "apt_livingroom",
      summary: "順從住戶怒吼帶上玄關大門後，狹窄客廳瞬間成為無處可逃的密閉空間！飛砸而來的重物與情緒崩潰的家屬擠成一團，外援無法第一時間進入，隊員於混亂中遭砸傷肩頸。",
      violatedRules: [
        "【《救護安全手冊》p.111 撤退路線底線】絕對不可為了迎合情緒激動者而主動關閉出口門扇。",
        "【《救護安全手冊》p.109 DEFUSE 設下界線】同理對方不想被鄰居圍觀的感受，但「大門保持開啟確保安全」是不可退讓的底線，應改採門外疏散鄰居解決。"
      ],
      justCulture: "「對方吼著叫你關門時壓力真的超大，想順著他讓他冷靜下來很正常。但你可以答應他『我叫外面鄰居全部退下樓』，就是絕不能把大門關上——我們自己的退路，不管誰吼都不能讓步。」"
    },
    be6_positional_asphyxia: {
      id: "be6_positional_asphyxia",
      stamp: "窒息危機",
      title: "事故結局 BE-6：趴姿約束引發體位性窒息危機",
      scene: "apt_livingroom",
      summary: "將掙扎的住戶以背銬面朝下趴姿固定於擔架上匆忙抬下樓後，才走到二樓，原本劇烈掙扎的病人突然安靜不動、呼吸變得淺快微弱——陷入嚴重的體位性窒息與低血糖休克危機！",
      violatedRules: [
        "【《救護安全手冊》p.112 約束安全底線】被約束病人具高猝死風險，嚴禁以面朝下（趴姿）或妨礙呼吸道方式約束；病人「突然停止掙扎、淺快費力呼吸」是危及生命的警訊！",
        "【參考教科書 p.337、p.339】約束須採仰臥面朝上、約束帶固定於床架非床欄並持續監測呼吸；且不可落入定錨偏誤而忽略低血糖、顱內出血等生理急症。"
      ],
      justCulture: "「病人猛踢又滿身酒味，當下只想著趕快壓穩抬上車，太容易被第一印象騙過去。記住這兩條保命線：第一，人絕不能趴著綁、突然安靜不動往往不是乖了而是缺氧；第二，聽到糖尿病加冒冷汗，馬上先驗血糖！」"
    },
    be7_dog_stairs: {
      id: "be7_dog_stairs",
      stamp: "摸黑踩空",
      title: "事故結局 BE-7：背對犬隻與昏暗雜物梯踩空摔傷",
      scene: "apt_4f_door",
      summary: "轉身背對撲出的大型犬、憑記憶衝進熄燈又堆滿鞋櫃的四樓老舊樓梯間——奔跑動作激發犬隻追逐本能，更慘的是腳踝被陰暗處的雨傘桶絆倒，直接從磨石子階梯滾落扭傷骨折！",
      violatedRules: [
        "【《救護安全手冊》p.29、p.110–111】老舊公寓昏暗雜物梯與屋內犬隻均屬常見危害；光源不足應立即開啟手電筒照明、放慢腳步確認動線。",
        "【防禦撤離原則】面對未拴犬隻切忌轉身狂奔，應以急救包、硬物或門扇橫向阻隔防咬，冷靜一步步後撤至安全冷區。"
      ],
      justCulture: "「大狗衝出來又剛好停燈，誰都會嚇一跳想快跑。但分隊裡超多學長扭傷骨折，都是撤退時在暗梯踢到鞋櫃雨傘桶。以後上樓就順手記住雜物堆在哪，遇狗拿急救包跟門擋著、手電筒開亮慢慢下，穩穩的反而退更快。」"
    }
  }
};
