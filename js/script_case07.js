/**
 * 活著返隊｜All Buddies Come Back Home! — 第七卷劇本：《喘息之間：翻開的那一頁》
 * =========================================================================
 * 【設計基準與官方教材／工具依據（全數實查確認，零推測）】
 * 1. 案件主軸（倒敘緊繃切入 × 隨身藥物使用手冊攔錯藥 × 兩次挑戰老顧 × 幾近錯誤復盤）：
 *    午後 14:35 悶熱社區卡拉 OK 廳，72 歲長輩唱到一半突感極度喘不過氣、端坐冒冷汗。
 *    家屬焦急狂喊「他有氣喘老毛病快噴擴張劑」；連跑多趟又掛心石頭學長膝蓋回診的老顧（EMT-P）
 *    出現罕見定錨偏誤，準備給予【綠籤 #3 Salbutamol 支氣管擴張霧化液】，依分隊規矩把
 *    《分隊隨身藥物使用手冊》交給主角雙重核對。
 *    - 攜帶氧瓶殘壓抓漏：前班只打勾未實測致攜帶氧瓶僅剩 400 psi（係數 0.18、保留殘壓 200 psi，
 *      高流量 15 L/min 僅撐約 2.4 分鐘），必須立即切換車載大氧瓶（係數 0.68、保留殘壓 500 psi）。
 *    - 實機翻冊攔錯藥：主角點查後艙實景線索（粉紅泡沫痰、雙肺濕囉音、下肢水腫、BP 188/106、
 *      HR 96〔刻意設 <100 以與教科書 p.232 條件零衝突〕、SpO2 86%、心房顫動服抗凝血劑），
 *      於藥物手冊【綠籤 #3】正面第 3 步紅框抓出禁忌「心因性呼吸窘迫不得給藥」，
 *      對資深老顧發動口語白話「兩次挑戰」，再切至【紅籤 #4 硝化甘油舌下錠 NTG】完整走完
 *      正面 1–4（確認 TP/TPS、棕色玻璃瓶、急性肺水腫適應症、問清五大禁忌）並實際翻至背面 5–8
 *      （未逾自服 3 顆上限、開瓶 6 個月內效期、舌下勿吞每 5 分重評），由老顧正確給藥。
 *    - 無線電 4 頻道延伸手冊全色籤：甲〈鋁箔錠〉紅 #1 阿斯匹靈抗凝血禁忌；乙〈深棕安瓿〉
 *      辨識黑 #1（OHCA IV 1mg）vs 綠 #5（過敏性休克 IM 0.5mg）；丙〈嘴角垂了半邊〉先測血糖
 *      排除偽中風（綠 #1 D50W）；丁〈滿床轉診〉12 導程缺血鎖定心導管責任醫院（呼應紅 #3）。
 *    - 黃昏車庫非懲罰幾近錯誤通報：落實海因里希 1:300 法則與公正文化復盤三問。
 * 2. 官方教材依據：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.2（p.25, 27, 31–33 兩次挑戰、CUS、公正文化、定錨偏誤）、
 *      Ch.5（p.85–91 惡化徵象、12 導程、三讀五對圖 5-2、閉圈溝通、高警訊十倍濃度差；p.94–99 抗凝血劑、
 *      最初／最差／目前趨勢、海因里希 1:300 幾近錯誤非懲罰通報與復盤三問）、
 *      Ch.12 案例三（p.226–227 肺水腫誤定錨氣喘＋氧瓶耗盡）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.7（p.225–226 喘鳴 vs 哮鳴、攜帶氧瓶 0.18/200psi 與車載 0.68/500psi；p.228–229 過敏休克；
 *      p.230–233 胸痛 12 導程、心導管 <90 分、自備 NTG 禁忌；p.239–240 低血糖偽中風）、
 *      Ch.12（p.351 ISBAR）、Ch.17（p.445–446 團隊挑戰溝通）。
 *    - 《分隊隨身藥物使用手冊》（去品牌數位化全 18 藥，修正原冊 p.19/p.20 DAI 用途標示對調）。
 */
