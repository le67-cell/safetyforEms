/**
 * 活著返隊｜All Buddies Come Back Home! — 第三卷劇本：《雨夜路口：車道上的紅藍燈》
 * =========================================================================
 * 【設計基準與官方教材依據】
 * 1. 主題：台灣平面省道／市區主幹道雨夜車禍救護，演練相對路權過紅燈、高能見度反光裝備、
 *    上游 50 公尺佈錐、15°–45° 向左斜停阻擋（Block Left）、遠離兩車間「斷腿區」、
 *    車組派遣與跨專業協作（轄區急診室護理師「林芝薇」初登場並鋪陳急診結緣）。
 * 2. 官方依據：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      p.7（班前功能測試）、p.11（反光背心與安全帶、權限內執行）、p.25（TRM 事前簡報與守望）、
 *      p.32（正常化偏差）、p.40–41（人路車三角、隧道視覺、相對路權）、p.42–43（標線 10 公尺線段）、
 *      p.52–54（紅燈逐段停煞、按鳴喇叭、前傾左右探頭、慢車道 <=40km/h）、
 *      p.56（5D 駕駛人、雨夜盲彎、油漬散落物）、p.57–60（上下游、斷腿區、TIMA 四分區、15°–45° 向左斜停與 10 公尺緩衝）、
 *      p.61（派遣消防車車組防漏油起火；速限 50–60 公里路段最上游交通錐距離 50 公尺）、p.68（現場掃視與緊急脫困）。
 *    - 參考教科書：創傷現場安全掃視、頸椎骨盆保護與閉圈交接。
 * 3. 嚴守感控寫實細節：林芝薇下班路過一律穿深色便服外套（絕不將醫院護師服穿出院外），
 *    套上救護車備用反光背心後切換立繪；院內護師服僅用於人物誌與院內場景。
 */
