/**
 * 活著返隊｜All Buddies Come Back Home! — 第十卷劇本：《破曉之前：全部弟兄，平安回家》
 * =========================================================================
 * 【設計基準與官方教材依據（全數實查 PDF 印刷頁碼，零推測）】
 * 1. 案件主軸（連班疲勞防禦駕駛 × 跨機關暖區滾動 T 字／冷區接駁 2.5D 雙線實戰 × 4-4-4-4 呼吸與「心理的止血帶」終局）：
 *    - 幕一（c10_node1_fatigue_keys → c10_node2_copilot_drive）：
 *      凌晨 03:05 連熬 19 小時，察覺老顧疲勞恍神果斷攔住換手由郝衝沉穩駕駛，主角坐台灣左駕右側副駕透過
 *      renderDrivingHazardSim 落實同車責任制（A 柱 11/2 點盲點、20 km/h 逐段停煞、前檔淨空、副駕代操平板無線電）。
 *      硬撐疲勞駕駛或低頭放任單手操作觸發 BE-1《四秒的黑暗》（時速 60 km/h 4 秒微睡眠失控 70m）。
 *    - 幕二（c10_node3_staging_linkup → c10_node4_tactical_25d → c10_node5_wheel → c10_node6_mist）：
 *      凌晨轉運站外圍遇高剛率快打警力警戒，先靜止舉手喊「消防！消防！」確認身分。
 *      警消線（EMT）：RTF 裝備減重（禁攜氧氣瓶／AED／大型急救箱入暖區）→ 進 c10_warmzone_25d_bg 啟用 emt+gu+v10
 *      滾動 T 字 2.5D 保護圈，處置柱腳胸傷患（胸封＋MIST 掛胸前）、倒地露械個案（優先交警解除武裝嚴禁自行清槍）、
 *      牆角無主素黑背包（疑似 IED 禁碰並轉 90° 實牆撤離）。
 *      協勤線（義消／志工）：嚴守無戰術防彈裝備絕不踏入暖區紅線，於外圍遮雨棚 c10_coldzone_25d_bg 冷區接駁點
 *      在老顧與高剛授權下與穿深色日常便服外套外罩反光背心的林芝薇並肩接手 MIST 交接、胸封續評保暖與單向動線。
 *      重裝入暖區／無防彈裝越線觸發 BE-2《錯置的重裝與誤判》；擅自碰觸露械清槍觸發 BE-3《扳機上的誤觸》。
 *      接續 R1 無線電 4 頻道突發與戰術 MIST 交接排序題。
 *    - 幕三（c10_node7_washbay_signal → c10_node8_breathing_react → 破曉和解 CG＋bgm_finale_dawn）：
 *      清晨 05:10 分隊清洗區發現老顧獨自對著冷水反覆搓手發呆、流露對過往失落學長與昨夜幼童案的深層愧疚；
 *      若勸「別想太多」或沉默轉身離開觸發 BE-4《沉默的防線》（克制尊重零自傷畫面）。
 *      透過 renderBreathingCalmOverlay 遞溫水陪老顧完成 4-4-4-4 戰術呼吸（必做 1 輪 16 秒、可選續做），
 *      再以口語化 REACT 對話正常化情緒、保密連結 EAP 與 1925 安心專線並請石頭學長提早過來。
 *      破曉鐵捲門升起淡入 bgm_finale_dawn，石頭學長與老顧十年來首度面對面和解，舊銀哨與四色手冊完成世代傳承！
 * 2. 官方教材依據（印刷頁碼）：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.1（p.14 PTSD 盛行率 15–22%、去污名化、Peer Support / EAP / CISM）、
 *      Ch.3（p.41 隧道視覺；p.44 & 47 A 柱 11/2 點盲點、前檔淨空、禁單手；p.48–54 預作煞車、同車責任制、20 km/h 逐段停煞與交警指揮路口）、
 *      Ch.9（p.164–166 暖區走廊、圖 9-1 移除腰帶／武器包裹法禁清槍、冷暖交界禁氧氣瓶與精密儀器；p.171–173 喊話連結、MIST、IED 轉 90° 彎角；
 *      p.176–179 RTF 滾動 T 字隊形、表 9-1 禁攜三寶、表 9-2 MIST 卡固定胸前不塞口袋與額頭 T+時間）、
 *      Ch.11（p.195–197 清醒 17h＝0.05% 酒駕、4 秒微睡眠 70m、策略性小睡 30 分鐘；p.204–206 圖 11-3 戰術呼吸 4-4-4-4 與洗手切換開關；
 *      p.207–212 心理的止血帶、EAP 保密、1925 安心專線、五大危機警訊、REACT 五步驟與 PFA Do's & Don'ts；p.213–216 破除假性堅強與創傷後成長）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.3（p.82–85 面對死亡心理建設與 PTSD）、Ch.8（p.278–281 開放性氣胸與胸封貼片／三邊貼附）、
 *      Ch.18（p.450–454 TECC 熱暖冷動態分區、MARCH-R 胸封與冷區休克復甦）。
 */
