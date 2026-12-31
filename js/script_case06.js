/**
 * 活著返隊｜All Buddies Come Back Home! — 第六卷劇本：《霧夜咳聲：門後的防線》
 * =========================================================================
 * 【設計基準與官方教材依據（全數實查工作區官方 PDF，零推測）】
 * 1. 案件主軸（門外凝視開場 ＋ 後半急診外清消與針扎暴觸雙段反轉）：
 *    凌晨 03:20 濕冷微雨，老舊公寓三樓 65 歲獨居長輩持續劇烈咳嗽帶血絲、高燒虛弱，
 *    連夜趕來探視的親屬在半開紅鐵門邊焦急招手催促救護人員直接進房看人。
 *    - 門外觀察與空氣防護：於通風走廊保持 3.6 公尺以上距離先詢發燒、旅遊、職業、接觸史與群聚，
 *      依傳染病風險穿戴密合測試過的高階防護口罩、護目裝備與隔離衣並限額入室；
 *      確認病人意識清楚、無嚴重呼吸困難且非 2 歲以下後戴醫用外科口罩遮擋飛沫源頭，預警醫院備負壓隔離室。
 *    - 台灣救護車後艙氣流與濾網：病患頭朝前艙、腳朝後尾門；關閉前後艙隔窗且前艙切非室內循環（外氣引入），
 *      啟動後艙排風扇並微開側窗維持「由前向後」單向氣流，抽吸管路加裝高效微粒濾網、非必要不做產氣溶膠處置。
 *    - 急診外脫除順序與後艙清消：先由最髒外層手套與隔離衣由外向內捲除、徹底手部衛生，最後於安全通風處才卸除高階口罩；
 *      先清除有機物再以 1000 ppm 稀釋漂白水濕擦（大面積血汙 ≥10 mL 採 5000 ppm），禁噴霧、禁混酒精／酸／氨類，
 *      使用過尖銳物不回套直入硬質黃色收集盒，敞開雙開尾門被動通風 23／46／69 分鐘排除 90%／99%／99.9% 微粒。
 *    - 後半急診外針扎暴觸反轉：郝衝趕下趟徒手回套針頭刺穿手套，學員果斷喝止「絕不擠壓傷口」，
 *      以溫和肥皂與大量流動清水沖洗、乾淨敷料保護，由院內值班（著淺藍綠護師服）林芝薇與檢傷醫師啟動
 *      同院來源病人檢驗評估、24 小時通報單位（一週內送衛生局）與預防性投藥黃金窗口。
 * 2. 官方教材依據：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.5（p.91–92 結構化交班）、
 *      Ch.7〈感染控制與生物危害防護〉（p.120–139：標準防護 p.121、空氣傳播 >3.6m 與 N95 密合測試 p.122–123、
 *      產氣溶膠處置加裝濾網與穿戴表 7-1／脫除表 7-2 p.124–128、手部衛生 p.129–130、
 *      先清潔後消毒與 1000 ppm 漂白水禁噴禁混酸氨、表 7-3 開門通風 23/46/69 分 p.131–133、
 *      針頭不回套與年針扎率 18%／15 年以上 39% p.134、肥皂清水沖洗禁擠壓、《緊急醫療救護法》第 19 條第 3 項、
 *      HIV 預防性投藥 24–36 小時／HBV 24 小時 HBIG／HCV 追蹤 p.135–136、
 *      65 歲咳血門外觀察與病人口罩禁忌 p.137–139）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.3（p.70–71 針扎與法定傳染病通報時限）、
 *      Ch.7（p.242–248 前後艙「由前向後」氣流 p.246、血量 <10 mL 用 1000 ppm／≥10 mL 用 5000 ppm p.247、
 *      圖 7-20 針扎處置與《人類免疫缺乏病毒傳染防治及感染者權益保障條例》第 15 條之 1、24 小時通報單位與 1 週送衛生局 p.248）、
 *      Ch.12（p.351 表 12-4 結構化交班五步驟）。
 */
