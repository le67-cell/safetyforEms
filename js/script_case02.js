/**
 * 活著返隊｜All Buddies Come Back Home! — 第二卷劇本：《深夜階梯：鬆脫的扣環》
 * =========================================================================
 * 【教學與倫理設計基準】
 * 1. 去識別化改編台灣搬運椅滑落事故反思：完全匿名化（無真實縣市、路段、店家、醫院與個資），
 *    採內政部消防署「公正文化（Just Culture）」視角聚焦系統風險與流程防護。
 * 2. 官方教材依據：
 *    - 《救護安全手冊》（2026 年 7 月初版）：
 *      p.6, p.8, p.30–31（公正文化與免責回報）、p.7, p.11（班前功能性實測、拒絕形式勾選）、
 *      p.17（重體型人力支援評估）、p.18, p.24–27（閉圈溝通、敢言文化與 TRM 事前簡報）、
 *      p.75, p.223（車內全員安全帶、乘載管制與陪同家屬風險告知）、p.77（零拋射物與擔架雙重鎖定）、
 *      p.91–92, p.98–99, p.185（運送即醫療、擔架鎖點、三點固定、ISBAR 60 秒誠實交班與腦中風預警）、
 *      p.120–121, p.124（標準防護措施與避免過早穿戴醫療手套搬器材）、
 *      p.143–153（第 8 章〈病人搬運與人體工學〉：5B 原則、SAFE 守則、p.153 無電梯窄梯 90kg 搬運椅案例）。
 *    - 參考教科書：p.68–70（護腰搬運力學與負重安全）、p.169–170（頭側發號口令、搬運椅雙手環抱胸前固定）、p.351（ISBAR 交班架構）。
 */