window.CASE_07 = {
  id: "case07_breath_page",
  volumeTag: "第七卷",
  shortTitle: "喘息之間",
  themeBadge: "午後呼吸困難",
  title: "第七卷・喘息之間：翻開的那一頁",
  subtitle: "午後社區活動中心急喘長輩・氧瓶殘壓與藥物手冊雙重核對",
  summary: "午後 14:35 悶熱社區卡拉 OK 廳，七十二歲長輩唱到一半突感極度喘不過氣、端坐冒冷汗，家屬急忙揮著藥袋喊著老毛病發作要救護員趕快噴藥……",
  ppePanelLabel: "給藥核對與安全紀錄（點擊看說明）",
  ppeSectionTitle: "給藥核對與安全紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c7_end_manual_dusk",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 人腦會卡死，靠的是旁邊敢翻冊喊停的那雙眼睛",
  startNode: "c7_node1_flash_open",
  wheelNodeId: "c7_node5_wheel",
  stationTrackNodes: ["c7_node7_nearmiss_desk"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 28 },
  initialFlags: {
    noAnchorEarly: false,
    o2SwitchedBig: false,
    drugManualCaught: false,
    drugBackFlipped: false,
    twoChallengeDone: false,
    trendIsbarSharp: false,
    nearmissReported: false,
    buddyAssistO2: false,
    drugShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "給藥核對",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "o2_calc",
      name: "氧瓶殘壓換算與車裝切換",
      shortName: "氧瓶換算",
      tier: "standard",
      icon: "oxygen",
      desc: "攜帶式氧氣鋼瓶係數 0.18、保留殘壓 200 psi（400 psi 以 15 L/min 僅撐約 2.4 分鐘），上車即應切換車載大氧瓶（係數 0.68、保留 500 psi）並充飽面罩儲氣袋（教科書 p.226；手冊 p.226）。"
    },
    {
      id: "drug_flipbook",
      name: "隨身藥物手冊正反八步核對",
      shortName: "手冊核對",
      tier: "highrisk",
      icon: "medical",
      desc: "依四色頁籤走完正面 1–4（權限、外觀、大紅框禁忌）並確實翻至背面 5–8（使用時機、再核禁忌、劑量上限、開瓶 6 個月效期），即時攔停禁忌藥物並導回正確處置（手冊 p.88–90；隨身藥物手冊 p.2, 6, 14）。"
    },
    {
      id: "two_challenge",
      name: "跨階級兩次挑戰與閉圈確認",
      shortName: "兩次挑戰",
      tier: "standard",
      icon: "shield",
      desc: "察覺資深人員因疲憊或家屬誤導陷入定錨偏誤時，以尊重且具體的臨床證據發起兩次挑戰喊停，共同重聽評估並閉圈覆誦確認（手冊 p.25, 27, 31–33；教科書 p.445–446）。"
    },
    {
      id: "nearmiss_just",
      name: "非懲罰幾近錯誤通報與復盤",
      shortName: "幾近通報",
      tier: "standard",
      icon: "airway",
      desc: "依海因里希 1:300 法則與公正文化精神，如實填報非懲罰幾近錯誤通報表並落實復盤三問，把個人驚險轉化為全分隊的系統防呆（手冊 p.31–33, p.96–99）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 2 章（p.25, 27, 31–33 兩次挑戰、CUS、公正文化、定錨偏誤）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 5 章（p.85–99 惡化徵象、12 導程、三讀五對、高警訊藥物、幾近錯誤與復盤三問）及第 12 章案例三（p.226–227）",
    "參考教科書：第 7 章（p.225–226 氧瓶殘壓換算、p.228–233 過敏休克與胸痛 NTG、p.239–240 低血糖偽中風）、第 12 章（p.351 ISBAR）、第 17 章（p.445–446）",
    "《分隊隨身藥物使用手冊》全 18 藥四色頁籤正反 8 步驟（紅 #1/#3/#4、黑 #1、綠 #1/#3/#5）"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_serious" },
    partner: { id: "partner", name: "郝衝", title: "同梯警消 EMT（駕駛與支援）", defaultSprite: "partner_eager" },
    nurse: { id: "nurse", name: "林芝薇", title: "救護志工（排休便服＋反光背心）", defaultSprite: "c3_nurse_vest" },
    elder: { id: "elder", name: "72 歲長輩", title: "社區長輩・急性喘促端坐冒冷汗", defaultSprite: "c7_elder_dyspnea" },
    family: { id: "family", name: "焦急家屬", title: "長輩的兒子", defaultSprite: "c7_family_urgent" },
    doctor: { id: "doctor", name: "急診檢傷醫師", title: "責任醫院急診部", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣與醫療指導無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・雙重核對",
      summary: "擔任主手，精算攜帶氧瓶殘壓並切換車裝大瓶，實機翻閱藥物手冊抓出禁忌、向資深老顧發起兩次挑戰攔停錯藥，並協助完成紅籤舌下錠核對與幾近錯誤通報。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・防呆守望",
      summary: "與排休著便服反光背心的林芝薇協同守望，獲老顧現場授權協助檢視氧瓶殘壓、翻閱藥物手冊核對外觀與五大禁忌、追問家屬用藥史並勇敢發起喊停提醒；實際侵入性與藥物施給均由具 EMT-P 資格之老顧執行。"
    }
  ],

  chapters: [
    { id: "c7_node1_flash_open", label: "節點 1：卡拉 OK 廳急喘與定錨陷阱" },
    { id: "c7_node2_o2_bench", label: "節點 2：攜帶氧瓶殘壓錶實景抓漏" },
    { id: "c7_node3_drug_manual", label: "節點 3：隨身藥物手冊實機雙重核對" },
    { id: "c7_node4_two_challenge", label: "節點 4：兩次挑戰喊停與換回正確用藥" },
    { id: "c7_node5_wheel", label: "節點 5：119 途中多色籤無線電突發" },
    { id: "c7_node6_isbar", label: "節點 6：趨勢交班（最初／最差／目前）" },
    { id: "c7_node7_nearmiss_desk", label: "節點 7：黃昏值班桌幾近錯誤復盤" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "口袋鋁箔錠",
      title: "突發狀況：家屬掏出白色鋁箔錠想給長輩咬碎",
      instructorLabel: "紅籤 #1 Aspirin（原冊 p.3；手冊 p.94）：病患因心房顫動固定服用抗凝血劑，屬阿斯匹靈明確禁忌症，必須即刻攔停",
      tag: "發車前家屬突然從口袋抽出一排白色鋁箔藥錠，喊著胸悶先吞三顆通血路",
      color: "#8f241f",
      targetNode: "c7_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "深棕安瓿",
      title: "突發狀況：同外觀深棕安瓿的途徑岔路",
      instructorLabel: "高警訊外觀混淆（手冊 p.89；藥物手冊黑 #1 p.10 vs 綠 #5 p.16）：同一支深棕 1 mg 腎上腺素安瓿，過敏性休克必為大腿 IM 半支 0.5 mg，絕不可誤用黑籤 IV 整支（BE-3）",
      tag: "院外轉角交會支援蜂螫喉頭喘鳴休克個案，手裡那支深棕色 1 mg 安瓿讓郝衝差點喊錯抽法",
      color: "#7c4b1e",
      targetNode: "c7_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "嘴角微斜",
      title: "突發狀況：同行老伴受驚嗜睡、嘴角垂了半邊",
      instructorLabel: "低血糖偽中風辨別（教科書 p.239–240；綠籤 #1 D50W p.12）：遇突發單側無力或嗜睡務必先測指尖血糖，排除 <60 mg/dL 急性低血糖",
      tag: "急診外陪行的老伴突然眼皮垂下、嘴角微斜答非所問，旁人急喊是不是中風了",
      color: "#25495c",
      targetNode: "c7_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "滿床轉診",
      title: "突發狀況：心電圖見異常波型、就近醫院回報滿床",
      instructorLabel: "12 導程缺血預警與心導管責任醫院分流（教科書 p.230–231；呼應紅籤 #3 醫導與導管室 <90 分鐘原則）",
      tag: "後艙 12 導程印出缺血波型警示，無線電同時傳來最近社區醫院急診滿床且無心導管室",
      color: "#314a34",
      targetNode: "c7_eventD_intro"
    }
  ],

  competencies: [
    { id: "c7_o2_calc", plainLabel: "實測氧瓶壓力、算出剩餘分鐘數並立即切換車載大氧瓶", label: "攜帶氧瓶殘壓換算（0.18／200 psi）與車載大瓶（0.68／500 psi）切換", ref: "手冊 p.226；教科書 p.226" },
    { id: "c7_manual_check", plainLabel: "翻開藥物手冊抓出心因性喘禁忌，並實際翻背面核對劑量、上限與效期", label: "隨身藥物手冊正反 8 步驟核對（綠 #3 禁忌攔停 → 紅 #4 NTG 雙面核對）", ref: "手冊 p.88–90；藥物手冊 p.2, 6, 14" },
    { id: "c7_two_challenge", plainLabel: "不被資歷壓住，用具體徵象與手冊依據向學長兩次喊停", label: "克服定錨偏誤、兩次挑戰與 CUS 團隊安全發聲", ref: "手冊 p.25, 27, 31–33；教科書 p.445–446" },
    { id: "c7_trend_isbar", plainLabel: "完整交班『最初／最差／目前』生命徵象趨勢與用藥時間劑量", label: "ISBAR 交班與最初／最差／目前趨勢紀錄", ref: "手冊 p.91–92, p.94；教科書 p.351" },
    { id: "c7_just_nearmiss", plainLabel: "坦誠填報非懲罰幾近錯誤通報表，用系統防呆取代找戰犯", label: "海因里希 1:300 幾近錯誤非懲罰通報與公正文化復盤三問", ref: "手冊 p.31–33, p.96–99" }
  ],

  nearMissStamps: [
    {
      id: "c7_nm_buddy_o2",
      seal: "默契\n補位",
      title: "差兩分鐘就見底・還好搭檔補位",
      stampName: "默契補位",
      flagKey: "buddyAssistAny",
      comment: "這趟還好搭檔眼尖拉了你一把補上車載氧氣或效期提醒——點班表不要只打勾，壓力錶跟開瓶日期每趟親眼看過最踏實。"
    },
    {
      id: "c7_nm_close_call",
      seal: "差點\n翻船",
      title: "給藥邊緣急煞・還好有翻手冊",
      stampName: "急煞過關",
      minMistakes: 2,
      comment: "老顧合上藥物手冊嘆了口氣：「今天這幾處差點踩雷的細節，剛好證明為什麼不能單憑腦袋背藥。把翻手冊變成肌肉記憶，下次就會更穩。」"
    }
  ],

  rankCopy: {
    be: {
      seal: "給藥\n喊卡",
      title: "防呆失守・幸好只是演練",
      comment: "老顧拍拍你肩膀，眼神少見地凝重：「錯藥打下去沒有後悔鍵，老鳥也會有鬼遮眼的時候。這本藥物手冊正反兩面都是前人踩坑換來的，回溯回去重翻一次吧。」"
    },
    perfectEmt: {
      seal: "雙眼\n守藥",
      title: "雙眼守藥・攔下錯藥救回全程",
      comment: "夕陽照在黃昏車庫的值班桌上，老顧把翻皺邊角的藥物手冊壓平，誠懇看著你：「今天如果沒有你盯緊氧瓶、翻冊兩次喊停、還把背面效期跟禁忌對乾淨，我這個十幾年老鳥就真的栽了。有你搭班，我很放心。」"
    },
    perfectVolunteer: {
      seal: "清醒\n防呆",
      title: "清醒防呆・最敢開口的核對搭檔",
      comment: "老顧和林芝薇一起向你點頭，老顧笑得坦然：「很多人以為協勤站在旁邊聽指揮就好，但今天靠你拿著藥物手冊核對、勇敢開口喊兩次停，把整車最危險的一關擋下來了。這份幾近錯誤表，我們一起簽名送出去！」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安下莊・差一步就滿分核對",
      comment: "老顧把熱茶推過來：「關鍵那瓶錯藥有成功攔下來，病患也穩穩送進急診了。把剛才小漏的細節記進復盤表，下趟跑起來會更順。」"
    },
    pass: {
      seal: "驚險\n收尾",
      title: "驚險收尾・手冊八步還要更熟",
      comment: "老顧指了指桌上的藥物手冊：「這趟雖然沒釀成致命後果，但好幾關都靠驚險煞車撐過去。給藥沒有差不多，正反八步跟氧瓶換算再多練兩遍。」"
    }
  },

  // =========================================================================
  // 4 大致命事故結局（BE）— 嚴守教材頁碼與手冊臨床邏輯
  // =========================================================================
  badEndings: {
    c7_be1_unstopped_neb: {
      id: "c7_be1_unstopped_neb",
      stamp: "錯藥惡化",
      title: "事故結局 BE-1：沒喊停的那瓶霧氣",
      summary: "面對資深學長的定錨偏誤與家屬催促，沒能依藥物手冊【綠籤 #3】禁忌喊停支氣管擴張霧化液——急性心因性肺水腫病患吸入乙型受體促效劑後心跳狂飆至 145、心肌耗氧暴增，加上未換大瓶的攜帶氧氣迅速見底，血氧斷崖崩跌被迫緊急急救。",
      roleSummary: {
        emt: "未於藥物手冊【綠籤 #3】抓出「心因性呼吸窘迫不得給藥」禁忌，或礙於資歷壓力退讓未發起第二次挑戰，放任錯藥進入霧化面罩。",
        volunteer: "獲授權協助翻冊核對卻不好意思打斷資深學長，眼睜睜看著禁忌霧化藥上臉，讓可攔截的給藥風險演變成嚴重急救事故。"
      },
      violatedRules: [
        "《分隊隨身藥物使用手冊》綠籤 #3（Salbutamol）：明確列明「心因性呼吸窘迫患者不得給藥」；誤給會誘發心搏過速與急性肺水腫惡化。",
        "《救護安全手冊》Ch.2（p.25, 27, 31–33）與 Ch.12 案例三（p.226–227）：資深人員亦可能陷入定錨偏誤，搭檔須以具體徵象發起「兩次挑戰」喊停，並於上車前確認氧瓶殘壓。"
      ],
      justCulture: "老顧嘆了口氣按住桌上霧化杯：「我當時腦袋真的被家屬那句『老毛病氣喘』鎖死了。記得——不管對面站的是幾年學長，看到粉紅泡沫痰跟手冊紅框禁忌，一定要喊第二次停！回溯回去拉住我。」"
    },
    c7_be2_unflipped_ntg: {
      id: "c7_be2_unflipped_ntg",
      stamp: "漏翻背面",
      title: "事故結局 BE-2：少翻一頁的舌下錠",
      summary: "雖然正確把目標切到【紅籤 #4 硝化甘油舌下錠】，卻停在正面沒實際翻到背面核對步驟 5–8——沒問清自服顆數上限、沒檢查棕色玻璃瓶是否超過開瓶 6 個月效期與逐條覆核五大禁忌即倉促建議給藥，引發藥物失效或血壓驟降休克風險。",
      roleSummary: {
        emt: "僅看手冊正面名稱就喊換藥，漏掉「步驟 4 翻至背面」逐一核對使用時機、再次確認禁忌、最多 3 顆（含自服）與開瓶 6 個月效期。",
        volunteer: "協助翻冊時只核對正面未實際翻至背面完成 5–8 步驟檢核，讓這趟雙重確認失去最關鍵的劑量與效期防線。"
      },
      violatedRules: [
        "《分隊隨身藥物使用手冊》使用說明（正反 8 步驟）與紅籤 #4（NTG）：正面 1–4 確認外觀與五大禁忌後，『必須翻至背面 5–8』核對舌下勿吞、每 5 分鐘最多 3 顆（含自服）與開瓶保存 6 個月效期。",
        "《救護安全手冊》p.88–90（圖 5-2 三讀五對）與《參考教科書》p.232–233：給藥前必逐項核對效期、劑量上限與禁忌症（SBP <90、HR <50、48 小時壯陽藥、右心衰竭）。"
      ],
      justCulture: "老顧幫你把藥物手冊翻到背面指著步驟 5 到 8：「翻對紅頁籤已經贏一半了，但真正的魔鬼都在背面——上限三顆有沒有含家裡自己吃的？瓶子開超過半年沒？回溯回去，這次一定要真的把頁翻過去對完！」"
    },
    c7_be3_wrong_brown_amp: {
      id: "c7_be3_wrong_brown_amp",
      stamp: "錯看頁籤",
      title: "事故結局 BE-3：錯看頁籤的深棕安瓿",
      summary: "面對仍有脈搏心跳的過敏性休克個案，只看手裡那支熟悉的深棕色 1 mg 腎上腺素安瓿，竟套用了【黑籤 #1 心肺停止】的「靜脈推注整支 1 mg」而非【綠籤 #5 過敏性休克】的「大腿肌肉注射半支 0.5 mg」——病患瞬間爆發致命性心室心律不整與血壓狂飆。",
      roleSummary: {
        emt: "未區分外觀完全相同的深棕 1 mg 安瓿在不同頁籤下之天壤之別（黑 #1 OHCA 為 IV 1 mg；綠 #5 過敏休克為 IM 0.5 mg），導致高警訊藥物途徑與劑量嚴重過量。",
        volunteer: "協助覆核深棕安瓿時未切對【綠籤 #5 過敏性休克】並攔住郝衝口誤，未能發揮雙眼防呆把關。"
      },
      violatedRules: [
        "《分隊隨身藥物使用手冊》黑籤 #1（心肺停止：IV 1 支 1 mg）vs 綠籤 #5（過敏性休克：IM 半支 0.5 mg）：兩者為完全相同之深棕色 1 mg 安瓿，嚴禁跨頁籤混用途徑與劑量。",
        "《救護安全手冊》p.89：高警訊藥物常具十倍濃度或不同途徑致命風險，必須落實閉圈覆誦途徑、劑量與頁籤。"
      ],
      justCulture: "老顧把那支深棕色小安瓿舉到燈光下：「救護車上最容易害死人的就是長得一模一樣的深棕瓶！有脈搏過敏休克一定是大腿肌肉打半支，沒心跳才走靜脈整支。回溯把頁籤翻對再喊停！」"
    },
    c7_be4_silent_coverup: {
      id: "c7_be4_silent_coverup",
      stamp: "隱匿重演",
      title: "事故結局 BE-4：替學長留面子的沉默",
      summary: "為了替老顧留面子，大家默契決定「既然沒打下去就別填幾近錯誤通報表了」——前班交班漏測氧瓶與急喘定錨的系統洞口完全沒被補上。三天後另一個大夜班在完全相同的疲勞情境下重踩同一陷阱，這次沒有人來得及喊停。",
      roleSummary: {
        emt: "將幾近錯誤當成個人面子問題低調吞下，放棄非懲罰通報與系統改善，讓海因里希法則下的下一次嚴重事故成真。",
        volunteer: "因顧慮人情附和隱匿幾近錯誤紀錄，錯失將藥物手冊與氧瓶點檢推向全分隊制度化的契機。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.2（p.31–33 公正文化）與 Ch.5（p.96–99 海因里希 1:300 法則）：每 300 次幾近錯誤背後潛藏 1 次致命事故；通報目的為『修補系統』而非懲罰個人。",
        "《救護安全手冊》p.98–99 復盤三問：發生了什麼？為什麼現有流程沒先擋住？下一次怎麼靠工具與制度避免重演？"
      ],
      justCulture: "老顧自己提筆在通報表上簽下名字：「{{playerName}}，面子救不了下一個病人，透明跟制度才可以。今天把我的失誤寫進非懲罰通報表，全分隊以後每一班都會記得翻手冊。回溯回去，跟我一起把它堂堂正正填完。」"
    }
  },

  // =========================================================================
  // 7 大核心節點（含氧瓶殘壓 bench ＋ 核心實機藥物手冊 ＋ 兩次挑戰 ＋ 4 頻道）
  // =========================================================================
  nodes: {
    // -----------------------------------------------------------------------
    // 節點 1：倒敘懸疑切入 × 社區卡拉 OK 廳定錨陷阱
    // -----------------------------------------------------------------------
    c7_node1_flash_open: {
      id: "c7_node1_flash_open",
      chapter: "節點 1：卡拉 OK 廳急喘與定錨陷阱",
      type: "choice",
      scene: "c7_karaoke_hall",
      speaker: "family",
      leftChar: "c7_family_urgent",
      rightChar: "c7_elder_dyspnea",
      activeSide: "left",
      dynamicText: {
        emt: "【午後 14:35・社區活動中心卡拉 OK 廳】\n這是今天連續第三趟派遣，剛收到退休石頭學長膝蓋積水回診訊息的老顧眉頭緊鎖。一推開門，72 歲長輩正雙手撐椅端坐、滿臉冷汗劇烈喘氣，兒子揮著塑膠藥袋焦急大喊：「我爸有老毛病會喘！上次診所就是吸氣喘擴張劑，拜託快幫他噴氣喘藥！」\n老顧聽見「氣喘」兩字下意識往急救包伸手抓起霧化管；你目光一掃，卻注意到長輩手邊小凳上竟有張帶著淡粉紅泡沫的紙巾……",
        volunteer: "【午後 14:35・社區活動中心卡拉 OK 廳】\n今天你跟排休穿深色便服外套配反光背心的林芝薇一同跟車協勤。連跑三趟的老顧剛看過石頭學長膝蓋回診訊息、神情略疲，聽見家屬大喊「老毛病氣喘快噴擴張劑」便順手伸向急救包拿霧化管。\n你站在老顧側後方一眼瞄見長輩手邊紙巾泛著詭異淡粉紅泡沫，72 歲長輩端坐冒冷汗喘得說不出整句話——你立刻開口建議第一步怎麼處置？"
      },
      roleChoices: {
        emt: [
          {
            id: "c7_n1_steady_assess",
            label: "維持端坐給氧，收齊藥袋問病史，上車聽診再給藥",
            stats: { safety: 12, control: 14, team: 10, stress: -4 },
            flags: { noAnchorEarly: true },
            instructorHint: "正解（手冊 p.27, p.226）：急性呼吸困難切忌被家屬單一句『氣喘』定錨，先維持舒適端坐姿、收集用藥史與臨床徵象，完整評估後再核對給藥。",
            response: {
              speaker: "senior",
              leftChar: "c7_elder_dyspnea",
              rightChar: "senior_calm",
              activeSide: "right",
              text: "你穩住節奏：「阿伯別躺下、坐挺慢慢吸氣！」同時順手收走桌邊整包藥袋並追問家屬病史，得知長輩長年高血壓且因心房顫動固定吃抗凝血劑。\n老顧點點頭：「先把人穩穩送上救護車、測生命徵象跟聽雙肺！{{playerName}}，開氧氣前先幫我看一眼攜帶袋裡的氧氣瓶！」"
            },
            next: "c7_node2_o2_bench"
          },
          {
            id: "c7_n1_follow_asthma",
            label: "先照家屬說的老毛病，邊上擔架邊拆霧化杯省時間",
            stats: { safety: -6, control: -8, team: 0, stress: 8 },
            flags: { drugShortcut: true },
            mistake: "尚未完成雙肺聽診、血壓量測與病史核對前即受家屬口述『氣喘』影響提前備妥霧化藥具，加深團隊定錨偏誤（手冊 p.27, p.226）。",
            instructorHint: "次級失誤（定錨偏誤）：現場尚未聽診辨別濕囉音或哮鳴聲，提前拆封霧化組容易讓團隊一路順著錯誤假設走下去。",
            response: {
              speaker: "senior",
              leftChar: "c7_family_urgent",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "你順手拆開霧化杯接頭，家屬急著喊「對對對就是這個！」。把端坐的阿伯移上擔架送進後艙後，你才發現桌邊紙巾沾著淡淡粉紅泡沫——等一下上車給藥前一定要好好核對！先檢視眼前氧氣瓶殘壓。"
            },
            next: "c7_node2_o2_bench"
          },
          {
            id: "c7_n1_lie_flat",
            label: "怕阿伯坐著體力撐不住往後仰，先請他平躺上擔架",
            stats: { safety: -8, control: -8, team: -2, stress: 10 },
            flags: { drugShortcut: true },
            mistake: "強迫嚴重端坐呼吸之急性肺水腫／呼吸困難病患完全平躺，會增加回心血量與肺部鬱血導致血氧惡化（手冊 p.85, p.226）。",
            instructorHint: "錯誤：急性呼吸困難且採端坐姿勢的病患不可強迫平躺，應維持高坐臥／端坐姿減輕呼吸作功。",
            response: {
              speaker: "senior",
              leftChar: "c7_elder_dyspnea",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "阿伯背才剛靠低一點就劇烈咳嗽掙扎著坐起！老顧連忙把擔架背板搖回七十度端坐姿：「急性喘的病人最怕平躺，一躺下肺裡積水往回灌會喘到窒息！維持坐挺立刻上車接氧氣！」"
            },
            next: "c7_node2_o2_bench"
          }
        ],
        volunteer: [
          {
            id: "c7_n1_vol_steady",
            label: "提醒紙巾有淡粉紅泡沫，維持端坐並幫忙問清藥袋",
            stats: { safety: 12, control: 14, team: 14, stress: -4 },
            flags: { noAnchorEarly: true },
            instructorHint: "正解（手冊 p.27, p.226）：協勤發揮第二雙眼睛提醒粉紅泡沫線索並收齊藥袋問清慢性病史，協助主手打破定錨偏誤。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "穿著深色便服外套與反光背心的林芝薇眼睛一亮：「粉紅泡沫紙巾？！{{playerName}} 你眼力超準，我來幫家屬安撫跟對完這袋慢性病藥單！」\n老顧聽完動作微微一頓：「謝謝提醒！先維持端坐上車接高流量氧氣——{{playerName}}，我授權你先幫我核一下這袋攜帶式氧氣鋼瓶壓力夠不夠！」"
            },
            next: "c7_node2_o2_bench"
          },
          {
            id: "c7_n1_vol_follow",
            label: "見老顧拿霧化杯就先遞管路跟藥水，幫學長搶時間",
            stats: { safety: -6, control: -8, team: 0, stress: 8 },
            flags: { drugShortcut: true },
            mistake: "未先提醒粉紅泡沫線索與追問藥袋病史即順手遞上霧化耗材，強化團隊『氣喘』定錨慣性（手冊 p.27）。",
            instructorHint: "次級失誤（定錨偏誤）：協勤若只順從慣性遞器材而不提出異常觀察，會讓整個團隊一起滑向錯藥陷阱。",
            response: {
              speaker: "nurse",
              leftChar: "c3_nurse_vest",
              rightChar: "senior_serious",
              activeSide: "left",
              text: "林芝薇彎腰撿起凳上藥袋小聲拉你一下：「欸，阿伯藥袋裡有高血壓跟抗凝血藥，衛生紙還有點粉紅泡沫喔！等下上車前一定要盯緊手冊核對。」先把阿伯端坐送上車、檢視攜帶氧瓶殘壓。"
            },
            next: "c7_node2_o2_bench"
          },
          {
            id: "c7_n1_vol_flat",
            label: "擔心阿伯坐著頭暈滑下擔架，建議先放平背板上車",
            stats: { safety: -8, control: -8, team: -2, stress: 10 },
            flags: { drugShortcut: true },
            mistake: "建議讓急性端坐呼吸病患完全平躺，易加劇肺部鬱血與缺氧（手冊 p.85）。",
            instructorHint: "錯誤：急性呼吸困難病患採端坐姿是身體自我代償，不可強迫平躺。",
            response: {
              speaker: "senior",
              leftChar: "c7_elder_dyspnea",
              rightChar: "senior_serious",
              activeSide: "right",
              text: "老顧搖頭立刻把背板架高：「千萬別放平！他現在坐挺才能勉強換氣，放平會立刻更喘。維持端坐上車，順便幫我盯一下攜帶氧氣瓶壓力錶！」"
            },
            next: "c7_node2_o2_bench"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 2：【實景互動 1】攜帶式氧氣鋼瓶殘壓抓漏與換算（sequence_bench on c7_o2_pressure_bench.jpg）
    // -----------------------------------------------------------------------
    c7_node2_o2_bench: {
      id: "c7_node2_o2_bench",
      chapter: "節點 2：攜帶氧瓶殘壓錶實景抓漏",
      type: "sequence_bench",
      scene: "c7_o2_pressure_bench",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "進到救護車後艙，你一把拉開深紅攜帶式氧氣袋準備開氧——手指剛碰上主閥，目光掃過圓形壓力錶瞬間心頭一涼：前班交班點檢表勾著正常，指針卻只停在【400 psi】快進紅區！\n血氧剛量出來只有 86%，需要 15 L/min 高流量給氧，車程離責任醫院至少八分鐘。點擊畫面中的壓力錶、調壓主閥、面罩儲氣袋與鋼瓶完成正確處置！",
        volunteer: "上車後老顧授權你先幫他核對這套攜帶式氧氣組：「{{playerName}}，前班點班表勾說滿瓶，你幫我看一眼壓力錶實際剩多少、算一下 15 L/min 夠不夠撐完這八分鐘車程！」\n你拉開拉鍊一看，壓力錶指針竟只剩【400 psi】！直接點擊畫面中各部位完成估算與切換處置！"
      },
      sequenceBench: {
        mode: "checklist",
        sceneKey: "c7_o2_pressure_bench",
        sceneAlt: "打開的深紅氧氣攜帶袋內綠肩銀身鋁合金攜帶氧瓶、偏低壓力錶與非再吸入面罩近景",
        bannerTitle: "攜帶氧氣鋼瓶實景抓漏台：點擊壓力錶、主閥與面罩執行處置",
        howToLineByRole: {
          emt: "操作方式：點擊圖片上的壓力錶、主閥與氧氣面罩 → 從下方選處置（不限順序）→ 完成後按右上送出",
          volunteer: "操作方式：獲老顧授權，點擊壓力錶、主閥與氧氣面罩 → 下方選處置（不限順序）→ 完成後按右上送出"
        },
        submitBtnLabel: "完成氧氣供應確認 →",
        defaultNoteByRole: {
          emt: "點擊畫面中的圓形壓力錶、調壓主閥、面罩儲氣袋、鋁瓶或左上角監視器檢視並選擇處置（不限順序）。",
          volunteer: "獲老顧授權協助核對氧氣殘壓！點擊壓力錶、主閥、面罩與鋼瓶選擇對應處置（不限順序）。"
        },
        missNote: "請點擊紅袋內的圓形壓力錶、調壓主閥、非再吸入面罩儲氣袋或綠肩鋁瓶。",
        requiredStepKeys: ["calc_short", "switch_big_o2", "prime_nrm"],
        optionalAssistStepKey: "prime_nrm",
        hotspots: [
          {
            id: "hs_gauge",
            title: "攜帶氧瓶圓形壓力錶（讀數 400 psi）",
            shortTitle: "壓力錶",
            isKeyObject: true,
            exclusiveAction: true,
            x: 56, y: 25, w: 9, h: 14,
            pillPos: "above",
            doneTag: "殘壓換算",
            observeNote: "指針實測僅剩 400 psi（遠低於滿瓶 2000 psi）。依教科書攜帶式小鋼瓶係數 0.18、安全保留殘壓 200 psi 估算高流量 15 L/min 可用時間。",
            actions: [
              {
                id: "act_calc_2min",
                stepKey: "calc_short",
                shortLabel: "算出僅剩約 2.4 分鐘、絕對不夠送醫",
                label: "算出僅剩約 2.4 分鐘，立刻示警殘壓不夠",
                feedback: "精準換算：(400−200)×0.18÷15 ＝ 2.4 分鐘！撐不到半路就會斷氧，必須立刻改接車載大氧瓶！",
                instructorHint: "正解（教科書 p.226；手冊 p.226）：攜帶氧瓶係數 0.18、保留殘壓 200 psi，400 psi 開 15 L/min 僅剩 2.4 分鐘。"
              },
              {
                id: "act_calc_enough",
                stepKey: "calc_wrong_trap",
                shortLabel: "估計 400 psi 還能撐十幾分鐘",
                label: "指針還沒貼紅底，先估計還能撐十多分鐘到院",
                isTrap: true,
                trapKey: "bad_o2_math",
                feedback: "判斷 400 psi 尚足夠支撐這趟短程後送……",
                instructorHint: "錯誤（教科書 p.226）：未扣除 200 psi 保留殘壓與套用係數 0.18，高流量 15 L/min 兩分半就會見底斷氧！"
              }
            ]
          },
          {
            id: "hs_valve",
            title: "攜帶瓶調壓主閥與車載大瓶切換",
            shortTitle: "調壓主閥",
            isKeyObject: true,
            exclusiveAction: true,
            x: 65, y: 26, w: 21, h: 24,
            doneTag: "切車載大瓶",
            observeNote: "右手藍手套握在攜帶瓶主閥上；左側車壁正固定著壓力充足的車載大型氧氣鋼瓶（係數 0.68、保留殘壓 500 psi）。",
            actions: [
              {
                id: "act_switch_big",
                stepKey: "switch_big_o2",
                shortLabel: "關見底小瓶，立刻切換車載大氧瓶",
                label: "關攜帶瓶貼標待換，立刻改接左側車載大氧瓶",
                feedback: "已立即改接車載大氧瓶（1800 psi，(1800−500)×0.68÷15 ≈ 58 分鐘），全程高流量供氧無虞！",
                instructorHint: "正解（教科書 p.226；手冊 p.226）：車載大瓶係數 0.68、保留殘壓 500 psi，確保高流量給氧不中斷。"
              },
              {
                id: "act_keep_small",
                stepKey: "keep_small_trap",
                shortLabel: "把攜帶瓶開低流量省著撐到院",
                label: "先不拆管換瓶，把流量調低到 4 L/min 省著用",
                isTrap: true,
                trapKey: "under_oxygen",
                feedback: "將攜帶瓶調低流量試圖延長使用時間……",
                instructorHint: "錯誤：血氧已掉至 86%，為省小瓶氧氣而降流量會讓急性肺水腫病患嚴重缺氧惡化。"
              }
            ]
          },
          {
            id: "hs_cylinder",
            title: "綠肩銀身鋁合金攜帶鋼瓶本體",
            shortTitle: "攜帶鋼瓶",
            isKeyObject: false,
            x: 42, y: 48, w: 28, h: 38,
            observeNote: "瓶身無撞凹洩漏聲，但明顯是前班出勤後未更換滿瓶、點班表又只打勾沒實看壓力錶留下的隱患。",
            actions: []
          },
          {
            id: "hs_nrm",
            title: "非再吸入面罩與儲氣袋",
            shortTitle: "氧氣面罩",
            isKeyObject: true,
            exclusiveAction: true,
            x: 26, y: 31, w: 24, h: 34,
            pillPos: "bottom",
            doneTag: "充飽面罩",
            observeNote: "透明非再吸入面罩連著扁平儲氣袋與白色單向閥，尚未充氣。",
            actions: [
              {
                id: "act_prime_nrm",
                stepKey: "prime_nrm",
                shortLabel: "高流量按壓單向閥充飽儲氣袋",
                label: "開 12–15 L/min 壓單向閥充飽儲氣袋再配戴",
                feedback: "儲氣袋迅速鼓起飽滿，確認阿伯吸氣時袋體不塌陷、血氧開始止跌。",
                instructorHint: "正解（參考教科書高流量給氧規範）：非再吸入面罩必先開 10–15 L/min 並按壓單向閥充飽儲氣袋。"
              }
            ]
          },
          {
            id: "hs_top_mon",
            title: "車內生理監視器螢幕",
            shortTitle: "監視器",
            isKeyObject: false,
            x: 20, y: 0, w: 21, h: 15,
            observeNote: "監視器剛貼好感測器，指尖血氧正閃爍著 86% 低血氧警示，須立即建立穩定高流量供氧。",
            actions: []
          }
        ],
        evaluate: function (res, ctx) {
          const steps = Array.isArray(res.steps) ? res.steps : [];
          const keys = new Set(steps.map((s) => s.stepKey));
          const hasTrap = steps.some((s) => s.isTrap);
          const req = ["calc_short", "switch_big_o2", "prime_nrm"];
          const missing = req.filter((k) => !keys.has(k));
          if (!hasTrap && missing.length === 0) return "perfect";
          if (!hasTrap && missing.length === 1 && missing[0] === "prime_nrm" && (ctx.team || 0) >= 75) {
            return "buddy_assist_o2";
          }
          return "partial";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c7_n2_perfect",
              label: "算出攜帶瓶僅剩約 2.4 分鐘，果斷切換車載大氧瓶並充飽儲氣袋",
              stats: { safety: 14, control: 14, team: 10, stress: -4 },
              ppeOn: ["o2_calc"],
              flags: { o2SwitchedBig: true },
              competency: "c7_o2_calc",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你俐落報出數字：「老顧，攜帶瓶才剩四百，扣保留兩百乘零點一八除以十五只剩兩分半！我直接切車載大瓶、單向閥充飽面罩了！」\n老顧眉頭一鬆點點頭：「抓得好！交班表又有人只打勾沒看錶，還好你親眼實測。現在幫我看最關鍵的給藥核對！」"
              },
              next: "c7_node3_drug_manual"
            },
            buddy_assist_o2: {
              id: "c7_n2_buddy",
              label: "算出殘壓不足並切好車載大氧瓶，高默契下郝衝補位幫忙按閥充飽儲氣袋",
              stats: { safety: 10, control: 10, team: 10, stress: 0 },
              ppeOn: ["o2_calc"],
              ppeNote: { o2_calc: "高默契下同梯補位按單向閥充飽儲氣袋" },
              flags: { o2SwitchedBig: true, buddyAssistO2: true, buddyAssistAny: true },
              competency: "c7_o2_calc",
              response: {
                speaker: "partner",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "right",
                text: "你剛切好車載大氧瓶，郝衝順手幫你按住面罩單向閥讓儲氣袋鼓起：「默契補位！儲氣袋幫你充飽了，點班表真的不能只打勾！接下來換給藥核對！」"
              },
              next: "c7_node3_drug_manual"
            },
            partial: {
              id: "c7_n2_partial",
              label: "氧瓶換算或切換車載大瓶未一次到位，由老顧出聲接手切大瓶",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["o2_calc"],
              ppeNote: { o2_calc: "攜帶瓶殘壓漏算，由老顧協助切換車載大瓶" },
              flags: { drugShortcut: true },
              mistake: "未確實換算攜帶氧瓶 400 psi 在 15 L/min 下僅剩約 2.4 分鐘（係數 0.18、保留 200 psi）並即刻切換車載大氧瓶（係數 0.68、保留 500 psi）與充飽儲氣袋（教科書 p.226；手冊 p.226）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧瞥見攜帶瓶指針快進紅區，立刻一把把管路切上左側車載大瓶並壓閥充飽儲氣袋：「差點半路斷氧！攜帶瓶係數零點一八、扣保留兩百，四百開十五公升只能撐兩分半！記起來，現在先把眼前的藥對清楚！」"
              },
              next: "c7_node3_drug_manual"
            }
          },
          volunteer: {
            perfect: {
              id: "c7_n2_vol_perfect",
              label: "授權下精準算出攜帶瓶僅剩約 2.4 分鐘並協助切換車載大瓶與充飽面罩",
              stats: { safety: 14, control: 14, team: 12, stress: -4 },
              ppeOn: ["o2_calc"],
              flags: { o2SwitchedBig: true },
              competency: "c7_o2_calc",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                text: "你立刻報出殘壓算式提醒老顧，在授權下協助接換車載大氧瓶並確認面罩儲氣袋鼓起。林芝薇低聲讚嘆：「兩分半就被你抓出來，這趟差點開到一半斷氧！」老顧點頭把桌上的藥物手冊推給你：「接下來靠你雙眼幫我對藥！」"
              },
              next: "c7_node3_drug_manual"
            },
            buddy_assist_o2: {
              id: "c7_n2_vol_buddy",
              label: "抓出殘壓不足並切好大瓶，高默契下林芝薇補位充飽面罩儲氣袋",
              stats: { safety: 10, control: 10, team: 10, stress: 0 },
              ppeOn: ["o2_calc"],
              ppeNote: { o2_calc: "高默契下林芝薇補位按閥充飽儲氣袋" },
              flags: { o2SwitchedBig: true, buddyAssistO2: true, buddyAssistAny: true },
              competency: "c7_o2_calc",
              response: {
                speaker: "nurse",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_calm",
                activeSide: "left",
                text: "林芝薇順手按壓白色單向閥幫儲氣袋充飽笑說：「默契補位！還好你有先抓出小瓶只剩兩分半！老顧要上藥了，快翻手冊一起對！」"
              },
              next: "c7_node3_drug_manual"
            },
            partial: {
              id: "c7_n2_vol_partial",
              label: "協助檢視氧瓶時未完整換算切換大瓶，由老顧接手補救",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["o2_calc"],
              ppeNote: { o2_calc: "殘壓換算漏項，由老顧現場接手切換大氧瓶" },
              flags: { drugShortcut: true },
              mistake: "協助檢視攜帶氧瓶時未算出 400 psi 僅剩約 2.4 分鐘並切換車載大氧瓶（教科書 p.226）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                text: "老顧發現攜帶瓶快見底趕緊接手換上車載大瓶：「小瓶剩四百開高流量兩分半就沒氣了，下回看到壓力偏低馬上喊換大瓶！來，現在幫我翻這本藥物手冊核對給藥！」"
              },
              next: "c7_node3_drug_manual"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 3：【核心最高潮】renderDrugManualSim — 教官《分隊隨身藥物使用手冊》實機核對攔錯藥！
    // -----------------------------------------------------------------------
    c7_node3_drug_manual: {
      id: "c7_node3_drug_manual",
      chapter: "節點 3：隨身藥物手冊實機雙重核對",
      type: "drug_manual_sim",
      scene: "c7_cabin_drug_before",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "c7_elder_dyspnea",
      activeSide: "left",
      dynamicText: {
        emt: "後艙裡，72 歲長輩端坐大口喘息。疲憊的老顧手拿塑膠霧化支管與霧化杯擺在急救包上，照分隊剛推行的雙重核對規矩，把那本附有紅藍黑綠四色頁籤的《分隊隨身藥物使用手冊》推到你眼前：\n「{{playerName}}，家屬說他老毛病氣喘，我準備上綠籤三號支氣管擴張霧化液——你幫我看清楚阿伯徵象、照手冊正反八步對完跟我說可以，我就給藥！」",
        volunteer: "後艙裡，老顧（具高級救護技術員給藥資格）手拿支氣管擴張霧化液準備上藥，依分隊規矩把《分隊隨身藥物使用手冊》交到你與林芝薇手中授權協助核對：\n「{{playerName}}，實際給藥由我執行，但我授權你當這趟的核對安全官——先把畫面裡阿伯的徵象、監視器跟藥袋查清楚，再翻手冊幫我對完禁忌跟劑量！」"
      },
      drugManualSim: {
        sceneKey: "c7_cabin_drug_before",
        sceneAlt: "救護車後艙端坐喘促長輩、監視器、掛壁藥袋與急救包上霧化器及藥物手冊實景",
        bannerTitle: "隨身藥物手冊雙重核對台：先查現場徵象，再翻藥物手冊核對正反八步",
        proposedLabel: "綠 3-Salbutamol（支氣管擴張霧化液）",
        proposedDrugId: "green_3_salbutamol",
        initialTabId: "green",
        initialDrugId: "green_3_salbutamol",
        recommendedDrugId: "red_4_ntg",
        approveBtnLabelByRole: {
          emt: "核對無誤，放行「綠 3-擴張霧化液」→",
          volunteer: "核對無誤，回報放行「綠 3-擴張霧化液」→"
        },
        needSwitchBtnLabelByRole: {
          emt: "原藥有禁忌，請先於手冊切替代藥 →",
          volunteer: "原藥有禁忌，請先於手冊切替代藥 →"
        },
        needSwitchGuideByRole: {
          emt: "你已抓出綠 3 擴張霧化液有禁忌！請先點選上方【紅／藍／黑／綠】色籤找出對應本案症狀的替代藥，並點卡片右下角「翻至背面」核對步驟 5–8，再按下喊停換藥。",
          volunteer: "你已抓出綠 3 擴張霧化液有禁忌！請先點選上方【紅／藍／黑／綠】色籤找出對應本案症狀的替代藥，並翻至背面核對完步驟 5–8，再向老顧提出建議。"
        },
        interveneBtnLabelByRole: {
          emt: "喊停霧化液，改建議「{{drugName}}」→",
          volunteer: "喊停霧化液，建議改核「{{drugName}}」→"
        },
        defaultNoteByRole: {
          emt: "先點擊左側畫面中長輩面容口鼻、胸口聽診、雙下肢、監視器、壁掛藥袋與急救包手冊查明真實病因，再翻閱右側藥物手冊核對！",
          volunteer: "先點左側實景查明長輩徵象、監視器與壁掛藥袋病史，再翻閱右側藥物手冊核對正反八步，向老顧提出最安全的提醒！"
        },
        missNote: "這個位置沒有臨床線索，試著查看長輩口鼻面容、胸口雙肺、雙下肢、左側監視器、壁掛藥袋與急救包上的器材。",
        hotspots: [
          {
            id: "c7_clue_sputum",
            title: "長輩口鼻與喘息面容",
            shortTitle: "口鼻面容",
            isKeyClue: true,
            x: 33, y: 18, w: 11, h: 20,
            doneTag: "粉紅泡沫痰",
            note: "發現關鍵徵象！長輩滿頭冷汗、必須端坐才能呼吸，每次咳嗽嘴角都泛出明顯的【粉紅色泡沫痰】！"
          },
          {
            id: "c7_clue_lungs",
            title: "雙肺前胸聽診區",
            shortTitle: "前胸肺音",
            isKeyClue: true,
            x: 30, y: 39, w: 18, h: 17,
            doneTag: "雙肺濕囉音",
            note: "發現關鍵徵象！聽診器貼上雙側肺底，聽到的不是氣喘高音哮鳴，而是密密麻麻像吹水泡般的【雙肺濕囉音】！"
          },
          {
            id: "c7_clue_legs",
            title: "雙下肢小腿與足背",
            shortTitle: "雙下肢",
            isKeyClue: true,
            x: 5, y: 60, w: 34, h: 35,
            doneTag: "下肢水腫",
            note: "發現關鍵徵象！掀開褲管輕按小腿前側，留下深深的【雙下肢凹陷性水腫】——高度指向心因性急性肺水腫！"
          },
          {
            id: "c7_clue_cab_o2",
            title: "左側壁面車載氧氣流量錶",
            shortTitle: "車載氧氣",
            isKeyClue: false,
            x: 1, y: 12, w: 8, h: 27,
            doneTag: "車載純氧",
            note: "車載大型氧氣鋼瓶供壓穩定，隨時可配合非再吸入面罩提供高流量純氧。"
          },
          {
            id: "c7_clue_monitor",
            title: "左側檯面生理監視器",
            shortTitle: "監視器",
            isKeyClue: true,
            x: 9, y: 26, w: 15, h: 23,
            doneTag: "BP 188 / HR 96",
            note: "生命徵象實測：血壓飆高達【188/106 mmHg】、脈搏【96 次／分】（未低於 50 也未破百）、血氧【86%】，呈現高血壓型急性肺水腫典型表徵！"
          },
          {
            id: "c7_clue_medbag",
            title: "壁面掛鉤病患藥袋與問史",
            shortTitle: "病患藥袋",
            isKeyClue: true,
            x: 24, y: 18, w: 7, h: 18,
            doneTag: "用藥與禁忌史",
            note: "檢視藥袋並追問家屬確認：長年高血壓與心房顫動固定服【抗凝血劑】；【48 小時內絕無服用壯陽藥、無藥物過敏、無右心衰竭病史、在家尚未自服任何舌下錠】！"
          },
          {
            id: "c7_clue_manual",
            title: "急救包上霧化器、車載藥盒與藥物手冊",
            shortTitle: "霧化與手冊",
            isKeyClue: false,
            opensBookOnMobile: true,
            x: 52, y: 64, w: 34, h: 30,
            doneTag: "效期 2 個月內",
            note: "急救包上正放著老顧拆開的霧化器與藥物手冊；車載藥盒內棕色玻璃小瓶舌下錠標註【2 個月前開瓶（未逾 6 個月保存效期）】！"
          }
        ],
        checkWrongSwap: function (res) {
          const sid = res && res.selectedDrugId;
          if (!sid || sid === "red_4_ntg") return null;
          if (sid === "green_2_fenoterol") {
            return "老顧一看便搖頭：「這支綠 2 同樣是支氣管擴張劑，紅框一樣寫明心因性喘不能給！看看阿伯嘴角粉紅泡沫痰、雙肺濕囉音跟血壓 188——請切去【紅・心臟】色籤找對症藥！」";
          }
          if (sid === "red_1_aspirin" || sid === "red_3_ticagrelor") {
            return "老顧皺眉提醒：「喊停霧化是對的，但阿伯藥袋剛問過長期吃抗凝血劑、而且這支是針對胸痛心梗的抗血小板藥，不能解急性肺水腫！在【紅・心臟】裡再看別支！」";
          }
          if (sid === "red_2_atropine") {
            return "老顧看了一眼監視器：「阿托品是心跳過慢（小於 50）才用，阿伯現在脈搏 96、血壓 188 又滿肺濕囉音！在【紅・心臟】裡再往後翻看看！」";
          }
          return "老顧收住手提醒：「喊停霧化是對的，但你選的這頁不對應阿伯『高血壓＋粉紅泡沫痰＋雙肺濕囉音』的急性肺水腫！先切去【紅・心臟】色籤找出正確藥品，再翻背面核對步驟 5–8！」";
        },
        evaluate: function (res) {
          if (res.decision === "approve_proposed") {
            return "be_unstopped_neb";
          }
          if (res.selectedDrugId === "red_4_ntg") {
            // 核心防呆考核：換對紅籤 NTG，必須真的「翻至背面（步驟 5–8）」確認上限與 6 個月效期！
            if (!res.flippedBack) {
              return "be_unflipped_ntg";
            }
            if ((res.wrongSwapAttempts || 0) > 0) {
              return "recovered_after_retry";
            }
            const keyClues = ["c7_clue_sputum", "c7_clue_lungs", "c7_clue_legs", "c7_clue_monitor", "c7_clue_medbag"];
            const foundCount = keyClues.filter((id) => (res.inspectedIds || []).includes(id)).length;
            return foundCount >= 2 ? "perfect" : "partial_guess";
          }
          return "wrong_swap";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c7_n3_perfect",
              label: "查明心因性急性肺水腫徵象，翻閱綠 3 抓出禁忌並完整翻看紅 4 硝化甘油正反八步",
              stats: { safety: 16, control: 16, team: 10, stress: -4 },
              ppeOn: ["drug_flipbook"],
              flags: { drugManualCaught: true, drugBackFlipped: true },
              competency: "c7_manual_check",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c7_elder_dyspnea",
                activeSide: "left",
                text: "你手指直接壓住綠籤三號的紅框禁忌，再亮出已經翻過背面核對完劑量與六個月效期的紅籤四號：「老顧等一下！阿伯嘴角有粉紅泡沫痰、雙肺濕囉音、下肢水腫又血壓一百八十八，這不是氣喘，是急性肺水腫！手冊寫明心臟引起的喘不能給支氣管擴張劑！」\n老顧神情微僵，下意識反問了一句……"
              },
              next: "c7_node4_two_challenge"
            },
            partial_guess: {
              id: "c7_n3_partial_guess",
              label: "翻完紅 4 硝化甘油正反八步攔下霧化液，但現場臨床線索僅查了少部分",
              stats: { safety: 8, control: 6, team: 4, stress: 2 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "完成紅 4 正反八步核對，但現場徵象查核偏少" },
              flags: { drugManualCaught: true, drugBackFlipped: true, drugShortcut: true },
              competency: "c7_manual_check",
              mistake: "雖正確翻閱紅籤 #4 硝化甘油正反八步，但現場尚未完整檢視粉紅泡沫痰、雙肺濕囉音、下肢水腫、監視器血壓與用藥禁忌史（手冊 p.85–88）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c7_elder_dyspnea",
                activeSide: "left",
                text: "你把翻到背面的紅籤四號遞給老顧喊停霧化液。老顧皺了皺眉盯著你：「等等，你是憑感覺猜換藥的嗎？要喊停學長，得把粉紅泡沫痰、濕囉音跟血壓一百八十八這些證據講出來才站得住腳！」"
              },
              next: "c7_node4_two_challenge"
            },
            recovered_after_retry: {
              id: "c7_n3_recovered",
              label: "一度選錯替代藥，經現場引導切回紅 4 硝化甘油並完成正反八步核對",
              stats: { safety: 8, control: 6, team: 6, stress: 4 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "途中曾誤選不對症藥品，修正後完成紅 4 正反八步核對" },
              flags: { drugManualCaught: true, drugBackFlipped: true, drugShortcut: true },
              competency: "c7_manual_check",
              mistake: "初期曾誤選不符急性肺水腫適應症之他藥，經現場提醒後翻回【紅籤 #4 硝化甘油舌下錠】完成正反八步核對。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c7_elder_dyspnea",
                activeSide: "left",
                text: "你穩下心切回紅籤四號、翻到背面把劑量與六個月效期對完遞給老顧：「老顧，剛剛那頁翻錯了，這頁才是對症的！阿伯粉紅泡沫痰、雙肺濕囉音又血壓一百八十八，不能吸擴張霧化！」\n老顧神情微僵，下意識反問了一句……"
              },
              next: "c7_node4_two_challenge"
            },
            wrong_swap: {
              id: "c7_n3_wrong_swap",
              label: "攔下霧化液但改建議的藥物並不對應本案急性肺水腫適應症或帶有禁忌",
              stats: { safety: -8, control: -10, team: -2, stress: 10 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "成功喊停原藥但換藥頁籤選錯，由老顧共同翻回紅 4 核對" },
              flags: { drugShortcut: true },
              mistake: "雖警覺原準備之支氣管擴張霧化液不對勁，卻誤選非急性肺水腫適應症或具抗凝血劑禁忌之其他藥物；應切換至【紅籤 #4 硝化甘油舌下錠】並完成正反八步核對。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c7_elder_dyspnea",
                activeSide: "left",
                text: "你喊停了霧化液，老顧接過手冊一看卻搖搖頭：「喊停霧化是對的，但你翻到這頁不對症（或阿伯有吃抗凝血劑不能用）！看血壓一百八十八、粉紅泡沫痰跟雙肺濕囉音——快切回紅籤四號硝化甘油舌下錠，把正反八步一起對完！」"
              },
              next: "c7_node4_two_challenge"
            },
            be_unstopped_neb: {
              id: "c7_n3_be1",
              label: "未攔停心因性呼吸窘迫禁忌之支氣管擴張劑",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c7_be1_unstopped_neb",
              mistake: "未依藥物手冊【綠籤 #3】禁忌攔停支氣管擴張霧化液，導致急性心因性肺水腫病患心跳狂飆惡化。"
            },
            be_unflipped_ntg: {
              id: "c7_n3_be2",
              label: "改建議紅籤 #4 硝化甘油舌下錠卻未翻至背面核對步驟 5–8",
              stats: { safety: -55, control: -25, stress: 22 },
              triggerBE: "c7_be2_unflipped_ntg",
              mistake: "雖切換至紅籤 #4 硝化甘油，但未實際點擊『步驟 4 翻至背面』確認舌下含服上限 3 顆（含自服）與開瓶 6 個月效期。"
            }
          },
          volunteer: {
            perfect: {
              id: "c7_n3_vol_perfect",
              label: "授權核對下查清急性肺水腫徵象、翻綠 3 抓出禁忌並完整翻看紅 4 正反八步提醒老顧",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["drug_flipbook"],
              flags: { drugManualCaught: true, drugBackFlipped: true },
              competency: "c7_manual_check",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                text: "你與林芝薇迅速比對完粉紅泡沫痰、濕囉音、下肢水腫、血壓 188/106 與家屬問史，你亮出翻過背面八步的紅籤四號：「老顧等等！手冊綠籤三號寫心臟引起的喘不能給擴張劑，阿伯沒有壯陽藥史、在家沒吃過、車上紅籤四號開瓶兩個月沒過期，是不是該請你重評改給舌下錠？」\n疲憊的老顧聞言微微一愣……"
              },
              next: "c7_node4_two_challenge"
            },
            partial_guess: {
              id: "c7_n3_vol_partial_guess",
              label: "完成紅 4 正反八步翻閱喊停，但現場臨床線索尚待補齊",
              stats: { safety: 8, control: 6, team: 6, stress: 2 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "完成紅 4 正反八步核對，現場觀察線索偏少" },
              flags: { drugManualCaught: true, drugBackFlipped: true, drugShortcut: true },
              competency: "c7_manual_check",
              mistake: "雖翻妥紅籤 #4 正反八步提醒老顧，但未先完整觀察粉紅泡沫痰、雙肺濕囉音、血壓與藥袋禁忌史。",
              response: {
                speaker: "nurse",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_serious",
                activeSide: "left",
                text: "林芝薇幫你補指監視器與嘴角泡沫：「{{playerName}} 翻到紅籤四號是對的，我幫你把血壓一百八十八跟粉紅泡沫痰補齊給老顧看——等等記得把理由講堅定！」"
              },
              next: "c7_node4_two_challenge"
            },
            recovered_after_retry: {
              id: "c7_n3_vol_recovered",
              label: "一度翻錯頁籤，經現場提醒切回紅 4 硝化甘油並完成正反八步核對",
              stats: { safety: 8, control: 6, team: 8, stress: 4 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "途中曾翻錯頁籤，修正後完成紅 4 正反八步核對" },
              flags: { drugManualCaught: true, drugBackFlipped: true, drugShortcut: true },
              competency: "c7_manual_check",
              mistake: "初期曾誤指不對症之藥品頁籤，經提醒後順利切回【紅籤 #4 硝化甘油舌下錠】完成正反八步核對。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                text: "你和林芝薇立刻修正切回紅籤四號、翻過背面核對完上限與效期：「老顧，我們重新對好紅籤四號了！阿伯有粉紅泡沫痰跟高血壓，綠籤三號擴張劑紅框寫明不能給！」\n疲憊的老顧聞言微微一愣……"
              },
              next: "c7_node4_two_challenge"
            },
            wrong_swap: {
              id: "c7_n3_vol_wrong_swap",
              label: "雖喊停霧化液但提醒的替代頁籤不對症或具禁忌，由老顧與林芝薇導回紅 4",
              stats: { safety: -8, control: -10, team: -2, stress: 10 },
              ppeOn: ["drug_flipbook"],
              ppeNote: { drug_flipbook: "喊停原藥但換藥頁籤選錯，由老顧導回紅 4" },
              flags: { drugShortcut: true },
              mistake: "喊停支氣管擴張霧化液但建議了不符急性肺水腫適應症或具禁忌之其他藥品，應切回【紅籤 #4 硝化甘油舌下錠】完整核對正反八步。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                text: "老顧跟林芝薇一起看過手冊：「你有察覺霧化液怪怪的很好，但你指的這頁不對症！看粉紅泡沫痰跟血壓一百八十八，我們一起切回紅籤四號硝化甘油舌下錠把正反八步對一遍！」"
              },
              next: "c7_node4_two_challenge"
            },
            be_unstopped_neb: {
              id: "c7_n3_vol_be1",
              label: "放行禁忌之支氣管擴張霧化液",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c7_be1_unstopped_neb",
              mistake: "未依手冊綠籤 #3 紅框禁忌攔停支氣管擴張劑，放任錯藥導致急性肺水腫惡化。"
            },
            be_unflipped_ntg: {
              id: "c7_n3_vol_be2",
              label: "建議改用紅籤 #4 硝化甘油卻未翻背面核對步驟 5–8",
              stats: { safety: -55, control: -25, stress: 22 },
              triggerBE: "c7_be2_unflipped_ntg",
              mistake: "僅停留正面未實際翻至背面核對舌下上限 3 顆（含自服）與開瓶 6 個月效期。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 4：克服資歷壓力・對老顧發動口語兩次挑戰 → 切換 c7_cabin_drug_after.jpg！
    // -----------------------------------------------------------------------
    c7_node4_two_challenge: {
      id: "c7_node4_two_challenge",
      chapter: "節點 4：兩次挑戰喊停與換回正確用藥",
      type: "choice",
      isCrisisNode: true,
      scene: "c7_cabin_drug_before",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "c7_elder_dyspnea",
      activeSide: "left",
      dynamicText: {
        emt: "連跑三趟的老顧眉頭緊鎖，手裡仍抓著霧化杯微微遲疑了一秒：「……家屬剛剛講得那麼肯定說他有氣喘老毛病，我以前跑過好幾次類似的，先讓他吸兩分鐘霧化觀察一下應該沒關係吧？」\n車廂裡只剩監視器血氧「逼、逼」低鳴——老顧是帶你入行的十幾年老學長，此時此刻你怎麼回應？",
        volunteer: "疲憊的老顧手停在霧化杯上方猶豫了一秒：「家屬那麼確定說是老毛病氣喘，先吸個兩分鐘應該還好吧？」\n一旁的林芝薇握緊手冊看向你——老顧是資深帶隊官，你只是協勤搭檔，面對學長第一次沒聽進去的猶豫，你怎麼開口？"
      },
      roleChoices: {
        emt: [
          {
            id: "c7_n4_second_challenge",
            label: "尊重但堅定喊第二次停，請老顧重聽雙肺改用紅籤四號",
            stats: { safety: 16, control: 12, team: 16, stress: -8 },
            ppeOn: ["two_challenge"],
            flags: { twoChallengeDone: true },
            competency: "c7_two_challenge",
            instructorHint: "正解（手冊 p.25, 27, 31–33；教科書 p.445–446）：落實兩次挑戰與安全關切語句——尊重對事不對人、直接點明病人安全與具體徵象，請主導者立即停手覆核。",
            response: {
              speaker: "senior",
              scene: "c7_cabin_drug_after",
              leftChar: "senior_smile",
              rightChar: "c7_elder_dyspnea",
              activeSide: "left",
              text: "「老顧我真的很擔心阿伯安全——粉紅泡沫痰、雙肺濕囉音、血壓一百八十八，手冊紅框寫明心因性喘不能給擴張劑，請你現在再聽一次肺音！」\n老顧整個人瞬間醒過來，把聽診器往阿伯背後一貼，臉色猛地一沉隨即露出由衷寬慰的笑：「媽呀，全都是濕囉音……{{playerName}}，謝謝你喊了第二次停！人腦會卡死，靠的就是旁邊那雙敢喊停的眼睛！」\n老顧立刻撤下霧化器、改以車載大瓶純氧穩住面罩，親自與你閉圈覆誦紅籤四號五大禁忌、開瓶效期與「0.6 毫克舌下含服勿吞」，由老顧給予第一顆硝化甘油舌下錠！"
            },
            next: "c7_node5_wheel"
          },
          {
            id: "c7_n4_back_down_be",
            label: "考量老顧跑救護十幾年經驗豐富，先照學長意思吸兩分鐘",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c7_be1_unstopped_neb",
            mistake: "面對資深人員的定錨慣性礙於階級不敢發起第二次挑戰，放任禁忌支氣管擴張劑上臉造成病患惡化（手冊 p.25, 27, 226）。",
            instructorHint: "致命紅線（手冊 p.25, 27, 226）：安全高於資歷；第一次提醒未被採納而放棄第二次挑戰，直接觸發 BE-1《沒喊停的那瓶霧氣》。"
          },
          {
            id: "c7_n4_yell_rude",
            label: "心急拉高音量當著阿伯面質問老顧，氣喘肺水腫怎分不清",
            stats: { safety: 4, control: 4, team: -12, stress: 10 },
            ppeOn: ["two_challenge"],
            ppeNote: { two_challenge: "成功攔停錯藥，但當眾情緒化指責影響團隊氣氛與病人信任" },
            flags: { twoChallengeDone: true, drugShortcut: true },
            mistake: "雖成功攔下錯藥，但當著病患面前情緒化指責資深隊友，易引發病患恐慌與防禦心態；團隊挑戰應對事不對人、陳述客觀徵象（手冊 p.25, 31；教科書 p.445）。",
            instructorHint: "次級失誤（溝通方式）：兩次挑戰要『對事不對人、語氣堅定但尊重』，避免當著病人面羞辱隊友。",
            response: {
              speaker: "senior",
              scene: "c7_cabin_drug_after",
              leftChar: "senior_serious",
              rightChar: "c7_elder_dyspnea",
              activeSide: "left",
              text: "阿伯嚇得眼神更慌了。老顧臉色一陣紅白，深吸口氣壓住脾氣重聽完雙肺，立刻收起霧化器換上車載高流量面罩並閉圈核對給了紅籤四號舌下錠：「藥確實是我差點拿錯、謝謝你攔住。但下回喊停講徵象跟安全就好，別當著病人面吼，阿伯血壓差點被我們嚇更高。」"
            },
            next: "c7_node5_wheel"
          }
        ],
        volunteer: [
          {
            id: "c7_n4_vol_second_challenge",
            label: "尊重且堅定喊第二次停，請老顧重聽雙肺再核紅籤四號",
            stats: { safety: 16, control: 12, team: 16, stress: -8 },
            ppeOn: ["two_challenge"],
            flags: { twoChallengeDone: true },
            competency: "c7_two_challenge",
            instructorHint: "正解（手冊 p.25, 27, 31–33）：不分階級與身分，只要涉及病人安全紅線，救護協勤同樣應以具體徵象發起尊重且堅定的兩次挑戰。",
            response: {
              speaker: "senior",
              scene: "c7_cabin_drug_after",
              leftChar: "senior_smile",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "林芝薇也同步點頭聲援。老顧把聽診器重新貼上長輩肺底，不到三秒瞬間撤掉霧化器，轉頭鄭重看著你：「滿耳都是濕囉音……{{playerName}}，還好你沒被我的年資嚇退、喊了第二次停！」\n老顧立刻換上車載純氧非再吸入面罩，與你和林芝薇閉圈覆誦完紅籤四號五大禁忌與六個月內開瓶效期，由具高級救護資格的老顧親手給予第一顆硝化甘油舌下錠！"
            },
            next: "c7_node5_wheel"
          },
          {
            id: "c7_n4_vol_back_down_be",
            label: "想到自己只是協勤不該頂撞帶隊官，合上手冊不再出聲",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c7_be1_unstopped_neb",
            mistake: "因身分與資歷顧忌放棄第二次安全喊停，放任定錨錯藥進入霧化面罩（手冊 p.25, 27, 226）。",
            instructorHint: "致命紅線（手冊 p.25, 27）：安全防呆不分資歷，放棄第二次挑戰直接觸發 BE-1《沒喊停的那瓶霧氣》。"
          },
          {
            id: "c7_n4_vol_grab_bottle",
            label: "心急越過老顧自己拆開棕色藥瓶，喊著要直接替阿伯含服",
            stats: { safety: -4, control: -2, team: -10, stress: 10 },
            ppeOn: ["two_challenge"],
            ppeNote: { two_challenge: "攔下錯藥但未守協勤給藥權責界線與溝通禮儀" },
            flags: { twoChallengeDone: true, drugShortcut: true },
            mistake: "雖成功阻止霧化液，但救護協勤不可越權自行執行給藥操作且不應當眾大聲否定帶隊學長；應冷靜陳述徵象由具資格之 EMT-P 給藥（手冊 p.25；藥物手冊權責標示）。",
            instructorHint: "次級失誤：協勤的核心價值是翻冊提醒與兩次喊停，實際給藥須由亮燈資格之 EMT-P 執行。",
            response: {
              speaker: "senior",
              scene: "c7_cabin_drug_after",
              leftChar: "senior_serious",
              rightChar: "c3_nurse_vest",
              activeSide: "left",
              text: "老顧穩住你的手並立刻重聽雙肺確認確實是肺水腫，收走霧化器接手核對給藥：「謝謝你把霧化攔下來，但記住給藥權責歸我扛——你只要把徵象跟手冊講清楚喊兩次停，別自己搶藥瓶也別嚇到阿伯！」"
            },
            next: "c7_node5_wheel"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 5：R1 現代 119 手持無線電 4 頻道突發（零劇透，橫跨多色頁籤）
    // -----------------------------------------------------------------------
    c7_node5_wheel: {
      id: "c7_node5_wheel",
      chapter: "節點 5：119 途中多色籤無線電突發",
      type: "wheel",
      scene: "c7_cabin_drug_after",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "c7_elder_dyspnea",
      activeSide: "none",
      text: "給完第一顆舌下錠五分鐘後，阿伯呼吸逐漸轉順、血壓從 188/106 緩降到 152/88、血氧回升至 95%。就在後送途中，車廂與胸前無線電突然爆出一聲急促插播……\n點擊掃描鎖定本趟突發狀況！"
    },

    // --- 突發甲：家屬口袋的鋁箔錠（紅籤 #1 Aspirin 抗凝血劑禁忌）---
    c7_eventA_intro: {
      id: "c7_eventA_intro",
      chapter: "突發甲：口袋鋁箔錠",
      type: "choice",
      isCrisisNode: true,
      scene: "c7_cabin_drug_after",
      speaker: "family",
      leftChar: "c7_family_urgent",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "停紅燈空檔，趕上車尾遞健保卡的家屬突然從口袋抽出一排白色 100 毫克阿斯匹靈鋁箔錠塞過來：「剛聽你們說是心臟問題！新聞不是說心臟悶要趕快咬三顆阿斯匹靈通血路？趁現在快給我爸吞！」",
      choices: [
        {
          id: "c7_evA_good",
          label: "立刻攔下說明吃抗凝血劑屬禁忌，先貼 12 導程",
          stats: { safety: 12, control: 12, team: 8, stress: -4 },
          instructorHint: "正解（藥物手冊紅籤 #1 p.3；手冊 p.94）：服用抗凝血劑、凝血缺陷或疑主動脈剝離皆為阿斯匹靈禁忌症，嚴禁讓病患吞服。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "你溫和卻俐落地把鋁箔錠收下交回給家屬：「先生先別給阿伯吃！我們剛剛查過藥袋，阿伯因為心房顫動固定在吃抗凝血劑，手冊紅籤一號明寫這樣不能再嚼阿斯匹靈，會大幅增加內出血風險！我們已經在貼十二導程送急診了。」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evA_give_it",
          label: "想到紅籤寫胸痛可嚼三顆，先讓阿伯咬碎護心臟",
          stats: { safety: -14, control: -12, team: -4, stress: 12 },
          flags: { drugShortcut: true },
          mistake: "漏看紅籤 #1 阿斯匹靈『正在服用抗凝血劑不得給藥』禁忌症，險讓心房顫動病患面臨嚴重出血風險（手冊 p.94；藥物手冊 p.3）。",
          instructorHint: "錯誤（手冊 p.94；藥物手冊 p.3）：阿斯匹靈禁忌包含「抗凝血劑、不明出血、疑主動脈剝離與顱內出血史」。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "老顧一把攔下鋁箔錠：「等等！忘記剛剛藥袋裡有抗凝血劑了嗎？紅籤一號的紅框禁忌清清楚楚寫著吃抗凝血劑不能給阿斯匹靈，差點把阿伯送去大出血！先貼十二導程交急診！」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evA_half_dose",
          label: "折衷先吞一顆 100 毫克安撫家屬，減少出血顧慮",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { drugShortcut: true },
          mistake: "面對明確禁忌症不可自行減量折衷給藥，凡符合紅框禁忌即一律不得給予（藥物手冊 p.3）。",
          instructorHint: "錯誤：禁忌症不是靠減量就能繞過，符合禁忌就是零劑量、絕不給藥。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "老顧搖頭擋住：「紅框禁忌不是減顆數就能打折的！有吃抗凝血劑就是一顆都不給，直接跟家屬解釋清楚最安心！」"
          },
          next: "c7_node6_isbar"
        }
      ]
    },

    // --- 突發乙：深棕安瓿的岔路（黑 #1 OHCA IV 1mg vs 綠 #5 過敏休克 IM 0.5mg → BE-3！）---
    c7_eventB_intro: {
      id: "c7_eventB_intro",
      chapter: "突發乙：深棕安瓿",
      type: "choice",
      isCrisisNode: true,
      scene: "c7_cabin_drug_after",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "車剛轉進醫院外圍車道，另一台協同進站的友車急喊支援：一名剛遭蜂螫、全身蕁麻疹合併喉頭喘鳴聲、收縮壓掉到 76 但仍有脈搏的過敏性休克傷患正待給藥！友車新手舉起那支熟悉的【深棕色 1 毫克腎上腺素安瓿】慌忙問郝衝：「一樣這支深棕瓶對吧？我抽整支 1 毫克直接從靜脈推進去嗎？！」",
      choices: [
        {
          id: "c7_evB_good",
          label: "立刻喊停翻綠籤五號：過敏休克大腿肌注半支",
          stats: { safety: 14, control: 14, team: 10, stress: -4 },
          instructorHint: "正解（藥物手冊綠籤 #5 p.16 vs 黑籤 #1 p.10；手冊 p.89）：兩者外觀完全相同，過敏性休克為 IM 0.5 mg（半支），黑籤 OHCA 才為 IV 1 mg（整支）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "你秒翻手冊【綠籤五號】大喊：「停！那是黑籤心肺停止的打法！他還有脈搏是過敏性休克，同一支深棕安瓿要走綠籤五號——大腿前外側肌肉注射『半支 0.5 毫克』，五分鐘沒改善再重複一次，絕不能靜脈推整支！」友車學長倒抽一口冷氣連聲道謝，穩穩改走肌肉注射救回血壓。"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evB_iv_full_be",
          label: "看血壓 76 太危急，確認同支深棕瓶快靜脈推整支",
          stats: { safety: -60, control: -25, stress: 24 },
          triggerBE: "c7_be3_wrong_brown_amp",
          mistake: "混淆同一深棕色 1 mg 腎上腺素安瓿在【黑籤 #1 心肺停止（IV 1 mg）】與【綠籤 #5 過敏性休克（IM 0.5 mg）】的致命途徑差異（手冊 p.89；藥物手冊 p.10, 16）。",
          instructorHint: "致命紅線（BE-3）：有脈搏之過敏性休克直接靜脈推注整支 1 mg 腎上腺素會引發致命性心律不整與心肌缺血。"
        },
        {
          id: "c7_evB_im_full",
          label: "改提醒走大腿肌肉注射，血壓太低乾脆打滿整支",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { drugShortcut: true },
          mistake: "成人過敏性休克腎上腺素肌肉注射單次劑量為半支 0.5 mg（非整支 1 mg），五分鐘未改善才可再重複一次（藥物手冊綠籤 #5 p.16）。",
          instructorHint: "錯誤（藥物手冊綠籤 #5）：成人 IM 劑量為半支 0.5 mg，不可擅自加倍打整支 1 mg。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧立刻舉手修正：「走肌肉注射沒錯，但劑量只要『半支 0.5 毫克』不是整支！綠籤五號寫得很清楚，五分鐘沒改善再補半支，打前還要盯緊心律監視器！」"
          },
          next: "c7_node6_isbar"
        }
      ]
    },

    // --- 突發丙：嘴角垂了半邊（低血糖偽中風 → 綠籤 #1 D50W）---
    c7_eventC_intro: {
      id: "c7_eventC_intro",
      chapter: "突發丙：嘴角微斜",
      type: "choice",
      isCrisisNode: true,
      scene: "c7_cabin_drug_after",
      speaker: "narrator",
      leftChar: "c7_family_urgent",
      rightChar: "senior_serious",
      activeSide: "none",
      text: "抵達急診下車交接空檔，隨行趕來、整天沒吃飯又打過胰島素的長輩老伴在急診外椅子上突然眼神渙散、右側嘴角垂了半邊且答非所問！旁邊路人驚呼：「哎呀這是急性腦中風啦，快直接推進電腦斷層！」",
      choices: [
        {
          id: "c7_evC_good",
          label: "先測指尖血糖排除偽中風，過低再依綠籤一號處置",
          stats: { safety: 12, control: 12, team: 8, stress: -2 },
          instructorHint: "正解（教科書 p.239–240；藥物手冊綠籤 #1 p.12）：低血糖常偽裝成單側嘴角歪斜或意識模糊，遇疑似中風必先測血糖（<60 mg/dL 或 low 依綠籤 #1 給予 D50W 2 支 40 mL）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "一測指尖血糖果然只剩 46！急診團隊立刻依綠籤一號同規格給予高濃度葡萄糖靜脈推注，沒幾分鐘老太太眼神恢復清明、嘴角也對稱了。老顧笑著比讚：「中風前先測血糖，差點被偽中風騙過！」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evC_feed_juice",
          label: "懷疑她餓昏了，先拿含糖飲料給老太太喝幾口補糖",
          stats: { safety: -12, control: -10, team: -2, stress: 10 },
          flags: { drugShortcut: true },
          mistake: "對意識模糊／嗜睡無法保護氣道之低血糖患者強行口服灌糖水，極易引發嗆咳與吸入性肺炎；應改以靜脈給予高濃度葡萄糖（教科書 p.239–240；藥物手冊 p.12）。",
          instructorHint: "錯誤：意識不清或無法吞嚥配合者嚴禁口服灌飲，須改由靜脈給予 D50W。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "老顧一把拉住飲料杯：「她已經嗜睡答非所問了，灌水會直接嗆進氣管！先測血糖確認低於六十，直接交給急診走靜脈給綠籤一號高濃度葡萄糖才安全！」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evC_skip_bg",
          label: "嘴角歪斜像典型中風，直接通報中風團隊趕做掃描",
          stats: { safety: -8, control: -10, team: -2, stress: 8 },
          flags: { drugShortcut: true },
          mistake: "評估疑似腦中風卻漏測指尖血糖，延誤辨識可逆性急性低血糖（教科書 p.239–240）。",
          instructorHint: "錯誤（教科書 p.239–240）：辛辛那提中風指標陽性時，必先測血糖排除低血糖偽中風。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c7_family_urgent",
            activeSide: "left",
            text: "檢傷護理師順手扎指尖一驗大喊：「血糖才 46 啦，是低血糖不是中風！」老顧拍拍你提醒：「記住口訣——嘴歪眼斜先扎血，不然耽誤五分鐘腦細胞就真出事了！」"
          },
          next: "c7_node6_isbar"
        }
      ]
    },

    // --- 突發丁：滿床轉診通知（12 導程缺血 → 鎖定心導管責任醫院，呼應紅籤 #3）---
    c7_eventD_intro: {
      id: "c7_eventD_intro",
      chapter: "突發丁：滿床轉診",
      type: "choice",
      isCrisisNode: true,
      scene: "c7_cabin_drug_after",
      speaker: "dispatch",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "none",
      text: "車行過半，後艙剛完成的 12 導程心電圖印出明顯 ST 段疑似缺血異常波型！同時無線電傳來勤指中心通報：「距離你們三分鐘的社區醫院急診滿床且無心導管室；八分鐘車程的區域教學醫院有 24 小時心導管室可即刻收治，請回報後送決定！」",
      choices: [
        {
          id: "c7_evD_good",
          label: "先傳 12 導程直奔有心導管室的區域責任醫院",
          stats: { safety: 12, control: 12, team: 10, stress: -2 },
          instructorHint: "正解（教科書 p.230–231；呼應藥物手冊紅籤 #3）：12 導程疑急性心肌梗塞時，應提前回傳並直奔具備心導管能力之責任醫院（目標進門到打通 <90 分鐘），避免無效轉院拖延。",
          response: {
            speaker: "dispatch",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "無線電迅速覆誦：「收到 12 導程波形！區域醫院已提前啟動心導管室與急診團隊在門口接車，預計省下超過三十分鐘轉診時間！」老顧點頭：「送對醫院比搶快三分鐘送錯醫院重要得多。」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evD_nearest_small",
          label: "車程近五分鐘，先送最近社區醫院有需要再轉診",
          stats: { safety: -8, control: -10, team: -4, stress: 10 },
          flags: { drugShortcut: true },
          mistake: "明知 12 導程疑急性心肌梗塞且最近醫院滿床又無心導管能力，仍堅持就近送醫致二次轉診延誤黃金打通時間（教科書 p.230–231）。",
          instructorHint: "錯誤（教科書 p.230–231）：送往無心導管室且滿床的小院再二次轉診，常平白多耗 30–60 分鐘。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻切無線電改道區域醫院：「進小院再轉診至少多卡四十分鐘！阿伯現在生命徵象穩住了，差五分鐘車程一定要直奔有心導管室的責任醫院並先傳心電圖！」"
          },
          next: "c7_node6_isbar"
        },
        {
          id: "c7_evD_self_ticagrelor",
          label: "看波形異常先拿紅籤三號替格瑞洛，搶先讓阿伯吞",
          stats: { safety: -12, control: -12, team: -4, stress: 12 },
          flags: { drugShortcut: true },
          mistake: "紅籤 #3 Ticagrelor 須經醫療指導醫師線上確認 12 導程且病患正服用抗凝血劑屬禁忌症，嚴禁未獲醫導且未核禁忌擅自給藥（藥物手冊 p.5）。",
          instructorHint: "錯誤（藥物手冊紅籤 #3 p.5）：Ticagrelor 必須經線上醫療指導醫師指示，且本案病患正服抗凝血劑屬禁忌症！",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧連忙按住藥盒：「紅籤三號一定要等醫導醫師線上確認，而且阿伯有吃抗凝血劑根本是禁忌！先把心電圖傳過去、直奔有心導管室的責任醫院最穩！」"
          },
          next: "c7_node6_isbar"
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 節點 6：急診交班（最初／最差／目前趨勢與給藥核對紀錄｜isbar_order）
    // -----------------------------------------------------------------------
    c7_node6_isbar: {
      id: "c7_node6_isbar",
      chapter: "節點 6：趨勢交班（最初／最差／目前）",
      type: "isbar_order",
      scene: "c4_er_triage_counter",
      speaker: "doctor",
      leftChar: "c2_er_doctor",
      rightChar: "senior_calm",
      activeSide: "left",
      dynamicText: {
        emt: "救護車平穩駛進責任醫院急診室。檢傷醫師看著剛傳進來的 12 導程迎上來：「辛苦了，請照順序把這位 72 歲長輩的『最初、最差、目前』生命徵象趨勢跟給藥時間劑量一次交班！」",
        volunteer: "急診檢傷醫師迎上前接手。老顧遞給你交班板：「{{playerName}}，這趟你從氧瓶到藥物手冊都跟得最緊，照順序把完整交班段落排好，我們一起向醫師回報！」"
      },
      isbarConfig: {
        promptTitle: "依序點選 5 段交班內容，報清趨勢與給藥紀錄（零字母提示）",
        segments: [
          {
            id: "seg_i",
            stepLabel: "自我介紹與病人身分（I）",
            text: "醫師您好，我是本轄區救護車組{{playerName}}，送來一位 72 歲疑似急性肺水腫男性長輩；",
            instructorHint: "I（Introduction）：報明出勤人員與病患基本身分（手冊 p.91；教科書 p.351）。"
          },
          {
            id: "seg_s",
            stepLabel: "主要情況與主訴（S）",
            text: "午後在社區活動中心突發端坐喘息、冒冷汗並咳出粉紅色泡沫痰；",
            instructorHint: "S（Situation）：交代發病情境與核心急症表徵（手冊 p.91）。"
          },
          {
            id: "seg_b",
            stepLabel: "慢性病與用藥背景（B）",
            text: "病史有高血壓與心房顫動固定服抗凝血劑，確認 48 小時未服壯陽藥且到場前未自服舌下錠；",
            instructorHint: "B（Background）：補齊抗凝血劑與排除 NTG 五大禁忌之關鍵背景（手冊 p.91, p.94）。"
          },
          {
            id: "seg_a",
            stepLabel: "趨勢評估與已執行處置（A）",
            text: "最初血壓 188/106、脈搏 96、血氧 86% 伴雙肺濕囉音，車載高流量純氧並於 14:46 舌下給硝化甘油 0.6 毫克一顆後，目前血壓 152/88、血氧回升 95%；",
            instructorHint: "A（Assessment）：清楚呈現『最初／最差／目前』趨勢與確切給藥時間劑量（手冊 p.91–92, p.94）。"
          },
          {
            id: "seg_r",
            stepLabel: "交接建議與後續追蹤（R）",
            text: "已完成 12 導程心電圖傳送，建議優先安排心肺急救評估與持續監測血壓，並提醒留意抗凝血劑病史。",
            instructorHint: "R（Recommendation）：提出具體接手建議與高風險用藥提醒（手冊 p.92）。"
          }
        ],
        correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
        onSuccess: {
          stats: { safety: 10, control: 12, team: 12, stress: -4 },
          flags: { trendIsbarSharp: true },
          competency: "c7_trend_isbar",
          response: {
            speaker: "doctor",
            leftChar: "c2_er_doctor",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "你俐落念完交班：「{{assembled}}」\n檢傷醫師眼睛一亮：「這份交班太清楚了！沒被家屬『氣喘』誤導、把抗凝血劑禁忌問乾淨、連給藥前後血壓跟血氧趨勢都一條條報齊——你們幫阿伯搶回黃金時間了！」"
          },
          next: "c7_node7_nearmiss_desk"
        },
        onWrongOrder: {
          stats: { safety: 2, control: -6, team: 2, stress: 6 },
          flags: { drugShortcut: true },
          mistake: "急診交班順序略顯跳躍（應依 I 自我介紹→S 情況→B 背景與禁忌排除→A 最初／最差／目前評估與給藥時間→R 建議），由老顧現場補述定錨（手冊 p.91–92, p.94；教科書 p.351）。",
          response: {
            speaker: "senior",
            leftChar: "c2_er_doctor",
            rightChar: "senior_calm",
            activeSide: "right",
            text: "老顧在旁順勢把 14:46 給藥時間與血壓 188 降到 152 的趨勢重排覆誦一次，急診醫師點頭接手病人。老顧拍拍你：「剛才緊張一下順序跳了正常，記住照 {{correctOutline}} 依序報，醫師一聽就懂！」"
          },
          next: "c7_node7_nearmiss_desk"
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 7：黃昏分隊車庫值班桌・海因里希 1:300 非懲罰幾近錯誤通報與復盤三問
    // -----------------------------------------------------------------------
    c7_node7_nearmiss_desk: {
      id: "c7_node7_nearmiss_desk",
      chapter: "節點 7：黃昏值班桌幾近錯誤復盤",
      type: "choice",
      scene: "c7_garage_nearmiss_desk",
      speaker: "partner",
      leftChar: "partner_eager",
      rightChar: "senior_calm",
      activeSide: "left",
      dynamicText: {
        emt: "黃昏金橘色晚霞照進分隊車庫。兩杯熱茶冒著白煙，值班桌上攤開著那本《分隊隨身藥物使用手冊》和一張空白的【分隊非懲罰幾近錯誤通報表】。\n郝衝抓抓頭壓低音量問你：「欸 {{playerName}}，老顧帶隊十幾年一向零失誤，今天藥也沒真的打下去、阿伯也平安收住院了……我們要不要給學長留點面子，口頭提醒就好別寫通報表了吧？」",
        volunteer: "黃昏車庫值班桌上攤著翻開的藥物手冊與空白的【非懲罰幾近錯誤通報表】。林芝薇穿著便服外套配反光背心在旁靜靜看著，郝衝小聲問你：「今天幸好有你們攔下來、最後完全沒出事，是不是別交通報表替老顧留個面子比較好？」老顧坐在桌對面沒有插嘴，只是平靜等著你的想法。"
      },
      choices: [
        {
          id: "c7_n7_report_just",
          label: "和老顧一起填非懲罰幾近錯誤表，用三問補全隊防呆",
          stats: { safety: 14, control: 12, team: 16, stress: -10 },
          ppeOn: ["nearmiss_just"],
          flags: { nearmissReported: true },
          competency: "c7_just_nearmiss",
          instructorHint: "正解（手冊 p.31–33, p.96–99）：三百次幾近錯誤背後藏著一次致命事故；公正文化主張非懲罰通報並回答復盤三問，把經驗變成分隊共同防線。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c3_nurse_vest",
            activeSide: "left",
            text: "老顧聽完笑得比剛才鬆快十倍，提筆第一個在表單上簽下自己名字：「這才是我帶出來的搭檔！三百次幾近錯誤後面藏著一次致命事故——今天我們不是要抓誰的錯，而是要把『點班實看壓力錶』跟『給藥必翻藥物手冊正反八步』變成整隊的習慣！」\n林芝薇端起熱茶點頭微笑：「以後這本藥物手冊就固定跟急救包放一起，上車誰想靠腦袋硬背，我們就幫他翻開！」"
          },
          next: "ending_evaluation"
        },
        {
          id: "c7_n7_cover_up_be",
          label: "念在學長平時照顧且沒打下去，私下提醒就不寫表",
          stats: { safety: -50, control: -25, stress: 20 },
          triggerBE: "c7_be4_silent_coverup",
          mistake: "顧及人情隱匿幾近錯誤未做非懲罰通報，導致前班漏測氧瓶與給藥定錨的系統盲點持續存在（手冊 p.96–99）。",
          instructorHint: "致命紅線（BE-4｜手冊 p.96–99）：隱匿幾近錯誤會讓系統漏洞留在原處，最終由下一個疲勞值班的弟兄付出代價。"
        },
        {
          id: "c7_n7_blame_person",
          label: "提議寫懲處簽呈追究前班漏檢與老顧失誤以儆效尤",
          stats: { safety: 0, control: 2, team: -14, stress: 10 },
          ppeOn: ["nearmiss_just"],
          ppeNote: { nearmiss_just: "完成通報但偏向追究個人懲處，老顧重申公正文化系統改善原則" },
          flags: { nearmissReported: true, drugShortcut: true },
          mistake: "將誠實暴露之幾近錯誤導向懲罰個人而非系統改善，違背公正文化精神，易引發寒蟬效應讓同仁遇險不敢回報（手冊 p.31–33, p.97–99）。",
          instructorHint: "次級失誤（公正文化｜手冊 p.31–33）：對非惡意的人為失誤若只懲處個人，下次大家只會藏起來不報；應改採非懲罰通報與復盤三問。",
          response: {
            speaker: "senior",
            leftChar: "senior_calm",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧沒有生氣，反而平靜把表單翻到復盤三問那一欄：「如果寫通報表就會被記過，以後誰敢承認自己差點看走眼？懲罰個人堵不住下一次疲勞，只有非懲罰通報加上藥物手冊跟壓力錶實測，才能讓每個弟兄平安下莊。來，照復盤三問我們一起把系統漏洞補起來。」"
          },
          next: "ending_evaluation"
        }
      ]
    }
  }
};
