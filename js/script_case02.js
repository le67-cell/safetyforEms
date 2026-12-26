/**
 * 活著返隊｜All Buddies Come Back Home! — 第二卷劇本：《深夜階梯：鬆脫的扣環》
 * =========================================================================
 * 【教學與倫理設計基準】
 * 1. 去識別化改編台灣搬運椅滑落事故反思：完全匿名化（無真實縣市、路段、店家、醫院與個資），
 *    採內政部消防署「公正文化（Just Culture）」視角聚焦系統風險與流程防護。
 * 2. 官方教材依據：
 *    - 《救護安全手冊》p.7（班前功能測試）、p.17（重體型人力支援與環境風險評估）、
 *      p.18（閉圈溝通與敢言文化）、p.77（車廂零飛射物與安全帶）、
 *      p.98（「運送本身即是醫療」、擔架雙鎖點喀噠確認、三點束帶）、
 *      p.99（ISBAR 60 秒結構化交班、途中事件與意識惡化誠實揭露）。
 *    - 參考教科書 p.169–171（搬運椅雙手胸前交叉、扣妥束帶、頭端統一發口令、護腰搬運姿勢）。
 * 3. 全篇遵守台灣消防救護日常口語、每局 Fisher-Yates 隨機洗牌、無劇透羅盤與真實合理誘答。
 */
