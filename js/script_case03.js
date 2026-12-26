/**
 * 活著返隊｜All Buddies Come Back Home! — 第三卷劇本：《雨夜路口：車道上的紅藍燈》
 * =========================================================================
 * 【設計基準與官方教材依據】
 * 1. 主題：台灣平面省道／市區主幹道雨夜車禍救護，演練相對路權過紅燈、高能見度反光裝備、
 *    上游 50 公尺佈錐、15°–45° 向左斜停阻擋（Block Left）、遠離兩車間「斷腿區」、
 *    車組派遣與跨專業協作（轄區急診室護理師「林芝薇」初登場並鋪陳未來加入救護志工）。
 * 2. 官方依據：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      p.7（班前功能測試）、p.11（反光背心與安全帶、權限內執行）、p.25（TRM 事前簡報與守望）、
 *      p.32（正常化偏差）、p.40–41（人路車三角、隧道視覺、相對路權）、p.42–43（標線 10 公尺線段）、
 *      p.52–54（紅燈逐段停煞、按鳴喇叭、前傾左右探頭、慢車道 <=40km/h）、
 *      p.56（5D 駕駛人、雨夜盲彎、油漬散落物）、p.57–60（上下游、斷腿區、TIMA 四分區、15°–45° 向左斜停與 10 公尺緩衝）、
 *      p.61（派遣消防車車組防漏油起火；速限 50–60 公里路段最上游交通錐距離 50 公尺）、p.68（現場掃視與緊急脫困）。
 *    - 參考教科書：創傷現場安全掃視、頸椎骨盆保護與閉圈交接。
 * 3. 嚴守感染控制寫實細節：林芝薇下班路過一律穿深色便服外套（絕不將醫院護師服穿出院外），
 *    套上救護車借用之反光背心後切換立繪；醫院護師服僅用於人物誌與未來院內場景。
 */
