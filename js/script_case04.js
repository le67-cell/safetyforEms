/**
 * 活著返隊｜All Buddies Come Back Home! — 第四卷劇本：《寒夜急病：99% 的假象》
 * =========================================================================
 * 【設計基準與官方教材依據】
 * 1. 主題：台灣北部寒流傍晚 18:10 實務案件改編——原通報 72 歲阿嬤頭暈無力急病救護，
 *    入屋後隨身氣體偵測器狂叫跳值，立即全戶撤離至室外新鮮空氣區；
 *    於室外常規測血糖＋生命徵象＋神經學＋SAMPLE 問出「緊鄰加蓋封閉違建陽台（曬滿厚重冬衣＋室外型燃氣熱水器）」
 *    之長期慢性加急性一氧化碳中毒暴露史；不被救護車 SpO2 99% 碳氧血紅素偽正常假象誤導，
 *    堅持給 NRM 10–15 L/min 純氧（充飽儲氣袋）＋寒流關窗蓋毛毯保暖（切外氣循環）；
 *    到院於急診檢傷台依 ISBAR 標準順序向院內值班護理師「林芝薇」與醫師完整組句交班。
 * 2. 隱藏跨卷彩蛋（非必然觸發）：
 *    全趟零失誤且完整落實隨身氣體偵測器實測、警報即刻撤離、室外內科排除、不被 99% 血氧誤導與 ISBAR 正確順序交班，
 *    方解鎖「林芝薇決定報名救護志工」隱藏彩蛋與專屬結尾圖；否則維持一般平安返隊結尾。
 * 3. 官方教材依據（皆已逐頁核對工作區教材）：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      p.7（班前功能測試）、p.25（TRM 事前簡報與守望）、p.32（正常化偏差）、
 *      p.68–70（毒氣與隱形熱區安全評估及緊急撤離）、
 *      p.84–86, p.91–92（勿單憑 SpO2 判斷呼吸、D 必排除低血糖、高齡非典型虛弱、圖 5-3 ISBAR 結構化交接架構）。
 *    - 參考教科書：
 *      血氧與給氧章（標準血氧機無法區分 O2Hb 與 COHb；疑似 CO 中毒給 NRM 100% 純氧 10–15 L/min 並確認儲氣袋充飽）、
 *      後送醫院章（評估具高壓氧 HBO 處置能力之責任醫院）、
 *      第 7 章第 9 節（室內 CO 中毒先開屋內窗戶或移往通風處；農藥等刺鼻揮發物送醫始開救護車窗）、
 *      第 12 章表 12-4 p.351（ISBAR 交班五步驟：I 自我介紹→S 情況→B 背景→A 評估→R 建議）、
 *      第 13 章〈有毒氣體中毒〉（一氧化碳屬化學窒息性氣體、立即帶離暴露源、人數超過負荷請求支援、必要時著 SCBA）。
 * 4. 嚴守去品牌化與感控寫實細節：
 *    - 全文不出現任何偵測器廠牌，一律稱「隨身氣體偵測器」。
 *    - 本卷林芝薇於醫院急診室值班，一律穿著院內淺藍綠護師服（c3_nurse_hospital.png）。
 */