window.CASE_02 = {
  id: "case02_stair_carry",
  volumeTag: "第二卷",
  shortTitle: "深夜階梯",
  themeBadge: "搬運安全・誠實交班",
  title: "第二卷・深夜階梯：鬆脫的扣環",
  subtitle: "重體型意識改變病人・窄梯搬運與誠實交班實務演練",
  summary: "凌晨 00:50 無電梯二樓餐廳聚餐民眾突發意識改變，演練搬運椅三點束帶、頭端統一口令、擔架鎖點與誠實交班。",
  tacticalMapId: "stair2f",
  tacticalZoomTitle: "二樓轉角窄梯（85cm）・搬運隊形戰術圖",
  tacticalChoicePrefix: "隊形",
  ppePanelLabel: "搬運安全檢核（點擊看說明）",
  ppeSectionTitle: "搬運安全檢核",
  ppeStatusLabels: { on: "已落實", off: "未核對", offLong: "未核對", unavailable: "不適用", unavailableLong: "不適用" },
  stationTrackNodes: ["intro_dispatch", "intro_senior", "node1_prep"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 20 },
  initialFlags: {
    checkedChair: false,
    hasIntel: false,
    didBrief: false,
    rushedPrep: false,
    calledBackup: false,
    usedThreePointStraps: false,
    goodCarryForm: false,
    stretcherLocked: true,
    disclosedHonest: false
  },
  statLabels: {
    safety: "安全防護",
    control: "搬運精準",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "mask_gloves",
      name: "口罩與手套",
      shortName: "口罩手套",
      tier: "standard",
      icon: "gloves",
      desc: "基礎標準防護（PPE）：防範意識改變病人突發嘔吐物與血體液暴露（手冊 p.7、p.225）。"
    },
    {
      id: "straps_3pt",
      name: "三點束帶實測",
      shortName: "三點束帶",
      tier: "highrisk",
      icon: "strap",
      desc: "搬運椅與擔架之胸部、骨盆、下肢三點固定，扣上後必須實際回拉測試扣環咬合，且病人雙手應交叉置於胸前（手冊 p.98；參考教科書 p.170）。"
    },
    {
      id: "wheel_locks",
      name: "輪腳與滑槽鎖點",
      shortName: "輪腳鎖點",
      tier: "highrisk",
      icon: "lock",
      desc: "搬運椅展開卡榫與主擔架上車雙鎖點皆須聽見「喀噠」並前後推拉實測；車廂裝備同步固定杜絕飛射物（手冊 p.77、p.98）。"
    },
    {
      id: "head_airway",
      name: "頭頸與氣道監測",
      shortName: "頭頸監測",
      tier: "standard",
      icon: "airway",
      desc: "意識改變病人肌張力不足且隨時可能惡化或嘔吐，搬運與運送全程須持續監看氣道、呼吸音與瞳孔變化（手冊 p.98–99）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）p.7〈班前功能性實測〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.17–18〈搬運人力支援評估、閉圈溝通與敢言文化〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.77〈車廂安全帶與零飛射物原則〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.98–99〈運送即醫療、擔架鎖點與 ISBAR 誠實交班〉",
    "參考教科書 p.169–171〈搬運椅操作、頭端發口令與護腰姿勢〉"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_calm" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯 EMT", defaultSprite: "partner_eager" },
    friend: { id: "friend", name: "同桌友人", title: "聚餐同行友人", defaultSprite: "c2_friend_anxious" },
    doctor: { id: "doctor", name: "急診醫師", title: "接收醫院檢傷主治", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・搬運主手",
      summary: "擔任本趟主手，負責裝備拉測、重體型人力支援決策、搬運椅頭端統一發口令、上車雙鎖點檢核與院端 60 秒 ISBAR 誠實交班。",
      redline: "重體型與窄梯不硬扛；束帶與擔架鎖點未回拉實測不動身；發生滑偏意外絕不隱匿，立即重評並誠實揭露。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "擔任協勤安全守望夥伴：提醒學長拉測束帶扣環、提前淨空轉角雜物與擦拭微濕階梯、安撫並隔開熱心友人、協助核對擔架鎖點與提醒誠實紀錄。",
      redline: "不硬擠進 85cm 窄梯兩側搶扛重量、不多頭喊拍子干擾頭端指揮；見束帶未扣緊或發生碰傷務必勇敢開口提醒。"
    }
  ],

  chapters: [
    { id: "intro_dispatch", label: "序幕：深夜 00:50 派遣令" },
    { id: "node1_prep", label: "節點 1：班前搬運器材實測" },
    { id: "node2_scene_assess", label: "節點 2：二樓包廂評估與支援" },
    { id: "node3_chair_strap", label: "節點 3：搬運椅固定與束帶" },
    { id: "node4_tactical", label: "節點 4：轉角窄梯隊形與口令" },
    { id: "node5_loading", label: "節點 5：擔架鎖點與車廂淨空" },
    { id: "node6_wheel", label: "節點 6：途中與院端突發羅盤" }
  ],

  wheelEvents: [
    { id: "A", shortTitle: "轉角一滑", title: "突發狀況：轉角側滑與通報抉擇", instructorLabel: "搬運椅微滑擦撞後誠實揭露 vs 隱匿（新聞核心）", tag: "最後兩階過彎微滑擦碰，同桌友人沒看見", color: "#8f241f", targetNode: "eventA_intro" },
    { id: "B", shortTitle: "車廂急煞", title: "突發狀況：路口急煞與車廂慣性", instructorLabel: "行車急煞安全帶與車廂零飛射物驗證", tag: "路口機車違規切入，司機緊急重踩煞車", color: "#7c4b1e", targetNode: "eventB_intro" },
    { id: "C", shortTitle: "瞳孔生變", title: "突發狀況：途中意識驟降與打鼾聲", instructorLabel: "疑似顱內出血惡化・氣道處置與院端預警", tag: "車行過半，病人呼吸突然變沉發出打鼾聲", color: "#25495c", targetNode: "eventC_intro" },
    { id: "D", shortTitle: "急診交班", title: "突發狀況：檢傷台 60 秒關鍵交班", instructorLabel: "喧鬧急診檢傷台之 60 秒 ISBAR 結構化交班", tag: "急診同時湧入三台車，醫師要求立刻講重點", color: "#314a34", targetNode: "eventD_intro" }
  ],

  competencies: [
    { id: "c2_prep_equip", plainLabel: "出門前先拉過扣環跟椅架", label: "搬運器材功能實測與標準防護（椅鎖／束帶扣環拉測）", ref: "手冊 p.7, p.98" },
    { id: "c2_manpower_assess", plainLabel: "太重別硬扛，提早叫支援", label: "重體型與狹窄階梯搬運評估與請求人力支援", ref: "手冊 p.17；參考教科書 p.169" },
    { id: "c2_stair_sop", plainLabel: "三條束帶扣實、頭端喊口令", label: "搬運椅三點固定、頭端統一發口令與窄梯隊形", ref: "手冊 p.18, p.98；參考教科書 p.169–171" },
    { id: "c2_transport_secure", plainLabel: "擔架上車拉推確認、鋼瓶扣穩", label: "擔架上車雙鎖點「喀噠」實測與車廂零飛射物", ref: "手冊 p.77, p.98" },
    { id: "c2_honest_isbar", plainLabel: "盯緊呼吸，有狀況老實交班", label: "搬運異常誠實揭露、途中惡化預警與 60 秒 ISBAR 交班", ref: "手冊 p.18, p.99" }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "這趟先喊卡・幸好只是演練",
      comment: "老顧拍拍你肩膀：「幸好這是演練，不是真的在樓梯轉角。朋友在旁催、病人狀況急，我完全懂那種壓力——喘口氣，按回溯再走一次，把拉扣環跟喊口令練成順手動作。」"
    },
    perfectEmt: {
      seal: "準時\n交班",
      title: "08:00 準時交班・全員平安下莊",
      comment: "老顧遞給你一罐熱咖啡：「這趟搬得真穩。沒被朋友催著亂抬、扣環跟擔架鎖都真的拉過、交班重點也講得清清楚楚——病人安全到院，全部弟兄的腰也都好好的，這才叫專業。」"
    },
    perfectVolunteer: {
      seal: "準時\n交班",
      title: "08:00 準時交班・最細心的搬運守望",
      comment: "老顧笑著拍拍你：「今天真的多虧你提醒！搬運椅跟擔架出事往往就在那趕時間的十秒，有你幫忙看束帶、清轉角、盯鎖點，學長跑起救護安心多了。」"
    },
    good: {
      seal: "平安\n下莊",
      title: "平安下莊・差一點就更穩",
      comment: "老顧笑著點頭：「病人平安交到醫師手裡了！剛才那個小地方很常見，下次遇到重病人跟窄樓梯多停三秒確認，就完全不會慌。」"
    },
    nearMiss: {
      seal: "腰桿\n夠硬",
      title: "腰桿夠硬・差點扛出舊傷",
      comment: "老顧把保溫杯遞給你：「別太在意，人都平安到醫院了。不過剛才那幾步真的靠大家反應快撐過去——趁現在順一下下面的提醒，省得以後真的閃到腰或掉病人。」"
    }
  },

  nearMissStamps: [
    {
      id: "nm_iron_back",
      minMistakes: 2,
      seal: "腰桿\n夠硬",
      stampName: "腰桿夠硬・差點扛出舊傷",
      title: "腰桿夠硬・差點扛出舊傷",
      codexHint: "搬運過程出現 2 次以上非致命驚險細節卻平安到院",
      badgeNote: "今天靠好運跟體力扛過去了，但腰只有一條、扣環不能靠猜的——記住下面提醒下次更穩！",
      comment: "老顧笑著敲敲你肩膀：「年輕體力好也別這樣拚啦！剛才那兩三個細節真的算運氣不錯沒出包。趁記憶還新把下方提醒瞄一遍，下次省力又安全。」"
    }
  ],

  nodes: {
    // =========================================================================
    // 序幕：深夜派遣
    // =========================================================================
    intro_dispatch: {
      chapter: "序幕：深夜 00:50 派遣令",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "none",
      typewriter: true,
      text: "【嘟——嘟——】凌晨 00:50 車庫警鈴響起。「救護出勤！商業街老透天餐廳二樓包廂，52 歲男性聚餐起身後突然倒地、意識不清叫不太醒，現場沒有電梯！」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：深夜 00:50 派遣令",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      typewriter: true,
      dynamicText: {
        emt: "老顧抓起無線電，看了一眼正把裝備搬上車的郝衝，對你說：「{{playerName}}，二樓沒電梯、人又叫不太醒，這趟你當主手。搬運案件最常出包就是趕時間漏看小扣環——發車前還有半分鐘，先抓兩件事弄穩。」",
        volunteer: "老顧朝你招招手：「{{playerName}}，這麼晚還留下來協勤辛苦了！餐廳二樓沒電梯、人又叫不太醒，等等搬運最怕我們兩個忙中有錯。發車前覺得先補哪兩件事最安心？直接開口提醒我就對了！」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1：出勤前搬運器材與情資整備（4 選 2，每局隨機洗牌）
    // =========================================================================
    node1_prep: {
      type: "prep",
      chapter: "節點 1：車庫搬運器材實測",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      maxActions: 2,
      prepFinishNote: "（整備告一段落，救護車駛出車庫趕往商業街二樓餐廳！）",
      dynamicText: {
        emt: "鐵捲門正往上升，發車前你決定優先把哪【2 件事】做到位？",
        volunteer: "老顧一邊發動救護車一邊問你：「出門前還有點時間，{{playerName}} 你覺得先提醒我們做好哪【2 件事】比較安心？」"
      },
      rolePrepActions: {
        emt: [
          {
            id: "c2_prep_chair",
            sfx: "equip",
            label: "戴好口罩手套，展開搬運椅鎖卡榫並實拉三條束帶扣環。",
            instructorHint: "正確（手冊 p.7 班前功能性實測、p.98 搬運器材束帶扣環拉測不可僅目視打勾）。",
            ppeOn: ["mask_gloves", "straps_3pt"],
            ppeNote: {
              mask_gloves: "已配戴醫用口罩與防護手套，防意識改變病人嘔吐暴露",
              straps_3pt: "班前已實測搬運椅三條束帶扣環咬合，無鬆脫滑牙"
            },
            feedback: "你順手一拉，果然發現最下面那條腿部束帶有點扭捲，立刻拉平扣實再拉兩下確認咬牢！老顧點頭：「對，點班表不要只打勾，要真的測試過，扣環半路鬆掉就完蛋了。」",
            stats: { safety: 7, control: 10, team: 5, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "問勤指病人體型與有無嘔吐，順便確認二樓樓梯寬度。",
            instructorHint: "正確（手冊 p.17 預先評估搬運環境與重體型人力支援需求）。",
            feedback: "勤指中心很快回報：「報案友人說病人壯碩快一百公斤、剛從廁所走出來就軟倒，二樓只有一條老舊轉角木梯！」提前知道體型跟窄梯，等等就能及早抓支援。",
            stats: { safety: 5, control: 10, team: 8, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "出車前先跟老顧、郝衝對好誰站頭端發口令、不硬扛。",
            instructorHint: "優良選項（手冊 p.18 TRM 事前簡報與頭端統一指揮口令）。",
            feedback: "三個人很快對好分工，老顧順勢瞄了眼郝衝：「聽到沒，等等樓梯窄又重，不准自己喊一二三就悶頭硬扛！」",
            stats: { safety: 5, control: 6, team: 14, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "疑急性腦中風搶時間，早班點過器材直接先出車再架椅。",
            instructorHint: "逼真陷阱（以搶救腦中風時間合理化跳過班前器材拉測與標準防護，屬手冊 p.7、p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門立刻開出車庫！老顧眉頭微皺：「想替病人搶黃金時間是對的，但搬運椅扣環沒實測、手套沒先戴，等下真的卡在二樓樓梯反而更慢更危險！」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "急著搶時間只信早班點表、沒親手拉測束帶扣環也沒先戴好口罩手套；發車前多花二十秒實測才不會半路掉鏈子。"
          }
        ],
        volunteer: [
          {
            id: "c2_prep_chair",
            sfx: "equip",
            label: "「我戴口罩手套，幫拉搬運椅試扣三條束帶跟卡榫。」",
            instructorHint: "正確（協勤主動協助標準防護與搬運椅扣環功能實測，手冊 p.7, p.98）。",
            ppeOn: ["mask_gloves", "straps_3pt"],
            ppeNote: {
              mask_gloves: "已戴好口罩與手套",
              straps_3pt: "協勤出車前已實測拉緊搬運椅三條束帶與卡榫"
            },
            feedback: "你一拉就發現腿部束帶有點卡住沒穿正，立刻順好拉測確認扣死！「還好你有試拉！」老顧豎起大拇指：「點班表不要只打勾，要真的測試過！」",
            stats: { safety: 7, control: 10, team: 12, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "「老透天樓梯很窄，先請勤指問體型好決定叫支援？」",
            instructorHint: "正確（主動提醒評估重體型與狹窄地形人力支援，手冊 p.17）。",
            feedback: "老顧立刻呼叫勤指中心，很快回傳：「病人偏壯碩將近一百公斤、疑似剛喝過酒突然意識不清，二樓只有老舊轉角窄梯！」提前掌握重量，心裡有底多了。",
            stats: { safety: 5, control: 10, team: 12, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "「等等我幫清動線、顧轉角跟頭頸，口令交頭端喊？」",
            instructorHint: "優良選項（協勤明確自身安全守望角色並確認單一口令分工，手冊 p.18；參考教科書 p.171）。",
            feedback: "老顧點頭笑說：「這樣最穩！搬運最怕三個人各自喊拍子或熱心硬擠，你幫我們看住前方台階跟家屬，我們就能專心顧重心。」",
            stats: { safety: 5, control: 6, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "「叫不醒很趕，器材剛剛瞄過都在，先衝過去路上戴？」",
            instructorHint: "逼真陷阱（以病情緊急與目視器材在車上省略功能拉測，屬手冊 p.7, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝直接催油門出發！老顧搖搖頭看你：「緊張病人很正常，不過協勤最大的價值就是幫我們把容易漏掉的扣環拉測先盯住，用眼睛看真的看不出扣環有沒有滑牙。」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "急著趕場只用瞄的沒實拉扣環也沒先戴好防護；搬運器材一定要親手拉過才敢上樓。"
          }
        ]
      },
      next: "node2_scene_assess"
    },

    // =========================================================================
    // 節點 2：二樓包廂初評與人力支援決策
    // =========================================================================
    node2_scene_assess: {
      chapter: "節點 2：二樓包廂評估與人力支援",
      scene: "c2_restaurant_2f",
      speaker: "friend",
      leftChar: "senior_calm",
      rightChar: "c2_friend_anxious",
      activeSide: "right",
      dynamicText: {
        emt: "進到二樓包廂，52 歲男性病人倒在圓桌旁，體型壯碩約 95 公斤、滿臉潮紅冒冷汗、對痛才會含糊呻吟（嗜睡意識改變）。往樓梯口一瞄：老舊木梯寬僅約 85 公分、還有 90 度轉角，地板沾了茶水微濕。兩位壯漢友人已經捲起袖子喊：「快一點！我們幫你們直接抬下去啦！」",
        volunteer: "進到二樓包廂，你看到 52 歲壯碩男性倒在圓桌旁（約 95 公斤），叫不太醒、對痛只含糊哼一聲。你順眼看了一下外面樓梯：僅寬約 85 公分的 90 度轉角窄木梯，地上還微濕。兩位熱心友人已經彎腰要伸手幫忙抬，郝衝看了老顧一眼似乎在猶豫要不要借力搶快……"
      },
      roleChoices: {
        emt: [
          {
            label: "先給氧穩氣道、請友人退開，加派鄰近分隊支援並清轉角。",
            instructorHint: "正確（手冊 p.17 遇重體型與困難地形務必主動請求人力支援，勿讓未受訓民眾扛重；同時穩定氣道與環境）。",
            ppeOn: ["head_airway"],
            ppeNote: { head_airway: "已先評估意識與氣道給氧，啟動全程頭頸與呼吸追蹤" },
            stats: { safety: 7, control: 12, team: 10, stress: -5 },
            flags: { calledBackup: true },
            competency: "c2_manpower_assess",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "老顧一邊接上氧氣一邊對焦急的友人沉穩解釋：「我們先給氧穩住呼吸，已叫隔壁分隊弟兄三分鐘內趕來一起安全搬，才不會在窄梯摔傷他！」友人聽懂後點頭退開，沒幾分鐘支援同仁便抵達樓下待命。"
            },
            next: "node3_chair_strap"
          },
          {
            label: "先給氧，借兩位壯漢友人各抬一腳四人立刻搬下樓搶快。",
            instructorHint: "逼真誘答（想省下幾分鐘等支援，但未受訓民眾發力不均、喝過酒或遇轉角突然鬆手極易導致病人墜落與隊員閃腰，手冊 p.17）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "想借壯漢朋友幫忙省時間，但喝過酒又沒練過口令的熱心路人一步踏錯反而更容易摔病人；改請他們幫忙清空一樓走道，搬運還是等專業支援。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "剛起身試提三秒，其中一位喝了酒的友人腳一滑差點鬆手！老顧連忙喊停穩住：「謝謝大哥好意，樓梯太滑我們請專業弟兄來！」他低聲提醒你：「沒受過搬運訓練又可能喝過酒，半路一鬆手全部重量會瞬間砸在我們跟病人身上！」"
            },
            next: "node3_chair_strap"
          },
          {
            label: "怕等支援延誤搶救，叫郝衝別等兩人彎腰直接扛下樓！",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷雙人硬抬＋彎腰施力，於窄梯轉角閃腰並造成病人失衡（手冊 p.17；參考教科書 p.169）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "95 公斤加窄濕轉角梯兩個人硬扛太容易閃腰又摔到病人；及早喊附近分隊支援才是真專業。",
            triggerBE: "c2_be2_waist_injury"
          }
        ],
        volunteer: [
          {
            label: "「學長先叫附近分隊支援！我請友人退開並擦乾水漬。」",
            instructorHint: "正確（協勤主動提醒重體型請求人力支援，並承擔淨空轉角與安撫民眾任務，手冊 p.17）。",
            ppeOn: ["head_airway"],
            ppeNote: { head_airway: "協助老顧建立給氧空間並持續觀察病人呼吸與頭頸" },
            stats: { safety: 7, control: 12, team: 14, stress: -5 },
            flags: { calledBackup: true },
            competency: "c2_manpower_assess",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "「這提醒太關鍵了！」老顧立刻無線電加派鄰近分隊支援，你則有禮貌地請友人退到桌邊並擦乾轉角水漬。幾分鐘內支援人員就趕到樓下接應，氣氛也跟著穩定下來。"
            },
            next: "node3_chair_strap"
          },
          {
            label: "「兩位朋友很壯又熱心，請他們各抓腳端一起早點抬？」",
            instructorHint: "逼真誘答（出於熱心分擔重量，但未受訓且可能飲酒的民眾施力不同步，在 85cm 窄梯極易失手，手冊 p.17）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "熱心朋友喝了酒又沒配合過口令，一起上窄梯很容易重心亂掉；請他們幫忙開門清走道，抬人還是交給專業支援。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "剛一試抬，身旁友人渾身酒氣差點絆到椅腳！老顧趕緊叫停改請勤指中心加派分隊人力：「記得啊，聚餐現場民眾沒受過訓還可能喝過酒，千萬別拿彼此的腰跟病人的頭去賭！」"
            },
            next: "node3_chair_strap"
          },
          {
            label: "「人叫不醒很急，我跟郝衝彎腰先直接扛到樓梯口？」",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷硬扛且未保持直背用腿發力，造成閃腰與病人重心滑失（手冊 p.17；參考教科書 p.169）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "95 公斤重患在窄梯前千萬別彎腰硬扛；等支援到、直背用腿發力才不會閃腰又摔病人。",
            triggerBE: "c2_be2_waist_injury"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：搬運椅三點固定與束帶拉測（直擊鬆脫扣環核心教訓！）
    // =========================================================================
    node3_chair_strap: {
      chapter: "節點 3：搬運椅固定與束帶拉測",
      scene: "c2_restaurant_2f",
      speaker: "friend",
      leftChar: "senior_calm",
      rightChar: "c2_friend_anxious",
      activeSide: "right",
      dynamicText: {
        emt: "眾人將病人平穩移坐上搬運椅，但因為病人嗜睡肌張力差，上半身略往前傾、兩隻手臂自然往外側垂出。身旁友人焦急催促：「都已經坐上去了，隨便扣一條肚子就快點抬下去啦，拖到腦出血你們負責嗎！」",
        volunteer: "病人移上搬運椅後身體微斜，兩隻手臂垂在椅子外側，且你一眼瞄到胸部與小腿的束帶還沒扣上。同桌友人情緒很急，連聲催著「扣腰那條就快走啦，不要再綁東綁西浪費時間！」郝衝已經握上握把準備起身……"
      },
      roleChoices: {
        emt: [
          {
            label: "雙手收胸前，扣妥胸、骨盆、腿三點束帶並回拉實測。",
            instructorHint: "正確（手冊 p.98 意識改變病人為高滑落風險族群，須落實三點束帶與回拉實測；參考教科書 p.170 雙手胸前交叉防勾撞）。",
            ppeOn: ["straps_3pt", "head_airway"],
            ppeNote: {
              straps_3pt: "已完成胸、骨盆、腿三點束帶固定並逐條回拉實測，雙手胸前交叉",
              head_airway: "已安排側護頭頸與氣道觀察，避免下樓歪斜阻塞"
            },
            stats: { safety: 8, control: 12, team: 8, stress: -5 },
            flags: { usedThreePointStraps: true },
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你邊拉測邊簡短向友人說明：「這三十秒是在保他下樓不會滑下去撞到頭！」三條束帶「喀噠」扣實、雙手穩穩收在胸前，老顧點頭：「這才是專業節奏——絕不為了旁人催促省掉固定！」"
            },
            next: "node4_tactical"
          },
          {
            label: "體諒友人焦急，扣胸跟骨盆兩條、雙手垂旁下樓再扶。",
            instructorHint: "逼真誘答（看似已經扣了兩條，但意識改變病人雙手外垂在 85cm 窄梯極易勾到扶手或牆面扯偏重心，且漏扣下肢易下滑，參考教科書 p.170）。",
            ppeOn: ["straps_3pt"],
            ppeNote: { straps_3pt: "僅扣胸與骨盆兩條，雙手未收胸前、漏扣下肢固定" },
            stats: { safety: -14, control: -14, team: -4, stress: 12 },
            mistake: "意識不清的病人沒收雙手又漏腿帶，過窄梯時手肘勾到牆角整台椅子就會偏；三條束帶跟雙手收胸前一步都別省。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "才剛移到樓梯口，病人垂在旁邊的手肘果然「咚」一聲勾到牆角扶手，整張椅子差點歪斜！老顧立刻喊停：「先停！意識不清的人自己不會縮手，雙手沒收胸前、三條帶子沒扣齊，在窄梯超容易卡到翻掉！」隨即補齊固定才繼續。"
            },
            next: "node4_tactical"
          },
          {
            label: "不想起爭執耽誤時間，壓上腰部單條扣環就直接抬走！",
            instructorHint: "觸發 BE-1〈束帶鬆脫〉：未落實三點固定且未回拉確認扣環咬合，下樓轉角處扣環鬆脫導致病人側滑摔落（手冊 p.98；參考教科書 p.170）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "怕朋友催就只扣腰部一條直接走，過轉角扣環一彈開病人就會摔落；三點束帶扣齊拉測完之前絕不起步。",
            triggerBE: "c2_be1_strap_slip"
          }
        ],
        volunteer: [
          {
            label: "「先等一下！幫他雙手收胸前、三條都扣好拉測再走！」",
            instructorHint: "正確（協勤發揮敢言文化 Speak-Up，及時攔下搶快起抬，確保雙手交叉＋三點束帶回拉實測，手冊 p.18, p.98；參考教科書 p.170）。",
            ppeOn: ["straps_3pt", "head_airway"],
            ppeNote: {
              straps_3pt: "協勤及時攔截補齊三點束帶並逐條回拉實測，雙手胸前交叉",
              head_airway: "協助穩住頭頸姿態再起步"
            },
            stats: { safety: 8, control: 12, team: 15, stress: -5 },
            flags: { usedThreePointStraps: true },
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "郝衝立刻鬆手站穩：「靠，剛被旁邊催到差點漏綁！」老顧讚許看你：「講得好！看到束帶沒扣牢不管誰在催都要大聲喊停，這三十秒救的是整趟勤務！」"
            },
            next: "node4_tactical"
          },
          {
            label: "「朋友快急瘋了，胸跟腰先扣好，我在旁扶著手肘走？」",
            instructorHint: "逼真誘答（看似折衷省時間，但窄梯無法並肩行走，外垂手臂極易勾撞扶手且漏扣腿部束帶易前滑，參考教科書 p.170）。",
            ppeOn: ["straps_3pt"],
            ppeNote: { straps_3pt: "僅扣胸與骨盆兩條，雙手未收胸前" },
            stats: { safety: -14, control: -14, team: -4, stress: 12 },
            mistake: "85 公分窄梯站不下人並排扶手肘；先把病人雙手收進胸前、三條束帶都扣實拉過再出發最快也最安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛推到樓梯口，病人外垂的手臂馬上卡到木欄杆差點扯歪椅子！老顧連忙喊停補扣第三條束帶：「窄梯根本站不下第三個人去扶手，還是老老實實把雙手收胸前、三點扣牢拉測最省事！」"
            },
            next: "node4_tactical"
          },
          {
            label: "「怕拖到腦出血，腰帶已扣上我們先趕快抬到一樓吧！」",
            instructorHint: "觸發 BE-1〈束帶鬆脫〉：未落實三點固定且未拉測扣環即走樓梯，轉角重心偏移導致扣環彈開摔落（手冊 p.98；參考教科書 p.170）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "怕拖到時間而只扣一條腰帶就走，轉角重心一斜扣環彈開就會摔傷病人；不管旁人再怎麼催，三點拉測絕不能省。",
            triggerBE: "c2_be1_strap_slip"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 4：二樓 90° 轉角窄梯・互動式 SVG 搬運隊形戰術圖
    // =========================================================================
    node4_tactical: {
      type: "tactical",
      mapId: "stair2f",
      zoomTitle: "二樓轉角窄梯（85cm）・搬運隊形戰術圖",
      tacticalChoicePrefix: "隊形",
      chapter: "節點 4：轉角窄梯搬運隊形與口令",
      scene: "c2_narrow_stairs",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "【二樓轉角窄梯戰術圖】樓梯寬僅 85 公分，前方就是微濕的 90 度轉角。支援弟兄已在樓下就位，準備正式抬椅下樓——點選圖上 A／B／C 預覽位置，決定你們的搬運站位與口令分工：",
        volunteer: "【二樓轉角窄梯戰術圖】老顧與郝衝已就搬運椅頭端與腳端位置，準備通過寬僅 85 公分的 90 度微濕轉角。身為救護協勤，請點選圖上 A／B／C 決定你最能幫上忙的位置："
      },
      roleChoices: {
        emt: [
          {
            geomId: "head_lead",
            label: "站上方頭端直背腿發力並統一口令，三號護轉角視線。",
            instructorHint: "正確（參考教科書 p.170–171：搬運椅下樓由頭端人員掌握全景並統一發口令，直背屈膝腿發力；手冊 p.18 單一指揮鏈）。",
            stats: { safety: 7, control: 15, team: 12, stress: -5 },
            flags: { goodCarryForm: true },
            competency: "c2_stair_sop",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "「預備——下一階——穩住轉彎！」口令短促清晰、三個人步伐完全同步，頭端看清每一階落差、腳端穩穩對準地面，順順切過最棘手的 90 度窄梯轉角！"
            },
            next: "node5_loading"
          },
          {
            geomId: "foot_lead",
            label: "改站下方腳端覺得看階梯較直接，由我喊拍子帶郝衝走。",
            instructorHint: "逼真誘答（下方雖看得見腳下台階，但背對頭端且承受主要下衝重量，應由頭端統籌視線與口令、下方專心回報台階落差，參考教科書 p.170–171）。",
            stats: { safety: -10, control: -12, team: -8, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "下樓時改由下方腳端喊拍子，上方頭端視角不同步很容易卡頓；記得由上方頭端統一喊口令、下方專心報台階。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "走到轉角時下方剛喊「下」，上方郝衝腳步還沒踩穩差點前傾！「換頭端喊！」老顧穩住節奏提醒：「下方吃重又看不到上方站穩沒，下樓搬運椅口令一律交給頭端統一喊，下方負責報台階跟轉彎距離！」"
            },
            next: "node5_loading"
          },
          {
            geomId: "side_squeeze",
            label: "為繞過 90 度窄轉角，兩人一左一右擠在兩側橫轉過去。",
            instructorHint: "不當隊形（85cm 窄梯根本容不下兩人並排，側身扭腰扛 95kg 極易撞牆卡死或腰椎急性扭傷，參考教科書 p.169）。",
            stats: { safety: -18, control: -15, team: -10, stress: 14 },
            flags: { goodCarryForm: false },
            mistake: "85 公分窄梯站不下兩人並排，硬擠橫轉很容易卡牆角又扭傷腰；順著前後一直線走、轉角停一下再慢慢轉最省力。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛一橫身，肩膀立刻卡死在扶手與牆面之間，整個人歪著腰硬撐差點抽筋！老顧連忙喊停退半階重整：「85 公分樓梯別硬擠兩側，照前後頭腳軸線一階一階穩轉才是正解！」"
            },
            next: "node5_loading"
          }
        ],
        volunteer: [
          {
            geomId: "spotter_front",
            label: "守前方轉角清雜物、隔開圍觀報階差，留頭端喊口令。",
            instructorHint: "正確（協勤擔任前方動線引導與風險守望，維持單一口令指揮鏈不干擾節奏，手冊 p.18；參考教科書 p.171）。",
            stats: { safety: 7, control: 12, team: 15, stress: -5 },
            flags: { goodCarryForm: true },
            competency: "c2_stair_sop",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你提前清開一樓店門與轉角動線，簡短回報「轉角最後兩階、地面已擦乾」，老顧在頭端沉穩發口令，整組人毫無阻礙地平穩落地！"
            },
            next: "node5_loading"
          },
          {
            geomId: "side_grab",
            label: "擠進 85cm 階梯側邊抓椅扶手往上提，幫學長分攤重量。",
            instructorHint: "逼真誘答（出於熱心分攤重量，但在僅 85cm 的窄梯側邊硬擠只會卡住移動空間，且側向拉扯會破壞頭腳兩端重心平衡）。",
            stats: { safety: -14, control: -14, team: -8, stress: 12 },
            flags: { goodCarryForm: false },
            mistake: "想幫學長分擔重量很熱心，但 85 公分窄梯擠進側邊反而卡路又扯偏重心；站前方清路、報階差才是幫最大忙。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "你一側身插進去，郝衝的膝蓋立刻頂到你的背包差點絆倒！「先退到前面幫我看路就好！」老顧喊道：「窄梯旁邊多一隻手反而會把椅子往牆邊拉歪，幫我們顧轉角跟一樓動線最有用！」"
            },
            next: "node5_loading"
          },
          {
            geomId: "call_cadence",
            label: "站轉角大聲替眾人數拍子催進度，同時回頭安撫友人。",
            instructorHint: "逼真誘答（想提振士氣並安撫民眾，但在高風險搬運時由第三人搶喊拍子又同時聊天，會破壞頭端單一口令導致錯拍，手冊 p.18）。",
            stats: { safety: -12, control: -12, team: -10, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "兩個人同時喊拍子反而會打亂頭端節奏；在前面安靜報「剩幾階、地上乾濕」就好，起步口令留給頭端一個人喊。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你的數拍聲跟老顧頭端的「停！」重疊，郝衝差點提前跨下一階！「口令聽頭端一個人的就好！」老顧穩住局面提醒：「搬運時車道跟樓梯一樣，只要有一個口令，不要大家一起喊！」"
            },
            next: "node5_loading"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：搬運上救護車・擔架雙鎖點與車廂零飛射物
    // =========================================================================
    node5_loading: {
      chapter: "節點 5：擔架上車鎖定與車廂淨空",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "none",
      dynamicText: {
        emt: "終於順利下到一樓，將病人平穩移上主擔架床推往救護車尾。正準備把擔架推進車廂時，病人突然發出一聲乾嘔！同桌友人緊張地把一大袋隨身包遞進車廂，郝衝也把剛拿下的攜帶式氧氣鋼瓶順手靠在長椅腳邊準備先關門發車……",
        volunteer: "病人順利移上主擔架床推近車尾，這時病人突然乾嘔了一聲！焦急的友人急著把一大袋隨身包包塞上車廂，郝衝推擔架推進去聽到一聲撞擊就伸手要拉車門，你瞄到氧氣鋼瓶還沒放回固定架、擔架尾端鎖扣也還沒拉推確認……"
      },
      roleChoices: {
        emt: [
          {
            label: "側頭防嗆，推拉實測雙鎖點「喀噠」聲並固定鋼瓶再走。",
            instructorHint: "正確（手冊 p.98 擔架上車雙鎖點喀噠＋推拉實測；p.77 救護車廂零飛射物與全員繫妥安全帶）。",
            ppeOn: ["wheel_locks", "straps_3pt"],
            ppeNote: {
              wheel_locks: "已確認擔架上車雙鎖點「喀噠」並前後拉推實測，車廂裝備全數固定定位"
            },
            stats: { safety: 8, control: 12, team: 10, stress: -5 },
            flags: { stretcherLocked: true },
            competency: "c2_transport_secure",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "「喀噠！」你前後用力推拉確認擔架紋絲不動，順手把氧氣瓶扣進固定座、繫上車廂安全帶。老顧點頭：「漂亮！急煞時一顆沒鎖好的鋼瓶就像砲彈，進車廂多花這十秒是在保命。」"
            },
            next: "node6_wheel"
          },
          {
            label: "聽單響先關門發車搶快，氧氣瓶塞長椅腳邊用腳夾穩。",
            instructorHint: "逼真誘答（誤以為短程用腳夾得住且聽到一聲就鎖好；實際上車廂急煞衝擊力遠大於肌力，未固定鋼瓶即致命飛射物，手冊 p.77, p.98）。",
            ppeOn: ["wheel_locks"],
            ppeNote: { wheel_locks: "僅聽單響未推拉實測，且車廂氧氣瓶未扣回固定架（飛射物風險）" },
            stats: { safety: -14, control: -14, team: -6, stress: 12 },
            flags: { stretcherLocked: false },
            mistake: "開車前沒前後推拉確認擔架鎖死，還用腳夾著氧氣鋼瓶——急煞時鋼瓶一滾起來就是飛射物，發車前那五秒一定要扣回座架。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "車才剛起步過減速帶，長椅邊的氧氣瓶立刻「匡噹」滾了一下撞到鞋尖！老顧盯了你一眼：「哪怕只開三分鐘也不能用腳夾鋼瓶——急煞時我們根本抓不住，鎖點也沒拉推確認，等等路上風險會很高！」"
            },
            next: "node6_wheel"
          },
          {
            label: "見病人乾嘔，擔架卡進滑槽就不拉測直接喊司機加速！",
            instructorHint: "觸發 BE-4〈鎖點失守〉：擔架未完全咬合車廂固定鎖點即發車，轉彎煞車時擔架脫軌位移翻覆（手冊 p.98）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "看到病人乾嘔太緊張，擔架推進去沒聽兩聲「喀噠」也沒拉推確認就發車；開車前那三秒推拉測試絕不能省。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ],
        volunteer: [
          {
            label: "「別關門！擔架尾端還沒拉推確認，我先固定鋼瓶包包！」",
            instructorHint: "正確（協勤即時攔停並協助核對擔架雙鎖點與清除車廂飛射物，手冊 p.18, p.77, p.98）。",
            ppeOn: ["wheel_locks", "straps_3pt"],
            ppeNote: {
              wheel_locks: "協勤及時攔截確認擔架雙鎖點「喀噠」推拉實測，並固定車廂裝備"
            },
            stats: { safety: 8, control: 12, team: 15, stress: -5 },
            flags: { stretcherLocked: true },
            competency: "c2_transport_secure",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "郝衝猛然回神補推到底——「喀噠！」這才真的咬牢！「差點沒鎖死就發車，謝啦！」老顧滿意點頭：「這就是團隊互相補位，最後十秒千萬不能鬆懈。」"
            },
            next: "node6_wheel"
          },
          {
            label: "「快吐先開車！氧氣瓶跟包包我坐長椅雙手夾緊撐到院！」",
            instructorHint: "逼真誘答（熱心想用身體固定裝備搶時間，但在緊急煞車時徒手與膝蓋絕對擋不住金屬鋼瓶，且易造成協勤重傷，手冊 p.77）。",
            ppeOn: ["wheel_locks"],
            ppeNote: { wheel_locks: "未確認雙鎖點拉推實測，車廂重物以徒手扶持（飛射物風險）" },
            stats: { safety: -14, control: -14, team: -6, stress: 12 },
            flags: { stretcherLocked: false },
            mistake: "想靠雙手抱緊鋼瓶幫團隊搶時間很熱心，但急煞時的慣性靠手根本撐不住；發車前多花五秒把鋼瓶跟包包扣進座架最保險。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧連忙按住鋼瓶：「千萬別用手抱鋼瓶！急煞時這支瓶子會直接砸傷你的胸口或病人。就算再急，裝備歸位扣死跟擔架推拉測試也絕不能省！」"
            },
            next: "node6_wheel"
          },
          {
            label: "「感覺已卡住了，病人快吐別再拉測我幫關門趕快走！」",
            instructorHint: "觸發 BE-4〈鎖點失守〉：擔架未完全落鎖即關門發車，導致行進間滑動翻覆（手冊 p.98）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "憑「感覺」以為擔架卡住了沒拉推確認就關門發車，轉彎煞車隨時會脫鎖；以後一定要親手推拉一下不會動才關門。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 6：途中與院端・水墨古銅突發羅盤
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：途中與院端・突發羅盤",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: null,
      rightChar: null,
      activeSide: "none",
      text: "救護車鳴笛駛向醫院，但「運送本身即是醫療」，從最後兩階的微滑、路口急煞、途中意識驟降到急診 60 秒交班，最後一哩路考驗的不只是技術，更是安全文化底線。請撥動羅盤抽取本趟臨場突發狀況！"
    },

    // =========================================================================
    // 突發 A：轉角側滑與誠實揭露抉擇（直擊台灣新聞核心倫理與臨床交班！）
    // =========================================================================
    eventA_intro: {
      chapter: "突發狀況 A：轉角側滑與通報抉擇",
      scene: "c2_ambulance_er",
      speaker: "partner",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "right",
      dynamicText: {
        emt: "回想剛剛下最後兩階時，搬運椅輪子壓到殘留水漬猛然一偏，病人頭部側邊輕碰了一下木扶手並滑偏約十公分，還好大家瞬間接住沒摔落地面，外觀也完全沒紅腫破皮。上車後同桌友人沒看到那一幕，郝衝壓低聲音猶豫：「外傷完全看不出來，剛才只是滑一下就扶住了，等下跟家屬跟醫師講，會不會反而被誤會成我們摔病人挨告？」",
        volunteer: "上車後車廂安靜下來。剛剛下最後兩階時搬運椅輪子打滑，病人頭側輕碰了一下木扶手，還好被接住沒落地、外觀也沒紅腫。同桌友人當時還在樓上沒看見，郝衝壓低聲音猶豫地說：「沒摔到地上也沒破皮，講出來等下家屬情緒爆炸或告我們怎麼辦？」老顧沒急著下定論，轉頭看你的意見……"
      },
      roleChoices: {
        emt: [
          {
            label: "一定要講！重評頭頸瞳孔，誠實告知友人並寫進急診交班。",
            instructorHint: "正確（手冊 p.18 公正文化與誠實揭露、p.99 交班須含現場與搬運異常供急診評估是否加做頭頸外傷檢查，隱匿只會雙輸）。",
            stats: { safety: 8, control: 12, team: 15, stress: -6 },
            flags: { disclosedHonest: true },
            competency: "c2_honest_isbar",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你立即重測瞳孔與頸部並誠實告知隨行友人，抵達急診後也清楚向醫師交代剛才的轉角擦碰。老顧拍拍你肩膀：「做得好！病人本身就在意識改變，急診一定要知道有沒有撞到頭才能完整評估；而且這年代到處都有監視器，誠實揭露保護的是病人，也是我們自己。」"
            },
            next: "ending_evaluation"
          },
          {
            label: "重測瞳孔確認無異，僅紀錄寫「微晃」不主動提免刺激。",
            instructorHint: "逼真誘答（看似顧及醫療又不想刺激家屬，但刻意避重就輕、未透明告知家屬與口頭強調撞擊點，一旦後續調閱監視器或病情惡化仍會引發重大信任危機，手冊 p.18, p.99）。",
            stats: { safety: -12, control: -10, team: -14, stress: 14 },
            mistake: "只寫「微晃」模糊帶過、沒講清楚擦碰到頭側，萬一急診漏排外傷檢查或家屬調監視器看到，反而惹更大風波；照實講最安心。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "到院後老顧還是主動補向醫師與家屬說明了詳情，回隊路上他嚴肅跟你聊：「我懂你怕現場起衝突，但只寫個『微晃』不告訴家屬，萬一明天病人本身腦出血走了、家屬回店家看監視器發現有撞到卻沒講，怎麼解釋都說不清！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "沒落地也沒破皮，說了反惹糾紛，默契先不提趕快交班。",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運碰撞導致急診漏失合併外傷評估，且事後經監視器曝光引爆醫病信任危機與司法爭訟（手冊 p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "怕被怪罪而把搬運擦碰藏起來，不只是醫師會漏評，之後被監視器拍到更說不清；照實重評、照實交班才是保命符。",
            triggerBE: "c2_be3_hide_incident"
          }
        ],
        volunteer: [
          {
            label: "「一定要老實講！重看頭側瞳孔，家屬跟醫師都講明！」",
            instructorHint: "正確（協勤在關鍵時刻守住誠實透明與敢言文化底線，保護病人完整醫療評估也保護團隊公信力，手冊 p.18, p.99）。",
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            flags: { disclosedHonest: true },
            competency: "c2_honest_isbar",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧讚許地笑說：「講得太正派了！郝衝你看，協勤腦袋最清醒——意外發生當下立刻重評、誠實跟家屬與醫師講清楚、回去照流程通報改善，這才是公正文化，藏起來才真的會害死整個團隊。」"
            },
            next: "ending_evaluation"
          },
          {
            label: "「外觀沒傷先別講怕朋友激動，單子上寫有晃動就好？」",
            instructorHint: "逼真誘答（避開當下衝突卻埋下事後監視器揭露與資訊不對稱的巨大地雷，手冊 p.18, p.99）。",
            stats: { safety: -12, control: -10, team: -14, stress: 14 },
            mistake: "怕家屬激動而只含糊寫「有晃動」，醫師不會知道頭側擦碰過；誠實說明＋先重評確認狀況，反而最能讓大家安心。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧搖搖頭，還是當面向友人和急診醫師清楚交代了滑偏與檢查結果。「放心，老實講反而讓家屬感受到我們的負責；藏著掖著，等到監視器流出來，沒事都會變大事。」"
            },
            next: "ending_evaluation"
          },
          {
            label: "「沒落地沒流血，提了反被怪罪，裝沒事趕快交班吧！」",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運擦碰違反專業倫理與誠實交班原則（手冊 p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "裝沒事不講看似躲過眼前麻煩，但背後是急診漏評跟監視器曝光的更大風暴；遇上意外，老實重評、老實講最安全。",
            triggerBE: "c2_be3_hide_incident"
          }
        ]
      }
    },

    // =========================================================================
    // 突發 B：路口急煞與車廂安全帶／零飛射物考驗
    // =========================================================================
    eventB_intro: {
      chapter: "突發狀況 B：路口急煞與車廂慣性",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      dynamicText: {
        emt: "救護車經過深夜閃黃燈路口時，左側突竄出一輛違規左轉機車——「吱——！」司機猛踩煞車，整台車劇烈頓挫前衝！後艙慣性瞬間拉扯，病人頭部也跟著前點了一下！這瞬間你怎麼做？",
        volunteer: "救護車過路口時突然一陣急煞！「吱——！」強大慣性把後艙往前甩，你在長椅上感覺安全帶瞬間勒緊，同時看到病人頭往前點了一下、擔架微微震動！這瞬間你怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "全程繫帶不起身，車穩後重評氣道束帶並記進急診交班。",
            instructorHint: "正確（手冊 p.77 行進間全程繫安全帶不站立；p.98–99 任何途中震盪皆應重評並納入交班）。",
            checkStretcherLock: true,
            stats: { safety: 8, control: 12, team: 12, stress: -5 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "待車穩停後你迅速確認擔架束帶牢靠、病人氣道暢通，並把剛才急煞的時間點記上交班單。老顧長呼一口氣：「車廂安全帶加事前鎖點真的救了大家一命，急診交班一併報清楚才周全！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "怕病人撞欄杆，立刻解開安全帶起身用身體撐住擔架。",
            instructorHint: "逼真誘答（本能想護病人，但行進中解安全帶站立是救護車內救護員最致命的撞擊致傷原因，反會砸在病人身上造成二次傷害，手冊 p.77）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "急煞當下解開安全帶起身想幫病人撐住，車子再點一次煞車自己就會飛撞上去；人先繫好安全帶，等車穩再檢查。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "車尾再一頓，你整個重心往前飛、膝蓋重重磕在床框邊！老顧趕緊拉住你：「別為了護病人解開安全帶！束帶扣實了病人比你穩，你飛出去撞在病人胸口才真的兩敗俱傷！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "車一穩就催司機別管異音直接加速衝去醫院，先不重評。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後未確認擔架鎖點與車廂重物位移即再度加速，二次轉彎釀成擔架脫鎖失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "急煞後聽到金屬異音卻沒檢查擔架鎖點跟病人就催著加速，下個轉彎就可能整床滑出；先停穩看一眼最安全。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ],
        volunteer: [
          {
            label: "全程繫緊安全帶不起身，停穩後幫查鎖點並提醒記急煞。",
            instructorHint: "正確（手冊 p.77 嚴守行進繫帶原則；p.98–99 協助重評與提醒誠實交班）。",
            checkStretcherLock: true,
            stats: { safety: 8, control: 12, team: 15, stress: -5 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你穩穩守在座位上，待車停穩立刻協助核對鎖點並提醒記錄急煞細節。老顧拍拍安全帶：「沒衝動解帶站起來太正確了，車廂內自己不變飛射物，才能繼續幫上忙！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "擔心病人滑動，急煞瞬間解安全帶撲過去抱住擔架跟包。",
            instructorHint: "逼真誘答（出於熱心想穩住病人與器材，但行車急煞解開安全帶起身極易拋飛撞傷，手冊 p.77）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "急煞時解安全帶撲過去抱擔架非常危險，司機再踩一腳自己就會重摔；留在座位繫好安全帶，等車穩再幫忙看。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "慣性把你狠狠往前一扯，肩膀撞上鋁門邊框！「坐下繫好！」老顧趕緊拉住你：「急救包跟病人都有束帶固定，你沒綁安全帶站起來才是最危險的事！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "見已閃過機車，拍窗催司機別停直接衝、沒檢查擔架鎖。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後忽略檢核鎖點與飛射物即催加速，導致二次轉彎擔架失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "急煞後沒檢查擔架鎖點跟器材有沒有鬆掉就催著衝，下個路口很容易出意外；先確認鎖點與病人安好再加速。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ]
      }
    },

    // =========================================================================
    // 突發 C：途中意識驟降、打鼾聲與瞳孔不等大（運送即醫療＋院端預警）
    // =========================================================================
    eventC_intro: {
      chapter: "突發狀況 C：途中意識驟降與打鼾聲",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      dynamicText: {
        emt: "離醫院還有 4 分鐘車程。剛剛對痛還會推手的病人，現在突然完全沒反應、喉嚨傳出沉重打鼾聲，血氧開始往下掉；你拿筆燈一照，發現右側瞳孔明顯比左側放大且對光沒反應！（高度疑似顱內出血快速惡化）",
        volunteer: "離醫院還有 4 分鐘，老顧正在準備聯絡器材。坐在病人頭側協助觀察的你，突然聽到病人發出沉重的打鼾聲、臉色轉暗且血氧儀開始嗶嗶掉數值！郝衝正低頭滑平板輸入基本資料，沒注意到這變化……"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻開放氣道給高濃度氧，記瞳孔時間並急電預警急診。",
            instructorHint: "正確（手冊 p.98–99 運送即醫療：即時處置氣道缺氧、記錄惡化時間趨勢並提早預警急診清空腦部電腦斷層）。",
            ppeOn: ["head_airway"],
            stats: { safety: 8, control: 15, team: 12, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "打開氣道後打鼾聲立刻消失、血氧回穩！因你提前四分鐘預警，一推進急診室神經急症團隊與腦部 CT 室早已淨空待命。急診醫師點頭致謝：「還好你們在車上有發現瞳孔變化先報過來，幫病人搶回最關鍵的十幾分鐘！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "剩四分鐘叫司機鳴笛加速衝過去，先不動頭頸怕升血壓。",
            instructorHint: "逼真誘答（看似想搶時間與怕升血壓，但放任打鼾氣道阻塞會立刻造成缺氧性二次腦傷，且不提前預警會讓急診措手不及，手冊 p.98–99）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "打鼾聲加血氧掉就是氣道被舌頭堵住了，光靠司機踩油門四分鐘腦部就缺氧；當下先幫他暢通氣道再提前通知急診。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "老顧立刻出手幫病人提下巴打開氣道、順手抓起手機急 call 急診：「剩四分鐘缺氧腦細胞就死光了！千萬別用飆車取代車上處置，提早預警才能讓急診一進門就推去照 CT！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "以為酒後熟睡打呼，夾好血氧先低頭打完平板救護紀錄。",
            instructorHint: "觸發 BE-5〈漏判惡化〉：落入飲酒定錨偏誤且途中低頭填表，忽略打鼾氣道阻塞與瞳孔不等大警訊（手冊 p.98–99「運送即醫療」）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "別被酒味騙過去把打鼾當睡著！平板紀錄晚兩分鐘寫沒關係，車上眼睛一定要盯緊病人呼吸跟血氧。",
            triggerBE: "c2_be5_missed_deterioration"
          }
        ],
        volunteer: [
          {
            label: "大聲通報打呼與血氧一直在掉！遞輔助氣道並預警急診。",
            instructorHint: "正確（協勤盯緊病人趨勢並大聲閉圈警示，打斷定錨偏誤、協助警消即時開放氣道與預警急診，手冊 p.18, p.98–99）。",
            ppeOn: ["head_airway"],
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "老顧立刻接手開放氣道並檢查瞳孔發現右側放大，馬上電話預警急診！進門瞬間醫療團隊早已在紅區就位。老顧笑說：「還好你在頭側盯得緊，沒有把打呼當成睡著，剛剛那聲通報超值！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "「剩四分鐘，要不要叫郝衝踩油門衝過去先別動頭？」",
            instructorHint: "逼真誘答（誤以為靠開快車就能解決，但氣道阻塞四分鐘足以造成不可逆缺氧，且飆車增高行車風險，手冊 p.98）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "血氧狂掉加上大聲打呼就是吸不到氣了，光催司機開快不夠，要立刻大聲提醒學長處理氣道並先聯絡急診。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "老顧立刻壓額提下巴解除打鼾並通話預警急診：「快車永遠救不了堵住的氣道！看到掉血氧、打鼾聲，第一時間提醒打開氣道跟報醫院比開快十公里重要得多！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "想說喝了酒打呼只是睡沉，別打斷填紀錄安靜等到急診。",
            instructorHint: "觸發 BE-5〈漏判惡化〉：把致命氣道阻塞誤認為酒醉熟睡且未開口示警，延誤處置釀成缺氧呼吸衰竭（手冊 p.18, p.98–99）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "看到血氧一直掉又開始大聲打呼，千萬別不好意思打斷學長填平板——這種時候大聲喊出來就是在救人一命。",
            triggerBE: "c2_be5_missed_deterioration"
          }
        ]
      }
    },

    // =========================================================================
    // 突發 D：喧鬧急診檢傷台 60 秒結構化 ISBAR 誠實交班
    // =========================================================================
    eventD_intro: {
      chapter: "突發狀況 D：急診 60 秒關鍵交班",
      scene: "c2_ambulance_er",
      speaker: "doctor",
      leftChar: "senior_calm",
      rightChar: "c2_er_doctor",
      activeSide: "right",
      dynamicText: {
        emt: "凌晨急診同時湧入三台救護車，人聲鼎沸。檢傷醫師邊戴手套邊急問：「這台是什麼？給我重點！」身旁友人急著插嘴搶話，後面護理師也準備過床。你有 60 秒決定怎麼完成這次交班：",
        volunteer: "急診檢傷台忙成一團，同時到了三台救護車。急診醫師急著要重點，身旁同桌友人情緒緊張一直插話打斷郝衝交班，過床護理師也準備直接移人——你注意剛剛途中還有血壓飆高與搬運晃動細節還沒講到，這時你怎麼協助？"
      },
      roleChoices: {
        emt: [
          {
            label: "暫停十秒，60 秒結構化報惡化趨勢與搬運異常待覆誦。",
            instructorHint: "正確（手冊 p.99：60 秒結構化 ISBAR 交班、先講關鍵趨勢與異常、含途中事件並確認接收方覆誦）。",
            stats: { safety: 8, control: 15, team: 15, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "「收到！52 歲男性、00:45 突發意識改變、途中惡化併右側瞳孔放大、現場窄梯搬運無落地但已記錄，立刻推進急救區排急照腦部 CT！」醫師清楚覆誦後流暢接手，老顧微笑點頭：「乾淨俐落，這才是 60 秒黃金交班！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "體恤急診忙，先過床把數據單塞給護理師簡報一句就退。",
            instructorHint: "逼真誘答（看似不耽誤急診，但沒有口頭點出意識惡化趨勢、發病時間與搬運狀況，在忙碌急診極易被當成一般酒醉路倒而延誤腦部 CT，手冊 p.99）。",
            stats: { safety: -12, control: -15, team: -12, stress: 12 },
            mistake: "想幫急診省時間直接過床塞單子，反而容易漏掉路上意識變化或搬運小狀況；多花三十秒口頭報完等醫師點頭確認最穩。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "急診醫師立刻叫住你們：「等一下！他剛才什麼時候昏倒的？途中意識有沒有變差？有沒有撞到頭？」老顧連忙補完交班後提醒你：「越忙的時候越要把發病時間跟惡化趨勢用嘴巴講清楚，不能把單子一塞就走！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "怕漏細節從派遣經過慢講三分鐘，最後再提意識變差。",
            instructorHint: "逼真誘答（出於求周全不漏報，但缺乏結構化排序讓關鍵警訊淹沒在流水帳裡，浪費急診檢傷黃金時間，手冊 p.99）。",
            stats: { safety: -8, control: -12, team: -10, stress: 10 },
            mistake: "急診吵雜又趕時間，從派遣經過一路慢慢講會讓醫師抓不到重點；記住先把「意識變差、生命徵象跟路上異常」放最前面講。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "醫師忍不住打斷：「直接告訴我意識變化跟血壓就好！」老顧幫著拉回重點後拍拍你：「交代完整很好，但急診交班要練到 60 秒內直講主軸——先報危急變化、時間點、生命徵象跟關鍵異常，其餘再補充。」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "先溫和將插話友人引到一旁安撫，待學長報完再補重點。",
            instructorHint: "正確（協勤守住單一窗口不搶話、溫和分流家屬干擾並精準補齊遺漏關鍵細節，手冊 p.18, p.99）。",
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "少了旁邊七嘴八舌打斷，老顧 50 秒內把發病時間、惡化趨勢與你提醒的細節一次報清楚，醫師立刻覆誦並推進急救區！老顧對你比讚：「幫我把旁邊穩住又補上關鍵點，默契滿分！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看急診忙先幫推過床、平板遞護理師，趕快退場不擋路。",
            instructorHint: "逼真誘答（好意想幫忙不擋路，但在未完成口頭交班前匆忙過床撤離，容易遺漏關鍵趨勢與異常提醒，手冊 p.99）。",
            stats: { safety: -12, control: -15, team: -12, stress: 12 },
            mistake: "看急診忙想先推過去過床很貼心，但交班還沒講完就移動人很容易讓重點被漏聽；等學長口頭報完再一起搬床就好。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "老顧連忙按住床框：「等等，交班講完確認醫師聽到再過床！」回程他溫和說：「我們不差那三十秒，人移過去之前把重點交清楚，病人後續才不會被誤判。」"
            },
            next: "ending_evaluation"
          },
          {
            label: "怕郝衝漏講現場經過，直接上前搶先對醫師詳細報一遍。",
            instructorHint: "逼真誘答（想幫團隊補資料，但在吵雜急診多頭搶話反而打亂單一交班主軸並拉長時間，手冊 p.18, p.99）。",
            stats: { safety: -8, control: -10, team: -12, stress: 10 },
            mistake: "想幫忙補漏很熱心，但急診吵雜時兩個人同時對醫師講話反而聽不清楚；先讓主手講完主軸，有漏的最後再補一句最順。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "醫師一時不知道該聽誰講，老顧抬手穩住節奏統一口徑講完。回程路上老顧笑說：「熱心補漏超好，不過交班時一樣由主手先講主幹，你有想到遺漏的最後再補一句最有效率！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    }
  },

  // =========================================================================
  // 事故結局（BE）定格復盤（5 個，老顧拍肩人話復盤＋手冊條文收合）
  // =========================================================================
  badEndings: {
    c2_be1_strap_slip: {
      id: "c2_be1_strap_slip",
      stamp: "束帶鬆脫",
      title: "事故結局 BE-1：束帶未扣實・階梯側滑墜落",
      scene: "c2_narrow_stairs",
      summary: "搬運椅行經 90 度微濕轉角傾斜瞬間，唯一草草扣上的腰部扣環「啪！」一聲彈開鬆脫！失去肌張力的意識改變病人身體瞬間往右側傾滑，連人帶椅險象環生摔落階梯，造成嚴重二次撞擊風險！",
      violatedRules: [
        "【《救護安全手冊》p.98 運送即醫療】意識改變或肌張力不足病人屬極高墜落風險族群，無論旁人多焦急催促，搬運椅與擔架均須落實胸部、骨盆與下肢三點固定。",
        "【《救護安全手冊》p.7 班前與臨場拉測】扣環不可只「聽一聲或看起來有扣上」，必須雙手回拉實測確認不滑牙、不彈開。",
        "【參考教科書 p.170 搬運椅操作】移動前應將病人雙手交叉置於胸前並妥善約束，避免垂出勾撞牆面扶手導致傾覆。"
      ],
      justCulture: "「朋友在旁邊大喊『快一點』的時候，人真的很容易手忙腳亂想省這三十秒。但病人叫不太醒、全身軟趴趴的，少扣一條帶子、少拉測一下，轉角一個晃動就滑下來。跟自己約定好：三條沒扣齊回拉過，誰催都不動身。」"
    },
    c2_be2_waist_injury: {
      id: "c2_be2_waist_injury",
      stamp: "硬扛傷腰",
      title: "事故結局 BE-2：硬扛重患・轉角扭傷失衡",
      scene: "c2_narrow_stairs",
      summary: "面對 95 公斤壯碩病人與狹窄轉角木梯，未等鄰近分隊支援便硬著頭皮雙人彎腰直抬——才剛挪到轉角，腰椎一陣劇痛襲來瞬間失力，兩人重心失衡連帶讓病人重重跌回樓梯平台！",
      violatedRules: [
        "【《救護安全手冊》p.17 搬運前評估與人力支援】遇到重體型病人或狹窄、濕滑、無電梯等困難地形，必須及早評估並請求額外人力支援，絕不逞強硬扛。",
        "【參考教科書 p.169 搬運力學】抬舉時應保持背部挺直、重心貼近身體、以大腿肌群發力，嚴禁彎腰與扭轉脊椎承重。",
        "【《救護安全手冊》最高指導原則】隊員一旦閃腰失力，不只自己長期職災停勤，同時也會把病人置於墜落險境。"
      ],
      justCulture: "「分隊裡一堆學長的腰傷，都是從那句『才二樓而已，撐一下就過去了』開始的。95 公斤加 85 公分窄轉角根本不是兩個人硬扛的場，按無線電喊鄰近分隊來幫手一點都不丟臉，保住你的腰才救得了更多人。」"
    },
    c2_be3_hide_incident: {
      id: "c2_be3_hide_incident",
      stamp: "隱匿失信",
      title: "事故結局 BE-3：隱匿搬運碰撞・信任與評估雙重崩盤",
      scene: "c2_ambulance_er",
      summary: "你選擇對滑偏擦碰隻字不提，急診因不知有頭部外力碰撞而未即時安排頸椎與外傷合併評估。數日後家屬透過店家監視器畫面發現搬運碰撞過程卻未獲告知，隨即引發嚴重信任崩盤與司法究責風暴。",
      violatedRules: [
        "【《救護安全手冊》p.99 誠實且完整交班】任何搬運或運送過程中的碰撞、滑落與異常事件，均須如實口頭告知急診醫療團隊並載明於救護紀錄，攸關臨床影像與外傷判斷。",
        "【《救護安全手冊》p.18 公正文化與透明溝通】面對不可預期的系統性失誤，第一時間重評傷勢、誠實向家屬說明並啟動內部檢討，才是化解爭議與防範再發的唯一解方。"
      ],
      justCulture: "「剛出事那一秒心裡慌、怕被家屬罵或被檢討，這念頭每個人都閃過。但救護跑久了你就知道，真正把事情搞到無法收拾的從來不是那次小擦碰，而是選擇裝沒事——現在馬上重評、照實跟醫師家屬講，永遠是最穩的退路。」"
    },
    c2_be4_stretcher_unlock: {
      id: "c2_be4_stretcher_unlock",
      stamp: "鎖點失守",
      title: "事故結局 BE-4：擔架鎖點未確認・車廂位移翻覆",
      scene: "c2_ambulance_er",
      summary: "擔架滑槽未完全落鎖、加上車廂散放的氧氣鋼瓶未扣回固定架——救護車才剛轉彎重踩煞車，整張擔架床瞬間脫離前卡榫猛力前衝歪斜，未固定的鋼瓶也滾撞車壁發出巨響！",
      violatedRules: [
        "【《救護安全手冊》p.98 擔架上車鎖定】主擔架推入車廂後，必須明確聽見雙鎖點「喀噠」咬合聲，並實際前後推拉確認鎖死不滑動，才可關門發車。",
        "【《救護安全手冊》p.77 車廂零飛射物】行駛前所有氧氣鋼瓶、生理監視器與隨身重物皆須固定於專屬座架，嚴禁散放長椅或以徒手夾持。"
      ],
      justCulture: "「看到病人快吐了、急著想趕快發車送醫院，最容易少做『拉那一下』。以後養成一個機械習慣：擔架推上去『聽兩聲喀噠、手前後拉一下、眼睛掃一眼鋼瓶有扣』，三秒鐘就能擋掉整車翻覆的災難。」"
    },
    c2_be5_missed_deterioration: {
      id: "c2_be5_missed_deterioration",
      stamp: "漏判惡化",
      title: "事故結局 BE-5：低頭填單漏判惡化・氣道缺氧危機",
      scene: "c2_ambulance_er",
      summary: "把突然出現的沉重打鼾聲當成「喝完酒熟睡」，低頭忙著補打平板紀錄而忽略持續掉血氧與瞳孔不等大——等抵達急診打開車門時，病人已因嚴重氣道阻塞陷入發紺缺氧與呼吸衰竭！",
      violatedRules: [
        "【《救護安全手冊》p.98 運送本身即是醫療】上車不是處置的結束，對意識改變病人須持續動態監測氣道通暢度、呼吸型態、血氧與瞳孔趨勢。",
        "【定錨偏誤警訊】切忌因現場有酒味而將打鼾聲（舌後墜氣道阻塞）與意識掉分輕率歸因為酒醉，而錯失腦出血或低血糖等致命急症。",
        "【《救護安全手冊》p.99 院端預警】途中出現意識驟降或神經學變化應第一時間預警接收醫院，爭取急診提前整備搶救團隊與電腦斷層。"
      ],
      justCulture: "「車上一堆紀錄要填，加上現場全是酒味，真的超容易下意識覺得『他只是喝醉打呼』。記住這句就好：平板晚兩分鐘補完沒關係，但大腦缺氧四分鐘就回不來了——車廂裡永遠要有一雙眼睛盯著病人的胸口跟血氧！」"
    }
  }
};