window.CASE_02 = {
  id: "case02_stair_carry",
  volumeTag: "第二卷",
  shortTitle: "深夜階梯",
  themeBadge: "深夜急病・二樓救援",
  title: "第二卷・深夜階梯：鬆脫的扣環",
  subtitle: "無電梯二樓餐廳深夜急病｜搬運與後送實務演練",
  summary: "凌晨 00:50，商業街老透天二樓餐廳傳出聚餐民眾突然倒地、意識不清叫不太醒，現場沒有電梯……",
  tacticalMapId: "stair2f",
  tacticalZoomTitle: "二樓轉角磨石子窄梯・空間配置圖",
  tacticalChoicePrefix: "隊形",
  ppePanelLabel: "現場與後送檢核（點擊看說明）",
  ppeSectionTitle: "現場與後送檢核",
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
    control: "現場掌控",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "mask_gloves",
      name: "口罩與手套備妥",
      shortName: "標準防護",
      tier: "standard",
      icon: "gloves",
      desc: "基礎標準防護（PPE）：防範意識改變病人嘔吐物與血體液暴露；依手冊 p.124 勿過早戴醫療手套搬器材開車門，應備妥並於接觸病人前換戴乾淨手套（手冊 p.11, p.120–121, p.124）。"
    },
    {
      id: "straps_3pt",
      name: "三點束帶實測",
      shortName: "三點束帶",
      tier: "highrisk",
      icon: "strap",
      desc: "搬運椅與擔架之胸部、骨盆、下肢三點固定，扣上後必須實際回拉測試扣環咬合，且病人雙手應環抱交叉置於胸前（手冊 p.7, p.11, p.98, p.153；參考教科書 p.170）。"
    },
    {
      id: "wheel_locks",
      name: "輪腳與滑槽鎖點",
      shortName: "輪腳鎖點",
      tier: "highrisk",
      icon: "lock",
      desc: "搬運椅展開卡榫與主擔架上車雙鎖點皆須聽見「喀噠」並前後推拉實測；車廂裝備同步固定杜絕拋射物（手冊 p.75, p.77, p.98, p.152）。"
    },
    {
      id: "head_airway",
      name: "頭頸與氣道監測",
      shortName: "頭頸監測",
      tier: "standard",
      icon: "airway",
      desc: "意識改變病人肌張力不足且隨時可能惡化或嘔吐，搬運與運送全程須持續監看氣道、呼吸音與瞳孔變化（手冊 p.98–99, p.185）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）p.6–8, p.11, p.30–31〈班前功能性實測與公正文化〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.17–18, p.24–27〈重體型人力支援、閉圈溝通與 TRM 事前簡報〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.75–77, p.223〈車內全員安全帶、零拋射物與陪同家屬風險告知〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.91–92, p.98–99, p.185〈運送即醫療、擔架鎖點與 ISBAR 誠實交班〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.120–121, p.124〈標準防護措施與醫療手套穿戴時機〉",
    "內政部消防署《救護安全手冊》（2026.07 初版）p.143–153〈第 8 章：病人搬運與人體工學、5B／SAFE 原則與窄梯案例〉",
    "參考教科書 p.68–70〈護腰搬運力學〉、p.169–170〈頭側發號口令與搬運椅操作〉、p.351〈ISBAR 交班架構〉"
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
      badge: "第一級・主導處置",
      summary: "擔任本趟第一線主手，負責裝備檢核、現場評估、移位指揮與院端交接溝通。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "同層級志願協勤夥伴，負責提醒安全盲點、外圍動線協助、現場觀察與團隊支援。"
    }
  ],

  chapters: [
    { id: "intro_dispatch", label: "序幕：深夜 00:50 派遣令" },
    { id: "node1_prep", label: "節點 1：發車前出勤整備" },
    { id: "node2_scene_assess", label: "節點 2：二樓包廂初評" },
    { id: "node3_chair_strap", label: "節點 3：準備移位下樓" },
    { id: "node4_tactical", label: "節點 4：磨石子窄梯巡檢與配置" },
    { id: "node5_loading", label: "節點 5：一樓上車與出發準備" },
    { id: "node6_wheel", label: "節點 6：119 現場無線電突發插播" },
    { id: "node7_er_handover", label: "節點 7：急診檢傷台交班" }
  ],

  wheelEvents: [
    { id: "A", shortTitle: "轉角一滑", title: "突發狀況：轉角微滑與車上猶豫", instructorLabel: "搬運椅微滑擦撞後誠實揭露 vs 隱匿（新聞核心）", tag: "最後兩階過彎微滑擦碰，同桌友人沒看見", color: "#8f241f", targetNode: "eventA_intro" },
    { id: "B", shortTitle: "車廂急煞", title: "突發狀況：路口急煞與車廂慣性", instructorLabel: "行車急煞安全帶與車廂零拋射物驗證", tag: "路口機車違規切入，司機緊急重踩煞車", color: "#7c4b1e", targetNode: "eventB_intro" },
    { id: "C", shortTitle: "呼吸變沉", title: "突發狀況：途中呼吸轉沉與打鼾聲", instructorLabel: "疑似顱內出血惡化・氣道處置與院端預警", tag: "車行過半，病人呼吸突然變沉發出打鼾聲", color: "#25495c", targetNode: "eventC_intro" },
    { id: "D", shortTitle: "硬擠同行", title: "突發狀況：醉酒友人硬要擠進後艙", instructorLabel: "陪同家屬／酒醉親友乘載管制、安全帶與風險告知（手冊 p.75, p.223）", tag: "關尾門前，滿身酒氣的友人搶著要爬進後艙", color: "#314a34", targetNode: "eventD_intro" }
  ],

  competencies: [
    { id: "c2_prep_equip", plainLabel: "出門前先拉過扣環跟椅架，防護備齊", label: "班前器材功能實測與醫療手套穿戴時機（椅鎖／束帶扣環拉測）", ref: "手冊 p.7, p.11, p.124" },
    { id: "c2_manpower_assess", plainLabel: "太重別硬扛，提早叫支援", label: "重體型與狹窄階梯搬運評估與請求人力支援（5B／SAFE 原則）", ref: "手冊 p.17, p.145–153；參考教科書 p.68–70" },
    { id: "c2_stair_sop", plainLabel: "三條束帶扣實、雙手收胸、頭端喊口令", label: "搬運椅三點固定、雙手環抱胸前、頭端統一發口令與窄梯隊形", ref: "手冊 p.18, p.98, p.151–153；參考教科書 p.169–170" },
    { id: "c2_transport_secure", plainLabel: "擔架上車拉推確認、鋼瓶扣穩", label: "擔架上車雙鎖點「喀噠」實測與車廂零拋射物（含乘員安全帶）", ref: "手冊 p.75–77, p.98, p.152" },
    { id: "c2_honest_isbar", plainLabel: "盯緊呼吸，有狀況按順序老實交班", label: "搬運異常誠實揭露、途中惡化預警與 60 秒 ISBAR 結構化交班", ref: "手冊 p.6, p.18, p.91–92, p.99, p.185；參考教科書 p.351" }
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
        emt: "老顧抓起無線電，瞄了眼把急救包往車上放的郝衝對你說：「{{playerName}}，二樓沒電梯、人又叫不太醒，這趟你當主手。發車前還有半分鐘，先抓兩件事弄穩。」",
        volunteer: "老顧朝你招招手：「{{playerName}}，這麼晚來協勤辛苦了！餐廳二樓沒電梯、人叫不太醒，發車前覺得先補哪兩件事最安心？直接開口提醒我就對了。」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1：出勤前整備（4 選 2，去選項劇透＋修正醫療手套感控時機）
    // =========================================================================
    node1_prep: {
      type: "prep",
      chapter: "節點 1：發車前出勤整備",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      maxActions: 2,
      prepFinishNote: "（整備告一段落，救護車駛出車庫趕往商業街二樓餐廳！）",
      dynamicText: {
        emt: "鐵捲門正往上升，發車前你決定先處理好哪【2 件事】？",
        volunteer: "老顧一邊發動救護車一邊問你：「出門前還有點時間，{{playerName}} 你覺得先提醒我們做好哪【2 件事】比較安心？」"
      },
      rolePrepActions: {
        emt: [
          {
            id: "c2_prep_chair",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c2_act_chair_inspect",
              sceneAlt: "深夜分隊車庫展開之折疊搬運椅實測近景",
              bannerTitle: "搬運椅實機拉測：逐項檢查卡榫、三條束帶與輪腳煞車",
              doneBanner: "搬運椅展開鎖扣、三條束帶與輪腳煞車全數實測完畢",
              completeBtnLabel: "完成搬運椅實測 →",
              defaultNote: "點選搬運椅的骨架卡榫、胸／骨盆／腿三條束帶與底部輪腳煞車實際測試，確認沒滑牙或扭捲。",
              missNote: "直接點搬運椅的上方展開骨架、三條黑色束帶扣環或底部四顆輪腳煞車測試。",
              items: [
                {
                  id: "frame_latch",
                  title: "上方折疊骨架與側邊紅鎖扣",
                  required: true,
                  x: 67, y: 20, w: 19, h: 15,
                  doneTag: "骨架鎖實",
                  note: "雙手下壓測試展開骨架與紅色安全鎖扣——「喀！」完全咬死無晃動，承重不會突然折疊。"
                },
                {
                  id: "chest_strap",
                  title: "胸部束帶與金屬扣環",
                  required: true,
                  x: 67, y: 34, w: 17, h: 12,
                  doneTag: "胸帶拉測",
                  note: "實際解開再扣上胸部金屬插扣並回拉測試，咬合緊密無滑牙。"
                },
                {
                  id: "pelvis_strap",
                  title: "骨盆（腰部）束帶與扣環",
                  required: true,
                  x: 59, y: 51, w: 22, h: 11,
                  doneTag: "骨盆帶拉測",
                  note: "骨盆束帶織帶平整、扣環用力回拉不鬆脫，可穩住重體型病人重心。"
                },
                {
                  id: "leg_strap",
                  title: "下肢（小腿）束帶與扣環",
                  required: true,
                  pressMode: "two_step",
                  sfx: "hazardFound",
                  x: 55, y: 70, w: 22, h: 13,
                  doneTag: "腿帶順平",
                  step1Note: "抓到異常！最下方小腿束帶扭捲斜卡在金屬扣環裡，一拉就半鬆——再點一次立刻把它順平重扣拉測！",
                  note: "已將扭捲的小腿束帶完全理平、重新扣入並用力回拉測試咬牢！還好出車前真的親手拉測過。"
                },
                {
                  id: "wheel_brakes",
                  title: "底部轉向輪與紅色腳踏煞車",
                  required: true,
                  x: 52, y: 78, w: 33, h: 18,
                  doneTag: "煞車穩固",
                  note: "腳踩下紅色輪腳煞車片再往前推測，四輪鎖死不打滑，移位上下椅更安心。"
                },
                {
                  id: "bg_amb",
                  title: "車庫左格待命 119 救護車",
                  required: false,
                  x: 20, y: 20, w: 35, h: 46,
                  note: "救護車引擎已暖妥待命，先把搬運椅各機構拉測確認完、潔手備妥乾淨手套就出發。"
                }
              ]
            },
            label: "確認口罩手套隨手可取，並把車上折疊搬運椅拉出來檢查機況。",
            instructorHint: "正確（手冊 p.7, p.11 班前功能性實測；p.124 勿過早戴醫療手套搬器材開車門，拉測後潔手、接觸病人前再換戴乾淨手套）。",
            ppeOn: ["mask_gloves"],
            ppeNote: {
              mask_gloves: "口罩已配戴、乾淨醫療手套備妥於手邊（接觸病人前換戴，避免搬器材勾破污染）"
            },
            feedback: "你順手展開搬運椅試扣拉測，果然發現腿部束帶有點扭捲卡住，立刻拉平扣緊確認咬牢後潔手！老顧點頭：「點班表不要只打勾，要真的測試過；手套等上樓接觸病人前再換戴乾淨的。」",
            stats: { safety: 7, control: 10, team: 5, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "問勤指病人體型與有無嘔吐飲酒，順便確認二樓樓梯狀況。",
            instructorHint: "正確（手冊 p.17 預先評估搬運環境與重體型人力支援需求）。",
            feedback: "勤指中心很快回報：「報案友人說剛聚餐喝過酒、病人壯碩快一百公斤突然軟倒，二樓只有一條老舊磨石子轉角窄梯！」提前掌握體型跟環境，等等心裡就有底。",
            stats: { safety: 5, control: 10, team: 8, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "趁出車前三十秒跟老顧、郝衝對好進場與移位的分工默契。",
            instructorHint: "優良選項（手冊 p.24–27 TRM 事前簡報與單一口令指揮默契）。",
            feedback: "三個人很快講好進場怎麼分工、上下樓由單一人統一發口令，老顧順勢瞄了眼郝衝：「聽到沒，沒講好別悶頭自己衝！」",
            stats: { safety: 5, control: 6, team: 14, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "疑急性腦中風搶時間，早班點過器材直接先出車到現場再架椅。",
            instructorHint: "逼真陷阱（以搶救腦中風時間合理化跳過班前器材功能實測，屬手冊 p.7, p.11, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝一腳油門立刻開出車庫！老顧眉頭微皺：「想替病人搶時間是對的，但搬運器材沒先拉測過，等下真的卡在二樓樓梯反而更慢更危險！」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "急著搶時間只信早班點表、沒親手拉測搬運椅機況；發車前多花二十秒實測才不會半路出狀況。"
          }
        ],
        volunteer: [
          {
            id: "c2_prep_chair",
            sfx: "equip",
            instrumentCheck: "photo_equip_check",
            equipCheck: {
              sceneKey: "c2_act_chair_inspect",
              sceneAlt: "深夜分隊車庫展開之折疊搬運椅實測近景",
              bannerTitle: "獲授權實測搬運椅：逐項檢查卡榫、三條束帶與輪腳煞車",
              doneBanner: "搬運椅展開鎖扣、三條束帶與輪腳煞車全數實測完畢",
              completeBtnLabel: "完成搬運椅實測 →",
              defaultNote: "老顧點頭授權：「這張搬運椅你幫我逐項測試骨架卡榫、三條束帶跟輪腳煞車，測完記得潔手！」",
              missNote: "直接點搬運椅的上方展開骨架、三條黑色束帶扣環或底部四顆輪腳煞車測試。",
              items: [
                {
                  id: "frame_latch",
                  title: "上方折疊骨架與側邊紅鎖扣",
                  required: true,
                  x: 67, y: 20, w: 19, h: 15,
                  doneTag: "骨架鎖實",
                  note: "下壓確認鋁合金展開骨架與紅色安全鎖扣完全鎖死，無鬆動間隙。"
                },
                {
                  id: "chest_strap",
                  title: "胸部束帶與金屬扣環",
                  required: true,
                  x: 67, y: 34, w: 17, h: 12,
                  doneTag: "胸帶拉測",
                  note: "扣上胸部金屬扣環並回拉確認，咬合緊密無滑牙。"
                },
                {
                  id: "pelvis_strap",
                  title: "骨盆（腰部）束帶與扣環",
                  required: true,
                  x: 59, y: 51, w: 22, h: 11,
                  doneTag: "骨盆帶拉測",
                  note: "回拉測試骨盆束帶張力正常，能牢牢穩住骨盆位置。"
                },
                {
                  id: "leg_strap",
                  title: "下肢（小腿）束帶與扣環",
                  required: true,
                  pressMode: "two_step",
                  sfx: "hazardFound",
                  x: 55, y: 70, w: 22, h: 13,
                  doneTag: "腿帶順平",
                  step1Note: "抓到異常！最下方小腿束帶扭捲斜卡在扣環內，回報學長後再點一次立刻順平重扣拉測！",
                  note: "已將扭捲的小腿束帶理平重扣並用力拉測咬實，測完立刻潔手備妥乾淨醫療手套。"
                },
                {
                  id: "wheel_brakes",
                  title: "底部轉向輪與紅色腳踏煞車",
                  required: true,
                  x: 52, y: 78, w: 33, h: 18,
                  doneTag: "煞車穩固",
                  note: "實踩紅色腳踏煞車並前推測試，四顆轉向輪牢牢煞停不打滑。"
                },
                {
                  id: "bg_amb",
                  title: "車庫左格待命 119 救護車",
                  required: false,
                  x: 20, y: 20, w: 35, h: 46,
                  note: "救護車已發動待命，測完搬運椅這幾個部位就能馬上出發。"
                }
              ]
            },
            label: "「口罩手套我先確認備妥，學長我幫把車上搬運椅拉出來檢查機況？」",
            instructorHint: "正確（協勤主動確認標準防護備妥並獲授權協助器材功能實測，手冊 p.7, p.11, p.124）。",
            ppeOn: ["mask_gloves"],
            ppeNote: {
              mask_gloves: "已戴口罩並備妥乾淨手套（拉測完器材後潔手，接觸病人前再換戴）"
            },
            feedback: "老顧點頭授權：「好，你幫我拉測一下卡榫跟扣環！」你一拉果然發現腿帶有點扭捲，立刻拉平扣牢後潔手！老顧比讚：「點班表不要只打勾，要真的測試過！」",
            stats: { safety: 7, control: 10, team: 12, stress: -5 },
            flags: { checkedChair: true },
            competency: "c2_prep_equip"
          },
          {
            id: "c2_prep_intel",
            label: "「老透天餐廳沒電梯，先請勤指追問體型、飲酒與樓梯狀況？」",
            instructorHint: "正確（主動提醒評估重體型與狹窄地形人力支援，手冊 p.17）。",
            feedback: "老顧立刻呼叫勤指中心，很快回傳：「剛聚餐喝過酒、病人壯碩快一百公斤突然軟倒，二樓只有老舊磨石子轉角窄梯！」提前知道環境，心裡有底多了。",
            stats: { safety: 5, control: 10, team: 12, stress: -5 },
            flags: { hasIntel: true }
          },
          {
            id: "c2_prep_brief",
            label: "「出車前先確認一下等等我的協勤位置跟溝通默契？」",
            instructorHint: "優良選項（協勤主動確認自身安全守望角色與單一口令分工，手冊 p.18, p.24–27）。",
            feedback: "老顧點頭笑說：「這樣最穩！等等樓上動線跟家屬交給你幫忙盯，上下樓口令全聽單一人喊，才不會大家各走各的。」",
            stats: { safety: 5, control: 6, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "c2_prep_rush",
            label: "「人叫不醒很趕，早班才剛點檢完，先開過去路上再拿裝備？」",
            instructorHint: "逼真陷阱（以病情緊急與早班點表省略功能拉測，屬手冊 p.7, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝直接催油門出發！老顧搖搖頭看你：「緊張病人很正常，不過協勤最大的價值就是幫我們把容易漏掉的器材實測先盯住，光看點檢表看不出扣環有沒有滑牙。」",
            stats: { safety: -12, control: -12, team: -8, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "急著趕場只信交班點檢沒實測搬運椅機況；器材一定要親手拉過才敢上樓。"
          }
        ]
      },
      next: "node2_scene_assess"
    },

    // =========================================================================
    // 節點 2：二樓包廂初評與人力支援決策
    // =========================================================================
    node2_scene_assess: {
      chapter: "節點 2：二樓包廂初評",
      scene: "c2_restaurant_2f",
      speaker: "friend",
      leftChar: "senior_calm",
      rightChar: "c2_friend_anxious",
      activeSide: "right",
      dynamicText: {
        emt: "進到二樓包廂換戴乾淨手套，桌上滿是空酒瓶與酒氣。52 歲壯碩男子（約 95 公斤）倒在圓桌旁、對痛才含糊呻吟；外頭磨石子窄梯僅寬 85 公分、轉角有茶水微濕。兩位壯漢友人捲起袖子喊：「快一點，我們幫你們抬下去！」",
        volunteer: "進到二樓換上乾淨手套，桌上擺滿空酒瓶、滿屋酒氣。52 歲壯碩男子（約 95 公斤）倒在圓桌旁叫不太醒，外面 85 公分磨石子轉角梯地上微濕。兩位熱心友人彎腰就要伸手幫忙抬，郝衝看了老顧一眼似乎有點猶豫……"
      },
      roleChoices: {
        emt: [
          {
            label: "先給氧穩氣道、請友人退開，加派鄰近分隊支援並清轉角。",
            instructorHint: "正確（手冊 p.17, p.145–153 遇重體型與困難地形務必主動請求人力支援，勿讓未受訓飲酒民眾扛重；同時穩定氣道與環境）。",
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
              text: "老顧接上氧氣並向友人沉穩解釋：「我們先給氧穩呼吸，已叫隔壁分隊三分鐘內趕來一起安全搬，才不會在窄梯摔傷他。」友人聽懂後退開，支援同仁很快抵達樓下待命。"
            },
            next: "node3_chair_strap"
          },
          {
            label: "先給氧，借兩位壯漢友人各抬一腳四人立刻搬下樓搶快。",
            instructorHint: "逼真誘答（想省下幾分鐘等支援，但未受訓民眾發力不均、喝過酒或遇轉角突然鬆手極易導致病人墜落與隊員閃腰，手冊 p.17, p.153）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "想借壯漢朋友幫忙省時間，但喝過酒又沒練過口令的熱心路人一步踏錯反而更容易摔病人；改請他們幫忙清空一樓走道，搬運還是等專業支援。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "剛起身試提三秒，喝了酒的友人腳一滑差點鬆手！老顧連忙喊停：「謝謝大哥好意，樓梯太滑我們請專業弟兄來！」他低聲提醒你：「沒受過訓又喝過酒，半路一鬆手全部重量會砸在我們跟病人身上！」"
            },
            next: "node3_chair_strap"
          },
          {
            label: "怕等支援延誤搶救，叫郝衝別等兩人分站頭腳立刻直接抬下樓！",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷雙人硬抬 95kg 過 85cm 濕滑窄梯，於轉角閃腰並造成病人失衡（手冊 p.17, p.145–149；參考教科書 p.68–70）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "95 公斤加窄濕轉角梯兩個人硬扛太容易閃腰又摔到病人；及早喊附近分隊支援才是真專業。",
            triggerBE: "c2_be2_waist_injury"
          }
        ],
        volunteer: [
          {
            label: "「學長先叫附近分隊支援！我請友人退開並擦乾轉角水漬。」",
            instructorHint: "正確（協勤主動提醒重體型請求人力支援，並承擔淨空轉角與安撫民眾任務，手冊 p.17, p.153）。",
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
            instructorHint: "逼真誘答（出於熱心分擔重量，但未受訓且飲酒的民眾施力不同步，在 85cm 窄梯極易失手，手冊 p.17, p.153）。",
            ppeOn: ["head_airway"],
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            mistake: "熱心朋友喝了酒又沒配合過口令，一起上窄梯很容易重心亂掉；請他們幫忙開門清走道，抬人還是交給專業支援。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "剛一試抬，身旁友人渾身酒氣差點絆到椅腳！老顧趕緊叫停改請勤指中心加派分隊人力：「聚餐現場民眾沒受過訓又喝過酒，千萬別拿彼此的腰跟病人的頭去賭！」"
            },
            next: "node3_chair_strap"
          },
          {
            label: "「人叫不醒很急，別等支援了我先跟郝衝兩人直接抬下樓？」",
            instructorHint: "觸發 BE-2〈硬扛傷腰〉：超負荷雙人硬扛 95kg 過窄濕轉角梯，造成閃腰與病人重心滑失（手冊 p.17, p.145–149；參考教科書 p.68–70）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "95 公斤重患在窄梯前千萬別兩人硬扛；等支援到、直背用腿發力才不會閃腰又摔病人。",
            triggerBE: "c2_be2_waist_injury"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：二樓搬運椅實景固定操作（#68 動作前 → #69 動作後連貫切換）
    // =========================================================================
    node3_chair_strap: {
      type: "action_sim",
      chapter: "節點 3：二樓搬運椅固定操作",
      scene: "c2_act_patient_chair_strap",
      speaker: "friend",
      leftChar: "senior_calm",
      rightChar: "c2_friend_anxious",
      activeSide: "right",
      dynamicText: {
        emt: "眾人將 95 公斤病人移坐上搬運椅，友人連聲催促：「都坐上去了快抬下去啦！」請直接點選畫面中的病人與椅身部位做好固定，確認妥當再推往樓梯口：",
        volunteer: "病人移上搬運椅，友人不斷催促起抬。老顧點頭授權：「{{playerName}}，下樓前你幫我親手確認病人姿態跟固定帶，做好再喊我們推！」請直接點擊畫面操作："
      },
      actionSim: {
        mode: "before_after",
        beforeSceneKey: "c2_act_patient_chair_strap",
        afterSceneKey: "c2_act_strap_secured",
        sceneAlt: "病人坐於搬運椅尚未完成固定之實景",
        afterAlt: "病人雙手收胸且胸骨盆腿三點束帶全數扣妥之實景",
        bannerTitle: "二樓搬運椅實景固定：直接點擊畫面中需要處置的部位",
        doneBanner: "雙手收胸與三點束帶全數扣實拉測完畢！",
        submitLabel: "完成固定，推往樓梯口 →",
        defaultNoteByRole: {
          emt: "點選畫面中病人的手部、胸腰腿束帶、臉部或周圍環境，確認固定到位再按下推進。",
          volunteer: "獲老顧授權協助確認固定！點選病人雙手、各段束帶與周圍空間，做妥再按推進。"
        },
        allDoneNote: "雙手已平整交叉收於胸前，胸、骨盆、小腿三條束帶「喀噠」全數扣實拉測完成！",
        missNote: "再仔細看看病人的姿態、手臂位置與搬運椅各處束帶是否都已處理妥當。",
        requiredTaskIds: ["arms", "chest", "pelvis", "leg"],
        beIfCompletedFewerThan: 3,
        zones: [
          {
            id: "obs_head",
            title: "病人頭頸與臉色",
            isTask: false,
            x: 50, y: 28, w: 10, h: 15,
            note: "病人臉頰泛紅、意識嗜睡微前傾，下樓全程必須有人盯緊下巴別前垂壓迫氣道。"
          },
          {
            id: "task_arms_r",
            taskId: "arms",
            title: "病人右側外垂手臂",
            isTask: true,
            isAlias: true,
            x: 42, y: 50, w: 8, h: 16,
            doneTag: "雙手收胸",
            note: "已將病人雙手輕柔抬起、平整交叉環抱收進胸前，避免過 85 公分窄門與金屬扶手時手肘勾撞！"
          },
          {
            id: "task_arms_l",
            taskId: "arms",
            title: "病人左側外垂手臂",
            isTask: true,
            x: 60, y: 49, w: 9, h: 14,
            doneTag: "雙手收胸",
            note: "已將病人雙手輕柔抬起、平整交叉環抱收進胸前，避免過 85 公分窄門與金屬扶手時手肘勾撞！"
          },
          {
            id: "task_chest",
            taskId: "chest",
            title: "胸部束帶與插扣",
            isTask: true,
            x: 49, y: 41, w: 12, h: 10,
            doneTag: "胸帶扣測",
            note: "「喀噠！」胸部束帶已扣牢並回拉實測不鬆脫，穩住上半身避免下樓前撲。"
          },
          {
            id: "task_pelvis",
            taskId: "pelvis",
            title: "骨盆（腰部）束帶與插扣",
            isTask: true,
            x: 46, y: 61, w: 14, h: 10,
            doneTag: "骨盆帶扣測",
            note: "「喀噠！」骨盆束帶貼合胯部扣緊並用力回拉實測，牢牢固定 95 公斤重心。"
          },
          {
            id: "task_leg",
            taskId: "leg",
            title: "下肢（小腿）束帶與插扣",
            isTask: true,
            x: 42, y: 74, w: 18, h: 13,
            doneTag: "腿帶扣測",
            note: "「喀噠！」小腿束帶收緊扣牢並回拉確認，防止下樓傾斜時雙腳往前滑出踩空。"
          },
          {
            id: "obs_door",
            title: "右側通往窄梯之木門",
            isTask: false,
            x: 74, y: 26, w: 18, h: 52,
            note: "門外緊接 85 公分磨石子轉角窄梯與金屬管扶手，任何外垂手肘或鬆開束帶都會卡撞出事。"
          },
          {
            id: "obs_table",
            title: "後方餐桌與空酒瓶",
            isTask: false,
            x: 24, y: 52, w: 21, h: 23,
            note: "餐桌滿是空酒瓶與碗盤，起抬轉向時留心輪腳不要勾到椅腳。"
          }
        ],
        outcomes: {
          emt: {
            perfect: {
              ppeOn: ["straps_3pt", "head_airway"],
              ppeNote: {
                straps_3pt: "已親手完成雙手胸前交叉與胸、骨盆、腿三點束帶回拉實測",
                head_airway: "下樓全程專人盯緊頭頸姿態與呼吸，防止頭前垂堵住氣道"
              },
              stats: { safety: 8, control: 12, team: 8, stress: -5 },
              flags: { usedThreePointStraps: true },
              response: {
                speaker: "senior",
                scene: "c2_act_strap_secured",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你俐落收妥雙手、逐條回拉三點束帶，同時簡短安撫友人「這三十秒是在保他下樓不會滑摔」。老顧比讚：「固定到位！下樓盯緊他下巴別前垂壓到氣道，準備走！」"
              },
              next: "node4_tactical"
            },
            partial: {
              ppeOn: ["straps_3pt"],
              ppeNote: { straps_3pt: "搬運椅固定有漏項（少收雙手或漏扣一條束帶），過門口險些勾撞" },
              stats: { safety: -14, control: -14, team: -4, stress: 12 },
              mistake: "意識不清的病人沒收雙手或漏扣任一條束帶，過 85 公分窄門與扶手時極易勾撞或重心偏斜；雙手收胸前＋三點束帶回拉實測一步都別省。",
              response: {
                speaker: "senior",
                scene: "c2_restaurant_2f",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "剛推到樓梯口，未處理妥當的部位立刻「咚」一聲差點卡上門框與金屬扶手！老顧連忙喊停補齊固定：「差一點就歪倒！雙手收胸前、胸骨盆腿三條全扣實拉測才能上樓梯！」"
              },
              next: "node4_tactical"
            },
            be: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "急著推往樓梯卻連三點固定都未完成，過轉角重心一斜扣環承重不足立刻滑脫摔傷病人；雙手收胸與三條束帶拉測完畢前絕不起步。",
              triggerBE: "c2_be1_strap_slip"
            }
          },
          volunteer: {
            perfect: {
              ppeOn: ["straps_3pt", "head_airway"],
              ppeNote: {
                straps_3pt: "協勤獲授權完成雙手胸前交叉與胸、骨盆、腿三點束帶回拉實測",
                head_airway: "協助監看坐姿頭頸，防頭前垂阻塞氣道"
              },
              stats: { safety: 8, control: 12, team: 15, stress: -5 },
              flags: { usedThreePointStraps: true },
              response: {
                speaker: "senior",
                scene: "c2_act_strap_secured",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "郝衝鬆口氣：「差點被旁邊催到直接扛！」老顧讚許點頭：「雙手收胸、三條束帶都幫我拉實了，非常細心！下樓你幫我們顧前方轉角與病人頭頸！」"
              },
              next: "node4_tactical"
            },
            partial: {
              ppeOn: ["straps_3pt"],
              ppeNote: { straps_3pt: "固定確認有漏項，推至門口時由老顧及時喊停補齊" },
              stats: { safety: -14, control: -14, team: -4, stress: 12 },
              mistake: "85 公分窄梯站不下人並排扶手肘；先把病人雙手收進胸前、三條束帶都扣實拉過再起抬最快也最安全。",
              response: {
                speaker: "senior",
                scene: "c2_restaurant_2f",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "剛推到門邊，未固定妥當的位置差點勾撞金屬扶手！老顧連忙喊停補齊：「別被家屬催慌，雙手收胸前＋胸、骨盆、小腿三條全數拉測穩當再出門！」"
              },
              next: "node4_tactical"
            },
            be: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "被友人催促而未完成三點固定即放行下樓，轉角重心偏移造成束帶滑脫摔落；不管旁人再怎麼催，三點拉測絕不能省。",
              triggerBE: "c2_be1_strap_slip"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 4：磨石子窄梯無標點實景巡檢 → 空間隊形決策
    // =========================================================================
    node4_tactical: {
      type: "scene_inspect",
      mapId: "stair2f",
      zoomTitle: "二樓轉角磨石子窄梯・空間配置圖",
      tacticalChoicePrefix: "隊形",
      chapter: "節點 4：磨石子窄梯巡檢與配置",
      scene: "c2_narrow_stairs",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      sceneInspect: {
        requiredCount: 2,
        controlBonus: 15,
        cutawayMode: "photo_cutaway",
        cutawayScene: "c2_act_stair_cutaway",
        cutawayAlt: "二樓餐廳 85 公分磨石子轉角窄梯 2.5D 立體建築剖面圖",
        inspectPrompt: "下樓前實景掃視：點擊樓梯間各處找出 2 處搬運風險",
        decidePrompt: "2.5D 磨石子窄梯：點圖上 A／B／C 預覽位置，再由下方執行",
        ctaInspectDone: "進入 2.5D 梯間・決定隊形 →",
        ctaInstructorSkip: "教官跳至 2.5D 梯間 →",
        backLabel: "← 回看樓梯實景",
        sceneAlt: "二樓老舊餐廳磨石子轉角窄梯實景",
        defaultNote: "直接點擊階梯、轉角平台、金屬扶手、照明或牆面，先確認下樓動線風險。",
        missNote: "這處牆面暫無明顯障礙，再仔細看看腳下階梯、轉角地面或下方死角。",
        cutawayZones: {
          head_lead: { x: 18, y: 39, w: 15, h: 22, zoneTitle: "階梯頂端頭側" },
          foot_lead: { x: 52, y: 49, w: 15, h: 18, zoneTitle: "90° 微濕轉角處" },
          side_squeeze: { x: 36, y: 49, w: 15, h: 18, zoneTitle: "85cm 窄梯中段側邊" },
          spotter_front: { x: 55, y: 50, w: 15, h: 18, zoneTitle: "轉角平台與一樓門口" },
          side_grab: { x: 36, y: 49, w: 15, h: 18, zoneTitle: "窄梯階梯旁側" },
          call_cadence: { x: 66, y: 55, w: 14, h: 22, zoneTitle: "一樓玻璃門出口處" }
        },
        objects: [
          {
            id: "hz_wet_landing",
            title: "階梯與轉角茶水積水",
            isAnomaly: true,
            x: 34, y: 60, w: 30, h: 36,
            pinX: 46, pinY: 70,
            note: "發現異常！磨石子階梯與 90 度轉角平台沾著大片油亮茶水漬，抬 95 公斤重患踩上去極易打滑！"
          },
          {
            id: "hz_narrow_turn",
            title: "85cm 窄幅梯寬與 90° 暗轉角",
            isAnomaly: true,
            x: 30, y: 34, w: 20, h: 28,
            pinX: 38, pinY: 46,
            note: "發現異常！梯寬實測約 85 公分且下方 90 度急轉昏暗，完全塞不下雙人左右並肩，過彎必須停頓調整。"
          },
          {
            id: "obj_handrail_r",
            title: "右側金屬管扶手",
            isAnomaly: false,
            x: 49, y: 45, w: 34, h: 16,
            note: "金屬圓管扶手固定在牆側，佔掉部分寬度，搬運椅若沒收好病人雙手很容易勾撞扶手。"
          },
          {
            id: "obj_handrail_l",
            title: "左側金屬管扶手",
            isAnomaly: false,
            x: 17, y: 59, w: 17, h: 16,
            note: "左側扶手沿牆延伸，下樓腳端人員應留意椅腳別卡到支撐座。"
          },
          {
            id: "obj_light",
            title: "天花板日光燈與管線",
            isAnomaly: false,
            x: 28, y: 2, w: 46, h: 18,
            note: "上方日光燈亮著，但轉角下方陰影仍重，需要前方人員提醒階差。"
          },
          {
            id: "obj_switch",
            title: "牆面電燈開關",
            isAnomaly: false,
            x: 83, y: 28, w: 9, h: 17,
            note: "樓梯燈開關已開啟，確認沒人誤關即可。"
          },
          {
            id: "obj_wall",
            title: "斑駁水泥牆面",
            isAnomaly: false,
            x: 4, y: 18, w: 22, h: 42,
            note: "老舊油漆斑駁牆面，空間狹迫，切忌在負重狀態扭腰硬擠。"
          }
        ]
      },
      dynamicText: {
        emt: "支援弟兄已在樓下就位。起抬下樓前，先把這段磨石子轉角樓梯的潛在風險掃過一遍，再決定搬運站位與口令分工：",
        volunteer: "老顧與郝衝已就頭端與腳端位置。先幫大家把這段磨石子轉角樓梯掃一遍，再決定你最能幫上忙的位置："
      },
      roleChoices: {
        emt: [
          {
            geomId: "head_lead",
            label: "站上方頭端直背腿發力並統一口令，三號護轉角視線。",
            instructorHint: "正確（手冊 p.146–153 5B／SAFE 原則與直背半深蹲；參考教科書 p.68–70, p.169–170 頭端掌握全景並統一發口令）。",
            stats: { safety: 7, control: 15, team: 12, stress: -5 },
            flags: { goodCarryForm: true },
            competency: "c2_stair_sop",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "「預備——下一階——轉角停一下調角度！」口令短促清晰、三個人步伐同步，穩穩切過最棘手的 90 度窄梯轉角！"
            },
            next: "node5_loading"
          },
          {
            geomId: "foot_lead",
            label: "改站下方腳端覺得看階梯較直接，由我喊拍子帶郝衝走。",
            instructorHint: "逼真誘答（下方雖看得見腳下台階，但背對頭端且承受主要下衝重量，應由頭端統籌視線與口令、下方專心回報台階落差，手冊 p.151；參考教科書 p.169–170）。",
            stats: { safety: -10, control: -12, team: -8, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "下樓時改由下方腳端喊拍子，上方頭端視角不同步很容易卡頓；記得由上方頭端統一喊口令、下方專心報台階。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "走到轉角時下方剛喊「下」，上方郝衝腳步還沒踩穩差點前傾！「換頭端喊！」老顧穩住節奏提醒：「下方吃重又看不到上方站穩沒，下樓搬運椅口令一律交給頭端統一喊！」"
            },
            next: "node5_loading"
          },
          {
            geomId: "side_squeeze",
            label: "為繞過 90 度窄轉角，兩人一左一右擠在兩側橫轉過去。",
            instructorHint: "不當隊形（85cm 窄梯容不下兩人並排，側身扭腰扛 95kg 極易撞牆卡死或腰椎急性扭傷，手冊 p.146–149；參考教科書 p.68–70）。",
            stats: { safety: -18, control: -15, team: -10, stress: 14 },
            flags: { goodCarryForm: false },
            mistake: "85 公分窄梯站不下兩人並排，硬擠橫轉很容易卡牆角又扭傷腰；順著前後一直線走、轉角停一下再慢慢轉最省力。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "剛一橫身，肩膀立刻卡死在金屬扶手與牆面之間，整個人歪著腰硬撐差點抽筋！老顧連忙喊停退半階重整：「85 公分樓梯別硬擠兩側，照前後頭腳軸線一階一階穩轉！」"
            },
            next: "node5_loading"
          }
        ],
        volunteer: [
          {
            geomId: "spotter_front",
            label: "守前方轉角清雜物、隔開圍觀報階差，留頭端喊口令。",
            instructorHint: "正確（協勤擔任前方動線引導與風險守望，維持單一口令指揮鏈不干擾節奏，手冊 p.18, p.151–153；參考教科書 p.169–170）。",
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
            instructorHint: "逼真誘答（出於熱心分攤重量，但在僅 85cm 的窄梯側邊硬擠只會卡住移動空間，且側向拉扯會破壞頭腳兩端重心平衡，手冊 p.148, p.153）。",
            stats: { safety: -14, control: -14, team: -8, stress: 12 },
            flags: { goodCarryForm: false },
            mistake: "想幫學長分擔重量很熱心，但 85 公分窄梯擠進側邊反而卡路又扯偏重心；站前方清路、報階差才是幫最大忙。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "你一側身插進去，郝衝的膝蓋立刻頂到你的背包差點絆倒！「先退到前面幫我看路就好！」老顧喊道：「窄梯旁邊多一隻手反而把椅子往牆邊拉歪，幫我們顧轉角跟一樓動線最有用！」"
            },
            next: "node5_loading"
          },
          {
            geomId: "call_cadence",
            label: "站轉角幫忙喊一二三帶動兩端節奏，同時回頭安撫友人。",
            instructorHint: "逼真誘答（想提振士氣並安撫民眾，但在高風險搬運時由第三人搶喊拍子又同時聊天，會破壞頭端單一口令導致錯拍，手冊 p.18, p.151）。",
            stats: { safety: -12, control: -12, team: -10, stress: 10 },
            flags: { goodCarryForm: false },
            mistake: "兩個人同時喊拍子反而會打亂頭端節奏；在前面安靜報「剩幾階、地上乾濕」就好，起步口令留給頭端一個人喊。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你的數拍聲跟老顧頭端的「停！」重疊，郝衝差點提前跨下一階！「口令聽頭端一個人的就好！」老顧穩住局面提醒：「搬運跟車道一樣，只要有一個口令，不要大家一起喊！」"
            },
            next: "node5_loading"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：後艙上車實景固定操作（#71 動作前 → #72 動作後連貫切換）
    // =========================================================================
    node5_loading: {
      type: "action_sim",
      chapter: "節點 5：後艙上車固定與淨空",
      scene: "c2_act_stretcher_load",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "none",
      dynamicText: {
        emt: "病人剛推進救護車後艙突然乾嘔一聲！發車關門前，請直接檢視並處理車廂內每處待確認的安全項目，妥當後再發車：",
        volunteer: "病人推進後艙時突然乾嘔，郝衝正準備關尾門！老顧點頭示意：「{{playerName}}，發車前你幫我們把車廂內鬆散物件跟安全細節逐一處置好！」請直接點擊畫面操作："
      },
      actionSim: {
        mode: "before_after",
        beforeSceneKey: "c2_act_stretcher_load",
        afterSceneKey: "c2_act_stretcher_locked_ok",
        sceneAlt: "台灣 119 救護車後艙發車前尚未完全固定與淨空之實景",
        afterAlt: "擔架地板紅鎖咬合、病人側頭給氧三帶扣穩、車廂零拋射物之完成實景",
        bannerTitle: "發車前車廂安全處置：點擊畫面中需固定或淨空的部位",
        doneBanner: "擔架底鎖咬合、病人氣道固定、車廂零拋射物全部完成！",
        submitLabel: "確認關尾門發車 →",
        defaultNoteByRole: {
          emt: "檢查車廂地板擔架鎖點、病人氣道與安全帶、以及長椅與地板周圍有無鬆散物品。",
          volunteer: "獲老顧授權協助發車前最後清查！點選擔架鎖點、病人頭側與車內散放物品逐一處置。"
        },
        allDoneNote: "擔架底鎖已咬合推拉實測、病人側頭給氧且三帶扣妥、氧氣鋼瓶與提袋全數淨空歸位！",
        missNote: "再掃一遍擔架下方地板、病人上半身、右側長椅邊緣與車廂地板看看有無遺漏。",
        requiredTaskIds: ["floor_lock", "airway_o2", "stow_o2", "stow_bag"],
        beIfMissingAny: ["floor_lock"],
        zones: [
          {
            id: "task_floor_lock",
            taskId: "floor_lock",
            title: "擔架地板紅色固定鎖",
            isTask: true,
            pressMode: "hold",
            holdMs: 620,
            sfx: "equip",
            x: 45, y: 83, w: 12, h: 14,
            doneTag: "底鎖推拉鎖實",
            shortPressNote: "只輕點一下不能算鎖死——請按住紅色地板鎖約 0.6 秒，實際前後推拉確認擔架紋絲不動！",
            note: "「喀噠！」紅色地板鎖舌已完全閉鎖咬合擔架底桿，前後用力推拉確認零晃動！"
          },
          {
            id: "task_airway",
            taskId: "airway_o2",
            title: "病人頭側氣道、氧氣面罩與胸腰束帶",
            isTask: true,
            sfx: "o2Valve",
            x: 36, y: 37, w: 20, h: 24,
            doneTag: "側頭給氧扣帶",
            note: "已將病人頭部輕微側傾防嘔吐嗆入、戴好氧氣面罩連接壁面流量計，並補扣胸、骨盆安全帶！"
          },
          {
            id: "task_stow_o2",
            taskId: "stow_o2",
            title: "斜靠地板的未固定氧氣鋼瓶",
            isTask: true,
            sfx: "equip",
            x: 57, y: 65, w: 10, h: 31,
            doneTag: "鋼瓶歸位",
            note: "已將斜靠長椅邊的攜帶式氧氣鋼瓶扣回專屬金屬固定架！急煞時絕不留金屬拋射物在地板。"
          },
          {
            id: "task_stow_bag",
            taskId: "stow_bag",
            title: "長椅上友人塞入的塑膠提袋",
            isTask: true,
            sfx: "select",
            x: 74, y: 55, w: 16, h: 27,
            doneTag: "提袋收妥",
            note: "已將友人提袋收進長椅下置物箱並蓋牢，保持長椅區與行車作業動線乾淨淨空。"
          },
          {
            id: "obs_monitor",
            title: "左側工作台攜帶式生理監視器",
            isTask: false,
            x: 24, y: 37, w: 13, h: 18,
            note: "生理監視器已穩固置於左側工作檯面，準備上路持續監測血氧與心律。"
          },
          {
            id: "obs_wall",
            title: "壁掛抽吸瓶與氧氣流量計",
            isTask: false,
            x: 24, y: 21, w: 16, h: 16,
            note: "壁掛抽吸瓶與氧氣出口完好在手邊，若病人真的嘔吐可立刻啟動抽吸。"
          },
          {
            id: "obs_cab",
            title: "前艙駕駛座與雨夜擋風玻璃",
            isTask: false,
            x: 55, y: 15, w: 13, h: 48,
            note: "駕駛已在前艙繫妥安全帶待命，等後艙全員回報固定完成且繫好安全帶才會平穩起步。"
          }
        ],
        outcomes: {
          emt: {
            perfect: {
              ppeOn: ["wheel_locks", "straps_3pt"],
              ppeNote: {
                wheel_locks: "已親手推拉實測擔架底鎖咬合，且車廂氧氣鋼瓶與提袋全數固定淨空"
              },
              stats: { safety: 8, control: 12, team: 10, stress: -5 },
              flags: { stretcherLocked: true },
              competency: "c2_transport_secure",
              response: {
                speaker: "senior",
                scene: "c2_act_stretcher_locked_ok",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "「喀噠！」擔架紋絲不動、病人側頭給氧且三帶扣妥、氧氣瓶跟提袋全收進定位，全員扣上安全帶。老顧點頭：「急煞時一支沒鎖的鋼瓶就像砲彈，發車前這十秒是在保命。」"
              },
              next: "node6_wheel"
            },
            partial: {
              ppeOn: ["wheel_locks"],
              ppeNote: { wheel_locks: "擔架底鎖已確認，但發車前尚有鬆散物品或氣道細節未處置完畢" },
              stats: { safety: -14, control: -14, team: -6, stress: 12 },
              flags: { stretcherLocked: false },
              mistake: "發車前漏了收妥散放氧氣鋼瓶、提袋或病人側頭給氧固定——急煞時未固定物品就是致命拋射物，上路前五秒務必淨空確認。",
              response: {
                speaker: "senior",
                scene: "c2_act_stretcher_load",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "車剛起步壓過減速帶，還沒收妥的物品「匡噹」一滑差點撞上鞋尖！老顧立刻請司機靠邊補齊固定與氣道處置：「就算路程只有三分鐘，車廂零拋射物跟氣道準備也絕不能漏！」"
              },
              next: "node6_wheel"
            },
            be: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "沒按住前後推拉實測紅色地板擔架鎖就關門發車，起步煞車瞬間擔架立刻脫鎖位移翻覆；發車前那三秒推拉測試絕不能省。",
              triggerBE: "c2_be4_stretcher_unlock"
            }
          },
          volunteer: {
            perfect: {
              ppeOn: ["wheel_locks", "straps_3pt"],
              ppeNote: {
                wheel_locks: "協勤獲授權協助確認擔架底鎖推拉實測，並完成車廂零拋射物淨空"
              },
              stats: { safety: 8, control: 12, team: 15, stress: -5 },
              flags: { stretcherLocked: true },
              competency: "c2_transport_secure",
              response: {
                speaker: "senior",
                scene: "c2_act_stretcher_locked_ok",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "郝衝看著一塵不染的長椅與咬死的底鎖鬆口氣：「差點漏鎖底鎖又留鋼瓶在地上，還好有你！」老顧點頭比讚：「全車零拋射物、氣道跟安全帶都到位，準備出發！」"
              },
              next: "node6_wheel"
            },
            partial: {
              ppeOn: ["wheel_locks"],
              ppeNote: { wheel_locks: "擔架底鎖已確認，但車廂內仍有鬆散物件或氣道處置未完成" },
              stats: { safety: -14, control: -14, team: -6, stress: 12 },
              flags: { stretcherLocked: false },
              mistake: "急煞時徒手絕對撐不住滾動的氧氣鋼瓶或散放提袋；發車前多花五秒把每一件鬆散物扣進座架並確認病人側頭給氧才安全。",
              response: {
                speaker: "senior",
                scene: "c2_act_stretcher_load",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧在車剛起步前眼尖按住未收妥的物件補齊處置：「急煞時一支鋼瓶會直接砸傷人！不管多趕，零拋射物跟病人氣道固定一定要一次做齊！」"
              },
              next: "node6_wheel"
            },
            be: {
              stats: { safety: -60, control: -30, stress: 32 },
              mistake: "沒親手推拉確認擔架紅色地板鎖咬合就放行關門，行進急煞瞬間擔架滑動翻覆；開車前一定要親手推拉一下紋絲不動才能關門。",
              triggerBE: "c2_be4_stretcher_unlock"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 6：現代 119 現場無線電突發插播（四條突發全數匯流進節點 7 ISBAR）
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：119 現場無線電突發插播",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: null,
      rightChar: null,
      activeSide: "none",
      text: "救護車準備駛向醫院，但人上車不等於結案，途中隨時還有新狀況。按下【接收現場突發訊號】，面對最後一哩路的臨場考驗！"
    },

    // =========================================================================
    // 突發 A：轉角微滑與車上猶豫（誠實揭露核心）
    // =========================================================================
    eventA_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況 A：轉角微滑與車上猶豫",
      scene: "c2_ambulance_er",
      speaker: "partner",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "right",
      dynamicText: {
        emt: "剛下最後兩階時椅輪壓到殘水一偏，病人頭側輕碰金屬扶手、還好瞬間扶住沒落地也沒紅腫。同桌友人沒看見，郝衝壓低聲問：「外觀沒傷，等下跟家屬跟醫師講，會不會反被誤會成我們摔病人？」",
        volunteer: "剛下最後兩階時椅輪打滑，病人頭側輕碰了一下金屬扶手，還好被接住沒落地也沒紅腫。友人當時在樓上沒看見，郝衝壓低聲猶豫：「沒摔地也沒破皮，講出來等下家屬情緒炸掉怎麼辦？」老顧看你的意見……"
      },
      roleChoices: {
        emt: [
          {
            label: "立刻重評頭頸瞳孔，照實向友人說明並納入等等急診交班。",
            instructorHint: "正確（手冊 p.6, p.8, p.18, p.30–31 公正文化與誠實揭露；p.99 交班須含搬運異常供急診評估頭頸外傷）。",
            stats: { safety: 8, control: 12, team: 15, stress: -6 },
            flags: { disclosedHonest: true },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你立刻重測瞳孔與頸部並坦白告知友人，準備一併寫進急診交班。老顧拍拍你肩膀：「病人本身意識改變，急診一定要知道有擦碰頭側；這年代到處是監視器，照實講保護病人也保護我們。」"
            },
            next: "node7_er_handover"
          },
          {
            label: "重測瞳孔皆正常，紀錄先寫「搬運微晃」免得家屬過度緊張。",
            instructorHint: "逼真誘答（看似顧及醫療又不想刺激家屬，但刻意避重就輕、未透明告知家屬與口頭強調撞擊點，一旦調閱監視器或惡化將引發重大信任危機，手冊 p.18, p.99）。",
            stats: { safety: -12, control: -10, team: -14, stress: 14 },
            mistake: "只寫「微晃」模糊帶過、沒講清楚擦碰到頭側，萬一急診漏排外傷檢查或家屬調監視器看到，反而惹更大風波；照實講最安心。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧嚴肅拉你一把：「我懂你怕當場起衝突，但只寫個『微晃』沒講頭側擦碰，萬一家屬回店家調監視器看到卻沒聽我們提過，怎麼解釋都說不清——等下交班還是照實報！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "沒落地也完全沒外傷，先專注交班本身病況免得多生誤會。",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運碰撞導致急診漏失合併外傷評估，且事後經監視器曝光引爆醫病信任危機與司法爭訟（手冊 p.6, p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "怕被怪罪而把搬運擦碰藏起來，不只是醫師會漏評，之後被監視器拍到更說不清；照實重評、照實交班才是保命符。",
            triggerBE: "c2_be3_hide_incident"
          }
        ],
        volunteer: [
          {
            label: "「建議馬上重看頭側跟瞳孔，家屬跟急診醫師都照實說明！」",
            instructorHint: "正確（協勤在關鍵時刻守住誠實透明與敢言文化底線，保護病人完整醫療評估也保護團隊公信力，手冊 p.6, p.18, p.30–31, p.99）。",
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            flags: { disclosedHonest: true },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧欣慰一笑：「郝衝你看，協勤腦袋最清醒——出事當下先重評、照實向友人跟醫師說清楚，回隊再檢討怎麼改善防滑，藏起來才真的會害整個團隊背黑鍋。」"
            },
            next: "node7_er_handover"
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
              text: "老顧搖搖頭：「放心，老實講反而讓家屬感受到我們的負責；藏著掖著，等到監視器流出來沒事都會變大事，等下交班我們照實報！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "「沒摔地也沒外傷，剛才只是小碰一下先專心送醫交班吧？」",
            instructorHint: "觸發 BE-3〈隱匿失信〉：隱匿搬運擦碰違反專業倫理與誠實交班原則（手冊 p.18, p.99）。",
            stats: { safety: -50, control: -20, team: -35, stress: 30 },
            mistake: "裝沒事不講看似躲過眼前麻煩，但背後是急診漏評跟監視器曝光的更大風暴；遇上意外，老實重評、老實講最安全。",
            triggerBE: "c2_be3_hide_incident"
          }
        ]
      }
    },

    // =========================================================================
    // 突發 B：路口急煞與車廂安全帶／零拋射物考驗
    // =========================================================================
    eventB_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況 B：路口急煞與車廂慣性",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      dynamicText: {
        emt: "救護車經過深夜閃黃燈路口時，左側竄出違規左轉機車——「吱——！」司機重踩煞車，後艙劇烈頓挫前衝，病人頭部跟著前點了一下！這瞬間你怎麼做？",
        volunteer: "救護車過路口時突然一陣急煞！「吱——！」強大慣性把後艙往前甩，安全帶瞬間勒緊，同時看到病人頭往前點了一下、擔架微微震動！你怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "全程繫帶不起身，車穩後重評氣道束帶並記進急診交班。",
            instructorHint: "正確（手冊 p.75, p.77, p.152 行進間全程繫安全帶不站立；p.98–99 任何途中震盪皆應重評並納入交班）。",
            checkStretcherLock: true,
            stats: { safety: 8, control: 12, team: 12, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "車穩後你迅速確認擔架束帶牢靠、病人氣道暢通，並記下剛才急煞的時間點準備交班。老顧長呼一口氣：「車廂安全帶加事前鎖點救了大家一命，等下到院一併報清楚！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "怕病人撞欄杆，立刻解開安全帶起身用身體撐住擔架。",
            instructorHint: "逼真誘答（本能想護病人，但行進中解安全帶站立是救護車內救護員最致命的撞擊致傷原因，反會砸在病人身上造成二次傷害，手冊 p.75, p.152）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "急煞當下解開安全帶起身想幫病人撐住，車子再點一次煞車自己就會飛撞上去；人先繫好安全帶，等車穩再檢查。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "車尾再一頓，你整個重心往前飛、膝蓋重重磕在床框邊！老顧趕緊拉住你：「別為了護病人解開安全帶！束帶扣實了病人比你穩，你飛出去撞他胸口才兩敗俱傷！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "閃過了快到醫院，先請司機保持車速直衝急診省下送醫時間。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後未確認擔架鎖點與車廂重物位移即再度加速，二次轉彎釀成擔架脫鎖失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "急煞後沒檢查擔架鎖點跟病人就催著加速，下個轉彎就可能整床滑出；先停穩看一眼最安全。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ],
        volunteer: [
          {
            label: "全程繫緊安全帶不起身，停穩後幫查鎖點並提醒記急煞。",
            instructorHint: "正確（手冊 p.75, p.152 嚴守行進繫帶原則；p.98–99 協助重評與提醒誠實交班）。",
            checkStretcherLock: true,
            stats: { safety: 8, control: 12, team: 15, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "你穩穩守在座位上，待車停穩立刻協助核對鎖點並提醒記錄急煞細節。老顧拍拍安全帶：「沒衝動解帶站起來太正確了，車廂內自己不變飛射物，才能繼續幫上忙！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "擔心病人滑動，急煞瞬間解安全帶撲過去抱住擔架跟包。",
            instructorHint: "逼真誘答（出於熱心想穩住病人與器材，但行車急煞解開安全帶起身極易拋飛撞傷，手冊 p.75, p.152）。",
            stats: { safety: -18, control: -10, team: -5, stress: 16 },
            mistake: "急煞時解安全帶撲過去抱擔架非常危險，司機再踩一腳自己就會重摔；留在座位繫好安全帶，等車穩再幫忙看。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "慣性把你狠狠往前一扯，肩膀撞上鋁門邊框！「坐下繫好！」老顧趕緊拉住你：「急救包跟病人都有束帶固定，你沒綁安全帶站起來才是最危險的事！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "既然已閃過機車，請司機順勢趕回急診以免耽誤黃金搶救期。",
            instructorHint: "觸發 BE-4〈鎖點失守〉：急煞後忽略檢核鎖點與拋射物即催加速，導致二次轉彎擔架失控（手冊 p.77, p.98）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "急煞後沒檢查擔架鎖點跟器材有沒有鬆掉就催著衝，下個路口很容易出意外；先確認鎖點與病人安好再加速。",
            triggerBE: "c2_be4_stretcher_unlock"
          }
        ]
      }
    },

    // =========================================================================
    // 突發 C：途中呼吸轉沉與打鼾聲（去括號劇透、邏輯一致＋NPA 與抽吸備妥）
    // =========================================================================
    eventC_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況 C：途中呼吸轉沉與打鼾聲",
      scene: "c2_ambulance_er",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      dynamicText: {
        emt: "離醫院還有 4 分鐘，滿身酒氣的病人剛剛對痛還會皺眉，現在突然完全沒反應、喉嚨傳出沉重打鼾聲，血氧數值正往下掉！你立刻怎麼處理？",
        volunteer: "離醫院還有 4 分鐘，老顧正準備無線電聯絡醫院。在病人頭側觀察的你突然聽到沉重打鼾聲、臉色轉暗且血氧儀嗶嗶往下掉！郝衝低頭填平板沒注意到……"
      },
      roleChoices: {
        emt: [
          {
            label: "先開氣道放鼻咽呼吸道與抽吸備妥，檢瞳孔並急電預警急診。",
            instructorHint: "正確（手冊 p.97–99, p.185 運送即醫療：立即解除舌後墜阻塞、置入 NPA 備抽吸、檢視瞳孔並提早預警急診淨空腦部電腦斷層）。",
            ppeOn: ["head_airway"],
            stats: { safety: 8, control: 15, team: 12, stress: -6 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "壓額提下巴並置入鼻咽呼吸道後，打鼾聲立刻消失、血氧回穩！筆燈一照發現右側瞳孔放大，你立刻急電預警急診先淨空腦部電腦斷層室——差點被酒味騙過去！"
            },
            next: "node7_er_handover"
          },
          {
            label: "剩四分鐘叫司機鳴笛加速衝過去，先不動頭頸怕刺激升血壓。",
            instructorHint: "逼真誘答（看似想搶時間與怕升血壓，但放任打鼾氣道阻塞會立刻造成缺氧性二次腦傷，且不提前預警會讓急診措手不及，手冊 p.98–99）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "打鼾聲加血氧掉就是氣道被舌頭堵住了，光靠司機踩油門四分鐘腦部就缺氧；當下先幫他暢通氣道再提前通知急診。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧立刻出手提下巴開氣道並拿手機預報急診：「剩四分鐘缺氧腦細胞就回不來了！絕不能用飆車取代車上處置，提早預警才能一進門直接推去照腦部電腦斷層！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "想說喝完酒睡沉打呼很常見，先低頭把平板救護紀錄補完再看。",
            instructorHint: "觸發 BE-5〈漏判惡化〉：落入飲酒定錨偏誤且途中低頭填表，忽略打鼾氣道阻塞與瞳孔不等大警訊（手冊 p.98–99「運送即醫療」）。",
            stats: { safety: -60, control: -30, stress: 32 },
            mistake: "別被酒味騙過去把打鼾當睡著！平板紀錄晚兩分鐘寫沒關係，車上眼睛一定要盯緊病人呼吸跟血氧。",
            triggerBE: "c2_be5_missed_deterioration"
          }
        ],
        volunteer: [
          {
            label: "大聲通報打呼與血氧一直在掉，順手遞輔助氣道請學長預警急診。",
            instructorHint: "正確（協勤盯緊病人趨勢並大聲閉圈警示，打斷定錨偏誤、協助警消即時開放氣道與預警急診，手冊 p.18, p.98–99, p.185）。",
            ppeOn: ["head_airway"],
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "老顧立刻接手置入鼻咽呼吸道並檢查瞳孔發現右側放大，馬上電話預警急診：「還好你沒把打呼當睡著，剛那聲通報超值！你幫我繼續盯血氧跟抽吸管，準備進急診！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "「剩四分鐘，要不要叫郝衝踩油門衝過去先別動頭？」",
            instructorHint: "逼真誘答（誤以為靠開快車就能解決，但氣道阻塞四分鐘足以造成不可逆缺氧，且飆車增高行車風險，手冊 p.98）。",
            stats: { safety: -14, control: -15, team: -8, stress: 15 },
            mistake: "血氧狂掉加上大聲打呼就是吸不到氣了，光催司機開快不夠，要立刻大聲提醒學長處理氣道並先聯絡急診。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧立刻壓額提下巴解除打鼾並通話預警急診：「快車永遠救不了堵住的氣道！看到掉血氧、打鼾聲，第一時間提醒打開氣道跟報醫院比開快十公里重要得多！」"
            },
            next: "node7_er_handover"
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
    // 突發 D（全新）：醉酒友人硬要擠進後艙干擾處置（手冊 p.75, p.223 實務考點）
    // =========================================================================
    eventD_intro: {
      type: "choice",
      isCrisisNode: true,
      onEnterSfx: "alert",
      typewriter: true,
      chapter: "突發狀況 D：醉酒友人硬擠後艙",
      scene: "c2_ambulance_er",
      speaker: "friend",
      leftChar: "senior_serious",
      rightChar: "c2_friend_anxious",
      activeSide: "right",
      dynamicText: {
        emt: "剛要關尾門發車，滿身酒氣的兩名同桌友人突然一腳踩上踏板大喊：「我們是他死黨，一定要兩個都上後艙陪他！前面副駕太遠看不到！」後艙加上隊員已近核定乘載上限，你怎麼處理？",
        volunteer: "尾門才剛要拉上，滿身酒氣的兩名友人硬要往後艙擠：「我們兩個都要坐後面陪他，不用綁安全帶啦一下就到！」後艙已經站滿隊員且車內還有監視器管線，你怎麼協助學長？"
      },
      roleChoices: {
        emt: [
          {
            label: "堅定婉拒多餘陪同，請他們搭計程車或僅由一名清醒者繫帶隨行。",
            instructorHint: "正確（手冊 p.75 乘載人數管制與全員安全帶、p.223 救護車具高風險特性應盡量避免陪同家屬，不得已同車須做簡短安全告知並全程繫妥安全帶）。",
            stats: { safety: 8, control: 14, team: 12, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "你語氣溫和但堅定說明醫院地址與行車急煞風險，請較清醒的同行者搭計程車直接到急診會合並告知安全注意事項。老顧點頭：「救護車不是計程車，酒醉親友硬擠後艙不只超載還會干擾氣道處置！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "怕拖延出發又怕起口角，先讓兩位友人擠上長椅坐好趕快發車。",
            instructorHint: "不當妥協（手冊 p.75, p.223：超載且未繫安全帶，行進急煞時酒醉陪同人員極易拋飛砸傷病人與救護員，並干擾車內醫療作業）。",
            stats: { safety: -18, control: -14, team: -8, stress: 15 },
            mistake: "怕拖時間讓醉酒親友擠進後艙又不繫安全帶，一踩急煞不只傷到對方還會壓傷病人與隊員；救護車原則盡量不載陪同者，必要同車也一定要講明風險並繫妥安全帶。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "車剛轉彎，沒繫安全帶又喝醉的友人差點整個人倒向擔架！老顧急忙扶住並請司機靠邊改讓對方搭車到院：「千萬別為了省口舌讓酒醉的人擠後艙，救護車高風險不是一般交通工具！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "覺得他們太吵會妨礙處置，直接拉尾門把兩人關在車外不等回覆。",
            instructorHint: "溝通失當（雖避免超載，但未說明接收醫院與聯繫方式即直接關門容易激怒家屬、錯失聯絡真正家屬與病史資訊，手冊 p.185, p.223）。",
            stats: { safety: -4, control: -10, team: -14, stress: 12 },
            mistake: "婉拒酒醉友人同車是對的，但直接甩門容易激怒現場民眾還漏問真正家屬電話與發病細節；留十秒報清醫院名稱並請清醒者搭車會合最妥當。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "友人氣得拍打車門，老顧連忙搖下車窗溫和報出送醫醫院名稱並請清醒同伴記下電話：「原則守住很對，但花五秒講明送哪家醫院、請他們搭車過去，急診也才聯絡得到家屬。」"
            },
            next: "node7_er_handover"
          }
        ],
        volunteer: [
          {
            label: "從車外溫和引開兩人報清醫院名稱，協助叫車並向清醒者說明風險。",
            instructorHint: "正確（協勤發揮外圍分流與安全告知價值，避免超載與未繫帶陪同者干擾後艙處置，手冊 p.75, p.223）。",
            stats: { safety: 8, control: 12, team: 16, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "你三兩句溫和把兩名滿身酒氣的友人引到安全路邊，講清楚醫院急診位置並留清醒者聯絡真正家屬。老顧關上車門比讚：「你幫我們把後艙空間穩住，路上處置順多了！」"
            },
            next: "node7_er_handover"
          },
          {
            label: "「不然兩位先擠坐我旁邊長椅，我幫拉住他們就不耽誤發車了？」",
            instructorHint: "不當妥協（手冊 p.75, p.223：救護車高風險空間嚴禁超載與未繫安全帶，徒手根本拉不住急煞慣性）。",
            stats: { safety: -18, control: -14, team: -8, stress: 15 },
            mistake: "熱心想幫拉住酒醉友人很體貼，但後艙超載又沒繫安全帶，一個急煞誰都拉不住；請他們搭計程車到急診會合才安全。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "老顧立刻伸手攔住：「不行！救護車不是一般交通工具，超載又不繫帶急煞會整排飛出去！你幫我帶他們到路邊講清醫院名稱叫車過去就好。」"
            },
            next: "node7_er_handover"
          },
          {
            label: "怕衝突直接讓他們自己爬上副駕駛座，提醒別碰到後艙就好。",
            instructorHint: "風險誤判（手冊 p.75, p.105：讓飲酒激動民眾坐副駕不只可能干擾駕駛操作方向盤與排檔，亦未做安全告知與安全帶確認）。",
            stats: { safety: -14, control: -12, team: -8, stress: 14 },
            mistake: "喝醉激動的友人坐副駕駛座很容易干擾司機開車或拉扯方向盤；請清醒陪同者搭計程車到醫院最保險。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_friend_anxious",
              activeSide: "left",
              text: "老顧連忙叫停把人請下來：「喝了酒坐副駕萬一情緒上來抓方向盤更危險！跟他們報清楚醫院位置請計程車載過去，我們專心顧病人。」"
            },
            next: "node7_er_handover"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 7（固定終章）：急診檢傷台 60 秒 ISBAR 順序組句交班（零字母劇透）
    // =========================================================================
    node7_er_handover: {
      type: "isbar_order",
      chapter: "節點 7：急診檢傷台交班",
      scene: "c4_er_triage_counter",
      speaker: "doctor",
      leftChar: "senior_calm",
      rightChar: "c2_er_doctor",
      activeSide: "right",
      dynamicText: {
        emt: "救護車抵達急診，檢傷區同時湧入三台車、人聲鼎沸。急診主治醫師戴著手套看向你：「這台是什麼？給我重點！」請依序點選下方 5 段話，在 60 秒內湊出完整交班回報：",
        volunteer: "救護車抵達吵雜的急診檢傷台。老顧示意你先幫安撫旁人並小聲說：「{{playerName}}，這趟你從頭跟到尾，趁醫師就位前先按順序順一遍 5 段重點交班給我聽，等等我照著報！」"
      },
      roleIsbar: {
        emt: {
          correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
          segments: [
            {
              id: "seg_i",
              stepLabel: "I 自我介紹",
              text: "「醫師你好，我們是轄區分隊救護車，我是這趟主手 {{playerName}}。」",
              instructorHint: "第 1 句（I - Introduction）：先表明單位與主手身分，建立單一交班窗口（手冊 p.91–92；參考教科書 p.351）。"
            },
            {
              id: "seg_s",
              stepLabel: "S 情況",
              text: "「送來 52 歲男性，00:45 餐廳起身突發意識改變、叫不太醒且血壓偏高。」",
              instructorHint: "第 2 句（S - Situation）：直講病人年齡、性別、發病時間點與核心主訴（手冊 p.91–92, p.185）。"
            },
            {
              id: "seg_b",
              stepLabel: "B 背景",
              text: "「聚餐有酒味、無電梯二樓窄梯搬運下樓，途中搬運與行車異常皆已如實記錄。」",
              instructorHint: "第 3 句（B - Background）：交代現場背景、飲酒線索並誠實揭露搬運／途中事件（手冊 p.91–92, p.99）。"
            },
            {
              id: "seg_a",
              stepLabel: "A 評估",
              text: "「目前高濃度給氧並盯緊氣道血氧與瞳孔變化，懷疑非單純酒醉而有急性腦傷風險。」",
              instructorHint: "第 4 句（A - Assessment）：回報處置結果、生命徵象趨勢與初步臨床懷疑（手冊 p.91–92, p.99）。"
            },
            {
              id: "seg_r",
              stepLabel: "R 建議",
              text: "「建議優先進紅區安排腦部電腦斷層與氣道評估，請問以上重點都確認收到了嗎？」",
              instructorHint: "第 5 句（R - Recommendation）：提出具體處置建議並做閉圈覆誦確認（手冊 p.91–92, p.99；參考教科書 p.351）。"
            }
          ],
          onSuccess: {
            stats: { safety: 8, control: 15, team: 15, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "「收到！52 歲男性、00:45 突發意識改變、含途中狀況都已記下，立刻推進紅區排急照腦部電腦斷層！」醫師清楚覆誦後流暢接手，老顧微笑點頭：「乾淨俐落，60 秒黃金交班！」"
            },
            next: "ending_evaluation"
          },
          onWrongOrder: {
            stats: { safety: -4, control: -10, team: -8, stress: 10 },
            mistake: "急診吵雜時交班順序亂掉會讓醫師抓不到重點；記得照「先報身分 → 病人情況與發病時間 → 現場背景與途中異常 → 處置評估 → 建議與覆誦確認」順序講最穩（手冊 p.91–92；參考教科書 p.351）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "醫師連忙追問「等等，他幾點倒下、路上發生什麼事？」老顧接手幫你把五段重點重新理順報完，回程拍拍你：「內容都有想到很棒，順序練成『身分→情況→背景→評估→建議』，再吵的急診醫師都秒懂！」"
            },
            next: "ending_evaluation"
          }
        },
        volunteer: {
          correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
          segments: [
            {
              id: "seg_i",
              stepLabel: "I 自我介紹",
              text: "「醫師你好，這是轄區分隊救護車，我隨老顧學長協勤幫忙核對交班重點。」",
              instructorHint: "第 1 句（I - Introduction）：先表明單位與主手窗口，維持單一交班秩序（手冊 p.91–92；參考教科書 p.351）。"
            },
            {
              id: "seg_s",
              stepLabel: "S 情況",
              text: "「病人是 52 歲男性，00:45 聚餐起身突然意識不清、對痛才微弱反應。」",
              instructorHint: "第 2 句（S - Situation）：先點出病人核心現況與關鍵發病時間（手冊 p.91–92, p.185）。"
            },
            {
              id: "seg_b",
              stepLabel: "B 背景",
              text: "「二樓磨石子窄梯請支援搬運椅下樓，路上任何擦碰或急煞異常皆已如實記錄。」",
              instructorHint: "第 3 句（B - Background）：交代搬運經過並誠實揭露途中事件（手冊 p.91–92, p.99）。"
            },
            {
              id: "seg_a",
              stepLabel: "A 評估",
              text: "「現場有酒味但途中呼吸與血氧變化明顯，學長已開氧並全程盯緊氣道瞳孔。」",
              instructorHint: "第 4 句（A - Assessment）：整理車上處置與生命徵象變化趨勢（手冊 p.91–92, p.99）。"
            },
            {
              id: "seg_r",
              stepLabel: "R 建議",
              text: "「請急診優先安排神經學與腦部影像評估，確認重點都收到後我們再一起過床。」",
              instructorHint: "第 5 句（R - Recommendation）：收尾提醒重點建議並確認醫師聽見再移床（手冊 p.91–92, p.99；參考教科書 p.351）。"
            }
          ],
          onSuccess: {
            stats: { safety: 8, control: 12, team: 18, stress: -6 },
            competency: "c2_honest_isbar",
            response: {
              speaker: "doctor",
              leftChar: "senior_smile",
              rightChar: "c2_er_doctor",
              activeSide: "right",
              text: "你順完整段重點、順手把插話友人引到一旁，老顧 50 秒內俐落對醫師報完並獲得覆誦確認！老顧對你比讚：「順序超清楚又幫穩住旁邊，默契滿分！」"
            },
            next: "ending_evaluation"
          },
          onWrongOrder: {
            stats: { safety: -4, control: -8, team: -8, stress: 10 },
            mistake: "急診交班順序若跳來跳去，主手對接時容易漏掉發病時間或途中異常；記住「身分 → 情況 → 背景 → 評估 → 建議」五步順序就不會亂（手冊 p.91–92；參考教科書 p.351）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c2_er_doctor",
              activeSide: "left",
              text: "老顧點點頭幫你調了兩句順序再向急診醫師報完，回程笑說：「關鍵細節都有記到很細心！下次照『身分→情況→背景→評估→建議』順過一遍，幫學長補漏會更快更準！」"
            },
            next: "ending_evaluation"
          }
        }
      }
    }
  },

  // =========================================================================
  // 事故結局（BE）定格復盤（5 個，補齊 cgKey 與實查頁碼）
  // =========================================================================
  badEndings: {
    c2_be1_strap_slip: {
      id: "c2_be1_strap_slip",
      cgKey: "c2_be1_strap_slip",
      stamp: "束帶鬆脫",
      title: "事故結局 BE-1：束帶未扣實・階梯側滑墜落",
      scene: "c2_narrow_stairs",
      summary: "搬運椅行經 90 度微濕磨石子轉角傾斜瞬間，唯一勉強扣上的腰部扣環「啪！」一聲彈開鬆脫！失去肌張力的意識改變病人身體瞬間往右側傾滑，連人帶椅險象環生滑落階梯，造成嚴重二次撞擊風險！",
      violatedRules: [
        "【《救護安全手冊》p.98, p.153 運送即醫療】意識改變或肌張力不足病人屬極高墜落風險族群，無論旁人多焦急催促，搬運椅與擔架均須落實胸部、骨盆與下肢三點固定。",
        "【《救護安全手冊》p.7, p.11 班前與臨場拉測】扣環不可只「聽一聲或看起來有扣上」，必須雙手回拉實測確認不滑牙、不彈開。",
        "【參考教科書 p.170 搬運椅操作】移動前應將病人雙手環抱交叉置於胸前並妥善約束，避免垂出勾撞牆面扶手導致傾覆。"
      ],
      justCulture: "「朋友在旁邊大喊『快一點』的時候，人真的很容易手忙腳亂想省這三十秒。但病人叫不太醒、全身軟趴趴的，少扣一條帶子、少拉測一下，轉角一個晃動就滑下來。跟自己約定好：三條沒扣齊回拉過，誰催都不動身。」"
    },
    c2_be2_waist_injury: {
      id: "c2_be2_waist_injury",
      cgKey: "c2_be2_waist_injury",
      stamp: "硬扛傷腰",
      title: "事故結局 BE-2：硬扛重患・轉角扭傷失衡",
      scene: "c2_narrow_stairs",
      summary: "面對 95 公斤壯碩病人與狹窄轉角磨石子梯，未等鄰近分隊支援便硬著頭皮雙人直抬——才剛挪到轉角，腰椎一陣劇痛襲來瞬間失力，兩人重心失衡連帶讓病人重重跌回樓梯平台！",
      violatedRules: [
        "【《救護安全手冊》p.17, p.145–153 搬運前評估與人體工學】遇到重體型病人或狹窄、濕滑、無電梯等困難地形，必須及早請求額外人力支援並落實 5B／SAFE 原則，絕不逞強硬扛。",
        "【參考教科書 p.68–70 護腰搬運力學】抬舉時應保持背部挺直、重心貼近身體、以大腿肌群發力，嚴禁彎腰與扭轉脊椎承重。",
        "【《救護安全手冊》最高指導原則】隊員一旦閃腰失力，不只自己長期職災停勤，同時也會把病人置於墜落險境。"
      ],
      justCulture: "「分隊裡一堆學長的腰傷，都是從那句『才二樓而已，撐一下就過去了』開始的。95 公斤加 85 公分窄轉角根本不是兩個人硬扛的場，按無線電喊鄰近分隊來幫手一點都不丟臉，保住你的腰才救得了更多人。」"
    },
    c2_be3_hide_incident: {
      id: "c2_be3_hide_incident",
      cgKey: "c2_be3_hide_incident",
      stamp: "隱匿失信",
      title: "事故結局 BE-3：隱匿搬運碰撞・信任與評估雙重崩盤",
      scene: "c2_ambulance_er",
      summary: "你選擇對滑偏擦碰隻字不提，急診因不知有頭部外力碰撞而未即時安排頸椎與外傷合併評估。數日後家屬透過店家監視器畫面發現搬運碰撞過程卻未獲告知，隨即引發嚴重信任崩盤與司法究責風暴。",
      violatedRules: [
        "【《救護安全手冊》p.91–92, p.99 誠實且完整交班】任何搬運或運送過程中的碰撞、滑落與異常事件，均須如實口頭告知急診醫療團隊並載明於救護紀錄，攸關臨床影像與外傷判斷。",
        "【《救護安全手冊》p.6, p.8, p.18, p.30–31 公正文化與透明溝通】面對不可預期的系統性失誤，第一時間重評傷勢、誠實向家屬說明並啟動內部檢討，才是化解爭議與防範再發的唯一解方。"
      ],
      justCulture: "「剛出事那一秒心裡慌、怕被家屬罵或被檢討，這念頭每個人都閃過。但救護跑久了你就知道，真正把事情搞到無法收拾的從來不是那次小擦碰，而是選擇裝沒事——現在馬上重評、照實跟醫師家屬講，永遠是最穩的退路。」"
    },
    c2_be4_stretcher_unlock: {
      id: "c2_be4_stretcher_unlock",
      cgKey: "c2_be4_stretcher_unlock",
      stamp: "鎖點失守",
      title: "事故結局 BE-4：擔架鎖點未確認・車廂位移翻覆",
      scene: "c2_ambulance_er",
      summary: "擔架滑槽未完全落鎖、加上車廂散放的氧氣鋼瓶未扣回固定架——救護車才剛轉彎重踩煞車，整張擔架床瞬間脫離前卡榫猛力前衝歪斜，未固定的鋼瓶也滾撞車壁發出巨響！",
      violatedRules: [
        "【《救護安全手冊》p.98, p.152 擔架上車鎖定】主擔架推入車廂後，必須明確聽見雙鎖點「喀噠」咬合聲，並實際前後推拉確認鎖死不滑動，才可關門發車。",
        "【《救護安全手冊》p.75–77 車廂零拋射物】行駛前所有氧氣鋼瓶、生理監視器與隨身重物皆須固定於專屬座架，嚴禁散放長椅或以徒手夾持。"
      ],
      justCulture: "「看到病人快吐了、急著想趕快發車送醫院，最容易少做『拉那一下』。以後養成一個機械習慣：擔架推上去『聽兩聲喀噠、手前後拉一下、眼睛掃一眼鋼瓶有扣』，三秒鐘就能擋掉整車翻覆的災難。」"
    },
    c2_be5_missed_deterioration: {
      id: "c2_be5_missed_deterioration",
      cgKey: "c2_be5_missed_deterioration",
      stamp: "漏判惡化",
      title: "事故結局 BE-5：低頭填單漏判惡化・氣道缺氧危機",
      scene: "c2_ambulance_er",
      summary: "把突然出現的沉重打鼾聲當成「喝完酒熟睡」，低頭忙著補打平板紀錄而忽略持續掉血氧與瞳孔不等大——等抵達急診打開車門時，病人已因嚴重氣道阻塞陷入發紺缺氧與呼吸衰竭！",
      violatedRules: [
        "【《救護安全手冊》p.98 運送本身即是醫療】上車不是處置的結束，對意識改變病人須持續動態監測氣道通暢度、呼吸型態、血氧與瞳孔趨勢。",
        "【定錨偏誤警訊】切忌因現場有酒味而將打鼾聲（舌後墜氣道阻塞）與意識掉分輕率歸因為酒醉，而錯失腦出血或低血糖等致命急症。",
        "【《救護安全手冊》p.99, p.185 院端預警】途中出現意識驟降或神經學變化應第一時間預警接收醫院，爭取急診提前整備搶救團隊與電腦斷層。"
      ],
      justCulture: "「車上一堆紀錄要填，加上現場全是酒味，真的超容易下意識覺得『他只是喝醉打呼』。記住這句就好：平板晚兩分鐘補完沒關係，但大腦缺氧四分鐘就回不來了——車廂裡永遠要有一雙眼睛盯著病人的胸口跟血氧！」"
    }
  }
};