window.CASE_04 = {
  id: "case04_winter_co",
  volumeTag: "第四卷",
  shortTitle: "寒夜急病",
  themeBadge: "寒夜急病・現場鑑別",
  title: "第四卷・寒夜急病：99% 的假象",
  subtitle: "寒流傍晚住宅急病・現場安全評估與急診交班",
  summary: "寒流傍晚 18:10，北部老舊公寓二樓 72 歲阿嬤頭暈無力，門窗緊閉的屋內忽然響起陣陣急促蜂鳴……",
  tacticalMapId: "apt_co_balcony",
  tacticalZoomTitle: "二樓公寓與加蓋封閉違建陽台・環境戰術圖",
  tacticalChoicePrefix: "處置",
  ppePanelLabel: "現場與鑑別檢核（點擊看說明）",
  ppeSectionTitle: "現場與鑑別檢核",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "ending_safe_return",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 寒夜歸隊，全部弟兄平安回家",
  startNode: "intro_cold",
  stationTrackNodes: ["intro_cold", "intro_dispatch", "intro_senior", "node1_prep"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 20 },
  initialFlags: {
    detectorTested: false,
    checkedO2Bg: false,
    didBrief: false,
    silentBeeperTrap: false,
    evacuatedImmediately: false,
    ruledOutMedical: false,
    spottedSpo2Trap: false,
    spo2Hesitated: false,
    sharpHandover: false,
    coShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "鑑別洞察",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "co_detector",
      name: "隨身氣體偵測器",
      shortName: "氣體偵測器",
      tier: "highrisk",
      icon: "detector",
      desc: "班前確實開機歸零與警報實測，夾在胸前呼吸帶高度不靜音，避免一氧化碳無色無味隱形暴露（手冊 p.7, p.68）。"
    },
    {
      id: "evac_fresh_air",
      name: "先撤至室外通風區",
      shortName: "先撤通風",
      tier: "highrisk",
      icon: "evac",
      desc: "偵測器一叫跳值就代表現場空氣不安全，先喊停屋內量測，把病患跟同住家人都帶到室外新鮮空氣處（參考教科書第 13 章）。"
    },
    {
      id: "rule_out_med",
      name: "室外測血糖與問病史",
      shortName: "排除內科",
      tier: "standard",
      icon: "medical",
      desc: "退到戶外後仍須照規矩測血糖、量生命徵象、做中風檢查與問過去／現病史，排除低血糖等內科問題並找出長期暴露源（手冊 p.84–86）。"
    },
    {
      id: "high_flow_o2",
      name: "高流量純氧面罩與保暖",
      shortName: "高濃給氧",
      tier: "standard",
      icon: "oxygen",
      desc: "標準指夾血氧機分不出碳氧血紅素（COHb）跟正常帶氧血紅素，別被 SpO2 99% 騙過去！須給非再吸入面罩 10–15 L/min（先充飽儲氣袋），寒流中關窗蓋毛毯保暖並切外氣循環（手冊 p.85；參考教科書）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 章〈安全文化與勤務準備〉（p.7）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 2 章〈團隊資源管理與情境感知〉（p.25, p.32）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 4 章〈操作與現場安全〉（p.68–70）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 5 章〈臨床照護與交接安全〉（p.84–86, p.91–92 圖 5-3 ISBAR）",
    "參考教科書：第 7 章中毒通則、第 12 章表 12-4 ISBAR（p.351）、第 13 章〈有毒氣體中毒〉"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_calm" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯 EMT", defaultSprite: "partner_eager" },
    grandma: { id: "grandma", name: "二樓阿嬤（72歲）", title: "現場個案・頭暈無力", defaultSprite: "c4_grandma_weak" },
    family: { id: "family", name: "同住家屬", title: "阿嬤兒媳", defaultSprite: "c4_family_winter" },
    nurse: { id: "nurse", name: "林芝薇", title: "轄區急診室護理師（院內值班）", defaultSprite: "c3_nurse_hospital" },
    doctor: { id: "doctor", name: "急診檢傷醫師", title: "責任醫院急診部", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導鑑別",
      summary: "擔任第一線主手，負責出勤前裝備檢查、現場安全評估、臨床處置與院端交班。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤觀察",
      summary: "同層級協勤搭檔，主動提醒學長裝備與屋內環境盲點、協助拉開撤離動線、清點同住家人與補齊現場細節。"
    }
  ],

  chapters: [
    { id: "intro_cold", label: "序幕：18:10 寒流傍晚救護派遣" },
    { id: "node1_prep", label: "節點 1：發車前裝備檢查" },
    { id: "node2_co_alarm", label: "節點 2：二樓公寓偵測器狂叫" },
    { id: "node3_outdoor_assess", label: "節點 3：戶外評估與問病史" },
    { id: "node4_tactical", label: "節點 4：二樓公寓實景巡檢與處置" },
    { id: "node5_spo2_trap", label: "節點 5：救護車後艙・送醫途中處置" },
    { id: "node6_wheel", label: "節點 6：119 現場無線電突發插播" },
    { id: "node7_er_handover", label: "節點 7：急診檢傷台・結構化順序交班" }
  ],

  /**
   * 轉盤事件定義（零劇透標籤，四條分支均匯入節點 7 急診檢傷台交班）
   */
  wheelEvents: [
    { id: "A", shortTitle: "浴室水聲", title: "突發狀況：屋裡還有人在洗澡", instructorLabel: "孫子仍在二樓浴室洗澡未撤出（漏清點即觸發 BE-5）", tag: "準備關車門時家屬臉色一變，想起浴室還有人", color: "#8f241f", targetNode: "c4_eventA_intro" },
    { id: "B", shortTitle: "折返開扇", title: "突發狀況：家屬想回樓上開電扇", instructorLabel: "家屬欲折返開抽風機與電扇（電器火花與二次暴露風險）", tag: "家屬轉身往樓梯衝，喊著要上去開窗開抽風機", color: "#7c4b1e", targetNode: "c4_eventB_intro" },
    { id: "C", shortTitle: "中途轉診", title: "突發狀況：車上想吐又要求去診所", instructorLabel: "車上噁心防嗆氣道保護＋堅持送高壓氧責任醫院", tag: "阿嬤半路突然乾嘔，家屬拜託先停轉角診所", color: "#25495c", targetNode: "c4_eventC_intro" },
    { id: "D", shortTitle: "同層頭暈", title: "突發狀況：隔壁住戶開門也說頭暈", instructorLabel: "多傷患暴露應立即請求增援與消防五用偵檢（教科書 p.372）", tag: "隔壁鐵門打開，鄰居扶著扶手喊頭暈想吐", color: "#314a34", targetNode: "c4_eventD_intro" }
  ],

  competencies: [
    { id: "c4_detector_test", plainLabel: "發車前真的按開隨身氣體偵測器並夾胸前", label: "班前氣體偵測器功能性實測與呼吸帶佩戴（拒絕紙上打勾）", ref: "手冊 p.7, p.32" },
    { id: "c4_evac_immediate", plainLabel: "偵測器一叫先帶人撤到戶外，不留屋內量血壓", label: "CO 警報鳴響一秒喊撤、全戶移至室外新鮮空氣區與 SCBA 偵檢申請", ref: "手冊 p.68–70；參考教科書第 13 章" },
    { id: "c4_rule_out_medical", plainLabel: "戶外照規矩測血糖、問出陽台熱水器長期暴露史", label: "室外常規測血糖、神經學評估與 SAMPLE 病史排除內科共病", ref: "手冊 p.84–86, p.92" },
    { id: "c4_spo2_nrm", plainLabel: "不被血氧機 99% 騙過去，堅持給高流量純氧並充飽儲氣袋", label: "辨識 COHb 偽正常 SpO2 陷阱、NRM 10–15 L/min 充飽儲氣袋與寒流保暖", ref: "手冊 p.85；參考教科書血氧與給氧章" },
    { id: "c4_er_isbar", plainLabel: "依 ISBAR 順序（自我介紹→情況→背景→評估→建議）完整急診交班", label: "ISBAR 結構化交班五步驟（暴露濃度、慢性陽台暴露史、排除內科與 HBO 建議）", ref: "手冊 p.91–92（圖 5-3）；參考教科書 p.351（表 12-4）" }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "寒夜這趟先喊卡・幸好只是演練",
      comment: "老顧幫你倒了杯熱茶：「一氧化碳最賊的地方，就是沒味道還把血氧機騙得漂漂亮亮。剛才漏掉那一步在現場會連累整組人——先喘口氣，按回溯再走一次把順序記熟。」"
    },
    perfectEmt: {
      seal: "準時\n交班",
      title: "08:00 準時交班・寒夜這趟靠得住",
      comment: "老顧拍著你肩膀笑出來：「這趟太穩了！沒把寒流急病當小案敷衍，偵測器響了馬上帶人撤、在外面照規矩測血糖排內科，還沒被血氧 99% 騙過去——剛才連急診醫師都在誇你，活著返隊就是靠這套真功夫！」"
    },
    perfectVolunteer: {
      seal: "準時\n交班",
      title: "08:00 準時交班・眼明手快的好搭檔",
      comment: "老顧拍拍你肩膀：「今晚要不是你出門前多問那句偵測器、進屋又注意到那個封死曬滿冬衣的後陽台，整組人差點被當普通老人急病帶偏！能幫大家抓出無聲陷阱，有你在旁邊真的安心很多。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安交班・差一點就滿分",
      comment: "老顧把保溫杯遞給你：「阿嬤平安送進急診評估高壓氧就是最大的事！剛才中間有個細節稍微險了一點，記起來下次寒流夜補上，下回連急診學妹都會刮目相看。」"
    },
    nearMiss: {
      seal: "八字\n夠重",
      title: "寒夜驚險過關・下次別靠運氣",
      comment: "老顧拉張板凳坐你旁邊：「一氧化碳不會給人第二次機會，剛才全靠隊友補位才沒出事。趁記憶還熱把下面提醒順過一遍，下趟寒流值班別再省步驟了。」"
    }
  },

  /**
   * 嚴格非必然觸發之隱藏跨卷彩蛋：
   * 必須「全趟 0 失誤」且同時滿足 5 項核心專業條件，方解鎖林芝薇正式決定報名救護志工＋專屬交班結尾圖！
   */
  juniorEpilogue: {
    requireZeroMistakes: true,
    requiredFlags: ["detectorTested", "evacuatedImmediately", "ruledOutMedical", "spottedSpo2Trap", "sharpHandover"],
    forbidFlag: "coShortcut",
    speakerName: "林芝薇（急診室護理師）",
    avatarKey: "c3_nurse_hospital",
    badge: "隱藏跨卷彩蛋解鎖・林芝薇決定報名救護志工",
    unlockEndingCgKey: "c4_ending_er_handover",
    unlockEndingCgCaption: "活著返隊｜All Buddies Come Back Home! — 急診檢傷台完整交班，林芝薇決定報名救護志工",
    codexHiddenTitle: "急診學妹決定報名救護志工",
    codexHiddenHint: "全趟零失誤並妥善完成行前檢點、現場安全處置與急診順序交班即可解鎖",
    text: "交班完趁著檢傷台難得空出半分鐘，穿著院內淺藍綠護師服的林芝薇快步走到急診玻璃門內側叫住你，有點不好意思卻很認真地說：「{{playerName}}學長，剛剛醫師還在說你們這趟抓得超準！我以前一直以為救護車就是把人安全載來醫院就好，今天看你們從進門聽偵測器先撤、在外面測血糖排內科，到沒被 99% 血氧騙過去還問出熱水器位置——原來在進急診門之前，你們就已經先救了阿嬤一命。我決定了，這禮拜排休我就去你們分隊報名救護志工，到時候換你帶我喔！」"
  },

  nearMissStamps: [
    {
      id: "nm_silent_beeper",
      flagKey: "silentBeeperTrap",
      seal: "耳朵\n真尖",
      stampName: "還好學長耳朵尖・差點沒聽見偵測器",
      title: "還好學長耳朵尖・差點沒聽見偵測器",
      codexHint: "發車前跳過隨身氣體偵測器實測，全靠老顧胸前那顆響起才逃過一劫",
      badgeNote: "「點班表不要只打勾，要真的測試過！」氣體偵測器沒開機或丟車上，遇上無色無味一氧化碳等於閉著眼睛走進屋！",
      comment: "老顧敲了敲自己胸前那顆黃黑色偵測器：「剛才要不是我這顆晚幾秒響起來，我們三個人已經在二樓跟著阿嬤一起頭暈了！下次寒流夜出車前，自己胸前那顆一定先按開測過。」"
    },
    {
      id: "nm_spo2_fooled",
      flagKey: "spo2Hesitated",
      seal: "九九\n迷思",
      stampName: "99% 的溫柔陷阱・差點被血氧機騙了",
      title: "99% 的溫柔陷阱・差點被血氧機騙了",
      codexHint: "看見血氧機亮 99% 一度調低氧氣流量沒充飽儲氣袋，還好半路補救",
      badgeNote: "標準指夾血氧機分不出碳氧血紅素跟正常帶氧血紅素！懷疑一氧化碳中毒一律給高流量純氧面罩 10–15 L/min 並先充飽儲氣袋，寒流中關窗蓋毛毯保暖、空調切外氣循環即可。",
      comment: "老顧指了指面罩下面的儲氣袋：「大面罩流量沒開到 10 到 15 公升，阿嬤一吸氣袋子整個吸扁，反而吸不到高濃度純氧！還好半路有拉高流量，記住這次以後別再調低了。」"
    }
  ],

  nodes: {
    // =========================================================================
    // 序幕：18:10 寒流傍晚分隊日常（完全不提前破梗熱水器或一氧化碳！）
    // =========================================================================
    intro_cold: {
      chapter: "序幕：18:10 寒流傍晚值班室",
      scene: "station_night",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      silentStart: true,
      typewriter: true,
      text: "北部寒流南下，氣溫掉到只剩 11 度，傍晚六點多外頭已經全黑。餐桌上剛買回來熱騰騰的便當跟貢丸湯才打開蓋子，郝衝搓著手笑說：「今天應該能趁熱吃完晚餐吧？」",
      next: "intro_dispatch"
    },

    intro_dispatch: {
      chapter: "序幕：18:11 救護派遣",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      onEnterSfx: "dispatch",
      typewriter: true,
      text: "筷子才剛拿起來，鈴聲就響了——「分隊救護！舊社區公寓二樓一般急病，72 歲阿嬤頭暈、全身沒力氣、講話慢吞吞，家屬在場，請出勤。」",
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
        emt: "郝衝嘆了口氣把筷子一放、抓起急救包：「天氣這麼冷，阿嬤頭暈沒力八成低血糖或血壓高啦，我們快出門！」老顧邊拉外套拉鍊邊看你：「{{playerName}}，天冷進住家案別偷懶，發車前先確認哪兩件事？」",
        volunteer: "郝衝把便當蓋回去就往車庫跑：「老人家頭暈沒力，大概血糖或血壓問題吧，我們快上車！」老顧回頭問同車協勤的你：「{{playerName}}，寒流天跑住家急病案，上車前你會先提醒大家確認哪兩件事？」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1：發車前整備（4 選 2，每局洗牌；全去品牌與書面詞）
    // =========================================================================
    node1_prep: {
      type: "prep",
      maxActions: 2,
      chapter: "節點 1：發車前裝備檢查",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      prepFinishNote: "（確認完畢，救護車開進 11 度的寒風夜色，五分鐘後到了老舊公寓巷口。）",
      prepRemainNote: "（還可以再確認 1 項發車前準備。）",
      dynamicText: {
        emt: "冷風從鐵捲門縫灌進車庫，發車前你決定先做好哪【2 件事】？",
        volunteer: "準備出發跑這趟寒流急病案，你會先提醒學長跟自己做好哪【2 件事】？"
      },
      rolePrepActions: {
        emt: [
          {
            id: "c4_prep_detector",
            instrumentCheck: "gas_detector_prep",
            label: "把配發的隨身氣體偵測器拿出來檢查並佩戴好。",
            instructorHint: "正確（手冊 p.7 班前功能性實測；物理性質與職安實務基準：長按開機確認 FAS? 歸零，因 CO 比重約 0.967 接近空氣易均勻擴散，須夾於胸前領口呼吸帶且感測口朝外）。",
            wearOutcomes: {
              chest: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "已長按開機完成新鮮空氣歸零，夾於胸前領口呼吸帶（距口鼻 15–30 公分、感測口朝外）並戴好口罩手套" },
                feedback: "你長按開機確認蜂鳴紅燈與新鮮空氣歸零正常，再把偵測器夾在胸前反光背心領口處、感測口朝外。老顧點頭笑說：「對，點班表不要只打勾，要真的測試過！一氧化碳比重約 0.967 跟空氣差不多、會均勻擴散，夾胸前呼吸帶才測得到你真正吸進去的空氣。」",
                stats: { safety: 8, control: 8, team: 4, stress: -5 },
                flags: { detectorTested: true },
                competency: "c4_detector_test"
              },
              waist: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "開機歸零正常；原夾腰間皮帶，經老顧以呼吸帶與衣物遮蔽風險提醒後改夾胸前領口" },
                feedback: "你把開好機的偵測器夾到腰間黑色勤務皮帶上，老顧立刻伸手叫住你：「等等！掛腰帶看起來順手，但彎腰評估或套外套就會把上緣進氣口蓋住，離口鼻遠、紅燈閃了餘光也看不到！一氧化碳比重約 0.967 跟空氣幾乎等重，一定要夾胸前領口呼吸帶才準！」說完幫你改夾回胸前。",
                stats: { safety: -4, control: -6, team: 2, stress: 6 },
                flags: { detectorTested: true },
                mistake: "將隨身氣體偵測器夾在腰間勤務皮帶，未佩戴於胸前領口呼吸帶（離口鼻遠且易被衣物遮蔽進氣口）"
              },
              floor: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "開機歸零正常；原掛腳邊急救包低處，經老顧區分 CO(0.967) 與液化石油氣(1.5) 比重差異後改夾胸前" },
                feedback: "你順手把偵測器掛到地上急救包底端，老顧搖頭叫住你：「別把一氧化碳跟桶裝瓦斯搞混啦！桶裝瓦斯比重約 1.5 才會沉在地板，一氧化碳比重約 0.967 跟空氣差不多，遇熱對流會均勻擴散甚至從上方氣窗灌進屋！掛在腳邊不但容易撞壞淋濕，還可能比口鼻更晚響，要夾胸前呼吸帶！」說完幫你改夾回胸前。",
                stats: { safety: -4, control: -6, team: 2, stress: 6 },
                flags: { detectorTested: true },
                mistake: "誤認一氧化碳會沉積地面而將偵測器掛於腳邊低處（CO 比重約 0.967 接近空氣，須夾於胸前呼吸帶）"
              }
            }
          },
          {
            id: "c4_prep_o2_bg",
            label: "檢查車上氧氣瓶壓力、給氧面罩與血糖機電量。",
            instructorHint: "正確（手冊 p.7 器材實測；提前確認高流量氧氣與血糖機可用，排除內科與缺氧雙重情境）。",
            feedback: "你轉開氧氣閥確認壓力夠、面罩儲氣袋沒破，順手按開血糖機確認有電有試紙。郝衝笑說：「不管是低血糖還是要給大流量氧氣都能馬上用！」",
            stats: { safety: 6, control: 8, team: 4, stress: -3 },
            flags: { checkedO2Bg: true }
          },
          {
            id: "c4_prep_brief",
            label: "跟老顧、郝衝講好進屋分工，邊看病人邊巡環境。",
            instructorHint: "正確（手冊 p.25 TRM 事前簡報；寒流室內急病進門前先約定環境掃視與守望分工）。",
            feedback: "你跟老顧、郝衝在車上先講好：「進二樓別一頭埋下去量血壓，先瞄一眼屋裡通不通風、家裡有幾個人！」老顧點頭笑說：「這習慣養得不錯。」",
            stats: { safety: 6, control: 6, team: 10, stress: -4 },
            flags: { didBrief: true }
          },
          {
            id: "c4_prep_skip_det",
            label: "早班點班表都打過勾了，先拎急救包跟毛毯發車。",
            instructorHint: "風險陷阱（手冊 p.7, p.32 正常化偏差）：只信交班表打勾、跳過隨身氣體偵測器實測與佩戴，把寒流急病預設為單純內科！",
            feedback: "你瞄了一眼牆上打滿勾的早班檢點表，拎了急救包跟毛毯就先上車，隨身氣體偵測器忘了按開也留在副駕置物格。老顧淡淡說了句：「點班表不要只打勾，希望今天真的只是血糖低啊……」",
            stats: { safety: -12, control: -8, team: -4, stress: 10 },
            flags: { silentBeeperTrap: true },
            mistake: "只憑交班表打勾就直接發車，沒有實測並佩戴隨身氣體偵測器"
          }
        ],
        volunteer: [
          {
            id: "c4_v_prep_detector",
            instrumentCheck: "gas_detector_prep",
            label: "戴好口罩手套，順口跟學長拿備用氣體偵測器檢查佩戴。",
            instructorHint: "正確（手冊 p.7, p.25：協勤主動確認並實測備用偵測器，並依 CO 比重 0.967 原則夾於胸前領口呼吸帶）。",
            wearOutcomes: {
              chest: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "已戴好口罩手套，完成備用隨身氣體偵測器長按開機歸零並夾於胸前領口呼吸帶" },
                feedback: "你戴好口罩手套，長按開機確認備用偵測器蜂鳴與新鮮空氣歸零正常，穩穩夾在胸前反光背心領口、感測口朝外。郝衝愣了一下趕快摸自己領口：「靠，差點忘記開！還好你有提醒！」老顧也點頭肯定你懂呼吸帶佩戴位置。",
                stats: { safety: 8, control: 8, team: 8, stress: -5 },
                flags: { detectorTested: true },
                competency: "c4_detector_test"
              },
              waist: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "完成開機歸零；原夾腰間皮帶，經老顧指導呼吸帶原理後改夾胸前領口" },
                feedback: "你測完開機歸零順手夾到腰間皮帶旁，老顧笑著提醒你：「幫忙測儀器很細心，不過別掛腰帶喔！一彎腰或拉外套就會擋住進氣孔，離口鼻也太遠。一氧化碳比重約 0.967 跟空氣差不多，夾胸前領口呼吸帶才測得準、餘光也看得到紅燈！」說完幫你改夾胸前。",
                stats: { safety: -4, control: -6, team: 4, stress: 6 },
                flags: { detectorTested: true },
                mistake: "將備用隨身氣體偵測器夾於腰間皮帶，未夾於胸前領口呼吸帶（易被衣物遮蔽且離口鼻過遠）"
              },
              floor: {
                ppeOn: ["co_detector"],
                ppeNote: { co_detector: "完成開機歸零；原掛腳邊急救包低處，經老顧說明 CO 比重 0.967 特性後改夾胸前呼吸帶" },
                feedback: "你把測好的偵測器扣到地上急救包低處，老顧連忙叫住你：「別跟桶裝瓦斯（比重約 1.5 沉地面）搞混了！一氧化碳比重約 0.967 幾乎跟空氣等重，在室內會隨氣流均勻擴散，掛腳邊反而容易碰撞又比口鼻晚反應，要夾在胸前領口呼吸帶才安全！」說完幫你改夾胸前。",
                stats: { safety: -4, control: -6, team: 4, stress: 6 },
                flags: { detectorTested: true },
                mistake: "誤認一氧化碳會沉積於地面而將偵測器掛在腳邊急救包低處（CO 比重約 0.967，應夾胸前呼吸帶）"
              }
            }
          },
          {
            id: "c4_v_prep_o2_bg",
            label: "幫學長確認急救包裡的血糖機、血氧機跟給氧面罩。",
            instructorHint: "正確（手冊 p.7 班前檢點與器材協作，確保到場評估與高濃度給氧零延誤）。",
            feedback: "你拉開急救包跟氧氣袋，快速確認血糖機試紙、血氧機跟高流量氧氣面罩都在。老顧笑說：「有你在旁邊幫點器材，出門省心一半。」",
            stats: { safety: 6, control: 8, team: 6, stress: -3 },
            flags: { checkedO2Bg: true }
          },
          {
            id: "c4_v_prep_brief",
            label: "先問老顧進屋站位分工，幫忙顧玄關動線跟點人數。",
            instructorHint: "正確（手冊 p.25 TRM 事前分工，確立協勤外圍觀察與撤離動線守望角色）。",
            feedback: "你主動跟老顧確認：「學長，等等進二樓我先顧玄關動線、順便看屋裡環境跟問家屬裡面有幾個人！」老顧點頭：「最怕大家都埋頭看病人沒人看環境，這個交給你最穩。」",
            stats: { safety: 6, control: 6, team: 10, stress: -4 },
            flags: { didBrief: true }
          },
          {
            id: "c4_v_prep_skip",
            label: "先幫把急救包跟毛毯放後座，裝備交班點過了先出發。",
            instructorHint: "風險陷阱（手冊 p.7, p.25, p.32）：預設學長都已點好班表、沒有主動互相提醒實測隨身氣體偵測器，容易讓團隊集體漏掉盲點！",
            feedback: "你俐落地幫大家把急救包跟毛毯放上後座，想說學長們平常班表都點過了就沒多問。結果郝衝急著發車，真的把胸前氣體偵測器忘在車上沒開機。",
            stats: { safety: -12, control: -8, team: -4, stress: 10 },
            flags: { silentBeeperTrap: true },
            mistake: "預設交班表已檢核完成，未主動提醒團隊實測並攜帶隨身氣體偵測器"
          }
        ]
      },
      next: "node2_co_alarm"
    },

    // =========================================================================
    // 節點 2：二樓緊閉公寓 — 隨身氣體偵測器突然狂叫！（真正的臨場轉折！）
    // =========================================================================
    node2_co_alarm: {
      type: "choice",
      liveInstrument: "co_alarm_meter",
      livePeakPpm: 115,
      chapter: "節點 2：二樓公寓・偵測器突然狂叫",
      scene: "c4_winter_apt_balcony",
      speaker: "grandma",
      leftChar: "c4_grandma_weak",
      rightChar: "c4_family_winter",
      activeSide: "left",
      onEnterSfx: "coAlarm",
      typewriter: true,
      dynamicText: {
        emt: "二樓公寓為了擋冷風把鋁窗全關緊，屋裡悶熱，後方浴室傳來淋浴水聲。72 歲阿嬤坐在床邊臉頰微紅、眼神有點渙散：「我頭好重、沒什麼力氣……」才跨進房門兩步，胸前隨身氣體偵測器突然爆出尖銳「嗶！嗶！嗶！」紅燈狂閃，螢幕 CO 數值一路衝到 115 ppm！你怎麼做？",
        volunteer: "二樓客廳暖悶、鋁窗全關得密不透風，後方浴室傳來淋浴水聲。72 歲阿嬤扶著額頭說頭好暈，才往前走幾步，現場隨身氣體偵測器突然尖銳狂叫、紅燈狂閃，螢幕 CO 飆破 115 ppm！家屬愣住說沒聞到瓦斯味，你怎麼提醒學長？"
      },
      roleChoices: {
        emt: [
          {
            label: "馬上喊停！「數值破百了，大家先出去！」扶阿嬤跟家屬先撤到戶外。",
            instructorHint: "正確（手冊 p.68–70；參考教科書第 13 章）：CO 破百已屬化學窒息熱區，先離暴露源再評估！",
            ppeOn: ["evac_fresh_air"],
            ppeNote: { evac_fresh_air: "聽見氣體偵測器破百立刻喊停，先把阿嬤與家屬帶到戶外新鮮空氣處" },
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_serious",
              rightChar: "c4_grandma_weak",
              activeSide: "left",
              text: "你一秒拉高音量：「一氧化碳警報破百了，全部先出去、別待在屋裡！」你和老顧一左一右把阿嬤扶起來，一邊叫兒媳趕快跟上，整組人先撤到一樓戶外透氣。"
            },
            stats: { safety: 10, control: 8, team: 6, stress: -6 },
            flags: { evacuatedImmediately: true },
            competency: "c4_evac_immediate",
            next: "node3_outdoor_assess"
          },
          {
            label: "阿嬤意識還清楚、外面又才 11 度，先在床邊花兩分鐘量完血壓跟血糖再扶下樓。",
            instructorHint: "致命紅線（BE-2）：在 CO 破百室內停留處置，救護員與家屬將於數分鐘內集體中毒頭暈！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "偵測器 CO 數值破百還留在屋內量血壓測血糖，陷入高濃度毒氣環境。",
            triggerBE: "c4_be2_stay_indoors"
          },
          {
            label: "屋裡完全沒瓦斯味、大家也沒不舒服，機器可能天冷誤報，先按靜音免得嚇到阿嬤。",
            instructorHint: "致命紅線（BE-1）：一氧化碳無色無味無刺激性！關掉偵測器警報等同失去唯一保命警鐘！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "因為沒聞到瓦斯味就關掉隨身氣體偵測器警報，失去無色無味一氧化碳唯一預警。",
            triggerBE: "c4_be1_detector_off"
          }
        ],
        volunteer: [
          {
            label: "立刻拉開大門清出走道，大喊「學長破百了，先帶阿嬤跟阿姨下樓！」",
            instructorHint: "正確（手冊 p.68–70；參考教科書第 13 章）：第一拍開門清出撤離動線、全數退往新鮮空氣處！",
            ppeOn: ["evac_fresh_air"],
            ppeNote: { evac_fresh_air: "第一時間拉開大門清出撤離動線，協助帶阿嬤與家屬撤到戶外新鮮空氣處" },
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_serious",
              rightChar: "c4_grandma_weak",
              activeSide: "left",
              text: "你馬上頂住玄關大門清出通道，大聲提醒：「學長，偵測器破百了先出去！阿姨快跟我們先下樓透氣！」老顧跟郝衝立刻扶起阿嬤，所有人一起退到一樓外面。"
            },
            stats: { safety: 10, control: 8, team: 8, stress: -6 },
            flags: { evacuatedImmediately: true },
            competency: "c4_evac_immediate",
            next: "node3_outdoor_assess"
          },
          {
            label: "外面 11 度怕阿嬤冷，先遞血壓計跟血糖機給學長在床邊量完基本數值再下樓。",
            instructorHint: "致命紅線（BE-2）：偵測器已跳破百 ppm，留在屋內遞器材量數值會讓全隊陷入有毒環境！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "偵測器 CO 數值破百還留在屋內量血壓測血糖，陷入高濃度毒氣環境。",
            triggerBE: "c4_be2_stay_indoors"
          },
          {
            label: "看屋裡沒瓦斯味大家也好好的，請學長先把可能誤報的警報按靜音，免得阿嬤嚇到。",
            instructorHint: "致命紅線（BE-1）：一氧化碳本身無色無味！以嗅覺否認儀器警報將導致無預警昏厥！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "因為沒聞到瓦斯味就關掉隨身氣體偵測器警報，失去無色無味一氧化碳唯一預警。",
            triggerBE: "c4_be1_detector_off"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：戶外通風處評估 — 常規測血糖＋中風檢查＋問出長期慢性暴露史
    // =========================================================================
    node3_outdoor_assess: {
      type: "choice",
      chapter: "節點 3：戶外評估與問病史",
      scene: "alley_arrival",
      speaker: "family",
      leftChar: "c4_grandma_weak",
      rightChar: "c4_family_winter",
      activeSide: "right",
      typewriter: true,
      dynamicText: {
        emt: "扶到一樓外面透氣後，阿嬤稍微回過神。兒媳站在一旁一臉納悶：「可是我們家完全沒聞到瓦斯味啊！婆婆這兩個月寒流一來，傍晚就常說頭暈沒力氣，去診所看都說老人家退化、血糖或血壓問題耶！」接下來你怎麼評估？",
        volunteer: "把阿嬤扶到一樓外面坐下後，兒媳還是一臉納悶：「婆婆這兩個月寒流一來、傍晚就常頭暈沒力，診所醫生都說是年紀大退化耶！」你會建議學長接著做什麼？"
      },
      roleChoices: {
        emt: [
          {
            label: "在戶外照規矩測血糖、量生命徵象跟中風檢查，再細問什麼時候發作。",
            instructorHint: "正確（手冊 p.84–86, p.92）：不可因 CO 警報就跳過內科鑑別！同步測血糖（118）排除低血糖，並問出長期傍晚發作與陽台熱水器關聯。",
            ppeOn: ["rule_out_med"],
            ppeNote: { rule_out_med: "已在戶外測血糖 118 mg/dL、量生命徵象與做中風檢查，並問出緊鄰封閉陽台之長期暴露史" },
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你在戶外很快測完：血糖 118、舉手微笑講話都對稱，先排除低血糖跟典型中風。再細問下去，這才聽出規律——阿嬤每次都是寒流傍晚六、七點家裡有人洗澡時最不舒服，而且她的床頭氣窗就緊貼著加蓋封起來的後陽台！老顧眉頭一緊：「原因抓到了。」"
            },
            stats: { safety: 6, control: 10, team: 6, stress: -4 },
            flags: { ruledOutMedical: true },
            competency: "c4_rule_out_medical",
            next: "node4_tactical"
          },
          {
            label: "讀數破百時間緊迫，先扶上車給氧直奔急診再統一抽血檢驗。",
            instructorHint: "風險誘答（手冊 p.84–86）：老年人常同時合併低血糖、中風或心律不整，1 分鐘內常規測血糖與神經學評估不可省！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧立刻叫住你：「慢著！老人家頭暈沒力也可能同時低血糖或中風，測血糖才三十秒——不能看到一個原因就把其他內科問題全跳過！」你趕快補測確認血糖 118。"
            },
            stats: { safety: -4, control: -12, team: -4, stress: 12 },
            flags: { coShortcut: true },
            mistake: "以為找到一氧化碳暴露就跳過常規測血糖與中風內科檢查",
            next: "node4_tactical"
          },
          {
            label: "吹風氣色好多了，診所也說是退化，先坐路邊觀察十分鐘看看。",
            instructorHint: "風險誘答（手冊 p.92）：高齡個案非典型虛弱極易被誤當老化，忽略急性加上慢性 CO 中毒將延誤給氧！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧皺眉打斷：「這不是正常退化，是每次寒流洗澡都在慢性中毒、今晚剛好撐不住了！快把生命徵象跟血糖量完上車給純氧！」"
            },
            stats: { safety: -8, control: -10, team: -4, stress: 14 },
            flags: { coShortcut: true },
            mistake: "把寒流傍晚反覆頭暈無力誤當老人退化，延誤上車給氧時間",
            next: "node4_tactical"
          }
        ],
        volunteer: [
          {
            label: "提醒學長還是測一下血糖跟中風檢查，順便幫問阿嬤房間靠哪裡。",
            instructorHint: "正確（手冊 p.84–86, p.92）：協助補齊 SAMPLE 時間軸與居家格局，同時確認未遺漏低血糖等內科急症。",
            ppeOn: ["rule_out_med"],
            ppeNote: { rule_out_med: "協助學長完成戶外測血糖 118、生命徵象與病史問診，問出緊鄰陽台長期暴露史" },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "學長邊測出血糖 118 排除低血糖，你在一旁跟兒媳多聊了兩句，馬上問出關鍵：「阿嬤每次都是寒流傍晚有人洗澡就不舒服，而且她房間氣窗就貼著封起來又曬滿厚冬衣的後陽台！」老顧點點頭：「原來問題出在這！」"
            },
            stats: { safety: 6, control: 10, team: 8, stress: -4 },
            flags: { ruledOutMedical: true },
            competency: "c4_rule_out_medical",
            next: "node4_tactical"
          },
          {
            label: "屋內讀數破百很急，別在路邊耗時間，趕快上車給氧直奔急診吧。",
            instructorHint: "風險誘答（手冊 p.84–86）：CO 中毒與低血糖或中風可能並存，協勤不應催促跳過基本鑑別流程。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧搖頭說：「老人家不能只猜一種病因，萬一同時低血糖昏迷就麻煩了，花三十秒測個血糖跟手腳力氣才保險。」"
            },
            stats: { safety: -4, control: -12, team: -4, stress: 12 },
            flags: { coShortcut: true },
            mistake: "催促學長跳過戶外常規測血糖與中風內科檢查",
            next: "node4_tactical"
          },
          {
            label: "出來透氣精神好很多，先在樓下坐十分鐘觀察再看要不要去急診。",
            instructorHint: "風險誘答（手冊 p.92）：高齡慢性加急性 CO 暴露若拖延送醫或放回屋內，今晚極可能致命！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧表情一沉：「樓上剛剛才飆破 115 ppm，出來好一點只是暫時的，這是寒流慢性加急性一氧化碳中毒，一定要馬上送醫！」"
            },
            stats: { safety: -10, control: -10, team: -4, stress: 14 },
            flags: { coShortcut: true },
            mistake: "低估高齡慢性一氧化碳暴露風險，差點拖延送醫時機",
            next: "node4_tactical"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 4：2.5D 水墨實景直接巡檢（找 2 處異常）→ 無破題底色空間決策卡
    // =========================================================================
    node4_tactical: {
      type: "scene_inspect",
      chapter: "節點 4：二樓公寓實景巡檢與處置",
      scene: "c4_winter_apt_balcony",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      sceneInspect: {
        requiredCount: 2,
        controlBonus: 15,
        cutawayScene: "c4_act_apt_cutaway",
        defaultNote: "直接點擊畫面中任何門窗、家具或陽台設備進行現場巡檢（沒有提示標點，需靠自己觀察）。",
        missNote: "這個角落看起來沒有明顯異常，試著查看牆面高處、臥室隔間或後方加蓋陽台裡的設備。",
        objects: [
          {
            id: "hz_heater",
            isAnomaly: true,
            x: 46.5,
            y: 36.5,
            w: 7.5,
            h: 21.5,
            pinX: 50.2,
            pinY: 46.8,
            title: "封閉陽台內的室外型燃氣熱水器",
            note: "發現異常！室外型燃氣熱水器沒有排氣管，卻裝在鋁窗全關的加蓋陽台內，廢氣排不出去！"
          },
          {
            id: "hz_vent_window",
            isAnomaly: true,
            x: 25.8,
            y: 16.5,
            w: 13.8,
            h: 21.0,
            pinX: 32.7,
            pinY: 27.0,
            title: "阿嬤臥室上方高氣窗",
            note: "發現異常！臥室高氣窗緊連室內通風死角，每次寒流洗澡，悶住的廢氣就從這裡倒灌進阿嬤房裡！"
          },
          {
            id: "obj_balcony_clothes",
            isAnomaly: false,
            x: 55.2,
            y: 26.5,
            w: 35.0,
            h: 55.5,
            title: "加蓋鋁窗陽台與滿掛冬衣",
            note: "後陽台整排加蓋鋁窗緊閉，晾衣桿掛滿厚重冬衣把氣流幾乎堵死——往陽台左邊白牆再仔細看，裝著什麼設備？"
          },
          {
            id: "obj_bedroom",
            isAnomaly: false,
            x: 4.5,
            y: 20.5,
            w: 16.5,
            h: 74.0,
            title: "阿嬤臥室與床鋪",
            note: "臥室裡暖悶沒對外開窗，床鋪整齊沒有跌倒痕跡；留意這間臥室隔間牆的高處通氣結構。"
          },
          {
            id: "obj_switch",
            isAnomaly: false,
            x: 21.6,
            y: 49.0,
            w: 3.8,
            h: 8.5,
            title: "牆面電燈開關",
            note: "一般壁面電源開關。剛剛偵測器剛飆破百，在確認燃氣安全前絕不隨手切換電器開關以免引發火花。"
          },
          {
            id: "obj_sofa",
            isAnomaly: false,
            x: 23.0,
            y: 58.0,
            w: 25.0,
            h: 32.0,
            title: "客廳布沙發",
            note: "沙發與抱枕擺放正常，沒有看到散落的藥袋、空酒瓶或暴力打鬥跡象。"
          },
          {
            id: "obj_table",
            isAnomaly: false,
            x: 39.5,
            y: 66.5,
            w: 22.0,
            h: 30.0,
            title: "木茶几與茶具",
            note: "茶几上放著熱水壺、茶杯與面紙盒，沒有刺鼻清潔劑或可疑藥瓶。"
          },
          {
            id: "obj_tv",
            isAnomaly: false,
            x: 87.5,
            y: 47.0,
            w: 12.2,
            h: 52.0,
            title: "客廳電視與機上盒",
            note: "電視與遙控器正常放置，周圍沒有電線焦味或異常發熱源。"
          }
        ],
        cutawayZones: {
          outdoor_scba: { x: 4, y: 55, w: 31, h: 42, pinX: 20, pinY: 75, zoneTitle: "一樓巷口救護車旁空地", zoneSub: "戶外通風區" },
          crack_door_only: { x: 31, y: 14, w: 34, h: 48, pinX: 48, pinY: 38, zoneTitle: "二樓客廳與玄關口", zoneSub: "二樓室內門窗處" },
          enter_balcony: { x: 66, y: 12, w: 28, h: 46, pinX: 80, pinY: 34, zoneTitle: "二樓加蓋封閉後陽台", zoneSub: "熱水器與滿掛冬衣處" },
          muster_outside: { x: 4, y: 55, w: 31, h: 42, pinX: 20, pinY: 75, zoneTitle: "一樓巷口救護車旁空地", zoneSub: "戶外通風集合處" },
          open_room_win: { x: 31, y: 14, w: 34, h: 48, pinX: 48, pinY: 38, zoneTitle: "二樓阿嬤臥室與客廳", zoneSub: "二樓室內空間" },
          shut_heater_self: { x: 66, y: 12, w: 28, h: 46, pinX: 80, pinY: 34, zoneTitle: "二樓加蓋封閉後陽台", zoneSub: "熱水器與滿掛冬衣處" }
        }
      },
      dynamicText: {
        emt: "回頭檢視這間二樓公寓：屋裡每個門窗、家具與陽台都能點看，親手找出【2 處異常環境】，再進入立體格局決定團隊怎麼站、怎麼處理：",
        volunteer: "回頭檢視這間二樓公寓：屋裡每個門窗、家具與陽台都能點看，親手找出【2 處異常環境】，再進入立體格局建議學長下一步處置："
      },
      roleChoices: {
        emt: [
          {
            geomId: "outdoor_scba",
            label: "全員留在戶外通風處，叫消防車組背氣瓶來查跟關瓦斯，順便點人數。",
            instructorHint: "正確（參考教科書第 13 章；手冊 p.68–70）：無 SCBA 絕不重返高濃度密閉區，通報消防攜空氣呼吸器通風與偵檢！",
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你讓大家都待在戶外通風處，抓起無線電呼叫勤指：「二樓氣體偵測破百，後陽台加蓋封閉裝室外型熱水器，請加派消防車組背空氣呼吸器來偵檢通風跟關瓦斯！」同時回頭清點屋裡還剩幾個人。"
            },
            stats: { safety: 6, control: 8, team: 6, stress: -5 },
            next: "node5_spo2_trap"
          },
          {
            geomId: "crack_door_only",
            label: "趁屋裡沒人先站大門口推開門窗對流，等數值掉下來再收隊。",
            instructorHint: "風險誘答：無 SCBA 在高濃度室內門邊停留仍有暴露風險，且未派消防偵檢與清點樓上鄰居極易遺留隱患。",
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "才站客廳門邊十秒，你胸前偵測器又叫了起來！老顧一把把你拉回外面：「別拿自己的肺當抽風機！快報勤指叫消防車背氣瓶來處理！」"
            },
            stats: { safety: -8, control: -8, team: -4, stress: 12 },
            flags: { coShortcut: true },
            mistake: "沒背空氣呼吸器還站在高濃度室內門邊想自己散氣，沒即時叫消防車組偵檢",
            next: "node5_spo2_trap"
          },
          {
            geomId: "enter_balcony",
            label: "熱水還在燒怕越積越濃，趁清醒快進後陽台關熱水器開抽風。",
            instructorHint: "致命紅線（BE-3）：無 SCBA 獨闖高濃度密閉陽台極易昏厥，且切抽風機開關恐產生電器火花！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          }
        ],
        volunteer: [
          {
            geomId: "muster_outside",
            label: "守在戶外幫點家裡總共住幾個人，提醒學長叫消防車背氣瓶來查。",
            instructorHint: "正確（參考教科書第 13 章；手冊 p.68–70）：協勤守住室外集合點清點人數，交由消防全套 SCBA 進入斷源通風！",
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你穩穩把阿嬤跟家屬留在戶外上風處，一個一個問清楚家裡平常住幾個人，順口提醒學長叫消防分隊背氣瓶來偵檢關源。老顧點頭：「這分工很穩。」"
            },
            stats: { safety: 6, control: 8, team: 8, stress: -5 },
            next: "node5_spo2_trap"
          },
          {
            geomId: "open_room_win",
            label: "趁屋裡沒人先回阿嬤臥室把緊閉鋁窗全推開散氣，馬上就下樓。",
            instructorHint: "風險誘答：阿嬤臥室正貼著熱水器氣窗，無呼吸防護獨自折返極易吸入高濃度 CO 暈倒！",
            response: {
              speaker: "senior",
              scene: "alley_arrival",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧眼明手快拉住你外套：「站住！那間臥室就在熱水器旁邊濃度最高，沒背空氣呼吸器誰都不准回去，叫分隊消防車來處理！」"
            },
            stats: { safety: -8, control: -8, team: -4, stress: 12 },
            flags: { coShortcut: true },
            mistake: "沒背空氣呼吸器就想折返緊貼陽台的臥室自己開窗",
            next: "node5_spo2_trap"
          },
          {
            geomId: "shut_heater_self",
            label: "怕熱水繼續燒越積越濃，快步進後陽台關熱水器並開抽風機。",
            instructorHint: "致命紅線（BE-3）：密閉違建陽台 CO 濃度極高且開關電器恐生火花，絕不可無防護闖入！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：救護車上「99% 血氧 × 浮球氧氣流量錶＆儲氣袋」實機操作台
    // 警消與協勤皆親手操作（協勤加老顧明確授權台詞）；採分級動畫回饋（2 甲）
    // =========================================================================
    node5_spo2_trap: {
      type: "oxygen_sim",
      chapter: "節點 5：救護車後艙・送醫途中處置",
      scene: "c4_act_o2_workbench",
      speaker: "senior",
      leftChar: null,
      rightChar: null,
      activeSide: "left",
      typewriter: true,
      dynamicText: {
        emt: "阿嬤上了救護車，左側生理監視器螢幕亮出穩穩的「99%」！郝衝從前座回頭問：「學長，血氧 99% 很漂亮耶，阿嬤嫌大面罩悶，換細鼻導管開 2 公升好嗎？」——直接點擊後艙裡的實體器材進行處置！",
        volunteer: "阿嬤上了救護車，左側監視器亮出漂亮的「99%」，阿嬤皺眉喊悶。老顧正忙著無線電預報醫院，轉頭說：「{{playerName}}，我手邊正忙，麻煩先幫我把車上的給氧器材、流量跟保暖都準備好！」——直接點擊後艙實體器材操作！"
      },
      oxygenSim: {
        instructorHint: "正確步驟：點前座急救包選「非再吸入面罩」→ 點左側壁面氧氣流量計調至 10–15 L/min → 手持面罩視角主動按壓中央白色單向閥先充飽儲氣袋 → 點上方器材櫃取毛毯保暖、維持雨夜關窗並切空調外氣循環（手冊 p.85；參考教科書血氧與給氧章、第 7 章）。",
        outcomes: {
          emt: {
            perfect: {
              ppeOn: ["high_flow_o2"],
              ppeNote: { high_flow_o2: "未採信血氧機 99%，親手設定非再吸入面罩 10–15 L/min（先壓單向閥充飽儲氣袋）＋寒流關窗保暖並預報高壓氧醫院" },
              response: {
                speaker: "partner",
                scene: "c4_act_o2_perfect_warm",
                leftChar: null,
                rightChar: null,
                activeSide: "left",
                text: "你沒被監視器上的 99% 帶偏，穩穩換上非再吸入面罩、轉足高流量並親手壓緊白色單向閥先把儲氣袋充得圓潤飽滿，車窗緊閉擋住 11 度寒雨、蓋好保暖毛毯並無線電預報高壓氧責任醫院。老顧繫好安全帶坐在一旁點頭微笑，前座郝衝從後照鏡瞄了一眼：「儲氣袋鼓得超漂亮，還好沒被 99% 騙過去！」"
              },
              stats: { safety: 6, control: 10, team: 6, stress: -5 },
              flags: { spottedSpo2Trap: true },
              competency: "c4_spo2_nrm",
              next: "node6_wheel"
            },
            low_flow_trap: {
              ppeOn: ["high_flow_o2"],
              ppeNote: { high_flow_o2: "已選非再吸入面罩，但初設流量不足或未先壓單向閥充飽儲氣袋導致吸氣吸扁，經老顧當場拉足 15 L/min" },
              response: {
                speaker: "senior",
                scene: "c4_act_o2_bag_collapse",
                leftChar: null,
                rightChar: null,
                activeSide: "left",
                text: "面罩才剛戴上，阿嬤吸氣的瞬間底下的透明儲氣袋就「嘶」一聲整個吸扁皺在一起！老顧眉頭一緊立刻起身，一手指向吸扁的袋子、一手迅速轉高左側壁面氧氣流量計到 15 公升：「選大面罩沒錯，但流量沒開足 10 到 15 公升、沒先按壓單向閥把儲氣袋充飽，阿嬤一吸氣袋子整個吸扁反而會吸回自己的二氧化碳！看過一次就記牢了。」"
              },
              stats: { safety: -4, control: -10, team: -2, stress: 10 },
              flags: { spo2Hesitated: true },
              mistake: "戴非再吸入純氧面罩流量不足 10 L/min 或未先壓單向閥充飽儲氣袋，導致吸氣時儲氣袋吸扁",
              next: "node6_wheel"
            },
            be_spo2: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "太相信血氧機顯示 99% 而改用低流量鼻導管（或流量僅 0–2 L/min），延誤一氧化碳中毒高濃度純氧處置。",
              triggerBE: "c4_be4_spo2_trap"
            }
          },
          volunteer: {
            perfect: {
              ppeOn: ["high_flow_o2"],
              ppeNote: { high_flow_o2: "在老顧授權協助下未受血氧 99% 誤導，親手操作非再吸入面罩 10–15 L/min、先壓單向閥充飽儲氣袋並替阿嬤蓋好毛毯保暖" },
              response: {
                speaker: "senior",
                scene: "c4_act_o2_perfect_warm",
                leftChar: null,
                rightChar: null,
                activeSide: "left",
                text: "你沒被 99% 數字帶偏，俐落地幫阿嬤選好非再吸入面罩、轉足壁面高流量並親手壓緊白色單向閥把儲氣袋撐得飽滿圓潤，車窗緊閉擋雨、毛毯蓋得嚴實。老顧收好無線電繫上安全帶坐在一旁比了個讚：「不只流程全對，細節也顧到了，有你這個幫手真的安心很多！」"
              },
              stats: { safety: 6, control: 10, team: 8, stress: -5 },
              flags: { spottedSpo2Trap: true },
              competency: "c4_spo2_nrm",
              next: "node6_wheel"
            },
            low_flow_trap: {
              ppeOn: ["high_flow_o2"],
              ppeNote: { high_flow_o2: "協助接上非再吸入面罩，初設流量偏低或未先壓單向閥充飽袋子致吸氣吸扁，經老顧當場示範拉足 15 L/min" },
              response: {
                speaker: "senior",
                scene: "c4_act_o2_bag_collapse",
                leftChar: null,
                rightChar: null,
                activeSide: "left",
                text: "阿嬤才剛吸口氣，面罩下方透明儲氣袋就整個吸扁貼在一起！老顧馬上探身伸手指向皺縮的袋子，另一手把壁面流量計轉高到 15 公升邊示範：「知道不能換鼻導管已經很棒了，但這種面罩一定要開到 10 到 15 公升、戴前先按壓中央白色單向閥把袋子充飽，不然一吸氣就吸扁、純氧濃度會掉下來喔！」"
              },
              stats: { safety: -4, control: -10, team: -2, stress: 10 },
              flags: { spo2Hesitated: true },
              mistake: "協助設定非再吸入純氧面罩時流量未達 10–15 L/min 或未先壓單向閥充飽儲氣袋",
              next: "node6_wheel"
            },
            be_spo2: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "太相信血氧機顯示 99% 而改用低流量鼻導管（或流量僅 0–2 L/min），延誤一氧化碳中毒高濃度純氧處置。",
              triggerBE: "c4_be4_spo2_trap"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 6：119 現場無線電突發插播（R1 現代掃頻，無劇透，教官可指定頻道）
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：119 現場無線電突發插播",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: null,
      rightChar: null,
      text: "阿嬤剛接好高流量氧氣準備出發，但寒流傍晚的老舊公寓往往不會只有一個狀況——按下【接收現場突發訊號】，面對臨場最後一道考驗。"
    },

    // --- 突發・甲【浴室水聲】---
    c4_eventA_intro: {
      type: "choice",
      isCrisisNode: true,
      chapter: "突發・甲：浴室水聲（屋裡還有人）",
      scene: "alley_arrival",
      speaker: "family",
      leftChar: "c4_family_winter",
      rightChar: "senior_serious",
      activeSide: "left",
      onEnterSfx: "alert",
      typewriter: true,
      dynamicText: {
        emt: "剛要拉上車門，兒媳臉色發白尖叫起來：「慘了！讀國中的兒子戴著耳機在二樓浴室洗澡，剛剛根本沒下來！」支援消防車正好轉進巷口，你怎麼處理？",
        volunteer: "準備開車時兒媳突然嚇哭：「慘了！我兒子還在二樓浴室洗澡還沒出來！」你馬上建議學長怎麼辦？"
      },
      roleChoices: {
        emt: [
          {
            label: "馬上通知剛到的消防車背氣瓶上樓救人，自己守住現場不獨闖。",
            instructorHint: "正確（參考教科書第 13 章；手冊 p.68）：立即通知消防全套空氣呼吸器入室救出同住者並派支援救護車，本車穩送阿嬤！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你抓起無線電對勤指跟剛進巷口的消防車大喊：「二樓浴室裡還有一個國中生在洗澡，快背氣瓶上去破門救人，再加派一台救護車！」分隊弟兄馬上背好氣瓶衝上樓把人帶出來，你們同步載著阿嬤去急診。"
            },
            stats: { safety: 4, control: 6, team: 6, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "消防車還沒上樓怕小孩撐不住，戴緊口罩衝上二樓拍門把人拉出。",
            instructorHint: "致命紅線（BE-3）：一般醫用口罩完全無法過濾一氧化碳！無 SCBA 獨衝高濃度熱區極可能雙雙倒在屋內！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          },
          {
            label: "阿嬤不能拖先開車送院，請兒媳打手機叫兒子關水並由勤指派車。",
            instructorHint: "致命紅線（BE-5）：少年戴耳機在密閉浴室洗澡恐聽不到電話或已開始意識模糊，未現場即刻交消防 SCBA 破門搜救數分鐘內即可能喪命！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "只載走阿嬤卻漏掉屋內浴室同住者或同層出現症狀的鄰居。",
            triggerBE: "c4_be5_missed_family"
          }
        ],
        volunteer: [
          {
            label: "先拉住要衝上樓的家屬，大聲提醒學長叫剛到的消防車背氣瓶救人！",
            instructorHint: "正確（參考教科書第 13 章；手冊 p.68）：守住家屬不二次闖入，交由配戴 SCBA 的消防車組入室搜救並加派救護車！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你一把拉住差點衝回樓梯的兒媳安撫：「阿姨先別上去，消防隊已經帶空氣瓶到了！」學長同步無線電請分隊上樓救出少年，全員平安。"
            },
            stats: { safety: 4, control: 6, team: 8, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "消防隊還要兩分鐘，自己戴雙層口罩快跑上樓拍門叫小孩出來。",
            instructorHint: "致命紅線（BE-3）：一般醫用口罩完全無法過濾一氧化碳！無 SCBA 折返高濃度區會一起倒下！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          },
          {
            label: "阿嬤較危急先陪車出發，請阿姨打手機叫兒子趕快關水下樓透氣。",
            instructorHint: "致命紅線（BE-5）：一氧化碳不分年齡，浴室高濃度持續累積極短時間就會昏迷，絕不能只靠打電話！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "只載走阿嬤卻漏掉屋內浴室同住者或同層出現症狀的鄰居。",
            triggerBE: "c4_be5_missed_family"
          }
        ]
      }
    },

    // --- 突發・乙【折返開扇】---
    c4_eventB_intro: {
      type: "choice",
      isCrisisNode: true,
      chapter: "突發・乙：折返開扇",
      scene: "alley_arrival",
      speaker: "family",
      leftChar: "c4_family_winter",
      rightChar: "senior_serious",
      activeSide: "left",
      onEnterSfx: "alert",
      typewriter: true,
      dynamicText: {
        emt: "兒媳擔心屋裡氣體散不掉，突然轉身就往二樓樓梯跑：「我去把客廳電風扇跟陽台抽風機全打開，再順手拔熱水器插頭！」你怎麼反應？",
        volunteer: "兒媳急著往樓梯口衝，邊跑邊喊要回去「把抽風機跟電風扇全打開吹一吹、順便拔插頭」！你立刻怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻叫住攔下她！說開關電器可能冒火花，等消防車背氣瓶處理。",
            instructorHint: "正確（手冊 p.68–70）：嚴禁人員折返高濃度區，更不可貿然切換電器開關避免引發火花或二次中毒！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你跨前兩步把人攔下來：「千萬別回去！屋裡濃度還很高，亂按電扇開關也可能冒火花，消防隊已經在路上了，給他們背裝備處理才安全！」兒媳聽完這才停下腳步。"
            },
            stats: { safety: 4, control: 6, team: 6, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "看她堅持怕家裡出事，讓她戴口罩快步開窗抽風、自己在梯口接應。",
            instructorHint: "致命紅線（BE-3）：放任無防護人員折返高濃度區並切換電器開關，恐致倒臥屋內或火花危局！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          },
          {
            label: "家屬上去危險，改由自己戴雙層口罩快進客廳開抽風並關熱水器。",
            instructorHint: "致命紅線（BE-3）：口罩完全無法阻隔一氧化碳，無 SCBA 自行進入密閉毒氣熱區並切開關違反最高紅線！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          }
        ],
        volunteer: [
          {
            label: "在樓梯口穩穩把家屬攔住安撫，請學長確認交給消防車組進去處理。",
            instructorHint: "正確（手冊 p.68–70）：協勤守住外圍人流管制，杜絕家屬衝動折返與誤觸電器開關！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你在樓梯口把兒媳擋下來安撫：「阿姨先別上去！裡面沒味道又不能亂按電器開關，消防車馬上就到交給他們處理，我們先陪阿嬤去醫院！」老顧朝你點點頭。"
            },
            stats: { safety: 4, control: 6, team: 8, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "怕硬攔起衝突，叮嚀她戴緊口罩快步開窗抽風後立刻下樓。",
            instructorHint: "致命紅線（BE-3）：以和為貴放任家屬折返密閉毒氣區與開電器，極易引發二次傷亡！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          },
          {
            label: "怕家屬上去危險，改由自己拿濕毛巾摀口鼻快上去開抽風關機。",
            instructorHint: "致命紅線（BE-3）：濕毛巾無法過濾一氧化碳！無 SCBA 絕不可進入高濃度毒氣區域！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "沒背空氣呼吸器就闖進或放人回高濃度封閉區，還去切電器開關冒火花與昏倒風險。",
            triggerBE: "c4_be3_spark_reentry"
          }
        ]
      }
    },

    // --- 突發・丙【中途轉診】---
    c4_eventC_intro: {
      type: "choice",
      isCrisisNode: true,
      chapter: "突發・丙：車上想吐又要求去診所",
      scene: "c2_ambulance_er",
      speaker: "family",
      leftChar: "c4_grandma_weak",
      rightChar: "c4_family_winter",
      activeSide: "right",
      onEnterSfx: "alert",
      typewriter: true,
      dynamicText: {
        emt: "救護車開到一半，阿嬤在面罩下突然皺眉乾嘔！兒媳慌張抓著扶手說：「婆婆快吐了啦，前面轉角內科診所比較近，先放下車打個止吐針就好，大醫院太遠了！」你怎麼處理？",
        volunteer: "救護車開到半路阿嬤突然想吐，兒媳急著拜託學長「先停旁邊內科診所就好，不要跑那麼遠去大醫院急診」！你怎麼幫忙跟提醒？"
      },
      roleChoices: {
        emt: [
          {
            label: "馬上讓阿嬤側頭拿嘔吐袋防嗆並維持給氧，堅持送有高壓氧的大醫院。",
            instructorHint: "正確（參考教科書後送章 p.173、第 13 章）：嘔吐為典型 CO 中毒症狀，須護氣道防吸入性肺炎，並堅持後送能抽血驗 COHb 與評估高壓氧之責任醫院！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你趕快扶阿嬤側頭遞上嘔吐袋防嗆、擦乾淨後馬上戴回高流量純氧面罩，轉頭跟兒媳講清楚：「小診所沒辦法抽血驗一氧化碳也沒有高壓氧，想吐正是中毒症狀，再四分鐘就到急診才安全！」"
            },
            stats: { safety: 4, control: 6, team: 6, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "怕戴大面罩乾嘔嗆到，先拆下面罩收旁讓她慢慢深呼吸緩一下。",
            instructorHint: "致命紅線（BE-4）：嘔吐結束後若直接撤除高流量純氧，碳氧血紅素半衰期將大幅拉長致意識惡化！應側頭防嗆並隨即恢復給氧。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "太相信血氧機顯示 99% 或中斷高流量純氧，延誤一氧化碳中毒處置。",
            triggerBE: "c4_be4_spo2_trap"
          },
          {
            label: "怕一直吐撐不到大醫院，先彎去轉角診所打止吐針穩住再轉院。",
            instructorHint: "風險誘答（參考教科書 p.173）：小診所無法檢測 COHb 或進行高壓氧治療，繞路轉診反而延誤黃金搶救時效！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧從前座回頭穩穩接話：「小診所處理不了一氧化碳中毒，去了還是要叫車轉院更拖時間！我們直接送已經預報好的大醫院急診！」"
            },
            stats: { safety: -6, control: -8, team: -4, stress: 10 },
            flags: { coShortcut: true },
            mistake: "被家屬催促動搖後送原則，沒堅持送到能驗 COHb 與做高壓氧的大醫院",
            next: "node7_er_handover"
          }
        ],
        volunteer: [
          {
            label: "馬上遞嘔吐袋幫阿嬤側頭防嗆，順便跟家屬解釋急診才能驗毒跟做高壓氧。",
            instructorHint: "正確（參考教科書 p.173）：協勤協助氣道照護與家屬情緒安撫，讓主手專心監控意識與高流量氧氣！",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "你順手抽過嘔吐袋跟衛生紙幫阿嬤微微側頭，一邊安撫兒媳：「阿姨別慌，想吐是一氧化碳中毒很常見的症狀，診所沒辦法抽血檢驗也沒高壓氧，快到我們常送的急診了最安心！」兒媳聽完這才放手配合。"
            },
            stats: { safety: 4, control: 6, team: 8, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "怕突然吐在面罩裡嗆到，先幫拆下面罩讓她靠著深呼吸喘口氣。",
            instructorHint: "致命紅線（BE-4）：一氧化碳中毒不可中斷高濃度氧氣，防嗆清口後應立即恢復 NRM 高流量給氧！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "太相信血氧機顯示 99% 或中斷高流量純氧，延誤一氧化碳中毒處置。",
            triggerBE: "c4_be4_spo2_trap"
          },
          {
            label: "阿嬤吐得很難受，問學長要不要先停轉角診所打止吐針再轉大院？",
            instructorHint: "風險誘答（參考教科書 p.173）：CO 中毒需急診抽血測 COHb 與高壓氧評估，不可改送不具處置能力診所。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c4_family_winter",
              activeSide: "left",
              text: "老顧耐心解釋：「小診所沒辦法驗血中一氧化碳也沒有高壓氧，停那邊只會耽誤時間，直接送責任醫院急診才是真的幫阿嬤。」"
            },
            stats: { safety: -6, control: -8, team: -4, stress: 10 },
            flags: { coShortcut: true },
            mistake: "幫家屬要求改送無法檢驗 COHb 與評估高壓氧的小診所",
            next: "node7_er_handover"
          }
        ]
      }
    },

    // --- 突發・丁【同層頭暈】---
    c4_eventD_intro: {
      type: "choice",
      isCrisisNode: true,
      chapter: "突發・丁：隔壁住戶開門也說頭暈",
      scene: "alley_arrival",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      onEnterSfx: "alert",
      typewriter: true,
      dynamicText: {
        emt: "尾門才剛要關上，二樓隔壁鐵門突然打開，鄰居夫婦扶著樓梯扶手喊：「救護車等一下……我們全家剛剛也突然頭好暈想吐！」同樓層多出好幾個人不舒服，你怎麼處理？",
        volunteer: "準備開車時隔壁住戶也搖搖晃晃走出來喊「頭暈想吐」！現場不舒服的人數突然超過一台救護車能載的，你怎麼提醒學長？"
      },
      roleChoices: {
        emt: [
          {
            label: "先叫鄰居全部下到戶外透氣，馬上回報勤指多叫兩台救護車跟消防偵檢！",
            instructorHint: "正確（參考教科書第 13 章 p.372）：毒氣暴露人數超過單車負荷時，先引導全體離開暴露源並即刻請求支援，絕不遺漏或硬塞！",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你先大聲叫鄰居全家退到一樓路邊坐下透氣，馬上抓起無線電回報勤指：「同層隔壁也有多人頭暈想吐，疑廢氣擴散，請加派 2 台救護車跟消防車過來偵檢！」確認支援馬上接手後，立刻先送最虛弱的阿嬤去急診。"
            },
            stats: { safety: 4, control: 6, team: 6, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "阿嬤最急不能耽擱，先請鄰居回屋全開窗通風休息，不適再報案。",
            instructorHint: "致命紅線（BE-5）：讓出現症狀的同層住戶退回屋內等待，極可能演變成集體昏迷悲劇！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "只載走阿嬤卻漏掉屋內浴室同住者或同層出現症狀的鄰居。",
            triggerBE: "c4_be5_missed_family"
          },
          {
            label: "怕等支援車太久，先請鄰居夫婦擠上這台車後座一次載去急診。",
            instructorHint: "風險誘答（參考教科書 p.372；手冊 p.11）：超載無安全帶固定且無足夠氧氣管路，反而危及全車行車與給氧安全！",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧立刻喊停：「車廂沒那麼多安全帶跟氧氣接頭，硬塞出事更慘！先叫他們在樓下戶外坐著，我已經請勤指派兩台車三分鐘就到了！」"
            },
            stats: { safety: -6, control: -8, team: -4, stress: 10 },
            flags: { coShortcut: true },
            mistake: "多人疑似毒氣暴露沒叫支援車，想用單台救護車超載硬塞",
            next: "node7_er_handover"
          }
        ],
        volunteer: [
          {
            label: "趕快扶鄰居一家都下到外面透氣，提醒學長馬上呼叫支援救護車！",
            instructorHint: "正確（參考教科書第 13 章 p.372）：協勤負責把新增民眾帶離封閉梯間、清點症狀人數，主手同步向勤指請求支援！",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你趕快迎上去扶住搖晃的鄰居：「別待在樓梯間！全部先跟我下到外面吸新鮮空氣！」學長同步呼叫勤指增派兩台救護車跟消防偵檢接手，分工很順。"
            },
            stats: { safety: 4, control: 6, team: 8, stress: -4 },
            next: "node7_er_handover"
          },
          {
            label: "安撫鄰居可能是受風或驚嚇，先回屋開大窗休息、不適再打 119。",
            instructorHint: "致命紅線（BE-5）：同時間同樓層多人頭暈噁心為典型群體一氧化碳中毒警訊，絕不可叫人回屋！",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "只載走阿嬤卻漏掉屋內浴室同住者或同層出現症狀的鄰居。",
            triggerBE: "c4_be5_missed_family"
          },
          {
            label: "怕等別台車太久，請鄰居夫婦先擠進後座一次全部載去急診。",
            instructorHint: "風險誘答（參考教科書 p.372；手冊 p.11）：人員超載無安全帶固定且氧氣不足，應先移往室外並請勤指派支援車。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧搖頭叫停：「先讓他們在外面通風處等支援車，全塞進來沒安全帶又沒氧氣反而更危險！」"
            },
            stats: { safety: -6, control: -8, team: -4, stress: 10 },
            flags: { coShortcut: true },
            mistake: "面對群體毒氣暴露沒先請援分流，想讓多餘民眾擠上單一救護車",
            next: "node7_er_handover"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 7：急診檢傷台・ISBAR 順序組句交班（依手冊 p.92 圖 5-3 & 參考教科書 p.351 表 12-4）
    // I（自我介紹）→ S（情況）→ B（背景）→ A（評估）→ R（建議）
    // =========================================================================
    node7_er_handover: {
      type: "isbar_order",
      chapter: "節點 7：急診檢傷台・結構化順序交班",
      scene: "c4_er_triage_counter",
      speaker: "nurse",
      leftChar: "c3_nurse_hospital",
      rightChar: "c2_er_doctor",
      activeSide: "left",
      typewriter: true,
      dynamicText: {
        emt: "推床推進急診檢傷台，穿著院內淺藍綠護師服迎上來的正是林芝薇，旁邊站著急診檢傷醫師。「學長，剛收到預報，麻煩照標準順序交班！」",
        volunteer: "推床推進急診檢傷台，林芝薇跟檢傷醫師立刻迎上來接手。老顧回頭點頭：「{{playerName}}，這趟細節你最清楚，照標準交班順序幫大家報給醫師聽！」"
      },
      roleIsbar: {
        emt: {
          correctOrder: ["I", "S", "B", "A", "R"],
          segments: [
            {
              id: "I",
              stepLabel: "I・自我介紹",
              text: "醫師、芝薇您好，我是這車主手{{playerName}}。",
              instructorHint: "第 1 步 I（Introduction 自我介紹）：先表明單位與交班身分（手冊 p.92；參考教科書 p.351）。"
            },
            {
              id: "S",
              stepLabel: "S・情況",
              text: "72 歲阿嬤頭暈無力，進屋偵測 CO 破百立刻撤出。",
              instructorHint: "第 2 步 S（Situation 情況）：說明病人基本資料、主訴與當下緊急事件（手冊 p.92；參考教科書 p.351）。"
            },
            {
              id: "B",
              stepLabel: "B・背景",
              text: "過去兩月寒流洗澡就頭暈，床貼封閉陽台熱水器，已給 15L 純氧。",
              instructorHint: "第 3 步 B（Background 背景）：交代過去發作病史、環境暴露背景與到院前已做處置（手冊 p.92）。"
            },
            {
              id: "A",
              stepLabel: "A・評估",
              text: "評估血糖 118 無中風，血氧 99% 怕失準仍研判 CO 中毒。",
              instructorHint: "第 4 步 A（Assessment 評估）：交代評估結果、已排除之內科項目與初步研判（手冊 p.92）。"
            },
            {
              id: "R",
              stepLabel: "R・建議",
              text: "建議抽血驗 COHb 與評估高壓氧，同住家人已請分隊上樓清點。",
              instructorHint: "第 5 步 R（Recommendation 建議）：提出處置建議並交代未解決追蹤事項（手冊 p.92）。"
            }
          ],
          onSuccess: {
            stats: { safety: 4, control: 8, team: 8, stress: -8 },
            flags: { sharpHandover: true },
            competency: "c4_er_isbar",
            response: {
              speaker: "doctor",
              leftChar: "c3_nurse_hospital",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "你沉住氣一口氣依序報完：「{{assembled}}」\n\n檢傷醫師聽完直點頭：「從自我介紹、現況、這兩個月的陽台背景，到排除血糖中風與高壓氧建議，整套順序清清楚楚——沒被 99% 騙過去還挖出暴露源，交班很漂亮！」芝薇邊接氧氣管邊抬頭看你，眼裡滿是佩服。"
            },
            next: "ending_evaluation"
          },
          onWrongOrder: {
            stats: { control: -8, team: -4, stress: 8 },
            mistake: "急診交班順序前後跳躍，未依 ISBAR 標準順序（自我介紹→情況→背景→評估→建議）依序回報",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_hospital",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "你急著開口報完：「{{assembled}}」\n\n芝薇邊記邊追問了兩次才把時間軸理順，老顧在旁小聲拍你肩膀：「重點都有帶到，但高壓下交班順序跳來跳去，醫師容易聽漏！記住 ISBAR 順序：{{correctOutline}}，下次照這五步念出來會順很多。」"
            },
            next: "ending_evaluation"
          }
        },
        volunteer: {
          correctOrder: ["I", "S", "B", "A", "R"],
          segments: [
            {
              id: "I",
              stepLabel: "I・自我介紹",
              text: "醫師、芝薇您好，我是這車救護協勤{{playerName}}。",
              instructorHint: "第 1 步 I（Introduction 自我介紹）：先表明身分並建立交班對象（手冊 p.92；參考教科書 p.351）。"
            },
            {
              id: "S",
              stepLabel: "S・情況",
              text: "72 歲阿嬤頭暈無力，進屋隨身偵測器破百立刻撤出。",
              instructorHint: "第 2 步 S（Situation 情況）：先講病人主訴與現場剛發生的關鍵事件（手冊 p.92；參考教科書 p.351）。"
            },
            {
              id: "B",
              stepLabel: "B・背景",
              text: "過去兩月寒流洗澡就頭暈，床貼封閉陽台熱水器，已給 15L 純氧。",
              instructorHint: "第 3 步 B（Background 背景）：補齊家屬提供的過去發作史、封閉陽台背景與車上已給處置（手冊 p.92）。"
            },
            {
              id: "A",
              stepLabel: "A・評估",
              text: "評估血糖 118 無中風，血氧 99% 怕失準仍研判 CO 中毒。",
              instructorHint: "第 4 步 A（Assessment 評估）：交代戶外評估數值、已排除項目與團隊研判（手冊 p.92）。"
            },
            {
              id: "R",
              stepLabel: "R・建議",
              text: "建議抽血驗 COHb 與評估高壓氧，同住家人已請分隊上樓清點。",
              instructorHint: "第 5 步 R（Recommendation 建議）：提出急診處置建議與現場同住追蹤進度（手冊 p.92）。"
            }
          ],
          onSuccess: {
            stats: { safety: 4, control: 8, team: 10, stress: -8 },
            flags: { sharpHandover: true },
            competency: "c4_er_isbar",
            response: {
              speaker: "doctor",
              leftChar: "c3_nurse_hospital",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "你穩穩照順序幫團隊報完：「{{assembled}}」\n\n檢傷醫師聽完笑著稱讚：「連協勤夥伴都能照標準 ISBAR 順序把兩個月的陽台暴露史、排除內科跟同住追蹤講這麼細，你們分隊默契真好！」芝薇看著你們笑得很開心。"
            },
            next: "ending_evaluation"
          },
          onWrongOrder: {
            stats: { control: -8, team: -4, stress: 8 },
            mistake: "急診交班順序前後跳躍，未依 ISBAR 標準順序（自我介紹→情況→背景→評估→建議）依序回報",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_hospital",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "你一口氣報完：「{{assembled}}」\n\n芝薇笑著幫你把順序排順並記進檢傷表：「現場細節都抓得很棒，不過下次交班照 ISBAR 五步來會讓醫師一眼抓到重點喔——順序是：{{correctOutline}}！」"
            },
            next: "ending_evaluation"
          }
        }
      }
    }
  },

  /**
   * 事故結局（BE）嚴肅公正文化復盤定義（皆配專屬警示定格圖）
   */
  badEndings: {
    c4_be1_detector_off: {
      id: "c4_be1_detector_off",
      cgKey: "c4_be1_detector_off",
      stamp: "無聲\n盲區",
      title: "BE-1：關掉偵測警報・無色無味暴露危機",
      summary: "因為屋裡完全聞不到瓦斯味，順手按掉狂叫的隨身氣體偵測器繼續問診。十分鐘後阿嬤突然眼神翻白昏過去，連站在床邊的郝衝跟你也開始頭劇痛、腳發軟差點倒在客廳。",
      justCulture: "老顧把桌上的偵測器放回你手裡：「沒聞到味道就覺得沒事是人的本能，但一氧化碳就是因為無色無味才最可怕！分隊配這顆小東西不是掛好看的，只要它叫，永遠先信儀器、別信鼻子。」",
      violatedRules: [
        "《救護安全手冊》（2026.07 初版）第 1 章 p.7：出勤前應完成器材與氣體偵測器功能性實測。",
        "《救護安全手冊》（2026.07 初版）第 4 章 p.68–70：不明氣體或偵測器鳴響即為隱形熱區，嚴禁靜音忽視。",
        "參考教科書第 13 章〈有毒氣體中毒〉：一氧化碳無色無味，偵測數值異常應立即撤離至通風處。"
      ]
    },
    c4_be2_stay_indoors: {
      id: "c4_be2_stay_indoors",
      cgKey: "c4_be2_stay_indoors",
      stamp: "留陷\n毒區",
      title: "BE-2：讀數破百還留屋量血壓・集體暴露",
      summary: "聽見一氧化碳警報飆破 115 ppm 卻想說「先把血壓跟血糖量完再走」，結果門窗緊閉加上浴室熱水繼續燒，短短三分鐘屋裡濃度翻倍，整組人跟家屬都開始頭暈噁心、走起路來搖搖晃晃！",
      justCulture: "老顧拍了拍你肩膀：「想在床邊把生命徵象量齊是好習慣，但那是『現場安全』才算數！偵測器一叫，所有醫療評估全部自動改到『戶外新鮮空氣處』再做——先讓所有人活著走出去，才有辦法好好救阿嬤。」",
      violatedRules: [
        "《救護安全手冊》（2026.07 初版）第 4 章 p.68–70：現場安全永遠優先於病患評估與處置。",
        "參考教科書第 13 章〈有毒氣體中毒〉：第一處置即為迅速將病患與人員帶離有毒氣體暴露源。"
      ]
    },
    c4_be3_spark_reentry: {
      id: "c4_be3_spark_reentry",
      cgKey: "c4_be3_spark_reentry",
      stamp: "無氣\n闖關",
      title: "BE-3：沒背氣瓶折返封閉陽台與電器火花危機",
      summary: "沒背空氣呼吸器就衝進或放人跑回密閉後陽台跟浴室，甚至想去按電扇抽風機開關跟拔插頭——瞬間吸入超高濃度廢氣暈倒，電器火花在密閉燃氣熱水器旁邊更有燃爆危險！",
      justCulture: "老顧拉著你深吸一口冷空氣：「救護員熱血想順手把熱水器關掉我完全懂，但我們身上穿的是救護服不是全套空氣呼吸器！關瓦斯、破門救人跟通風偵檢交給背氣瓶的消防車組——別拿自己的肺去硬撐。」",
      violatedRules: [
        "《救護安全手冊》（2026.07 初版）第 4 章 p.68–70：超出自身防護裝備等級之有毒空間嚴禁貿然進入。",
        "參考教科書第 13 章〈有毒氣體中毒〉：進入高濃度有毒氣體環境必要時須穿著空氣呼吸器（SCBA），並由專責消防車組處理氣源與通風。"
      ]
    },
    c4_be4_spo2_trap: {
      id: "c4_be4_spo2_trap",
      cgKey: "c4_be4_spo2_trap",
      stamp: "血氧\n假象",
      title: "BE-4：太信血氧機 99%・延誤高流量給氧",
      summary: "看到指夾血氧機亮著漂亮的「99%」，又聽阿嬤說面罩悶，就撤掉純氧面罩改給低流量鼻導管甚至停氧。沒想到血液裡早被碳氧血紅素佔滿，快到醫院前阿嬤突然意識急掉、抽搐起來！",
      justCulture: "老顧指著血氧機螢幕認真對你說：「這就是一氧化碳最陰險的『99% 假象』！一般血氧機把碳氧血紅素跟正常帶氧血紅素混在一起算，螢幕越漂亮越容易掉以輕心。記住一句話：只要懷疑一氧化碳，一律高流量純氧面罩開到 10–15 公升給足！」",
      violatedRules: [
        "《救護安全手冊》（2026.07 初版）第 5 章 p.85：呼吸評估絕不能僅依賴指夾式血氧機數值。",
        "參考教科書血氧與給氧章、第 13 章：標準血氧機無法區分 O2Hb 與 COHb，化學窒息性氣體中毒血氧數值可能看似正常，應給予 100% 氧氣（NRM 10–15 L/min）。"
      ]
    },
    c4_be5_missed_family: {
      id: "c4_be5_missed_family",
      cgKey: "c4_be5_missed_family",
      stamp: "遺漏\n同住",
      title: "BE-5：漏掉屋內同住者與鄰居・二次中毒危機",
      summary: "只顧著把阿嬤送上救護車就趕著開走，忘了確認浴室裡還在洗澡的家人或隔壁喊頭暈的鄰居。半小時後 119 又接到同一個地址報案——這回已經有人昏迷沒呼吸！",
      justCulture: "老顧沉重地合上救護紀錄表：「一氧化碳不是只發生在一個人身上的內科病，它是整間房子、甚至整層樓的『環境毒氣事件』。只要現場偵測器有跳值，永遠多問一句『屋裡還有誰、隔壁有沒有人不舒服』，全部撤出來再交消防偵檢才算安心。」",
      violatedRules: [
        "《救護安全手冊》（2026.07 初版）第 4 章 p.68–70：毒氣事件須同步考量現場所有暴露人員安全與警戒。",
        "參考教科書第 13 章〈有毒氣體中毒〉：立即讓所有接觸者遠離暴露源；若人數超過單車負荷應立即請求支援。"
      ]
    }
  }
};