window.CASE_06 = {
  id: "case06_mist_cough",
  volumeTag: "第六卷",
  shortTitle: "霧夜咳聲",
  themeBadge: "凌晨住宅急病",
  title: "第六卷・霧夜咳聲：門後的防線",
  subtitle: "凌晨三樓咳血長輩・空氣隔離防護與急診外清消處置",
  summary: "凌晨 03:20 濕冷微雨，老舊公寓三樓 65 歲獨居長輩持續劇烈咳嗽、略帶血絲且高燒虛弱，連夜趕來探視的親屬焦急開門招手催促快進房看人……",
  tacticalMapId: "c6_apt3f_cutaway",
  tacticalZoomTitle: "凌晨三樓公寓・2.5D 立體通風分區配置圖",
  tacticalChoicePrefix: "分區",
  ppePanelLabel: "感控防護與清消紀錄（點擊看說明）",
  ppeSectionTitle: "感控防護與清消紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c6_end_mist_dawn",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 看見門後風險，更守住脫下裝備的最後一步",
  startNode: "c6_node1_door_inspect",
  wheelNodeId: "c6_node4_wheel",
  stationTrackNodes: [],
  initialStats: { safety: 60, control: 50, team: 60, stress: 26 },
  initialFlags: {
    doorInspected: false,
    airborneProtected: false,
    patientMaskedSafe: false,
    cabinAirflowGood: false,
    largeBloodMarked: false,
    isbarSharp: false,
    deconPerfect: false,
    needleSafe: false,
    buddyAssistAirflow: false,
    buddyAssistVent: false,
    infectionShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "感控判讀",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "airborne_ppe",
      name: "門外問史與高階密合防護",
      shortName: "密合防護",
      tier: "highrisk",
      icon: "mask",
      desc: "面對持續咳血發燒疑似空氣傳播個案，先於門外通風處保持 3.6 公尺以上距離詢問 TOCC 接觸史，完成 N95 密合測試、護目裝備與隔離衣著裝並限額入室（手冊 p.122–123, p.137–139）。"
    },
    {
      id: "cabin_airflow",
      name: "後艙由前向後氣流與濾網",
      shortName: "氣流濾網",
      tier: "standard",
      icon: "airway",
      desc: "關閉救護車前後艙隔窗並將前艙空調切為外氣引入（非室內循環），開後艙排風扇與微開側窗維持由前向後氣流，抽吸加裝 HEPA 濾網、減少非必要 AGP（手冊 p.123–124；教科書 p.246）。"
    },
    {
      id: "doff_decon",
      name: "脫除順序與漂白水清消通風",
      shortName: "脫除清消",
      tier: "standard",
      icon: "shield",
      desc: "依表 7-2 由最髒外層手套與隔離衣先脫、徹底洗手，最後於安全通風處才卸除高階口罩；先清有機物再以 1000 ppm（≥10 mL 血汙用 5000 ppm）漂白水濕擦禁噴禁混酸氨，開門通風 23/46/69 分（手冊 p.127–133；教科書 p.247）。"
    },
    {
      id: "needle_protocol",
      name: "不回套針頭與暴觸沖洗通報",
      shortName: "針扎處置",
      tier: "standard",
      icon: "medical",
      desc: "尖銳物絕不回套直接投入硬質收集盒；萬一扎傷絕不擠壓，立即以溫和肥皂與大量流動清水沖洗，於院內啟動來源抽血、24 小時通報單位（1 週送衛生局）與 PEP 黃金時限評估（手冊 p.134–136；教科書 p.70–71, p.248）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 7 章〈感染控制與生物危害防護〉（p.120–139，含表 7-1、表 7-2、表 7-3）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 5 章（p.91–92 ISBAR 結構化交班）",
    "參考教科書：第 3 章（p.70–71 針扎與傳染病通報時限）、第 7 章（p.242–248 後艙氣流、漂白水 1000/5000 ppm、圖 7-20 針扎流程與法規）、第 12 章（p.351 表 12-4 ISBAR）"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_serious" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯警消 EMT", defaultSprite: "partner_eager" },
    nurse: { id: "nurse", name: "林芝薇", title: "急診室護理師（院內值班著護師服）", defaultSprite: "c3_nurse_hospital" },
    doctor: { id: "doctor", name: "急診檢傷醫師", title: "責任醫院急診負壓隔離區", defaultSprite: "c2_er_doctor" },
    elder: { id: "elder", name: "65 歲長輩", title: "三樓住戶・發燒咳血虛弱", defaultSprite: "c6_elder_cough" },
    relative: { id: "relative", name: "探視親屬", title: "連夜趕來的姪女", defaultSprite: "c6_relative_anxious" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣與醫療預警無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導感控",
      summary: "擔任主手，於門外辨識空氣傳播線索並落實密合防護與限額入室、建立後艙單向氣流、完成脫除清消，並在急診外即時攔停針扎錯誤處置。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・外圍守望",
      summary: "在學長授權下守住三樓門外緩衝區，協助提醒詢問接觸史、預警醫院、配合前艙外氣切換與推車外圍整備，並第一時間制止針扎擠血與呼叫急診支援；無空氣級防護嚴禁跨入病室熱區。"
    }
  ],

  chapters: [
    { id: "c6_node1_door_inspect", label: "節點 1：凌晨三樓門外凝視與分區" },
    { id: "c6_node2_mask_check", label: "節點 2：病人口罩與密合防線" },
    { id: "c6_node3_cabin_airflow", label: "節點 3：後艙氣流與抽吸濾網" },
    { id: "c6_node4_wheel", label: "節點 4：119 途中無線電突發插播" },
    { id: "c6_node5_isbar", label: "節點 5：負壓隔離區結構化交班" },
    { id: "c6_node6_decon_bench", label: "節點 6：急診外脫除與漂白水清消" },
    { id: "c6_node7_needle_crisis", label: "節點 7：針扎暴觸急停與沖洗通報" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "後艙痰鳴",
      title: "突發狀況：後艙喉頭明顯痰鳴、血氧下滑",
      instructorLabel: "疑似空氣傳播個案避做非必要產氣溶膠（AGP）處置，若須抽吸必加裝 HEPA 濾網並預警急診（手冊 p.123–124）",
      tag: "過彎後長輩喉頭傳來粗重痰音，監視器血氧從 94% 緩降到 90%",
      color: "#8f241f",
      targetNode: "c6_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "袖口破口",
      title: "突發狀況：隔離衣袖口遭擔架鎖扣勾破沾污",
      instructorLabel: "防護裝備破損沾染飛沫／痰液時須依序更換並立刻手部衛生，不可帶破口硬撐（手冊 p.127–130）",
      tag: "穩住擔架護欄時，前臂隔離衣勾到金屬卡榫撕開一道裂口，還沾到點狀分泌物",
      color: "#7c4b1e",
      targetNode: "c6_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "親屬攔門",
      title: "突發狀況：焦急親屬硬要擠進後艙陪乘",
      instructorLabel: "高傳染風險密閉後艙嚴禁家屬同乘暴露，應請其戴好醫用口罩另行赴院於外圍等候（手冊 p.137–139）",
      tag: "發車前探視親屬哭著拉住車尾門扶手，堅持要坐進後艙陪阿伯去醫院",
      color: "#25495c",
      targetNode: "c6_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "大面積血痰",
      title: "突發狀況：長輩劇咳噴出大片血痰潑灑車廂",
      instructorLabel: "血體液量 ≥10 mL 屬大面積汙染，清消須先以吸收紙巾覆蓋移除有機物再用 5000 ppm（1:10）漂白水消毒（教科書 p.247）",
      tag: "長輩一陣猛咳吐出逾十毫升暗紅血痰，濺濕擔架邊緣與車廂地板",
      color: "#314a34",
      targetNode: "c6_eventD_intro"
    }
  ],

  competencies: [
    { id: "c6_door_tocc", plainLabel: "先停在門外通風處問清病史與接觸史，戴好密合防護並限額入室", label: "門外觀察、TOCC 詢問、>3.6m 距離、N95 密合測試與限額入室", ref: "手冊 p.122–123, p.137–139" },
    { id: "c6_mask_contraind", plainLabel: "評估呼吸與意識後為病人戴外科口罩遮源頭，記住禁用口罩禁忌", label: "飛沫源頭控制與病人口罩三大禁忌（嚴重呼吸困難／意識不清／2 歲以下）", ref: "手冊 p.137–139" },
    { id: "c6_cabin_airflow", plainLabel: "關閉隔窗切外氣、開排風微開窗建立由前向後氣流，抽吸加濾網", label: "救護車「由前向後」單向氣流與 AGP 高效濾網（HEPA）防護", ref: "手冊 p.123–124；教科書 p.246" },
    { id: "c6_doff_decon", plainLabel: "先脫外層手套隔離衣洗手、最後安全處卸口罩；漂白水濕擦禁噴禁混並開門通風", label: "表 7-2 脫除順序、手部衛生、先清有機物後 1000/5000 ppm 漂白水與表 7-3 通風 23/46/69 分", ref: "手冊 p.127–133；教科書 p.247" },
    { id: "c6_needle_pep", plainLabel: "尖銳物不回套；被扎立刻制止擠壓、肥皂清水沖洗，於院內檢驗通報並把握投藥窗口", label: "針頭不回套、禁擠壓沖洗、24 小時通報（1 週送衛生局）與 24–36 小時 PEP 評估", ref: "手冊 p.134–136；教科書 p.70–71, p.248" }
  ],

  nearMissStamps: [
    {
      id: "c6_nm_buddy_save",
      seal: "默契\n補位",
      title: "差一步・還好隊友即時提醒",
      stampName: "默契補位",
      flagKey: "buddyAssistAny",
      comment: "這趟靠平時累積的團隊默契，老顧跟郝衝幫你補位拉住了一處細節——不過感控流程沒有運氣可言，下趟自己把每一步走滿最踏實。"
    },
    {
      id: "c6_nm_close_call",
      seal: "驚險\n過關",
      title: "防線有小破口・還好沒中招",
      stampName: "防線驚險",
      minMistakes: 2,
      comment: "老顧遞來一杯溫水：「這趟雖然沒出大事，但過程中漏了幾處感控細節。病毒跟針頭都不會先打招呼，回家前記得再把脫除跟通風順序在腦子裡順過一次。」"
    }
  ],

  rankCopy: {
    be: {
      seal: "暴露\n喊卡",
      title: "防線破口・幸好只是演練",
      comment: "老顧按住你肩膀：「感控紅線一踩下去，不是當下流血，而是接下來幾週提心吊膽等報告。趁這趟演練把順序刻進手裡，回溯再走一次吧。」"
    },
    perfectEmt: {
      seal: "滴水\n不漏",
      title: "滴水不漏・守住門內門外防線",
      comment: "老顧把點檢板靠在推車旁，眼神裡滿是放心：「從門外停步問病史、後艙拉出單向氣流，到最後脫裝備跟拉住郝衝沒亂擠傷口——每一步都穩。你真的把整車人安全帶回家了。」"
    },
    perfectVolunteer: {
      seal: "防線\n守門",
      title: "防線守門・最清醒的緩衝區搭檔",
      comment: "老顧拍拍你肩膀：「很多人覺得協勤只能在旁邊遞東西，但今天從門外擋住硬衝、提醒車廂外氣，到拉住郝衝馬上叫芝薇來——少掉你這雙清醒的眼睛，全車都危險。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安下莊・差一點就零破口",
      comment: "老顧喝了口溫水：「大方向全都守住了，沒讓弟兄暴露也沒讓針扎私了。把剛才漏掉的小細節補齊，下次跑傳染病救護會更順手。」"
    },
    pass: {
      seal: "險象\n環生",
      title: "險象環生・清消與感控要再練",
      comment: "老顧替你遞上乾淨擦手紙：「雖然把病人順利送進隔離室了，但途中冒了不少不該冒的風險。看不見的風險最容易讓人鬆懈，下趟慢慢把步驟做實。」"
    }
  },

  // =========================================================================
  // 4 大致命事故結局（BE）— 嚴格對齊實圖 c6_be1..c6_be4 與官方教材頁碼
  // =========================================================================
  badEndings: {
    c6_be1_door_droplet: {
      id: "c6_be1_door_droplet",
      stamp: "飛沫暴露",
      title: "事故結局 BE-1：門後飛沫",
      summary: "沒先在門外通風處問清病史與接觸史，僅戴一般外科口罩就直接跨入緊閉悶熱的三樓病室湊近床邊——長輩一陣劇烈咳血迎面噴濺，團隊成員零距離吸入高濃度飛沫與氣溶膠，被迫全組列冊隔離追蹤。",
      roleSummary: {
        emt: "身為帶隊主手卻順著親屬催促直接跨進緊閉病室，未先於門外 3.6 公尺外完成詢問與密合防護測試，導致第一線人員高濃度暴露。",
        volunteer: "未配戴空氣級密合防護卻跟著跨過紅鐵門進入病室熱區，違反協勤外圍分工與傳染病隔離紅線，與主手一同遭飛沫直接噴濺。"
      },
      violatedRules: [
        "《救護安全手冊》p.122–123：疑似空氣傳播傳染病須保持 3.6 公尺以上距離，配戴經密合測試之 N95 等級防護口罩、護目裝備與隔離衣並限額入室。",
        "《救護安全手冊》p.137–139：冬季 65 歲咳血發燒案例須於門外觀察並詢問發燒、旅遊、職業、接觸史與群聚（TOCC），絕不可未設防直接湊近床邊。"
      ],
      justCulture: "老顧把門外點檢表合上：「家屬一急著招手，我們很容易本能就衝進去。但在門檻前多停三十秒問清楚、戴好密合防護，才不會讓整組人一起倒下。回溯退回門外重來吧。」"
    },
    c6_be2_hand_residue: {
      id: "c6_be2_hand_residue",
      stamp: "脫除汙染",
      title: "事故結局 BE-2：手背的殘留",
      summary: "悶熱流汗讓你還沒脫掉沾滿分泌物的外層手套、也沒做手部衛生，就順手先伸手拉下臉上的高階口罩——手套背面的病菌直接抹過鼻樑與眼周黏膜，先前全程守住的防護在最後十秒功虧一簣。",
      roleSummary: {
        emt: "急著透氣顛倒防護具脫除順序，先摘高階口罩再脫髒手套，使手部殘留分泌物直接汙染口鼻與臉部黏膜。",
        volunteer: "協助外圍作業後未先脫除汙染手套與手部衛生便伸手拉開口罩透氣，造成自體接觸與黏膜汙染暴露。"
      },
      violatedRules: [
        "《救護安全手冊》p.127–128（表 7-2 脫除順序）：應先由外向內捲除最髒的手套與隔離衣，執行手部衛生後，最後於安全通風處才卸除高階防護口罩並再次洗手。",
        "《救護安全手冊》p.129–130：防護具脫除過程是最容易發生自體汙染的時刻，任兩步驟之間若疑觸碰汙染面皆須立即手部衛生。"
      ],
      justCulture: "老顧遞來一瓶乾洗手：「穿裝備時大家都很小心，最常中招的其實是脫裝備那兩分鐘。記住口訣——最髒的先脫、罩住臉的最後才拿，脫一層洗一次手。回溯把推車流程重走一次。」"
    },
    c6_be3_chlorine_fume: {
      id: "c6_be3_chlorine_fume",
      stamp: "毒氣灼傷",
      title: "事故結局 BE-3：刺鼻的氯氣",
      summary: "急著把救護車廂徹底殺菌，竟然把漂白水混入酒精／酸性清潔劑，或直接拿噴霧瓶朝密閉後艙大量噴灑——刺鼻白霧與刺激性氯氣瞬間充斥整個空間，隊員嗆咳流淚、呼吸道黏膜灼傷被迫送急診。",
      roleSummary: {
        emt: "清消後艙時違規混用化學清潔劑或於密閉車廂噴灑漂白水霧氣，造成刺激性氣體吸入傷害，也未能有效清除表面有機物。",
        volunteer: "想幫忙加速清消卻誤把漂白水與其他藥劑混合或採噴霧方式噴灑，讓車尾與後艙瞬間籠罩刺鼻毒氣。"
      },
      violatedRules: [
        "《救護安全手冊》p.131–133：環境消毒須『先清潔有機物、後消毒』，使用 1000 ppm 稀釋漂白水沾濕抹布擦拭；嚴禁以噴霧方式噴灑產生氣溶膠，更嚴禁與酒精、酸性或氨類清潔劑混合。",
        "《參考教科書》p.247：少量血汙（<10 mL）用 1000 ppm，大面積血汙（≥10 mL）須先吸除有機物再用 5000 ppm 漂白水濕擦處理。"
      ],
      justCulture: "老顧拉開兩扇尾門通風，語氣嚴肅卻不責怪：「漂白水不是越濃、混越多越乾淨，混到酸或酒精會直接放毒氣、用噴的會全吸進自己肺裡。用抹布沾濕擦、開門通風才是正解，回溯重來。」"
    },
    c6_be4_squeeze_needle: {
      id: "c6_be4_squeeze_needle",
      stamp: "針扎私了",
      title: "事故結局 BE-4：擠出的遺憾",
      summary: "郝衝被使用過的針頭扎穿手套後，既用力擠壓指頭想把『毒血』擠出來，又怕麻煩大家只貼塊紗布敷料想回分隊自己觀察——擠壓擴大微血管組織損傷加速病原吸收，更硬生生錯過 24 小時通報與黃金預防性投藥窗口。",
      roleSummary: {
        emt: "面對隊友針扎暴露未制止擠壓傷口，也未即刻於急診啟動來源檢驗、法定通報與預防性投藥評估，讓同梯獨自承擔感染風險。",
        volunteer: "見郝衝慌張擠血想貼敷料私了卻顧慮交情沒立刻喊停與呼叫急診醫護，導致錯失同院來源評估與黃金投藥時機。"
      },
      violatedRules: [
        "《救護安全手冊》p.134–136：針頭絕不回套；發生針扎暴露時『嚴禁擠壓傷口』，應立即以溫和肥皂與大量流動清水沖洗，依《緊急醫療救護法》第 19 條第 3 項配合醫療院所評估，把握 24–36 小時 HIV 預防性投藥（PEP）與 24 小時 B 肝免疫球蛋白黃金窗口。",
        "《參考教科書》p.70–71, p.248（圖 7-20）：須於 24 小時內通報所屬單位、1 週內函送衛生局，並依《人類免疫缺乏病毒傳染防治及感染者權益保障條例》第 15 條之 1 依法執行必要檢驗與保護程序。"
      ],
      justCulture: "急診外林芝薇紅著眼眶嘆氣，老顧沉聲補了一句：「數據寫得很清楚，幹超過十五年的學長快四成都被針扎過，被扎一點都不丟臉，丟臉的是為了省事硬扛不通報。回溯回去，把沖洗跟通報做到位。」"
    }
  },

  // =========================================================================
  // 7 大核心劇情與實景互動節點
  // =========================================================================
  nodes: {
    // -----------------------------------------------------------------------
    // 節點 1：門外凝視開場（實景巡檢 c6_apt3f_door_mist → 2.5D 分區 c6_apt3f_cutaway）
    // -----------------------------------------------------------------------
    c6_node1_door_inspect: {
      id: "c6_node1_door_inspect",
      chapter: "節點 1：凌晨三樓門外凝視與分區",
      type: "scene_inspect",
      scene: "c6_apt3f_door_mist",
      speaker: "relative",
      leftChar: "c6_relative_anxious",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "凌晨三點二十分，微雨濕冷的老舊公寓三樓。紅鐵門半開，屋內傳來一陣接一陣撕裂般的劇烈咳嗽，連夜趕來的親屬扶著門框焦急招手：「救護車總算來了！我伯父燒到快三十九度又一直喘，拜託快進房間看他！」\n老顧在門檻外兩步立刻拉住你手臂，壓低聲音：「{{playerName}}，先別急著跨門！把門口跟屋裡看得到的線索全掃一遍，再決定我們在哪一區落腳分工。」",
        volunteer: "凌晨三點二十分，老舊公寓三樓紅鐵門半開，屋內傳來劇烈悶咳，親屬焦急招手催促你們直接進屋！\n老顧在門檻外伸手擋住大家：「{{playerName}}，你今天以協勤身分跟車，先幫我站在門外當第二雙眼睛——把眼前看得到的異狀全查出來，再跟我確認哪個分區該留人、誰能進房。」"
      },
      sceneInspect: {
        requiredCount: 3,
        controlBonus: 14,
        cutawayScene: "c6_apt3f_cutaway",
        cutawayAlt: "凌晨三樓公寓 2.5D 立體剖面通風分區圖",
        inspectPrompt: "門外實景巡檢：直接點擊畫面各處物件觀察細節，再決定進場分區",
        ctaInspectDone: "結束門外觀察・進入分區配置 →",
        decidePrompt: "2.5D 立體樓層：點圖上區域確認動線，決定初步處置與人員分區",
        backLabel: "← 回看三樓門外實景",
        defaultNote: "別被催促牽著鼻子走——點擊半開門縫裡的垃圾桶、桌上藥袋、窗戶，以及走廊與樓梯間逐一檢視。",
        missNote: "這處牆面沒有特別異狀，試著往半開的門內深處、桌邊、垃圾桶與兩側通風走道看看。",
        objects: [
          {
            id: "c6_obj_tissues",
            title: "門邊垃圾桶與揉皺衛生紙",
            isAnomaly: true,
            x: 52, y: 64, w: 8, h: 15, pinX: 56, pinY: 71,
            note: "發現關鍵線索！垃圾桶滿是揉皺衛生紙，紙團邊緣帶著明顯暗紅血絲；隔門詢問得知長輩已持續咳嗽超過兩週、近幾晚盜汗發燒！"
          },
          {
            id: "c6_obj_window",
            title: "屋內緊閉起霧的鋁窗",
            isAnomaly: true,
            x: 49, y: 30, w: 10, h: 20, pinX: 54, pinY: 40,
            note: "發現關鍵線索！客廳與內房門窗緊閉、玻璃結滿霧氣，整間屋子完全沒有對流通風，細小飛沫懸浮在室內久久不散！"
          },
          {
            id: "c6_obj_meds",
            title: "折疊桌上的藥袋與收據",
            isAnomaly: true,
            x: 46, y: 50, w: 9, h: 11, pinX: 50, pinY: 55,
            note: "發現關鍵線索！桌上堆著多袋止咳退燒成藥與近期往返外地的檢疫單據，必須先在門外問清發燒、旅遊、職業、接觸史與群聚情形！"
          },
          {
            id: "c6_obj_corridor",
            title: "左側半露天雨霧走廊",
            isAnomaly: false,
            x: 1, y: 45, w: 28, h: 45, pinX: 15, pinY: 66,
            note: "半露天開放走廊有自然微風對流，距離屋內病床超過三公尺半，非常適合作為問診、著裝與協勤遞送物資的緩衝冷區。"
          },
          {
            id: "c6_obj_door",
            title: "半開紅鐵門與木門門檻",
            isAnomaly: false,
            x: 29, y: 11, w: 18, h: 79, pinX: 38, pinY: 50,
            note: "這道門框就是室內外分界線；尚未完成風險詢問與高階防護著裝前，絕不貿然跨過門檻。"
          },
          {
            id: "c6_obj_slippers",
            title: "門口散落的多雙拖鞋",
            isAnomaly: false,
            x: 55, y: 79, w: 14, h: 12, pinX: 62, pinY: 85,
            note: "地上擺著好幾雙拖鞋，顯示除了獨居長輩外，屋內還聚集了前來探視的親屬，待會需要請非必要接觸者戴上口罩拉開距離。"
          },
          {
            id: "c6_obj_stairs",
            title: "右側老舊水泥樓梯間",
            isAnomaly: false,
            x: 64, y: 14, w: 35, h: 85, pinX: 82, pinY: 56,
            note: "樓梯台階略濕且轉角偏窄，等確認防護並穩定長輩後，下樓搬運記得留清動線與防滑步幅。"
          }
        ],
        cutawayZones: {
          zone_corridor: { zoneTitle: "門外半露天樓梯走廊", x: 14, y: 30, w: 17, h: 55 },
          zone_livingroom: { zoneTitle: "三樓門內客廳親屬區", x: 33, y: 32, w: 28, h: 44 },
          zone_bedroom: { zoneTitle: "內側密閉病室床邊", x: 61, y: 32, w: 13, h: 36 }
        }
      },
      roleChoices: {
        emt: [
          {
            id: "c6_n1_corridor_safe",
            geomId: "zone_corridor",
            label: "先停門外通風走道拉開三公尺半問清病史與接觸史，全套密合防護測試過關後限額派人入室",
            stats: { safety: 16, control: 15, team: 12, stress: -4 },
            ppeOn: ["airborne_ppe"],
            flags: { doorInspected: true, airborneProtected: true },
            competency: "c6_door_tocc",
            instructorHint: "正解（手冊 p.122–123, p.137–139）：疑似空氣傳播個案應於通風門外 >3.6m 問清 TOCC，著完整 N95（含密合測試）、護目裝備與隔離衣並限額入室。",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧點頭稱讚：「穩！這道門檻停得漂亮。」你隔著門外通風處問清長輩已咳血兩週、近月曾與咳嗽住院親友密切接觸；三人立刻退到半露天梯間穿好隔離衣、護目裝備與高階密合口罩並逐一做吹吸密合測試。\n老顧分配：「{{playerName}} 跟我兩人限額進去評估，郝衝守門外通風處遞器材、順便請勤指中心先預警急診備好負壓隔離室！」"
            },
            next: "c6_node2_mask_check"
          },
          {
            id: "c6_n1_livingroom_near",
            geomId: "zone_livingroom",
            label: "先戴著一般外科口罩跨進客廳安撫這群親屬，邊量血氧邊問伯父最近吃了什麼藥",
            stats: { safety: -8, control: -6, team: -2, stress: 10 },
            ppeOn: ["airborne_ppe"],
            ppeNote: { airborne_ppe: "先入客廳後經老顧拉回門外補換高階密合防護" },
            flags: { doorInspected: true, airborneProtected: true, infectionShortcut: true },
            mistake: "僅戴一般外科口罩即跨進密閉客廳與探視親屬同處問診，未先在門外通風處拉開安全距離升級防護（手冊 p.122–123, p.137）。",
            instructorHint: "次級失誤（Near-Miss）：客廳門窗緊閉且與病室相通，應於門外通風走道先問清接觸史並完成高階防護再進入。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c6_relative_anxious",
              activeSide: "left",
              text: "你剛踏進悶熱客廳兩步，裡頭又傳來劇烈咳血聲！老顧立刻一把把你拉回門外半露天走廊：「裡面門窗全關著，客廳跟房間空氣是通的！快退回通風處把高階密合口罩、護目裝備跟隔離衣換上做密合測試，親屬也全部先發口罩請出來！」"
            },
            next: "c6_node2_mask_check"
          },
          {
            id: "c6_n1_bedroom_be",
            geomId: "zone_bedroom",
            label: "阿伯咳得很喘怕拖到缺氧，維持現有外科口罩先直接進房床邊測血氧跟聽肺音",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c6_be1_door_droplet",
            mistake: "未先在門外問清接觸史與升級密合防護，僅戴一般外科口罩直接進入緊閉病室床邊近距離暴露於咳血飛沫。",
            instructorHint: "致命紅線（手冊 p.122–123, p.137–139）：疑似高風險空氣傳播個案未著密合高階防護即貼近床邊，將觸發 BE-1《門後飛沫》。"
          }
        ],
        volunteer: [
          {
            id: "c6_n1_vol_corridor_safe",
            geomId: "zone_corridor",
            label: "提醒學長先在門外通風處問清病史與接觸史，自己獲授權守外圍緩衝區遞器材、不進病室熱區",
            stats: { safety: 16, control: 15, team: 14, stress: -4 },
            ppeOn: ["airborne_ppe"],
            flags: { doorInspected: true, airborneProtected: true },
            competency: "c6_door_tocc",
            instructorHint: "正解（手冊 p.122–123, p.137–139）：協勤提醒門外 >3.6m 問清 TOCC 並堅守門外冷區，由著空氣級密合防護之正職警消限額入室。",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧讚許地拍拍你：「提醒得太及時了！門內垃圾桶帶血絲又悶不通風，絕對不能整群擠進去。」\n老顧與郝衝在走廊換穿全套隔離衣、護目裝備與高階密合口罩並做好吹吸密合測試；老顧同時授權給你：「{{playerName}}，你守在半露天走廊緩衝區幫我們控場、請親屬戴好口罩拉開距離，並先代為回報預警醫院備負壓隔離室，別進房！」"
            },
            next: "c6_node2_mask_check"
          },
          {
            id: "c6_n1_vol_livingroom_near",
            geomId: "zone_livingroom",
            label: "先跨進客廳幫阿伯親屬拿醫用口罩並整理客廳動線，等學長穿好防護再退回門外",
            stats: { safety: -8, control: -6, team: -2, stress: 10 },
            ppeOn: ["airborne_ppe"],
            ppeNote: { airborne_ppe: "先入客廳後經老顧拉回門外緩衝區守望" },
            flags: { doorInspected: true, airborneProtected: true, infectionShortcut: true },
            mistake: "救護協勤未具空氣級防護即跨入緊閉客廳協助親屬，未堅守門外通風緩衝線（手冊 p.122–123）。",
            instructorHint: "次級失誤（Near-Miss）：門內客廳與病室相通且未通風，協勤應站在門外通風走道遞交口罩與引導親屬走出門外。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c6_relative_anxious",
              activeSide: "left",
              text: "老顧立刻在門檻外把你喊出來：「{{playerName}} 退回走廊！客廳跟房間門是開著的，你在門外把口罩遞給家屬請他們走出來就好，無空氣級防護別跨進門線！」你立刻退回通風走廊協助控場並完成院端預警。"
            },
            next: "c6_node2_mask_check"
          },
          {
            id: "c6_n1_vol_bedroom_be",
            geomId: "zone_bedroom",
            label: "親屬急得快哭了，先跟著帶血氧機直接進房幫阿伯安撫情緒並量指尖血氧",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c6_be1_door_droplet",
            mistake: "救護協勤在無空氣級密合防護且未經授權下直接進入高風險咳血病室熱區，遭飛沫近距離噴濺。",
            instructorHint: "致命紅線（手冊 p.122–123, p.137–139）：無高階防護跨入疑似空氣傳播病室熱區，觸發 BE-1《門後飛沫》。"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 2：屋內源頭防護與病人口罩禁忌評估（choice，雙身分平衡）
    // -----------------------------------------------------------------------
    c6_node2_mask_check: {
      id: "c6_node2_mask_check",
      chapter: "節點 2：病人口罩與密合防線",
      type: "choice",
      scene: "c6_apt3f_door_mist",
      speaker: "elder",
      leftChar: "c6_elder_cough",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "換好全套防護進房後，65 歲長輩坐在床沿額頭滾燙、體溫 38.7°C，手持沾血絲衛生紙微喘但意識清楚、能點頭對答，指尖血氧 94%。親屬在門外喊著：「要不要幫他套兩層厚布口罩，還是他會喘乾脆別戴？」\n剛才彎腰搬急救包時，你也覺得自己鼻樑兩側口罩壓條微微有點漏風感。",
        volunteer: "老顧跟郝衝在房內評估後隔門回報：「長輩體溫 38.7°C、微喘但意識清醒能配合，血氧 94%。」門外的親屬焦急舉著自家厚布口罩往你手裡塞：「拜託幫我伯父套這個！還是他會喘乾脆什麼都別戴直接抬下樓？」老顧同時隔門考你：「{{playerName}}，順便幫我覆核源頭遮擋跟醫院預警怎麼處理最穩！」"
      },
      roleChoices: {
        emt: [
          {
            id: "c6_n2_mask_correct",
            label: "先壓緊鼻樑重測密合度，確認長輩清醒無嚴重窘迫後戴醫用外科口罩，同步通知院方備負壓室",
            stats: { safety: 12, control: 12, team: 10, stress: -4 },
            flags: { patientMaskedSafe: true },
            competency: "c6_mask_contraind",
            instructorHint: "正解（手冊 p.122–123, p.137–139）：隨時維持自身 N95 密合；病人意識清醒無嚴重呼吸困難且非 2 歲以下時，應戴醫用外科口罩遮擋飛沫源頭並提前通知醫院備負壓隔離室。",
            response: {
              speaker: "senior",
              leftChar: "c6_elder_cough",
              rightChar: "senior_smile",
              activeSide: "right",
              text: "你先退半步按壓鼻樑金屬條確認吸氣內凹不漏風，再輕聲向長輩說明後為他戴上醫用外科口罩：「阿伯，戴這個擋飛沫、不舒服馬上比手勢跟我說。」\n老顧點頭補記：「記住如果病人嚴重喘到受不了、意識不清或是兩歲以下幼兒就不能硬套口罩。醫院剛剛回報負壓隔離室清出來了，我們穩穩送上車！」"
            },
            next: "c6_node3_cabin_airflow"
          },
          {
            id: "c6_n2_no_mask_patient",
            label: "考量長輩發燒微喘怕戴不住，乾脆不給他戴口罩直接蓋條毛巾在胸前快速搬下樓",
            stats: { safety: -8, control: -8, team: -2, stress: 8 },
            flags: { infectionShortcut: true },
            mistake: "病患意識清醒、血氧 94% 且無嚴重呼吸窘迫，卻放棄為其配戴醫用外科口罩做源頭飛沫控制（手冊 p.137–139）。",
            instructorHint: "次級失誤（手冊 p.137–139）：只要未觸及嚴重呼吸困難、意識不清或 2 歲以下禁忌，為疑似傳染病患戴上醫用外科口罩能大幅降低周遭飛沫濃度。",
            response: {
              speaker: "senior",
              leftChar: "c6_elder_cough",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "長輩剛起身就對著走道連咳兩聲！老顧趕緊抽出一片醫用外科口罩輕柔替他掛上：「他現在意識清楚、血氧 94% 還能配合，只要沒嚴重呼吸窘迫就一定要戴醫用外科口罩把飛沫源頭先擋住！而且你鼻樑壓條剛剛也在漏風，趕快壓緊再上車！」"
            },
            next: "c6_node3_cabin_airflow"
          },
          {
            id: "c6_n2_cloth_double",
            label: "順應親屬安心直接套上他們自備的雙層厚布口罩，自己鼻樑略鬆等上車有空再調整",
            stats: { safety: -8, control: -6, team: 0, stress: 8 },
            flags: { infectionShortcut: true },
            mistake: "使用透氣阻力高且防護不均的自備厚布口罩，且容忍自身高階防護口罩鼻樑漏氣未即時重測密合（手冊 p.122–123）。",
            instructorHint: "次級失誤（手冊 p.122–123）：自身 N95 一旦感覺漏氣即失去空氣防護效能，須立即重調密合；病人源頭控制應使用醫用外科口罩而非自備厚布口罩。",
            response: {
              speaker: "senior",
              leftChar: "c6_relative_anxious",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "老顧攔下厚布口罩換上車上備用的醫用外科口罩：「厚布悶又不合規格，給阿伯戴醫用外科口罩透氣又能擋飛沫；還有你剛才護目鏡起霧了，代表鼻樑在漏氣！立刻退門外壓緊重測密合，別帶著破口進車廂！」"
            },
            next: "c6_node3_cabin_airflow"
          }
        ],
        volunteer: [
          {
            id: "c6_n2_vol_mask_correct",
            label: "婉拒自備厚布口罩，遞醫用外科口罩給學長幫清醒長輩遮源頭，同時提醒院方開負壓隔離室",
            stats: { safety: 12, control: 12, team: 12, stress: -4 },
            flags: { patientMaskedSafe: true },
            competency: "c6_mask_contraind",
            instructorHint: "正解（手冊 p.137–139）：協勤於緩衝區提供醫用外科口罩（並知曉嚴重呼吸窘迫／意識不清／2 歲以下不可強戴）且完成院端負壓隔離預警。",
            response: {
              speaker: "senior",
              leftChar: "c6_elder_cough",
              rightChar: "senior_smile",
              activeSide: "right",
              text: "你溫和向親屬解釋後從門外遞進醫用外科口罩，並轉述醫院急診已騰出負壓隔離室。老顧接過口罩替清醒可配合的長輩戴好，豎起大拇指：「外圍這棒接得漂亮！也提醒你記住——如果碰到嚴重喘不過氣、意識不清或兩歲以下小孩，就不能硬套口罩。準備搬運上車！」"
            },
            next: "c6_node3_cabin_airflow"
          },
          {
            id: "c6_n2_vol_no_mask",
            label: "擔心阿伯發燒會悶得更喘，建議學長乾脆先別戴口罩、抓緊時間直接抬下樓上車給氧",
            stats: { safety: -8, control: -8, team: -2, stress: 8 },
            flags: { infectionShortcut: true },
            mistake: "病患意識清楚且無嚴重呼吸困難，未建議給予醫用外科口罩遮擋飛沫源頭（手冊 p.137–139）。",
            instructorHint: "次級失誤（手冊 p.137–139）：非嚴重呼吸窘迫、非意識不清且非 2 歲以下者，應戴醫用外科口罩控制源頭飛沫。",
            response: {
              speaker: "senior",
              leftChar: "c6_elder_cough",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "老顧從急救包抽出醫用外科口罩幫阿伯戴上：「他現在清醒、血氧 94% 還能配合，沒有嚴重呼吸窘迫就一定要戴醫用外科口罩先擋飛沫，不然下樓一路咳整條樓梯都中招！快幫我回報急診準備負壓隔離室。」"
            },
            next: "c6_node3_cabin_airflow"
          },
          {
            id: "c6_n2_vol_cloth",
            label: "為了安撫門外親屬情緒，把親屬手上的雙層厚布口罩轉交房內幫阿伯先套上擋著",
            stats: { safety: -6, control: -6, team: 0, stress: 6 },
            flags: { infectionShortcut: true },
            mistake: "改用自備雙層厚布口罩替代醫用外科口罩，既悶熱增加喘感又缺乏標準飛沫阻隔效果。",
            instructorHint: "次級失誤（手冊 p.137–139）：疑似呼吸道傳染病患之源頭遮擋應採用車上醫用外科口罩，並留意呼吸費力變化。",
            response: {
              speaker: "senior",
              leftChar: "c6_relative_anxious",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "老顧笑著搖頭換成醫用外科口罩：「安撫家屬的心意很好，但厚布口罩太悶、醫療飛沫阻隔也不穩，給阿伯戴醫用外科口罩最安全。院方負壓室確認好了沒？準備上救護車！」"
            },
            next: "c6_node3_cabin_airflow"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 3：【實景互動 2】台灣救護車後艙氣流與抽吸濾網（action_sim 連貫圖切換）
    // c6_cabin_airflow_before.jpg → c6_cabin_airflow_after.jpg
    // -----------------------------------------------------------------------
    c6_node3_cabin_airflow: {
      id: "c6_node3_cabin_airflow",
      chapter: "節點 3：後艙氣流與抽吸濾網",
      type: "action_sim",
      scene: "c6_cabin_airflow_before",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "長輩頭朝前艙穩妥上擔架，給氧面罩戴好後氧氣穩在 94%。出發前老顧坐在右側長椅繫妥安全帶，目光掃過整間後艙：「{{playerName}}，這趟是疑似空氣傳播個案，開車前把前後艙隔離、單向氣流跟管路防護一次調好——直接點畫面裡的隔窗、排風、側窗跟壁面抽吸管路！」",
        volunteer: "長輩頭朝前艙上擔架固定完成。老顧授權分工：「{{playerName}}，你坐在前艙與後艙交界幫忙核對——直接點擊畫面裡的前隔板、頂部排風、側窗與壁面抽吸管路，把『由前向後』單向氣流跟濾網防護跟我們一起覆核到位再發車！」"
      },
      actionSim: {
        mode: "before_after",
        beforeSceneKey: "c6_cabin_airflow_before",
        afterSceneKey: "c6_cabin_airflow_after",
        sceneAlt: "台灣 119 救護車後艙出發前尚未切換單向氣流與加裝濾網實景",
        afterAlt: "前後艙隔窗緊閉、車頂排風扇運轉、右側窗微開與壁面抽吸加裝濾網完成實景",
        bannerTitle: "後艙空氣感控實景操作：點擊畫面中需調整的車艙與器材部位",
        doneBanner: "隔窗封閉切外氣、排風微開窗建立由前向後氣流、抽吸濾網全數就位！",
        submitLabel: "確認後艙氣流配置，出發後送 →",
        defaultNoteByRole: {
          emt: "直接點擊前隔板窗、車頂排風口、右側車窗、壁面抽吸瓶、監視器或面罩逐一檢查與調整。",
          volunteer: "獲老顧授權協助覆核後艙感控！點擊畫面中的隔窗、車頂排風、側窗、壁面管路與儀器確認到位。"
        },
        allDoneNote: "前隔窗已關妥並通知駕駛切外氣引入、車頂排風扇與微開側窗帶出由前向後單向氣流，抽吸管路也裝好高效微粒濾網！",
        missNote: "這個位置目前沒有氣流或濾網調整開關，試著檢查前方隔窗、車頂中央排風、右側車窗與左側壁面抽吸瓶。",
        requiredTaskIds: ["divider", "exhaust", "window", "filter"],
        optionalAssistTaskId: "window",
        zones: [
          {
            id: "c6_air_divider",
            taskId: "divider",
            title: "前後艙透明隔板窗",
            isTask: true,
            x: 46, y: 24, w: 17, h: 48,
            doneTag: "隔窗關妥",
            note: "「喀！」已緊閉前後艙隔板窗，並口頭請前艙駕駛把冷氣切為『外氣引入（非室內循環）』，阻絕後艙空氣回流進駕駛座！"
          },
          {
            id: "c6_air_exhaust",
            taskId: "exhaust",
            title: "車頂後艙排風扇",
            isTask: true,
            x: 46, y: 4, w: 14, h: 15,
            doneTag: "排風開啟",
            note: "「嗡——」已將後艙頂部強制排風扇開至最高段，持續把後艙空氣往車外抽出！"
          },
          {
            id: "c6_air_window",
            taskId: "window",
            title: "右側後艙側窗",
            isTask: true,
            x: 82, y: 6, w: 17, h: 53,
            doneTag: "微開對流",
            note: "已將後艙側窗微開通氣縫隙，配合前艙外氣正壓與頂部排風，穩定拉出『由前向後』單向氣流！"
          },
          {
            id: "c6_air_filter",
            taskId: "filter",
            title: "壁掛抽吸瓶與管路",
            isTask: true,
            x: 22, y: 26, w: 11, h: 22,
            doneTag: "加裝濾網",
            note: "已於抽吸管路確實接上白色圓盤高效微粒濾網，並確認非必要不執行容易揚起微粒的霧化或反覆抽痰！"
          },
          {
            id: "c6_air_mask",
            title: "病患口鼻面罩",
            isTask: false,
            x: 34, y: 46, w: 11, h: 13,
            note: "病患頭朝前艙平躺、面罩服貼口鼻遮覆良好，呼吸平順無明顯發紺，持續觀察意識與呼吸費力度。"
          },
          {
            id: "c6_air_monitor",
            title: "左側檯面生理監視器",
            isTask: false,
            x: 12, y: 46, w: 13, h: 19,
            note: "監視器讀數穩定：血氧 94%、心率 104 次／分、血壓 132/82，尚無休克徵象。"
          },
          {
            id: "c6_air_gu",
            title: "老顧安全帶與監看位",
            isTask: false,
            x: 62, y: 29, w: 18, h: 48,
            note: "老顧已繫妥安全帶坐於右側長椅監看病人，隨時等你確認完氣流與管路防護就能通知駕駛發車。"
          }
        ],
        outcomes: {
          emt: {
            perfect: {
              id: "c6_n3_air_perfect",
              label: "完成隔窗封閉切外氣、排風微開窗建立由前向後氣流與抽吸濾網",
              stats: { safety: 14, control: 14, team: 10, stress: -4 },
              ppeOn: ["cabin_airflow"],
              flags: { cabinAirflowGood: true },
              competency: "c6_cabin_airflow",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "隔窗密合、排風扇低鳴、微開側窗帶起清爽的由前向後氣流，壁面抽吸管也穩穩接上高效微粒濾網。\n前艙的郝衝比了個大拇指：「外氣模式切好了！我們穩穩開往急診負壓區！」"
              },
              next: "c6_node4_wheel"
            },
            buddy_assist_time: {
              id: "c6_n3_air_buddy",
              label: "隔窗排風與濾網就位，高默契下老顧順手補開側窗微縫",
              stats: { safety: 8, control: 8, team: 8, stress: 0 },
              ppeOn: ["cabin_airflow"],
              ppeNote: { cabin_airflow: "高默契下老顧補開右側微縫形成完整單向氣流" },
              flags: { cabinAirflowGood: true, buddyAssistAirflow: true, buddyAssistAny: true },
              competency: "c6_cabin_airflow",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "隔窗、排風跟濾網都調好了，發車前老顧順手把右側車窗推開一道小縫：「默契補位！排風開了但側窗全悶死，氣流拉不順——微開一點讓空氣穩穩由前向後排出去，下次記得一起看！」"
              },
              next: "c6_node4_wheel"
            },
            partial: {
              id: "c6_n3_air_partial",
              label: "部分氣流與濾網項目遺漏即發車，途中由老顧緊急介入補齊",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["cabin_airflow"],
              ppeNote: { cabin_airflow: "發車前漏項，由老顧途中補全隔窗／排風／濾網" },
              flags: { infectionShortcut: true },
              mistake: "後艙空氣感控配置不完整（應同時封閉隔窗切前艙外氣、開後艙排風與微開側窗建立由前向後氣流，並於抽吸管加裝高效微粒濾網；手冊 p.123–124；教科書 p.246）。",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "車剛滑出巷口，老顧眉頭一皺立刻接手把沒關緊的隔窗推實、打開排風與側窗微縫並補接壁面濾網：「{{playerName}}，空氣傳播個案上車這四樣缺一不可——隔窗切外氣、排風、微開窗、加濾網，漏一個飛沫就往駕駛座灌！」"
              },
              next: "c6_node4_wheel"
            }
          },
          volunteer: {
            perfect: {
              id: "c6_n3_vol_air_perfect",
              label: "授權下逐項覆核隔窗切外氣、單向氣流與抽吸濾網全數到位",
              stats: { safety: 14, control: 14, team: 12, stress: -4 },
              ppeOn: ["cabin_airflow"],
              flags: { cabinAirflowGood: true },
              competency: "c6_cabin_airflow",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你在授權下逐一覆核前艙切外氣、隔窗緊閉、排風與側窗由前向後氣流，並提醒老顧把抽吸濾網接妥。老顧點頭笑說：「有你在旁做雙眼覆核，發車前一個死角都沒漏！」"
              },
              next: "c6_node4_wheel"
            },
            buddy_assist_time: {
              id: "c6_n3_vol_air_buddy",
              label: "主要感控到位，高默契下老顧順手補開側窗微縫",
              stats: { safety: 8, control: 8, team: 8, stress: 0 },
              ppeOn: ["cabin_airflow"],
              ppeNote: { cabin_airflow: "高默契下老顧補開右側微縫" },
              flags: { cabinAirflowGood: true, buddyAssistAirflow: true, buddyAssistAny: true },
              competency: "c6_cabin_airflow",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧見你把隔窗切外氣、排風跟濾網都盯牢了，順手推開右側小窗縫笑說：「差這一道氣流縫我幫你補上！前後艙由前向後通順了，出發！」"
              },
              next: "c6_node4_wheel"
            },
            partial: {
              id: "c6_n3_vol_air_partial",
              label: "覆核時遺漏部分氣流或濾網配置，由老顧途中補齊",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["cabin_airflow"],
              ppeNote: { cabin_airflow: "發車前覆核漏項，由老顧途中補齊" },
              flags: { infectionShortcut: true },
              mistake: "協助覆核後艙感控時漏檢隔窗切外氣、由前向後排風側窗或抽吸管濾網（手冊 p.123–124；教科書 p.246）。",
              response: {
                speaker: "senior",
                scene: "c6_cabin_airflow_after",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧起步瞬間察覺氣流不順，趕忙請前艙切外氣、推實隔窗並補接抽吸濾網：「協勤覆核時這四處一起看——隔窗、排風、微開窗跟濾網，少掉一個全車人都在吸回流空氣！」"
              },
              next: "c6_node4_wheel"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 4：R1 現代 119 手持無線電 4 頻道突發事件（零劇透）
    // -----------------------------------------------------------------------
    c6_node4_wheel: {
      id: "c6_node4_wheel",
      chapter: "節點 4：119 途中無線電突發插播",
      type: "wheel",
      scene: "c6_cabin_airflow_after",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "none",
      text: "救護車駛過凌晨霧雨朦朧的幹道，距離責任醫院還有六分鐘車程。就在這個節骨眼，胸前無線電突然「滋啦——」爆出一串急促回報與車艙突發狀況……\n點擊掃描鎖定本趟遭遇的突發插播！"
    },

    // --- 突發甲：後艙痰鳴 ---
    c6_eventA_intro: {
      id: "c6_eventA_intro",
      chapter: "突發甲：後艙痰鳴",
      type: "choice",
      isCrisisNode: true,
      scene: "c6_cabin_airflow_after",
      speaker: "partner",
      leftChar: "c6_elder_cough",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "轉過高架匝道後，長輩喉頭突然發出粗重痰鳴、血氧從 94% 滑落到 90%。前艙郝衝在對講機急問：「要靠邊拉開面罩幫他做高壓噴霧稀釋痰液嗎？還是直接反覆大力抽痰？」",
      choices: [
        {
          id: "c6_evA_good",
          label: "婉拒高壓噴霧，請病人輕咳排痰並僅於必要時用已裝濾網的管路短暫抽吸，同步提前報急診接手",
          stats: { safety: 10, control: 10, team: 8, stress: -4 },
          instructorHint: "正解（手冊 p.123–124）：霧化治療與反覆開放抽痰屬高風險產氣溶膠處置（AGP），非必要應避免；確需抽吸必經 HEPA 濾網、縮短暴露並預警急診。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "你穩住節奏：「高壓噴霧會把飛沫微粒打滿整間車廂！先幫阿伯稍微墊高上半身，用裝好濾網的抽吸管輕快吸出口腔積痰，我立刻通報急診負壓區準備接手！」長輩血氧很快回穩至 93%。"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evA_bad",
          label: "立刻拉開面罩接上氧氣霧化杯高流量噴霧濕化痰液，同時把車窗全關緊避免吹風",
          stats: { safety: -12, control: -10, team: -4, stress: 12 },
          flags: { infectionShortcut: true },
          mistake: "於密閉救護車後艙對疑似空氣傳播個案執行高風險產氣溶膠霧化處置又關閉通風窗，大幅拉高車內暴露濃度（手冊 p.123–124）。",
          instructorHint: "錯誤（手冊 p.123–124）：密閉車艙做霧化又關窗會讓高濃度氣溶膠直接瀰漫後艙。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "老顧一把按住霧化杯接頭：「千萬別在密閉車廂亂開霧化！這樣整車都是懸浮微粒！維持通風窗跟高階面罩、只用帶濾網的抽吸管清掉口中積痰，剩下三分鐘就到負壓室了！」"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evA_delay",
          label: "擔心接觸分泌物風險，全程遠離床尾不評估氣道也暫不通知急診，等停進急診室再交給醫師",
          stats: { safety: -4, control: -10, team: -4, stress: 8 },
          flags: { infectionShortcut: true },
          mistake: "因擔心感染而停止氣道觀察與院端預警，可能延誤負壓隔離室準備與氣道惡化接手（手冊 p.85, p.123）。",
          instructorHint: "錯誤：做好密合防護與濾網就是為了能安全照護病人，不可放任血氧下滑又不預警急診。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "老顧立刻靠近評估口咽並用帶濾網管路快速清除積痰：「防護穿好就是要安全救人，不是退到角落不管病人！趕快無線電報給急診負壓室，他們才來得及架好隔離動線。」"
          },
          next: "c6_node5_isbar"
        }
      ]
    },

    // --- 突發乙：隔離衣袖口破口 ---
    c6_eventB_intro: {
      id: "c6_eventB_intro",
      chapter: "突發乙：袖口破口",
      type: "choice",
      isCrisisNode: true,
      scene: "c6_cabin_airflow_after",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      text: "車身壓過路面坑洞微晃，你伸手扶穩擔架護欄時，前臂隔離衣「嘶啦」勾到金屬卡榫撕出一道十公分裂口，裂口邊還沾到了長輩剛咳出的點狀分泌物，距離醫院只剩最後五分鐘。",
      choices: [
        {
          id: "c6_evB_good",
          label: "立刻向老顧口頭告知破口，請夥伴暫代監看，依序脫換備用隔離衣與手套並徹底手部衛生",
          stats: { safety: 12, control: 8, team: 10, stress: -2 },
          instructorHint: "正解（手冊 p.127–130）：防護裝備破損或遭分泌物沾染即失效，須即時告知隊友交接、依序更換新裝備並做手部衛生。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻接手盯緊血氧：「講得好，破口絕不硬撐！」你迅速先脫髒手套與破損隔離衣投入紅袋、徹底清潔雙手與接觸皮膚，再換上車內備用隔離衣與新手套，五分鐘內穩穩守住零破口。"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evB_tape",
          label: "剩五分鐘就進急診不想耽誤病人，先用透氣膠帶把裂口貼起來撐完這趟再處理",
          stats: { safety: -10, control: -6, team: -4, stress: 10 },
          flags: { infectionShortcut: true },
          mistake: "隔離衣勾破且沾染分泌物卻以膠帶修補硬撐，未立即依序更換並清潔手部（手冊 p.127–130）。",
          instructorHint: "錯誤（手冊 p.127–130）：破損隔離衣已失去防滲功能，且徒手拉膠帶極易擴大汙染範圍。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧一把按下你準備撕膠帶的手：「別用膠帶硬貼！分泌物都滲到袖口了，馬上把髒手套跟破衣捲下來丟紅袋、乾洗手清潔，櫃子裡就有備用隔離衣，換好只要三十秒！」"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evB_wipe_only",
          label: "拿乾洗手直接往破口外層噴兩下消毒，順手把袖子往上捲到肘關節避開接觸",
          stats: { safety: -10, control: -8, team: -2, stress: 10 },
          flags: { infectionShortcut: true },
          mistake: "以乾洗手噴灑破損隔離衣並捲袖裸露前臂皮膚，反而讓汙染物沿皮膚擴散（手冊 p.129–130）。",
          instructorHint: "錯誤：乾洗手不可用於消毒破損隔離衣，捲袖更會直接裸露前臂皮膚。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧急忙喊停：「不要捲袖子！捲上去汙染處直接貼在你皮膚上！照順序脫掉換件新的、手部衛生做徹底，我在旁邊顧病人不用你趕。」"
          },
          next: "c6_node5_isbar"
        }
      ]
    },

    // --- 突發丙：親屬攔門想陪乘 ---
    c6_eventC_intro: {
      id: "c6_eventC_intro",
      chapter: "突發丙：親屬攔門",
      type: "choice",
      isCrisisNode: true,
      scene: "c6_cabin_airflow_after",
      speaker: "relative",
      leftChar: "c6_relative_anxious",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "車門正要關上，樓上下來的探視親屬紅著眼眶拉住尾門扶手：「我伯父平常都一個人住，這時候我一定要坐進車廂握著他的手陪他去急診，我剛已經戴口罩了不會礙事！」",
      choices: [
        {
          id: "c6_evC_good",
          label: "同理安撫並堅定婉拒同車，給她醫用口罩與急診位置，請她自行赴院於外圍窗口會合",
          stats: { safety: 12, control: 10, team: 8, stress: -2 },
          instructorHint: "正解（手冊 p.137–139）：密閉救護車後艙對無高階防護親屬風險極高，應溫和堅定婉拒陪乘，提供醫用口罩與院端聯絡窗口。",
          response: {
            speaker: "senior",
            leftChar: "c6_relative_anxious",
            rightChar: "senior_smile",
            activeSide: "right",
            text: "你放軟語氣卻守緊底線：「我們知道妳很擔心阿伯，但後艙空間小、風險高，不能讓妳沒全套防護跟著暴露。這是急診聯絡位置，妳戴好醫用口罩直接過去外圍櫃檯，我們一到就跟護理師報妳到！」親屬聽完點點頭鬆開了手。"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evC_allow_front",
          label: "讓親屬坐到前艙副駕駛座陪送，想說中間隔窗關起來應該就不會吸到後艙空氣",
          stats: { safety: -10, control: -6, team: -4, stress: 10 },
          flags: { infectionShortcut: true },
          mistake: "讓剛與疑似傳染病患密切接觸之親屬進入前艙密閉空間，使前艙駕駛暴露於額外傳染風險（手冊 p.122, p.137）。",
          instructorHint: "錯誤：親屬本身就是密切接觸者，坐進前艙密閉空間會讓未穿隔離衣的駕駛直接暴露。",
          response: {
            speaker: "senior",
            leftChar: "c6_relative_anxious",
            rightChar: "senior_serious",
            activeSide: "right",
            text: "老顧連忙出聲勸阻：「親屬剛在屋裡密切接觸過，坐進前艙會連郝衝一起暴露！溫和跟她說明原因、發片醫用口罩請她搭計程車到急診外圍會合才保護得了大家。」"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evC_allow_rear",
          label: "體恤長輩獨居沒人陪太孤單，讓親屬多戴一層外科口罩坐在尾門邊角落別靠太近",
          stats: { safety: -12, control: -8, team: -4, stress: 12 },
          flags: { infectionShortcut: true },
          mistake: "允許未具空氣級防護的親屬共乘密閉高風險後艙，增加二次暴露與妨礙緊急處置風險（手冊 p.122, p.137）。",
          instructorHint: "錯誤：車尾門正是「由前向後」排氣氣流的匯聚處，讓親屬坐車尾反而吸進最高濃度飛沫。",
          response: {
            speaker: "senior",
            leftChar: "c6_relative_anxious",
            rightChar: "senior_serious",
            activeSide: "right",
            text: "老顧伸手穩穩把尾門關線騰空：「氣流是由前向後排，坐尾門邊吸到最多飛沫！而且急救時沒空間退讓。請她戴好醫用口罩另外趕去急診外圍，才是真的保護她跟阿伯！」"
          },
          next: "c6_node5_isbar"
        }
      ]
    },

    // --- 突發丁：大面積血痰 ---
    c6_eventD_intro: {
      id: "c6_eventD_intro",
      chapter: "突發丁：大面積血痰",
      type: "choice",
      isCrisisNode: true,
      scene: "c6_cabin_airflow_after",
      speaker: "elder",
      leftChar: "c6_elder_cough",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "車進急診前最後一個彎道，長輩一陣猛咳吐出超過十毫升暗紅血痰，濺濕擔架邊緣與後艙地板。眼看兩分鐘就要停車交班，老顧問你：「這攤血汙超過十毫升，等一下清消怎麼標記處理？」",
      choices: [
        {
          id: "c6_evD_good",
          label: "先穩住長輩交班，標記為大面積血汙：清消先以紙巾覆蓋移除有機物，再換高濃度 1 比 10 漂白水濕擦",
          stats: { safety: 12, control: 12, team: 8, stress: -2 },
          flags: { largeBloodMarked: true },
          instructorHint: "正解（教科書 p.247；手冊 p.131）：血體液 ≥10 mL 屬大面積汙染，須先用吸收紙巾覆蓋移除有機物，再以 5000 ppm（1:10）漂白水消毒（一般汙染為 1000 ppm／1:100）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "老顧點頭稱讚：「濃度記得很準！一般表面用千分之一百（1000 ppm），超過十毫升的大面積血汙一定要先用吸收紙巾吸除有機物、再用高濃度五千 ppm（1 比 10）漂白水濕擦，才不會被血塊耗掉殺菌力！」"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evD_low_conc",
          label: "待會統一用一般環境消毒的 1 比 100 稀釋漂白水直接倒上去濕擦，省得配兩桶濃度",
          stats: { safety: -8, control: -10, team: -2, stress: 8 },
          flags: { infectionShortcut: true },
          mistake: "超過 10 mL 之大面積血汙未先清除有機物且僅使用 1000 ppm（1:100）低濃度漂白水，易因有機物耗盡有效氯導致消毒失效（教科書 p.247）。",
          instructorHint: "錯誤（教科書 p.247）：血量 <10 mL 用 1000 ppm；≥10 mL 大面積血汙必先吸除有機物，再改用 5000 ppm（1:10）漂白水。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "老顧搖搖頭糾正：「血塊跟有機物會吃掉漂白水藥效！超過十毫升的大面積血汙，等下一定要先拿吸收紙巾蓋住擦掉有機物，再用五千 ppm（1 比 10）高濃度漂白水濕擦消毒才夠力！」"
          },
          next: "c6_node5_isbar"
        },
        {
          id: "c6_evD_water_hose",
          label: "交班後直接把擔架拉到外面拿高壓水柱大力沖洗地板與擔架，把血痰一次沖進水溝最乾淨",
          stats: { safety: -10, control: -8, team: -2, stress: 10 },
          flags: { infectionShortcut: true },
          mistake: "以高壓水柱直接沖洗傳染性血痰，會激起大量含病原飛沫微粒噴濺到人員與周遭環境（手冊 p.131–132）。",
          instructorHint: "錯誤（手冊 p.131–132）：禁止高壓水柱或噴霧激起血體液氣溶膠，應以吸收紙巾覆蓋清除後再用漂白水濕擦。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c6_elder_cough",
            activeSide: "left",
            text: "老顧趕緊打斷：「高壓水柱一沖，血痰微粒全噴到你臉跟旁邊車道上！記住先紙巾覆蓋移除有機物、再用五千 ppm 漂白水濕擦，絕不噴灑亂沖！」"
          },
          next: "c6_node5_isbar"
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 節點 5：負壓隔離區結構化交班（isbar_order｜院內林芝薇著淺藍綠護師服接手！）
    // -----------------------------------------------------------------------
    c6_node5_isbar: {
      id: "c6_node5_isbar",
      chapter: "節點 5：負壓隔離區結構化交班",
      type: "isbar_order",
      scene: "c4_er_triage_counter",
      speaker: "nurse",
      leftChar: "c3_nurse_hospital",
      rightChar: "c2_er_doctor",
      activeSide: "left",
      dynamicText: {
        emt: "救護車平穩停進隔離通道。院內大夜班值班、穿著淺藍綠護師服的林芝薇與檢傷醫師已穿好隔離裝備在負壓室門口就位。\n林芝薇隔著面罩快步迎上來：「{{playerName}} 辛苦了！我們負壓隔離床位已經淨空，請照標準交班順序一次報給醫師跟我們接手！」",
        volunteer: "院內大夜班值班、穿著淺藍綠護師服的林芝薇與急診醫師已在負壓隔離門口待命。老顧點頭示意你一起對口徑：「{{playerName}}，我主報臨床數值，這組結構化交班順序你一起順過一遍確認零遺漏！」"
      },
      isbarConfig: {
        promptTitle: "依序點選 5 段交班內容，拼成完整院端交班（零字母提示）",
        segments: [
          {
            id: "seg_i",
            stepLabel: "自我介紹與身分（I）",
            text: "我是本轄區救護車組{{playerName}}，送來一位 65 歲疑似空氣傳播感染男性長輩；",
            instructorHint: "I（Introduction）：報明出勤單位身分與病人基本資料（手冊 p.91；教科書 p.351）。"
          },
          {
            id: "seg_s",
            stepLabel: "主要情況與主訴（S）",
            text: "主訴持續劇烈咳嗽伴血絲痰、高燒 38.7°C 且微喘虛弱，意識清醒可對答；",
            instructorHint: "S（Situation）：點明本次送醫主訴與核心臨床表徵（手冊 p.91）。"
          },
          {
            id: "seg_b",
            stepLabel: "病史與接觸背景（B）",
            text: "門外問得已咳超過兩週、夜間盜汗，近月曾與咳嗽住院親友密切接觸，桌上有多包止咳成藥；",
            instructorHint: "B（Background）：補齊病史、發病時間與 TOCC 接觸背景（手冊 p.91, p.137）。"
          },
          {
            id: "seg_a",
            stepLabel: "生命徵象與處置評估（A）",
            text: "目前血氧 94%、心率 104、血壓 132/82，已戴外科口罩遮源頭、全程單向氣流與抽吸濾網防護；",
            instructorHint: "A（Assessment）：報告生命徵象趨勢與已完成之院前感控處置（手冊 p.91–92）。"
          },
          {
            id: "seg_r",
            stepLabel: "交接建議與隔離請求（R）",
            text: "建議直接導入負壓隔離室並評估胸部檢查，探視親屬已戴外科口罩另行赴院於外圍等候。",
            instructorHint: "R（Recommendation）：提出具體隔離動線建議與親屬接觸者提醒（手冊 p.92）。"
          }
        ],
        correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
        onSuccess: {
          stats: { safety: 10, control: 12, team: 12, stress: -4 },
          flags: { isbarSharp: true },
          response: {
            speaker: "nurse",
            leftChar: "c3_nurse_hospital",
            rightChar: "c2_er_doctor",
            activeSide: "left",
            text: "你俐落順完交班：「{{assembled}}」\n檢傷醫師點頭立刻推床進負壓室，林芝薇對你比了個讚：「順序超清楚！接觸史、氣流濾網跟親屬動線一句就講透，我馬上請感控組接手。你們出去清消脫裝備慢慢來，別趕！」"
          },
          next: "c6_node6_decon_bench"
        },
        onWrongOrder: {
          stats: { safety: 2, control: -6, team: 2, stress: 6 },
          flags: { infectionShortcut: true },
          mistake: "急診隔離區交班順序略顯跳躍（應依 I 自我介紹→S 情況→B 背景與接觸史→A 評估處置→R 建議），由老顧現場補述整理（手冊 p.91–92；教科書 p.351）。",
          response: {
            speaker: "senior",
            leftChar: "c3_nurse_hospital",
            rightChar: "senior_calm",
            activeSide: "right",
            text: "老顧在旁順手替你把接觸史與氣流濾網處置重排補述一次，林芝薇與醫師點頭穩穩接進負壓室。\n老顧拍拍你：「凌晨三點半腦袋有點緊，順序跳掉正常——記住照 {{correctOutline}} 依序報，急診接手最快。走，出去推車旁清消！」"
          },
          next: "c6_node6_decon_bench"
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 6：【核心新互動】renderSequenceBenchSim — 急診外脫除 PPE 與後艙清消作業台
    // -----------------------------------------------------------------------
    c6_node6_decon_bench: {
      id: "c6_node6_decon_bench",
      chapter: "節點 6：急診外脫除與漂白水清消",
      type: "sequence_bench",
      scene: "c6_ppe_decon_bench",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "清晨微霧的急診外救護車清消區。救護車雙開尾門已敞開，身旁推車上擺著稀釋漂白水桶、折疊抹布、乾洗手、硬質黃色尖銳物收集盒與紅袋醫療廢棄物桶。\n老顧退開兩步看著你：「{{playerName}}，病人安全交出去了，但最容易中招的是現在！把『後艙清消、通風、尖銳物處理、防護具脫除跟洗手』照正確方法跟順序做完再按確認。」",
        volunteer: "清晨微霧的急診外清消區。老顧一邊看著敞開的車尾與推車一邊授權分工：「{{playerName}}，後艙裡面我跟郝衝會配合你口令一起處理，你來幫大家盯緊這張推車跟車尾的『清消方法、通風、廢棄物歸位、脫除順序跟手部衛生』——直接點畫面物件把安全步驟排妥！」"
      },
      sequenceBench: {
        sceneKey: "c6_ppe_decon_bench",
        sceneAlt: "急診外救護車停放區・敞開雙開尾門與不鏽鋼清消推車實景",
        bannerTitle: "急診外清消與脫除作業台：點擊推車與車尾器材依序執行",
        submitBtnLabel: "完成清消與脫除作業 →",
        defaultNoteByRole: {
          emt: "點選畫面中的漂白水桶、抹布、乾洗手、黃色尖銳物盒、紅袋桶、敞開尾門或氧氣瓶，逐項決定處理方式與先後順序。",
          volunteer: "獲學長授權擔任感控順序監督！逐一點選推車器材與車尾，決定清消、脫除與洗手順序。"
        },
        missNote: "這處車道沒有清消器材，請點擊左下推車上的漂白水、抹布、乾洗手、黃盒、紅袋桶或中央敞開的救護車尾門。",
        requiredStepKeys: ["sharps_drop", "bleach_wipe", "door_vent", "doff_dirty_first", "hand_wash", "doff_mask_last"],
        optionalAssistStepKey: "door_vent",
        hotspots: [
          {
            id: "hs_bleach",
            title: "無廠牌白色稀釋漂白水桶與抹布",
            isKeyObject: true,
            exclusiveAction: true,
            x: 11, y: 61, w: 15, h: 28,
            pillPos: "bottom",
            doneTag: "車廂清消",
            observeNote: "推車上備有稀釋漂白水（一般表面 1000 ppm；大面積血汙 ≥10 mL 另備 5000 ppm）與拋棄式折疊抹布。",
            actions: [
              {
                id: "act_bleach_wipe",
                stepKey: "bleach_wipe",
                shortLabel: "先清有機物再漂白水濕擦",
                label: "先以拋棄式紙巾清除可見有機物，再用抹布沾濕對應濃度稀釋漂白水由乾淨往髒處擦拭",
                feedback: "已先移除有機物並以抹布沾濕稀釋漂白水均勻濕擦擔架、護欄與門把，全程不起噴霧。",
                instructorHint: "正解（手冊 p.131–133；教科書 p.247）：先清潔有機物後消毒、以抹布濕擦禁噴霧（一般 1000 ppm／≥10 mL 血汙 5000 ppm）。"
              },
              {
                id: "act_bleach_spray",
                stepKey: "bleach_spray_trap",
                shortLabel: "裝噴霧瓶大面積噴灑車廂",
                label: "改裝進高壓噴霧瓶朝整個後艙與天花板大面積噴灑，節省逐面擦拭時間",
                isFatal: true,
                fatalBeId: "c6_be3_chlorine_fume",
                feedback: "已改用噴霧瓶朝後艙大量噴灑漂白水霧氣……",
                instructorHint: "致命紅線（手冊 p.131–132）：嚴禁噴灑漂白水霧氣，易吸入刺激呼吸道並激起氣溶膠（BE-3）。"
              },
              {
                id: "act_bleach_mix",
                stepKey: "bleach_mix_trap",
                shortLabel: "漂白水混加酒精或酸性劑",
                label: "把漂白水混加 75% 酒精與強效酸性去汙劑一起擦，雙重殺菌比較安心",
                isFatal: true,
                fatalBeId: "c6_be3_chlorine_fume",
                feedback: "將漂白水與其他藥劑倒入同一盆中混合……",
                instructorHint: "致命紅線（手冊 p.131–132）：漂白水嚴禁與酒精、酸性或氨類清潔劑混用，會產生劇毒刺激氯氣（BE-3）。"
              }
            ]
          },
          {
            id: "hs_sharps",
            title: "硬質黃色尖銳物收集盒",
            isKeyObject: true,
            exclusiveAction: true,
            x: 28, y: 60, w: 8, h: 19,
            pillPos: "above",
            doneTag: "尖銳物盒",
            observeNote: "抗穿刺硬質黃色尖銳物收集盒已打開定位，容量尚低於八分滿。",
            actions: [
              {
                id: "act_sharps_direct",
                stepKey: "sharps_drop",
                shortLabel: "不回套直投尖銳物盒",
                label: "確認留置針與尖銳物絕不回套針蓋，直接單手平穩投入硬質黃色收集盒",
                feedback: "已將所有使用過尖銳物不回套直接投入黃色收集盒，確認未超八分滿。",
                instructorHint: "正解（手冊 p.134）：針頭絕不回套，使用完畢直接投入防穿刺收集盒。"
              },
              {
                id: "act_sharps_recap",
                stepKey: "sharps_recap_trap",
                shortLabel: "先雙手蓋回針套再丟",
                label: "擔心投入盒內時不小心滑手，先用雙手把針蓋穩穩套回去再丟進黃盒",
                isTrap: true,
                trapKey: "recap_needle",
                feedback: "正拿著針蓋準備雙手對準針尖套回……",
                instructorHint: "高風險錯誤（手冊 p.134）：雙手回套針頭是救護人員針扎暴露最主要原因之一，嚴禁回套。"
              }
            ]
          },
          {
            id: "hs_redbag",
            title: "感染性醫療廢棄物紅袋桶（防護具脫除）",
            isKeyObject: true,
            exclusiveAction: false,
            x: 34, y: 65, w: 9, h: 17,
            pillPos: "bottom",
            doneTag: "脫除入袋",
            observeNote: "紅袋醫療廢棄物桶立於推車右側，專供投入脫除後的汙染防護具與擦拭抹布。",
            actions: [
              {
                id: "act_doff_dirty",
                stepKey: "doff_dirty_first",
                shortLabel: "先捲除外層手套與隔離衣",
                label: "先將最髒的外層手套與隔離衣由外向內反捲脫除，雙手不碰外側直接投入紅袋",
                feedback: "已由外向內反捲脫除最髒外層手套與隔離衣投入紅袋，保持內層與皮膚乾淨。",
                instructorHint: "正解前段（手冊 p.127–128 表 7-2）：最髒外層手套與隔離衣必須最先脫除。"
              },
              {
                id: "act_doff_mask_last",
                stepKey: "doff_mask_last",
                shortLabel: "安全處抓帶卸下高階口罩",
                label: "移至遠離車尾的通風安全區，雙手僅抓後方頭帶向前卸下高階口罩投入紅袋",
                feedback: "已移至通風安全處，不碰口罩前面、僅抓頭帶卸除投入紅袋。",
                instructorHint: "正解後段（手冊 p.127–128 表 7-2）：高階口罩必於最後階段且手部衛生後才於安全區卸下（若在脫髒手套／洗手前就先執行將構成自體汙染 BE-2）。"
              },
              {
                id: "act_doff_mask_early",
                stepKey: "doff_mask_early_trap",
                shortLabel: "先直接拉下口罩透氣",
                label: "悶出滿臉汗實在難受，直接戴著手套先拉下高階口罩透口氣再慢慢脫隔離衣",
                isFatal: true,
                fatalBeId: "c6_be2_hand_residue",
                feedback: "直接伸手往臉上把高階口罩拉了下來……",
                instructorHint: "致命紅線（手冊 p.127–128）：未脫髒手套與手部衛生前先觸碰摘除口罩，直接觸發 BE-2《手背的殘留》。"
              }
            ]
          },
          {
            id: "hs_sanitizer",
            title: "乾洗手與手部衛生站",
            isKeyObject: true,
            exclusiveAction: false,
            x: 23, y: 61, w: 5, h: 17,
            doneTag: "洗手",
            observeNote: "推車上備有含酒精乾洗手壓瓶（若雙手有明顯血汙或體液則須改用肥皂與流水洗手）。",
            actions: [
              {
                id: "act_hand_wash",
                stepKey: "hand_wash",
                shortLabel: "內外夾弓大立腕徹底洗手",
                label: "依『內外夾弓大立腕』確實執行手部衛生（脫除步驟間與卸完口罩後皆再次落實）",
                feedback: "已完成完整手部衛生搓洗，指尖、指縫與手腕皆覆蓋到位。",
                instructorHint: "正解（手冊 p.129–130）：脫除隔離衣手套後、卸除高階口罩前，以及全部脫完後均須徹底執行手部衛生。"
              }
            ]
          },
          {
            id: "hs_rear_doors",
            title: "敞開雙開尾門與後艙空間",
            isKeyObject: true,
            exclusiveAction: true,
            x: 39, y: 16, w: 23, h: 52,
            doneTag: "開門通風",
            observeNote: "救護車雙開尾門面向半露天雨霧通風車道，後艙排風系統仍在運作。",
            actions: [
              {
                id: "act_door_vent",
                stepKey: "door_vent",
                shortLabel: "敞開尾門靜置通風換氣",
                label: "確認雙開尾門與側門敞開持續靜置通風換氣（23／46／69 分鐘排除 90%／99%／99.9% 微粒）",
                feedback: "已記錄開始敞門通風時間，確認空氣充分換氣後再接下一趟派遣。",
                instructorHint: "正解（手冊 p.133 表 7-3）：空氣傳播後艙開門被動通風 23 分排 90%、46 分排 99%、69 分排 99.9%。"
              },
              {
                id: "act_door_close_fast",
                stepKey: "door_close_trap",
                shortLabel: "擦完立刻關門回隊待命",
                label: "擔心雨霧飄進車廂弄濕擔架墊，一擦完立刻把雙開尾門關緊馬上報回隊待命",
                isTrap: true,
                trapKey: "no_ventilation",
                feedback: "剛擦完車廂就直接把雙開尾門關了起來……",
                instructorHint: "錯誤（手冊 p.133 表 7-3）：擦拭只能處理物體表面，空氣中懸浮微粒須仰賴開門靜置足夠換氣時間排出。"
              }
            ]
          },
          {
            id: "hs_o2_tank",
            title: "車尾左側綠肩氧氣鋼瓶",
            isKeyObject: false,
            x: 39, y: 45, w: 5, h: 19,
            observeNote: "車載大氧瓶主閥已關閉且殘壓充足，外瓶身無血痰噴濺，待清消通風完畢再一併複核點檢表即可。",
            actions: []
          },
          {
            id: "hs_er_entry",
            title: "右側急診室自動門入口",
            isKeyObject: false,
            x: 86, y: 24, w: 14, h: 60,
            observeNote: "急診室出入口保持通暢；脫除汙染防護具前切勿穿著髒隔離衣或手套走回院內乾淨區域。",
            actions: []
          }
        ],
        // 自訂評量規則（由 engine.js 呼叫 sequenceBench.evaluate）
        evaluate: function (res, ctx) {
          const steps = Array.isArray(res.steps) ? res.steps : [];
          const keys = steps.map((s) => s.stepKey);
          const keySet = new Set(keys);

          // 1) 致命陷阱優先檢查（高默契絕不護航）
          const fatalStep = steps.find((s) => s.isFatal && s.fatalBeId);
          if (fatalStep) {
            return fatalStep.fatalBeId === "c6_be3_chlorine_fume" ? "be_chlorine" : "be_residue";
          }

          // 2) 脫除順序硬檢核：若「卸除高階口罩」早於「先脫最髒外層手套與隔離衣」或未先「洗手」→ BE-2！
          const idxDirty = keys.indexOf("doff_dirty_first");
          const idxWash = keys.indexOf("hand_wash");
          const idxMask = keys.indexOf("doff_mask_last");
          if (idxMask !== -1) {
            if (idxDirty === -1 || idxMask < idxDirty) {
              return "be_residue";
            }
            if (idxWash === -1 || idxMask < idxWash) {
              return "be_residue";
            }
          }

          // 3) 檢查有無其他非致命陷阱（回套針頭／擦完關門不通風）
          const hasNonFatalTrap = steps.some((s) => s.isTrap);
          const req = ["sharps_drop", "bleach_wipe", "door_vent", "doff_dirty_first", "hand_wash", "doff_mask_last"];
          const missing = req.filter((k) => !keySet.has(k));

          if (!hasNonFatalTrap && missing.length === 0) {
            return "perfect";
          }
          // 高默契補位：僅缺「記錄開門通風時間」1 項且團隊協作 >= 75
          if (
            !hasNonFatalTrap &&
            missing.length === 1 &&
            missing[0] === "door_vent" &&
            (ctx.team || 0) >= 75
          ) {
            return "buddy_assist_vent";
          }
          return "partial";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c6_n6_perfect",
              label: "依序完成尖銳物不回套、漂白水濕擦、開門通風、先脫外層洗手再卸口罩",
              stats: { safety: 16, control: 14, team: 10, stress: -4 },
              ppeOn: ["doff_decon"],
              flags: { deconPerfect: true },
              competency: "c6_doff_decon",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你俐落照順序把最髒外層捲入紅袋、徹底搓手、移到通風安全處才抓頭帶卸下高階口罩再洗一次手，車尾也記好通風時間。老顧點點頭：「這套脫除跟清消動作標準得像教學帶！」\n——話音還沒落，車尾內側突然傳來郝衝倒抽一口氣的悶響：「嘶——糟糕！」"
              },
              next: "c6_node7_needle_crisis"
            },
            buddy_assist_vent: {
              id: "c6_n6_buddy",
              label: "脫除洗手與濕擦皆到位，高默契下老顧補記開門通風換氣時間",
              stats: { safety: 10, control: 8, team: 10, stress: 0 },
              ppeOn: ["doff_decon"],
              ppeNote: { doff_decon: "高默契下老顧補記開門通風 23/46/69 分時間" },
              flags: { deconPerfect: true, buddyAssistVent: true, buddyAssistAny: true },
              competency: "c6_doff_decon",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧看你脫裝備跟漂白水濕擦都零破口，順手在手機記下通風時間笑說：「默契補位！尾門別急著關，開門通風二十三到六十九分鐘排微粒我幫你計時了！」\n——就在轉身收推車那秒，車尾突然傳來郝衝低呼一聲：「嘶——完蛋！」"
              },
              next: "c6_node7_needle_crisis"
            },
            partial: {
              id: "c6_n6_partial",
              label: "清消或脫除步驟尚有遺漏或瑕疵，由老顧當場點破補齊",
              stats: { safety: -10, control: -8, team: -2, stress: 10 },
              ppeOn: ["doff_decon"],
              ppeNote: { doff_decon: "經老顧現場點破補齊缺漏步驟" },
              flags: { infectionShortcut: true },
              mistake: "急診外清消與脫除作業有缺漏或誤動作（須完整落實：尖銳物不回套直入黃盒、先清有機物再漂白水濕擦、開門通風 23/46/69 分、先捲除外層手套隔離衣→手部衛生→最後安全區才卸高階口罩；手冊 p.127–134）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧當場喊停並帶你把漏掉的洗手、通風時間與不回套原則一次補齊：「剛跑完這趟大家手都痠，但漏一個環節就等於把病菌帶回分隊車庫！」\n——正要把最後一片抹布丟進紅袋時，車尾邊的郝衝突然整個人一僵，倒抽一口氣：「嘶——慘了！」"
              },
              next: "c6_node7_needle_crisis"
            },
            be_residue: {
              id: "c6_n6_be_residue",
              label: "未先脫除髒手套與洗手便觸碰卸除高階口罩",
              stats: { safety: -60, control: -20, stress: 22 },
              triggerBE: "c6_be2_hand_residue",
              mistake: "顛倒防護具脫除順序，在未脫外層手套或未執行手部衛生前即觸碰摘下高階口罩，導致臉部與黏膜自體汙染（手冊 p.127–128 表 7-2）。"
            },
            be_chlorine: {
              id: "c6_n6_be_chlorine",
              label: "以噴霧方式噴灑漂白水或將漂白水混加酒精／酸性清潔劑",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c6_be3_chlorine_fume",
              mistake: "於密閉車廂噴灑漂白水霧氣或與酒精／酸類清潔劑混用，產生刺鼻氯氣灼傷呼吸道（手冊 p.131–133）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c6_n6_vol_perfect",
              label: "授權監督下全程守住尖銳物不回套、漂白水濕擦、開門通風與正確脫除洗手順序",
              stats: { safety: 16, control: 14, team: 12, stress: -4 },
              ppeOn: ["doff_decon"],
              flags: { deconPerfect: true },
              competency: "c6_doff_decon",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你站在推車外圍一步步盯著順序，先清有機物濕擦、記通風時間，再確認先脫髒手套隔離衣、洗手、最後移到通風安全區才摘口罩。老顧大讚：「你這個感控安全官比表單還準！」\n——話還沒說完，車尾角落的郝衝突然臉色一白：「嘶——完蛋！」"
              },
              next: "c6_node7_needle_crisis"
            },
            buddy_assist_vent: {
              id: "c6_n6_vol_buddy",
              label: "脫除與濕擦全到位，高默契下老顧補記開門通風時間",
              stats: { safety: 10, control: 8, team: 10, stress: 0 },
              ppeOn: ["doff_decon"],
              ppeNote: { doff_decon: "高默契下老顧補記開門通風時間" },
              flags: { deconPerfect: true, buddyAssistVent: true, buddyAssistAny: true },
              competency: "c6_doff_decon",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧讚許點頭並按亮手機碼錶：「脫裝備跟濕擦全部滿分！敞開尾門通風二十三到六十九分鐘我幫你記上時間了！」\n——就在此刻，後方整理空針的郝衝突然低叫一聲：「嘶——完蛋！」"
              },
              next: "c6_node7_needle_crisis"
            },
            partial: {
              id: "c6_n6_vol_partial",
              label: "監督流程仍有缺漏，由老顧當場點破補齊",
              stats: { safety: -10, control: -8, team: -2, stress: 10 },
              ppeOn: ["doff_decon"],
              ppeNote: { doff_decon: "經老顧現場點破補齊缺漏步驟" },
              flags: { infectionShortcut: true },
              mistake: "協助監督清消與脫除流程時有缺漏或誤動作（須完整落實尖銳物不回套、漂白水濕擦、開門通風與表 7-2 脫除洗手順序；手冊 p.127–134）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧立即補齊遺漏的通風與洗手步驟：「感控這關靠大家互相拉一把，一個小步驟沒做到位就可能把風險帶回家。」\n——才剛說完，一旁收空針的郝衝猛地縮手低喊：「嘶——慘了！」"
              },
              next: "c6_node7_needle_crisis"
            },
            be_residue: {
              id: "c6_n6_vol_be_residue",
              label: "未先脫髒手套與手部衛生便先觸碰卸除口罩",
              stats: { safety: -60, control: -20, stress: 22 },
              triggerBE: "c6_be2_hand_residue",
              mistake: "未先脫除汙染手套與手部衛生即拉下口罩透氣，造成口鼻臉部自體汙染（手冊 p.127–128）。"
            },
            be_chlorine: {
              id: "c6_n6_vol_be_chlorine",
              label: "誤將漂白水噴灑或混加酒精／酸性清潔劑",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c6_be3_chlorine_fume",
              mistake: "以噴霧噴灑漂白水或與其他藥劑混合產生刺鼻氯氣（手冊 p.131–133）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 7：【後半高壓反轉】renderSequenceBenchSim — 郝衝針扎暴觸急停與急診水槽處置
    // -----------------------------------------------------------------------
    c6_node7_needle_crisis: {
      id: "c6_node7_needle_crisis",
      chapter: "節點 7：針扎暴觸急停與沖洗通報",
      type: "sequence_bench",
      isCrisisNode: true,
      scene: "c6_er_wash_sink",
      stageMood: "er",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "c3_nurse_hospital",
      activeSide: "left",
      dynamicText: {
        emt: "剛清消收尾時，急著回隊趕下趟的郝衝竟順手徒手回套留置針——「噗！」針尖瞬間刺穿手套扎進他左手食指，滲出一顆血珠！\n郝衝臉色刷白、本能舉起另一手就要死命往傷口擠血：「靠！我趕快把髒血擠出來、貼塊敷料就好，別跟醫院講免得害大家卡勤務……」你立刻把人拉到急診水槽前——直接點擊畫面物件按正確順序接手處置！",
        volunteer: "郝衝搶快回套空針竟扎穿手套刺進食指！他慌張舉手就要用力擠血：「沒事沒事！我把血擠掉貼片敷料回隊上再觀察，別麻煩芝薇跟急診啦！」\n老顧大喝一聲「手放下！」，立刻拉著你們衝進急診清潔水槽：「{{playerName}}，我馬上連絡分隊主管與記錄來源床號，你幫我拉住郝衝盯緊水槽前每一個處置與呼叫林芝薇——直接點畫面物件按順序做！」"
      },
      sequenceBench: {
        sceneKey: "c6_er_wash_sink",
        sceneAlt: "急診室不鏽鋼清洗水槽・流動清水與肥皂液沖洗雙手第一人稱近景",
        bannerTitle: "針扎暴觸緊急水槽作業台：點擊畫面物件依序執行正確處置",
        submitBtnLabel: "完成針扎緊急處置與通報 →",
        defaultNoteByRole: {
          emt: "郝衝還在發抖想自己擠血了事——點選雙手傷口、白色肥皂液壓瓶、流水龍頭、敷料托盤、擦手紙盒與左上急診室門，依序執行正確處置。",
          volunteer: "立刻拉住慌張的郝衝！點選雙手傷口、肥皂壓瓶、水龍頭、無菌敷料、擦手紙與左上急診門，陪他走完正確處置並呼叫急診。"
        },
        missNote: "請點擊水槽內的雙手傷口、白色肥皂壓瓶、水龍頭、右側無菌敷料托盤或左上急診室通道門。",
        requiredStepKeys: ["stop_squeeze", "soap_water_wash", "clean_dress", "er_report_pep"],
        hotspots: [
          {
            id: "hs_hands",
            title: "遭針頭刺傷的左手食指與雙手",
            isKeyObject: true,
            exclusiveAction: true,
            x: 37, y: 46, w: 26, h: 36,
            doneTag: "停止擠壓",
            observeNote: "左手食指指腹可見微小針孔滲出血珠，郝衝原本正要從指根用力往傷口擠壓。",
            actions: [
              {
                id: "act_no_squeeze",
                stepKey: "stop_squeeze",
                shortLabel: "立即制止擠壓、自然滲出",
                label: "立刻喝止雙手擠壓傷口，讓微血管血液自然流出、避免組織受壓加速病原吸收",
                feedback: "你穩住郝衝雙手：「絕不能擠！越擠越容易把病原推進微血管裡，立刻放水流沖！」",
                instructorHint: "正解（手冊 p.135；教科書 p.248）：針扎傷口嚴禁擠壓，應讓血液自然流出後立即沖洗。"
              },
              {
                id: "act_do_squeeze",
                stepKey: "squeeze_trap",
                shortLabel: "從指根用力擠出毒血",
                label: "從指根用力反覆往指尖把針孔裡的血全部擠出來，先把可能的髒血排空",
                isFatal: true,
                fatalBeId: "c6_be4_squeeze_needle",
                feedback: "用力擠壓針扎傷口周圍組織……",
                instructorHint: "致命紅線（手冊 p.135）：擠壓會造成微血管損傷並促進病原吸收擴散，觸發 BE-4《擠出的遺憾》。"
              }
            ]
          },
          {
            id: "hs_soap",
            title: "白色溫和肥皂液壓瓶",
            isKeyObject: true,
            exclusiveAction: true,
            x: 41, y: 12, w: 8, h: 28,
            doneTag: "肥皂沖洗",
            observeNote: "水槽後方固定著溫和無刺激洗手乳壓瓶，搭配上方感應式流動清水使用。",
            actions: [
              {
                id: "act_soap_wash",
                stepKey: "soap_water_wash",
                shortLabel: "溫和肥皂配大量流動清水沖洗",
                label: "按壓溫和肥皂液並於大量流動清水下持續輕柔沖洗傷口數分鐘",
                feedback: "以溫和肥皂與充足流動清水徹底沖洗針扎處，不使用強刺激性漂白水或酒精灌洗傷口。",
                instructorHint: "正解（手冊 p.135；教科書 p.248）：以溫和肥皂與大量流動清水徹底沖洗傷口。"
              }
            ]
          },
          {
            id: "hs_faucet",
            title: "中央水龍頭與流動清水",
            isKeyObject: true,
            exclusiveAction: true,
            x: 48, y: 12, w: 18, h: 44,
            doneTag: "流水沖洗",
            observeNote: "清澈穩定水流持續沖過水槽，配合溫和肥皂液可有效稀釋帶走表層體液。",
            actions: [
              {
                id: "act_faucet_wash",
                stepKey: "soap_water_wash",
                shortLabel: "溫和肥皂配大量流動清水沖洗",
                label: "配合溫和肥皂液在大量流動清水下持續沖洗傷口，不拿濃漂白水硬灌",
                feedback: "已用流動清水搭配溫和肥皂液充分沖洗針扎處。",
                instructorHint: "正解（手冊 p.135）：與肥皂壓瓶同屬『肥皂與大量流水沖洗』必要步驟。"
              }
            ]
          },
          {
            id: "hs_gauze",
            title: "右檯面無菌紗布敷料托盤",
            isKeyObject: true,
            exclusiveAction: true,
            x: 66, y: 39, w: 20, h: 20,
            doneTag: "敷料保護",
            observeNote: "不鏽鋼托盤上擺著未開封無菌紗布包與透氣敷料。",
            actions: [
              {
                id: "act_clean_dress",
                stepKey: "clean_dress",
                shortLabel: "沖洗後以乾淨敷料覆蓋保護",
                label: "沖洗吸乾後以無菌乾淨敷料覆蓋保護傷口，隨即進入急診掛號評估",
                feedback: "已以乾淨敷料包覆保護針扎處，準備立即啟動急診評估與通報流程。",
                instructorHint: "正解（手冊 p.135）：沖洗完畢後妥善包紮保護傷口並進入就醫與通報程序。"
              },
              {
                id: "act_hide_bandaid",
                stepKey: "hide_bandaid_trap",
                shortLabel: "貼片敷料先回隊自己觀察",
                label: "貼上敷料止血就先回分隊補寫紀錄自己觀察，下週有空再去門診抽血就好",
                isFatal: true,
                fatalBeId: "c6_be4_squeeze_needle",
                feedback: "決定只貼敷料不當場通報急診……",
                instructorHint: "致命紅線（手冊 p.135–136；教科書 p.70–71, p.248）：延誤同院來源評估、24 小時通報與 24–36 小時 PEP 黃金時限，觸發 BE-4《擠出的遺憾》。"
              }
            ]
          },
          {
            id: "hs_er_door",
            title: "左上角急診室通道門（林芝薇與檢傷醫）",
            isKeyObject: true,
            exclusiveAction: true,
            x: 9, y: 0, w: 18, h: 38,
            doneTag: "啟動通報投藥",
            observeNote: "推開通道門就是剛接手長輩的急診室，院內值班著淺藍綠護師服的林芝薇與檢傷醫師皆在崗位上。",
            actions: [
              {
                id: "act_er_report",
                stepKey: "er_report_pep",
                shortLabel: "通報院方來源檢驗與預防性投藥",
                label: "立刻呼叫林芝薇與檢傷醫師啟動來源病人檢驗評估、24 小時內通報單位（一週內送衛生局）與預防性投藥評估",
                feedback: "林芝薇立刻接應帶郝衝進評估室，依程序啟動同院來源檢驗、法定通報與預防性投藥黃金窗口評估！",
                instructorHint: "正解（手冊 p.135–136；教科書 p.70–71, p.248）：依《緊救法》第 19 條第 3 項與《HIV 條例》第 15 條之 1，把握 24–36h PEP、24h HBV HBIG 與 24h 通報單位／1 週送衛生局。"
              }
            ]
          },
          {
            id: "hs_towel",
            title: "右側不鏽鋼擦手紙盒",
            isKeyObject: false,
            x: 68, y: 4, w: 22, h: 30,
            observeNote: "抽取式拋棄式擦手紙，沖洗完成後可輕拍吸乾周圍水分，避免用力來回摩擦破口。",
            actions: []
          }
        ],
        evaluate: function (res) {
          const steps = Array.isArray(res.steps) ? res.steps : [];
          const keys = steps.map((s) => s.stepKey);
          const keySet = new Set(keys);

          const fatalStep = steps.find((s) => s.isFatal && s.fatalBeId);
          if (fatalStep) return "be_needle";

          // 若完全沒做急診通報與評估（放任私了）→ BE-4
          if (!keySet.has("er_report_pep")) {
            return "be_needle";
          }

          const req = ["stop_squeeze", "soap_water_wash", "clean_dress", "er_report_pep"];
          const missing = req.filter((k) => !keySet.has(k));

          // 順序檢查：沖洗應在包覆敷料與進急診前完成
          const idxWash = keys.indexOf("soap_water_wash");
          const idxDress = keys.indexOf("clean_dress");
          const orderOk = idxWash !== -1 && (idxDress === -1 || idxWash < idxDress);

          if (missing.length === 0 && orderOk) {
            return "perfect";
          }
          return "partial";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c6_n7_perfect",
              label: "制止擠壓、肥皂流動清水沖洗、乾淨敷料保護並於院內啟動通報與投藥評估",
              stats: { safety: 16, control: 14, team: 16, stress: -10 },
              ppeOn: ["needle_protocol"],
              flags: { needleSafe: true },
              competency: "c6_needle_pep",
              response: {
                speaker: "nurse",
                scene: "c4_er_triage_counter",
                leftChar: "c3_nurse_hospital",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "身穿淺藍綠護師服的林芝薇快步接過郝衝：「處理得超標準——沒亂擠、用肥皂流水沖夠了、也馬上衝進來！」\n檢傷醫師立刻依法啟動同院來源檢驗與 24 至 36 小時預防性投藥評估，老顧同步完成 24 小時單位通報並記下一週內函送衛生局時限。郝衝吞下第一顆藥、肩膀終於鬆了下來：「謝啦……剛剛要是自己亂擠吞下去，我肯定整個月睡不著。」"
              },
              next: "ending_evaluation"
            },
            partial: {
              id: "c6_n7_partial",
              label: "啟動急診通報評估，但水槽前沖洗或順序尚有缺漏由林芝薇即時補齊",
              stats: { safety: 2, control: -4, team: 6, stress: 2 },
              ppeOn: ["needle_protocol"],
              ppeNote: { needle_protocol: "已啟動急診通報與投藥評估，沖洗與包覆細步由院內補齊" },
              flags: { needleSafe: true, infectionShortcut: true },
              mistake: "針扎緊急處置有啟動急診通報，但水槽前『制止擠壓 → 肥皂與大量流動清水沖洗 → 乾淨敷料保護 → 啟動通報與投藥評估』步驟或順序不完整（手冊 p.135–136；教科書 p.248）。",
              response: {
                speaker: "nurse",
                scene: "c4_er_triage_counter",
                leftChar: "c3_nurse_hospital",
                rightChar: "senior_calm",
                activeSide: "left",
                text: "值班的林芝薇接手帶郝衝補做一次完整溫和肥皂流水沖洗再貼上無菌敷料：「還好你們有第一時間衝進急診沒私了！記得順序一定是先停手別擠、肥皂流水沖足、乾淨覆蓋再立刻啟動通報跟投藥評估。」老顧在旁同步完成了法定通報登錄。"
              },
              next: "ending_evaluation"
            },
            be_needle: {
              id: "c6_n7_be",
              label: "放任擠壓傷口或未於急診啟動通報與預防性投藥評估",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c6_be4_squeeze_needle",
              mistake: "發生針扎暴觸後擠壓傷口或未即時啟動同院來源檢驗、24 小時法定通報與預防性投藥評估（手冊 p.135–136；教科書 p.70–71, p.248）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c6_n7_vol_perfect",
              label: "果斷拉住郝衝制止擠壓、陪做肥皂流水沖洗敷料保護並第一時間呼叫林芝薇啟動通報",
              stats: { safety: 16, control: 14, team: 16, stress: -10 },
              ppeOn: ["needle_protocol"],
              flags: { needleSafe: true },
              competency: "c6_needle_pep",
              response: {
                speaker: "nurse",
                scene: "c4_er_triage_counter",
                leftChar: "c3_nurse_hospital",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "你死死按住郝衝想亂擠的手、陪他在水槽下用溫和肥皂和大量流動清水徹底沖洗、蓋上乾淨敷料，推開急診門第一時間把院內值班著淺藍綠護師服的林芝薇叫出來！\n老顧趕來完成 24 小時單位通報與一週內送衛生局登錄，拍拍你肩膀：「今天最關鍵的那聲『別擠、馬上報』是你喊的——這就是團隊守望！」"
              },
              next: "ending_evaluation"
            },
            partial: {
              id: "c6_n7_vol_partial",
              label: "即時呼叫急診啟動通報，但水槽前沖洗或順序尚有缺漏由院內補齊",
              stats: { safety: 2, control: -4, team: 6, stress: 2 },
              ppeOn: ["needle_protocol"],
              ppeNote: { needle_protocol: "已及時通報急診，水槽前處置細步由林芝薇補齊" },
              flags: { needleSafe: true, infectionShortcut: true },
              mistake: "針扎暴觸有即時通報急診，但水槽前『制止擠壓 → 肥皂與流動清水沖洗 → 乾淨敷料保護』步驟或順序不完整（手冊 p.135–136）。",
              response: {
                speaker: "nurse",
                scene: "c4_er_triage_counter",
                leftChar: "c3_nurse_hospital",
                rightChar: "senior_calm",
                activeSide: "left",
                text: "值班的林芝薇趕來拉著郝衝把溫和肥皂流水沖洗補做完整並貼上乾淨敷料：「幸好你有立刻推門叫我，沒讓他回隊私了！下回記住順序：先制止擠壓、肥皂流水沖洗、乾淨包覆再通報評估。」"
              },
              next: "ending_evaluation"
            },
            be_needle: {
              id: "c6_n7_vol_be",
              label: "放任擠壓傷口或同意貼敷料回隊私了未通報急診",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c6_be4_squeeze_needle",
              mistake: "未制止針扎擠壓傷口或未即時呼叫急診啟動來源檢驗與預防性投藥評估（手冊 p.135–136；教科書 p.70–71, p.248）。"
            }
          }
        }
      }
    }
  }
};
