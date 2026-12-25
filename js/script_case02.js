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
 *    - 《0504教科書（全）》p.169–171（搬運椅雙手胸前交叉、扣妥束帶、頭端統一發口令、護腰搬運姿勢）。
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
      desc: "搬運椅與擔架之胸部、骨盆、下肢三點固定，扣上後必須實際回拉測試扣環咬合，且病人雙手應交叉置於胸前（手冊 p.98；教科書 p.170）。"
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
    "《救護安全手冊》p.7〈班前功能性實測〉",
    "《救護安全手冊》p.17–18〈搬運人力支援評估、閉圈溝通與敢言文化〉",
    "《救護安全手冊》p.77〈車廂安全帶與零飛射物原則〉",
    "《救護安全手冊》p.98–99〈運送即醫療、擔架鎖點與 ISBAR 誠實交班〉",
    "《0504教科書（全）》p.169–171〈搬運椅操作、頭端發口令與護腰姿勢〉"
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
    { id: "c2_prep_equip", label: "搬運器材功能實測與標準防護（椅鎖／束帶扣環拉測）", ref: "手冊 p.7, p.98" },
    { id: "c2_manpower_assess", label: "重體型與狹窄階梯搬運評估與請求人力支援", ref: "手冊 p.17；教科書 p.169" },
    { id: "c2_stair_sop", label: "搬運椅三點固定、頭端統一發口令與窄梯隊形", ref: "手冊 p.18, p.98；教科書 p.169–171" },
    { id: "c2_transport_secure", label: "擔架上車雙鎖點「喀噠」實測與車廂零飛射物", ref: "手冊 p.77, p.98" },
    { id: "c2_honest_isbar", label: "搬運異常誠實揭露、途中惡化預警與 60 秒 ISBAR 交班", ref: "手冊 p.18, p.99" }
  ],

  rankCopy: {
    be: {
      seal: "搬運\n警鐘",
      title: "任務中止・搬運安全警鐘（需重點復盤）",
      comment: "本趟因搬運固定、負荷評估或誠實揭露踩踏紅線而中止。依公正文化精神，事故多半源自高壓催促與流程省略，請回溯重練讓每個扣環與交班都成為肌肉記憶。"
    },
    perfectEmt: {
      seal: "穩健\n護送",
      title: "平安返隊・搬運與交班典範",
      comment: "從班前拉測扣環、請求人力、頭端統一口令、擔架雙鎖點到誠實 ISBAR 交班全數零失誤，守住了病人也守住了全部弟兄的腰跟專業尊嚴！"
    },
    perfectVolunteer: {
      seal: "細心\n守望",
      title: "細心守望・最佳搬運安全眼",
      comment: "在最容易因熱心或趕時間出錯的搬運與交班環節，及時提醒束帶、淨空階梯並守住誠實底線，是第一線警消最可靠的協勤夥伴！"
    },
    good: {
      seal: "平安\n返隊",
      title: "穩妥護送・安全返隊成員",
      comment: "整體搬運與交班意識穩健，成功將病人平安交棒急診；針對復盤清單中的小細節再補齊，未來遇到重體型窄梯會更從容。"
    },
    nearMiss: {
      seal: "幾近\n錯誤",
      title: "驚險過關・幾近錯誤通報者",
      comment: "雖然最後順利到院，但過程出現多處搬運或交班風險偏差（Near-Miss）。建議檢視未達標考點再演練一次，別把運氣當作安全。"
    }
  },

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
      text: "【嘟——嘟——】凌晨 00:50 分隊警鈴響起。「救護出勤！商業街某老舊透天餐廳二樓包廂，52 歲男性聚餐起身後突然倒地、意識不清叫不太醒，現場無電梯！」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：深夜 00:50 派遣令",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "老顧順手抓起無線電，看了一眼正把裝備往車上搬的郝衝，對你說：「{{playerName}}，這件二樓無電梯又是意識改變，你當主手。搬運案件最常出事就是趕時間漏看小扣環——發車前還有半分鐘，你先抓兩件事確認好。」",
        volunteer: "老顧朝你招招手：「{{playerName}}，這麼晚還留下來協勤辛苦了！餐廳二樓沒電梯、人又叫不太醒，等等搬運跟環境細節最怕我們兩個人忙中有錯。發車前你覺得我們先補哪兩件事最穩？直接開口提醒我就對了！」"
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
            label: "先把口罩手套戴好，拉出車上折疊搬運椅確認展開卡榫會鎖死，三條束帶扣環實際扣上拉測看看有沒有滑牙。",
            instructorHint: "正確（手冊 p.7 班前功能性實測、p.98 搬運器材束帶扣環拉測不可僅目視打勾）。",
            ppeOn: ["mask_gloves", "straps_3pt"],
            ppeNote: {
              mask_gloves: "已配戴醫用口罩與防護手套，防意識改變病人嘔吐暴露",
              straps_3pt: "班前已實測搬運椅三條束帶扣環咬合，無鬆脫滑牙"
            },
            feedback: "你順手一拉，果然發現最下面那條腿部束帶有點扭捲，立刻拉平扣實再拉兩下確認咬牢！老顧點頭：「對，點班表不要只打勾，要真的測試過，扣環半路鬆掉就完蛋了。」",
            stats: { safety: 10, control: 10, team: 5, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "用無線電請勤指中心追問病人大略體型多重、有沒有嘔吐或抽搐，順便確認餐廳二樓樓梯寬度跟轉角狀況。",
            instructorHint: "正確（手冊 p.17 預先評估搬運環境與重體型人力支援需求）。",
            feedback: "勤指中心很快回報：「報案友人說病人壯碩快一百公斤、剛從廁所走出來就軟倒，二樓只有一條老舊轉角木梯！」提前知道體型跟窄梯，等等就能及早抓支援。",
            stats: { safety: 6, control: 10, team: 8, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "趁出車前三十秒跟老顧、郝衝講好，如果等等要扛下樓誰站頭端發口令、誰控腳端，先說好不搶快硬抬。",
            instructorHint: "優良選項（手冊 p.18 TRM 事前簡報與頭端統一指揮口令）。",
            feedback: "三個人很快對好分工，老顧順勢瞄了眼郝衝：「聽到沒，等等樓梯窄又重，不准自己喊一二三就悶頭硬扛！」",
            stats: { safety: 5, control: 6, team: 14, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "意識不清很可能是急性腦中風或腦出血，每慢一分鐘都在搶救腦細胞，搬運椅早班點過了我們先趕過去再直接上！",
            instructorHint: "逼真陷阱（以搶救腦中風時間合理化跳過班前器材拉測與標準防護，屬手冊 p.7、p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門立刻開出車庫！老顧眉頭微皺：「想替病人搶黃金時間是對的，但搬運椅扣環沒實測、手套沒先戴，等下真的卡在二樓樓梯反而更慢更危險！」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "節點 1：因擔心延誤腦血管急症時間而輕信早班點檢，省略搬運椅束帶拉測與標準防護（手冊 p.7, p.32）。"
          }
        ],
        volunteer: [
          {
            id: "c2_prep_chair",
            sfx: "equip",
            label: "「學長，我先把口罩手套戴好，順便幫你們把搬運椅拉出來試扣一下三條束帶跟折疊卡榫，確認不會滑掉！」",
            instructorHint: "正確（協勤主動協助標準防護與搬運椅扣環功能實測，手冊 p.7, p.98）。",
            ppeOn: ["mask_gloves", "straps_3pt"],
            ppeNote: {
              mask_gloves: "已戴好口罩與手套",
              straps_3pt: "協勤出車前已實測拉緊搬運椅三條束帶與卡榫"
            },
            feedback: "你一拉就發現腿部束帶有點卡住沒穿正，立刻順好拉測確認扣死！「還好你有試拉！」老顧豎起大拇指：「點班表不要只打勾，要真的測試過！」",
            stats: { safety: 10, control: 10, team: 12, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "「學長，這間老透天樓梯可能很窄，要不要先請勤指中心問一下病人大概多重、有沒有吐，好決定要不要提早叫支援？」",
            instructorHint: "正確（主動提醒評估重體型與狹窄地形人力支援，手冊 p.17）。",
            feedback: "老顧立刻呼叫勤指中心，很快回傳：「病人偏壯碩將近一百公斤、疑似剛喝過酒突然意識不清，二樓只有老舊轉角窄梯！」提前掌握重量，心裡有底多了。",
            stats: { safety: 6, control: 10, team: 12, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "「學長，等等如果要走樓梯搬下來，我先幫你們清動線、盯轉角跟看病人頭頸，口令統一交給頭端喊好不好？」",
            instructorHint: "優良選項（協勤明確自身安全守望角色並確認單一口令分工，手冊 p.18；教科書 p.171）。",
            feedback: "老顧點頭笑說：「這樣最穩！搬運最怕三個人各自喊拍子或熱心硬擠，你幫我們看住前方台階跟家屬，我們就能專心顧重心。」",
            stats: { safety: 5, control: 6, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "「學長，叫不醒感覺像腦出血很趕耶，車上搬運椅我剛剛瞄過都在，我們要不要先衝過去，手套路上再戴？」",
            instructorHint: "逼真陷阱（以病情緊急與目視器材在車上省略功能拉測，屬手冊 p.7, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝直接催油門出發！老顧搖搖頭看你：「緊張病人很正常，不過協勤最大的價值就是幫我們把容易漏掉的扣環拉測先盯住，用眼睛看真的看不出扣環有沒有滑牙。」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "節點 1：為搶到場時效僅目視器材在車上，未實測搬運椅束帶扣環與戴好標準防護（手冊 p.7, p.32）。"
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
            label: "先確認氣道給氧並量生命徵象，禮貌請友人退開留出空間，立刻呼叫勤指中心加派鄰近分隊支援人力，同時先清開轉角雜物。",
            instructorHint: "正確（手冊 p.17 遇重體型與困難地形務必主動請求人力支援，勿讓未受訓民眾扛重；同時穩定氣道與環境）。",
            ppeOn: ["head_airway"],
            ppeNote: { head_airway: "已先評估意識與氣道給氧，啟動全程頭頸與呼吸追蹤" },
            stats: { safety: 12, control: 12, team: 10, stress: -5 },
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
            label: "先讓老顧給氧，既然這兩位同桌友人看起來體格很壯又很熱心，請他們各幫忙抬一條腿，四個人馬上配合抬下樓省下等支援時間。",
            instructorHint: "逼真誘答（想省下幾分鐘等支援，但未受訓民眾發力不均、喝過酒或遇轉角突然鬆手極易導致病人墜落與隊員閃腰，手冊 p.17）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "節點 2：面對 95 公斤意識改變病人與狹窄轉角梯，未申請專業人力支援而貿然讓未受訓友人共同扛重（手冊 p.17）。",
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
            label: "擔心再等支援會延誤黃金搶救，直接叫郝衝別等了，兩個人彎腰各架一邊把 95 公斤病人硬扛到樓梯口趕快下樓！",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷雙人硬抬＋彎腰施力，於窄梯轉角閃腰並造成病人失衡（手冊 p.17；教科書 p.169）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "節點 2（致命紅線）：95 公斤重患與窄梯未申請支援即雙人彎腰硬扛，導致隊員腰部急性拉傷與搬運失衡（手冊 p.17；教科書 p.169）。",
            triggerBE: "c2_be2_waist_injury"
          }
        ],
        volunteer: [
          {
            label: "「學長，大哥快一百公斤、外面樓梯又窄又濕，我們要不要先叫附近分隊支援？我先溫和請朋友退開，順手把轉角茶水擦乾跟清雜物！」",
            instructorHint: "正確（協勤主動提醒重體型請求人力支援，並承擔淨空轉角與安撫民眾任務，手冊 p.17）。",
            ppeOn: ["head_airway"],
            ppeNote: { head_airway: "協助老顧建立給氧空間並持續觀察病人呼吸與頭頸" },
            stats: { safety: 12, control: 12, team: 14, stress: -5 },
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
            label: "「學長，我看旁邊兩位朋友身材都很壯又一直說要幫忙，要不要請他們先各抓一邊腳端，我們一起早點搬下去？」",
            instructorHint: "逼真誘答（出於熱心分擔重量，但未受訓且可能飲酒的民眾施力不同步，在 85cm 窄梯極易失手，手冊 p.17）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "節點 2：建議讓未受訓且疑似飲酒之友人參與窄梯扛重，忽略專業人力支援原則（手冊 p.17）。",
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
            label: "「學長，等支援還要幾分鐘，我看人叫不太醒很急，要不要我跟郝衝彎腰先直接把他扛到樓梯口？」",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷硬扛且未保持直背用腿發力，造成閃腰與病人重心滑失（手冊 p.17；教科書 p.169）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "節點 2（致命紅線）：面對 95 公斤意識改變病人未等支援即硬扛，違反安全負荷與護腰姿勢原則（手冊 p.17；教科書 p.169）。",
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
            label: "請郝衝先別起身，先把病人雙手交叉收在胸前，確實扣上胸、骨盆與下肢三點束帶並逐條回拉測試，確認頭頸支撐穩妥才起步。",
            instructorHint: "正確（手冊 p.98 意識改變病人為高滑落風險族群，須落實三點束帶與回拉實測；教科書 p.170 雙手胸前交叉防勾撞）。",
            ppeOn: ["straps_3pt", "head_airway"],
            ppeNote: {
              straps_3pt: "已完成胸、骨盆、腿三點束帶固定並逐條回拉實測，雙手胸前交叉",
              head_airway: "已安排側護頭頸與氣道觀察，避免下樓歪斜阻塞"
            },
            stats: { safety: 12, control: 12, team: 8, stress: -5 },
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
            label: "體諒友人很急，把胸口跟骨盆兩條束帶扣好就算穩了，雙手先讓他自然垂在椅側扶手旁，下樓時再請旁人順手扶一下手肘。",
            instructorHint: "逼真誘答（看似已經扣了兩條，但意識改變病人雙手外垂在 85cm 窄梯極易勾到扶手或牆面扯偏重心，且漏扣下肢易下滑，教科書 p.170）。",
            ppeOn: ["straps_3pt"],
            ppeNote: { straps_3pt: "僅扣胸與骨盆兩條，雙手未收胸前、漏扣下肢固定" },
            stats: { safety: -14, control: -14, team: -4, stress: 12 },
            mistake: "節點 3：未將意識改變病人雙手交叉收於胸前並補齊下肢三點固定，窄梯下樓時手肘勾撞扶手引發重心晃動（教科書 p.170；手冊 p.98）。",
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
            label: "不想在現場跟焦急友人爭執耽誤救人，先把腰部那條束帶插扣壓上、沒再回拉測試就直接抬椅走上樓梯！",
            instructorHint: "觸發 BE-1〈束帶鬆脫〉：未落實三點固定且未回拉確認扣環咬合，下樓轉角處扣環鬆脫導致病人側滑摔落（手冊 p.98；教科書 p.170）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "節點 3（致命紅線）：屈服現場催促僅扣單條腰帶且未回拉實測，造成搬運椅下樓途中扣環鬆脫病人墜落（手冊 p.98；教科書 p.170）。",
            triggerBE: "c2_be1_strap_slip"
          }
        ],
        volunteer: [
          {
            label: "「郝衝先等一下！學長，大哥意識不清兩隻手還垂在外面、胸跟腳的束帶也還沒扣實，我們先幫他雙手收胸前、三條都扣好拉過再走吧！」",
            instructorHint: "正確（協勤發揮敢言文化 Speak-Up，及時攔下搶快起抬，確保雙手交叉＋三點束帶回拉實測，手冊 p.18, p.98；教科書 p.170）。",
            ppeOn: ["straps_3pt", "head_airway"],
            ppeNote: {
              straps_3pt: "協勤及時攔截補齊三點束帶並逐條回拉實測，雙手胸前交叉",
              head_airway: "協助穩住頭頸姿態再起步"
            },
            stats: { safety: 12, control: 12, team: 15, stress: -5 },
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
            label: "「學長，我看朋友快急瘋了，不然胸跟肚子兩條先扣好就好，下樓時我在旁邊順手幫大哥扶著手肘免得撞到？」",
            instructorHint: "逼真誘答（看似折衷省時間，但窄梯無法並肩行走，外垂手臂極易勾撞扶手且漏扣腿部束帶易前滑，教科書 p.170）。",
            ppeOn: ["straps_3pt"],
            ppeNote: { straps_3pt: "僅扣胸與骨盆兩條，雙手未收胸前" },
            stats: { safety: -14, control: -14, team: -4, stress: 12 },
            mistake: "節點 3：建議省略下肢束帶與雙手交叉固定，造成病人手肘在窄梯口勾撞牆角（教科書 p.170；手冊 p.98）。",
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
            label: "「學長，朋友一直催說怕腦出血，我看腰帶已經扣上去了，我們先趕快抬下樓到平地再調整好了！」",
            instructorHint: "觸發 BE-1〈束帶鬆脫〉：未落實三點固定且未拉測扣環即走樓梯，轉角重心偏移導致扣環彈開摔落（手冊 p.98；教科書 p.170）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "節點 3（致命紅線）：僅扣單條腰帶且未實測即起步下樓，導致病人於階梯轉角側滑摔落（手冊 p.98；教科書 p.170）。",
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
            label: "我站上方頭端正握上把、挺直背部用腿發力，由頭端統一喊「預備、下一階、停」口令，下方腳端控重心、第三人護前方轉角視線。",
            instructorHint: "正確（教科書 p.170–171：搬運椅下樓由頭端人員掌握全景並統一發口令，直背屈膝腿發力；手冊 p.18 單一指揮鏈）。",
            stats: { safety: 12, control: 15, team: 12, stress: -5 },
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
            label: "我改站下方腳端覺得看樓梯比較直接，邊下樓邊由我喊拍子帶節奏，請上方郝衝聽我聲音跟著往下放。",
            instructorHint: "逼真誘答（下方雖看得見腳下台階，但背對頭端且承受主要下衝重量，應由頭端統籌視線與口令、下方專心回報台階落差，教科書 p.170–171）。",
            stats: { safety: -10, control: -12, team: -8, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "節點 4：改由下方腳端主導喊口令，造成頭端視線與下放步調出現時間差（教科書 p.170–171）。",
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
            label: "為了繞過 90 度窄轉角，改請兩人一左一右貼著搬運椅兩側橫著身體一起轉過去。",
            instructorHint: "不當隊形（85cm 窄梯根本容不下兩人並排，側身扭腰扛 95kg 極易撞牆卡死或腰椎急性扭傷，教科書 p.169）。",
            stats: { safety: -18, control: -15, team: -10, stress: 14 },
            flags: { goodCarryForm: false },
            mistake: "節點 4：於 85cm 窄梯採左右並排側身橫轉，導致卡死牆角與腰部不當扭轉負荷（教科書 p.169）。",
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
            label: "先下到前方轉角與一樓動線守望，確認水漬清淨、隔開圍觀客人與友人，用簡短回報提示台階數，把行進步調口令留給頭端老顧統一喊。",
            instructorHint: "正確（協勤擔任前方動線引導與風險守望，維持單一口令指揮鏈不干擾節奏，手冊 p.18；教科書 p.171）。",
            stats: { safety: 12, control: 12, team: 15, stress: -5 },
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
            label: "看 95 公斤真的太重，趕快擠進 85 公分階梯側邊伸手抓著搬運椅扶手一起往上提，幫學長跟郝衝多分擔一點重量。",
            instructorHint: "逼真誘答（出於熱心分攤重量，但在僅 85cm 的窄梯側邊硬擠只會卡住移動空間，且側向拉扯會破壞頭腳兩端重心平衡）。",
            stats: { safety: -14, control: -14, team: -8, stress: 12 },
            flags: { goodCarryForm: false },
            mistake: "節點 4：於 85cm 窄梯硬擠側邊伸手抓椅扶手，干擾搬運重心並阻塞階梯動線（教科書 p.169–170）。",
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
            label: "站在轉角大聲幫大家數拍子「一二、一二快到了」，同時回頭跟樓上友人喊話叫他們不要擔心。",
            instructorHint: "逼真誘答（想提振士氣並安撫民眾，但在高風險搬運時由第三人搶喊拍子又同時聊天，會破壞頭端單一口令導致錯拍，手冊 p.18）。",
            stats: { safety: -12, control: -12, team: -10, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "節點 4：於階梯搬運途中多頭喊拍子並分散注意力，干擾頭端統一指揮口令（手冊 p.18；教科書 p.171）。",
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
            label: "先讓病人側頭防嗆咳，推上車後確實確認前後輪腳與滑槽雙鎖點發出「喀噠」聲並前後拉推實測，扣妥三點束帶，所有鋼瓶與包包全數固定定位才關門發車。",
            instructorHint: "正確（手冊 p.98 擔架上車雙鎖點喀噠＋推拉實測；p.77 救護車廂零飛射物與全員繫妥安全帶）。",
            ppeOn: ["wheel_locks", "straps_3pt"],
            ppeNote: {
              wheel_locks: "已確認擔架上車雙鎖點「喀噠」並前後拉推實測，車廂裝備全數固定定位"
            },
            stats: { safety: 12, control: 12, team: 10, stress: -5 },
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
            label: "先把擔架推進去聽到卡榫響一聲就先關門出發搶時間，氧氣鋼瓶先塞在長椅腳邊用腳夾穩，五分鐘車程內用手扶住就好。",
            instructorHint: "逼真誘答（誤以為短程用腳夾得住且聽到一聲就鎖好；實際上車廂急煞衝擊力遠大於肌力，未固定鋼瓶即致命飛射物，手冊 p.77, p.98）。",
            ppeOn: ["wheel_locks"],
            ppeNote: { wheel_locks: "僅聽單響未推拉實測，且車廂氧氣瓶未扣回固定架（飛射物風險）" },
            stats: { safety: -14, control: -14, team: -6, stress: 12 },
            flags: { stretcherLocked: false },
            mistake: "節點 5：未做擔架雙向推拉測試且將氧氣鋼瓶散放長椅腳邊，違反車廂零飛射物原則（手冊 p.77, p.98）。",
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
            label: "見病人乾嘔心頭一緊，擔架推上滑槽感覺卡住了就沒再壓到底確認「喀噠」鎖定聲，直接大喊司機立刻加速衝去急診！",
            instructorHint: "觸發 BE-4〈鎖點失守〉：擔架未完全咬合車廂固定鎖點即發車，轉彎煞車時擔架脫軌位移翻覆（手冊 p.98）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "節點 5（致命紅線）：擔架未壓到底聽見雙鎖點「喀噠」且未拉推實測即發車，造成行駛中擔架脫鎖位移（手冊 p.98）。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ],
        volunteer: [
          {
            label: "「郝衝先別關門！學長，我剛看到擔架尾端還沒拉推確認『喀噠』鎖死，氧氣鋼瓶也還在腳邊沒扣回架上，我先幫你們把瓶子跟包包固定好再走！」",
            instructorHint: "正確（協勤即時攔停並協助核對擔架雙鎖點與清除車廂飛射物，手冊 p.18, p.77, p.98）。",
            ppeOn: ["wheel_locks", "straps_3pt"],
            ppeNote: {
              wheel_locks: "協勤及時攔截確認擔架雙鎖點「喀噠」推拉實測，並固定車廂裝備"
            },
            stats: { safety: 12, control: 12, team: 15, stress: -5 },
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
            label: "「學長，病人好像快吐了先趕快開走吧！氧氣瓶跟朋友的包包我坐在長椅上幫你們用雙手跟膝蓋夾緊撐到醫院！」",
            instructorHint: "逼真誘答（熱心想用身體固定裝備搶時間，但在緊急煞車時徒手與膝蓋絕對擋不住金屬鋼瓶，且易造成協勤重傷，手冊 p.77）。",
            ppeOn: ["wheel_locks"],
            ppeNote: { wheel_locks: "未確認雙鎖點拉推實測，車廂重物以徒手扶持（飛射物風險）" },
            stats: { safety: -14, control: -14, team: -6, stress: 12 },
            flags: { stretcherLocked: false },
            mistake: "節點 5：建議以徒手／膝蓋夾持未固定之氧氣鋼瓶並省略擔架推拉測試（手冊 p.77, p.98）。",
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
            label: "「學長，感覺已經卡進去了，病人快吐了我們別再浪費時間拉擔架，我幫你們把門關起來趕快走！」",
            instructorHint: "觸發 BE-4〈鎖點失守〉：擔架未完全落鎖即關門發車，導致行進間滑動翻覆（手冊 p.98）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "節點 5（致命紅線）：未確認擔架完全落鎖即催促關門發車，釀成車廂擔架脫鎖位移事故（手冊 p.98）。",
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
            label: "「一定要講！」立刻重評意識、瞳孔與頭頸部，主動向家屬／友人誠實說明剛剛轉角有滑偏擦碰與處置，並完整寫進救護紀錄與急診口頭交班。",
            instructorHint: "正確（手冊 p.18 公正文化與誠實揭露、p.99 交班須含現場與搬運異常供急診評估是否加做頭頸外傷檢查，隱匿只會雙輸）。",
            stats: { safety: 12, control: 12, team: 15, stress: -6 },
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
            label: "先在車上再仔細測一次血壓與瞳孔確認沒變差，既然外觀沒傷，只私下在交班單備註「搬運微晃」，不主動向友人提起免得他在車上情緒失控。",
            instructorHint: "逼真誘答（看似顧及醫療又不想刺激家屬，但刻意避重就輕、未透明告知家屬與口頭強調撞擊點，一旦後續調閱監視器或病情惡化仍會引發重大信任危機，手冊 p.18, p.99）。",
            stats: { safety: -12, control: -10, team: -14, stress: 14 },
            mistake: "突發 A：搬運發生頭部擦碰後僅在紀錄模糊帶過、未主動向家屬誠實揭露且未口頭提醒急診檢查撞擊處（手冊 p.18, p.99）。",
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
            label: "既然人有穩穩接住、外觀也沒破皮紅腫，講出來只會節外生枝惹糾紛，大家默契先不提這段小插曲，趕快把人送進急診交班完事。",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運碰撞導致急診漏失合併外傷評估，且事後經監視器曝光引爆醫病信任危機與司法爭訟（手冊 p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "突發 A（致命紅線）：因懼怕責難而隱匿搬運滑偏擦碰，違反誠實交班與公正文化底線（手冊 p.18, p.99）。",
            triggerBE: "c2_be3_hide_incident"
          }
        ],
        volunteer: [
          {
            label: "「學長、郝衝，我覺得一定要老實講！我們先再幫大哥看一下瞳孔跟頭側，等等跟朋友和急診醫師清楚說明剛才轉角滑了一下、已經接住並檢查過，紀錄也寫明白！」",
            instructorHint: "正確（協勤在關鍵時刻守住誠實透明與敢言文化底線，保護病人完整醫療評估也保護團隊公信力，手冊 p.18, p.99）。",
            stats: { safety: 12, control: 12, team: 18, stress: -6 },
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
            label: "「外觀真的沒傷，不然我們先別跟朋友講怕他激動，等進急診室再悄悄在紙本上寫『下樓有晃動』讓醫師自己看就好？」",
            instructorHint: "逼真誘答（避開當下衝突卻埋下事後監視器揭露與資訊不對稱的巨大地雷，手冊 p.18, p.99）。",
            stats: { safety: -12, control: -10, team: -14, stress: 14 },
            mistake: "突發 A：建議隱瞞家屬並僅以模糊字眼帶過搬運碰撞，忽略透明溝通與完整外傷提醒（手冊 p.18, p.99）。",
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
            label: "「反正沒摔到地上也沒流血，提這個等等反而被家屬怪罪，我們就裝沒事趕快交班結案吧！」",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運擦碰違反專業倫理與誠實交班原則（手冊 p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "突發 A（致命紅線）：提議隱匿搬運碰撞不通報、不交班，引發急診漏評與信任崩盤（手冊 p.18, p.99）。",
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
            label: "保持坐姿繫緊安全帶絕不貿然起身，待車輛穩住後立刻重評病人氣道、意識與三點束帶，確認車廂安全並回報駕駛，將此次急煞一併寫入急診交班。",
            instructorHint: "正確（手冊 p.77 行進間全程繫安全帶不站立；p.98–99 任何途中震盪皆應重評並納入交班）。",
            checkStretcherLock: true,
            stats: { safety: 12, control: 12, team: 12, stress: -5 },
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
            label: "怕病人撞到擔架護欄，第一時間立刻解開安全帶起身半蹲，用自己身體去撐住擔架床頭與病人肩膀。",
            instructorHint: "逼真誘答（本能想護病人，但行進中解安全帶站立是救護車內救護員最致命的撞擊致傷原因，反會砸在病人身上造成二次傷害，手冊 p.77）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "突發 B：行進急煞瞬間解開安全帶起身，增加自身撞擊與壓傷病人之風險（手冊 p.77）。",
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
            label: "車才稍微穩住就趕緊叫司機別管剛剛的碰撞聲、直接加速衝過下個路口趕去醫院，連擔架鎖點跟病人意識都先不重評。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後未確認擔架鎖點與車廂重物位移即再度加速，二次轉彎釀成擔架脫鎖失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "突發 B（致命紅線）：急煞震盪後未檢查擔架鎖點、車廂重物與病人狀態即催促加速，導致二次位移事故（手冊 p.77, p.98）。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ],
        volunteer: [
          {
            label: "全程繫緊安全帶穩住重心不起身，待車輛停穩立刻幫老顧確認病人束帶與頭頸、檢查車廂有無物品滑落，並提醒把急煞過程補進交班。",
            instructorHint: "正確（手冊 p.77 嚴守行進繫帶原則；p.98–99 協助重評與提醒誠實交班）。",
            checkStretcherLock: true,
            stats: { safety: 12, control: 12, team: 15, stress: -5 },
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
            label: "擔心病人滑動，趁急煞瞬間趕快解開安全帶撲過去抱住擔架欄杆跟一旁的急救包。",
            instructorHint: "逼真誘答（出於熱心想穩住病人與器材，但行車急煞解開安全帶起身極易拋飛撞傷，手冊 p.77）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "突發 B：行進急煞當下解開安全帶起身扶持，違反車廂乘員安全底線（手冊 p.77）。",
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
            label: "見司機剛閃過機車，急忙拍前窗催司機別停直接踩油門繼續衝，沒確認剛才震動有沒有讓擔架鎖點鬆脫。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後忽略檢核鎖點與飛射物即催加速，導致二次轉彎擔架失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "突發 B（致命紅線）：急煞後未確認擔架鎖定與病人狀況即催促加速（手冊 p.77, p.98）。",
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
            label: "立刻操作壓額提下巴／置入鼻咽呼吸道解除打鼾氣道阻塞、給高濃度氧氣，記下瞳孔不等大時間點並馬上無線電預警急診啟動腦中風團隊與 CT 待命。",
            instructorHint: "正確（手冊 p.98–99 運送即醫療：即時處置氣道缺氧、記錄惡化時間趨勢並提早預警急診清空腦部電腦斷層）。",
            ppeOn: ["head_airway"],
            stats: { safety: 12, control: 15, team: 12, stress: -6 },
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
            label: "剩四分鐘就到醫院了，先叫司機鳴笛加速闖過去，不要在搖晃車上動病人的頭頸或浪費時間打預警電話，怕血壓飆更高。",
            instructorHint: "逼真誘答（看似想搶時間與怕升血壓，但放任打鼾氣道阻塞會立刻造成缺氧性二次腦傷，且不提前預警會讓急診措手不及，手冊 p.98–99）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "突發 C：發現打鼾氣道阻塞與瞳孔不等大卻未處置氣道，亦未提前預警急診啟動神經急症流程（手冊 p.98–99）。",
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
            label: "看病人剛才聚餐喝過酒，以為他只是累到熟睡打呼，夾好血氧夾後先低頭把平板上的救護紀錄打完，等下到醫院再交給醫師看。",
            instructorHint: "觸發 BE-5〈漏判惡化〉：落入飲酒定錨偏誤且途中低頭填表，忽略打鼾氣道阻塞與瞳孔不等大警訊（手冊 p.98–99「運送即醫療」）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "突發 C（致命紅線）：把氣道阻塞打鼾聲誤判為酒醉熟睡並低頭填單，未重評瞳孔與通報急診（手冊 p.98–99）。",
            triggerBE: "c2_be5_missed_deterioration"
          }
        ],
        volunteer: [
          {
            label: "「學長！大哥突然開始大聲打呼、血氧一直在掉、叫不醒了！」立刻大聲閉圈通報並遞上輔助呼吸道與高濃度氧氣面罩，提醒提早預警急診！",
            instructorHint: "正確（協勤盯緊病人趨勢並大聲閉圈警示，打斷定錨偏誤、協助警消即時開放氣道與預警急診，手冊 p.18, p.98–99）。",
            ppeOn: ["head_airway"],
            stats: { safety: 12, control: 12, team: 18, stress: -6 },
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
            label: "「只剩四分鐘就到急診了，學長要不要叫郝衝踩油門開快一點衝過去，我們先不要動大哥的頭？」",
            instructorHint: "逼真誘答（誤以為靠開快車就能解決，但氣道阻塞四分鐘足以造成不可逆缺氧，且飆車增高行車風險，手冊 p.98）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "突發 C：面對氣道打鼾與掉血氧建議加速衝刺而非即刻提醒處置氣道與院端預警（手冊 p.98–99）。",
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
            label: "想說大哥本來就喝了酒，打呼應該只是睡比較沉，別打斷老顧跟郝衝填紀錄，安靜坐著等到急診再說。",
            instructorHint: "觸發 BE-5〈漏判惡化〉：把致命氣道阻塞誤認為酒醉熟睡且未開口示警，延誤處置釀成缺氧呼吸衰竭（手冊 p.18, p.98–99）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "突發 C（致命紅線）：忽略血氧驟降與異常打鼾聲未即刻示警，落入定錨偏誤（手冊 p.98–99）。",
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
            label: "先請眾人暫停移床動作十秒專心聽講，用 60 秒結構化報出：年齡與發病時間、意識與瞳孔惡化趨勢、最新生命徵象、已給處置，並誠實交代現場狹窄搬運狀況，確認醫師覆誦後才移床。",
            instructorHint: "正確（手冊 p.99：60 秒結構化 ISBAR 交班、先講關鍵趨勢與異常、含途中事件並確認接收方覆誦）。",
            stats: { safety: 12, control: 15, team: 15, stress: -6 },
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
            label: "體恤急診現場很忙，先趕快把病人過床到急診推床，把寫好生命徵象的紀錄表塞給護理師說「數據都寫在上面了」，簡短一句「餐廳二樓昏倒」就準備收擔架退場。",
            instructorHint: "逼真誘答（看似不耽誤急診，但沒有口頭點出意識惡化趨勢、發病時間與搬運狀況，在忙碌急診極易被當成一般酒醉路倒而延誤腦部 CT，手冊 p.99）。",
            stats: { safety: -12, control: -15, team: -12, stress: 12 },
            mistake: "突發 D：未執行口頭結構化交班與覆誦確認，僅留書面數據易導致急診低估神經惡化優先序（手冊 p.99）。",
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
            label: "為了怕漏講細節，從幾點接到派遣、餐廳二樓幾張桌子、友人怎麼捲袖子、沿途哪個紅綠燈塞車一路慢慢講了快三分鐘，把意識變差留在最後一句才提。",
            instructorHint: "逼真誘答（出於求周全不漏報，但缺乏結構化排序讓關鍵警訊淹沒在流水帳裡，浪費急診檢傷黃金時間，手冊 p.99）。",
            stats: { safety: -8, control: -12, team: -10, stress: 10 },
            mistake: "突發 D：交班欠缺結構化優先序，冗長敘事延誤醫師即時掌握意識惡化與處置重點（手冊 p.99）。",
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
            label: "先溫和把焦急插話的友人引到一旁安撫、替交班騰出安靜空間，待學長報完主要生命徵象後，簡短補提醒途中血壓與現場搬運細節，讓醫師一次掌握完整資訊。",
            instructorHint: "正確（協勤守住單一窗口不搶話、溫和分流家屬干擾並精準補齊遺漏關鍵細節，手冊 p.18, p.99）。",
            stats: { safety: 12, control: 12, team: 18, stress: -6 },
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
            label: "看急診這麼忙，趕快幫忙直接推擔架把病人先過床，順手把寫著數值的平板交給護理師說「都記在裡面了」，好讓大家快點撤退不擋路。",
            instructorHint: "逼真誘答（好意想幫忙不擋路，但在未完成口頭交班前匆忙過床撤離，容易遺漏關鍵趨勢與異常提醒，手冊 p.99）。",
            stats: { safety: -12, control: -15, team: -12, stress: 12 },
            mistake: "突發 D：未待口頭結構化交班與醫師覆誦即匆忙推動過床，容易遺漏關鍵臨床與搬運資訊（手冊 p.99）。",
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
            label: "怕郝衝漏講現場經過，自己直接上前大聲接過話頭，從二樓裝潢、友人酒味到下樓步驟搶先對醫師詳細報告一遍。",
            instructorHint: "逼真誘答（想幫團隊補資料，但在吵雜急診多頭搶話反而打亂單一交班主軸並拉長時間，手冊 p.18, p.99）。",
            stats: { safety: -8, control: -10, team: -12, stress: 10 },
            mistake: "突發 D：急診交班時未採單一窗口而直接搶話，造成資訊重複與重點失焦（手冊 p.18, p.99）。",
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
  // 事故結局（BE）嚴肅教官復盤資料（5 個，全數採公正文化視角）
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
        "【《0504教科書》p.170 搬運椅操作】移動前應將病人雙手交叉置於胸前並妥善約束，避免垂出勾撞牆面扶手導致傾覆。"
      ],
      justCulture: "公正文化反思：家屬在旁催促是第一線最真實的壓力來源，但為了省下三十秒固定時間而承受階梯滑落風險絕不划算。建立「未回拉實測三點束帶，全隊不動身」的硬規則，才能在混亂中保護病人與彼此。"
    },
    c2_be2_waist_injury: {
      id: "c2_be2_waist_injury",
      stamp: "硬扛傷腰",
      title: "事故結局 BE-2：硬扛重患・轉角扭傷失衡",
      scene: "c2_narrow_stairs",
      summary: "面對 95 公斤壯碩病人與狹窄轉角木梯，未等鄰近分隊支援便硬著頭皮雙人彎腰直抬——才剛挪到轉角，腰椎一陣劇痛襲來瞬間失力，兩人重心失衡連帶讓病人重重跌回樓梯平台！",
      violatedRules: [
        "【《救護安全手冊》p.17 搬運前評估與人力支援】遇到重體型病人或狹窄、濕滑、無電梯等困難地形，必須及早評估並請求額外人力支援，絕不逞強硬扛。",
        "【《0504教科書》p.169 搬運力學】抬舉時應保持背部挺直、重心貼近身體、以大腿肌群發力，嚴禁彎腰與扭轉脊椎承重。",
        "【《救護安全手冊》最高指導原則】隊員一旦閃腰失力，不只自己長期職災停勤，同時也會把病人置於墜落險境。"
      ],
      justCulture: "公正文化反思：許多消防救護同仁的慢性椎間盤突出，都是從「才二樓而已，撐一下就過去了」開始。主動請求支援不是能力不足，而是專業的風險管理。"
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
      justCulture: "公正文化反思：第一線高壓工作不可能百分之百零意外；真正摧毀專業信任的往往不是那次微滑，而是怕被究責而選擇隱匿。唯有透明誠實並從流程改善，弟兄與民眾才能雙贏。"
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
      justCulture: "公正文化反思：越是病人出現乾嘔、喘鳴等緊急變化，上車那十秒越容易跳過推拉確認。把「聽喀噠＋拉一下＋掃一眼無散物」做成全隊固定口訣，就能根絕車廂二次事故。"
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
      justCulture: "公正文化反思：平板紀錄可以晚兩分鐘補完，但氣道阻塞四分鐘就不可逆。車廂裡永遠要有一雙眼睛盯著病人呼吸起伏，而不是兩個人一起低頭滑平板。"
    }
  }
};