window.CASE_10 = {
  id: "case10_before_dawn",
  volumeTag: "第十卷",
  shortTitle: "破曉之前",
  themeBadge: "跨夜聯防終章",
  title: "第十卷・破曉之前：全部弟兄，平安回家",
  subtitle: "凌晨連班轉運站持械騷動外圍集結通報",
  summary: "凌晨 03:05，連跑多趟大夜班的分隊警鈴再響——轉運站大廳傳出持械騷動，勤指中心急派救護組前往外圍跨機關集結點待命。疲憊的車庫裡，一夜沒睡的老顧伸手拿起了車鑰匙……",
  ppePanelLabel: "跨夜防禦、聯防與心理韌性紀錄（點擊看說明）",
  ppeSectionTitle: "跨夜防禦、聯防與心理韌性紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c10_end_dawn_soymilk",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 替受傷的病人止血，更替並肩的弟兄綁上心理的止血帶",
  victoryMusicTrack: "finale_dawn",
  startNode: "c10_node1_fatigue_keys",
  wheelNodeId: "c10_node5_wheel",
  stationTrackNodes: ["c10_node1_fatigue_keys"],
  initialStats: { safety: 62, control: 56, team: 66, stress: 32 },
  initialFlags: {
    fatigueSwapped: false,
    copilotSafe: false,
    zoneDisciplineSafe: false,
    tactical25dClean: false,
    mistSharp: false,
    psychTourniquetDone: false,
    buddyAssistDrive: false,
    buddyAssistTactical: false,
    fatigueSlip: false
  },
  statLabels: {
    safety: "安全防護",
    control: "戰術法理",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "fatigue_drive",
      name: "疲勞換手與副駕同車責任制",
      shortName: "疲勞防駕",
      tier: "standard",
      icon: "ambulance",
      desc: "清醒 17 小時等同酒駕 0.05%，4 秒微睡眠失控 70 公尺；主動喊停換手並由副駕代操平板無線電、協看 A 柱 11/2 點盲點與 20 km/h 逐段停煞（手冊 p.44, 47–53, 195–197）。"
    },
    {
      id: "zone_go_bag",
      name: "跨機關身分連結與暖冷分線裝備",
      shortName: "暖冷分線",
      tier: "standard",
      icon: "vest",
      desc: "遇警戒警力先靜止喊話報身分；暖區僅攜輕量 Go Bag（禁攜氧氣瓶／AED／大型急救箱），無戰術防彈裝備之協勤嚴守冷區接駁防線（手冊 p.164, 171, 177–178）。"
    },
    {
      id: "tactical_25d",
      name: "暖冷區處置、露械交警與防爆撤離",
      shortName: "聯防處置",
      tier: "standard",
      icon: "shield",
      desc: "開放性氣胸貼導氣胸封與胸前 MIST 卡；露械優先由警方解除武裝絕不自行清槍；遇無主可疑背包禁碰並轉 90° 實牆掩蔽撤離（手冊 p.165–166, 173, 177–179；教科書 p.280, 452）。"
    },
    {
      id: "psych_tourniquet",
      name: "4-4-4-4 呼吸與「心理的止血帶」",
      shortName: "心理止血",
      tier: "standard",
      icon: "medical",
      desc: "辨識同袍沉默退縮與內疚警訊，遞水不說教、陪做 4-4-4-4 戰術呼吸，運用 REACT 接住情緒並保密連結 EAP 與 1925 安心專線（手冊 p.14, 205–215）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 3 章（p.41, 44, 47–54 隧道視覺、A 柱 11/2 點盲點、前檔淨空、同車責任制、20 km/h 逐段停煞與交警指揮路口）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 9 章（p.164–166, 171–179 暖區走廊、RTF 滾動 T 字隊形、禁攜三寶、圖 9-1 武器包裹法禁清槍、IED 轉 90°、MIST 交接卡與額頭標記）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 & 11 章（p.14, 195–197, 204–216 清醒 17h＝酒駕 0.05%、4 秒微睡眠 70m、戰術呼吸 4-4-4-4、心理的止血帶、EAP 保密與 1925 安心專線、REACT 五步驟）",
    "參考教科書：第 3 章（p.82–85 壓力調適與 PTSD）、第 8 章（p.278–281 開放性氣胸與胸封）、第 18 章（p.450–454 TECC 三區分流與 MARCH-R）"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "c10_senior_exhausted" },
    partner: { id: "partner", name: "郝衝", title: "同梯警消 EMT（穩健駕駛與支援）", defaultSprite: "partner_eager" },
    police: { id: "police", name: "高剛警員", title: "轄區快打戒護小組長", defaultSprite: "c10_police_tactical" },
    nurse: { id: "nurse", name: "林芝薇", title: "急診護理師／冷區救護志工", defaultSprite: "c3_nurse_vest" },
    stone: { id: "stone", name: "石守正（石頭學長）", title: "帶傷退休老學長", defaultSprite: "c5_stone_warm" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "跨機關聯合派遣頻道", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・現場主手",
      summary: "承接跨夜連班救護主手職責，統籌行車同車防禦、跨機關暖區聯防處置、戰術交接與返隊團隊守望。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "隨隊出勤跨夜集結勤務，於授權下協助副駕路況協防、堅守外圍冷區接駁分流與返隊關懷同袍。"
    }
  ],

  chapters: [
    { id: "c10_node1_fatigue_keys", label: "節點 1：凌晨連班疲勞紅線" },
    { id: "c10_node2_copilot_drive", label: "節點 2：副駕同車防禦駕駛" },
    { id: "c10_node3_staging_linkup", label: "節點 3：轉運站集結與分線" },
    { id: "c10_node4_tactical_25d", label: "節點 4：跨機關 2.5D 實戰" },
    { id: "c10_node5_wheel", label: "節點 5：119 跨夜無線電突發" },
    { id: "c10_node6_mist", label: "節點 6：戰術 MIST 交接" },
    { id: "c10_node7_washbay_signal", label: "節點 7：清洗槽前的沉默訊號" },
    { id: "c10_node8_breathing_react", label: "節點 8：4-4-4-4 與心理止血帶" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "補眠時長",
      title: "突發詢問：友車弟兄連熬 20 小時問待命該睡多久",
      instructorLabel: "策略性休息與睡眠慣性（手冊 p.197）：黃金小睡時間為 30 分鐘（喝咖啡後立刻小睡 30 分鐘醒來剛好起效）；睡 45–90 分鐘反會引發約 20 分鐘睡眠慣性更昏沉",
      tag: "待命空檔無線電傳來友車弟兄苦笑：連熬二十小時快撐不住，喝了美式打算直接趴睡五十分鐘補眠",
      color: "#8f241f",
      targetNode: "c10_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "交警放行",
      title: "突發通報：支援救護車遇交警吹哨揮手放行紅燈路口",
      instructorLabel: "有交警指揮仍要逐段停煞（手冊 p.54）：交警目光專注救護車時易忽略後續車道來車，緊急車輛仍須逐段停煞、按鳴喇叭確認來車停妥",
      tag: "增援救護車回報正高速逼近路口，前方交警已舉手吹哨示意放行，後車問能否直接加速衝過減少延誤",
      color: "#7c4b1e",
      targetNode: "c10_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "交界物資",
      title: "突發請示：補運來的氧氣鋼瓶與精密儀器該擺哪裡",
      instructorLabel: "冷暖交界物資集中點原則（手冊 p.166）：交界點按 MARCH 模組擺放止血補給，嚴禁堆放易燃氧氣瓶與精密診斷儀器，應集中於後方冷區治療區",
      tag: "後勤車送來一批備用氧氣鋼瓶與攜帶式超音波，外圍同仁問要不要直接堆在暖冷交界走廊口方便拿",
      color: "#25495c",
      targetNode: "c10_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "傷票收放",
      title: "突發確認：撤出傷患的止血帶時間與 MIST 移交卡怎麼放",
      instructorLabel: "MIST 卡與額頭標記（手冊 p.179）：移交卡應固定於胸前口袋外或拉鍊明顯處、嚴禁塞進口袋，並以油性粗麥克筆在額頭寫『T + 時間』",
      tag: "友組剛替一名出血旅客打好止血帶撤出，怕下雨淋濕打算把移交卡對摺塞進傷患外套內袋",
      color: "#314a34",
      targetNode: "c10_eventD_intro"
    }
  ],

  competencies: [
    { id: "c10_fatigue_drive", plainLabel: "辨識連班疲勞微睡眠風險果斷換手，並落實副駕盲點與設備協防", label: "疲勞執勤風險管理（17h＝0.05% 酒駕）與同車責任制防禦駕駛", ref: "手冊 p.44, 47–54, 195–197" },
    { id: "c10_zone_discipline", plainLabel: "遇警力先靜止喊話報身分，嚴守暖區輕裝減重與無防彈裝備冷區界線", label: "跨機關身分連結、RTF 裝備減重與冷暖區安全分界", ref: "手冊 p.164, 171, 177–178" },
    { id: "c10_tactical_care", plainLabel: "完成胸封與 MIST 標記、露械交警絕不自清槍、見無主包轉 90° 實牆撤離", label: "暖／冷區戰術處置、解除武裝安全原則與 IED 應變", ref: "手冊 p.165–166, 173, 177–179；教科書 p.280, 452" },
    { id: "c10_mist_handover", plainLabel: "以直白語言依序交付受傷機制、部位、生命徵象與已執行處置", label: "跨機關直白語言通訊與戰術 MIST 傷情彙報", ref: "手冊 p.172, 179" },
    { id: "c10_psych_tourniquet", plainLabel: "敏銳辨識同袍心理警訊，以 4-4-4-4 呼吸與 REACT 保密連結 EAP／1925", label: "同儕壓力雷達、心理急救（PFA）、REACT 與 EAP／1925 支持網", ref: "手冊 p.14, 205–216；教科書 p.82–85" }
  ],

  nearMissStamps: [
    {
      id: "c10_nm_copilot_save",
      seal: "同車\n守望",
      title: "副駕盲點互補・把危險擋在路口前",
      stampName: "同車守望",
      flagKey: "buddyAssistAny",
      comment: "連跑大夜最怕兩個人一起掉線——幸好車上與現場都有搭檔即時補位，守住全員平安。"
    },
    {
      id: "c10_nm_dawn_hold",
      seal: "破曉\n扶穩",
      title: "跨夜驚險煞車・迎來天亮那杯豆漿",
      stampName: "破曉扶穩",
      minMistakes: 2,
      comment: "石頭學長把熱豆漿推到你面前：「連跑這麼多趟難免有慌的時候，重點是每次煞住都記得為什麼煞。能平安坐回這張桌子，就贏了。」"
    }
  ],

  rankCopy: {
    be: {
      seal: "紅線\n演練",
      title: "破曉前失守・幸好還能重來",
      comment: "老顧把鑰匙按在桌上，聲音低沉卻真誠：「撐到凌晨三點，最容易擊垮我們的往往不是最兇的現場，而是那句『再硬撐一下就過了』。喘口氣，回溯回去把這趟全隊一起帶回家。」"
    },
    perfectEmt: {
      seal: "破曉\n支柱",
      title: "破曉支柱・把每位弟兄都平安帶回分隊",
      comment: "金橘色朝陽伴隨緩緩升起的鐵捲門灑進車庫。桌上冒著白煙的巷口熱豆漿旁，靜靜擺著翻皺邊角的四色手冊與那只舊銀哨——石頭學長與老顧十年來首度面對面笑開，郝衝沉穩可靠地站在身側，而你也真正長成了能替學長綁上「心理止血帶」的分隊支柱。"
    },
    perfectVolunteer: {
      seal: "守望\n破曉",
      title: "守望破曉・冷區與心防最溫暖的後盾",
      comment: "晨光照亮值班桌上的熱豆漿與飯糰。老顧眼眶微熱卻笑著拍拍你肩膀：「從凌晨副駕盯盲點、外圍冷區穩穩接駁，到剛才清洗槽前拉住我一起呼吸——沒有高風險裝備卻守住了全隊最關鍵的防線，有你並肩真的太好了。」"
    },
    good: {
      seal: "平安\n破曉",
      title: "平安破曉・守住跨機關與同儕心防",
      comment: "石頭學長抿了口熱豆漿點點頭：「大夜連班還扛跨機關現場不容易，幾個小漏項記進復盤，但最重要的——人活著回來、心也接住了。」"
    },
    pass: {
      seal: "險渡\n黎明",
      title: "險渡黎明・防禦駕駛與跨機關細節再磨熟",
      comment: "老顧遞來溫熱紙杯：「今晚幾道關卡都是踩在邊線驚險過關。把疲勞換手、暖區減重、露械交警跟同儕關懷再順一遍，下一班會更穩。」"
    }
  },

  // =========================================================================
  // 4 大致命／心理紅線事故結局（BE）— 嚴格對應 4 張實圖與官方頁碼
  // =========================================================================
  badEndings: {
    c10_be1_microsleep: {
      id: "c10_be1_microsleep",
      stamp: "微睡眠偏離",
      title: "事故結局 BE-1：四秒的黑暗",
      summary: "連班清醒超過 19 小時仍硬撐上方向盤（或行車中副駕低頭滑平板放任駕駛單手操作分心），時速 60 公里逼近市區十字路口時，大腦突然強制關機進入四秒「微睡眠」——車輛在無聲中失控滑出七十公尺偏壓雙黃線，驚險鎖死在對向來車頭燈前。",
      roleSummary: {
        emt: "未在出勤前果斷攔阻連班 19 小時的疲勞駕駛換手，或坐副駕駛座未落實同車責任制代操無線電與協防盲點。",
        volunteer: "察覺駕駛極度疲勞卻礙於資歷未開口建議換手，或協助副駕時未幫忙盯緊右側盲點與聯絡事項，讓駕駛陷入分心微睡眠。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.11（p.195–197 圖 11-1）：清醒 17 小時等同血液酒精濃度 0.05%（刑事公共危險罪），24 小時等同 0.10%；時速 60 km/h 下 4 秒微睡眠會使車輛失控約 70 公尺。",
        "《救護安全手冊》Ch.3（p.44, 47, 50）：避免單手開車操作無線電／GPS，應落實「同車責任制」由副駕駛協助操作設備、監看右側 A 柱 2 點鐘盲點並示意避讓。"
      ],
      justCulture: "老顧握著已經冷掉的手搖飲輕嘆口氣：「連跑十幾個小時大腦關機是本能，不是意志力不夠。撐不住要敢喊換手、坐副駕要當駕駛的第二雙眼——回溯回去，別拿全車的命去賭那四秒。」"
    },
    c10_be2_warmzone_overload: {
      id: "c10_be2_warmzone_overload",
      stamp: "重裝越線",
      title: "事故結局 BE-2：錯置的重裝與誤判",
      summary: "在尚未確保的轉運站暖區，硬扛沉重的氧氣鋼瓶、AED 與大型急救箱跟著快打警力推進（或無戰術防彈背心與頭盔之救護協勤貿然越線進入暖區）——突發移防急轉時沉重箱體絆住腳步、瞬間脫離警力滾動 T 字武力保護圈，整組被迫中止救援緊急後撤。",
      roleSummary: {
        emt: "違反 RTF 暖區「輕量、高效」與快進快出原則，誤將明文禁止之氧氣瓶、AED 或大型急救箱攜入暖區導致脫隊暴露風險。",
        volunteer: "未配備戰術等級防彈背心與頭盔卻越過冷暖交界線踏入暖區，使團隊既要分神保護協勤又失去冷區接駁主力。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.9（p.164, 177–178 表 9-1）：暖區僅限在警察武力保護下由具戰術裝備之人員攜帶輕量 Go Bag 快進快出；嚴禁攜入氧氣瓶（具爆炸風險且過重）、AED（暖區不做 CPR）與大型急救箱。",
        "《救護安全手冊》Ch.9（p.164, 177）：無高風險戰術防護裝備者嚴禁踏入暖區，應堅守外圍安全冷區執行接駁與進階照護。"
      ],
      justCulture: "高剛拉緊頭盔帶拍了拍你的肩：「在暖區裡面，多扛十公斤器材不是更專業，是讓整組跑不掉；沒穿防彈裝備守好冷區接駁，反而才是救回最多條命的位置。回溯重來！」"
    },
    c10_be3_trigger_mistake: {
      id: "c10_be3_trigger_mistake",
      stamp: "誤觸扳機",
      title: "事故結局 BE-3：扳機上的誤觸",
      summary: "發現倒地個案腰際露出疑似金屬武器時，沒有第一時間交由身旁快打員警接手解除武裝，竟戴著檢驗手套伸手抓取並試圖自行退彈匣、拉滑套清槍——緊張滑手瞬間手指差點誤入扳機護弓，一旁快打警員猛然壓低重心急攔，全員冷汗浸透內衣。",
      roleSummary: {
        emt: "現場已有執法人員卻未優先由警方解除武裝，甚至違反禁令貿然操作退彈匣／拉滑套等清槍動作，釀成極高走火與破壞物證風險。",
        volunteer: "在冷區交接時未核對警方解除武裝註記，竟自行伸手翻探個案腰袋檢查器械，險些誤觸危及全場安全。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.9（p.165 圖 9-1）：現場有執法人員應優先由警方執行辨識、上銬、搜身與解除武裝；救護員嚴禁貿然操作退彈匣、拉滑套等清槍動作，以免誤擊走火。",
        "《救護安全手冊》Ch.9（p.165）：僅在無執法人員協助時，方由救護員戴手套遵守四大安全守則，採「移除腰帶法」或「武器包裹法」（夾鏈袋保存指紋＋膠帶／捲式護木包覆扳機護弓）收妥交警。"
      ],
      justCulture: "高剛深吸一口氣按住你的手腕：「武器永遠假設已上膛，救護員千萬別手癢去清槍！旁邊有我們警察直接交給我們；就算真的沒警察，也是整條腰帶移除或直接包死扳機護弓點交。回溯回去把這條底線釘牢。」"
    },
    c10_be4_silent_wall: {
      id: "c10_be4_silent_wall",
      stamp: "沉默之牆",
      title: "事故結局 BE-4：沉默的防線",
      summary: "明明看見平常最沉穩的老顧在清洗槽前反覆洗手發呆、神情空洞流露極度內疚，卻礙於「學長抗壓性一向很強」「別多管閒事」的英雄包袱，只丟下一句「別想太多快去睡」便轉身離開——清洗區裡只剩滴水聲與那張沒人接起的點檢板，把最需要拉一把的同袍留在沉默的高牆後。",
      roleSummary: {
        emt: "忽略同袍經歷重大兒虐與高壓跨夜勤務後的行為退縮與內疚警訊，用「別想太多」關閉溝通大門且未啟動心理急救與專業資源轉介。",
        volunteer: "察覺資深學長狀態異常卻以為自己只是協勤不便多問，錯失以一句真誠關懷與陪伴呼吸替同袍綁上「心理止血帶」的關鍵時刻。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.11（p.207–210）：救護技術員承受極高心理創傷風險，當搭檔於兒虐或重大勤務後出現沉默退縮、極度內疚等五大徵兆，通報求援不是抓耙子，而是替大出血的兄弟打上「心理的止血帶」。",
        "《救護安全手冊》Ch.11（p.210–212）：應運用 REACT 模式與 PFA 指南安靜傾聽、避免說「看開一點／別想太多」或急著現場檢討，並主動保密連結 EAP 或 24 小時免費 1925 安心專線。"
      ],
      justCulture: "（畫面克制靜默，沒有指責）石頭學長把那杯熱豆漿放到你手邊，聲音柔和得少見：「我們練了一輩子怎麼救陌生人，最常漏掉的就是站在身邊、一聲不吭的自己人。別怕開口多問一句『你還好嗎』——回溯回去，這次留步陪老顧把氣喘勻。」"
    }
  },

  // =========================================================================
  // 8 大核心劇情與互動節點
  // =========================================================================
  nodes: {
    // -----------------------------------------------------------------------
    // 節點 1：凌晨 03:05 連班疲勞值班桌（辨識疲勞酒駕風險・果斷喊停換手）
    // -----------------------------------------------------------------------
    c10_node1_fatigue_keys: {
      id: "c10_node1_fatigue_keys",
      chapter: "節點 1：凌晨連班疲勞紅線",
      type: "choice",
      scene: "c10_fatigue_duty_desk",
      stageMood: "night",
      musicTrack: "station",
      speaker: "senior",
      leftChar: "c10_senior_exhausted",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "【凌晨 03:05・分隊值班室】\n接連跑完兩晚高壓勤務，派勤夾板已經寫滿整頁；昨夜那趟安靜透天厝兒虐案後，老顧幾乎整夜沒闔眼，桌邊那杯手搖美式還凝著水珠。就在大夜最沉的時候，車庫警鈴驟然響起——\n「勤指通報：轉運站大廳傳出持械騷動，請救護組前往外圍跨機關集結點待命！」\n連續清醒已經超過 19 小時的老顧揉了揉泛紅的眼睛，順手抓起桌上的救護車鑰匙往車庫走：「沒事，轉運站五分鐘就到，我喝口冰美式開就好……」",
        volunteer: "【凌晨 03:05・分隊值班室】\n你與剛補眠四小時醒來的郝衝正在整理耗材，大夜警鈴再度劃破車庫寂靜——轉運站大廳傳出持械騷動，勤指中心指派本組前往外圍集結點待命！\n只見連續清醒已逾 19 小時、連晚飯都沒吃的老顧眉心緊鎖、眼皮明顯發沉，卻仍下意識伸手撈起救護車鑰匙說：「喝兩口咖啡提個神就行，我來開車比較快。」郝衝看了一眼老顧背影有點猶豫，你立刻開口——"
      },
      roleChoices: {
        emt: [
          {
            id: "c10_n1_swap_driver",
            label: "攔住老顧換休息足的郝衝開車，我坐副駕協防路況",
            stats: { safety: 16, control: 14, team: 14, stress: -4 },
            flags: { fatigueSwapped: true },
            instructorHint: "正解（手冊 p.195–197）：清醒 17 小時等同血液酒精濃度 0.05% 酒駕風險，咖啡因只是暫時欺騙疲勞接受器；應果斷喊停換由較清醒的同梯駕駛，自己坐副駕扛起同車責任制。",
            response: {
              speaker: "partner",
              leftChar: "c10_senior_exhausted",
              rightChar: "partner_eager",
              activeSide: "right",
              text: "你穩穩伸手接過車鑰匙放進郝衝掌心：「老顧，你清醒超過十九小時了，開上路跟酒駕沒兩樣——咖啡只會騙大腦而已。今晚讓休息夠的郝衝穩穩開，我坐副駕盯盲點跟無線電，你先在後座閉眼喘口氣！」\n老顧怔了一秒，疲憊的嘴角微微一牽沒再逞強。郝衝神情少見地沉穩接過鑰匙：「放心交給我！這次我逐段停煞絕不搶快，{{playerName}} 副駕幫我看緊！」"
            },
            next: "c10_node2_copilot_drive"
          },
          {
            id: "c10_n1_let_gu_drive_be",
            label: "轉運站很近老顧又熟路，遞提神飲料讓他撐完這趟",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be1_microsleep",
            mistake: "放任清醒超過 19 小時的同仁靠咖啡因硬撐駕駛緊急車輛，引發時速 60 km/h 四秒微睡眠失控 70 公尺重大事故風險（手冊 p.195–197）。",
            instructorHint: "致命紅線（BE-1｜手冊 p.195–197）：清醒 17h 等同酒駕 0.05%，咖啡因無法消除睡眠債與微睡眠風險！"
          },
          {
            id: "c10_n1_halfway_swap",
            label: "怕拖到出勤秒數先讓老顧開出巷口，紅燈再看狀況換",
            stats: { safety: -10, control: -8, team: -2, stress: 10 },
            flags: { fatigueSlip: true },
            mistake: "未於發車前即果斷攔阻疲勞駕駛，意圖上路後再臨機換手增加路口風險（手冊 p.195–197）。",
            instructorHint: "錯誤（手冊 p.197）：微睡眠發生時本人完全無感，絕不可抱著「先開一段看看」的心態上路。",
            response: {
              speaker: "partner",
              leftChar: "c10_senior_exhausted",
              rightChar: "partner_shocked",
              activeSide: "right",
              text: "剛拉開車門，老顧連打擋桿都差點摸空半拍——郝衝立刻喊停搶回鑰匙：「不行啦老顧，微睡眠四秒就衝七十公尺，別先開一段賭運氣！我來開，{{playerName}} 快上副駕幫我盯路口！」"
            },
            next: "c10_node2_copilot_drive"
          }
        ],
        volunteer: [
          {
            id: "c10_n1_vol_swap",
            label: "坦白提醒老顧已連醒 19 小時，請郝衝開車我坐副駕",
            stats: { safety: 16, control: 14, team: 16, stress: -4 },
            flags: { fatigueSwapped: true },
            instructorHint: "正解（手冊 p.195–197）：協勤主動當團隊壓力與疲勞雷達，開口勸阻疲勞駕駛換手並自請坐副駕協助盲點與設備。",
            response: {
              speaker: "senior",
              leftChar: "c10_senior_exhausted",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧聽完低頭看了一眼發抖的指尖，長長嘆了口氣把鑰匙交給郝衝：「……謝了 {{playerName}}，剛才我自己真的差點沒察覺。郝衝你穩穩開，我授權 {{playerName}} 坐右側副駕幫你看盲點跟清點前檔雜物！」\n郝衝神情穩重地點點頭：「放心！我一定逐段停煞，我們穩穩過去！」"
            },
            next: "c10_node2_copilot_drive"
          },
          {
            id: "c10_n1_vol_let_gu_be",
            label: "顧慮資歷不好意思攔學長，只遞杯冰美式請他小心開",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be1_microsleep",
            mistake: "明知帶隊學長連醒 19 小時極度疲勞，卻因顧忌資歷未開口勸阻換手，釀成四秒微睡眠偏離危機（手冊 p.195–197）。",
            instructorHint: "致命紅線（BE-1）：安全面前不分資歷，咖啡因無法抵銷 19 小時睡眠債！"
          },
          {
            id: "c10_n1_vol_fast_siren",
            label: "提議老顧開大警笛吹冷氣提神，快到轉運站再喘氣",
            stats: { safety: -10, control: -8, team: -2, stress: 10 },
            flags: { fatigueSlip: true },
            mistake: "誤信開冷氣與大聲警笛能克服微睡眠，未於出車前果斷換由較清醒同仁駕駛（手冊 p.197）。",
            instructorHint: "錯誤（手冊 p.41, 197）：警鳴與疲勞反而更容易誘發腎上腺素緊繃與隧道視覺，絕非解方。",
            response: {
              speaker: "partner",
              leftChar: "c10_senior_exhausted",
              rightChar: "partner_eager",
              activeSide: "right",
              text: "郝衝立刻搖頭一把接過鑰匙：「吹冷氣跟響警笛擋不住微睡眠啦！老顧你昨晚都沒睡，今天我開車、{{playerName}} 跟我坐前座當同車副駕盯路況！」"
            },
            next: "c10_node2_copilot_drive"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 2：【全新互動模組 1】renderDrivingHazardSim — 台灣左駕副駕同車責任制
    // -----------------------------------------------------------------------
    c10_node2_copilot_drive: {
      id: "c10_node2_copilot_drive",
      chapter: "節點 2：副駕同車防禦駕駛",
      type: "driving_hazard",
      scene: "c10_copilot_road_pov",
      stageMood: "night",
      musicTrack: "tension",
      speaker: "partner",
      leftChar: "partner_eager",
      rightChar: "c10_senior_exhausted",
      activeSide: "left",
      dynamicText: {
        emt: "【凌晨 03:08・台灣左駕 119 救護車右側副駕駛座】\n雨後深夜市區道路，左側駕駛座上的郝衝雙手穩握方向盤正逼近一處紅燈大路口。中控無線電突然響起勤指更新通知、擋風玻璃下還滑著一張白色反光夾板，右側 A 柱死角外隱約有深夜機車油門聲衝來！\n直接點擊畫面內外各處物件，扛起副駕駛「同車責任制」協防過關！",
        volunteer: "【凌晨 03:08・台灣左駕 119 救護車右側副駕駛座】\n郝衝在老顧授權下專注雙手握盤逼近深夜紅燈路口：「{{playerName}}，前座我全神盯前方跟煞車，麻煩你幫我守右側盲點、前檔雜物跟中控設備！」\n直接點擊畫面中車內外各個位置完成副駕協防！"
      },
      drivingHazard: {
        sceneKey: "c10_copilot_road_pov",
        sceneAlt: "台灣左駕靠右行駛救護車副駕駛座第一人稱防禦駕駛實景台",
        bannerTitle: "副駕駛同車責任制：點擊車內外各路況與設備協防通過紅燈路口",
        howToLineByRole: {
          emt: "操作方式：點擊畫面上車內外各處（不限先後順序）→ 選副駕協防動作 → 完成後按右上送出",
          volunteer: "操作方式：獲授權協防，點擊車內外各處（不限順序）→ 選協防動作 → 完成後按右上送出"
        },
        submitBtnLabel: "完成路口協防・駛抵轉運站 →",
        defaultNoteByRole: {
          emt: "點擊畫面左側駕駛、左／右 A 柱盲點、前檔反光夾板、中控無線電平板與後視鏡安全帶完成同車防禦協防。",
          volunteer: "點擊畫面各路況盲點與中控設備協助郝衝穩妥通過紅燈路口（不限順序）。"
        },
        missNote: "這處車頂無異常，試著點選左側駕駛、左右 A 柱盲點、中控無線電平板、前檔下方儀表檯面或安全帶。",
        requiredStepKeys: ["drv_step_brake", "drv_left_pillar", "drv_right_moto", "drv_copilot_radio", "drv_clear_dash"],
        hotspots: [
          {
            id: "c10_hs_driver_speed",
            title: "左側駕駛（郝衝）與路口紅燈減速",
            shortTitle: "駕駛與紅燈",
            isKeyObject: true,
            x: 6, y: 49, w: 33, h: 35,
            doneTag: "20km/h逐段停煞",
            observeNote: "前方號誌轉紅，鄰近車道有停等貨車遮擋視線；郝衝雙手握方向盤正準備通過紅燈路口。",
            actions: [
              {
                id: "c10_act_step_brake",
                stepKey: "drv_step_brake",
                shortLabel: "提醒預作煞車・20km/h以下逐段停煞鳴喇叭",
                label: "提醒預煞降至 20 以下逐段停煞、按鳴喇叭再過",
                feedback: "「右腳預煞、壓在二十以下逐段停煞按喇叭！」郝衝沉穩收油點煞確認每條車道停妥，安全餘裕多出六公尺！",
                instructorHint: "正解（手冊 p.48, 51–53）：紅燈視線受遮蔽時須預作煞車、降至 20 km/h 以下逐段停煞並按鳴喇叭。"
              },
              {
                id: "c10_act_rush_siren",
                stepKey: "drv_rush_trap",
                shortLabel: "警笛已響維持時速 50 衝過",
                label: "凌晨車少警笛又響，建議維持時速 50 趕快通過",
                isTrap: true,
                trapKey: "rushed_redlight",
                feedback: "救護車僅具相對路權，時速 50 闖視線遮蔽紅燈極易遭側向綠燈車撞擊！",
                instructorHint: "錯誤（手冊 p.51–52）：緊急車輛為相對路權，闖紅燈側撞是救護車最大宗事故。"
              }
            ]
          },
          {
            id: "c10_hs_left_a_pillar",
            title: "左側 A 柱（11 點鐘盲點）與前車流",
            shortTitle: "左 A 柱 11 點",
            isKeyObject: true,
            x: 20, y: 20, w: 28, h: 28,
            doneTag: "前傾探頭排盲",
            observeNote: "台灣左駕車左側 A 柱離駕駛眼最近，在視野 11 點鐘方向形成較大盲點，且前方同向轎車突然減速偏靠！",
            actions: [
              {
                id: "c10_act_left_pillar",
                stepKey: "drv_left_pillar",
                shortLabel: "提醒身體前傾左右探頭・不超齊頭車",
                label: "提醒身體前傾擺頭繞開左 A 柱、絕不超齊頭車",
                feedback: "你立刻喊出：「前車突減速別超齊頭車，身體前傾繞開十一點盲點！」郝衝前傾探頭果真看見斑馬線上急跑的行人！",
                instructorHint: "正解（手冊 p.44, 49）：左側 A 柱為 11 點鐘大盲點，須身體前傾擺頭探看，且前車突減速嚴禁超齊頭車。"
              },
              {
                id: "c10_act_overtake_left",
                stepKey: "drv_overtake_trap",
                shortLabel: "叫駕駛切對向雙黃線超前車",
                label: "前車開太慢耽誤任務，建議跨雙黃線直接超過去",
                isTrap: true,
                trapKey: "cross_double_yellow",
                feedback: "路口跨越雙黃線逆向超車極易與橫向直行或轉彎車輛迎面相撞！",
                instructorHint: "錯誤（手冊 p.49, 54）：禁止在路口跨越雙黃線逆向超車，也不可超齊頭車。"
              }
            ]
          },
          {
            id: "c10_hs_right_moto",
            title: "右側 A 柱（2 點鐘盲點）與衝出機車",
            shortTitle: "右盲點與機車",
            isKeyObject: true,
            x: 69, y: 26, w: 21, h: 27,
            doneTag: "哨音手勢避讓",
            observeNote: "右側 A 柱 2 點鐘方向正好擋住橫向慢車道——透過右側窗縫你瞥見一輛深夜外送機車沒減速正往路口滑出來！",
            actions: [
              {
                id: "c10_act_right_moto",
                stepKey: "drv_right_moto",
                shortLabel: "報右方來車並搖窗吹哨手勢示意停讓",
                label: "立刻口頭報右方機車，搖窗吹哨加手勢示意停讓",
                feedback: "「右二點鐘有機車！」你果斷降窗吹哨伸手示意，騎士聽見哨音急忙煞停在白線外，危機瞬間化解！",
                instructorHint: "正解（手冊 p.44, 50, 53）：右側 A 柱為 2 點鐘盲點，副駕依同車責任制協助確認右方來車並吹哨手勢示意停讓。"
              },
              {
                id: "c10_act_right_ignore",
                stepKey: "drv_right_ignore",
                shortLabel: "等騎士自己聽見警笛煞車",
                label: "覺得車頂紅燈很亮騎士一定看得見，不用多喊",
                isTrap: true,
                trapKey: "missed_right_moto",
                feedback: "深夜騎士戴全罩安全帽常聽不見警笛，副駕未即早示警差點在路口右側擦撞！",
                instructorHint: "錯誤（手冊 p.50, 53）：不可假設橫向綠燈騎士一定會主動讓行。"
              }
            ]
          },
          {
            id: "c10_hs_radio_tablet",
            title: "中控無線電手咪與導航平板",
            shortTitle: "無線電與平板",
            isKeyObject: true,
            x: 41, y: 59, w: 17, h: 27,
            pillPos: "above",
            doneTag: "副駕代操通訊",
            observeNote: "中控無線電亮燈傳來勤指最新集結位置座標，導航平板也跳出改道通知；郝衝正緊盯著路口車流。",
            actions: [
              {
                id: "c10_act_copilot_radio",
                stepKey: "drv_copilot_radio",
                shortLabel: "副駕接手操作無線電平板・讓駕駛雙手握盤",
                label: "由副駕接手切頻回報與看導航，讓駕駛雙手握盤",
                feedback: "你俐落拿起手咪完成勤指回報並唸出右轉集結入口，郝衝全程雙手穩穩握住方向盤沒低過一次頭！",
                instructorHint: "正解（手冊 p.47, 50）：禁止駕駛單手開車操作無線電或 GPS，應由副駕駛依同車責任制全權協助操作設備。"
              },
              {
                id: "c10_act_driver_onehand_be",
                stepKey: "drv_onehand_be",
                shortLabel: "請駕駛順手切無線電我先滑平板查資料",
                label: "叫駕駛順手抓手咪回報，我低頭滑平板查站體圖",
                isFatal: true,
                fatalBeId: "c10_be1_microsleep",
                feedback: "駕駛單手抓無線電低頭切頻、副駕又埋頭滑平板雙雙離眼路況……",
                instructorHint: "致命紅線（BE-1｜手冊 p.47, 50）：駕駛單手離盤低頭切頻＋副駕未協防路況極易釀成失控事故！"
              }
            ]
          },
          {
            id: "c10_hs_dash_glare",
            title: "前擋風玻璃下儀表檯面反光雜物",
            shortTitle: "前檔反光雜物",
            isKeyObject: true,
            x: 59, y: 55, w: 22, h: 15,
            doneTag: "前檔已淨空",
            observeNote: "儀表板上方前擋玻璃底下放著雜物與淺色文件夾，街燈與雨滴一照在玻璃上泛起反光遮住斑馬線角落！",
            actions: [
              {
                id: "c10_act_clear_dash",
                stepKey: "drv_clear_dash",
                shortLabel: "立刻收離前檔下方保持淨空防反光",
                label: "立刻收妥夾板保持前檔下方淨空，消除玻璃反光",
                feedback: "一收走白色夾板，前擋風玻璃上的反光影立刻消失，路口行人穿越道變得清清楚楚！",
                instructorHint: "正解（手冊 p.47 圖 3-12）：儀表板與前擋玻璃下方須保持淨空，避免物品滑落分心及淺色反光遮蔽視線。"
              },
              {
                id: "c10_act_keep_dash",
                stepKey: "drv_keep_dash",
                shortLabel: "等等下車要寫字先放儀表板上",
                label: "下車就要抄資料，先留著壓在儀表板上比較順手",
                isTrap: true,
                trapKey: "dash_glare",
                feedback: "淺色夾板持續在前擋玻璃反光，轉彎時險些遮蔽行穿線邊緣！",
                instructorHint: "錯誤（手冊 p.47）：淺色物品置於前檔下極易造成大面積反光。"
              }
            ]
          },
          {
            id: "c10_hs_seatbelt_mirror",
            title: "前座安全帶與右側主後視鏡",
            shortTitle: "安全帶與後視鏡",
            isKeyObject: false,
            x: 82, y: 54, w: 17, h: 30,
            doneTag: "繫帶鏡面正常",
            observeNote: "前座全員皆已繫妥安全帶；右側主後視鏡視野略寬於左側，可反射車後約 10 公尺以外範圍（變換左車道時仍須提醒駕駛轉頭確認左後盲區）。",
            actions: []
          }
        ],
        evaluate: function (res, ctx) {
          const steps = (res && res.steps) || [];
          const keys = (res && res.stepKeys) || [];
          const teamVal = (ctx && ctx.team) || 0;
          if (steps.some((s) => s.isFatal)) return "be_drive";
          const req = ["drv_step_brake", "drv_left_pillar", "drv_right_moto", "drv_copilot_radio", "drv_clear_dash"];
          const hit = req.filter((k) => keys.includes(k)).length;
          const hasTrap = steps.some((s) => s.isTrap);
          if (hit === 5 && !hasTrap) return "perfect";
          if (hit >= 4 && !hasTrap && teamVal >= 66) return "buddy_assist";
          if (hit >= 2) return "partial";
          return "be_drive";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c10_n2_perfect",
              label: "副駕完整落實同車責任制：逐段停煞、排 A 柱盲點、代操無線電與前檔淨空",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["fatigue_drive"],
              flags: { copilotSafe: true },
              competency: "c10_fatigue_drive",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c10_senior_exhausted",
                activeSide: "left",
                text: "救護車平穩通過三個深夜紅燈路口，準時滑進轉運站外圍警戒區！郝衝鬆開方向盤露出一口白牙：「{{playerName}}，有你在旁邊當第二雙眼報盲點又幫切頻，我今天開得比平常穩十倍！」\n後座稍微閉目養神幾分鐘的老顧也睜眼點頭：「這才叫同車責任制。下車，高剛的快打小組在前面等我們！」"
              },
              next: "c10_node3_staging_linkup"
            },
            buddy_assist: {
              id: "c10_n2_buddy",
              label: "完成核心盲點與通訊協防，高默契下郝衝順手補齊最後一項防禦細節",
              stats: { safety: 12, control: 12, team: 12, stress: 0 },
              ppeOn: ["fatigue_drive"],
              ppeNote: { fatigue_drive: "副駕協防核心到位，高默契下郝衝補齊細節平安抵站" },
              flags: { copilotSafe: true, buddyAssistDrive: true, buddyAssistAny: true },
              competency: "c10_fatigue_drive",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c10_senior_exhausted",
                activeSide: "left",
                text: "郝衝配合你的口令逐段停煞並順手補看了一眼盲點，平穩停進轉運站外圍集結點：「默契補位！沒擦沒碰穩穩到場，下車找高剛會合！」"
              },
              next: "c10_node3_staging_linkup"
            },
            partial: {
              id: "c10_n2_partial",
              label: "部分副駕協防漏項由郝衝急煞補救，驚險駛抵轉運站外圍",
              stats: { safety: 2, control: 0, team: 2, stress: 8 },
              ppeOn: ["fatigue_drive"],
              ppeNote: { fatigue_drive: "部分盲點或前檔淨空由郝衝急煞補救" },
              flags: { copilotSafe: true, fatigueSlip: true },
              mistake: "副駕駛座同車協防漏掉部分盲點警示、前檔淨空或代操設備細節（手冊 p.44, 47–53）。",
              response: {
                speaker: "senior",
                leftChar: "c10_senior_exhausted",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "車在路口急煞了一下總算沒擦撞，穩穩停到轉運站外圍。老顧扶正安全帶提醒：「還好沒硬撐讓我開，但副駕記得把左右 A 柱、前檔淨空跟無線電一次顧齊。下車找高剛！」"
              },
              next: "c10_node3_staging_linkup"
            },
            be_drive: {
              id: "c10_n2_be",
              label: "副駕未落實同車責任制協防或放任駕駛單手分心釀成危急偏離",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c10_be1_microsleep",
              mistake: "行車未落實副駕同車責任制協防盲點與代操設備，使疲勞與分心釀成四秒微睡眠偏離風險（手冊 p.47, 50, 197）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c10_n2_vol_perfect",
              label: "獲授權於副駕完整協防 A 柱盲點、逐段停煞提醒、代操通訊與前檔淨空",
              stats: { safety: 16, control: 16, team: 16, stress: -4 },
              ppeOn: ["fatigue_drive"],
              flags: { copilotSafe: true },
              competency: "c10_fatigue_drive",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c10_senior_exhausted",
                activeSide: "left",
                text: "救護車穩穩滑進轉運站外圍集結點！郝衝朝你比了個大拇指：「{{playerName}} 你這個副駕超罩的欸，右側機車跟反光夾板都幫我抓出來，一路開得超安心！」老顧也點點頭：「下車，前面是跨機關集結點！」"
              },
              next: "c10_node3_staging_linkup"
            },
            buddy_assist: {
              id: "c10_n2_vol_buddy",
              label: "完成主要副駕協防項目，高默契下郝衝補齊細節穩妥抵站",
              stats: { safety: 12, control: 12, team: 14, stress: 0 },
              ppeOn: ["fatigue_drive"],
              ppeNote: { fatigue_drive: "協勤副駕協防到位，郝衝補齊細節穩妥抵站" },
              flags: { copilotSafe: true, buddyAssistDrive: true, buddyAssistAny: true },
              competency: "c10_fatigue_drive",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c10_senior_exhausted",
                activeSide: "left",
                text: "郝衝配合你的提示穩穩過關：「默契補位！剛才右邊那台機車虧你有喊，安全到站，我們下車！」"
              },
              next: "c10_node3_staging_linkup"
            },
            partial: {
              id: "c10_n2_vol_partial",
              label: "協助部分路況協防，其餘盲點與淨空由郝衝及時補救",
              stats: { safety: 2, control: 0, team: 2, stress: 8 },
              ppeOn: ["fatigue_drive"],
              ppeNote: { fatigue_drive: "部分副駕協防細節由郝衝現場補救" },
              flags: { copilotSafe: true, fatigueSlip: true },
              mistake: "副駕協防漏掉部分 A 柱盲點、前檔淨空或代操聯絡提醒（手冊 p.44, 47–53）。",
              response: {
                speaker: "senior",
                leftChar: "c10_senior_exhausted",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "救護車在轉運站外停穩。老顧提醒：「剛才急煞那一下還好沒事，記住副駕要同步顧好前檔淨空、左右盲點跟無線電。準備下車！」"
              },
              next: "c10_node3_staging_linkup"
            },
            be_drive: {
              id: "c10_n2_vol_be",
              label: "副駕未協防盲點並放任駕駛單手操作分心致失控危機",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c10_be1_microsleep",
              mistake: "未落實副駕同車協防導致路口分心與微睡眠風險（手冊 p.47, 50, 197）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 3：凌晨轉運站外圍集結點（遇警靜止報身分・暖區減重 vs 協勤冷區防線）
    // -----------------------------------------------------------------------
    c10_node3_staging_linkup: {
      id: "c10_node3_staging_linkup",
      chapter: "節點 3：轉運站集結與分線",
      type: "choice",
      scene: "c10_terminal_staging",
      stageMood: "night",
      musicTrack: "tension",
      speaker: "police",
      leftChar: "c10_police_tactical",
      rightChar: "c3_nurse_vest",
      activeSide: "left",
      dynamicText: {
        emt: "【凌晨 03:14・轉運站外圍跨機關集結點】\n紅藍警燈映照潮濕廣場，穿戴黑色防彈背心與執勤頭盔的高剛率轄區快打小組守在玻璃大門外：「消防！這邊已壓制主要威脅並打通暖區走廊，但大廳裡還有傷患跟未完全清查區域，需要一組穿防彈裝備的 RTF 跟我進去快進快出！」\n剛休假路過並依規範在深色便服外套外罩上志工反光背心的林芝薇已協助鋪好外圍雨棚冷區防潮墊。出發前你先怎麼做？",
        volunteer: "【凌晨 03:14・轉運站外圍跨機關集結點】\n紅藍警燈閃爍，全裝警戒的高剛警員迎面比出手勢確認身分：「消防組先原地報身分！大廳內已劃為暖區，我帶穿好防彈裝備的老顧跟警消進去快進快出撤人！」\n這時旁邊有焦急民眾催促你：「裡頭聽說有人流血，你們志工快幫忙扛氧氣瓶跟著警察衝進去救啊！」\n一旁穿深色便服外套外罩志工反光背心的林芝薇看向你，你身上只有一般反光背心、沒有戰術防彈裝備——你立刻怎麼決定？"
      },
      roleChoices: {
        emt: [
          {
            id: "c10_n3_rtf_gobag",
            label: "喊消防報身分穿防彈裝，只背輕量 Go Bag 禁攜氧瓶",
            stats: { safety: 16, control: 16, team: 14, stress: -4 },
            ppeOn: ["zone_go_bag"],
            flags: { zoneDisciplineSafe: true },
            competency: "c10_zone_discipline",
            instructorHint: "正解（手冊 p.164, 171, 177–178 表 9-1）：靜止喊話報身分防誤擊，著戰術防彈裝後只攜輕量 Go Bag（止血帶、胸封、傷票、捲式擔架、麥克筆），嚴禁把氧氣瓶、AED、大型箱帶進暖區。",
            response: {
              speaker: "police",
              leftChar: "c10_police_tactical",
              rightChar: "c10_senior_exhausted",
              activeSide: "left",
              text: "你高聲喊出「消防！消防！」確認身分，與老顧卸下沉重氧氣瓶、AED 與大型急救箱交給外圍冷區的林芝薇與郝衝，只背起裝滿止血帶、胸封貼片、傷票與粗麥克筆的輕量 Go Bag。\n高剛滿意點頭：「漂亮！氧氣瓶會炸又拖慢速度——我們三前鋒一後衛排成滾動 T 字，你們兩位緊貼我們武力保護圈中央，跟我進暖區！」"
            },
            next: "c10_node4_tactical_25d"
          },
          {
            id: "c10_n3_heavy_gear_be",
            label: "怕裡頭傷患缺氧心跳停，把氧氣瓶與 AED 一起扛進去",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be2_warmzone_overload",
            mistake: "違反 RTF 暖區嚴禁攜入項目規定，將具爆炸風險之氧氣瓶、AED 與大型箱扛入暖區拖垮撤離隊形（手冊 p.166, 177–178 表 9-1）。",
            instructorHint: "致命紅線（BE-2｜手冊 p.178）：暖區嚴禁攜入氧氣瓶、AED（暖區不做 CPR）與大型急救箱！"
          },
          {
            id: "c10_n3_rush_no_linkup",
            label: "看大廳門開著傷患在喊痛，不等快打整隊先衝柱後評估",
            stats: { safety: -12, control: -10, team: -4, stress: 12 },
            ppeOn: ["zone_go_bag"],
            ppeNote: { zone_go_bag: "險未等警方保護圈獨自推進，經高剛與老顧即時拉回整編" },
            flags: { zoneDisciplineSafe: true, fatigueSlip: true },
            mistake: "未等警方安全連結與武力保護即企圖單獨跨進暖區，極易遭誤擊或陷入殘餘威脅（手冊 p.164, 171）。",
            instructorHint: "錯誤（手冊 p.164, 175）：先停止殺戮再停止死亡，消防人員絕不得脫離警方武力保護單獨作業。",
            response: {
              speaker: "police",
              leftChar: "c10_police_tactical",
              rightChar: "c10_senior_exhausted",
              activeSide: "left",
              text: "高剛一把攔住你的肩膀：「停！暖區絕對不能單飛，也不准把氧氣瓶帶進去！先喊消防對口令、換輕量 Go Bag，站進我們三前鋒一後衛的滾動 T 字保護圈再推進！」"
            },
            next: "c10_node4_tactical_25d"
          }
        ],
        volunteer: [
          {
            id: "c10_n3_vol_coldzone",
            label: "喊消防報身分堅守冷區，與林芝薇接管接駁與單向動線",
            stats: { safety: 16, control: 16, team: 16, stress: -4 },
            ppeOn: ["zone_go_bag"],
            flags: { zoneDisciplineSafe: true },
            competency: "c10_zone_discipline",
            instructorHint: "正解（手冊 p.164, 166, 177）：無戰術防彈裝備嚴禁踏入暖區；協勤於冷區與林芝薇守住物資分區、MIST 交接與單向後送，正是全場最關鍵的承接防線。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "c10_police_tactical",
              activeSide: "left",
              text: "你先舉手報明協勤身分，婉拒越線催促並穩穩守在遮雨棚安全冷區！老顧進暖區前鄭重授權交代：「{{playerName}}、芝薇，暖區交給我們跟高剛快進快出；外圍冷區接駁、核對移交卡、續評保暖跟單向車道全靠你們守住！」\n林芝薇點頭一笑：「收到學長！{{playerName}}，我們立刻就位接應暖區送出來的傷患！」"
            },
            next: "c10_node4_tactical_25d"
          },
          {
            id: "c10_n3_vol_cross_warm_be",
            label: "怕暖區人力不足，沒穿防彈裝也先扛氧氣瓶跟著衝進去",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be2_warmzone_overload",
            mistake: "未配備戰術防彈裝備卻越線踏入暖區，且誤扛禁入暖區之氧氣瓶擾亂隊形安全（手冊 p.164, 177–178）。",
            instructorHint: "致命紅線（BE-2）：無防彈裝備之救護協勤嚴禁踏入暖區，且暖區禁攜氧氣瓶！"
          },
          {
            id: "c10_n3_vol_pile_o2",
            label: "留在外圍但把氧氣瓶跟監視器全堆在暖冷走廊正門口",
            stats: { safety: -8, control: -8, team: -2, stress: 8 },
            ppeOn: ["zone_go_bag"],
            ppeNote: { zone_go_bag: "堅守冷區但交界物資擺位由林芝薇協助調整回後方治療區" },
            flags: { zoneDisciplineSafe: true, fatigueSlip: true },
            mistake: "將易燃氧氣瓶與精密儀器堆於暖冷交界走廊口，易生撞擊爆炸風險並阻塞撤出動線（手冊 p.166）。",
            instructorHint: "錯誤（手冊 p.166）：氧氣瓶與精密儀器應放後方冷區治療區，交界處只留模組化止血補給與淨空單向動線。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "c10_senior_exhausted",
              activeSide: "left",
              text: "林芝薇立刻幫忙把氧氣瓶拖回後方治療區：「守住冷區很對，但交界走廊口不能堆氧氣瓶跟監視器喔，會擋動線也有碰撞爆炸風險！老顧他們要帶傷患出來了，我們趕緊在冷區接駁墊就位！」"
            },
            next: "c10_node4_tactical_25d"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 4：【2.5D 壓軸實戰】renderTactical25DSim — 警消暖區滾動 T 字 ／ 協勤冷區接駁
    // -----------------------------------------------------------------------
    c10_node4_tactical_25d: {
      id: "c10_node4_tactical_25d",
      chapter: "節點 4：跨機關 2.5D 實戰",
      type: "tactical_25d",
      scene: "c10_warmzone_25d_bg",
      stageMood: "night",
      musicTrack: "tension",
      speaker: "police",
      leftChar: "c10_police_tactical",
      rightChar: "c10_senior_exhausted",
      activeSide: "left",
      dynamicText: {
        emt: "【轉運站大廳暖區・RTF 滾動 T 字武力保護圈（2.5D 活地圖）】\n三名快打前鋒與一名後衛緊緊包住你和老顧形成「滾動 T 字隊形」，警察控制移動節奏、消防專注致命傷處置。大廳內可見柱腳喘息的胸傷旅客、地上側臥露械個案，以及牆角一只無人看管的素黑背包！\n點擊畫面上目標（或用方向鍵／點地面移動）完成處置與安全撤離！",
        volunteer: "【轉運站外遮雨棚冷區・接駁指揮點（2.5D 活地圖）】\n你與穿深色便服外套外罩反光背心的林芝薇堅守安全冷區！走廊口高剛警戒員警與老顧已陸續把暖區傷患送進防潮墊區——點擊場上剛送出的胸傷患、警方戒護交接個案與單向救護車通道，在老顧授權下完成冷區接駁處置！"
      },
      tactical25dByRole: {
        emt: {
          mode: "warmzone_rolling_t",
          sceneKey: "c10_warmzone_25d_bg",
          bannerTitle: "暖區滾動 T 字隊形 2.5D：與快打警力聯手快進快出",
          howToLine: "操作方式：點擊場上傷患或可疑物（滾動 T 字警力會隨你護衛推進）→ 選擇處置 → 按右上撤出暖區",
          submitBtnLabel: "護送傷患撤出暖區 →",
          defaultNote: "三前鋒一後衛快打警力正保護你與老顧推進——點選柱腳胸傷旅客、倒地露械個案與牆角無人背包完成暖區處置。",
          idlePrompt: "點擊場上傷患或牆角背包進行處置（可點地面或按方向鍵帶著滾動 T 字隊形移動）。",
          playerSpriteSet: "emt",
          seniorSpriteSet: "gu",
          playerStart: { x: 35, y: 86 },
          seniorStart: { x: 27, y: 89 },
          arena25d: {
            walkablePolygon: [[8, 74], [24, 73], [44, 65], [53, 56], [85, 57], [82, 65], [60, 66], [52, 86], [54, 95], [8, 95]],
            pillars: [{ id: "pillar_center", x: 49, y: 53, rx: 4, ry: 3 }],
            depthCurve: { minY: 54, maxY: 95, minScale: 0.76, maxScale: 1.04 }
          },
          requiredStepKeys: ["wz_chest_seal", "wz_police_disarm", "wz_ied_retreat"],
          targets: [
            {
              id: "c10_tac_pt_chest",
              title: "柱腳半坐胸傷旅客（開放性氣胸徵候）",
              shortTitle: "胸傷旅客",
              v10Frame: "pt_chest",
              isKeyTarget: true,
              x: 61, y: 58, standX: 55, standY: 61,
              doneTag: "胸封＋MIST",
              observeNote: "上班族旅客右胸有穿刺開放性傷口、吸氣時隱約聽見氣體進出聲且呼吸急促！Go Bag 裡備有具導氣孔胸封貼片與防水 MIST 移交卡。",
              actions: [
                {
                  id: "c10_act_chest_seal",
                  stepKey: "wz_chest_seal",
                  doneTag: "胸封＋MIST",
                  label: "貼導氣孔胸封貼片，MIST 卡掛胸前明顯處準備撤",
                  feedback: "迅速貼妥具導氣孔胸封貼片（防吸氣進氣並讓呼氣逸出），將防水 MIST 卡扣在胸前拉鍊明顯處準備快出！",
                  instructorHint: "正解（教科書 p.280, 452；手冊 p.178–179）：開放性氣胸貼導氣胸封（或三邊貼附），MIST 卡固定胸前絕不塞口袋。"
                },
                {
                  id: "c10_act_chest_cpr_stay",
                  stepKey: "wz_chest_bad_seal",
                  doneTag: "傷口處置失當",
                  isTrap: true,
                  trapKey: "bad_chest_seal",
                  label: "用厚紗布四邊完全封死再原地測完整十二導程",
                  feedback: "暖區不可原地久留做非救命檢查，四邊不透氣完全封死未留導氣更恐加速演變為張力性氣胸！",
                  instructorHint: "錯誤（教科書 p.280, 452；手冊 p.166）：暖區限快進快出止血與導氣胸封／三邊貼附，不可久留。"
                }
              ]
            },
            {
              id: "c10_tac_pt_armed",
              title: "倒地側臥露械個案（腰際金屬異物）",
              shortTitle: "倒地露械個案",
              v10Frame: "pt_armed",
              isKeyTarget: true,
              x: 78, y: 61, standX: 69, standY: 61,
              doneTag: "警方已卸械",
              observeNote: "側臥在地的深色夾克個案已無反抗力，但腰際外衣掀開處隱約露出深色金屬槍械輪廓——你身旁一公尺就有三名快打員警！",
              actions: [
                {
                  id: "c10_act_police_disarm",
                  stepKey: "wz_police_disarm",
                  doneTag: "警方已卸械",
                  label: "立即高喊露械由身旁快打警員辨識解除武裝再接手",
                  feedback: "「高剛！目標腰際露械！」快打前鋒立刻上前完成辨識、上銬與安全卸械保管，確認安全無虞後再由消防檢傷註記！",
                  instructorHint: "正解（手冊 p.165）：現場有執法人員應優先由警方操作解除武裝；僅無警員協助時才依移除腰帶／武器包裹法保管點交。"
                },
                {
                  id: "c10_act_clear_gun_be",
                  stepKey: "wz_clear_gun_be",
                  isFatal: true,
                  fatalBeId: "c10_be3_trigger_mistake",
                  label: "趁他沒意識戴手套先抓起槍退彈匣拉滑套幫忙清槍",
                  feedback: "試圖徒手操作退彈匣與拉滑套清槍，緊張滑手險些誤觸扳機走火……",
                  instructorHint: "致命紅線（BE-3｜手冊 p.165 圖 9-1）：救護員絕不可貿然操作退彈匣、拉滑套等清槍動作！"
                },
                {
                  id: "c10_act_leave_gun_on",
                  stepKey: "wz_ignore_weapon",
                  doneTag: "未先排除械具",
                  isTrap: true,
                  trapKey: "unsecured_weapon",
                  label: "先別管腰際異物直接翻身包紮，上車再交警察看",
                  feedback: "未先請身旁警方排除武器便直接翻身搬運，移動過程極易滑落走火或讓個案突然醒轉奪械！",
                  instructorHint: "錯誤（手冊 p.165）：發現疑似嫌犯或露械須先由警方安全解除武裝並註記。"
                }
              ]
            },
            {
              id: "c10_tac_ied_bag",
              title: "柱旁無人看管之素黑鼓脹背包",
              shortTitle: "無人素黑背包",
              isKeyTarget: true,
              x: 20, y: 67, boxX: 17, boxY: 60, w: 6, h: 13, standX: 25, standY: 77,
              doneTag: "90°實牆撤離",
              observeNote: "大廳柱腳旁遺留一只拉鍊微開、無人認領且形狀異常鼓脹的素黑背包，外露細線輪廓可疑！",
              actions: [
                {
                  id: "c10_act_ied_retreat",
                  stepKey: "wz_ied_retreat",
                  doneTag: "90°實牆撤離",
                  retreatPos: { x: 46, y: 84 },
                  label: "絕不碰觸！立即通報高剛，帶隊轉過 90° 水泥柱撤離",
                  feedback: "「牆角有可疑無主背包，勿碰！」高剛立即下令滾動 T 字隊形掩護傷患拉開距離，迅速轉過厚實水泥柱 90° 實牆彎角撤出！",
                  instructorHint: "正解（手冊 p.173）：遇疑似 IED 黃金守則為絕不碰觸、立即通報撤退創造距離，並轉過至少一個 90° 實牆彎角避開衝擊波。"
                },
                {
                  id: "c10_act_ied_kick",
                  stepKey: "wz_ied_touch",
                  doneTag: "觸碰可疑物",
                  isTrap: true,
                  trapKey: "touched_ied",
                  label: "先用腳尖輕輕踢開或拉開拉鍊確認是不是旅客行李",
                  feedback: "高剛急聲喝止：「別碰！疑似爆裂物連碰都不能碰，立刻轉過九十度水泥柱撤離！」",
                  instructorHint: "錯誤（手冊 p.173）：絕對不可碰觸或翻動疑似 IED 物品。"
                }
              ]
            },
            {
              id: "c10_tac_pillar_cover",
              title: "大廳厚實水泥柱（實牆掩蔽轉角）",
              shortTitle: "水泥柱掩蔽",
              isKeyTarget: false,
              x: 49, y: 46, boxX: 46, boxY: 20, w: 7, h: 35, standX: 49, standY: 61,
              kneelOnInspect: false,
              doneTag: "實牆掩護點",
              observeNote: "厚實鋼筋混凝土結構柱，兼具掩蔽視線與實牆掩護（Cover）功能，遇到突發威脅或疑似爆裂物可轉過 90° 彎角避開衝擊波。",
              actions: []
            }
          ],
          evaluate: function (res, ctx) {
            const steps = (res && res.steps) || [];
            const keys = (res && res.stepKeys) || [];
            const teamVal = (ctx && ctx.team) || 0;
            if (steps.some((s) => s.isFatal)) return "be_weapon";
            const req = ["wz_chest_seal", "wz_police_disarm", "wz_ied_retreat"];
            const hit = req.filter((k) => keys.includes(k)).length;
            const hasTrap = steps.some((s) => s.isTrap);
            if (hit === 3 && !hasTrap) return "perfect";
            if (hit >= 2 && !hasTrap && teamVal >= 66) return "buddy_assist";
            return "partial";
          },
          outcomes: {
            emt: {
              perfect: {
                id: "c10_n4_perfect",
                label: "在滾動 T 字保護圈內完成胸封標記、露械交警與 90° 實牆避爆撤離",
                stats: { safety: 16, control: 16, team: 14, stress: -4 },
                ppeOn: ["tactical_25d"],
                flags: { tactical25dClean: true },
                competency: "c10_tactical_care",
                response: {
                  speaker: "police",
                  leftChar: "c10_police_tactical",
                  rightChar: "c3_nurse_vest",
                  activeSide: "left",
                  text: "三前鋒一後衛緊緊護著你跟老顧沿暖區走廊撤回外圍遮雨棚，把胸傷旅客與警方戒護個案全數安全交進冷區防潮墊！高剛抹了把汗讚道：「胸封快、露械沒亂碰、看到可疑包馬上轉九十度實牆——這場跨機關聯防滿分！」"
                },
                next: "c10_node5_wheel"
              },
              buddy_assist: {
                id: "c10_n4_buddy",
                label: "完成暖區主要處置，高默契下老顧與高剛即時補齊最後警戒細節",
                stats: { safety: 12, control: 12, team: 12, stress: 0 },
                ppeOn: ["tactical_25d"],
                ppeNote: { tactical_25d: "暖區核心處置到位，老顧與高剛默契補齊警戒撤離" },
                flags: { tactical25dClean: true, buddyAssistTactical: true, buddyAssistAny: true },
                competency: "c10_tactical_care",
                response: {
                  speaker: "senior",
                  leftChar: "c10_senior_exhausted",
                  rightChar: "c10_police_tactical",
                  activeSide: "left",
                  text: "老顧跟高剛默契補齊最後一項檢查，護送全隊沿暖區走廊平安撤出冷區：「默契補位！沒傷一個自己人，快接手外圍無線電跟交班！」"
                },
                next: "c10_node5_wheel"
              },
              partial: {
                id: "c10_n4_partial",
                label: "部分暖區處置或避爆細節疏漏，由高剛與老顧現場喊停補位撤出",
                stats: { safety: 2, control: 0, team: 2, stress: 8 },
                ppeOn: ["tactical_25d"],
                ppeNote: { tactical_25d: "部分暖區胸封、露械交警或防爆細節由高剛與老顧補位" },
                flags: { tactical25dClean: true, fatigueSlip: true },
                mistake: "暖區作業漏掉胸封標記、露械優先交警或可疑背包 90° 實牆撤離細節（手冊 p.165, 173, 179）。",
                response: {
                  speaker: "police",
                  leftChar: "c10_police_tactical",
                  rightChar: "c10_senior_exhausted",
                  activeSide: "left",
                  text: "高剛掩護你們把傷患全數撤回冷區後沉聲提醒：「暖區每一步都在搶命也搶安全——胸封貼好、露械交警、可疑包轉九十度實牆撤離，這三件缺一不可！」"
                },
                next: "c10_node5_wheel"
              },
              be_weapon: {
                id: "c10_n4_be",
                label: "未由警方處理露械卻自行操作退彈清槍險釀走火",
                stats: { safety: -60, control: -25, stress: 24 },
                triggerBE: "c10_be3_trigger_mistake",
                mistake: "現場有警員卻未交由執法人員解除武裝，反自行操作退彈匣拉滑套清槍險致誤擊（手冊 p.165）。"
              }
            }
          }
        },
        volunteer: {
          mode: "coldzone_transfer",
          sceneKey: "c10_coldzone_25d_bg",
          bannerTitle: "冷區接駁指揮點 2.5D：與林芝薇接手暖區傷患與單向動線",
          howToLine: "操作方式：在老顧授權下點擊場上送出的傷患與車道標區（不限順序）→ 選冷區處置 → 按右上送出",
          submitBtnLabel: "完成冷區接駁與分流 →",
          defaultNote: "老顧與高剛警力正從暖區走廊陸續把傷患交到冷區防潮墊——點擊胸傷患、戒護交接個案與車道動線完成處置。",
          idlePrompt: "點擊冷區防潮墊上的傷患或單向車道區域進行處置（可點地面或按方向鍵走位）。",
          playerSpriteSet: "emt",
          seniorSpriteSet: "gu",
          playerStart: { x: 36, y: 83 },
          seniorStart: { x: 45, y: 67 },
          escorts: [
            { id: "cold_guard", role: "fixed", frameKey: "police_guard", fixedX: 35, fixedY: 68, facing: 1 }
          ],
          arena25d: {
            walkablePolygon: [[12, 74], [40, 68], [72, 64], [90, 67], [88, 79], [80, 91], [46, 94], [22, 92]],
            pillars: [],
            depthCurve: { minY: 64, maxY: 94, minScale: 0.78, maxScale: 1.04 }
          },
          requiredStepKeys: ["cz_chest_reassess", "cz_verify_disarm", "cz_oneway_lane"],
          targets: [
            {
              id: "c10_cold_pt_chest",
              title: "暖區送出之紅標胸傷患（冷區續評）",
              shortTitle: "紅標胸傷患",
              v10Frame: "pt_chest",
              isKeyTarget: true,
              x: 52, y: 76, standX: 43, standY: 79,
              doneTag: "續評給氧保暖",
              observeNote: "老顧自暖區送出並授權你與林芝薇接手：傷患胸前掛著 MIST 卡、右胸已貼具導氣孔胸封貼片，但冷風下臉色蒼白發抖！",
              actions: [
                {
                  id: "c10_act_cz_chest",
                  stepKey: "cz_chest_reassess",
                  doneTag: "續評給氧保暖",
                  label: "核對胸前 MIST 卡、確認胸封密合並協助給氧保暖",
                  feedback: "在老顧授權下，你與林芝薇核對完胸前 MIST 卡、確認導氣孔胸封密合未移位，立刻接高流量氧氣並蓋妥保暖毛毯防休克失溫！",
                  instructorHint: "正解（教科書 p.280, 452–454；手冊 p.179）：冷區須重評胸封貼合與呼吸變化、給氧保暖並備妥優先後送創傷中心。"
                },
                {
                  id: "c10_act_cz_rip_seal",
                  stepKey: "cz_rip_seal",
                  doneTag: "誤撕胸封",
                  isTrap: true,
                  trapKey: "ripped_chest_seal",
                  label: "想看清傷口深度先把暖區貼好的胸封整片撕下來看",
                  feedback: "林芝薇急忙喊停：「別撕掉！撕開會讓空氣馬上倒灌進胸腔，隔著確認貼合與呼吸起伏就好！」",
                  instructorHint: "錯誤（教科書 p.280, 452）：已貼妥之胸封不可隨意撕開，應觀察密合度與是否出現張力性氣胸徵候。"
                }
              ]
            },
            {
              id: "c10_cold_armed_handover",
              title: "警方已戒護交接之倒地個案",
              shortTitle: "戒護交接個案",
              v10Frame: "pt_armed",
              isKeyTarget: true,
              x: 68, y: 82, standX: 59, standY: 83,
              doneTag: "核對卸械註記",
              observeNote: "快打警員已將個案上銬押送至冷區旁側並交附 MIST 卡片，由警員全程一旁戒護。",
              actions: [
                {
                  id: "c10_act_cz_verify",
                  stepKey: "cz_verify_disarm",
                  doneTag: "核對卸械註記",
                  label: "核對卡背『武器已移除』註記，於警員戒護下協助檢傷",
                  feedback: "確認卡片背面已清楚勾註「武器已移除／警方保管」，全程在警員戒護視線內安心協助生命徵象評估！",
                  instructorHint: "正解（手冊 p.165, 179）：確認警方已完成搜身卸械與卡背註記，絕不自行碰觸搜查武器。"
                },
                {
                  id: "c10_act_cz_probe_be",
                  stepKey: "cz_probe_be",
                  isFatal: true,
                  fatalBeId: "c10_be3_trigger_mistake",
                  label: "不放心自己伸手摸進他夾克腰袋檢查清槍才安心",
                  feedback: "未經警方許可便自行伸手探查腰際暗藏金屬異物，險些誤觸走火……",
                  instructorHint: "致命紅線（BE-3｜手冊 p.165）：搜身與解除武裝一律優先由執法人員執行，救護／協勤嚴禁自行摸索清槍！"
                }
              ]
            },
            {
              id: "c10_cold_lane_flow",
              title: "外圍單向救護車進出車道與氧氣存放點",
              shortTitle: "單向車道與氧瓶",
              isKeyTarget: true,
              x: 84, y: 58, boxX: 74, boxY: 50, w: 20, h: 15, standX: 73, standY: 70,
              kneelOnInspect: false,
              doneTag: "單向暢通安全",
              observeNote: "兩台支援救護車準備駛入接駁，一旁熱心人員正打算把備用氧氣瓶堆在暖進冷出的交界入口。",
              actions: [
                {
                  id: "c10_act_cz_lane",
                  stepKey: "cz_oneway_lane",
                  doneTag: "單向暢通安全",
                  label: "引導單向暖進冷出車道，氧氣瓶移放後方治療區",
                  feedback: "你迅速拉好反光錐引導救護車單向進出不回堵，並把易燃氧氣瓶集中至遠離交界口的後方治療區！",
                  instructorHint: "正解（手冊 p.166）：維持暖進冷出單向動線避免衝突，氧氣瓶須置於遠離交界點的後方冷區治療中心。"
                },
                {
                  id: "c10_act_cz_block",
                  stepKey: "cz_block_lane",
                  doneTag: "動線受阻",
                  isTrap: true,
                  trapKey: "blocked_cold_lane",
                  label: "讓支援車直接雙向倒車擠到走廊口越近越好搬",
                  feedback: "雙向車頭卡在雨棚入口進退不得，延誤紅標胸傷患立刻上車送往創傷中心！",
                  instructorHint: "錯誤（手冊 p.166）：冷區必採單向進出動線，嚴禁車輛在交界口互堵。"
                }
              ]
            },
            {
              id: "c10_cold_supply_mat",
              title: "冷區 MARCH 模組化防潮物資墊",
              shortTitle: "MARCH 物資墊",
              isKeyTarget: false,
              x: 24, y: 74, boxX: 16, boxY: 70, w: 15, h: 9, standX: 28, standY: 81,
              kneelOnInspect: false,
              doneTag: "補給就緒",
              observeNote: "大出血控制組（已預拆封止血帶、止血紗布與壓力繃帶）依 MARCH 邏輯整齊擺放，方便暖區撤出的隊友隨手抓取補給。",
              actions: []
            }
          ],
          evaluate: function (res, ctx) {
            const steps = (res && res.steps) || [];
            const keys = (res && res.stepKeys) || [];
            const teamVal = (ctx && ctx.team) || 0;
            if (steps.some((s) => s.isFatal)) return "be_weapon";
            const req = ["cz_chest_reassess", "cz_verify_disarm", "cz_oneway_lane"];
            const hit = req.filter((k) => keys.includes(k)).length;
            const hasTrap = steps.some((s) => s.isTrap);
            if (hit === 3 && !hasTrap) return "perfect";
            if (hit >= 2 && !hasTrap && teamVal >= 66) return "buddy_assist";
            return "partial";
          },
          outcomes: {
            volunteer: {
              perfect: {
                id: "c10_n4_vol_perfect",
                label: "獲授權完成冷區胸封續評保暖、核對警方卸械註記與單向車道疏導",
                stats: { safety: 16, control: 16, team: 16, stress: -4 },
                ppeOn: ["tactical_25d"],
                flags: { tactical25dClean: true },
                competency: "c10_tactical_care",
                response: {
                  speaker: "nurse",
                  leftChar: "c3_nurse_vest",
                  rightChar: "c10_senior_exhausted",
                  activeSide: "left",
                  text: "紅標胸傷患穩穩接上高流量氧氣、單向救護車一輛接一輛順暢離場！林芝薇笑著擦了把額汗：「{{playerName}}，有你在冷區把動線跟交接細節顧得這麼穩，我們連一秒都沒耽誤！」老顧撤回冷區也欣慰點頭：「外圍守得漂亮！」"
                },
                next: "c10_node5_wheel"
              },
              buddy_assist: {
                id: "c10_n4_vol_buddy",
                label: "完成主要冷區接駁任務，高默契下林芝薇即時補齊最後一項檢核",
                stats: { safety: 12, control: 12, team: 14, stress: 0 },
                ppeOn: ["tactical_25d"],
                ppeNote: { tactical_25d: "冷區接駁核心到位，林芝薇默契補齊細節" },
                flags: { tactical25dClean: true, buddyAssistTactical: true, buddyAssistAny: true },
                competency: "c10_tactical_care",
                response: {
                  speaker: "nurse",
                  leftChar: "c3_nurse_vest",
                  rightChar: "c10_senior_exhausted",
                  activeSide: "left",
                  text: "林芝薇順手補上最後一項交接核對微笑說：「默契補位！這批傷患全數穩穩接進冷區了，先聽外圍無線電插播！」"
                },
                next: "c10_node5_wheel"
              },
              partial: {
                id: "c10_n4_vol_partial",
                label: "部分冷區續評或車道疏導細節由老顧與林芝薇補上",
                stats: { safety: 2, control: 0, team: 2, stress: 8 },
                ppeOn: ["tactical_25d"],
                ppeNote: { tactical_25d: "部分冷區續評或單向車道細節由團隊補齊" },
                flags: { tactical25dClean: true, fatigueSlip: true },
                mistake: "冷區接駁漏掉胸封續評保暖、核對卡背卸械註記或維持暖進冷出單向車道（手冊 p.165–166, 179）。",
                response: {
                  speaker: "senior",
                  leftChar: "c10_senior_exhausted",
                  rightChar: "c3_nurse_vest",
                  activeSide: "left",
                  text: "老顧跟林芝薇迅速協助拉開單向動線、核完註記：「冷區雖然安全，但動線一堵或漏看註記一樣會誤事。先把這波傷患交接好！」"
                },
                next: "c10_node5_wheel"
              },
              be_weapon: {
                id: "c10_n4_vol_be",
                label: "冷區交接時擅自伸手搜查個案腰袋器械險釀走火",
                stats: { safety: -60, control: -25, stress: 24 },
                triggerBE: "c10_be3_trigger_mistake",
                mistake: "未尊重警方卸械註記而擅自伸手探查個案腰袋疑似武器（手冊 p.165）。"
              }
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 5：R1 現代 119 手持無線電 4 頻道跨夜突發（零劇透）
    // -----------------------------------------------------------------------
    c10_node5_wheel: {
      id: "c10_node5_wheel",
      chapter: "節點 5：119 跨夜無線電突發",
      type: "wheel",
      scene: "c10_terminal_staging",
      stageMood: "night",
      musicTrack: "tension",
      speaker: "narrator",
      leftChar: "c10_police_tactical",
      rightChar: "c10_senior_exhausted",
      activeSide: "none",
      text: "暖區全數清空、傷患陸續由救護車接駁送往創傷中心。就在轉運站外圍準備收整交接之際，肩頭的 119 手持無線電再度跳出跨單位插播……\n點擊掃描鎖定本趟突發狀況！"
    },

    // --- 突發甲：策略性小睡 30 分鐘與睡眠慣性（手冊 p.197）---
    c10_eventA_intro: {
      id: "c10_eventA_intro",
      chapter: "突發甲：補眠時長",
      type: "choice",
      isCrisisNode: true,
      scene: "c10_terminal_staging",
      stageMood: "night",
      speaker: "dispatch",
      leftChar: "partner_eager",
      rightChar: "c10_senior_exhausted",
      activeSide: "left",
      text: "外圍待命的友車弟兄在備勤頻道苦笑詢問：「我們連熬二十小時眼皮快黏住了，剛灌了一杯美式，趁後面換班空檔想直接趴車上睡個五十分鐘補眠，這樣行嗎？」",
      choices: [
        {
          id: "c10_evA_good",
          label: "建議剛喝咖啡立刻小睡 30 分鐘，避開 45 分睡眠慣性",
          stats: { safety: 14, control: 14, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.197）：策略性小睡黃金時間為 30 分鐘（喝咖啡後立刻小睡 30 分鐘醒來剛好發揮效用）；睡超過 45 分鐘未滿 90 分鐘反引約 20 分鐘睡眠慣性更昏沉。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧點頭補了一句：「對！喝完咖啡馬上小睡三十分鐘最剛好，醒來咖啡因正好接棒；趴到五十分鐘反而進深睡，醒來昏沉二十分鐘更危險！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evA_long",
          label: "連熬這麼久三十分鐘太短，建議設鬧鐘睡滿一小時",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "誤建議執勤空檔小睡 60 分鐘，落入 45–90 分鐘『睡眠慣性』區間反致醒後更昏沉（手冊 p.197）。",
          instructorHint: "錯誤（手冊 p.197）：45–90 分鐘小睡會打亂睡眠週期引發約 20 分鐘睡眠慣性。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧趕緊拿手咪更正：「睡滿一小時剛好卡在睡眠慣性最昏的時候！空檔小睡抓三十分鐘黃金時間就好，下班後再好好補長覺！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evA_caffeine",
          label: "怕一睡著叫不醒，建議再灌兩罐提神飲撐到交班",
          stats: { safety: -12, control: -10, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "鼓勵以過量咖啡因硬撐取代策略性 30 分鐘休息，忽略咖啡因僅能欺騙大腦無法消除微睡眠（手冊 p.195, 197）。",
          instructorHint: "錯誤（手冊 p.195, 197）：咖啡因應精準使用不可全天候濫用，更不能取代休息。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧搖頭切手咪喊住友車：「別猛灌提神飲硬撐！咖啡因只是暫時蓋住疲勞訊號，趁空檔定鬧鐘睡三十分鐘最實在！」"
          },
          next: "c10_node6_mist"
        }
      ]
    },

    // --- 突發乙：有交警指揮路口仍須逐段停煞（手冊 p.54）---
    c10_eventB_intro: {
      id: "c10_eventB_intro",
      chapter: "突發乙：交警放行",
      type: "choice",
      isCrisisNode: true,
      scene: "c10_terminal_staging",
      stageMood: "night",
      speaker: "dispatch",
      leftChar: "c10_police_tactical",
      rightChar: "partner_eager",
      activeSide: "left",
      text: "增援後送車剛駛出轉運站路口，無線電傳來對方急問：「前面路口有交警站路中吹哨揮手示意我們闖紅燈直行，我們可以直接順著手勢加速衝過去嗎？」",
      choices: [
        {
          id: "c10_evB_good",
          label: "提醒有交警指揮仍要逐段停煞鳴喇叭，確認各線車全停",
          stats: { safety: 14, control: 14, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.54）：交警吹哨放行時目光多專注救護車，易忽略後續車道來車；緊急車輛仍須逐段停煞、按鳴喇叭確認來車確停。",
          response: {
            speaker: "police",
            leftChar: "c10_police_tactical",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "高剛立刻點頭讚許：「說得太準了！交警看救護車那五到十秒常顧不到最外側車道，照樣要逐段停煞、按鳴喇叭確認全部車道停死再過！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evB_go_fast",
          label: "既然有交警站路中攔車免責，穩踩油門直接通過省時",
          stats: { safety: -12, control: -12, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "誤認有交警指揮即可免責直接加速闖紅燈，忽略後續車道未停來車與未注意車前狀況肇責（手冊 p.54）。",
          instructorHint: "錯誤（手冊 p.54）：實務多起救護車事故即發生於交警指揮路口，初判仍常認定救護車有未注意車前狀況次因。",
          response: {
            speaker: "police",
            leftChar: "c10_police_tactical",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "高剛趕忙抓無線電攔住友車：「千萬別直接衝！就算有同仁在路口指揮，後續車道還是常有人搶快，照樣要逐段停煞按喇叭！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evB_siren_only",
          label: "請駕駛把警笛切高頻音再低頭看儀表確認車速過路口",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "過路口時低頭切換警報器音頻與看儀表反而移開前方視線，應雙手握盤前傾按喇叭逐段停煞（手冊 p.52, 54）。",
          instructorHint: "錯誤（手冊 p.52）：變換警報器音頻會迫使視線下移，過路口應視線盯前、順手按鳴喇叭。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻提醒友車：「過路口別低頭切警報音頻！雙手握盤前傾看清車道、按鳴喇叭逐段停煞就對了！」"
          },
          next: "c10_node6_mist"
        }
      ]
    },

    // --- 突發丙：冷暖交界物資點禁氧氣瓶與精密儀器（手冊 p.166）---
    c10_eventC_intro: {
      id: "c10_eventC_intro",
      chapter: "突發丙：交界物資",
      type: "choice",
      isCrisisNode: true,
      scene: "c10_terminal_staging",
      stageMood: "night",
      speaker: "nurse",
      leftChar: "c3_nurse_vest",
      rightChar: "c10_senior_exhausted",
      activeSide: "left",
      text: "後勤車剛卸下一批備用氧氣鋼瓶跟攜帶式高階監視器，支援人員問：「冷暖交界走廊口離暖區最近，要不要直接把這批氧氣瓶跟監視器全堆在交界物資集中點方便取用？」",
      choices: [
        {
          id: "c10_evC_good",
          label: "氧氣瓶與精密儀器放後方冷區治療區，交界僅放止血組",
          stats: { safety: 14, control: 14, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.166）：冷暖交界物資集中點應按 MARCH 模組放預拆封止血帶與紗布，嚴禁堆放易燃爆炸風險的氧氣瓶與精密儀器。",
          response: {
            speaker: "nurse",
            leftChar: "c3_nurse_vest",
            rightChar: "c10_senior_exhausted",
            activeSide: "left",
            text: "林芝薇立刻點頭引導後勤車退回後方治療區：「交界口只放預拆封止血組，氧氣瓶跟精密監視器全收進後方安全冷區，既不會撞爆也不擋撤離動線！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evC_pile_all",
          label: "傷患一撤出最缺氧氣，全部集中堆在交界走廊口最省事",
          stats: { safety: -12, control: -10, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "將具爆炸風險之氧氣鋼瓶與精密儀器堆置於混亂的冷暖交界處（手冊 p.166）。",
          instructorHint: "錯誤（手冊 p.166）：交界點人車進出頻繁且靠近暖區威脅，嚴禁放置氧氣瓶與精密診斷儀器。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "c3_nurse_vest",
            activeSide: "left",
            text: "老顧立刻攔住後勤推車：「氧氣瓶絕對不能堆在交界口，萬一撞擊倒瓶或碰火源會出大事！全部退到後方冷區治療中心！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evC_by_type",
          label: "把紗布膠帶全按器材分類散裝成大箱留在交界入口正中",
          stats: { safety: -8, control: -8, team: -2, stress: 8 },
          flags: { fatigueSlip: true },
          mistake: "交界物資未採 MARCH 模組化打包且擋在入口動線正中（手冊 p.166）。",
          instructorHint: "錯誤（手冊 p.166）：物資點應設於集結區側後方，並按 MARCH 邏輯模組化擺放預拆封紅標包。",
          response: {
            speaker: "nurse",
            leftChar: "c3_nurse_vest",
            rightChar: "c10_senior_exhausted",
            activeSide: "left",
            text: "林芝薇幫忙把止血帶跟紗布打包成模組化大出血組移至側後方：「這樣暖區隊友一抓就走，也不擋單向撤離動線！」"
          },
          next: "c10_node6_mist"
        }
      ]
    },

    // --- 突發丁：MIST 卡固定位置與額頭標記（手冊 p.179）---
    c10_eventD_intro: {
      id: "c10_eventD_intro",
      chapter: "突發丁：傷票收放",
      type: "choice",
      isCrisisNode: true,
      scene: "c10_terminal_staging",
      stageMood: "night",
      speaker: "partner",
      leftChar: "partner_eager",
      rightChar: "c10_senior_exhausted",
      activeSide: "left",
      text: "友組剛把另一名肢體大出血上妥止血帶的旅客送上冷區擔架，擔心凌晨細雨弄濕紙卡，問道：「我們把 MIST 移交卡對摺塞進傷患外套內袋收好，這樣比較不會飛走吧？」",
      choices: [
        {
          id: "c10_evD_good",
          label: "嚴禁塞口袋！固定胸前明顯處並以粗筆在額頭寫 T 時間",
          stats: { safety: 14, control: 14, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.179）：MIST 卡須固定於胸前口袋外、拉鍊或背心明顯處，嚴禁塞入口袋；止血帶須同步用油性粗麥克筆在額頭寫『T + 時間』。",
          response: {
            speaker: "partner",
            leftChar: "partner_eager",
            rightChar: "c10_senior_exhausted",
            activeSide: "left",
            text: "郝衝立刻拿出油性粗麥克筆協助在額頭清楚寫上 T 與時間、把防水卡扣在胸前拉鍊上：「差點塞進口袋讓急診漏看止血帶時間！這樣一眼就看得到！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evD_pocket",
          label: "同意先對摺塞進胸前內袋避雨，等進急診室再提醒掏出",
          stats: { safety: -12, control: -10, team: -2, stress: 10 },
          flags: { fatigueSlip: true },
          mistake: "同意將 MIST 移交卡塞入傷患口袋內，極易導致冷區與院端漏看止血帶施用時間（手冊 p.179）。",
          instructorHint: "錯誤（手冊 p.179）：手冊明文『嚴禁塞入傷患口袋內』，且須同步額頭標記 T 與時間。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻把卡片拉出來扣在胸前拉鍊外：「移交卡絕對不能塞口袋！人一換組沒人知道裡頭有紙，額頭也要用粗筆補寫 T 跟時間！」"
          },
          next: "c10_node6_mist"
        },
        {
          id: "c10_evD_stay_write",
          label: "請友組先別上車，原地逐格把卡片正反面全寫滿再後送",
          stats: { safety: -8, control: -8, team: -2, stress: 8 },
          flags: { fatigueSlip: true },
          mistake: "為追求卡片每個空格填滿而延誤紅標傷患快速後送，違背『快與準、緊急優先口報 M 與 T』原則（手冊 p.179）。",
          instructorHint: "錯誤（手冊 p.179）：不可為填卡片耽誤撤離後送，緊迫時優先口頭彙報 M（機制）與 T（處置）並標記額頭時間。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧催促上車：「別為了填滿格子拖到後送！卡片掛胸前、額頭寫好 T 跟時間，口頭把機制跟處置講清直接發車！」"
          },
          next: "c10_node6_mist"
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 節點 6：跨機關戰術 MIST 交接順序題（隱藏 M/I/S/T 字母防猜題）
    // -----------------------------------------------------------------------
    c10_node6_mist: {
      id: "c10_node6_mist",
      chapter: "節點 6：戰術 MIST 交接",
      type: "isbar_order",
      scene: "c10_terminal_staging",
      stageMood: "night",
      musicTrack: "tension",
      speaker: "nurse",
      leftChar: "c3_nurse_vest",
      rightChar: "c10_police_tactical",
      activeSide: "left",
      dynamicText: {
        emt: "【轉運站冷暖交接點・跨機關直白語言交班】\n捨棄難懂的行政代碼，請用最簡潔精準的戰術四段交接順序，向接手後送的醫療組與急診預警窗口彙報那名紅標胸傷旅客！",
        volunteer: "【轉運站冷暖交接點・跨機關直白語言交班】\n老顧把後送前的關鍵口頭交接交由你與林芝薇核對：「{{playerName}}，時間很趕，把四段戰術交班照正確順序排乾淨，讓後送車組一聽就懂！」"
      },
      isbarConfig: {
        promptTitle: "依序點選 4 段戰術傷情彙報，以直白語言快速交付接手車組（零字母提示）",
        segments: [
          {
            id: "mist_m",
            stepLabel: "受傷機制（M）",
            text: "這名旅客於轉運站大廳遭利器穿刺攻擊，為單一穿刺外傷機制；",
            instructorHint: "M（Mechanism）：最先交代受傷機制（槍傷／穿刺／爆炸／鈍傷）（手冊 p.172, 179）。"
          },
          {
            id: "mist_i",
            stepLabel: "傷勢部位（I）",
            text: "主要傷勢位於右側前胸開放性穿刺傷，吸氣一度見氣體進出聲；",
            instructorHint: "I（Injury）：說明關鍵受傷部位與開放性傷口特徵（手冊 p.172, 179）。"
          },
          {
            id: "mist_s",
            stepLabel: "生命徵象（S）",
            text: "目前意識清醒、呼吸略急促每分鐘 24 次、橈動脈脈搏弱而快；",
            instructorHint: "S（Signs）：報明意識（AVPU）、呼吸與橈動脈脈搏趨勢（手冊 p.179）。"
          },
          {
            id: "mist_t",
            stepLabel: "已執行處置（T）",
            text: "已貼妥具導氣孔胸封貼片、給高流量氧氣與保暖毯，防水移交卡已固定於胸前拉鍊處請優先送往創傷中心。",
            instructorHint: "T（Treatment）：彙報已執行救命處置與標記固定位置，利於院端無縫銜接（手冊 p.172, 179）。"
          }
        ],
        correctOrder: ["mist_m", "mist_i", "mist_s", "mist_t"],
        onSuccess: {
          stats: { safety: 10, control: 12, team: 12, stress: -4 },
          flags: { mistSharp: true },
          competency: "c10_mist_handover",
          response: {
            speaker: "police",
            leftChar: "c10_police_tactical",
            rightChar: "c3_nurse_vest",
            activeSide: "left",
            text: "你用清晰直白的口語念完交接：「{{assembled}}」\n接手車組秒懂重點立刻關門發車往創傷中心疾駛，高剛也朝你們舉手致意：「全場傷患清空，轄區封鎖交接完畢——你們整晚連跑快二十小時了，平安返隊！」\n\n——【凌晨 05:10・分隊車庫清洗區】\n回到分隊沖洗完救護車、整理完耗材，天邊已經透出一線微弱魚肚白。你準備去拿溫水時，卻停下了腳步……"
          },
          next: "c10_node7_washbay_signal"
        },
        onWrongOrder: {
          stats: { safety: 2, control: -6, team: 2, stress: 6 },
          flags: { fatigueSlip: true },
          mistake: "戰術交接順序略顯跳躍（應依 M 受傷機制 → I 傷勢部位 → S 生命徵象 → T 已執行處置依序直白彙報）（手冊 p.172, 179）。",
          response: {
            speaker: "senior",
            leftChar: "c10_senior_exhausted",
            rightChar: "c3_nurse_vest",
            activeSide: "left",
            text: "老顧順口照著 {{correctOutline}} 再替後送車組定錨一次，救護車順利發車送往創傷中心。老顧拍了拍你：「高壓下順序打結正常，記住先講機制、部位、生命徵象再講已做處置。全員平安，返隊！」\n\n——【凌晨 05:10・分隊車庫清洗區】\n返隊沖完車、收完器材，天快亮了。正準備歇一口氣時，你望向清洗槽角落突然心頭一沉……"
          },
          next: "c10_node7_washbay_signal"
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 7：幕三・凌晨 05:10 分隊清洗區（辨識老顧沉默退縮危機訊號，silence 留白）
    // -----------------------------------------------------------------------
    c10_node7_washbay_signal: {
      id: "c10_node7_washbay_signal",
      chapter: "節點 7：清洗槽前的沉默訊號",
      type: "choice",
      scene: "c10_washbay_gu_back",
      stageMood: "dawn",
      musicTrack: "silence",
      speaker: "senior",
      leftChar: "c10_senior_exhausted",
      rightChar: null,
      activeSide: "left",
      dynamicText: {
        emt: "【清晨 05:10・天亮前的分隊不鏽鋼清洗槽】\n車庫一片靜謐，只剩水龍頭嘩嘩流著冷水。平常總愛開句冷笑話緩和氣氛的老顧，此刻竟捲著袖口獨自背對眾人站在水槽前，雙手浸在冰水裡已經反覆搓洗了五分鐘卻還在發呆。\n你輕聲喚他名字，老顧沒有像平常那樣轉頭笑虧你，只低著頭、肩膀微不可察地一沉，聲音啞得幾乎聽不見：「……昨晚那孩子一聲不哭的臉，跟我剛下分隊那年半夜車禍沒回來的學長一模一樣。{{playerName}}，我是不是其實根本撐不住了……？」",
        volunteer: "【清晨 05:10・天亮前的分隊不鏽鋼清洗槽】\n大夜班結束前，你幫郝衝把急救包補齊走過清洗區，只見平常最穩、最會照顧大家的老顧獨自背對門口站在水槽前，手在冰冷自來水下反覆搓洗發呆，一旁架上的溫水一口都沒喝。\n聽見腳步聲，老顧沒像平時那樣開玩笑，眼眶微紅卻強忍著不抬頭，低聲呢喃了一句：「……昨晚那個不哭的孩子，還有當年石頭替我扛下去的鋼梁……好像不管怎麼守，還是有接不住的時候……」"
      },
      roleChoices: {
        emt: [
          {
            id: "c10_n7_stay_water",
            label: "關水龍頭遞上溫水留步陪伴，先陪老顧把呼吸慢下來",
            stats: { safety: 16, control: 16, team: 16, stress: -6 },
            instructorHint: "正解（手冊 p.205–212）：察覺同袍沉默退縮與極度內疚警訊，啟動心理急救（PFA）第一步：先降溫遞水、關掉冷水、安靜陪伴呼吸，絕不說教也不急著檢討。",
            response: {
              speaker: "narrator",
              leftChar: "c10_senior_exhausted",
              rightChar: null,
              activeSide: "left",
              text: "你沒有講任何大道理，只是安靜走上前替老顧關掉嘩嘩作響的冷水龍頭，抽了張擦手紙輕輕放進他手裡，再把架上那杯溫水遞過去：「老顧，別洗了，手都冰了。今晚你不用當帶隊學長——先坐著，我陪你把呼吸放慢。」"
            },
            next: "c10_node8_breathing_react"
          },
          {
            id: "c10_n7_brush_off_be",
            label: "拍肩勸老顧看開點別想太多，先去補眠明天就好轉",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be4_silent_wall",
            mistake: "面對同袍明顯的行為劇變、沉默退縮與極度內疚訊號，卻以『別想太多』敷衍並轉身離開（手冊 p.208–212）。",
            instructorHint: "致命紅線（BE-4｜手冊 p.212）：『看開一點』『別想太多』會立刻關上溝通大門，讓同袍被孤立在沉默高牆後！"
          },
          {
            id: "c10_n7_debrief_now",
            label: "想幫他釐清沒錯，立刻拉進值班室逐條開技術檢討會",
            stats: { safety: -8, control: -8, team: -4, stress: 10 },
            flags: { fatigueSlip: true },
            mistake: "於同袍剛卸下防備、身心極度透支時急著召開技術檢討會，違反『先降溫喝水傾聽，再於穩定後檢討』原則（手冊 p.211–212）。",
            instructorHint: "錯誤（手冊 p.211–212）：心理急救須『先降溫、再開會』，此刻檢討技術流程只會讓受傷的心更退縮。",
            response: {
              speaker: "partner",
              leftChar: "c10_senior_exhausted",
              rightChar: "partner_eager",
              activeSide: "right",
              text: "剛拎著兩杯溫水走過來的郝衝輕輕按住你的肩低聲說：「{{playerName}}，現在別拉老顧開檢討會啦——先讓他喝口溫水、關掉水龍頭，我們安靜陪他把呼吸穩下來！」"
            },
            next: "c10_node8_breathing_react"
          }
        ],
        volunteer: [
          {
            id: "c10_n7_vol_stay_water",
            label: "輕聲關掉冷水遞上溫水留步陪伴，先陪學長放慢呼吸",
            stats: { safety: 16, control: 16, team: 16, stress: -6 },
            instructorHint: "正解（手冊 p.205–212）：同儕關懷不分警消或協勤，一句真誠的看見、一杯溫水與安靜陪伴，就是最直接的心理急救。",
            response: {
              speaker: "narrator",
              leftChar: "c10_senior_exhausted",
              rightChar: null,
              activeSide: "left",
              text: "你沒有因為自己是協勤而退縮，輕輕上前關掉冷水、把溫水杯塞進老顧微涼的掌心：「學長，你平常都在幫我們扛前面，這幾分鐘換我坐旁邊陪你——先把呼吸慢下來好嗎？」"
            },
            next: "c10_node8_breathing_react"
          },
          {
            id: "c10_n7_vol_leave_be",
            label: "覺得自己只是協勤不便多問，說句別想太多便先離開",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c10_be4_silent_wall",
            mistake: "看見老顧流露心理危機訊號卻選擇沉默離開或敷衍勸『別想太多』（手冊 p.208–212）。",
            instructorHint: "致命紅線（BE-4｜手冊 p.212）：別讓『不好意思開口』與『別想太多』變成沉默之牆。"
          },
          {
            id: "c10_n7_vol_cheer_up",
            label: "用力拍背幫學長打氣，說消防員抗壓性強撐一下就過",
            stats: { safety: -8, control: -8, team: -4, stress: 10 },
            flags: { fatigueSlip: true },
            mistake: "以『撐一下就過去』的英雄包袱回應壓力過載的同袍，容易強化假性堅強與自我封閉（手冊 p.212–213）。",
            instructorHint: "錯誤（手冊 p.212–213）：避免貼標籤或逼對方假性堅強，應先降溫喝水安靜傾聽。",
            response: {
              speaker: "nurse",
              leftChar: "c10_senior_exhausted",
              rightChar: "c3_nurse_casual",
              activeSide: "right",
              text: "剛換下反光背心、穿著深色日常便服外套的林芝薇輕聲提醒你：「別叫老顧硬撐啦，他已經硬撐好多年了——先遞溫水，我們陪他把呼吸放慢下來。」"
            },
            next: "c10_node8_breathing_react"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 8：【全新互動模組 2】renderBreathingCalmOverlay — 4-4-4-4 戰術呼吸＋REACT 心理止血帶
    // -----------------------------------------------------------------------
    c10_node8_breathing_react: {
      id: "c10_node8_breathing_react",
      chapter: "節點 8：4-4-4-4 與心理止血帶",
      type: "breathing_calm",
      scene: "c10_washbay_gu_back",
      stageMood: "dawn",
      musicTrack: "nighttalk",
      speaker: "senior",
      leftChar: "c10_senior_exhausted",
      rightChar: null,
      activeSide: "left",
      dynamicText: {
        emt: "【清晨 05:15・清洗區長椅】\n老顧接過溫水在長椅坐下，手還微微發緊。以往每一趟都是他站在你背後提醒「深呼吸、先停三秒」——現在，輪到你陪他完成 4-4-4-4 戰術呼吸，替這位守了大家十年的學長綁上「心理的止血帶」。",
        volunteer: "【清晨 05:15・清洗區長椅】\n老顧捧著你遞上的溫水慢慢坐下，肩膀卸下了平時的筆挺。現在不談任何技術考核——先陪他把 4-4-4-4 戰術呼吸走完一輪，再安靜接住他壓了多年的話。"
      },
      breathingCalm: {
        sceneKey: "c10_washbay_gu_back",
        portraitKey: "c10_senior_exhausted",
        bannerTitle: "心理急救與 4-4-4-4 戰術呼吸：陪老顧穩住呼吸、卸下鎧甲",
        defaultNoteByRole: {
          emt: "點下方開始陪老顧完成一輪 16 秒 4-4-4-4 戰術呼吸（吸 4 秒 → 閉 4 秒 → 吐 4 秒 → 閉 4 秒），完成後可選再陪一輪或進入對話。",
          volunteer: "點下方開始陪老顧走完一輪 16 秒 4-4-4-4 戰術呼吸，讓緊繃的身體先降溫下來。"
        },
        step1Prompt: "老顧沙啞低頭說：「昨晚看著那個一聲不哭的小臉，我又夢回剛下分隊那年半夜車禍沒回來的學長，還有十年前石頭推開我扛鋼梁那一聲……大家老覺得我是最穩的老顧，可我連今晚拿鑰匙都在抖，我是不是該承認自己沒用了？」",
        step1Heading: "老顧難得卸下十年防備說出心結，此時你先怎麼接住他？",
        step2Heading: "老顧紅著眼眶點頭沒再逞強，接下來你怎麼替他綁上「心理的止血帶」？",
        step1Choices: [
          {
            id: "c10_bco_s1_normalize",
            choiceKey: "normalize_listen",
            label: "接住情緒：連扛這些案子誰都會晃，這不是你沒用",
            feedback: "老顧怔了一下，眼眶瞬間一熱，重重吐出壓在胸口多年的那口悶氣：「……謝了。其實這幾個月，我常常半夜夢見警鈴驚醒，一直不敢講，怕你們覺得帶隊官垮了……」",
            instructorHint: "正解（手冊 p.209–212 REACT 倡導／PFA）：讓情緒正常化、安靜傾聽並破除「英雄不能脆弱」的污名。"
          },
          {
            id: "c10_bco_s1_lecture",
            choiceKey: "lecture_strong",
            label: "鼓勵振作：你是全分隊支柱，快把這些畫面忘掉就好",
            isTrap: true,
            feedback: "老顧苦笑垂下眼：「……忘得掉就好了。」幸好你很快意識到不能硬逼他正向，改口放軟語氣安靜聽他說完。",
            instructorHint: "錯誤（手冊 p.212）：避免逼對方『振作／忘掉』，這會阻礙心理情緒自然消化。"
          },
          {
            id: "c10_bco_s1_leave_be",
            choiceKey: "leave_alone_be",
            isFatal: true,
            fatalBeId: "c10_be4_silent_wall",
            label: "覺得太沉重不知怎麼接，說讓他自己靜一靜先出去",
            instructorHint: "致命紅線（BE-4｜手冊 p.208–212）：同袍已經敞開危機訊號時轉身沉默離開，是最危險的斷鏈！"
          }
        ],
        step2Choices: [
          {
            id: "c10_bco_s2_eap_stone",
            choiceKey: "eap_1925_stone",
            label: "陪打保密 EAP 或 1925 預約，再請石頭學長來",
            instructorHint: "正解（手冊 p.208, 210, 215 REACT 協調與追蹤）：把心理諮商當作『重量訓練』——EAP 嚴格保密不影響考績、1925 提供 24 小時緊急心理止血，並連結信任同儕與石頭學長持續追蹤！"
          },
          {
            id: "c10_bco_s2_drink",
            choiceKey: "alcohol_sleep",
            isTrap: true,
            label: "提議下班先去買兩手啤酒喝醉好好睡一覺比較快",
            instructorHint: "錯誤（手冊 p.205, 207, 216）：靠飲酒『助眠／解悶』是陷入物質濫用與憂鬱惡性循環的警訊，絕不可提議借酒澆愁！"
          },
          {
            id: "c10_bco_s2_hide_quiet",
            choiceKey: "hide_no_resource",
            isTrap: true,
            label: "答應替他保密什麼都不轉介，怕留紀錄會影響考績",
            instructorHint: "錯誤（手冊 p.208）：EAP 諮詢紀錄全程嚴格保密、不向上回報也不影響考績，1925／1980／1995 更不留公務紀錄。"
          }
        ],
        evaluate: function (res) {
          if (res && res.fatalBeId) return "be_silent";
          if (res && res.step1Key === "normalize_listen" && res.step2Key === "eap_1925_stone") return "perfect";
          return "partial";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c10_n8_perfect",
              label: "陪老顧完成 4-4-4-4 呼吸、接住情緒並保密連結 EAP／1925 與石頭學長",
              stats: { safety: 16, control: 16, team: 18, stress: -12 },
              ppeOn: ["psych_tourniquet"],
              flags: { psychTourniquetDone: true },
              competency: "c10_psych_tourniquet",
              response: {
                speaker: "stone",
                scene: "c10_end_dawn_soymilk",
                stageMood: "dawn",
                musicTrack: "finale_dawn",
                leftChar: null,
                rightChar: null,
                activeSide: "none",
                text: "你把手機裡的 EAP 窗口與 1925 安心專線拉出來輕聲說：「保密、不回報、不影響考績——諮商跟重訓一樣，是為了走得更遠。我明天陪你一起打。」\n一旁守著門口的郝衝也走近把溫水放下，語氣少見地沉穩真摯：「老顧，平常都是你替我們擋前面，今天換我們當你後衛啦！」\n\n哐啷——清晨五點半，車庫金屬鐵捲門伴著金橘色朝陽緩緩升起。手杖叩叩兩聲，提著兩大袋冒白煙素面紙杯熱豆漿與傳統飯糰的石頭學長站在晨光裡，眼角一紅卻大笑罵道：「顧安泉你這臭小子，十年前我推開你不是叫你一個人背到退休——是叫你學會把背後交給這群傢伙！過來，飯糰趁熱吃！」\n老顧抹了抹微紅的眼角，終於露出十年來最鬆快的一抹笑，並肩坐回石頭學長身邊。你微笑將熱豆漿、翻皺邊角的四色手冊與那只舊銀哨輕輕放在桌中——天亮了，全部弟兄，平安回家。"
              },
              next: "ending_evaluation"
            },
            partial: {
              id: "c10_n8_partial",
              label: "陪老顧完成呼吸留步，並在郝衝與林芝薇補充下正確連結 EAP／1925",
              stats: { safety: 6, control: 4, team: 8, stress: -2 },
              ppeOn: ["psych_tourniquet"],
              ppeNote: { psych_tourniquet: "完成呼吸陪伴，由團隊補充破除飲酒／考績迷思並連結 EAP／1925" },
              flags: { psychTourniquetDone: true, fatigueSlip: true },
              mistake: "心理急救與資源連結階段誤觸『催促忘掉』『飲酒助眠』或『擔心考績不敢轉介』迷思，經團隊補充後完成 EAP／1925 連結（手冊 p.208, 212, 216）。",
              response: {
                speaker: "stone",
                scene: "c10_end_dawn_soymilk",
                stageMood: "dawn",
                musicTrack: "finale_dawn",
                leftChar: null,
                rightChar: null,
                activeSide: "none",
                text: "林芝薇和郝衝趕緊補充破除迷思：「千萬別靠喝酒助眠！EAP 全程嚴格保密又不影響考績，1925 更是二十四小時免費心理止血！」\n清晨鐵捲門伴著金光升起，提著熱豆漿與飯糰的石頭學長拄拐走進來坐到老顧身旁拍肩大笑：「終於肯把話說出口了！來，飯糰趁熱吃，有什麼事大家一起扛！」老顧紅著眼眶點頭笑了出來——天亮了，全員平安返隊。"
              },
              next: "ending_evaluation"
            },
            be_silent: {
              id: "c10_n8_be",
              label: "面對老顧敞開的心理求救訊號轉身沉默離開",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c10_be4_silent_wall",
              mistake: "同袍已開口吐露心理負荷與內疚危機時轉身離開，未啟動 REACT 傾聽陪伴與專業資源連結（手冊 p.208–212）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c10_n8_vol_perfect",
              label: "陪老顧完成 4-4-4-4 呼吸、溫柔接住情緒並連結 EAP／1925 與石頭學長",
              stats: { safety: 16, control: 16, team: 18, stress: -12 },
              ppeOn: ["psych_tourniquet"],
              flags: { psychTourniquetDone: true },
              competency: "c10_psych_tourniquet",
              response: {
                speaker: "stone",
                scene: "c10_end_dawn_soymilk",
                stageMood: "dawn",
                musicTrack: "finale_dawn",
                leftChar: null,
                rightChar: null,
                activeSide: "none",
                text: "你把保密不影響考績的 EAP 窗口與 24 小時免費 1925 安心專線遞給老顧：「學長，求助不是軟弱，是替自己綁上心理的止血帶——我跟郝衝、芝薇都會陪著你。」\n郝衝在一旁真誠點頭：「老顧，平常都是你擋在最前面，今天換我們當你後衛！」\n\n哐啷——破曉金光隨升起的鐵捲門灑滿車庫，石頭學長提著兩袋冒白煙的素面紙杯熱豆漿與傳統飯糰拄拐進門，十年來第一次與老顧面對面坐下開懷拍肩：「顧安泉，你把這群孩子帶得比我當年好太多了！來，趁熱吃！」\n你微笑將熱豆漿、翻皺的四色手冊與舊銀哨輕輕放在桌中——全部弟兄，平安回家。"
              },
              next: "ending_evaluation"
            },
            partial: {
              id: "c10_n8_vol_partial",
              label: "陪老顧呼吸留步，並在團隊補充下完成 EAP／1925 保密連結",
              stats: { safety: 6, control: 4, team: 8, stress: -2 },
              ppeOn: ["psych_tourniquet"],
              ppeNote: { psych_tourniquet: "完成呼吸陪伴，由林芝薇與郝衝補齊 EAP／1925 保密說明" },
              flags: { psychTourniquetDone: true, fatigueSlip: true },
              mistake: "陪伴對話中誤觸『催促忘掉』『飲酒助眠』或『擔心考績』迷思，經團隊提醒後正確連結 EAP／1925（手冊 p.208, 212, 216）。",
              response: {
                speaker: "stone",
                scene: "c10_end_dawn_soymilk",
                stageMood: "dawn",
                musicTrack: "finale_dawn",
                leftChar: null,
                rightChar: null,
                activeSide: "none",
                text: "林芝薇溫聲補充：「EAP 全程保密不影響考績，千萬別靠喝酒硬撐，1925 深夜也能免費緊急心理止血喔！」\n晨光灑進升起的鐵捲門，石頭學長提著熱豆漿與飯糰坐到老顧身旁開懷大笑：「肯開口就是好事，大家一起吃早餐！」老顧卸下重擔露出久違的笑容——全員平安返隊。"
              },
              next: "ending_evaluation"
            },
            be_silent: {
              id: "c10_n8_vol_be",
              label: "面對老顧敞開的心理求救訊號轉身沉默離開",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c10_be4_silent_wall",
              mistake: "看見老顧吐露極度內疚與撐不住的訊號卻轉身沉默離開（手冊 p.208–212）。"
            }
          }
        }
      }
    }
  }
};