window.CASE_03 = {
  id: "case03_rainy_road",
  volumeTag: "第三卷",
  shortTitle: "雨夜路口",
  themeBadge: "雨夜車禍・道路救護",
  title: "第三卷・雨夜路口：車道上的紅藍燈",
  subtitle: "凌晨豪雨平面雙線道車禍｜現場防護與跨專業協作演練",
  summary: "凌晨 02:15 傾盆大雨，平面主幹道彎道路口傳出汽機車擦撞，昏暗濕滑的車流正不斷逼近事故現場……",
  tacticalMapId: "road2lane",
  tacticalZoomTitle: "雨夜平面雙線道（速限 60）・車輛停放與警戒配置圖",
  tacticalChoicePrefix: "配置",
  ppePanelLabel: "道路現場檢核（點擊看說明）",
  ppeSectionTitle: "道路現場檢核",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c3_ending_er_dawn",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 雨停天亮，急診廊道全員平安",
  startNode: "intro_rain",
  stationTrackNodes: ["intro_rain", "intro_dispatch", "intro_senior", "node1_prep"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 20 },
  initialFlags: {
    woreReflectiveVest: false,
    calledFireEngineBackup: false,
    didBrief: false,
    rushedPrep: false,
    defensiveIntersection: false,
    movedNurseToSafety: false,
    properConeDistance: false,
    fendOffProper: false,
    closedLoopNurse: false,
    juniorTrust: 0,
    heroShowoff: false,
    humanConeTrap: false
  },
  statLabels: {
    safety: "安全防護",
    control: "路權控管",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "reflective_vest",
      name: "反光背心與安全帶",
      shortName: "反光背心",
      tier: "highrisk",
      icon: "vest",
      desc: "行車全員繫好安全帶，下車前必穿高能見度反光背心（搭配口罩手套），提供後方來車足夠視距與反應時間（手冊 p.11, p.73–74）。"
    },
    {
      id: "fend_off",
      name: "上游斜停與緩衝區",
      shortName: "斜停防護",
      tier: "highrisk",
      icon: "ambulance",
      desc: "外側車道事故採上游 15°–45° 向左斜停，佔約 1.5 車道寬並預留 10 公尺（1 標線線段，雨天加長）緩衝區，嚴禁人員進入兩車間「斷腿區」（手冊 p.57–61）。"
    },
    {
      id: "upstream_cones",
      name: "上游 50m 交通錐與哨警",
      shortName: "上游錐警",
      tier: "standard",
      icon: "cone",
      desc: "最高速限超過 50 至 60 公里路段於事故上游至少 50 公尺處佈設漸變交通錐（50 以下為 30 公尺、雨夜加長），外側安全側面向來車警戒（手冊 p.58, p.61）。"
    },
    {
      id: "lane_clear",
      name: "車組警戒與車道淨空",
      shortName: "車道淨空",
      tier: "standard",
      icon: "shield",
      desc: "同步申請消防車車組防漏油與電動車熱失控起火，將未著反光裝備之熱心民眾與醫護移離車道，杜絕二次傷害（手冊 p.55–56, p.61, p.69–70）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 章〈安全文化與勤務準備〉（p.7, p.11）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 2 章〈團隊資源管理與情境感知〉（p.25, p.32）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 3 章〈救護車與道路安全〉（p.40–43, p.51–61）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 4 章〈新能源車輛與高能見度防護〉（p.69–70, p.73–74）",
    "參考教科書：創傷現場安全掃視、頸椎骨盆保護與閉圈交接"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_calm" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯 EMT", defaultSprite: "partner_eager" },
    police: { id: "police", name: "高剛警員", title: "轄區支援員警", defaultSprite: "police_tense" },
    nurse: { id: "nurse", name: "林芝薇", title: "轄區急診室護理師（下班路過）", defaultSprite: "c3_nurse_casual" },
    bystander: { id: "bystander", name: "撐傘路人", title: "現場熱心民眾／家屬", defaultSprite: "c3_bystander_umbrella" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導處置",
      summary: "擔任本趟第一線主手，負責行車安全、現場部署、創傷處置與跨單位協作。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "同層級協勤搭檔，負責現場觀察、動線協助、提醒安全盲點與團隊守望。"
    }
  ],

  chapters: [
    { id: "intro_rain", label: "序幕：凌晨 02:15 豪雨出勤" },
    { id: "node1_prep", label: "節點 1A：發車前出勤整備" },
    { id: "node1b_intersection", label: "節點 1B：雨夜紅燈路口" },
    { id: "node2_nurse_hotzone", label: "節點 2：抵達事故現場" },
    { id: "node3_cones_hazard", label: "節點 3：現場警戒與環境檢視" },
    { id: "node4_tactical", label: "節點 4：平面雙線道巡檢與配置" },
    { id: "node5_bystander_collab", label: "節點 5：現場人員協調與處置" },
    { id: "node6_wheel", label: "節點 6：119 現場無線電突發插播" }
  ],

  /**
   * 現代 119 無線電突發頻道定義（零劇透標籤，僅呈現臨場雨夜變數）
   */
  wheelEvents: [
    { id: "A", shortTitle: "盲彎快車", title: "突發狀況：彎道未減速來車", instructorLabel: "雨夜盲彎未減速休旅車逼近漸變區", tag: "彎道亮起刺眼遠光燈，車速完全沒慢下來", color: "#8f241f", targetNode: "c3_eventA_intro" },
    { id: "B", shortTitle: "撐傘闖入", title: "突發狀況：家屬橫越車道闖入", instructorLabel: "家屬撐深色傘橫越快車道走進作業區", tag: "對面車道衝出撐傘身影，往傷患這邊跑過來", color: "#7c4b1e", targetNode: "c3_eventB_intro" },
    { id: "C", shortTitle: "底盤起煙", title: "突發狀況：電動車底盤冒出白煙", instructorLabel: "電動機車電池熱失控白煙與路面油膜", tag: "倒地機車底盤嘶嘶響，冒出濃白煙", color: "#25495c", targetNode: "c3_eventC_intro" },
    { id: "D", shortTitle: "失控追撞", title: "突發狀況：失控來車撞飛交通錐", instructorLabel: "酒駕 5D 車輛撞飛上游交通錐衝向現場", tag: "遠處傳來刺耳煞車聲，橘色錐筒被撞飛起來", color: "#314a34", targetNode: "c3_eventD_intro" }
  ],

  competencies: [
    { id: "c3_prep_drive", plainLabel: "反光背心先穿好、過紅燈慢慢煞停看清楚", label: "高能見度反光裝備、安全帶與相對路權逐段停煞（<=20km/h）", ref: "手冊 p.11, p.40, p.51–53, p.73–74" },
    { id: "c3_nurse_safety", plainLabel: "熟人幫忙照樣先請退邊線、遞上反光背心", label: "跨專業安全指揮權與未著反光裝備人員移離車道紅線", ref: "手冊 p.11, p.59, p.73" },
    { id: "c3_cones_50m", plainLabel: "速限 60 上游拉足 50 公尺以上放交通錐", label: "TIMA 先期警示區與速限超過 50 至 60 公里路段上游 50m 佈錐規範", ref: "手冊 p.58, p.61" },
    { id: "c3_fend_off", plainLabel: "上游斜停留 10 公尺緩衝、絕不站兩車縫隙", label: "15°–45° 向左斜停（Block Left）、10m 緩衝區與外側安全警戒站位", ref: "手冊 p.57–61" },
    { id: "c3_crisis_evac", plainLabel: "車底冒煙或撞錐，果斷拉人往外側撤", label: "5D 駕駛人二次事故避險、新能源車熱失控即時撤退與車組水線協防", ref: "手冊 p.55–56, p.61, p.69–70" }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "馬路這趟先喊卡・幸好只是演練",
      comment: "老顧遞給你一條乾毛巾：「大馬路上的車速不會等你準備好。剛才想趕著救人、不想讓急診護理師淋雨我都懂，但二次追撞一秒就能帶走整組人——點回溯重新把路擋好再走一遍。」"
    },
    perfectEmt: {
      seal: "準時\n交班",
      title: "08:00 準時交班・雨夜這趟守得很穩",
      comment: "老顧看著雨停後的急診車道點點頭：「過紅燈肯煞停、斜停角度留夠緩衝、連熟識的急診護理師都先請退到邊線再配合——馬路案件能跑成這樣，以後出門我完全放心交給你帶。」"
    },
    perfectVolunteer: {
      seal: "準時\n交班",
      title: "08:00 準時交班・最放心的雨夜警戒哨",
      comment: "老顧拍拍你淋濕的雨衣肩膀：「今天大馬路能全員平安收隊，你那個外側警戒哨幫了大忙！全程臉朝來車、不站兩車縫隙、看到不對第一時間就吹哨提醒——這才是真正顧全隊的本事。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安交班・差一點就滿分",
      comment: "老顧喝了口熱咖啡：「人都平安送進急診就是最大的事！剛才路上那一個小細節稍微險了點，記起來下次大雨天早兩秒踩煞車，就更穩了。」"
    },
    nearMiss: {
      seal: "八字\n夠重",
      title: "雨夜驚險過關・下次別靠運氣",
      comment: "老顧拉張板凳坐你旁邊：「剛剛大馬路那幾個瞬間，雨刷都快刷不及我額頭的冷汗。還好最後沒撞上——趁記憶還熱把下面提醒順一遍，馬路上靠安全規矩不靠八字。」"
    }
  },

  /**
   * 隱藏默契彩蛋：全程守住安全紀律、先請林芝薇退到邊線並完成配合（卷三急診結緣伏筆，正式決定報名救護志工留待卷四高光！）
   */
  juniorEpilogue: {
    requiredFlags: ["movedNurseToSafety", "closedLoopNurse"],
    forbidFlag: "heroShowoff",
    requireZeroMistakes: true,
    codexHiddenTitle: "隱藏結緣：雨停破曉的熱豆漿",
    codexHiddenHint: "零失誤完成整趟雨夜勤務，並以安全紀律與急診護理師默契配合",
    speakerName: "林芝薇（急診室護理師）",
    avatarKey: "c3_nurse_casual",
    badge: "跨專業默契解鎖・急診結緣伏筆",
    text: "雨停後的急診車道外，穿著下班深色外套的林芝薇拎著巷口豆漿店的熱豆漿走出來遞給大家，笑得有點不好意思：「學長們辛苦了！今晚真的上了一課——在急診室久了以為衝上去止血最重要，沒想到外面馬路沒先把路擋好、沒穿反光背心，自己差點變成第二個傷患。以後送病人來我們急診值班，再跟你們多請教現場安全！」"
  },

  nearMissStamps: [
    {
      id: "nm_human_cone",
      flagKey: "humanConeTrap",
      seal: "人體\n交錐",
      stampName: "人體交通錐・差點上行車紀錄器",
      title: "人體交通錐・差點上行車紀錄器",
      codexHint: "佈錐距離不足 50 公尺或站位過靠車道白線，最後驚險沒出事",
      badgeNote: "速限 60 路段一秒就跑近 17 公尺！交通錐跟人一定要拉足距離、退到外側白線外，別用肉身考驗後方煞車！",
      comment: "老顧搖頭把反光指揮棒收回車廂：「剛才那一下你差點變成人體三角錐上行車紀錄器精選啦！還好後方來車有閃過，下次速限 60 的路記得多走幾步把錐拉到 50 公尺外，人一定站護欄外側。」"
    },
    {
      id: "nm_hero_showoff",
      flagKey: "heroShowoff",
      seal: "別再\n耍帥",
      stampName: "急診學妹認證・下次別再耍帥",
      title: "急診學妹認證・下次別再耍帥",
      codexHint: "想在急診護理師面前搶快接手，反被冷靜提醒先設防線",
      badgeNote: "在熟人面前越想表現可靠，越要先守住安全步驟——把整組人都留在安全線內，比自己搶快往前衝重要得多！",
      comment: "老顧憋著笑拍你肩膀：「想在急診學妹面前表現可靠我懂，但車都還沒斜停好就先跪進車道，結果反被人家拉住提醒！還好這趟平安收隊，下次記得穩住節奏比耍帥可靠多了。」"
    }
  ],

  nodes: {
    // =========================================================================
    // 序幕：凌晨 02:15 豪雨值班室 → 勤指派遣 → 上車對談（台灣分隊日常感）
    // =========================================================================
    intro_rain: {
      chapter: "序幕：凌晨 02:15 分隊車庫",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      silentStart: true,
      typewriter: true,
      text: "凌晨 02:15，車庫外大雨像用倒的一樣，值班室玻璃被雨打得劈啪響。老顧剛倒好一杯熱茶坐下，嘆了口氣：「這雨下成這樣，最怕待會鈴響跑大馬路。」",
      next: "intro_dispatch"
    },

    intro_dispatch: {
      chapter: "序幕：02:16 救護派遣",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      onEnterSfx: "dispatch",
      typewriter: true,
      text: "話才剛講完，廣播就響了——「分隊救護！省道彎道附近路口汽機車擦撞，機車騎士倒在外側車道，報案說有路過的急診護理師在幫忙壓傷口，請出勤。」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：發車前確認",
      scene: "station_night",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      typewriter: true,
      dynamicText: {
        emt: "郝衝抓起雨衣邊跑邊喊：「我們常送的那間急診護理師耶！雨那麼大她在路邊淋雨，快開過去接手！」老顧按住排檔桿看你：「{{playerName}}，越急越容易漏東西，發車前先把哪兩件事處理好？」",
        volunteer: "郝衝拉開車門催促：「急診護理師在淋雨幫壓傷口，我們趕快出發吧！」老顧回頭問同車協勤的你：「{{playerName}}，下雨天跑馬路車禍，發車前你會先提醒大家做好哪兩件事？」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1A：車庫雨夜整備與車組申請（4 選 2，每局洗牌）
    // =========================================================================
    node1_prep: {
      type: "prep",
      maxActions: 2,
      chapter: "節點 1A：發車前出勤整備",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      prepFinishNote: "（確認完畢，雨刷切到最快，救護車開進深夜大雨的主幹道。）",
      prepRemainNote: "（還可以再確認 1 項發車前準備。）",
      dynamicText: {
        emt: "大雨打在擋風玻璃上白茫茫一片，發車前你先處理哪【2 件事】？",
        volunteer: "鐵捲門升起、外頭豪雨傾盆，你會先提醒學長跟自己做好哪【2 件事】？"
      },
      rolePrepActions: {
        emt: [
          {
            id: "c3_prep_vest",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c3_act_road_gear_check",
              sceneAlt: "雨夜分隊車庫道路救護裝備實測工作台",
              bannerTitle: "雨夜道路裝備實測：逐項穿戴並通電實測警示器材",
              doneBanner: "全項雨夜道路防護、照明警戒與安全帶確認完成",
              completeBtnLabel: "完成道路裝備實測 →",
              defaultNote: "點選檯面上反光裝備、LED 警示工具、哨子、醫療防護與安全帶逐一確認作動正常。",
              missNote: "直接點擊檯面上的反光背心、LED 指揮棒、爆閃燈、警戒哨、手套口罩或安全帶扣實測。",
              items: [
                {
                  id: "hi_vis_vest",
                  title: "高能見度反光背心",
                  required: true,
                  x: 6, y: 54, w: 36, h: 36,
                  doneTag: "背心穿好",
                  note: "確認前後銀色反光條乾淨無反折，發車前直接套上——雨夜馬路上絕不裸身下車！"
                },
                {
                  id: "cones",
                  title: "反光交通錐",
                  required: false,
                  x: 48, y: 62, w: 25, h: 35,
                  note: "反光條清晰完好、收放順手，已置於救護車尾方便抵達時第一時間取用。"
                },
                {
                  id: "led_baton",
                  title: "LED 交通指揮棒",
                  required: true,
                  glowEffect: "red_led",
                  sfx: "select",
                  x: 42, y: 53, w: 18, h: 19,
                  doneTag: "紅光有電",
                  note: "按下開關確認紅光高亮與閃爍模式正常！大雨夜幕中夠亮才擋得住遠方車眼。"
                },
                {
                  id: "road_flare",
                  title: "圓盤式 LED 路面爆閃燈",
                  required: true,
                  glowEffect: "strobe",
                  sfx: "detectorBoot",
                  x: 54, y: 59, w: 10, h: 11,
                  doneTag: "爆閃正常",
                  note: "開啟爆閃燈實測——高頻琥珀紅光瞬間穿透雨霧，電量飽滿！"
                },
                {
                  id: "whistle",
                  title: "高音金屬警戒哨",
                  required: true,
                  sfx: "hazardFound",
                  x: 38, y: 74, w: 15, h: 17,
                  doneTag: "哨音清脆",
                  note: "「嗶！」輕試確認哨音穿透力強，能蓋過傾盆大雨與引擎聲即時示警撤離。"
                },
                {
                  id: "mask_gloves",
                  title: "醫療手套與醫用口罩",
                  required: true,
                  x: 69, y: 60, w: 24, h: 24,
                  doneTag: "防護備妥",
                  note: "配戴口罩並備妥合手檢診手套（同時多抓一雙等等到場遞給沒戴裝備的護理師）。"
                },
                {
                  id: "seatbelt",
                  title: "救護車三點式安全帶插扣",
                  required: true,
                  sfx: "equip",
                  x: 78, y: 82, w: 16, h: 15,
                  doneTag: "安全帶扣實",
                  note: "「喀噠！」確認插扣鎖緊無卡滯，雨夜出勤全車乘員上車一律先繫安全帶。"
                },
                {
                  id: "bg_amb",
                  title: "待命 119 救護車與暴雨街口",
                  required: false,
                  x: 20, y: 12, w: 35, h: 42,
                  note: "外頭豪雨能見度極差，先把檯面反光與警示裝備逐項實測完再上車出發。"
                }
              ]
            },
            label: "先把個人道路防護與車上警戒照明工具逐一檢查測試過。",
            instructorHint: "正確（手冊 p.7 功能性測試、p.11, p.73–74 全員繫安全帶並先穿好高能見度反光裝備與照明警示工具）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "全員繫好安全帶、發車前先穿好反光背心，並實際按亮指揮棒與爆閃燈" },
            feedback: "你先套上反光背心、戴好口罩手套並繫好安全帶，順手按了兩下指揮棒與爆閃燈確認有電。「點班表不要只打勾，要真的測試過！」老顧點頭：「待會停好車就能直接動。」",
            stats: { safety: 6, control: 8, team: 6, stress: -5 },
            flags: { woreReflectiveVest: true },
            competency: "c3_prep_drive"
          },
          {
            id: "c3_prep_engine",
            label: "請勤指同步評估加派警方與鄰近消防分隊，順便追問現場細節。",
            instructorHint: "正確（手冊 p.61：交通事故現場建議派遣救護車＋消防車車組，兼顧上游大型車阻擋與漏油起火水線防護）。",
            feedback: "勤指中心很快回報：「已加派轄區高剛警員跟消防車組前往上游警戒；報案人說擦撞汽車有漏油味、倒地電動機車也傳焦味！」先叫好支援踏實許多。",
            stats: { safety: 5, control: 12, team: 8, stress: -5 },
            flags: { calledFireEngineBackup: true }
          },
          {
            id: "c3_prep_brief",
            label: "發車前先跟老顧、郝衝對好下車順序與現場安全分工。",
            instructorHint: "優良選項（手冊 p.25 TRM 事前簡報 Brief，先講好下車前煞車規則與隊員分工）。",
            feedback: "三個人很快講好：「車沒停穩、防護沒確認前，誰都不准急著開門跳下車！」郝衝把手從門鎖收回來，三個人一下就有默契了。",
            stats: { safety: 4, control: 6, team: 14, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c3_prep_rush",
            label: "車上備品都齊，先發車趕去接手，邊開邊請學長分派裝備。",
            instructorHint: "逼真陷阱（以「怕病人失血／熟人淋雨」合理化發車前跳過穿戴與支援申請，屬手冊 p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門開出車庫！老顧眉頭一皺：「急著接手沒錯，但到大馬路才手忙腳亂找背心、也沒先叫消防車車組，等下誰幫我們擋後方快車？」",
            stats: { safety: -12, control: -10, team: -8, stress: 14 },
            flags: { rushedPrep: true },
            mistake: "發車前太趕、沒先穿好反光背心也沒請勤指加派警方與消防車車組；雨夜平面道路少那三十秒準備，到場反而更危險。"
          }
        ],
        volunteer: [
          {
            id: "c3_prep_vest",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c3_act_road_gear_check",
              sceneAlt: "雨夜分隊車庫道路救護裝備實測工作台",
              bannerTitle: "協勤道路裝備實測：確認反光背心、警示燈哨與安全帶",
              doneBanner: "協勤道路警戒防護與工具全數實測完成",
              completeBtnLabel: "完成道路裝備實測 →",
              defaultNote: "老顧點頭授權：「雨夜守望最重要就是讓來車看得見你，把背心、指揮棒、爆閃燈、哨子跟安全帶逐一測過！」",
              missNote: "直接點擊檯面上的反光背心、LED 指揮棒、爆閃燈、警戒哨、手套口罩或安全帶扣實測。",
              items: [
                {
                  id: "hi_vis_vest",
                  title: "高能見度反光背心",
                  required: true,
                  x: 6, y: 54, w: 36, h: 36,
                  doneTag: "背心穿好",
                  note: "先套上高能見度反光背心拉齊反光條，順手多抓一件放門口備給路邊熱心護理師。"
                },
                {
                  id: "cones",
                  title: "反光交通錐",
                  required: false,
                  x: 48, y: 62, w: 25, h: 35,
                  note: "確認車尾交通錐反光條完好，待會走外側白線即可快速佈設。"
                },
                {
                  id: "led_baton",
                  title: "LED 交通指揮棒",
                  required: true,
                  glowEffect: "red_led",
                  sfx: "select",
                  x: 42, y: 53, w: 18, h: 19,
                  doneTag: "紅光有電",
                  note: "按亮指揮棒確認紅光穿透雨夜無閃爍異常，守望引導車流時更醒目。"
                },
                {
                  id: "road_flare",
                  title: "圓盤式 LED 路面爆閃燈",
                  required: true,
                  glowEffect: "strobe",
                  sfx: "detectorBoot",
                  x: 54, y: 59, w: 10, h: 11,
                  doneTag: "爆閃正常",
                  note: "按開圓盤爆閃燈確認高頻警示光運作正常，放上游錐旁能提早抓到駕駛視線。"
                },
                {
                  id: "whistle",
                  title: "高音金屬警戒哨",
                  required: true,
                  sfx: "hazardFound",
                  x: 38, y: 74, w: 15, h: 17,
                  doneTag: "哨音清脆",
                  note: "「嗶！」確認哨音響亮掛好頸繩，發現失控來車第一時間就能吹長哨示警撤離！"
                },
                {
                  id: "mask_gloves",
                  title: "醫療手套與醫用口罩",
                  required: true,
                  x: 69, y: 60, w: 24, h: 24,
                  doneTag: "防護備妥",
                  note: "戴好口罩並備好合手檢診手套隨身攜帶。"
                },
                {
                  id: "seatbelt",
                  title: "救護車三點式安全帶插扣",
                  required: true,
                  sfx: "equip",
                  x: 78, y: 82, w: 16, h: 15,
                  doneTag: "安全帶扣實",
                  note: "「喀噠！」確認座位安全帶鎖扣正常，全車出發前一律繫妥。"
                },
                {
                  id: "bg_amb",
                  title: "待命 119 救護車與暴雨街口",
                  required: false,
                  x: 20, y: 12, w: 35, h: 42,
                  note: "外頭雨勢傾盆，測完這幾樣雨夜保命裝備馬上上車繫帶出發。"
                }
              ]
            },
            label: "「學長，我先把個人反光裝備跟警戒工具測過，大家繫上安全帶？」",
            instructorHint: "正確（協勤主動落實反光裝備、安全帶與警戒器材功能性測試，手冊 p.7, p.11, p.73–74）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "協勤已穿好反光背心與手套，哨子及指揮棒實際測試正常" },
            feedback: "老顧笑著點頭：「背心先穿好、指揮棒真的按過會亮！雨夜跑大馬路，這件背心就是大家最亮的保命符。」",
            stats: { safety: 6, control: 8, team: 12, stress: -5 },
            flags: { woreReflectiveVest: true },
            competency: "c3_prep_drive"
          },
          {
            id: "c3_prep_engine",
            label: "「雨這麼大又在幹道路口，要不要先請勤指加派警方跟消防車？」",
            instructorHint: "正確（主動提醒帶隊官啟動車組部署與警方交管，預防二次追撞與漏油起火，手冊 p.61）。",
            feedback: "老顧立刻抓起無線電：「提醒得剛剛好！」勤指很快加派高剛警員跟消防車組，順便回報現場有漏油與焦味。",
            stats: { safety: 5, control: 12, team: 10, stress: -5 },
            flags: { calledFireEngineBackup: true }
          },
          {
            id: "c3_prep_brief",
            label: "「出門前我們先講好到場分工跟示警暗號，省得雨聲太大聽不到？」",
            instructorHint: "優良選項（協勤主動確認外圍守望分工與閉圈哨音訊號，手冊 p.25）。",
            feedback: "老顧點頭：「好！等等你幫忙盯緊後方車流，有車沒減速吹短哨，真的要撞過來吹長哨大喊全員往外側撤！」",
            stats: { safety: 4, control: 6, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c3_prep_rush",
            label: "「急診護理師還在淋雨，車上裝備都在，先發車路上再分配？」",
            instructorHint: "逼真陷阱（以體貼熟人與搶快合理化跳過行前裝備穿戴與車組申請，手冊 p.32）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門開出車庫！老顧嘆口氣看你：「想趕快去幫忙我懂，但協勤最值錢的就是幫大家踩住煞車——沒穿反光背心就下車是大馬路第一大忌！」",
            stats: { safety: -12, control: -10, team: -8, stress: 14 },
            flags: { rushedPrep: true },
            mistake: "急著趕去幫現場護理師而沒先穿反光背心、也沒先請警消車組支援；上路前多花半分鐘整備才不會到場手忙腳亂。"
          }
        ]
      },
      next: "node1b_intersection"
    },

    // =========================================================================
    // 節點 1B：雨夜紅燈路口防禦駕駛（字數均衡＋頁碼對齊 p.51–53）
    // =========================================================================
    node1b_intersection: {
      chapter: "節點 1B：雨夜紅燈路口",
      scene: "c3_rainy_road_crash",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      dynamicText: {
        emt: "離現場剩兩個路口，前面剛好轉紅燈。左邊圍牆加一台大貨車把橫向視線完全擋死，看出去暫時沒車影。郝衝腳懸在油門上問：「快到了，這個路口直接過嗎？」",
        volunteer: "離現場只剩兩個路口，前面亮紅燈，左邊一台大貨車把橫向車道整個擋住。郝衝開著警鳴器準備滑過去，你坐副駕側明顯看出去左邊一片死角！你怎麼開口？"
      },
      roleChoices: {
        emt: [
          {
            label: "放慢速度，每個車道先煞停按喇叭、探頭看清沒車再過。",
            instructorHint: "正確（手冊 p.40, p.51–53 相對路權與紅燈直行「逐段停煞、按鳴喇叭、身體前傾、左右探頭」並低於 20km/h）。",
            stats: { safety: 6, control: 12, team: 8, stress: -5 },
            flags: { defensiveIntersection: true },
            competency: "c3_prep_drive",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛把車速壓到快停住、補按兩聲短喇叭探頭一看，一台沒開大燈的外送機車剛好從貨車車頭刷過去！郝衝手心冒汗：「夭壽……還好有煞住看一眼，不然直接撞上了！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "主線停滿車，先切右邊慢車道開時速 55 繞過路口比較快。",
            instructorHint: "逼真誘答（手冊 p.53：慢車道易有違停與行人衝出，行駛速度不得超過 40km/h，遇斑馬線仍須停車再開）。",
            stats: { safety: -14, control: -10, team: -6, stress: 14 },
            mistake: "主線塞住改切慢車道開太快（超過時速 40），慢車道死角多又可能有撐傘行人竄出，過斑馬線還是得慢下來。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛切進慢車道，就有個撐黑傘的路人從公車後面踏上斑馬線！你猛踩煞車在兩公尺前險險停住，老顧臉色一沉：「慢車道死角最多、不能開超過時速 40，過路口寧願慢三秒！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "警報聲這麼大橫向應該會讓，收油門維持時速 40 滑過路口。",
            instructorHint: "觸發 BE-1〈紅燈盲點側向撞擊〉：救護車僅具「相對路權」而非絕對優先，未逐段停煞遭貨車盲點橫向來車猛撞（手冊 p.40, p.51–52）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "以為開了警報器就有絕對路權、沒先停看就闖紅燈；對方綠燈車可能聽不見或被貨車擋住視線，過紅燈永遠要能隨時煞停。",
            triggerBE: "c3_be1_intersection_crash"
          }
        ],
        volunteer: [
          {
            label: "「左邊貨車擋死視線了！先煞停按喇叭，右邊我幫你看！」",
            instructorHint: "正確（協勤主動協助克服靜態盲點，提醒駕駛落實相對路權「逐段停煞、按鳴喇叭」手冊 p.51–53）。",
            stats: { safety: 6, control: 12, team: 14, stress: -5 },
            flags: { defensiveIntersection: true },
            competency: "c3_prep_drive",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "郝衝一聽立刻煞停補按喇叭，下一秒一台沒開燈的機車就從大貨車前面刷過去！郝衝嚇得直拍方向盤：「真的還好你有講，剛才差半秒就撞上了！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "「右邊慢車道比較空，要不要切過去開快一點比較省時間？」",
            instructorHint: "逼真誘答（手冊 p.53：慢車道不得超過 40km/h 且行穿線易有視線死角行人）。",
            stats: { safety: -12, control: -10, team: -6, stress: 12 },
            mistake: "提醒切進慢車道搶快很容易碰到違停或斑馬線死角行人；行駛慢車道不可超過時速 40，遇路口仍須減速停看。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "剛切過去就差點碰到斑馬線上撐黑傘的路人，老顧急忙喊煞車：「慢車道死角最多、速度不能破 40，趕路也要記牢這條！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "「警報器開這麼大聲應該聽得到，收點油門順順滑過去吧？」",
            instructorHint: "觸發 BE-1〈紅燈盲點側向撞擊〉：誤認緊急車輛具絕對路權，未逐段停煞確認即闖紅燈（手冊 p.40, p.51–52）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車只有相對路權不是絕對路權，雨天關窗又被貨車擋住時橫向來車根本聽不見也看不到，過紅燈一定要一個車道一個車道煞停看清。",
            triggerBE: "c3_be1_intersection_crash"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 2：抵達事故現場（遞背心＋順手補手套落實感控）
    // =========================================================================
    node2_nurse_hotzone: {
      chapter: "節點 2：抵達事故現場",
      scene: "c3_rainy_road_crash",
      speaker: "nurse",
      leftChar: "c3_nurse_casual",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "急診常交班的護理師林芝薇剛下班路過，穿著深色便服外套、背對來車蹲在外側車道壓傷口。她抬頭揮手：「學長是我芝薇！他右大腿流血、左骨盆壓了會痛，快拿紗布給我！」",
        volunteer: "急診護理師林芝薇剛下班路過，穿著深色便服外套蹲在濕滑外側車道幫騎士止血，整個人背對後方車流。她抬頭朝救護車揮手要紗布，郝衝的手已經拉上門把……"
      },
      roleChoices: {
        emt: [
          {
            label: "先看後方沒車再下車，遞背心與手套請芝薇先退到白線外。",
            instructorHint: "正確（手冊 p.11, p.59, p.73 高能見度反光裝備與血體液感控：尊重醫護熱心但絕不放任未著背心人員背對來車留置車道熱區）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "已確認自身與林芝薇皆套上反光背心並補遞手套，先請人員退離無防護車道" },
            stats: { safety: 7, control: 12, team: 12, stress: -5 },
            flags: { movedNurseToSafety: true, juniorTrust: 1 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "芝薇愣了半秒，立刻站起套上反光背心並戴上你遞的乾淨手套：「拍謝太急著止血，忘了馬路穿深色外套根本隱形！我先退白線外幫你們盯他意識！」老顧點頭：「熟人一樣先退邊線。」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "怕她一直淋雨太危險，先叫她退開、自己搶先跪進去接手。",
            instructorHint: "逼真誘答（踩中「想保護學妹／搶快」陷阱：車與警戒線都還沒設穩就換自己跪進無防護車道，反而違背先設防線再進場原則）。",
            stats: { safety: -12, control: -10, team: -4, stress: 12 },
            flags: { heroShowoff: true },
            mistake: "想替急診學妹擋雨而自己搶先跪進車道，等於換成你暴露在來車死角裡；車沒停穩、錐沒擺好前，誰都別急著進車道。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇套上老顧遞來的反光背心和手套，反而拉住你手臂：「學長你幹嘛自己跪進來！車跟三角錐都還沒擺好，換你被撞更慘吧！」老顧也喊停：「先退回邊線把路擋好！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "趁車道有空檔先從駕駛側門提急救包靠過去，邊壓邊再找背心。",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未確認防禦視野開門且未穿反光背心進入雨夜行車道（手冊 p.11, p.59, p.73）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "沒穿反光背心又從車道側直接開門衝下去，在暴雨夜裡後方駕駛根本看不見黑影；一定要先穿背心、確認後方車流再從安全側下車。",
            triggerBE: "c3_be3_no_vest_lane"
          }
        ],
        volunteer: [
          {
            label: "「她穿深色外套背對來車，我拿背心手套從外側先引她退開！」",
            instructorHint: "正確（協勤即時提醒帶隊官未著反光裝備盲點，並從外側相對安全側遞上背心與手套引離熱區，手冊 p.11, p.25, p.73）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "協勤及時提醒並從外側安全側遞上反光背心與手套給林芝薇" },
            stats: { safety: 7, control: 10, team: 15, stress: -5 },
            flags: { movedNurseToSafety: true, juniorTrust: 1 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "老顧點頭同意，你從外側白線安全遞上反光背心跟手套，芝薇立刻穿上鬆口氣：「謝謝你提醒，剛下班穿深色外套蹲車道太危險了，我先退白線外等你們停穩！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "不好意思打斷護理師止血，先拿大雨傘走到她旁邊幫忙撐傘。",
            instructorHint: "逼真誘答（出於禮貌體貼未提醒風險，反而讓兩人同時暴露在無反光防護的車道盲區，且雨傘遮蔽後方視野）。",
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "覺得打斷急診護理師不禮貌而陪著撐傘，結果兩個人都背對車流、雨傘還擋住視線；安全紅線不分彼此，客氣提醒大家先退邊線最重要。",
            response: {
              speaker: "senior",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "後方來車差點掃過傘緣，老顧立刻吹哨把兩人都叫回白線外並遞上反光背心和手套：「幫忙是好事，但大黑傘跟深色外套在雨夜根本隱形，先退回安全線！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "看她淋雨快撐不住，趁空檔先從內側車道快步過去幫壓傷口。",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未著反光背心橫切進雨夜行車道（手冊 p.11, p.59, p.73）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "沒穿反光背心就衝進快車道幫壓傷口，雨夜能見度低極易遭來車撞擊；先穿好反光裝備並等防線設好再接近傷患。",
            triggerBE: "c3_be3_no_vest_lane"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：上游雨夜實景佈錐與行進動線選擇（#74 實景落點互動）
    // =========================================================================
    node3_cones_hazard: {
      type: "action_sim",
      chapter: "節點 3：上游雨夜佈錐與警戒距離",
      scene: "c3_act_cones_distance",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "這段省道速限 60 公里、上游是個雨霧彎道，擦撞汽車滲出五彩油膜、倒地電動機車也飄焦味！面向迎面來車，請直接點擊畫面中的左側外側白線沿線或行車道，決定漸變段交通錐要從哪裡起排：",
        volunteer: "這段省道速限 60 公里、上游是個雨霧彎道，老顧授權分工：「{{playerName}}，上游佈錐麻煩你幫忙盯！」同時你聞到油膜與電動機車焦味。面向迎面來車，請直接點擊畫面決定漸變段交通錐的起點："
      },
      actionSim: {
        mode: "spatial_place",
        sceneKey: "c3_act_cones_distance",
        sceneAlt: "台灣靠右行駛・面向迎面來車之左側外側白線與上游雨夜彎道透視實景",
        bannerTitle: "雨夜上游佈錐：直接點擊左側外側白線各段距離或行車道預覽漸變段角錐",
        submitLabel: "依此位置佈設交通錐 →",
        defaultNote: "台灣靠右行駛、面向來車時，事故外側車道與人行道位於雙黃線左側；點選左側白實線近中遠段或行車道預覽漸變段角錐落點。",
        missNote: "點選畫面中左側白色邊線近處、中段電桿旁、遠方彎道口或中央活車道，決定漸變段佈錐起點。",
        zones: [
          {
            id: "place_lane",
            placeId: "lane",
            title: "內側活車道與雙黃線旁路面",
            shortLabel: "活車道與雙黃線旁（無路緣掩護）",
            x: 53, y: 58, w: 42, h: 36,
            pinX: 67, pinY: 74,
            note: "預覽直接走進濕滑內側行車道與雙黃線旁擺放交通錐（路面無路緣遮蔽、緊貼逼近車流）。"
          },
          {
            id: "place_near_10m",
            placeId: "near_10m",
            title: "左側路緣近處（約 10 公尺內）",
            shortLabel: "左側路緣近處（約 10 公尺漸變）",
            x: 31, y: 78, w: 22, h: 20,
            pinX: 41, pinY: 82,
            coneTaper: [
              { x: 40, y: 78, scale: 0.78 },
              { x: 47, y: 83, scale: 0.88 },
              { x: 55, y: 88, scale: 0.97 },
              { x: 64, y: 94, scale: 1.06 }
            ],
            note: "預覽把漸變段交通錐集中在左側白線近處（距事故點約 10 公尺內），方便快速回頭處置傷患。"
          },
          {
            id: "place_mid_30m",
            placeId: "mid_30m",
            title: "左側白線中段電桿旁（約 30 公尺）",
            shortLabel: "左側中段電桿旁（約 30 公尺漸變）",
            x: 28, y: 62, w: 17, h: 16,
            pinX: 35, pinY: 66,
            coneTaper: [
              { x: 34, y: 63, scale: 0.56 },
              { x: 40, y: 69, scale: 0.68 },
              { x: 47, y: 76, scale: 0.82 },
              { x: 55, y: 84, scale: 0.94 },
              { x: 64, y: 92, scale: 1.06 }
            ],
            note: "預覽沿左側白實線推進到中段電桿附近（約 30 公尺處）起斜向切入車道排設漸變段交通錐。"
          },
          {
            id: "place_far_50m",
            placeId: "far_50m",
            isBest: true,
            title: "左側白線外緣・上游彎道口前（50 公尺以上）",
            shortLabel: "左側白線外緣・上游彎道口前（50m+ 漸變）",
            x: 28, y: 50, w: 14, h: 12,
            pinX: 34, pinY: 55,
            coneTaper: [
              { x: 34, y: 55, scale: 0.44 },
              { x: 39, y: 60, scale: 0.56 },
              { x: 45, y: 67, scale: 0.72 },
              { x: 53, y: 76, scale: 0.88 },
              { x: 64, y: 88, scale: 1.05 }
            ],
            note: "預覽緊貼左側外側白線、全程面向來車，從遠方彎道口前（50 公尺以上）起由外側斜向往內側分道線排開漸變段交通錐，並通報油膜焦味。"
          },
          {
            id: "obs_headlights",
            title: "遠方左側彎道口逼近之迎面來車大燈",
            x: 38, y: 47, w: 11, h: 9,
            note: "遠處雨霧彎道已有迎面來車沿雙黃線左側直駛而來，時速 60 一秒就前進快 17 公尺，濕滑路面煞車距離還會再拉長。"
          },
          {
            id: "obs_arcade",
            title: "左側濕滑人行道與店面騎樓",
            x: 2, y: 42, w: 26, h: 52,
            note: "左側有抬高路緣石與騎樓走廊，緊貼白線外緣且臉朝來車移動，一有異常隨時能往騎樓跨步閃避。"
          }
        ],
        outcomes: {
          emt: {
            far_50m: {
              ppeOn: ["upstream_cones"],
              ppeNote: { upstream_cones: "已沿左側外側白線面向來車推足 50 公尺以上至彎道口前排開漸變段角錐，並通報油膜焦味" },
              stats: { safety: 6, control: 14, team: 8, stress: -5 },
              flags: { properConeDistance: true },
              competency: "c3_cones_50m",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                textByFlag: {
                  flag: "calledFireEngineBackup",
                  whenTrue: "你沿左側外側白線面向來車、拉足 50 公尺以上到上游彎道口前，由外側斜向切入排開漸變段交通錐，並呼叫在途消防車組準備出水！芝薇點頭：「漸變錐排到彎道前，來車老早就減速切進內側車道了！」",
                  whenFalse: "你沿左側外側白線面向來車、拉足 50 公尺以上到上游彎道口前排開漸變段交通錐，立刻補呼叫勤指緊急加派消防車水線支援！老顧點頭：「出門忘了叫車組，現在發現油膜跟焦味馬上補叫很即時。」"
                },
                text: "你沿左側外側白線面向來車推足 50 公尺以上排開漸變段交通錐，並通報消防車組戒備漏油與焦味！"
              },
              next: "node4_tactical"
            },
            mid_30m: {
              ppeOn: ["upstream_cones"],
              ppeNote: { upstream_cones: "僅佈錐至中段電桿約 30 公尺，雨夜彎道前煞車緩衝不足，由老顧協助延伸至 50 公尺以上" },
              stats: { safety: -8, control: -10, team: -3, stress: 8 },
              flags: { humanConeTrap: true },
              mistake: "速限 60 路段遇傾盆大雨與彎道，30 公尺仍低於手冊建議 50 公尺以上基準；雨夜濕滑一定要一路推到彎道口前再斜向排開漸變段，才夠讓來車反應變道。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "一輛轎車轉出彎道看到錐子急煞差點打滑！老顧拍拍你肩膀一起補錐：「走外側面向來車觀念很好，但速限 60 加暴雨 30 公尺還不夠，至少推到 50 公尺以上的彎道口前再拉出漸變段才安全！」"
              },
              next: "node4_tactical"
            },
            near_10m: {
              stats: { safety: -14, control: -15, team: -4, stress: 13 },
              flags: { humanConeTrap: true },
              mistake: "速限 60 路段把交通錐擠在近處 10 公尺內，時速 60 一秒就跑快 17 公尺，後方來車看到錐子時早來不及煞停；務必拉足 50 公尺以上再排漸變段。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧指著前方彎道喊道：「時速 60 一秒就跑快 17 公尺，放 10 公尺等於看到就直接撞上來！貼著左側外側白線面向來車，馬上再往上游拉到 50 公尺外！」"
              },
              next: "node4_tactical"
            },
            lane: {
              stats: { safety: -60, control: -28, stress: 32 },
              mistake: "為了搶快直接走進濕滑內側行車道中央佈設交通錐，暴雨夜視線極差、無路緣緩衝極易遭上游快車撞擊；佈錐一律沿左側外側白線且全程面向來車。",
              triggerBE: "c3_be3_no_vest_lane"
            }
          },
          volunteer: {
            far_50m: {
              ppeOn: ["upstream_cones"],
              ppeNote: { upstream_cones: "協勤沿外側白線面向來車推進 50m+ 至彎道口前佈錐，並即時回報油膜焦味" },
              stats: { safety: 6, control: 14, team: 12, stress: -5 },
              flags: { properConeDistance: true },
              competency: "c3_cones_50m",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                textByFlag: {
                  flag: "calledFireEngineBackup",
                  whenTrue: "你貼著人行道白線外緣面向來車、拉足 50 公尺以上至彎道口前把錐子排開，老顧一聽你回報油膜焦味馬上通知在途消防車組備水線：「距離拉得很準、眼睛也沒離開車流，讚喔！」",
                  whenFalse: "你貼著人行道白線外緣面向來車、拉足 50 公尺以上至彎道口前把錐子排開，老顧一聽你回報油膜焦味立刻呼叫勤指緊急加派消防車水線支援：「還好你有發現，距離拉得非常標準！」"
                },
                text: "你貼著人行道白線外緣推足 50 公尺以上排開交通錐，老顧一聽回報立刻通報消防車組警戒！"
              },
              next: "node4_tactical"
            },
            mid_30m: {
              ppeOn: ["upstream_cones"],
              ppeNote: { upstream_cones: "協勤沿外側佈錐約 30 公尺，由老顧協助延伸至 50 公尺以上彎道前" },
              stats: { safety: -8, control: -10, team: -3, stress: 8 },
              flags: { humanConeTrap: true },
              mistake: "沿外側邊線移動很正確，但速限 60 加大雨路面煞車距離變長，30 公尺仍不夠緩衝，應延伸至 50 公尺以上的彎道口前。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "來車轉過彎急踩煞車水花四濺！老顧喊你一起再往上游推：「走白線外側很穩，但雨夜速限 60 放 30 公尺還是太短，多拉到 50 公尺彎道口前才擋得住！」"
              },
              next: "node4_tactical"
            },
            near_10m: {
              stats: { safety: -14, control: -14, team: -4, stress: 13 },
              flags: { humanConeTrap: true },
              mistake: "雨天視線差煞車距離反而更長，速限 60 路段交通錐絕不能只放車後 10 公尺，必須拉足 50 公尺以上給來車變道空間。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧指著前方彎道提醒：「雨天路滑煞車距離更長，速限超過 50 到 60 至少要拉 50 公尺以上到彎道前才來得及引導變道，我們貼邊線一起往上游拉遠！」"
              },
              next: "node4_tactical"
            },
            lane: {
              stats: { safety: -60, control: -28, stress: 32 },
              mistake: "直接走進雨夜行車道中央擺錐完全失去路緣緩衝與防禦視野；佈錐全程必須貼緊外側白線、臉朝來車，隨時能跨上人行道撤離。",
              triggerBE: "c3_be3_no_vest_lane"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 4：雨夜平面雙線道無標點實景巡檢 → 空間配置決策
    // =========================================================================
    node4_tactical: {
      type: "scene_inspect",
      mapId: "road2lane",
      zoomTitle: "雨夜平面雙線道（速限 60）・車輛停放與警戒配置圖",
      tacticalChoicePrefix: "配置",
      chapter: "節點 4：平面雙線道巡檢與配置",
      scene: "c3_rainy_road_crash",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      sceneInspect: {
        requiredCount: 2,
        controlBonus: 15,
        cutawayMode: "photo_cutaway",
        cutawayScene: "c3_act_road_25d_cutaway",
        cutawayAlt: "雨夜台灣平面雙線道路口 2.5D 立體俯視圖",
        inspectPrompt: "進場前實景掃視：點擊雨夜路面與車道各處確認現場風險",
        decidePrompt: "2.5D 雨夜路口：點圖上 A／B／C 預覽位置，再由下方執行",
        ctaInspectDone: "進入 2.5D 路口・決定位置 →",
        ctaInstructorSkip: "教官跳至 2.5D 路口 →",
        backLabel: "← 回看雨夜現場",
        sceneAlt: "雨夜平面雙線道車禍實景",
        defaultNote: "直接點擊倒地機車、路面反光、上游車流、路緣人行道、雙黃線或騎樓，確認現場風險。",
        missNote: "這處路況暫無異常，再往機車周圍濕滑路面或遠方上游車道仔細看看。",
        cutawayZones: {
          fend_left: { x: 34, y: 53, w: 18, h: 18, pinIcon: "ambulance", angle: -15, zoneTitle: "事故點上游斜切位置" },
          close_straight: { x: 50, y: 63, w: 16, h: 16, pinIcon: "ambulance", angle: 16, zoneTitle: "緊貼倒地機車旁" },
          downstream_park: { x: 77, y: 74, w: 18, h: 18, pinIcon: "ambulance", angle: 16, zoneTitle: "事故點下游路側" },
          sidewalk_watch: { x: 19, y: 70, w: 16, h: 18, zoneTitle: "上游外側人行道" },
          lane_wave: { x: 25, y: 44, w: 16, h: 18, zoneTitle: "上游活車道線內" },
          crush_zone_help: { x: 56, y: 69, w: 16, h: 18, zoneTitle: "機車後方車道處" }
        },
        objects: [
          {
            id: "hz_oil",
            title: "倒地機車旁五彩油膜反光",
            isAnomaly: true,
            x: 44, y: 72, w: 18, h: 22,
            pinX: 53, pinY: 82,
            note: "發現異常！積水柏油面上泛著大片五彩油膜反光，不只極易打滑，遇電氣火花或高溫更有瞬間起火閃燃風險！"
          },
          {
            id: "hz_oncoming",
            title: "上游活車道逼近大燈與無防護車流",
            isAnomaly: true,
            x: 11, y: 42, w: 22, h: 22,
            pinX: 21, pinY: 50,
            note: "發現異常！雨幕中上游來車大燈正高速直駛而來，能見度低且煞車距離拉長，若缺乏上游阻擋與緩衝空間極易引發二次追撞！"
          },
          {
            id: "obj_scooter",
            title: "倒地機車與散落車殼碎片",
            isAnomaly: false,
            x: 21, y: 58, w: 24, h: 29,
            note: "倒地機車與塑膠碎片佔據外側車道，走動處置時須留意銳利車殼並注意電池或油路異狀。"
          },
          {
            id: "obj_sidewalk",
            title: "外側路緣石與人行道",
            isAnomaly: false,
            x: 0, y: 54, w: 22, h: 44,
            note: "外側有抬高路緣石與人行道騎樓，與行車道明確區隔，是遇險撤離的明確方向。"
          },
          {
            id: "obj_yellowline",
            title: "中央雙黃分向線與對向車道",
            isAnomaly: false,
            x: 52, y: 58, w: 46, h: 24,
            note: "雙黃線對側為對向行車道，夜間雨勢視線差，作業與引導切勿跨入對向。"
          },
          {
            id: "obj_arcade",
            title: "右側騎樓與店面鐵捲門",
            isAnomaly: false,
            x: 54, y: 31, w: 44, h: 30,
            note: "對面深夜店面已拉下鐵捲門，視線陰暗，須提防突然穿越馬路的圍觀者或家屬。"
          },
          {
            id: "obj_trafficlight",
            title: "前方路口號誌與路燈",
            isAnomaly: false,
            x: 10, y: 6, w: 20, h: 35,
            note: "雨夜路燈被水霧折射，對後方駕駛而言反光條與上游車燈警示比一般號誌更醒目。"
          }
        ]
      },
      dynamicText: {
        emt: "雨勢不減，先看清事故現場路面與車流的風險，再決定救護車要停在車道哪個位置：",
        volunteer: "老顧準備把救護車開往上游擋車。先幫大家掃一遍現場路面與車流，再決定你警戒時要站在哪裡："
      },
      roleChoices: {
        emt: [
          {
            geomId: "fend_left",
            label: "停事故上游、車頭朝左斜切擋車，車尾朝外側留足緩衝。",
            instructorHint: "正確（手冊 p.57–61：外側車道事故採向左阻擋 Block Left，15°–45° 斜停佔約 1.5 車道寬引導車流、車尾朝外側安全區且留 10 公尺以上緩衝區）。",
            ppeOn: ["fend_off"],
            ppeNote: { fend_off: "已採上游向左斜停阻擋，車尾朝外側安全區並預留 10 公尺以上緩衝區" },
            stats: { safety: 7, control: 15, team: 10, stress: -5 },
            flags: { fendOffProper: true },
            competency: "c3_fend_off",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "車頭朝左斜切約 28 度，車側紅黃反光條在雨裡亮成一道斜牆，後車門開在外側安全區，前面也留出超過一段標線的緩衝距離！老顧點頭：「這角度標準。」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "downstream_park",
            label: "繞過事故車停到下游前面，擔架上車直接往前開去急診最順路。",
            instructorHint: "不當部署（停在事故下游使整片作業區完全失去上游車體阻擋防護，暴露在後方來車面前，手冊 p.58–61）。",
            stats: { safety: -16, control: -18, team: -6, stress: 15 },
            mistake: "把救護車停在事故車下游雖然出發順路，但上游少了大型車體幫忙擋車，全隊都直接暴露在來車面前。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛想往前繞過事故點，老顧立刻喊停叫你重喬：「停下游雖然好開走，但上游沒車體幫我們擋後方快車，整組人等於直接站在車道上挨撞——一定要停上游斜停擋著！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "close_straight",
            label: "直向貼近停在事故車後方 3 公尺，拿擔架最近又順便擋雨！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：直向停放不易傳達靜止狀態，且貼近 3 公尺在兩車間造出致命「斷腿區」（手冊 p.57–61）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車直停又緊貼事故車 3 公尺，人員在兩車縫隙拿器材就是站進「斷腿區」，一旦被後車推撞毫無閃避空間。",
            triggerBE: "c3_be2_crush_zone"
          }
        ],
        volunteer: [
          {
            geomId: "sidewalk_watch",
            label: "站上游外側人行道、全程面向來車，手拿指揮棒把哨子含嘴邊。",
            instructorHint: "正確（警戒哨必須位於護欄／路緣外側相對安全側、全程面向來車並保留一步撤離空間，手冊 p.58–61）。",
            ppeOn: ["fend_off"],
            ppeNote: { fend_off: "協勤警戒穩守上游外側人行道、全程面向來車" },
            stats: { safety: 7, control: 15, team: 14, stress: -5 },
            flags: { fendOffProper: true },
            competency: "c3_fend_off",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你退到人行道緣石外側站穩，舉起反光指揮棒引導車流往內側切，哨子含著、目光盯緊上游彎道。芝薇朝你點頭：「有你在上面幫忙盯車，底下安心多了！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "lane_wave",
            label: "跨進內側快車道白線裡舉指揮棒攔車，讓遠處駕駛早一點看到。",
            instructorHint: "危險站位（站進活車道肉身攔車極易遭 5D 分心或視線不良駕駛撞擊，屬「人體交通錐」高風險行為，手冊 p.55–56）。",
            stats: { safety: -18, control: -12, team: -8, stress: 16 },
            flags: { humanConeTrap: true },
            mistake: "為了讓駕駛早點看到而站進快車道中央揮棒，大雨中視線差極易被撞；警戒永遠站在路緣外側安全區，絕不肉身擋車。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧立刻大喊把你拉回人行道：「別拿身體去當交通錐！指揮棒跟斜停爆閃燈已經夠亮了，人一定要留在路緣外側，絕不能站進快車道！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "crush_zone_help",
            label: "站進救護車尾跟事故車中間的空隙，邊看來車邊順手遞器材！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：進入兩車間緩衝區／斷腿區（手冊 p.57–58：緩衝區內不得有任何人員或器材）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車跟事故車之間的緩衝空隙是致命的「斷腿區」，就算只是順手遞器材也絕不能站進去。",
            triggerBE: "c3_be2_crush_zone"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：現場人員協調與處置（平衡字數＋去掉刻板反派台詞）
    // =========================================================================
    node5_bystander_collab: {
      chapter: "節點 5：現場人員協調與處置",
      scene: "c3_rainy_road_crash",
      speaker: "bystander",
      leftChar: "c3_nurse_vest",
      rightChar: "c3_bystander_umbrella",
      activeSide: "right",
      dynamicText: {
        emt: "撐著大黑傘的路人湊到邊線催促：「一直淋雨會失溫啦，我幫你們扛去騎樓躲雨！」身旁穿好背心的芝薇壓低聲音對你說：「學長，他脈搏偏快、左骨盆壓下去很痛，不能直接拉！」",
        volunteer: "撐著大黑傘的路人湊近作業區喊「快一起抬去騎樓躲雨！」，黑傘差點擋住看車流的視線；外側的芝薇同時急著對你說：「他左骨盆壓痛很明顯、脈搏又快，千萬別讓人亂搬！」"
      },
      roleChoices: {
        emt: [
          {
            label: "道謝請他退騎樓幫忙擋人，和芝薇覆誦骨盆傷先固定。",
            instructorHint: "正確（穩住現場避免未固定搬運造成頸椎骨盆二次傷害，並與急診護理師執行閉圈溝通，手冊 p.7, p.25；參考教科書創傷固定原則）。",
            ppeOn: ["lane_clear"],
            ppeNote: { lane_clear: "已客氣請熱心民眾退回騎樓淨空作業區，並與急診護理師覆誦確認骨盆與頸椎保護" },
            stats: { safety: 6, control: 12, team: 15, stress: -5 },
            flags: { closedLoopNurse: true, juniorTrust: 2 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "路人聽你道謝又解釋會傷到骨盆，馬上退回騎樓幫忙勸退圍觀者；你回頭跟老顧、芝薇覆誦「懷疑骨盆傷、先固定再一起搬」，芝薇微笑：「跟你們搭起來節奏好穩。」"
            },
            next: "node6_wheel"
          },
          {
            label: "怕暴雨一直淋真的失溫，請熱心路人一起快手抬進騎樓。",
            instructorHint: "逼真誘答（以「怕失溫」妥協路人催促，卻讓未受訓路人徒手搬動疑似骨盆與脊椎受傷傷患，造成二次創傷）。",
            stats: { safety: -10, control: -14, team: -10, stress: 12 },
            mistake: "下雨怕失溫可以用防水布或加速固定上板，絕不能因為路人催促就未固定徒手硬搬疑似骨盆與脊椎受傷的騎士。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇跟老顧同時喊停：「先別硬拉！骨盆裂開一扯內出血更兇！」老顧邊披上防雨保暖布邊提醒：「民眾好心聽進去就好，但專業底線一定要守住！」"
            },
            next: "node6_wheel"
          },
          {
            label: "雨聲太大沒空解釋，連忙擺手叫路人先閃遠別擋著救護。",
            instructorHint: "不當溝通（高壓下口氣過衝易激怒善意民眾引發爭執、分散現場警戒注意力，參考教科書溝通原則）。",
            stats: { safety: -4, control: -10, team: -14, stress: 14 },
            mistake: "對熱心民眾直接兇回去只會吵起來分散警戒注意力；先說聲謝謝、請他退到騎樓幫忙擋圍觀人群反而更順手。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "路人臉色一沉差點當場吵起來，老顧急忙過去安撫把人請回騎樓：「人家也是好心想幫忙，語氣堅定但客氣請他退開就好，別讓現場多一個火藥桶。」"
            },
            next: "node6_wheel"
          }
        ],
        volunteer: [
          {
            label: "客氣把路人帶回騎樓外，再大聲幫學長覆誦芝薇說的骨盆痛。",
            instructorHint: "正確（協勤發揮外圍控場與閉圈傳遞功能，既淨空作業區視野又不打亂臨床分工，手冊 p.7, p.25）。",
            ppeOn: ["lane_clear"],
            ppeNote: { lane_clear: "協勤客氣帶離外圍撐傘民眾，並大聲覆誦急診護理師回報之骨盆痛狀況" },
            stats: { safety: 6, control: 12, team: 16, stress: -5 },
            flags: { closedLoopNurse: true, juniorTrust: 2 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "你三兩句就把熱心路人穩穩帶回騎樓，轉頭大聲向老顧覆誦「芝薇說左骨盆壓痛、脈搏偏快！」，老顧馬上回應收到！芝薇朝你比讚：「這樣分工超清楚！」"
            },
            next: "node6_wheel"
          },
          {
            label: "不好意思拒絕好意，讓路人站在你旁邊幫忙舉大黑傘擋雨。",
            instructorHint: "逼真誘答（人情客氣讓大黑傘直接擋住看向彎道上游來車的關鍵視線）。",
            stats: { safety: -12, control: -15, team: -6, stress: 12 },
            mistake: "讓路人在警戒位旁撐大黑傘，看似體貼卻把看向彎道來車的視線遮住一大半；婉拒請對方退回騎樓最安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "大黑傘一撐開直接把彎道方向遮掉一半，老顧馬上叫停把路人請去騎樓：「警戒位旁邊不能有東西擋視線，謝謝民眾好意請他回騎樓就好！」"
            },
            next: "node6_wheel"
          },
          {
            label: "順著路人的話對學長喊，雨太大了先把人抬進騎樓再處理。",
            instructorHint: "錯誤建議（未轉達護理師骨盆傷風險，反而催促在未固定狀態下移動疑似骨盆脊椎創傷傷患）。",
            stats: { safety: -12, control: -14, team: -10, stress: 12 },
            mistake: "護理師已經明確提醒左骨盆壓痛，沒先固定就急著抬進騎樓很容易加重內出血；協勤要幫主手傳達關鍵訊息、不被旁人催促帶著走。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇急忙搖頭：「先等等！他左骨盆壓下去超痛，沒固定直接抬進去內出血會更嚴重！」老顧邊蓋防水保暖布邊提醒你下次先把傷情講清楚。"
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
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      text: "馬路救護沒有「擺好錐就永遠安全」。按下【接收現場突發訊號】，面對大雨夜裡突然殺出來的狀況——把所有人平安帶回急診廊道。"
    },

    // --- 突發 A：盲彎未減速休旅車逼近 ---
    c3_eventA_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：彎道未減速來車",
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】上游盲彎閃出刺眼遠光燈，一台休旅車在雨中完全沒減速，車頭貼著交通錐邊緣直衝過來！大家正靠在車側準備上板，你怎麼處理？",
        volunteer: "【現場突變！】你在上游外側人行道清楚看見彎道衝出一台高速休旅車，完全沒減速跡象、貼著外側交通錐直逼作業區！你怎麼反應？"
      },
      roleChoices: {
        emt: [
          {
            label: "馬上喊停低頭動作，拉大家收進車身內側安全區並盯緊車頭。",
            instructorHint: "正確（遇高速逼近來車立即中斷低頭作業、確認全員無人越出車體庇護與邊線，隨時準備往外側撤離，手冊 p.58–61）。",
            stats: { safety: 7, control: 14, team: 12, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "police",
              scene: "c3_er_ambulance_bay",
              leftChar: "police_tense",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你一喊停，老顧、郝衝跟芝薇馬上收腳退到外側！斜停反光條加上高剛警員爆閃燈逼得休旅車在錐線前猛切內側驚險刷過，全員平安將傷患送達破曉急診廊道！"
            },
            next: "ending_evaluation"
          },
          {
            label: "為了讓它看清楚，自己跨出斜停車側外舉手電筒朝車頭狂揮！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：離開車體庇護主動跨入活車道攔截高速車流（手冊 p.55–56, p.59）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "看見來車不減速千萬別自己跨出車體防護外去肉身揮燈攔車；留在斜停安全側盯緊動向才保命。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "相信斜停救護車擋得住，低頭專心把最後兩條固定帶扣完再看。",
            instructorHint: "逼真誘答（過度依賴車體庇護而中斷情境感知，萬一來車失控推撞將毫無逃生反應時間，手冊 p.6, p.55–56）。",
            stats: { safety: -12, control: -14, team: -6, stress: 14 },
            mistake: "斜停救護車是防線不是無敵金鐘罩；聽見高速來車逼近一定要立刻抬頭停手、確認退路，不能埋頭繼續綁帶子。",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "休旅車急煞擦過錐頂刷過去，老顧一把拉你起來：「有快車衝過來別埋頭做事！救護車擋不住失控大車，隨時抬頭看清退路才不會出事！」幸好最後平安送抵急診廊道。"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "穩站人行道外側急吹短哨提醒，舉高指揮棒引導它往左切內側！",
            instructorHint: "正確（警戒位置堅守外側安全側、透過哨音與反光指揮棒示警引導，不跨進活車道，手冊 p.58–61）。",
            stats: { safety: 7, control: 14, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "急促哨音一響，底下所有人馬上抬頭戒備，指揮棒與斜停反光條成功引導休旅車切進內側！高剛警員隨即攔停，老顧在急診廊道朝你比讚：「那聲哨子吹得太準了！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "往前踏兩步跨進外側車道揮棒逼它減速，免得它撞上學長們！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：警戒人員不可跨入活車道以肉身攔車（手冊 p.55–56）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "想保護學長的心情很熱血，但跨進車道肉身攔車擋不住時速 60 以上的休旅車；站在人行道外側吹哨揮棒示警才是保全員之道。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "怕吹哨嚇到駕駛亂轉方向盤，先安靜揮手看它會不會自己切過去。",
            instructorHint: "逼真誘答（錯失提前吹哨預警讓作業區隊友爭取反應時間的黃金兩秒）。",
            stats: { safety: -12, control: -15, team: -8, stress: 14 },
            mistake: "哨子不是拿來嚇駕駛，是拿來第一時間警告作業區隊友抬頭避險的；該吹哨時絕不能猶豫。",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "休旅車擦著錐邊刷過去，底下的郝衝嚇出一身冷汗！送進急診廊道後老顧提醒：「哨音主要是叫我們抬頭看路的，看到沒減速的車第一時間用力吹下去就對了！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 B：家屬撐深色傘橫越快車道闖入作業區 ---
    c3_eventB_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：家屬橫越車道闖入",
      scene: "c3_rainy_road_crash",
      speaker: "bystander",
      leftChar: "c3_nurse_vest",
      rightChar: "c3_bystander_umbrella",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】騎士家屬趕到現場，竟然撐著大黑傘直接從對面快車道橫越馬路、邊哭邊往作業區衝！內側車道還有車燈逼近，你怎麼處理？",
        volunteer: "【現場突變！】剛趕來的家屬情緒激動，撐著大黑傘就要橫跨車道直接闖進現場撲向騎士，內側車道還有車正在開過來！你怎麼處理？"
      },
      roleChoices: {
        emt: [
          {
            label: "大喊請高剛警員跟協勤從外側帶回安撫，自己顧好傷患別被拉扯。",
            instructorHint: "正確（落實分工：外圍交警消協勤從安全側引離，主手專責守護傷患避免二次創傷與脫離安全區，手冊 p.25, p.58）。",
            stats: { safety: 7, control: 14, team: 14, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "police",
              scene: "c3_er_ambulance_bay",
              leftChar: "police_tense",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "高剛警員吹哨攔住內側車流把家屬帶回人行道，芝薇也上前輕拍安撫說明傷勢，你穩穩把騎士固定上擔架順利送達急診廊道。"
            },
            next: "ending_evaluation"
          },
          {
            label: "怕家屬被內側來車撞到，立刻起身跨進內側快車道想把人拉回來！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：主動衝進無阻擋的內側活車道攔人，極易遭閃避不及來車撞擊（手冊 p.55–56, p.59）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "為了攔家屬自己衝進內側快車道太危險；快車道交管應大喊請現場員警吹哨控車、從外側安全區呼喊引導過來。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "看家屬那麼焦急，讓她進作業區蹲在旁邊握著騎士的手陪著上板。",
            instructorHint: "逼真誘答（讓情緒激動、未著反光裝備的民眾進入車道作業區，極易誤踩油漬滑倒或拉扯造成骨盆脊椎二次傷害）。",
            stats: { safety: -12, control: -14, team: -8, stress: 12 },
            mistake: "雨夜大馬路作業區不能讓沒穿反光背心的家屬蹲在裡面陪護；先請她站到人行道或上車後再溝通才安全。",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "家屬腳下一滑差點撲倒在油膜跟擔架上，芝薇馬上扶住帶回人行道：「等擔架進車廂我再陪家屬講，馬路作業區人越多越危險！」最後順利把傷患送進急診。"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "留在外側白線外大喊引導並配合高剛警員，把家屬安全帶回人行道。",
            instructorHint: "正確（協勤不衝進快車道、於外側安全側口頭引導並配合警方控車，穩妥安撫家屬，手冊 p.25, p.58）。",
            stats: { safety: 7, control: 14, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "nurse",
              scene: "c3_er_ambulance_bay",
              leftChar: "c3_nurse_vest",
              rightChar: "police_tense",
              activeSide: "left",
              text: "高剛警員吹哨讓內側來車煞停，你從人行道外側大聲引導並接住家屬退回騎樓，芝薇也上前安撫說明，救護作業毫無中斷，全員平安抵達急診廊道。"
            },
            next: "ending_evaluation"
          },
          {
            label: "看快車道有車逼近，直接衝進內側快車道一把把家屬拉回來！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未控車即衝入活車道（手冊 p.55–56）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "看見家屬亂衝千萬別跟著衝進內側快車道；大聲呼喊引導並請警方控車，自己穩守安全側才不會變雙重傷亡。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "怕硬攔家屬會吵起來，讓她從兩車之間快步過去跟騎士講兩句。",
            instructorHint: "逼真誘答（放任無防護人員穿過兩車間緩衝區與斷腿區，破壞 TIMA 分區安全底線，手冊 p.57–58）。",
            stats: { safety: -12, control: -15, team: -8, stress: 14 },
            mistake: "兩車間的緩衝空隙絕不能讓任何人穿越；遇到情緒激動的家屬，客氣但堅定請她在人行道等候才是保護她。",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "家屬一腳差點踩進兩車中間，老顧馬上喊停把人帶開：「兩車中間是空出來保命的，誰都不能穿過去！」隨後大家順利把傷患送進急診。"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 C：電動機車底盤冒白煙＋油膜擴散（修正頁碼 p.69–70 與消防車旗標分流） ---
    c3_eventC_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：電動車底盤冒出白煙",
      scene: "c3_rainy_road_crash",
      speaker: "nurse",
      leftChar: "c3_nurse_vest",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】剛開始包紮大腿，芝薇臉色大變喊道：「學長小心！倒地電動機車底盤嘶嘶響、一直冒濃白煙，汽車漏的油膜已經流到腳邊了！」你怎麼決定？",
        volunteer: "【現場突變！】倒地電動機車底盤突然「嘶」一聲冒出濃白煙與刺鼻焦味，擦撞汽車漏出的油膜正順著雨水流向作業區！芝薇跟郝衝正蹲在旁邊，你怎麼反應？"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻喊停包紮，拉傷患往遠離車體之上風處撤離並叫水線防護。",
            instructorHint: "正確（手冊 p.56, p.61, p.69–70：新能源車鋰電池熱失控會產生劇毒氟化氫 HF 氣體與瞬間噴焰，立即停止處置往遠離車體之上風高處即時撤退並交消防車組水線與 SCBA 防護）。",
            stats: { safety: 7, control: 15, team: 14, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              textByFlag: {
                flag: "calledFireEngineBackup",
                whenTrue: "「底盤冒煙、快拉人往遠處上風退！」你跟老顧、芝薇立刻合力把騎士拉往遠離車體之上風騎樓，三秒後車底轟一聲竄火！提前叫來的消防車組馬上著裝拉水線降溫壓制，全員平安送達急診！",
                whenFalse: "「底盤冒煙、快拉人往遠處上風退！」你跟老顧、芝薇立刻把騎士拉到遠離車體之上風處並緊急加派消防車水線！三秒後車底竄出火舌，還好人早已撤到安全距離，平安送達急診！"
              },
              text: "大家果斷拉起傷患撤往遠離車體之上風安全區，三秒後車底竄火，全員無傷順利送達急診！"
            },
            next: "ending_evaluation"
          },
          {
            label: "傷口剩最後兩圈繃帶就包完了，叫大家撐 10 秒纏完再一起撤！",
            instructorHint: "觸發 BE-4〈電池熱失控與油膜閃燃〉：低估電動車鋰電池熱失控瞬間噴焰與毒煙速度（手冊 p.56, p.69–70）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "電動車底盤冒白煙隨時會在幾秒內噴火閃燃並釋放毒氣，千萬不能想「再撐十秒把繃帶纏完」；人命優先立刻往遠處上風撤！",
            triggerBE: "c3_be4_ev_thermal"
          },
          {
            label: "先拿車上小乾粉滅火器蹲近車底噴幾下，確認不會燒再繼續包。",
            instructorHint: "逼真誘答（手冊 p.69–70：電動車鋰電池熱失控非小型滅火器可撲滅，近距離蹲身反將人員暴露於噴焰與有毒 HF 煙霧風險，應先撤人交消防車組水線）。",
            stats: { safety: -14, control: -14, team: -8, stress: 14 },
            mistake: "電動車電池冒煙靠小滅火器壓不住還會吸進毒煙，救護組第一時間是先把傷患跟隊友移往遠處上風安全區，滅火交給著 SCBA 的消防車組水線！",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "老顧一把拉你後退：「鋰電池小滅火器壓不住還會噴毒煙！先拉人往遠處上風撤，滅火交給消防車水線！」大家隨即撤至安全距離並順利將傷患送進急診。"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "大喊底盤冒煙快拉人往遠處上風退，同時淨空退路並引導消防車。",
            instructorHint: "正確（協勤第一時間發出撤離警訊並淨空上風安全區、引導消防車水線就位，手冊 p.61, p.69–70）。",
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              textByFlag: {
                flag: "calledFireEngineBackup",
                whenTrue: "你大喊示警並把騎樓群眾往遠處上風帶，老顧跟芝薇立刻把騎士拉到安全距離；下一秒車底竄火，被你引導進場的消防車馬上出水壓制，全員平安送抵急診！",
                whenFalse: "你大喊示警並把騎樓群眾往遠處上風帶，老顧跟芝薇立刻拉傷患撤到安全距離並緊急加派消防車水線！下一秒車底竄火，全員全身而退平安送抵急診！"
              },
              text: "你大喊示警並帶開圍觀群眾，全隊拉著傷患撤往遠處上風安全區，全員無傷抵達急診！"
            },
            next: "ending_evaluation"
          },
          {
            label: "「剩一點點包紮而已，我拿小滅火器在旁邊守著讓你們快纏完！」",
            instructorHint: "觸發 BE-4〈電池熱失控與油膜閃燃〉：延誤撤退且無防火與呼吸防護近距面對鋰電池熱失控（手冊 p.69–70）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "電動車冒白煙與油膜會瞬間閃燃並釋放毒氣，絕不能為了纏完繃帶拖延撤離，也不能沒防護就提小滅火器靠過去。",
            triggerBE: "c3_be4_ev_thermal"
          },
          {
            label: "先蹲低湊近車底看看是水蒸氣還是電池冒煙，免得誤判白忙一場。",
            instructorHint: "逼真誘答（面對明顯焦味與濃密白煙仍近距湊看，極易在爆燃瞬間遭灼傷或吸入劇毒煙霧，手冊 p.69–70）。",
            stats: { safety: -14, control: -14, team: -6, stress: 14 },
            mistake: "看到濃白煙加刺鼻焦味別湊近去聞或偷看，直接當成熱失控起火前兆立刻大喊往遠處上風撤離最安全！",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "老顧一把拉你退開好幾步：「濃白煙加焦味別湊臉去看！馬上帶傷患撤到遠處上風交給消防車水線！」大家隨即安全撤離並送抵急診。"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 D：酒駕 5D 車輛失控撞飛上游交通錐！（收尾轉急診廊道場景） ---
    c3_eventD_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況：失控來車撞飛交通錐",
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】上游爆出刺耳煞車聲跟「碰！碰！」巨響，一台失控打滑轎車連撞三支交通錐直衝過來！地上還攤著紅急救包，芝薇腳一滑愣了半拍——只剩兩秒，你怎麼做？",
        volunteer: "【現場突變！】你眼睜睜看著一台失控打滑轎車撞飛上游三支橘色交通錐，車頭斜斜朝救護車跟作業區滑衝過去！底下大家還在收裝備，只剩兩秒反應時間！"
      },
      roleChoices: {
        emt: [
          {
            label: "大喊「撞錐快撤！」丟下器材，一把拉起芝薇跟隊友往外側跳離！",
            instructorHint: "正確（手冊 p.55–58：人命遠勝器材，絕不回頭撿急救包、絕不躲兩車之間，全員往外側人行道／護欄外撤離）。",
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            flags: { juniorTrust: 3 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "nurse",
              scene: "c3_er_ambulance_bay",
              leftChar: "c3_nurse_vest",
              rightChar: "police_tense",
              activeSide: "left",
              text: "你一把拉住芝薇跟郝衝跨上外側人行道，失控轎車「砰」擦撞斜停救護車左前角才停死，全員零傷亡！平安抵達急診廊道後芝薇輕聲說：「謝謝你拉我那一把，而且沒回頭搶器材。」"
            },
            next: "ending_evaluation"
          },
          {
            label: "順手抓起地上剛打開的血氧機跟紅急救包，再跟大家一起撤！",
            instructorHint: "觸發 BE-5〈二次追撞與回頭取物危機〉：致命兩秒回頭彎腰撿器材錯失逃生窗（手冊 p.55–58）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "車子都撞飛交通錐衝過來了，急救包跟器材撞壞了局裡會補，人被撞到補不回來！保命瞬間什麼都別撿，先拉人往外側撤！",
            triggerBE: "c3_be5_reentry_gear"
          },
          {
            label: "拉著大家躲進救護車尾跟倒地機車中間，靠救護車身當掩體擋著！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：失控車撞擊上游救護車會直接向前推擠，躲兩車間斷腿區極度致命（手冊 p.57–58）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "躲在救護車正後方或兩車之間就是「斷腿區」，車子一被推撞就會夾殺；唯一退路永遠是往外側人行道或護欄外撤！",
            triggerBE: "c3_be2_crush_zone"
          }
        ],
        volunteer: [
          {
            label: "用力吹長哨大喊「撞錐了全部往右撤！」，自己先跨退到護欄外側！",
            instructorHint: "正確（第一時間發出最高等級撤離長哨並保自身先退至外側安全區，手冊 p.55–58）。",
            stats: { safety: 7, control: 15, team: 16, stress: -5 },
            flags: { juniorTrust: 3 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              scene: "c3_er_ambulance_bay",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "尖銳長哨劃破雨聲！老顧、郝衝跟芝薇馬上丟下裝備全往外側人行道跳開，失控車擦撞斜停救護車角停死，全隊零傷亡！抵達急診廊道老顧用力拍你背：「你那聲長哨救了整車人！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看被撞飛的交通錐滾進車道怕害後車打滑，趁空檔伸手進車道拉回來！",
            instructorHint: "觸發 BE-5〈二次追撞與回頭取物危機〉：失控車輛高速逼近時嚴禁重返車道撿拾任何錐筒或裝備（手冊 p.55–56）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "交通錐本來就是拿來換取預警時間的消耗品，撞飛了絕不能回車道去撿！第一秒吹長哨、全員往外側安全區逃生！",
            triggerBE: "c3_be5_reentry_gear"
          },
          {
            label: "衝回救護車尾提醒學長們往車尾後方縮進去，靠救護車身當掩體擋著！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：跑近車體或停留於兩車間斷腿區遭推撞波及（手冊 p.57–58）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "看到失控車撞過來時絕不能跑回車邊或兩車空隙；用長哨跟大喊預警，人直接往外側安全處避開！",
            triggerBE: "c3_be2_crush_zone"
          }
        ]
      }
    }
  },

  // ===========================================================================
  // 5 個事故結局（BE）— 老顧拍肩人話復盤＋實查頁碼
  // ===========================================================================
  badEndings: {
    c3_be1_intersection_crash: {
      id: "c3_be1_intersection_crash",
      cgKey: "c3_be1_intersection_crash",
      stamp: "紅燈\n盲點",
      title: "事故結局 BE-1：紅燈盲點側向撞擊",
      summary: "警報器全開加速闖越紅燈的瞬間，左側大貨車死角內一台綠燈直行車閃避不及猛力側撞救護車！車身偏移打滑、全員被迫中止任務送醫檢查。",
      violatedRules: [
        "《救護安全手冊》p.40, p.51：緊急任務車輛於法律與實務上僅具備「相對路權」，非絕對優先權，仍負高度注意義務。",
        "《救護安全手冊》p.51–53：紅燈直行或視線受阻路口必守「逐段停煞（<=20km/h）、按鳴喇叭、身體前傾、左右探頭」。",
        "《救護安全手冊》p.41：警鳴聲與時間壓力容易誘發隧道視覺與路怒焦躁，更需主動降速把關。"
      ],
      justCulture: "想趕快到場幫傷患我完全懂，但雨天關窗加上大貨車擋視線，綠燈那邊的駕駛真的聽不到也看不到我們。記住一句話：沒平安開到現場，我們就救不了任何人——回溯一次，過紅燈慢慢煞停看清楚再走。"
    },
    c3_be2_crush_zone: {
      id: "c3_be2_crush_zone",
      cgKey: "c3_be2_crush_zone",
      stamp: "斷腿\n夾擊",
      title: "事故結局 BE-2：兩車斷腿區追撞夾擊",
      summary: "人員停留在救護車與事故車間的狹窄縫隙瞬間，後方打滑車輛猛力推撞車尾——兩車距離一秒內擠壓歸零，置身「斷腿區」的人員毫無逃生空間！",
      violatedRules: [
        "《救護安全手冊》p.57–58, p.61：事故前後車之間為高致死傷之「斷腿區」，緩衝區內須預留至少 10 公尺（雨天加長）且嚴禁任何人員與器材停留。",
        "《救護安全手冊》p.59–61：外側車道事故應採上游 15°–45° 向左斜停（Block Left），佔約 1.5 車道寬並讓車尾朝外側安全側引導車流避開作業區。"
      ],
      justCulture: "誰都會想把車停近一點比較好拿擔架、比較不會淋雨，但大馬路上兩台車中間那塊空隙就是全消防最怕的『斷腿區』。多走那十公尺看起來麻煩，其實是在買全組人的雙腿——點回溯把斜停跟緩衝拉出來。"
    },
    c3_be3_no_vest_lane: {
      id: "c3_be3_no_vest_lane",
      cgKey: "c3_be3_no_vest_lane",
      stamp: "暗夜\n盲區",
      title: "事故結局 BE-3：無反光防護或誤闖活車道",
      summary: "傾盆大雨加上深色柏油吸收光線，未穿反光背心或貿然跨進快車道攔車的身影在後方遠光燈裡幾乎完全隱形，來車緊急打滑擦撞造成重傷定格！",
      violatedRules: [
        "《救護安全手冊》p.11, p.73–74：道路勤務下車前必穿高能見度反光背心，為後方來車提供足夠視距與反應時間。",
        "《救護安全手冊》p.55–56, p.59：嚴防雨夜視距不足與 5D 駕駛人，下車須具備防禦視野，警戒人員嚴守路緣外側安全區、絕不跨入活車道攔車。"
      ],
      justCulture: "在救護車裡覺得外面看得很清楚，其實從後面開過來的人看雨夜暗色衣服幾乎是透明的。不管多急、不管熟人在不在前面，背心沒穿好不下車、雙腳絕不跨進快車道——喘口氣，回溯重演一次。"
    },
    c3_be4_ev_thermal: {
      id: "c3_be4_ev_thermal",
      cgKey: "c3_be4_ev_thermal",
      stamp: "油膜\n閃燃",
      title: "事故結局 BE-4：電池熱失控與油膜閃燃",
      summary: "為了纏完最後幾圈繃帶延誤脫困，倒地電動機車底盤在三秒內爆出高壓橘紅噴焰並引燃腳邊油膜！濃煙與烈焰瞬間吞沒作業區，人員被迫驚險翻滾灼傷。",
      violatedRules: [
        "《救護安全手冊》p.56, p.69–70：進場應辨識油漬散落物與新能源車熱失控徵兆（異音、白煙、劇毒氟化氫 HF 煙霧），立即停止處置往遠離車體之上風高處即時撤退。",
        "《救護安全手冊》p.61, p.69–70：道路車禍建議派遣救護車＋消防車車組，遇漏油或電池冒煙交由著完整防護與 SCBA 之消防車佈署水線壓制。"
      ],
      justCulture: "看到傷口快包完都會捨不得喊停，但電動車底盤冒白煙跟油膜一旦燒起來只要兩三秒，誰都來不及。遇到冒煙別跟它賭，先拉傷患跟隊友撤往遠處上風，滅火交給消防車水線——回溯果斷喊撤吧。"
    },
    c3_be5_reentry_gear: {
      id: "c3_be5_reentry_gear",
      cgKey: "c3_be5_reentry_gear",
      stamp: "搶物\n涉險",
      title: "事故結局 BE-5：二次追撞與回頭取物危機",
      summary: "失控酒駕車輛撞飛交通錐直衝而來的生死兩秒，轉身回車道想搶回散落的急救包與交通錐——彎腰的瞬間刺眼遠光燈已逼至眼前，任務緊急喊卡！",
      violatedRules: [
        "《救護安全手冊》p.55–58：面臨 5D 酒駕失控車輛二次追撞威脅時，人員生命永遠高於任何器材，第一時間棄物往外側護欄／人行道撤離。",
        "《救護安全手冊》p.6：情境感知與人員自身安全為一切救護任務最高指導原則。"
      ],
      justCulture: "我懂大家愛惜公發器材、血氧機跟急救包都很貴，但器材壞了再請領就有新的，你跟學妹被撞到了拿什麼賠？聽見撞錐聲什麼都別回頭拿，拉著人直接往外側跳開就對了——回溯再走一次！"
    }
  }
};