window.CASE_03 = {
  id: "case03_rainy_road",
  volumeTag: "第三卷",
  shortTitle: "雨夜路口",
  themeBadge: "道路安全・防二次追撞",
  title: "第三卷・雨夜路口：車道上的紅藍燈",
  subtitle: "平面主幹道雨夜車禍・斜停防護、斷腿區警戒與跨專業協作",
  summary: "凌晨 02:15 傾盆大雨，平面主幹道彎道路口傳出汽機車擦撞，昏暗濕滑的車流正不斷逼近事故現場……",
  tacticalMapId: "road2lane",
  tacticalZoomTitle: "雨夜平面雙線道（速限 60）・斜停與警戒戰術圖",
  tacticalChoicePrefix: "配置",
  ppePanelLabel: "道路安全檢核（點擊看說明）",
  ppeSectionTitle: "道路安全檢核",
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
      desc: "行車全員繫妥安全帶，下車前必穿高能見度反光背心（搭配口罩手套），確保雨夜百公尺外即被來車辨識（手冊 p.11）。"
    },
    {
      id: "fend_off",
      name: "上游斜停與緩衝區",
      shortName: "斜停防護",
      tier: "highrisk",
      icon: "ambulance",
      desc: "外側車道事故採上游 15°–45° 向左斜停（Block Left），預留 10 公尺（1 標線線段，雨天加長）緩衝區，嚴禁人員進入兩車間「斷腿區」（手冊 p.57–60）。"
    },
    {
      id: "upstream_cones",
      name: "上游 50m 交通錐與哨警",
      shortName: "上游錐警",
      tier: "standard",
      icon: "cone",
      desc: "速限 50–60 公里路段於事故上游至少 50 公尺處佈設漸變交通錐（雨夜加長），並由外側安全區警戒哨面向來車吹哨示警（手冊 p.58, p.61）。"
    },
    {
      id: "lane_clear",
      name: "車組警戒與熱區淨空",
      shortName: "車道淨空",
      tier: "standard",
      icon: "shield",
      desc: "同步申請消防車車組防漏油與電動車起火，將未著反光裝備之熱心民眾與醫護移出車道熱區，杜絕二次傷害（手冊 p.56, p.61）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 章〈安全文化與勤務準備〉（p.7, p.11）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 2 章〈團隊資源管理與情境感知〉（p.25, p.32）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 3 章〈救護車與道路安全〉（p.40–43, p.52–61）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 4 章〈操作與現場安全〉（p.68）",
    "參考教科書：創傷現場安全掃視、頸椎骨盆固定與閉圈交接"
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
      summary: "擔任第一線主手，主導行車防禦、救護車部署位置、現場安全指揮、創傷評估與跨單位及醫護協作。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤警戒",
      summary: "同層級協勤搭檔，主動提醒學長行車與現場盲點、擔任外圍警戒與動線疏導，守護全隊回家的防線。"
    }
  ],

  chapters: [
    { id: "intro_rain", label: "序幕：凌晨 02:15 豪雨出勤" },
    { id: "node1_prep", label: "節點 1A：雨夜裝備與車組申請" },
    { id: "node1b_intersection", label: "節點 1B：紅燈盲點路口通行" },
    { id: "node2_nurse_hotzone", label: "節點 2：初遇林芝薇與車道熱區" },
    { id: "node3_cones_hazard", label: "節點 3：上游佈錐距離與路面異狀" },
    { id: "node4_tactical", label: "節點 4：平面雙線道 SVG 戰術圖" },
    { id: "node5_bystander_collab", label: "節點 5：熱心路人催搬 × 醫護協作" },
    { id: "node6_wheel", label: "節點 6：雨夜現場突發羅盤" }
  ],

  /**
   * 轉盤事件定義（零劇透標籤，僅呈現臨場雨夜變數）
   */
  wheelEvents: [
    { id: "A", shortTitle: "盲彎疾駛", title: "突發狀況：彎道未減速來車", instructorLabel: "雨夜盲彎疾駛休旅車逼近漸變區", tag: "彎道亮起刺眼遠光燈，車速絲毫沒減", color: "#8f241f", targetNode: "c3_eventA_intro" },
    { id: "B", shortTitle: "撐傘闖入", title: "突發狀況：家屬橫越車道闖入", instructorLabel: "家屬撐深色傘橫越快車道直衝作業區", tag: "對面車道衝出撐傘身影直奔傷患", color: "#7c4b1e", targetNode: "c3_eventB_intro" },
    { id: "C", shortTitle: "底盤起煙", title: "突發狀況：電動車底盤突竄白煙", instructorLabel: "電動機車電池熱失控白煙與路面油膜", tag: "倒地機車底盤嘶聲冒出濃密白煙", color: "#25495c", targetNode: "c3_eventC_intro" },
    { id: "D", shortTitle: "失控追撞", title: "突發狀況：失控來車撞飛交通錐", instructorLabel: "酒駕 5D 車輛撞飛上游交通錐直衝現場", tag: "遠處傳來刺耳煞車聲，橘色錐筒飛起", color: "#314a34", targetNode: "c3_eventD_intro" }
  ],

  competencies: [
    { id: "c3_prep_drive", plainLabel: "反光背心先穿好、過紅燈逐段停煞", label: "高能見度反光裝備、安全帶與相對路權逐段停煞（<=20km/h）", ref: "手冊 p.11, p.40, p.52–54" },
    { id: "c3_nurse_safety", plainLabel: "熟人幫忙照樣先移出熱區、遞上背心", label: "跨專業安全指揮權與未著反光裝備人員移離車道紅線", ref: "手冊 p.11, p.59" },
    { id: "c3_cones_50m", plainLabel: "速限 60 上游擺足 50 公尺以上交通錐", label: "TIMA 先期警示區與速限 50–60km/h 上游 50m 佈錐規範", ref: "手冊 p.58, p.61" },
    { id: "c3_fend_off", plainLabel: "上游斜停留 10 米緩衝、絕不站斷腿區", label: "15°–45° 向左斜停（Block Left）、10m 緩衝區與警戒哨安全側站位", ref: "手冊 p.57–60" },
    { id: "c3_crisis_evac", plainLabel: "車底冒煙或撞錐，果斷帶人往外側撤", label: "5D 駕駛人二次事故避險、電池熱失控緊急脫困與車組水線協防", ref: "手冊 p.56, p.61, p.68" }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "馬路這趟先喊卡・幸好只是演練",
      comment: "老顧遞給你一條乾毛巾：「大馬路上的車速不會等你準備好。剛才想趕著救人、不想讓急診學妹淋雨我都懂，但二次追撞一秒就能帶走整組人——點回溯重新把路擋好再走一遍。」"
    },
    perfectEmt: {
      seal: "準時\n交班",
      title: "08:00 準時交班・雨夜防線滴水不漏",
      comment: "老顧看著雨停後的急診車道點頭：「過紅燈肯煞停、斜停角度留夠緩衝、連熟識的急診護理師都先請出熱區再合作——馬路案件能這樣穩，以後出門我完全放心交給你帶。」"
    },
    perfectVolunteer: {
      seal: "準時\n交班",
      title: "08:00 準時交班・最穩的雨夜警戒哨",
      comment: "老顧拍拍你淋濕的雨衣肩膀：「今天大馬路能全員平安收隊，你那個外側警戒哨功不可沒！全程臉朝來車、不站兩車縫隙、發現不對第一拍吹哨提醒——這才是真正救全隊的本事。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安交班・差一點就滿分",
      comment: "老顧喝了口熱咖啡：「人都平安送進急診就是最大的事！剛才路上那一個小細節稍微險了點，記起來下次大雨天早兩秒踩煞車，就無懈可擊了。」"
    },
    nearMiss: {
      seal: "八字\n夠重",
      title: "雨夜驚險過關・下次別靠運氣",
      comment: "老顧拉張板凳坐你旁邊：「剛剛大馬路那幾個瞬間，雨刷都快刷不及我額頭的冷汗。還好最後沒撞上——趁記憶還熱把下面提醒順一遍，馬路上靠 SOP 不靠八字。」"
    }
  },

  /**
   * 隱藏默契彩蛋：全程守住安全紀律、先護林芝薇離熱區並完成閉圈協作（juniorTrust >= 2 且無耍帥逞強）
   */
  juniorEpilogue: {
    requiredFlags: ["movedNurseToSafety", "closedLoopNurse"],
    forbidFlag: "heroShowoff",
    speakerName: "林芝薇（急診室護理師）",
    avatarKey: "c3_nurse_casual",
    badge: "跨專業默契解鎖・未來志工夥伴伏筆",
    text: "雨停後的急診車道外，穿著下班深色外套的林芝薇拎著超商熱豆漿走出來遞給小隊，笑得有些不好意思：「學長們辛苦了！今晚真的上了一課——在急診室久了以為衝上去止血最重要，沒想到馬路上沒先把路擋好、沒穿反光背心，自己差點變成第二個傷患。對了，你們分隊下次招救護志工記得通知我，我也想好好學這套現場安全！」"
  },

  nearMissStamps: [
    {
      id: "nm_human_cone",
      flagKey: "humanConeTrap",
      seal: "人體\n交錐",
      stampName: "人體交通錐・差點上行車紀錄器",
      title: "人體交通錐・差點上行車紀錄器",
      codexHint: "佈錐距離不足 50 公尺或站位過靠車道白線，僥倖全身而退",
      badgeNote: "速限 60 路段一秒就跑近 17 公尺！交通錐跟人一定要拉足距離、退到外側安全線外，別用肉身考驗後方煞車！",
      comment: "老顧搖頭把反光指揮棒收回車廂：「剛才那一下你差點變成人體三角錐上行車紀錄器精選啦！還好後方來車有閃過，下次速限 60 的路記得多走幾步把錐拉到 50 公尺外，人一定站護欄外側。」"
    },
    {
      id: "nm_hero_showoff",
      flagKey: "heroShowoff",
      seal: "別再\n耍帥",
      stampName: "急診學妹認證・下次別再耍帥",
      title: "急診學妹認證・下次別再耍帥",
      codexHint: "想在急診護理師面前搶快接手，反被冷靜提醒先設防線",
      badgeNote: "在熟人面前越想表現可靠，越要先守住 SOP——真正的專業是把整個團隊都帶在安全線內，不是搶快當先鋒！",
      comment: "老顧憋著笑拍你肩膀：「想在急診小師妹面前表現可靠我懂，但沒等車斜停好就先跪進車道，結果反被人家護理師拉住提醒！還好這趟平安收隊，下次記得穩住節奏比耍帥帥多了。」"
    }
  ],

  nodes: {
    // =========================================================================
    // 序幕：凌晨 02:15 豪雨車庫 → 勤指通報 → 車上叮嚀（快節奏打字機）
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
      text: "凌晨 02:15，車庫外暴雨下得像用倒的，柏油路泛起一層厚白水霧。老顧盯著屋簷滴水喃喃說：「這種雨夜最怕大馬路車禍，開車跟下車都比平時慢兩拍，誰都不准搶快。」",
      next: "intro_dispatch"
    },

    intro_dispatch: {
      chapter: "序幕：02:16 平面車禍派遣令",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      onEnterSfx: "dispatch",
      typewriter: true,
      text: "「分隊注意！省道主幹道近彎道路口（速限 60），汽機車擦撞、機車騎士倒臥外側車道！報案稱現場有下班路過的急診護理師正在淋雨協助止血，請即刻出勤！」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：發車前最後確認",
      scene: "station_night",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      typewriter: true,
      dynamicText: {
        emt: "郝衝邊拉車門邊喊：「是轄區急診的護理師在幫我們撐場！這雨下這麼大，我們趕快開過去接手！」老顧按住排檔桿看你：「{{playerName}}，越是熟人跟暴雨天，發車前越要把哪兩件事做到位？」",
        volunteer: "郝衝催著發車：「急診室護理師淋雨幫傷患止血，我們趕快衝過去接手！」老顧回頭問同車協勤的你：「{{playerName}}，雨夜跑平面大馬路最容易出二次意外，發車前你會先提醒大家做好哪兩件事？」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1A：車庫雨夜整備與車組申請（4 選 2，每局洗牌）
    // =========================================================================
    node1_prep: {
      type: "prep",
      maxActions: 2,
      chapter: "節點 1A：雨夜出勤裝備與車組申請",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      prepFinishNote: "（整備完畢，雨刷切到最快，救護車駛入大雨夜色中的市區主幹道！）",
      prepRemainNote: "（還可再落實 1 項發車前確認。）",
      dynamicText: {
        emt: "雨幕拍打在擋風玻璃上，發車前你決定優先把哪【2 件事】確實做到位？",
        volunteer: "鐵捲門升起、外頭豪雨傾盆，你會先提醒學長跟自己優先完成哪【2 件事】？"
      },
      rolePrepActions: {
        emt: [
          {
            id: "c3_prep_vest",
            label: "全車繫安全帶、穿妥反光背心，實測爆閃燈與指揮棒。",
            instructorHint: "正確（手冊 p.7 功能性測試、p.11 全員繫安全帶並穿妥高能見度反光背心再下車）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "全員已繫安全帶、發車前直接穿妥反光背心，並實測指揮棒與爆閃燈亮燈" },
            feedback: "你先套好高能見度反光背心、戴上手套口罩，順手按下指揮棒跟爆閃燈確認電池飽滿。「點班表不要只打勾，要真的測試過！」老顧滿意點頭：「待會一停穩就能直接行動。」",
            stats: { safety: 6, control: 8, team: 6, stress: -5 },
            flags: { woreReflectiveVest: true },
            competency: "c3_prep_drive"
          },
          {
            id: "c3_prep_engine",
            label: "呼叫勤指加派轄區警方與消防車車組，順便問有無漏油。",
            instructorHint: "正確（手冊 p.61：交通事故現場建議派遣救護車＋消防車車組，兼顧上游大型車阻擋與漏油起火水線防護）。",
            feedback: "勤指中心立刻回報：「已同步加派轄區高剛警員與鄰近分隊消防車車組前往上游警戒；報案人稱機車倒地有聞到汽油與焦味！」提前叫好車組，心裡踏實不少。",
            stats: { safety: 5, control: 12, team: 8, stress: -5 },
            flags: { calledFireEngineBackup: true }
          },
          {
            id: "c3_prep_brief",
            label: "先跟老顧、郝衝講好下車順序：車停穩、佈錐完才進場。",
            instructorHint: "優良選項（手冊 p.25 TRM 事前簡報 Brief，先對齊分工與下車煞車規則）。",
            feedback: "三個人很快講好：「車沒斜停穩、沒穿背心，誰都不准急著開門跳下去！」郝衝乖乖把手從車門鎖收回來，三個人一下就有默契了。",
            stats: { safety: 4, control: 6, team: 14, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c3_prep_rush",
            label: "現場急診護理師淋雨怕失血，背心到現場再套先趕過去！",
            instructorHint: "逼真陷阱（以「怕病人失血／熟人淋雨」跳過穿戴反光背心與車組申請，屬手冊 p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門衝出車庫！老顧眉頭緊皺：「急著幫病人跟急診夥伴沒錯，但到大馬路才手忙腳亂找背心、也沒先叫消防車車組，等一下誰來幫我們擋後方快車？」",
            stats: { safety: -12, control: -10, team: -8, stress: 14 },
            flags: { rushedPrep: true },
            mistake: "發車前太趕、沒先穿好反光背心也沒請勤指加派警方與消防車車組；雨夜平面道路少那三十秒準備，到場反而更危險。"
          }
        ],
        volunteer: [
          {
            id: "c3_prep_vest",
            label: "「我先穿反光背心跟手套、測指揮棒與哨子，大家繫安全帶！」",
            instructorHint: "正確（協勤主動落實反光裝備、安全帶與警戒哨器材功能性測試，手冊 p.7, p.11）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "協勤已穿妥高能見度反光背心與手套，哨子及指揮棒實測發亮" },
            feedback: "老顧笑著比讚：「裝備先穿好、指揮棒真的按過會亮！雨夜大馬路上，反光背心就是我們大家最亮的保命符。」",
            stats: { safety: 6, control: 8, team: 12, stress: -5 },
            flags: { woreReflectiveVest: true },
            competency: "c3_prep_drive"
          },
          {
            id: "c3_prep_engine",
            label: "「雨這麼大速限又 60，要不要請勤指順便加派警力跟消防車？」",
            instructorHint: "正確（主動提醒帶隊官啟動車組部署與警方交管，預防二次追撞與漏油起火，手冊 p.61）。",
            feedback: "老顧眼睛一亮立刻抓起無線電：「提醒得太及時！」勤指很快加派高剛警員與消防車車組，並回報現場機車倒地疑似有焦味漏油！",
            stats: { safety: 5, control: 12, team: 10, stress: -5 },
            flags: { calledFireEngineBackup: true }
          },
          {
            id: "c3_prep_brief",
            label: "「到場我幫守上游外側警戒哨盯來車，先對好哨音暗號？」",
            instructorHint: "優良選項（協勤主動承擔後方來車警戒哨 Traffic Watch 並建立閉圈哨音訊號，手冊 p.25）。",
            feedback: "老顧點頭：「好！你站外側人行道盯車流，有車沒減速就吹急促短哨，真的撞過來就吹長哨大喊全體往右撤！」",
            stats: { safety: 4, control: 6, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c3_prep_rush",
            label: "「急診護理師在淋雨幫忙，我們先衝過去到場再戴裝備？」",
            instructorHint: "逼真陷阱（以體貼熟人與搶快合理化跳過反光裝備與車組申請，手冊 p.32）。",
            endsPrepImmediately: true,
            feedback: "郝衝順勢催油門衝出車庫！老顧嘆口氣看你：「想幫急診夥伴的心意很好，但協勤最關鍵的是幫大家踩住急躁的煞車——沒穿反光背心就下車是大馬路第一大忌！」",
            stats: { safety: -12, control: -10, team: -8, stress: 14 },
            flags: { rushedPrep: true },
            mistake: "急著趕去幫現場護理師而沒先穿反光背心、也沒先請警消車組支援；上路前多花半分鐘整備才不會到場手忙腳亂。"
          }
        ]
      },
      next: "node1b_intersection"
    },

    // =========================================================================
    // 節點 1B：雨夜紅燈盲點路口防禦駕駛（平面道路獨有核心考點！）
    // =========================================================================
    node1b_intersection: {
      chapter: "節點 1B：紅燈盲點路口通行",
      scene: "c3_rainy_road_crash",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      dynamicText: {
        emt: "離事故點剩兩個路口，前方十字路口亮起紅燈。左側高圍牆與一輛停等大貨車完全擋住橫向視線；警報器響個不停，綠燈方向看似沒車影。郝衝腳懸在油門上問：「快到了，這路口直接衝嗎？」",
        volunteer: "離現場只剩兩個路口，前方紅燈且左側停等大貨車完全遮住橫向視線。郝衝開著警鳴器準備順勢滑過去，坐在副駕側的你清楚感覺到左側完全是個大盲點！你怎麼提醒？"
      },
      roleChoices: {
        emt: [
          {
            label: "降速逐段停煞、按鳴喇叭，前傾左右探頭確認全靜止再過。",
            instructorHint: "正確（手冊 p.40 相對路權、p.52–53 紅燈直行「逐段停煞、按鳴喇叭、身體前傾、左右探頭」並低於 20km/h）。",
            stats: { safety: 6, control: 12, team: 8, stress: -5 },
            flags: { defensiveIntersection: true },
            competency: "c3_prep_drive",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛把車速壓到幾乎煞停、補按兩聲短喇叭前傾探頭，一台沒開大燈的外送機車就從貨車車頭旁呼嘯竄過！郝衝倒抽一口涼氣：「好險有停下來看，不然直接側撞！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "主線停滿車改切右側慢車道，時速 55 貼邊快速繞過路口。",
            instructorHint: "逼真誘答（手冊 p.53：慢車道易有違停與行人衝出，行駛速度不得超過 40km/h，遇斑馬線仍須停車再開）。",
            stats: { safety: -14, control: -10, team: -6, stress: 14 },
            mistake: "主線塞住改切慢車道開太快（超過時速 40），慢車道死角多又可能有撐傘行人竄出，過斑馬線還是得慢下來。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "才剛切進慢車道，一名撐黑傘的行人正從公車後方踏上斑馬線！你猛踩煞車在兩公尺前驚險停住，老顧臉色一沉：「慢車道死角最多、不能開超過時速 40，過路口寧可慢三秒！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "警報器跟紅藍燈都開滿了有路權，輕點煞車直接加速通過！",
            instructorHint: "觸發 BE-1〈紅燈盲點側向撞擊〉：救護車僅具「相對路權」而非絕對優先，未逐段停煞遭貨車盲點橫向來車猛撞（手冊 p.40, p.52）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "以為開了警報器就有絕對路權、沒逐段停煞就闖紅燈；對方綠燈車可能聽不見或被貨車擋住視線，過紅燈永遠要能隨時煞停。",
            triggerBE: "c3_be1_intersection_crash"
          }
        ],
        volunteer: [
          {
            label: "「左側貨車是大盲點！先煞停按喇叭，我幫看右側有沒有來車！」",
            instructorHint: "正確（協勤主動協助克服靜態盲點，提醒駕駛落實相對路權「逐段停煞、按鳴喇叭」手冊 p.52–53）。",
            stats: { safety: 6, control: 12, team: 14, stress: -5 },
            flags: { defensiveIntersection: true },
            competency: "c3_prep_drive",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "郝衝一聽立刻煞停補按喇叭，下一秒一台沒開燈的機車就從大貨車前方呼嘯切過去！郝衝嚇得直拍方向盤：「天啊還好你有提醒，剛剛差半秒就撞上了！」"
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
              text: "才切過去就差點碰到斑馬線上撐黑傘的夜歸行人，老顧趕緊喊煞車：「慢車道盲點最多、速度不能破 40，趕路也要把這條記牢！」"
            },
            next: "node2_nurse_hotzone"
          },
          {
            label: "「我們有開鳴笛跟爆閃燈，橫向應該會讓，直接衝過紅燈吧！」",
            instructorHint: "觸發 BE-1〈紅燈盲點側向撞擊〉：誤認緊急車輛具絕對路權，未逐段停煞確認即闖紅燈（手冊 p.40, p.52）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車只有相對路權不是絕對路權，雨天關窗又被貨車擋住時橫向來車根本聽不見也看不到，過紅燈一定要逐段停煞。",
            triggerBE: "c3_be1_intersection_crash"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 2：初遇林芝薇（下班穿深色便服沒反光背心跪車道止血！）
    // =========================================================================
    node2_nurse_hotzone: {
      chapter: "節點 2：初遇林芝薇與車道熱區",
      scene: "c3_rainy_road_crash",
      speaker: "nurse",
      leftChar: "c3_nurse_casual",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "雨幕中終於看見事故點。轄區急診室的護理師「林芝薇」剛下班換穿深色防風外套路過（沒把護師服帶回家，但也完全沒穿反光背心！），正背對後方來車跪在外側車道幫騎士加壓止血：「是我，急診的芝薇！騎士清醒但右大腿出血、懷疑骨盆痛，快幫我拿紗布！」",
        volunteer: "車剛靠近就看見急診室的林芝薇護理師穿著下班深色防風外套、完全沒穿反光背心，背對著昏暗車流跪在濕滑外側車道幫騎士加壓止血，正朝救護車揮手要無菌紗布！郝衝手已經抓上車門把……"
      },
      roleChoices: {
        emt: [
          {
            label: "先確認後方車流再下車，遞反光背心請芝薇先退到外側邊線。",
            instructorHint: "正確（手冊 p.11 高能見度反光裝備、p.59 下車防禦視野：尊重醫護熱心但絕不放任未著背心人員背對來車留置車道熱區）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "已確認自身與林芝薇皆套上高能見度反光背心，並將人員先移離無防護車道" },
            stats: { safety: 7, control: 12, team: 12, stress: -5 },
            flags: { movedNurseToSafety: true, juniorTrust: 1 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "芝薇愣了半秒，立刻起身接過你遞去的備用反光背心套在便服外套外：「對不起我太急著止血，忘了外面馬路跟急診室不一樣、深色外套超暗！我先退到外側安全線幫你們看他意識！」老顧低聲讚許：「做得漂亮，不因熟人放水安全線。」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "怕急診學妹淋雨太危險，先叫她退開、自己搶先跪進去接手。",
            instructorHint: "逼真誘答（踩中「想保護學妹／耍帥搶快」陷阱：車與警戒線都還沒設穩就換自己跪進無防護車道，反而違背先設防線再進場原則）。",
            stats: { safety: -12, control: -10, team: -4, stress: 12 },
            flags: { heroShowoff: true },
            mistake: "想替急診學妹擋雨而自己搶先跪進車道，等於換成你暴露在來車死角裡；車沒停穩、錐沒擺好前，誰都別急著進車道。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇套上老顧遞來的反光背心，反過來急著拉住你手臂：「學長你幹嘛直接跪進來！車跟三角錐都還沒擺好，換你被撞更糟吧！」老顧也跟著叫停：「先退回邊線把路擋好再接手，別耍帥！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "趁沒車不穿背心直接開左側門跳進車道，拎急救包衝去遞紗布！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未確認防禦視野開門且未穿反光背心進入雨夜行車道（手冊 p.11, p.59）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "沒穿反光背心又從車道側直接開門衝下去，在暴雨夜裡後方駕駛根本看不見黑影；一定要先穿背心、確認後方車流再從安全側下車。",
            triggerBE: "c3_be3_no_vest_lane"
          }
        ],
        volunteer: [
          {
            label: "「學長！她深色外套沒穿背心背對來車，我拿備用背心從外側引她！」",
            instructorHint: "正確（協勤即時提醒帶隊官未著反光裝備盲點，並從外側相對安全側協助引離熱區與提供背心，手冊 p.11, p.25）。",
            ppeOn: ["reflective_vest"],
            ppeNote: { reflective_vest: "協勤及時提醒並從外側安全側遞上備用反光背心給林芝薇" },
            stats: { safety: 7, control: 10, team: 15, stress: -5 },
            flags: { movedNurseToSafety: true, juniorTrust: 1 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "你從外側邊線安全遞上反光背心，芝薇立刻穿上並鬆口氣道謝：「謝謝你提醒，剛下班穿深色外套蹲在車道真的太危險了，我先退到白線外等你們停好車！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "不好意思打斷護理師止血，先拿大雨傘走到她身旁幫忙遮雨。",
            instructorHint: "逼真誘答（出於禮貌體貼未提醒風險，反而讓兩人同時暴露在無反光防護的車道盲區，且雨傘遮蔽後方視野）。",
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "覺得打斷急診護理師不禮貌而陪著撐傘，結果兩個人都背對車流、雨傘還擋住視線；安全紅線不分彼此，客氣提醒大家先退邊線最重要。",
            response: {
              speaker: "senior",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "後方來車差點掃過傘緣，老顧立刻鳴哨把兩人都叫回外側邊線並遞上反光背心：「幫忙是好事，但大黑傘跟深色外套在雨夜根本隱形，先退回安全線！」"
            },
            next: "node3_cones_hazard"
          },
          {
            label: "見她淋雨手忙腳亂，沒套背心就從內側車道快步跑去幫壓傷口！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未著反光背心橫切進雨夜行車道（手冊 p.11, p.59）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "沒穿反光背心就衝進快車道幫壓傷口，雨夜能見度低極易遭來車撞擊；先穿妥反光裝備並等防線設好再接近傷患。",
            triggerBE: "c3_be3_no_vest_lane"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：上游交通錐距離（50m+）與路面油漬／電動機車初判
    // =========================================================================
    node3_cones_hazard: {
      chapter: "節點 3：上游佈錐距離與路面異狀",
      scene: "c3_rainy_road_crash",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "這段平面省道速限 60 公里，上游剛好是個微彎，路面濕亮反光。你拿手電筒一掃，發現倒地的電動機車旁浮著五彩油膜、還隱約飄來焦味！這時上游交通錐該怎麼擺、環境異狀怎麼處置？",
        volunteer: "這段平面省道速限 60 公里又剛過微彎，你幫忙拿交通錐準備往上游走時，手電筒照到倒地電動機車旁浮著五彩油膜且飄出淡焦味。你會怎麼跟學長配合佈錐與通報？"
      },
      roleChoices: {
        emt: [
          {
            label: "沿外側邊線面朝來車佈錐至上游 50 公尺以上，並通報油味焦味。",
            instructorHint: "正確（手冊 p.61：速限 50–60 公里路段最上游交通錐距離至少 50 公尺、雨天加長；p.56 辨識油漬與通報車組戒備）。",
            ppeOn: ["upstream_cones"],
            ppeNote: { upstream_cones: "已於上游 50 公尺以上漸變佈設反光交通錐，並面向來車行進、通報消防車組油膜異味" },
            stats: { safety: 6, control: 14, team: 8, stress: -5 },
            flags: { properConeDistance: true },
            competency: "c3_cones_50m",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "沿白線外側拉足五段標線（50 公尺以上）擺好漸變錐，無線電同步通知趕來的消防車組備妥水線！芝薇在外側佩服地說：「原來標線一段就是 10 公尺，難怪剛剛車子那麼晚才煞住。」"
            },
            next: "node4_tactical"
          },
          {
            label: "怕雨大放太遠駕駛看不到，把交通錐密集擺在車後 10 公尺內。",
            instructorHint: "逼真誘答（以「雨大怕看不見」縮短佈錐距離；時速 60 一秒行進約 16.7 公尺，10 公尺完全來不及反應煞停，手冊 p.61）。",
            stats: { safety: -12, control: -15, team: -4, stress: 12 },
            flags: { humanConeTrap: true },
            mistake: "速限 60 路段把交通錐擠在車後 10 公尺內，後方車看到時煞車距離早就不夠；至少要拉到 50 公尺（五段白虛線）以上。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧立刻比了比路面虛線：「一段虛線加間隔就是 10 公尺！時速 60 一秒就跑快 17 公尺，擺 10 公尺等於看到就直接撞上來——快往上游再拉遠到 50 公尺外！」"
            },
            next: "node4_tactical"
          },
          {
            label: "為了省時間快點擺完，直接背對來車順著外側車道中央倒退放錐。",
            instructorHint: "危險習慣（佈設交通錐時絕不可背對來車行進或站在車道中央，應走外側邊線並全程面向車流，手冊 p.58）。",
            stats: { safety: -16, control: -12, team: -6, stress: 15 },
            flags: { humanConeTrap: true },
            mistake: "擺交通錐時背對來車走在車道中央，後方變換車道時完全看不到危險；佈錐務必走外側白線外、臉始終朝向來車。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "背後突然傳來刺耳喇叭聲，一台廂型車擦著線閃過！老顧大喊把你叫回白線外：「放錐子永遠臉朝來車、走最外側邊線，絕不能把背留給快車！」"
            },
            next: "node4_tactical"
          }
        ],
        volunteer: [
          {
            label: "沿白線外面向來車拉足 50 公尺以上佈錐，順口回報油膜焦味。",
            instructorHint: "正確（速限 50–60 公里路段佈錐 50 公尺以上、面向來車走外側邊線，並即時反映油漬與焦味風險，手冊 p.56, p.61）。",
            ppeOn: ["upstream_cones"],
            ppeNote: { upstream_cones: "協勤沿外側邊線面向來車完成 50m+ 漸變佈錐，並即時通報油漬焦味" },
            stats: { safety: 6, control: 14, team: 12, stress: -5 },
            flags: { properConeDistance: true },
            competency: "c3_cones_50m",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你貼著人行道邊線拉足五段虛線距離（超過 50 公尺）擺妥漸變錐，無線電立刻轉報油膜焦味給消防車組！老顧大讚：「距離抓超準、視線也沒離開車流！」"
            },
            next: "node4_tactical"
          },
          {
            label: "「雨這麼大擺太遠會不會沒人看？先全集中擺在車後 10 公尺？」",
            instructorHint: "逼真誘答（縮短警示距離導致後方駕駛無足夠反應與煞車距離，手冊 p.61）。",
            stats: { safety: -12, control: -14, team: -4, stress: 12 },
            flags: { humanConeTrap: true },
            mistake: "雨天視線差煞車距離反而更長，速限 60 路段交通錐絕不能只放車後 10 公尺，必須拉足 50 公尺以上給來車變道空間。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧指著白虛線提醒：「雨天路面滑煞車距離更長，速限 60 至少要拉五段虛線（50 公尺）以上才來得及引導變道，我們一起往上游再拉遠！」"
            },
            next: "node4_tactical"
          },
          {
            label: "拿著交通錐直接背對車流、沿車道中間快速往回走一排擺完。",
            instructorHint: "危險動作（背對車流行走於車道中央，毫無防禦視野與退避空間）。",
            stats: { safety: -16, control: -12, team: -6, stress: 15 },
            flags: { humanConeTrap: true },
            mistake: "背對來車走在車道中央擺錐太危險；擺錐全程要貼著外側邊線、眼睛盯住來車，隨時能往人行道跨一步躲開。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "後方來車急按喇叭切開，老顧趕緊吹哨叫你退回邊線：「永遠面向來車、貼最外側走，別把後背交給馬路上的陌生人！」"
            },
            next: "node4_tactical"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 4：雨夜平面雙線道・互動式 SVG 俯視戰術圖（救護車 ICON＋進場找碴！）
    // =========================================================================
    node4_tactical: {
      type: "tactical",
      mapId: "road2lane",
      zoomTitle: "雨夜平面雙線道（速限 60）・斜停與警戒戰術圖",
      tacticalChoicePrefix: "配置",
      hazardScan: {
        requiredCount: 2,
        controlBonus: 15,
        timerSeconds: 8
      },
      chapter: "節點 4：平面車道斜停與警戒站位",
      scene: "c3_rainy_road_crash",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "先快速掃視【平面雙線道戰術圖】（點圖找出 2 處隱藏風險加「路權控管 +15」），再點選 A／B／C 預覽救護車停放角度並決定部署：",
        volunteer: "老顧已將救護車於上游向左斜停。先掃視【平面雙線道戰術圖】（點圖找 2 處風險加「路權控管 +15」），再點選 A／B／C 決定你的警戒哨站位："
      },
      roleChoices: {
        emt: [
          {
            geomId: "fend_left",
            label: "上游向左斜停 15°–45°（車尾朝外側），留 10 米以上緩衝區。",
            instructorHint: "正確（手冊 p.58–60：外側車道事故採向左阻擋 Block Left，15°–45° 斜停佔 1.5 車道寬引導車流、車尾朝外側安全區且留 10 公尺以上緩衝區）。",
            ppeOn: ["fend_off"],
            ppeNote: { fend_off: "已採上游 28° 向左斜停阻擋（Block Left），車尾朝外側安全區並預留 10 公尺以上緩衝區" },
            stats: { safety: 7, control: 15, team: 10, stress: -5 },
            flags: { fendOffProper: true },
            competency: "c3_fend_off",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "車頭朝左斜切約 28 度、車側紅黃反光條像導引箭頭一樣在雨中亮成一道牆，後廂門正好開在外側安全區，前方還留出超過一個標線線段的緩衝區！老顧點頭：「這角度標準。」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "downstream_park",
            label: "繞過事故停在下游處，裝好病人就能直接直駛急診最順路。",
            instructorHint: "不當部署（停在事故下游使整片作業區完全失去上游車體阻擋防護，暴露在後方來車面前，手冊 p.58–60）。",
            stats: { safety: -16, control: -18, team: -6, stress: 15 },
            mistake: "把救護車停在事故車下游雖然出發順路，但上游少了大型車體幫忙擋車，全隊都直接暴露在來車面前。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛想往前繞過事故點，老顧立刻喊停重喬位置：「停下游雖然好開走，但上游沒人幫我們擋後方快車，整組人等於赤手空拳在車道上做處置——一定停上游斜切阻擋！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "close_straight",
            label: "直向緊貼停在事故車後方 3 公尺，拿擔架最短又順便遮雨！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：直向停放不易傳達靜止狀態，且貼近 3 公尺在兩車間造出致命「斷腿區」（手冊 p.57–59）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車直停又緊貼事故車 3 公尺，人員在兩車縫隙拿器材就是站進「斷腿區」，一旦被後車推撞毫無閃避空間。",
            triggerBE: "c3_be2_crush_zone"
          }
        ],
        volunteer: [
          {
            geomId: "sidewalk_watch",
            label: "站上游外側人行道安全側、全程面向來車，握妥哨子與指揮棒。",
            instructorHint: "正確（警戒哨必須位於護欄／路緣外側相對安全側、全程面向來車並保留一步撤離空間，手冊 p.58–60）。",
            ppeOn: ["fend_off"],
            ppeNote: { fend_off: "協勤警戒哨穩守上游外側人行道安全側、全程面向來車" },
            stats: { safety: 7, control: 15, team: 14, stress: -5 },
            flags: { fendOffProper: true },
            competency: "c3_fend_off",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你穩穩退到人行道緣石外側，反光指揮棒高舉規律引導車流往內側切，哨子含在嘴邊、目光緊鎖上游彎道。芝薇朝你點頭致意：「有你在上面幫大家盯車，底下評估安心多了！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "lane_wave",
            label: "跨進內側快車道白線內高舉指揮棒攔車，讓遠方駕駛更早看見。",
            instructorHint: "危險站位（站進活車道肉身攔車極易遭 5D 分心或視線不良駕駛撞擊，屬「人體交通錐」高風險行為）。",
            stats: { safety: -18, control: -12, team: -8, stress: 16 },
            flags: { humanConeTrap: true },
            mistake: "為了讓駕駛早點看到而站進快車道中央揮棒，大雨中視線差極易被撞；警戒哨永遠站在路緣外側安全區，絕不肉身擋車。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧立刻大喊把你拉回人行道：「別拿身體去當交通錐！指揮棒跟斜停爆閃燈已經夠亮了，人一定要留在路緣外側安全區，絕不站進快車道！」"
            },
            next: "node5_bystander_collab"
          },
          {
            geomId: "crush_zone_help",
            label: "站進救護車尾與事故車之間的空隙，邊看來車邊順手遞器材！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：進入兩車間緩衝區／斷腿區（手冊 p.57–58：緩衝區內不得有任何人員或器材）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "救護車跟事故車之間的緩衝空隙是致命的「斷腿區」，就算只是順手遞器材也絕不能站進去。",
            triggerBE: "c3_be2_crush_zone"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：熱心撐傘路人催搬傷患 × 林芝薇專業閉圈協作
    // =========================================================================
    node5_bystander_collab: {
      chapter: "節點 5：路人催搬與跨專業閉圈",
      scene: "c3_rainy_road_crash",
      speaker: "bystander",
      leftChar: "c3_nurse_vest",
      rightChar: "c3_bystander_umbrella",
      activeSide: "right",
      dynamicText: {
        emt: "一名熱心路人撐著大黑傘擠到邊線催促：「雨這麼大一直淋會失溫啦！我幫你們把人扛到騎樓下躲雨比較快！」穿好反光背心在外側戒護的芝薇低聲精準回報：「學長，他脈搏偏快、左骨盆壓痛明顯，剛剛撞擊力道不小，不能硬拉！」",
        volunteer: "一名熱心路人撐著大黑傘快步靠近作業區喊著「快一起扛去騎樓躲雨！」，大黑傘快遮住大家看車流的視線；同時外側的芝薇護理師急著對你說：「剛剛初步摸他骨盆壓痛很明顯、脈搏又快，千萬別讓人亂搬！」"
      },
      roleChoices: {
        emt: [
          {
            label: "肯定路人熱心請他協助隔開騎樓人群，閉圈覆誦芝薇評估先固定。",
            instructorHint: "正確（穩住現場避免未固定搬運造成頸椎骨盆二次傷害，並與急診護理師執行閉圈溝通，手冊 p.7, p.25；參考教科書創傷固定原則）。",
            ppeOn: ["lane_clear"],
            ppeNote: { lane_clear: "已委婉引導熱心民眾退守騎樓淨空作業區，並與急診護理師閉圈確認骨盆頸椎保護" },
            stats: { safety: 6, control: 12, team: 15, stress: -5 },
            flags: { closedLoopNurse: true, juniorTrust: 2 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "路人聽你誠懇道謝並說明會傷到骨盆，立刻乖乖退回騎樓幫忙擋住圍觀客；你覆誦確認「懷疑骨盆傷、先固定再整體搬移」，芝薇鬆口氣微笑：「跟你們配合節奏好穩。」"
            },
            next: "node6_wheel"
          },
          {
            label: "擔心暴雨久淋真的會失溫，請熱心路人一起快速抬去騎樓再固定。",
            instructorHint: "逼真誘答（以「怕失溫」妥協路人催促，卻讓未受訓路人徒手搬動疑似骨盆與脊椎受傷傷患，造成二次創傷）。",
            stats: { safety: -10, control: -14, team: -10, stress: 12 },
            mistake: "下雨怕失溫可以用防水布或加速固定上板，絕不能因為路人催促就未固定徒手硬扛疑似骨盆與脊椎受傷的騎士。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇跟老顧同時喊停：「先別硬拉！骨盆裂開一扯內出血更兇！」老顧邊給騎士披上防雨保暖布邊提醒：「熱心民眾的建議聽進去，但專業底線一定要穩住！」"
            },
            next: "node6_wheel"
          },
          {
            label: "覺得現場太亂，直接大聲喝斥路人：「不懂急救別來亂、快走開！」",
            instructorHint: "不當溝通（高壓下口氣過衝易激怒善意民眾引發爭執、分散現場警戒注意力，參考教科書溝通原則）。",
            stats: { safety: -4, control: -10, team: -14, stress: 14 },
            mistake: "對熱心民眾直接兇回去只會吵起來分散警戒注意力；先說聲謝謝、請他退到騎樓幫忙擋圍觀人群反而更順手。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "路人臉色一僵差點當場吵起來，老顧趕緊打圓場把人請去騎樓：「民眾是好心想幫忙，語氣堅定但客氣請他退開就好，別讓現場多一個壓力源。」"
            },
            next: "node6_wheel"
          }
        ],
        volunteer: [
          {
            label: "禮貌迎上前引路人退回騎樓外，並大聲閉圈轉達芝薇的骨盆警訊。",
            instructorHint: "正確（協勤發揮外圍控場與閉圈傳遞功能，既淨空作業區視野又不打亂臨床分工，手冊 p.7, p.25）。",
            ppeOn: ["lane_clear"],
            ppeNote: { lane_clear: "協勤禮貌淨空外圍撐傘民眾，並大聲閉圈轉達急診護理師骨盆警訊" },
            stats: { safety: 6, control: 12, team: 16, stress: -5 },
            flags: { closedLoopNurse: true, juniorTrust: 2 },
            competency: "c3_nurse_safety",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "你三兩句就把熱心路人穩穩帶回騎樓，回頭大聲向老顧覆誦「疑似左骨盆壓痛、脈搏快！」，老顧立刻回應收到！芝薇朝你豎起大拇指：「這樣分工好清楚！」"
            },
            next: "node6_wheel"
          },
          {
            label: "不好意思拒絕好意，讓路人站在你旁邊幫忙舉大黑傘擋雨。",
            instructorHint: "逼真誘答（人情客氣讓大黑傘直接擋住警戒哨看向彎道上游來車的關鍵視線）。",
            stats: { safety: -12, control: -15, team: -6, stress: 12 },
            mistake: "讓路人在警戒位旁撐大黑傘，看似體貼卻把看向彎道來車的視線遮住一大半；婉拒請對方退回騎樓最安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "一陣強風把黑傘吹歪差點擋住整條車道視線，老顧趕緊示意請民眾退回騎樓：「警戒哨眼前不能有任何遮擋物，客氣說謝謝請他進騎樓躲雨就好！」"
            },
            next: "node6_wheel"
          },
          {
            label: "怕病人淋太久，提議老顧先別上板、四人合力快點抬進騎樓。",
            instructorHint: "不當建議（忽略芝薇剛回報之骨盆壓痛與高速撞擊機轉，未固定即移動恐加重內出血與脊椎傷勢）。",
            stats: { safety: -10, control: -12, team: -10, stress: 12 },
            mistake: "聽到護理師提醒疑似骨盆壓痛時，千萬別急著徒手搬人躲雨；先協助轉達警訊、由警消完整固定上板再移動。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "芝薇急忙補充：「剛剛撞擊力道不小又骨盆壓痛，沒固定直接扛會出大事！」老顧點頭改請你先幫忙把防雨毯遞過來並看好外圍人群。"
            },
            next: "node6_wheel"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 6：雨夜現場突發羅盤（4 大可控突發，高壓 >=70 啟動 15 秒催促條）
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：雨夜現場突發羅盤",
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      text: "大馬路救護沒有「擺好錐就永遠安全」。撥動【現場突發羅盤】，面對深夜大雨中瞬間升溫的道路變數——守住最後一道防線，把所有人平安帶回急診廊道。"
    },

    // --- 突發 A：盲彎未減速休旅車疾駛逼近 ---
    c3_eventA_intro: {
      chapter: "突發狀況：彎道未減速來車",
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】上游盲彎突然閃出刺眼高燈，一輛沒打方向燈的休旅車在雨中高速逼近漸變區、車頭幾乎貼著交通錐邊緣滑行！此刻你與團隊正在斜停庇護區內準備上板，你怎麼處置？",
        volunteer: "【現場突變！】你在上游外側人行道清楚看見盲彎衝出一台高速休旅車，完全沒減速跡象、正貼著外側交通錐呼嘯逼近作業區！你怎麼反應？"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻喊停低頭動作、拉全員收進斜停庇護內側並緊盯車頭動向。",
            instructorHint: "正確（遇高速逼近來車立即中斷低頭作業、確認全員無人越出車體庇護與邊線，隨時準備往外側撤離，手冊 p.58–60）。",
            stats: { safety: 7, control: 14, team: 12, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你一喊停，老顧、郝衝與芝薇立刻收緊腳步退靠安全側！斜停救護車車側的紅黃反光條與高剛警員爆閃燈逼得休旅車在漸變區前緊急向左切入內側車道驚險掠過，全員毫髮無傷！"
            },
            next: "ending_evaluation"
          },
          {
            label: "為了讓它看清楚，自己跨出斜停庇護線外舉手電筒朝車頭狂揮！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：離開車體庇護主動跨入活車道攔截高速車流（手冊 p.56, p.59）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "看見來車不減速千萬別自己跨出庇護區去肉身揮燈攔車；留在斜停庇護與外側安全線內盯緊動向才保命。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "相信斜停救護車擋得住，低頭專心把最後兩條固定帶扣完再看。",
            instructorHint: "逼真誘答（過度依賴車體庇護而中斷情境感知，萬一來車失控推撞將毫無逃生反應時間，手冊 p.6, p.56）。",
            stats: { safety: -12, control: -14, team: -6, stress: 14 },
            mistake: "斜停救護車是防線不是無敵金鐘罩；聽見高速來車逼近一定要立刻抬頭停手、確認退路，不能埋頭繼續綁帶子。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "休旅車急煞擦過錐頂呼嘯而過，老顧一把把你拉起身：「有高速車逼近別埋頭做事！救護車擋不住失控大車，隨時抬頭看清退路才能活命！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "穩站人行道外側急吹短哨示警，高舉指揮棒引導它往左切內側！",
            instructorHint: "正確（警戒哨堅守外側安全側、透過哨音與反光指揮棒示警引導，不跨進活車道，手冊 p.58–60）。",
            stats: { safety: 7, control: 14, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "尖銳哨音瞬間讓底下全員抬頭緊戒，耀眼指揮棒加上斜停反光條成功把休旅車引導切進內側車道！高剛警員隨即攔檢開單，老顧朝你喊：「這一哨吹得太關鍵！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "往前踏兩步跨進外側車道揮棒逼它減速，免得它撞上學長們！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：警戒哨不可跨入活車道以肉身攔車（手冊 p.56）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "想保護學長的心情很熱血，但跨進車道肉身攔車擋不住時速 60 以上的休旅車；站在人行道外側吹哨揮棒示警才是保全員之道。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "擔心吹哨會嚇到駕駛亂打方向盤，先安靜揮手看它會不會自己轉。",
            instructorHint: "逼真誘答（錯失提前吹哨預警讓作業區隊友爭取反應時間的黃金兩秒）。",
            stats: { safety: -12, control: -15, team: -8, stress: 14 },
            mistake: "警戒哨的哨子不是拿來嚇駕駛，是拿來第一時間警告作業區隊友抬頭避險的；該吹哨時絕不能猶豫。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "休旅車擦著錐邊呼嘯而過，底下的郝衝嚇出一身冷汗！老顧提醒：「哨音主要是叫我們抬頭警戒的，看到沒減速的車第一拍用力吹下去就對了！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 B：家屬撐深色傘橫越快車道闖入作業區 ---
    c3_eventB_intro: {
      chapter: "突發狀況：家屬橫越車道闖入",
      scene: "c3_rainy_road_crash",
      speaker: "bystander",
      leftChar: "c3_nurse_vest",
      rightChar: "c3_bystander_umbrella",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】騎士家屬接到通知趕來，竟撐著大黑傘直接從對面快車道橫越馬路、哭喊著往作業區衝過來想撲抱傷患！後方內側車道還有車燈正在逼近，你怎麼處置？",
        volunteer: "【現場突變！】剛趕到的家屬情緒激動、撐著大黑傘就要橫跨車道直接闖進緩衝區撲向騎士，內側車道還有車正在開過來！你怎麼處置？"
      },
      roleChoices: {
        emt: [
          {
            label: "大喊請高剛警員與協勤由外側迎護安撫，自己穩住傷患不讓拉扯。",
            instructorHint: "正確（落實分工：外圍交警消協勤從安全側引離，主手專責守護傷患避免二次創傷與脫離庇護區，手冊 p.25, p.58）。",
            stats: { safety: 7, control: 14, team: 14, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "高剛警員立刻吹哨卡住內側車流並把家屬安全引到人行道，芝薇也立刻走過去輕拍家屬肩膀安撫說明傷況，你穩穩把騎士固定上擔架推進車廂，全程零混亂！"
            },
            next: "ending_evaluation"
          },
          {
            label: "丟下固定到一半的傷患，直接衝進內側快車道中間拉住家屬！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：主動衝進無阻擋的內側活車道攔人，極易遭閃避不及來車撞擊（手冊 p.56, p.59）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "為了攔家屬自己衝進內側快車道太危險；快車道交管應大喊請現場員警吹哨控車、從外側安全區呼喊引導過來。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "體諒家屬焦急，讓她進作業區蹲在旁邊握著騎士的手陪著上板。",
            instructorHint: "逼真誘答（讓情緒激動、未著反光裝備的民眾進入車道作業區，極易誤踩油漬滑倒或拉扯造成骨盆脊椎二次傷害）。",
            stats: { safety: -12, control: -14, team: -8, stress: 12 },
            mistake: "雨夜大馬路作業區不能讓沒穿反光背心的家屬蹲在裡面陪護；先請她站到人行道或上車後再溝通才安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "家屬腳下一滑差點撲倒在油膜與擔架上，芝薇連忙扶住並溫和帶回人行道：「學長，等擔架進車廂我再陪家屬講，馬路作業區人越多越危險！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "留守外側邊線大喊導引並配合高剛警員，安全迎護家屬退回人行道。",
            instructorHint: "正確（協勤不衝進快車道、於外側安全側口頭引導並配合警方控車，穩妥安撫家屬，手冊 p.25, p.58）。",
            stats: { safety: 7, control: 14, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "police_tense",
              activeSide: "left",
              text: "高剛警員示意內側來車煞停，你從人行道外側大聲引導並穩穩接住家屬退回騎樓，芝薇也上前陪著安撫說明傷況，作業區絲毫不受影響！"
            },
            next: "ending_evaluation"
          },
          {
            label: "看快車道有車逼近，直接衝進內側快車道一把把家屬拉回來！",
            instructorHint: "觸發 BE-3〈無反光防護盲區擦撞〉：未控車即衝入活車道（手冊 p.56）。",
            stats: { safety: -60, control: -28, stress: 32 },
            mistake: "看見家屬亂衝千萬別跟著衝進內側快車道；大聲呼喊引導並請警方控車，自己穩守安全側才不會變雙重傷亡。",
            triggerBE: "c3_be3_no_vest_lane"
          },
          {
            label: "怕攔住家屬會引發衝突，放她先穿過緩衝區進去跟騎士講兩句話。",
            instructorHint: "逼真誘答（放任無防護人員穿過緩衝區與斷腿區，破壞 TIMA 分區安全底線，手冊 p.58）。",
            stats: { safety: -12, control: -15, team: -8, stress: 14 },
            mistake: "緩衝區內不得有任何人員穿越；遇到情緒激動的家屬，客氣但堅定請她在人行道等候才是保護她。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_bystander_umbrella",
              activeSide: "left",
              text: "家屬一腳差點踩進兩車中間，老顧趕緊喊停把人帶離：「緩衝區是保命空區，誰都不能穿過去，交給我們跟警方溫和攔住就好！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 C：電動機車底盤突竄白煙＋油膜擴散 ---
    c3_eventC_intro: {
      chapter: "突發狀況：電動車底盤突竄白煙",
      scene: "c3_rainy_road_crash",
      speaker: "nurse",
      leftChar: "c3_nurse_vest",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】才剛開始包紮大腿，芝薇突然臉色一變大喊：「學長小心！機車底盤嘶嘶作響、冒出濃密白煙，水面油膜已經流到腳邊了！」這是電池熱失控與閃燃前兆！你怎麼決定？",
        volunteer: "【現場突變！】倒地電動機車底盤突然「嘶」一聲冒出濃密白煙、伴隨刺鼻化學焦味，油膜順著雨水流向作業區！芝薇與郝衝正蹲在旁邊，你怎麼反應？"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻喊停細部包紮！全隊緊急脫困移往上風外側，呼叫車組出水戒備。",
            instructorHint: "正確（手冊 p.56, p.61, p.68：遇起火／電池熱失控立即放棄原地精細處置，採緊急脫困移離熱區並由消防車組佈水線防護）。",
            stats: { safety: 7, control: 15, team: 14, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "「底盤冒煙、緊急脫困！」你與老顧、芝薇一秒同步把傷患平順移至上風人行道，三秒後機車底盤轟然冒出橘紅火舌！提前叫來的消防車組立刻拉水線降溫撲滅，全員平安！"
            },
            next: "ending_evaluation"
          },
          {
            label: "傷口剩最後兩圈繃帶就包完了，叫大家撐 10 秒纏完再一起撤！",
            instructorHint: "觸發 BE-4〈電池熱失控與油膜閃燃〉：低估電動車鋰電池熱失控瞬間噴焰與油膜閃燃速度（手冊 p.56, p.68）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "電動車底盤冒白煙隨時會在幾秒內噴火閃燃，千萬不能想「再撐十秒把繃帶纏完」；人命永遠優先，立刻緊急脫困！",
            triggerBE: "c3_be4_ev_thermal"
          },
          {
            label: "先拿車上小瓶乾粉滅火器蹲近車底噴幾下，確認不燒了再繼續包紮。",
            instructorHint: "逼真誘答（電動車鋰電池熱失控非小型滅火器可輕易撲滅，近距離蹲身反將人員暴露於噴焰與有毒煙霧風險，應先撤人交消防車組水線）。",
            stats: { safety: -14, control: -14, team: -8, stress: 14 },
            mistake: "電動車電池冒煙靠小滅火器壓不住還會吸進毒煙，救護組第一時間是先把傷患跟隊友移往上風安全區，滅火交給消防車組水線！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "老顧一把拽住你往後拉：「鋰電池小滅火器壓不住還會噴毒煙！先拉人上風脫困，滅火交給已經到場的消防車水線！」隨即眾人將傷患移往安全處交接。"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "爆喊「底盤冒煙快緊急脫困！」，先幫淨空上風安全區並引導車組。",
            instructorHint: "正確（協勤第一時間發出撤離警訊並淨空上風撤離動線、引導消防車水線就位，手冊 p.61, p.68）。",
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "你一喊出聲並揮開騎樓圍觀人群，老顧與芝薇立刻將傷患平順移進上風安全區；下一秒車底竄出火舌，被你引導進場的消防車組瞬間出水壓制，全員全身而退！"
            },
            next: "ending_evaluation"
          },
          {
            label: "「剩最後一點包紮而已，我拿小滅火器在旁守著讓你們快纏完！」",
            instructorHint: "觸發 BE-4〈電池熱失控與油膜閃燃〉：延誤緊急脫困且無防火裝備近距面對鋰電池熱失控（手冊 p.68）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "電動車冒白煙與油膜會瞬間閃燃，絕不能為了纏完繃帶拖延撤離，也不能沒穿消防衣就提小滅火器靠過去。",
            triggerBE: "c3_be4_ev_thermal"
          },
          {
            label: "先蹲低湊近車底確認是排氣管水氣還是電池起煙，免得誤報白忙。",
            instructorHint: "逼真誘答（面對明顯焦味與濃密白煙仍近距湊看，極易在爆燃瞬間遭灼傷或吸入毒煙）。",
            stats: { safety: -14, control: -14, team: -6, stress: 14 },
            mistake: "看到濃白煙加刺鼻焦味別湊近去聞或偷看，直接視為起火前兆立刻大喊撤離最安全！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "老顧立刻把你拽退五步：「濃白煙加焦味別湊臉去看！馬上帶傷患撤到上風處交給消防車水線！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // --- 突發 D：酒駕 5D 車輛失控撞飛上游交通錐！（最高張力＋拉住林芝薇撤離） ---
    c3_eventD_intro: {
      chapter: "突發狀況：失控來車撞飛交通錐",
      scene: "c3_rainy_road_crash",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】上游突然爆出刺耳長煞車聲與「碰！碰！」撞擊聲——一台酒駕失控轎車連撞三支交通錐直衝而來！地上還散著紅急救包，身旁的林芝薇一時腳滑愣了半拍！只有兩秒反應時間，你怎麼做？",
        volunteer: "【現場突變！】你眼睜睜看著一台酒駕失控轎車打滑撞飛上游三支橘色交通錐，車頭斜斜朝救護車與作業區滑衝過去！底下所有人正在收拾裝備，只有兩秒反應時間！"
      },
      roleChoices: {
        emt: [
          {
            label: "爆喊「撞錐快撤！」放棄地上器材，一把拉起芝薇與隊友往外側跳離！",
            instructorHint: "正確（手冊 p.56–58：人命遠勝器材，絕不回頭撿急救包、絕不躲兩車之間，全員往外側人行道／護欄外撤離）。",
            stats: { safety: 7, control: 15, team: 15, stress: -5 },
            flags: { juniorTrust: 3 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "police_tense",
              activeSide: "left",
              text: "你一把穩穩拉住芝薇與郝衝跨上外側人行道，失控轎車「砰」一聲擦撞斜停救護車左前角後停死！因為斜停阻擋加上緩衝區夠長，沒人受傷，高剛警員隨即衝上控制酒駕駕駛！芝薇驚魂未定卻眼神發亮：「謝謝你拉我那一把……而且沒回頭去搶器材！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "順手抓起地上剛打開的昂貴血氧機與紅急救包，再跟大家一起撤！",
            instructorHint: "觸發 BE-5〈二次追撞與回頭取物危機〉：致命兩秒回頭彎腰撿器材錯失逃生窗（手冊 p.56, p.58）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "車子都撞飛交通錐衝過來了，急救包跟器材撞壞了局裡會補，人被撞到補不回來！保命瞬間什麼都別撿，先拉人往外側撤！",
            triggerBE: "c3_be5_reentry_gear"
          },
          {
            label: "拉著大家躲進救護車車尾跟倒地機車中間，靠車身當掩護硬扛！",
            instructorHint: "觸發 BE-2〈兩車斷腿區追撞夾擊〉：失控車撞擊上游救護車會直接向前推擠，躲兩車間斷腿區極度致命（手冊 p.57–58）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "躲在救護車正後方或兩車之間就是「斷腿區」，車子一被推撞就會夾殺；唯一退路永遠是往外側人行道或護欄外撤！",
            triggerBE: "c3_be2_crush_zone"
          }
        ],
        volunteer: [
          {
            label: "用力吹長哨爆喊「撞錐了全體往右外撤！」，自己先跨退護欄外側！",
            instructorHint: "正確（警戒哨第一時間發出最高等級撤離長哨並保自身先退至外側安全區，手冊 p.56–58）。",
            stats: { safety: 7, control: 15, team: 16, stress: -5 },
            flags: { juniorTrust: 3 },
            competency: "c3_crisis_evac",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "尖銳長哨撕破雨聲！老顧、郝衝與芝薇瞬間放棄地上裝備全體往外側人行道撤出，失控酒駕車擦撞斜停救護車角停死，全隊零傷亡！老顧用力拍你背：「你那一聲長哨救了整車人！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "衝進車道想把被撞飛的爆閃交通錐跟裝備搶回來免得卡住輪胎！",
            instructorHint: "觸發 BE-5〈二次追撞與回頭取物危機〉：失控車輛高速逼近時嚴禁重返車道撿拾任何錐筒或裝備（手冊 p.56）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "交通錐本來就是拿來換取預警時間的消耗品，撞飛了絕不能回車道去撿！第一秒吹長哨、全員往外側安全區逃生！",
            triggerBE: "c3_be5_reentry_gear"
          },
          {
            label: "怕救護車被撞到，立刻跑回救護車旁敲窗提醒大家別出來待在兩車中間！",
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
  // 5 個事故結局（BE）— 老顧拍肩人話復盤＋手冊條文收合（教官自動展開）
  // ===========================================================================
  badEndings: {
    c3_be1_intersection_crash: {
      id: "c3_be1_intersection_crash",
      stamp: "紅燈\n盲點",
      title: "事故結局 BE-1：紅燈盲點側向撞擊",
      summary: "警報器全開加速闖越紅燈的瞬間，左側大貨車死角內一輛綠燈直行車閃避不及猛力側撞救護車！車身偏移打滑、全員被迫中止任務送醫檢查。",
      violatedRules: [
        "《救護安全手冊》p.40：緊急任務車輛於法律與實務上僅具備「相對路權」，非絕對優先權，仍負高度注意義務。",
        "《救護安全手冊》p.52–53：紅燈直行或視線受阻路口必守「逐段停煞（<=20km/h）、按鳴喇叭、身體前傾、左右探頭」。",
        "《救護安全手冊》p.41：警鳴聲與時間壓力容易誘發隧道視覺與路怒焦躁，更需主動降速把關。"
      ],
      justCulture: "想趕快到場幫傷患我完全懂，但雨天關窗加上大貨車擋視線，綠燈那邊的駕駛真的聽不到也看不到我們。記住一句話：沒平安開到現場，我們就救不了任何人——回溯一次，過紅燈慢慢煞停看清楚再走。"
    },
    c3_be2_crush_zone: {
      id: "c3_be2_crush_zone",
      stamp: "斷腿\n夾擊",
      title: "事故結局 BE-2：兩車斷腿區追撞夾擊",
      summary: "人員停留於救護車與事故車間的狹窄縫隙瞬間，後方濕滑打滑車輛猛力推撞車尾——兩車距離一秒內擠壓歸零，置身「斷腿區」的人員毫無逃生空間！",
      violatedRules: [
        "《救護安全手冊》p.57–58：事故前後車之間為高致死傷之「斷腿區」，緩衝區內須預留至少 10 公尺（雨天加長）且嚴禁任何人員與器材停留。",
        "《救護安全手冊》p.59–60：外側車道事故應採上游 15°–45° 向左斜停（Block Left），讓車尾朝外側安全側並引導車流避開作業區。"
      ],
      justCulture: "誰都會想把車停近一點比較好拿擔架、比較不會淋雨，但大馬路上兩台車中間那塊空隙就是全消防最怕的『斷腿區』。多走那十公尺看起來麻煩，其實是在買全組人的雙腿——點回溯把斜停跟緩衝拉出來。"
    },
    c3_be3_no_vest_lane: {
      id: "c3_be3_no_vest_lane",
      stamp: "暗夜\n盲區",
      title: "事故結局 BE-3：無反光防護或誤闖活車道",
      summary: "傾盆大雨加上深色柏油吸收光線，未穿反光背心或貿然跨進快車道攔車的身影在後方遠光燈裡幾乎完全隱形，來車緊急打滑擦撞造成重傷定格！",
      violatedRules: [
        "《救護安全手冊》p.11：道路勤務下車前必穿高能見度反光背心，讓後方駕駛於百公尺外即可辨識。",
        "《救護安全手冊》p.56, p.59：嚴防雨夜視距不足與 5D 駕駛人，下車須具備防禦視野，警戒人員嚴守路緣外側安全區、絕不跨入活車道攔車。"
      ],
      justCulture: "在救護車裡覺得外面看得很清楚，其實從後面開過來的人看雨夜暗色衣服幾乎是透明的。不管多急、不管熟人在不在前面，背心沒穿好不下車、雙腳絕不跨進快車道——喘口氣，回溯重演一次。"
    },
    c3_be4_ev_thermal: {
      id: "c3_be4_ev_thermal",
      stamp: "油膜\n閃燃",
      title: "事故結局 BE-4：電池熱失控與油膜閃燃",
      summary: "為了纏完最後幾圈繃帶延誤脫困，倒地電動機車底盤在三秒內爆出高壓橘紅噴焰並引燃腳邊油膜！濃煙與烈焰瞬間吞沒作業區，人員被迫驚險翻滾灼傷。",
      violatedRules: [
        "《救護安全手冊》p.56, p.68：進場應辨識油漬散落物與起火熱區，一旦出現電池冒白煙等熱失控前兆，立即停止原地細部處置並執行緊急脫困。",
        "《救護安全手冊》p.61：道路車禍建議派遣救護車＋消防車車組，遇漏油或冒煙立即交由消防車佈署水線防護。"
      ],
      justCulture: "看到傷口快包完都會捨不得喊停，但電動車底盤冒白煙跟油膜一旦燒起來只要兩三秒，誰都來不及。遇到冒煙別跟它賭，先拉傷患跟隊友撤往上風處，滅火交給消防車水線——回溯果斷喊撤吧。"
    },
    c3_be5_reentry_gear: {
      id: "c3_be5_reentry_gear",
      stamp: "搶物\n涉險",
      title: "事故結局 BE-5：二次追撞與回頭取物危機",
      summary: "失控酒駕車輛撞飛交通錐直衝而來的生死兩秒，轉身回車道想搶回散落的急救包與交通錐——彎腰的瞬間刺眼遠光燈已逼至眼前，任務緊急喊卡！",
      violatedRules: [
        "《救護安全手冊》p.56–58：面臨 5D 酒駕失控車輛二次追撞威脅時，人員生命永遠高於任何器材，第一時間棄物往外側護欄／人行道撤離。",
        "《救護安全手冊》p.6：情境感知與人員自身安全為一切救護任務最高指導原則。"
      ],
      justCulture: "我懂大家愛惜公發器材、血氧機跟急救包都很貴，但裝備撞壞了簽個報廢單就有新的，你跟學妹被撞到了拿什麼賠？聽見撞錐聲什麼都別回頭拿，拉著人直接往外側跳開就對了——回溯再走一次！"
    }
  }
};
