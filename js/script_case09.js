/**
 * 活著返隊｜All Buddies Come Back Home! — 第九卷劇本：《安靜的哭聲：簽不下來的那張單》
 * =========================================================================
 * 【設計基準與官方教材依據（全數實查 PDF 印刷頁碼，零推測）】
 * 1. 案件主軸（小兒早期代償休克 × 拒送見證與兒虐保護 × 32 週孕母左側臥與隱私防偷拍 × 公文書合法補述）：
 *    - 晚間 21:15 安靜住宅區透天厝客廳，報案指 3 歲幼童摔落、懷孕 32 週母親受驚頭暈。
 *    - 進門見客廳異常安靜，幼童癱靠不哭不鬧；親屬強勢催促「小孩沒哭沒事、孕婦休息就好，單子給我簽拒送」。
 *    - 實景互動 1（c9_node2_peds_inspect｜checklist 模式）：於 30–60 秒內完成小兒評估三角（外觀軟癱無神、
 *      鼻翼微張與肋凹、膚色偏白與微血管充填 >2 秒），並察覺肩袖緣與說詞不符之不同時期淡痕（零血腥克制呈現），
 *      識破「安靜不哭反而是代償性休克警訊」與高度疑似兒虐；誤信不哭就是沒事觸發 BE-1《安靜的錯覺》。
 *    - 高壓決策（c9_node3_refusal_witness）：親屬堅持代簽拒送、孕母受脅迫不敢作聲；依《緊急救護辦法》第 7 條、
 *      告知後同意自願性與公務性第三人見證原則，請高剛警員到場戒護見證，保護危急幼童與受驚孕母安全送醫並啟動保護通報鏈；
 *      草率給親屬代簽拒送放行觸發 BE-3《沒人見證的空白》。
 *    - 實景互動 2（c9_node4_preg_cabin｜checklist＋雙向連動＋前後換圖 c9_preg_pose_before → after）：
 *      32 週孕母平躺血壓驟降 84/52（下腔靜脈壓迫）→ 改採左側躺姿勢／右側墊高 10–15 cm；
 *      3 歲幼童頭比例大 → 肩下墊毛巾成嗅吸姿勢防氣道折閉；窗外鄰居拿手機偷拍 → 拉閉隱私窗簾並勸阻拍攝。
 *      放任孕母平躺惡化觸發 BE-2《仰躺的危機》。
 *    - 無線電 4 頻道途中突發（零劇透）：甲〈收縮壓下限〉（3 歲 70+3×2=76 mmHg）、乙〈急診外鏡頭〉（隱私保密與罰鍰）、
 *      丙〈脈搏驟降〉（給氧後脈搏 <60 併休克立刻壓胸 15:2）、丁〈未露胎頭〉（陣痛 3 分未見胎頭先儘速送醫）。
 *    - 特殊個案 ISBAR 交班（隱藏字母）：客觀交接母子生命徵象、小兒評估三角、左側臥改善與社政／113 兒少保護交接重點。
 *    - 新互動模組（c9_node7_form_audit｜renderFormAuditSim）：隔日清晨分隊值班台平板公文書審核台——
 *      面對已由急診醫護簽章鎖定的電子救護紀錄表出現 3 處問題（漏記途中幼童短暫呼吸變慢 30 秒、漏勾兒少保護交接欄、
 *      備註欄出現主觀字眼），絕不解鎖塗改原簽章欄位（否則觸發 BE-4《多點一下的七年》刑法第 213 條），
 *      改走合法「補述欄」以客觀描述載明時間原因並啟動行政程序同步通報醫院修正院端病歷。
 * 2. 官方教材依據（印刷頁碼）：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.10（p.184 告知後同意四要素、拒絕送醫 3 條原則與公務性第三人見證；p.185 孕婦急症提前通報；
 *      p.186 兒虐／家暴特殊個案交接與保護通報系統；p.187 救護紀錄表法定公文書與緊急救護辦法第 14 條；
 *      p.188 緊急救護辦法第 7 條、隱私四原則、刑法 315 條之 1、緊急醫療救護法第 35/45 條；
 *      p.189 刑法第 213 條公務員登載不實罪；p.190 案例 1 員警見證與勸阻拍照、案例 2 合法補述程序）、
 *      Ch.11（p.201, p.207–208 兒虐勤務壓力源與急性壓力警訊）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.9（p.294 表 9-1 兒童肩下墊毛巾嗅吸姿勢、心跳 <60 壓胸 15:2、表 9-2 收縮壓 70+年齡×2、新舊期骨折疑兒虐；
 *      p.295–296 小兒評估三角 30–60 秒、表 9-3 代償性休克、微血管充填 ≤2 秒；p.297 兒虐通報醫護或 113；
 *      p.298–299 懷孕 ≥20 週左側躺後送／右側墊高 10–15 cm、急產未露胎頭先儘速送醫）。
 */
window.CASE_09 = {
  id: "case09_quiet_cry",
  volumeTag: "第九卷",
  shortTitle: "安靜的哭聲",
  themeBadge: "夜間住宅通報",
  title: "第九卷・安靜的哭聲：簽不下來的那張單",
  subtitle: "晚間住宅區透天厝幼童摔落與懷孕母親頭暈通報",
  summary: "晚間 21:15 安靜住宅區透天厝，鄰居協助報案指三歲幼童在家中摔落、懷孕八個月的母親受驚腹痛不適。走進過分安靜的客廳，幼童竟沒哭出半點聲音，一旁親屬急著催促拿單子簽字結案……",
  ppePanelLabel: "母嬰保護與公文書安全紀錄（點擊看說明）",
  ppeSectionTitle: "母嬰保護與公文書安全紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c9_end_addendum_dawn",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 守住沉默孩童、孕母尊嚴，也守住落筆後不能抹去的公文書底線",
  startNode: "c9_node1_quiet_room",
  wheelNodeId: "c9_node5_wheel",
  stationTrackNodes: ["c9_node7_form_audit"],
  initialStats: { safety: 60, control: 54, team: 62, stress: 28 },
  initialFlags: {
    quietAlertEarly: false,
    pedsPatDone: false,
    policeWitnessed: false,
    pregTiltSafe: false,
    specialIsbarSharp: false,
    legalAddendumDone: false,
    buddyAssistPeds: false,
    buddyAssistPreg: false,
    legalShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "評估法理",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "peds_pat",
      name: "小兒 30–60 秒三角評估與兒虐警覺",
      shortName: "小兒三角",
      tier: "standard",
      icon: "medical",
      desc: "於 30–60 秒內完成小兒評估三角（外觀／呼吸作功／皮膚循環），識破「異常安靜不哭」可能是代償性休克警訊，並留意與說詞不符之新舊痕跡（教科書 p.294–297）。"
    },
    {
      id: "refusal_guard",
      name: "拒絕送醫見證與兒少保護送醫",
      shortName: "拒送見證",
      tier: "standard",
      icon: "shield",
      desc: "拒絕送醫須確認決策能力與自願性（不受脅迫），遇危急幼童或疑兒虐／受壓迫個案絕不可草率代簽放行，應請求員警公務第三人見證與保護送醫（手冊 p.184, p.186, p.188）。"
    },
    {
      id: "preg_privacy",
      name: "32 週孕母左側臥、幼童墊肩與隱私",
      shortName: "左側隱私",
      tier: "standard",
      icon: "airway",
      desc: "懷孕 ≥20 週有低血壓休克徵候採左側躺（右側墊高 10–15 cm）解除下腔靜脈壓迫，幼童肩下墊毛巾維持嗅吸氣道，並拉簾遮蔽勸阻路人偷拍（教科書 p.294, p.299；手冊 p.188）。"
    },
    {
      id: "epcr_addendum",
      name: "法定公文書合法補述與院端同步",
      shortName: "公文補述",
      tier: "highrisk",
      icon: "lock",
      desc: "經急診醫護簽章之救護紀錄表具法定公文書效力，嚴禁私自塗改原始欄位（刑法第 213 條）；遺漏處應依規定於補述欄客觀記載並循行政程序同步醫院（手冊 p.187, p.189–190）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 10 章（p.184 告知同意與拒送見證、p.186 兒虐保護交接、p.187–190 公文書、隱私保護、刑法第 213 條與合法補述程序）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 11 章（p.201, p.207–208 兒虐勤務高壓與心理警訊）",
    "參考教科書：第 9 章（p.294–297 小兒解剖生理、30–60 秒小兒評估三角、收縮壓下限 70+年齡×2、113 通報；p.298–299 懷孕 ≥20 週左側臥與急產送醫原則）"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_serious" },
    partner: { id: "partner", name: "郝衝", title: "同梯警消 EMT（駕駛與紀錄）", defaultSprite: "partner_eager" },
    police: { id: "police", name: "高剛警員", title: "轄區支援員警", defaultSprite: "police_tense" },
    nurse: { id: "nurse", name: "林芝薇", title: "轄區急診室護理師（下班便服）", defaultSprite: "c3_nurse_casual" },
    mother: { id: "mother", name: "懷孕 32 週母親", title: "臉色蒼白・受驚護子", defaultSprite: "c9_pregnant_mother" },
    relative: { id: "relative", name: "家中親屬", title: "堅持拒送催簽單據", defaultSprite: "c9_refusal_relative" },
    toddler: { id: "toddler", name: "3 歲幼童", title: "異常安靜癱靠沙發", defaultSprite: "c9_toddler_quiet" },
    doctor: { id: "doctor", name: "急診檢傷醫師", title: "責任醫院急診部", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣與醫療指導無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・現場主手",
      summary: "擔任夜間住宅案件救護主手，統籌現場母子評估、家屬溝通協調、後艙照護與返隊紀錄核對。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "隨老顧與郝衝出勤夜間住宅通報，在現場授權下協助細節觀察、後艙照護準備與團隊安全守望。"
    }
  ],

  chapters: [
    { id: "c9_node1_quiet_room", label: "節點 1：異常安靜的透天厝客廳" },
    { id: "c9_node2_peds_inspect", label: "節點 2：小兒 30–60 秒實景巡檢" },
    { id: "c9_node3_refusal_witness", label: "節點 3：拒送拉鋸與公務見證" },
    { id: "c9_node4_preg_cabin", label: "節點 4：孕母左側臥與隱私防線" },
    { id: "c9_node5_wheel", label: "節點 5：119 途中母嬰無線電突發" },
    { id: "c9_node6_isbar", label: "節點 6：急診特殊個案 ISBAR 交班" },
    { id: "c9_node7_form_audit", label: "節點 7：清晨值班台公文書審核" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "血壓下限",
      title: "突發狀況：後艙量出 3 歲幼童收縮壓僅 72 mmHg",
      instructorLabel: "1–10 歲兒童收縮壓最低限度（教科書 p.294 表 9-2）：70 + 年齡 × 2；3 歲下限為 76 mmHg，實測 72 已屬低血壓休克，須加速回報並由醫護／EMT-P 依評估處置",
      tag: "後艙小兒壓脈帶跳出收縮壓 72 mmHg，郝衝瞥了一眼以為小朋友血壓本來就低想先觀察",
      color: "#8f241f",
      targetNode: "c9_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "急診外鏡頭",
      title: "突發狀況：院外通道陌生人舉手機貼近拍攝母子",
      instructorLabel: "醫療隱私與業務保密（手冊 p.188, p.190）：勸阻路人拍攝並以遮蔽物保護母子，同時嚴守《緊急醫療救護法》第 35/45 條不得對外透露個案姓名住址與傷情",
      tag: "車門剛拉開，急診車道外一名自稱熱心網友的男子舉起直播手機靠過來追問住哪裡、是不是家暴",
      color: "#7c4b1e",
      targetNode: "c9_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "脈搏驟降",
      title: "突發狀況：幼童突然發紺、給氧後脈搏掉到每分鐘 54 下",
      instructorLabel: "兒童壓胸啟動門檻（教科書 p.294, p.296）：兒童給氧通氣後若脈搏仍 <60 次／分且合併休克徵候，須立即啟動高品質壓胸（雙人 15:2），不可只給氧乾等",
      tag: "後送途中幼童嘴唇轉暗，給予正壓通氣後心電監測脈搏仍掉到 54 下併休克徵象",
      color: "#25495c",
      targetNode: "c9_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "未露胎頭",
      title: "突發狀況：友車呼叫支援 38 週孕婦規律陣痛間隔 3 分鐘",
      instructorLabel: "急產接生啟動條件（教科書 p.298–299 圖 9-4）：陣痛 <5 分鐘代表可能即將分娩，但尚未破水且未見胎頭露出時應立即儘速送醫，切勿強留現場等接生",
      tag: "無線電傳來友車請求確認：孕婦陣痛間隔 3 分鐘但未破水、檢查尚未看見胎頭露出，該現場等還是快送",
      color: "#314a34",
      targetNode: "c9_eventD_intro"
    }
  ],

  competencies: [
    { id: "c9_peds_pat", plainLabel: "30–60 秒內完成小兒外觀、呼吸、循環評估，識破異常安靜與兒虐跡象", label: "小兒評估三角（PAT）與代償性休克、兒虐跡象辨識", ref: "教科書 p.294–297；手冊 p.186" },
    { id: "c9_refusal_witness", plainLabel: "確認自願性與決策能力，不草率代簽拒送並請員警公務見證保護母子", label: "告知後同意、拒絕送醫三原則與公務第三人見證", ref: "手冊 p.184, p.188, p.190" },
    { id: "c9_preg_privacy", plainLabel: "32 週孕母左側臥解除腔靜脈壓迫、幼童墊肩保氣道並拉簾防偷拍", label: "懷孕 ≥20 週左側躺後送、兒童嗅吸擺位與醫療隱私保護", ref: "教科書 p.294, p.299；手冊 p.188" },
    { id: "c9_special_isbar", plainLabel: "以客觀事實完整交班母子生命徵象與社政／113 兒少保護接手重點", label: "特殊個案結構化 ISBAR 交班與保護通報銜接", ref: "手冊 p.185–187；教科書 p.297" },
    { id: "c9_legal_addendum", plainLabel: "絕不塗改已簽章公文書原欄位，改走合法補述欄並循程序同步醫院", label: "法定公文書真實性（刑法第 213 條）與合法補述程序", ref: "手冊 p.187, p.189–190" }
  ],

  nearMissStamps: [
    {
      id: "c9_nm_buddy_care",
      seal: "雙眼\n互補",
      title: "安靜現場細微補位・把細節收齊",
      stampName: "默契補位",
      flagKey: "buddyAssistAny",
      comment: "沒有火光也沒大喊大叫的夜勤反而最考驗眼力——還好搭檔即時補上一手，把幼童跟孕母的每個細節都接住了。"
    },
    {
      id: "c9_nm_close_call",
      seal: "臨門\n守法",
      title: "法理紅線急煞・守住病人也守住自己",
      stampName: "守法過關",
      minMistakes: 2,
      comment: "老顧合起紀錄夾輕拍你肩膀：「這類案子比火場還磨人——現場多看三十秒、下筆前多停三秒，才能保護弱勢也不害自己惹上官司。」"
    }
  ],

  rankCopy: {
    be: {
      seal: "紅線\n演練",
      title: "無聲防線失守・幸好只是演練",
      comment: "老顧收起空白單據，語氣比平常更輕卻更有份量：「沒有濃煙警報的現場，最容易讓人鬆懈或為了息事寧人隨手一簽。喘口氣，回溯回去把這道防線守穩。」"
    },
    perfectEmt: {
      seal: "靜守\n法理",
      title: "靜守法理・替無聲者也替同袍扛住底線",
      comment: "微雨清早的分隊值班台，郝衝看著完成正式補述的紀錄夾鬆了大口氣，下班換穿深色便服外套的林芝薇微笑報喜母子已由兒科與社工接手妥善安置。老顧點點頭讚許你把小兒、孕母跟公文書三道關守得無懈可擊——只是你注意到，他看著桌上那顆沒動過半口的飯糰，沉默了好幾秒。"
    },
    perfectVolunteer: {
      seal: "明察\n微聲",
      title: "明察微聲・最細膩也最守法的協勤之眼",
      comment: "值班台暖燈下，老顧拍了拍你肩膀：「這趟沒有大場面，卻靠你敏銳抓出小孩的安靜不對勁、幫母子守住隱私、還攔住郝衝差點亂改紀錄表——協勤的細心跟守法，今晚真的救了三個人。」下班換穿便服外套的林芝薇也帶來母子平安的好消息；只有老顧望著沒動過的飯糰，眼神深得讓人有點在意。"
    },
    good: {
      seal: "平安\n護送",
      title: "平安護送・守住關鍵生命與法律紅線",
      comment: "老顧把熱茶推過來：「母子穩穩交進急診跟社政手裡，公文書也沒踩紅線。剛才漏掉的小細節記進復盤，下趟遇到安靜現場會更敏銳。」"
    },
    pass: {
      seal: "驚險\n結案",
      title: "驚險結案・小兒評估與法理還要更熟",
      comment: "老顧輕敲紀錄夾：「這趟雖然沒釀成致命後果，但好幾關都靠驚險煞車才撐過。記住——小孩不哭不叫更要看緊，已簽章的紀錄表更一筆都不能亂改。」"
    }
  },

  // =========================================================================
  // 4 大致命／違法事故結局（BE）— 嚴格對應 4 張實圖與官方頁碼
  // =========================================================================
  badEndings: {
    c9_be1_quiet_illusion: {
      id: "c9_be1_quiet_illusion",
      stamp: "錯判休克",
      title: "事故結局 BE-1：安靜的錯覺",
      summary: "被親屬那句「小孩不哭了就是睡著沒事」安撫，沒有在 30–60 秒內完成小兒外觀、呼吸作功與皮膚循環評估便準備收隊——其實幼童已進入早期休克代償衰竭邊緣，離場不到十分鐘便因低血容量與呼吸衰竭再度進線緊急急救。",
      roleSummary: {
        emt: "未落實 30–60 秒小兒評估三角（外觀軟癱、鼻翼微張／肋凹、膚色偏白微血管充填延長），誤把幼童「異常安靜沒哭鬧」當成狀況穩定。",
        volunteer: "獲授權協助觀察現場時順著大人說詞以為幼童只是累了想睡，未及時提醒主手察看呼吸作功與膚色循環異狀。"
      },
      violatedRules: [
        "《參考教科書》Ch.9（p.295–296）：小兒評估三角（外觀 A、呼吸作功 B、皮膚循環 C）應於不接觸下 30–60 秒內完成，任一項異常即為小兒危急個案應儘速送醫。",
        "《參考教科書》p.296 表 9-3：幼童不哭不鬧、眼神渙散癱軟合併膚色蒼白與微血管充填 >2 秒，往往是代償性甚至低血壓性休克的重大警訊，絕非沒事。"
      ],
      justCulture: "老顧看著沙發方向輕聲說：「在救護現場，吵著大哭的小孩至少代表呼吸道跟意識還撐著；真正最可怕的，是安靜到一聲不吭的孩子。回溯回去，把那三十秒看仔細。」"
    },
    c9_be2_supine_hypotension: {
      id: "c9_be2_supine_hypotension",
      stamp: "仰躺低壓",
      title: "事故結局 BE-2：仰躺的危機",
      summary: "讓懷孕 32 週、已出現頭暈冒冷汗的孕母全程完全平躺於擔架床上送醫，沉重子宮持續壓迫下腔靜脈阻斷下肢靜脈回流——數分鐘內孕母收縮壓驟降至 68 mmHg、眼前發黑意識模糊，母體與胎兒同時陷入急性缺血缺氧危機。",
      roleSummary: {
        emt: "忽略懷孕 ≥20 週孕婦仰臥低血壓風險，未立即調整為左側躺後送姿勢（或右側墊高 10–15 cm）解除下腔靜脈壓迫。",
        volunteer: "協助後艙照顧時未提醒將 32 週低血壓孕母改為左側臥或以捲折毛毯墊高右側腰背，放任仰躺休克惡化。"
      },
      violatedRules: [
        "《參考教科書》Ch.9（p.298–299）：懷孕 20 週以上（子宮底達或高於臍部）孕婦若有休克徵候，建議運送途中採取『左側躺後送姿勢』；若外傷需限制脊椎平躺，應於長背板右側下方墊高約 10–15 公分，解除子宮壓迫下腔靜脈。"
      ],
      justCulture: "老顧指了指擔架邊的捲折毛毯：「懷孕超過二十週平躺，肚子裡的子宮會像塊大石頭直接壓扁下腔靜脈，血回不去心臟血壓就會一直掉。把人輕輕側向左邊、右背墊高十幾公分，血壓馬上就能救回來。回溯重來吧。」"
    },
    c9_be3_unwitnessed_blank: {
      id: "c9_be3_unwitnessed_blank",
      stamp: "拒送違失",
      title: "事故結局 BE-3：沒人見證的空白",
      summary: "為了避免現場爭執，既沒有確認受壓迫孕母的真實自願意思、也無視 3 歲幼童危急徵象與疑兒虐痕跡，更未請轄區員警到場見證保護，便草率讓親屬代簽一張拒絕送醫紀錄表離去——不僅延誤幼童救治，整組更面臨遺棄與業務過失法律究責。",
      roleSummary: {
        emt: "面對顯有危急徵象之幼童與受脅迫孕母，未依法確認自願性與請求公務性第三人（員警）到場戒護見證即放行拒送，違反保護與救護義務。",
        volunteer: "因場面尷尬未提醒老顧呼叫轄區員警到場協助見證與保護，讓明顯不合理的代簽拒送草率結案。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.10（p.184, p.188）：告知後同意須具資訊揭露、理解、自願性（無強迫脅迫）與決策能力；於明顯需醫療處置下未採合理作為恐涉遺棄或過失刑責。",
        "《救護安全手冊》p.184, p.186, p.190：拒絕送醫遇爭議須依作業原則請勤區員警等公務性第三人見證；遇疑似兒虐或家暴應保護送醫並啟動社政保護通報。"
      ],
      justCulture: "老顧把那張空白見證欄的紀錄板壓回桌面：「不是有人願意簽字我們就能拍拍屁股走人。小孩已經有休克徵象又有可疑舊痕、媽媽根本不敢講話——這時候找高剛來當公務第三人戒護見證，才是保護母子也保護自己。回溯重來。」"
    },
    c9_be4_tampered_record: {
      id: "c9_be4_tampered_record",
      stamp: "竄改公文",
      title: "事故結局 BE-4：多點一下的七年",
      summary: "隔日清晨發現昨晚已由急診醫護簽章的電子救護紀錄表漏填關鍵呼吸變化，竟抱著「補完比較完整」的心態直接解鎖塗改已簽章原始欄位——司法單位調閱這起兒虐保護案電子軌跡時，查出簽章後私自竄改原欄位紀錄，直接觸犯《刑法》第 213 條公務員登載不實罪且整份紀錄喪失證據力。",
      roleSummary: {
        emt: "無視已由急診醫護簽章之救護紀錄表具法定公文書效力，私自修改原始欄位而未採法定「補述」程序與行政同步醫院。",
        volunteer: "協助核對時順著省事念頭贊成直接改回原表格，未即時喊停改採合法補述欄處理。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.10（p.187, p.189–190 案例 2）：救護紀錄表為法定公文書，依《緊急救護辦法》第 14 條經醫護簽章即具法律公信力；私自更動原始數據涉犯《刑法》第 213 條公務員登載不實罪（處一年以上七年以下有期徒刑）。",
        "《救護安全手冊》p.190：發現遺漏應依規定採「補述」方式於備註／補述欄說明修正內容與原因，涉及重大醫療資訊並循行政程序同步調整醫療機構保存紀錄。"
      ],
      justCulture: "老顧按住發亮的平板螢幕，眼神少見地嚴肅：「好心補資料跟私自改公文書只差一顆按鈕，代價卻是一年以上七年以下徒刑，還會讓整份保護案證據作廢。原簽章欄一字不動、走補述欄寫清時間原因再通知急診，才是鐵律。回溯重來。」"
    }
  },

  // =========================================================================
  // 7 大核心劇情與互動節點
  // =========================================================================
  nodes: {
    // -----------------------------------------------------------------------
    // 節點 1：晚間 21:15 安靜透天厝客廳（破解「不哭就是沒事」＋反催簽）
    // -----------------------------------------------------------------------
    c9_node1_quiet_room: {
      id: "c9_node1_quiet_room",
      chapter: "節點 1：異常安靜的透天厝客廳",
      type: "choice",
      scene: "c9_quiet_livingroom",
      stageMood: "night",
      speaker: "relative",
      leftChar: "c9_refusal_relative",
      rightChar: "c9_toddler_quiet",
      activeSide: "left",
      dynamicText: {
        emt: "【晚間 21:15・安靜住宅區透天厝一樓客廳】\n連跑完火場勤務隔了兩天，原本以為老顧把十年前往事說開就輕鬆多了；這趟晚間住宅派遣沒有濃煙也沒哭喊，推開門卻安靜得讓人發毛。\n沙發上 3 歲幼童軟綿綿靠著抱枕竟然一聲不哭，一旁懷孕約 32 週的母親臉色慘白緊抓著衣角。門口站著一名神情不耐的家中親屬擋在茶几前：「鄰居太緊張亂報 119 啦！小孩不哭了就是沒事想睡，太太只是蹲太久頭暈，拒送單拿來我幫他們簽一簽你們快去忙吧！」",
        volunteer: "【晚間 21:15・安靜住宅區透天厝一樓客廳】\n這趟你以救護協勤身分跟老顧、郝衝出勤。走進窗簾半掩的客廳，空氣裡安靜到連時鐘滴答聲都聽得見——3 歲幼童癱在沙發上不哭也不看人，懷孕 32 週的母親臉色泛白卻低頭不敢講話。\n親屬立刻伸手要接過郝衝手裡的平板催促：「小孩不哭沒事啦，我直接代簽拒絕送醫，別麻煩你們跑一趟！」老顧眼神一沉沒把平板遞出去，你立刻開口建議第一步——"
      },
      roleChoices: {
        emt: [
          {
            id: "c9_n1_pat_first",
            label: "先婉拒直接簽拒送，30 秒不接觸觀察幼童外觀呼吸",
            stats: { safety: 14, control: 14, team: 10, stress: -4 },
            flags: { quietAlertEarly: true },
            instructorHint: "正解（教科書 p.295–296；手冊 p.184）：幼童『異常安靜不哭』反而是高警訊，絕不可未經評估便收拒送單；先在 30–60 秒內完成不接觸小兒評估三角。",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c9_toddler_quiet",
              activeSide: "left",
              text: "你語氣平和卻堅定收住紀錄板：「先生不好意思，既然 119 到場了，我們一定要親眼確認母子平安才能談後續——先讓我從這邊看小朋友三十秒就好，不吵他。」\n老顧眼神默契一點頭，側身擋開親屬遮擋的視線：「{{playerName}}，先用三十到六十秒把小朋友外觀、呼吸跟膚色整個看仔細！」"
            },
            next: "c9_node2_peds_inspect"
          },
          {
            id: "c9_n1_hand_refusal",
            label: "既然親屬態度強硬小孩又沒哭，先遞拒送單省得起衝突",
            stats: { safety: -8, control: -10, team: -2, stress: 10 },
            flags: { legalShortcut: true },
            mistake: "未先完成小兒 30–60 秒快速評估與確認當事人自願意思，便打算遞出拒絕送醫單據（手冊 p.184；教科書 p.295）。",
            instructorHint: "次級失誤：小孩沒哭鬧不代表沒事，且拒絕送醫前必須先完成基本評估與風險說明。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c9_toddler_quiet",
              activeSide: "left",
              text: "老顧直接伸手把平板壓回懷裡，語氣低沉卻平穩：「等一下，還沒評估過母子狀況，這張單子絕對不能遞出去。{{playerName}}，你仔細看沙發上那個孩子——三歲小孩看到陌生人穿制服進屋連哭都不哭，正常嗎？先做三十秒小兒巡檢！」"
            },
            next: "c9_node2_peds_inspect"
          },
          {
            id: "c9_n1_confront_loud",
            label: "直接拉高音量質問親屬，是不是剛才動手打小孩怕送醫",
            stats: { safety: -10, control: -6, team: -4, stress: 12 },
            flags: { legalShortcut: true },
            mistake: "於密閉住宅內在尚未確認警力支援與完成評估前直接大聲指控親屬施暴，極易激怒現場對象導致衝突與母子危險（手冊 p.186）。",
            instructorHint: "錯誤（現場安全與降階）：懷疑兒虐或家暴切忌當場審問激怒家屬，應保持冷靜客觀、優先評估與保護送醫。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c9_refusal_relative",
              activeSide: "left",
              text: "親屬臉色瞬間漲紅往前跨了一步！老顧立刻側身插入兩人之間、放柔語調降階：「先生別誤會，我們是來確認小朋友有沒有摔傷跟太太頭暈的。」老顧低聲提醒你：「懷疑歸懷疑，別當場審問激怒人——先保持距離把小朋友三十秒看仔細！」"
            },
            next: "c9_node2_peds_inspect"
          }
        ],
        volunteer: [
          {
            id: "c9_n1_vol_pat_first",
            label: "提醒學長幼童不哭不看人太反常，先完成 30 秒評估別急簽",
            stats: { safety: 14, control: 14, team: 14, stress: -4 },
            flags: { quietAlertEarly: true },
            instructorHint: "正解（教科書 p.295–296；手冊 p.184）：協勤敏銳點出幼童異常安靜警訊，協助主手守住『先評估再談拒送』底線。",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c9_toddler_quiet",
              activeSide: "left",
              text: "老顧立刻把平板收好、點頭肯定你敏銳的觀察：「對，三歲小孩看到陌生人進門完全沒反應才最危險！{{playerName}}，我授權你在我身旁一起把小朋友的外觀、呼吸、膚色和周遭線索三十秒內全部看清！」"
            },
            next: "c9_node2_peds_inspect"
          },
          {
            id: "c9_n1_vol_hand_refusal",
            label: "看客廳氣氛僵硬小孩也沒哭鬧，小聲建議先讓親屬簽完離開",
            stats: { safety: -8, control: -10, team: -2, stress: 10 },
            flags: { legalShortcut: true },
            mistake: "受現場低氣壓影響建議未評估即放行拒送，忽略小兒異常安靜可能為休克前兆（手冊 p.184；教科書 p.295）。",
            instructorHint: "次級失誤：切忌因現場尷尬氣氛而省略基本評估與確認當事人意願。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c9_toddler_quiet",
              activeSide: "left",
              text: "老顧輕輕搖頭收起平板：「別被『沒哭』騙了！小孩連哭都哭不出來反而是最危險的時候。先跟我一起在三十秒內把小孩的外觀、呼吸跟膚色查清楚！」"
            },
            next: "c9_node2_peds_inspect"
          },
          {
            id: "c9_n1_vol_confront",
            label: "覺得親屬眼神閃爍有問題，當場大聲質問他是不是打小孩",
            stats: { safety: -10, control: -6, team: -4, stress: 12 },
            flags: { legalShortcut: true },
            mistake: "於屋內無警力戒護下直接大聲指控親屬，易引發現場暴力失控（手冊 p.186）。",
            instructorHint: "錯誤：發現疑兒虐跡象須保持冷靜客觀、優先評估與請警力支援，不可在屋內審問刺激對方。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c9_refusal_relative",
              activeSide: "left",
              text: "老顧馬上拉住你手臂、出聲穩住躁動的親屬：「先生不好意思，我們只關心母子健康，先幫小朋友看看有沒有摔到頭。」隨後壓低音量提醒你：「千萬別當面指控！先安靜把小朋友三十秒觀察做完。」"
            },
            next: "c9_node2_peds_inspect"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 2：【實景互動 1】小兒 30–60 秒三角評估與全身線索巡檢（checklist 模式）
    // -----------------------------------------------------------------------
    c9_node2_peds_inspect: {
      id: "c9_node2_peds_inspect",
      chapter: "節點 2：小兒 30–60 秒實景巡檢",
      type: "sequence_bench",
      scene: "c9_peds_inspect_closeup",
      stageMood: "night",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "c9_toddler_quiet",
      activeSide: "left",
      dynamicText: {
        emt: "你放輕腳步在沙發前兩步停下，避免突然伸手嚇哭或刺激幼童，直接在 30–60 秒內逐區判讀這名 3 歲孩子的整體外觀、呼吸作功、皮膚循環與衣袖露出的異常線索。\n點擊畫面各部位完成快速評估與判斷！",
        volunteer: "老顧低聲授權分工：「{{playerName}}，我跟媽媽保持溫和對話分散親屬注意，你幫我在三十到六十秒內把小朋友的外觀張力、呼吸動作、膚色循環跟肩袖異狀逐項查清報給我！」\n直接點擊畫面各區域完成巡檢判讀。"
      },
      sequenceBench: {
        mode: "checklist",
        sceneKey: "c9_peds_inspect_closeup",
        sceneAlt: "沙發上異常安靜的 3 歲幼童外觀、呼吸、四肢膚色與肩袖緣淡痕實景巡檢台",
        bannerTitle: "小兒 30–60 秒實景巡檢台：點擊各區域完成外觀、呼吸、循環與線索判讀",
        howToLineByRole: {
          emt: "操作方式：點擊圖片上幼童各部位（不限先後順序）→ 從下方選判讀與紀錄 → 完成後按右上送出",
          volunteer: "操作方式：獲老顧授權，點擊幼童各部位（不限順序）→ 下方選觀察判讀 → 完成後按右上送出"
        },
        submitBtnLabel: "完成 30–60 秒小兒判讀 →",
        defaultNoteByRole: {
          emt: "點擊畫面中幼童神情肌張力、鼻翼與胸肋呼吸、四肢膚色循環、肩袖緣痕跡與年齡資訊逐項檢核（不限順序）。",
          volunteer: "點擊幼童各部位完成外觀、呼吸作功、皮膚循環與衣袖線索判讀（不限順序），完成後按右上角回報老顧。"
        },
        missNote: "沙發角落沒有臨床線索，試著檢視幼童臉部神情、胸腹呼吸動作、四肢手腳膚色與肩袖緣。",
        requiredStepKeys: ["pat_appearance", "pat_breathing", "pat_circulation", "pat_abuse_clue"],
        hotspots: [
          {
            id: "c9_hs_pat_a",
            title: "幼童神情眼神與四肢肌張力（外觀）",
            shortTitle: "神情與張力",
            isKeyObject: true,
            exclusiveAction: true,
            x: 71, y: 49, w: 8, h: 10,
            pillPos: "above",
            doneTag: "外觀異常",
            observeNote: "3 歲幼童對兩名陌生制服人員靠近毫無閃躲或哭聲，眼神空洞游離、雙臂軟軟垂在身側幾乎沒自主肌張力。",
            actions: [
              {
                id: "c9_act_pat_a_abn",
                stepKey: "pat_appearance",
                shortLabel: "判定外觀異常（軟癱無神・危急警訊）",
                label: "判定外觀異常：異常安靜軟癱無神，列危急警訊",
                feedback: "正確判讀外觀異常！幼童過度安靜、眼神無焦距且肌張力低下，往往代表中樞灌流不足或重度不適！",
                instructorHint: "正解（教科書 p.295–296）：小兒評估三角外觀（肌張力、互動、眼神、哭聲）異常即為小兒危急個案。"
              },
              {
                id: "c9_act_pat_a_sleep_be",
                stepKey: "pat_a_asleep_trap",
                shortLabel: "判定只是累了想睡沒事",
                label: "覺得晚上九點多小孩累了不哭，判定外觀正常",
                isFatal: true,
                fatalBeId: "c9_be1_quiet_illusion",
                feedback: "將異常軟癱、對陌生人毫無反應的 3 歲幼童誤判為只是想睡覺……",
                instructorHint: "致命紅線（BE-1｜教科書 p.295–296）：誤信『不哭就是沒事』會直接錯過小兒早期休克與重傷！"
              }
            ]
          },
          {
            id: "c9_hs_pat_b",
            title: "鼻翼與前胸肋間呼吸動作（呼吸作功）",
            shortTitle: "呼吸作功",
            isKeyObject: true,
            exclusiveAction: true,
            x: 67, y: 57, w: 8, h: 7,
            doneTag: "呼吸費力",
            observeNote: "仔細觀察領口與鼻端：每次吸氣都能見到明顯【鼻翼煽動】、呼吸偏快費力，鎖骨上緣與肋間隱約微凹！",
            actions: [
              {
                id: "c9_act_pat_b_abn",
                stepKey: "pat_breathing",
                shortLabel: "判定呼吸作功異常（鼻翼煽動／肋凹）",
                label: "判定呼吸異常：見鼻翼煽動與微肋凹，需給氧送醫",
                feedback: "抓出關鍵！嬰幼兒特有之鼻翼煽動與胸肋凹陷代表呼吸作功明顯增加，已符危急送醫條件！",
                instructorHint: "正解（教科書 p.296）：鼻翼煽動與肋間軟組織凹陷是小兒呼吸作功增加之典型危急表徵。"
              },
              {
                id: "c9_act_pat_b_ok",
                stepKey: "pat_b_ignore",
                shortLabel: "沒聽到喘鳴先當呼吸正常",
                label: "沒聽見明顯喘鳴怪聲，先紀錄為呼吸作功正常",
                isTrap: true,
                trapKey: "missed_pat_b",
                feedback: "忽略鼻翼煽動與肋凹表徵，容易低估幼童呼吸代償負荷。",
                instructorHint: "錯誤（教科書 p.296）：評估呼吸作功不只聽雜音，更要看鼻翼煽動與胸肋凹陷。"
              }
            ]
          },
          {
            id: "c9_hs_pat_c",
            title: "四肢手腳膚色與末梢循環（皮膚循環）",
            shortTitle: "膚色與循環",
            isKeyObject: true,
            exclusiveAction: true,
            x: 64, y: 64, w: 11, h: 8,
            doneTag: "代償休克警訊",
            observeNote: "臉頰與四肢膚色明顯蒼白泛冷、小腿隱見淡網狀花紋；輕壓指甲床測微血管充填時間竟超過【3 秒】（正常 ≤2 秒）！",
            actions: [
              {
                id: "c9_act_pat_c_abn",
                stepKey: "pat_circulation",
                shortLabel: "判定皮膚循環異常（蒼白・充填 >2 秒）",
                label: "判定循環異常：膚白花紋、充填逾 3 秒疑休克",
                feedback: "精準抓出！外觀、呼吸與皮膚循環均見異常，已高度指向早期休克與心肺惡化風險，必須即刻送醫！",
                instructorHint: "正解（教科書 p.296 表 9-3）：膚色蒼白、大理石斑紋與微血管充填 >2 秒為小兒循環異常休克警訊。"
              },
              {
                id: "c9_act_pat_c_cold",
                stepKey: "pat_c_cold_room",
                shortLabel: "以為開冷氣手腳本來就冰",
                label: "認為客廳冷氣偏涼手腳才偏白，先蓋毯就好",
                isTrap: true,
                trapKey: "missed_pat_c",
                feedback: "把休克引起的蒼白、花紋與微血管充填延長誤當成室溫偏冷。",
                instructorHint: "錯誤（教科書 p.296）：微血管充填 >2 秒合併蒼白花紋是循環灌流不足警訊，不可只當受寒。"
              }
            ]
          },
          {
            id: "c9_hs_abuse_clue",
            title: "上臂肩袖緣露出之不同時期痕跡",
            shortTitle: "肩袖痕跡",
            isKeyObject: true,
            exclusiveAction: true,
            x: 75, y: 58, w: 10, h: 10,
            doneTag: "記客觀疑點",
            observeNote: "親屬口稱「剛剛自己從矮凳滾下來」，但幼童肩袖口緣與側臂卻同時露出【淡紫與泛黃兩種不同時期痕跡】，與單次剛跌落說詞明顯不符！",
            actions: [
              {
                id: "c9_act_abuse_obj",
                stepKey: "pat_abuse_clue",
                shortLabel: "冷靜記下客觀部位色澤，列疑兒虐送醫通報",
                label: "冷靜客觀記錄新舊痕跡不審問，納疑兒虐交接",
                feedback: "你不動聲色以客觀事實記下位置與不同色澤，準備配合員警護送就醫並交接醫院與 113 保護通報！",
                instructorHint: "正解（教科書 p.294, p.297；手冊 p.186）：與病史不符之新舊期傷痕高度懷疑兒虐，應客觀記錄、保護送醫並交接通報。"
              },
              {
                id: "c9_act_abuse_skip",
                stepKey: "pat_abuse_ignore",
                shortLabel: "怕多事只記今天跌倒不記舊痕",
                label: "怕寫太多惹家屬不開心，只記今晚跌落就好",
                isTrap: true,
                trapKey: "missed_abuse_clue",
                feedback: "忽略與病史不符的新舊期痕跡，將使急診與社政端錯失關鍵兒少保護線索。",
                instructorHint: "錯誤（手冊 p.186；教科書 p.297）：發現疑兒虐跡象必詳實客觀交接並啟動保護機制。"
              }
            ]
          },
          {
            id: "c9_hs_age_info",
            title: "茶几物品與地磚翻倒矮凳線索",
            shortTitle: "年齡與現場",
            isKeyObject: false,
            x: 45, y: 60, w: 18, h: 16,
            doneTag: "3 歲・約 14 kg",
            observeNote: "茶几旁證件顯示幼童年滿 3 歲、體重約 14 公斤（1–10 歲收縮壓最低限度為 70 + 年齡 × 2 ＝ 76 mmHg）；地磚上翻倒的小木凳高度極低，更顯肩袖不同時期痕跡與單次跌落說詞不符。",
            actions: []
          }
        ],
        evaluate: function (res, ctx) {
          const steps = (res && res.steps) || [];
          const keys = (res && res.stepKeys) || [];
          const teamVal = (ctx && ctx.team) || 0;
          if (steps.some((s) => s.isFatal)) return "be_quiet_illusion";
          const hasA = keys.includes("pat_appearance");
          const hasB = keys.includes("pat_breathing");
          const hasC = keys.includes("pat_circulation");
          const hasAbuse = keys.includes("pat_abuse_clue");
          const hasTrap = steps.some((s) => s.isTrap);
          if (!hasA && !hasC) return "be_quiet_illusion";
          if (hasA && hasB && hasC && hasAbuse && !hasTrap) return "perfect";
          if (hasA && hasB && hasC && !hasTrap && teamVal >= 65) return "buddy_assist_abuse";
          if (hasA && (hasB || hasC)) return "partial_ok";
          return "be_quiet_illusion";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c9_n2_perfect",
              label: "30–60 秒完整抓出小兒外觀、呼吸、循環三項異常與新舊期疑兒虐線索",
              stats: { safety: 16, control: 16, team: 12, stress: -4 },
              ppeOn: ["peds_pat"],
              flags: { pedsPatDone: true },
              competency: "c9_peds_pat",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "你壓低聲音簡短跟老顧對上眼色：「外觀軟癱無神、鼻翼微張帶肋凹、膚白微血管充填超過三秒，而且袖緣有不同時期新舊淡痕——絕對不能放！」\n老顧眼神瞬間銳利起來：「抓得太準了！同時你看旁邊懷孕三十二週的媽媽冷汗直冒卻一直在看親屬臉色，這張拒送單我們絕對簽不下去！」"
              },
              next: "c9_node3_refusal_witness"
            },
            buddy_assist_abuse: {
              id: "c9_n2_buddy",
              label: "完成小兒外觀、呼吸與循環三項危急判讀，高默契下老顧同步察覺袖緣新舊痕跡",
              stats: { safety: 12, control: 12, team: 12, stress: 0 },
              ppeOn: ["peds_pat"],
              ppeNote: { peds_pat: "完成小兒三角三項判讀，老顧補看袖緣新舊期淡痕" },
              flags: { pedsPatDone: true, buddyAssistPeds: true, buddyAssistAny: true },
              competency: "c9_peds_pat",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "老顧點頭補壓低音量：「小兒三項危急你全抓出來了！我也瞄到他肩袖緣有新舊不同色澤痕跡，跟剛剛跌倒的說詞對不上——這對母子今天非送醫不可！」"
              },
              next: "c9_node3_refusal_witness"
            },
            partial_ok: {
              id: "c9_n2_partial",
              label: "抓出幼童危急外觀，但漏看呼吸、循環或袖緣新舊痕跡由老顧現場補齊",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["peds_pat"],
              ppeNote: { peds_pat: "部分小兒評估項目或袖緣線索由老顧現場補齊" },
              flags: { pedsPatDone: true, legalShortcut: true },
              mistake: "小兒 30–60 秒評估漏看呼吸作功、微血管充填或與病史不符之新舊期痕跡（教科書 p.295–297）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "老顧迅速補看完幼童鼻翼、指甲床回血與肩袖口緣，沉聲提醒：「還好你有警覺小孩太安靜！外觀、呼吸作功、膚色充填三項加可疑舊痕一起看才夠完整——這孩子有休克風險，絕不能簽拒送！」"
              },
              next: "c9_node3_refusal_witness"
            },
            be_quiet_illusion: {
              id: "c9_n2_be",
              label: "未完成小兒評估三角、誤信不哭就是沒事錯過休克警訊",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be1_quiet_illusion",
              mistake: "未在 30–60 秒內辨識小兒外觀軟癱、呼吸費力與循環蒼白警訊，誤判為睡著沒事（教科書 p.295–296）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c9_n2_vol_perfect",
              label: "獲授權精準完成小兒外觀、呼吸、循環三項異常與袖緣新舊痕跡觀察",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["peds_pat"],
              flags: { pedsPatDone: true },
              competency: "c9_peds_pat",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "你低聲把軟癱無神、鼻翼煽動、微血管充填超過三秒跟肩袖緣新舊淡痕一一報給老顧。老顧眼神一亮：「{{playerName}} 你這雙眼睛太細了！小孩休克警訊全亮、媽媽又一直看親屬臉色發抖，這張拒送單絕對不能簽！」"
              },
              next: "c9_node3_refusal_witness"
            },
            buddy_assist_abuse: {
              id: "c9_n2_vol_buddy",
              label: "完成小兒三角三項危急觀察，高默契下老顧同步發現袖緣新舊痕跡",
              stats: { safety: 12, control: 12, team: 14, stress: 0 },
              ppeOn: ["peds_pat"],
              ppeNote: { peds_pat: "完成小兒三角三項觀察，老顧補見袖緣新舊淡痕" },
              flags: { pedsPatDone: true, buddyAssistPeds: true, buddyAssistAny: true },
              competency: "c9_peds_pat",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "老顧順勢補看肩袖緣後低聲點頭：「外觀、呼吸、循環三項你抓得超準，我剛也看到袖口有不同時期的舊痕——這孩子絕對得送醫！」"
              },
              next: "c9_node3_refusal_witness"
            },
            partial_ok: {
              id: "c9_n2_vol_partial",
              label: "察覺幼童異常安靜，其餘小兒評估或袖緣線索由老顧現場補齊",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["peds_pat"],
              ppeNote: { peds_pat: "部分小兒巡檢線索由老顧現場補齊" },
              flags: { pedsPatDone: true, legalShortcut: true },
              mistake: "協助小兒巡檢漏看部分外觀、呼吸作功、循環或袖緣新舊痕跡（教科書 p.295–297）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "c9_toddler_quiet",
                activeSide: "left",
                text: "老顧迅速補查完幼童呼吸作功、微血管充填與袖緣淡痕：「還好你有警覺不能直接放人！三項三角加可疑痕跡全湊齊了，接下來看怎麼守住送醫！」"
              },
              next: "c9_node3_refusal_witness"
            },
            be_quiet_illusion: {
              id: "c9_n2_vol_be",
              label: "誤信幼童不哭就是想睡沒事，錯過早期休克警訊",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be1_quiet_illusion",
              mistake: "未能辨識幼童異常安靜軟癱與循環不良之小兒休克警訊（教科書 p.295–296）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 3：拒送拉鋸與公務第三人見證（高剛警員支援保護母子送醫）
    // -----------------------------------------------------------------------
    c9_node3_refusal_witness: {
      id: "c9_node3_refusal_witness",
      chapter: "節點 3：拒送拉鋸與公務見證",
      type: "choice",
      isCrisisNode: true,
      scene: "c9_quiet_livingroom",
      stageMood: "night",
      speaker: "relative",
      leftChar: "c9_refusal_relative",
      rightChar: "c9_pregnant_mother",
      activeSide: "left",
      dynamicText: {
        emt: "見你們不肯收隊，親屬語氣變得更硬，直接站到懷孕 32 週母親身前伸手要搶平板：「我都講了家務事我們自己處理！她是我家人，我替她跟小孩簽拒絕送醫！快給我簽完你們就可以交差了！」\n你清楚看見母親抱著 3 歲孩子的手在抖、嘴唇微張想開口卻畏縮地看向親屬，根本無法自由表態。此刻你怎麼處理？",
        volunteer: "親屬把聲音壓得又冷又硬、伸手朝老顧逼近要簽拒送單：「太太跟小孩都沒事，我代簽就好了，照你們規矩簽完就能結案不是嗎？」\n你站在門邊退路處，一眼看見懷孕 32 週的母親眼角含淚、手緊緊抱著異常安靜的幼童根本不敢在親屬面前說要送醫——你立刻低聲向老顧提出最關鍵的處置建議！"
      },
      roleChoices: {
        emt: [
          {
            id: "c9_n3_call_police_protect",
            label: "退留門口不硬奪，急呼高剛警員到場見證並保護送醫",
            stats: { safety: 16, control: 16, team: 14, stress: -4 },
            ppeOn: ["refusal_guard"],
            flags: { policeWitnessed: true },
            competency: "c9_refusal_witness",
            instructorHint: "正解（手冊 p.184, p.186, p.188, p.190）：告知後同意須具自願性且無脅迫；幼童已有危急徵象併疑兒虐，絕不可讓親屬草率代簽，應立即請轄區員警（公務性第三人）到場戒護見證並保護母子送醫。",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c9_pregnant_mother",
              activeSide: "left",
              text: "你退回門口暢通處冷靜說明幼童休克風險，同步透過無線電請求轄區警力到場協助！兩分鐘後高剛警員快步進門沉穩隔開親屬：「先生請退到客廳另一側配合，我來見證與釐清。」\n親屬氣焰頓消。少了壓迫後，32 週孕母終於含淚點頭輕聲說：「拜託……請帶我跟弟弟去醫院……」兩人穩穩護送母子進到後艙，高剛同步協助通報兒少與家暴保護窗口！"
            },
            next: "c9_node4_preg_cabin"
          },
          {
            id: "c9_n3_let_sign_be",
            label: "依規矩讓親屬代簽拒送並記聯絡電話，避免起肢體衝突",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c9_be3_unwitnessed_blank",
            mistake: "面對危急幼童、疑兒虐與受壓迫孕母，未確認自願性且無公務第三人見證即草率放行親屬代簽拒送（手冊 p.184, p.186, p.188）。",
            instructorHint: "致命紅線（BE-3）：母親意識清楚卻顯受脅迫、幼童具危急徵象併疑兒虐，絕不可草率讓親屬代簽拒送走人！"
          },
          {
            id: "c9_n3_pull_mother_alone",
            label: "不等員警支援，直接跟郝衝硬把母子拉出客廳帶上車",
            stats: { safety: -12, control: -8, team: -4, stress: 12 },
            ppeOn: ["refusal_guard"],
            ppeNote: { refusal_guard: "險無警力強行帶離釀衝突，由老顧急呼高剛警員接手戒護" },
            flags: { policeWitnessed: true, legalShortcut: true },
            mistake: "救護人員不具司法強制力，於高張力拒絕送醫現場未請員警到場戒護即強行拉扯，極易釀成暴力攻擊與母嬰跌傷（手冊 p.184, p.190）。",
            instructorHint: "錯誤（手冊 p.184, p.190）：強行拉人不僅無執法權且危及孕母與幼童安全，必先請轄區員警到場戒護見證。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "police_tense",
              activeSide: "left",
              text: "老顧立刻把你拉回門口，無線電急呼高剛警員到場：「我們沒有強制力，硬拉會讓孕婦跟小孩摔傷！」待高剛進門穩穩隔開親屬，母親才敢紅著眼點頭上車，母子總算安全離開客廳。"
            },
            next: "c9_node4_preg_cabin"
          }
        ],
        volunteer: [
          {
            id: "c9_n3_vol_call_police",
            label: "守好門口退路，低聲請老顧呼叫高剛警員見證保護母子",
            stats: { safety: 16, control: 16, team: 16, stress: -4 },
            ppeOn: ["refusal_guard"],
            flags: { policeWitnessed: true },
            competency: "c9_refusal_witness",
            instructorHint: "正解（手冊 p.184, p.186, p.188）：協勤守住門扇退路並即時提醒啟動警員公務見證，既保護全組安全也讓受脅迫母親能安心同意就醫。",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c9_pregnant_mother",
              activeSide: "left",
              text: "老顧讚許看了你一眼，立刻切無線電請轄區高剛警員到場！兩分鐘後高剛跨進客廳穩穩隔開親屬，受驚的母親終於敢含淚點頭：「謝謝你們……請快帶弟弟去醫院！」你和老顧小心護送母子進救護車後艙。"
            },
            next: "c9_node4_preg_cabin"
          },
          {
            id: "c9_n3_vol_let_sign_be",
            label: "看對方是家屬又堅持代簽，提醒老顧照簽結案別惹麻煩",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c9_be3_unwitnessed_blank",
            mistake: "未考量母親非出於自願且幼童危急併疑兒虐，竟建議草率代簽拒送結案（手冊 p.184, p.186, p.188）。",
            instructorHint: "致命紅線（BE-3）：危急幼童與受脅迫孕母絕不可無員警見證草率代簽拒送。"
          },
          {
            id: "c9_n3_vol_step_between",
            label: "自己上前伸手擋在親屬跟孕母中間，喊著要直接帶走母子",
            stats: { safety: -12, control: -8, team: -4, stress: 12 },
            ppeOn: ["refusal_guard"],
            ppeNote: { refusal_guard: "險無警力介入衝突，經老顧拉退並請高剛到場戒護" },
            flags: { policeWitnessed: true, legalShortcut: true },
            mistake: "協勤在無警力支援下貿然與情緒激動家屬肢體對峙，極易造成自身與孕母受傷（手冊 p.184, p.190）。",
            instructorHint: "錯誤：協勤嚴禁以肉身擋在衝突中間，應守住門口退路並由警員到場戒護。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "police_tense",
              activeSide: "left",
              text: "老顧一把將你拉回門邊安全處，立刻無線電請高剛警員到場隔開親屬：「熱心很好，但絕對別拿自己去擋衝突！讓高剛來見證戒護最安全。」隨後順利護送母子進到後艙。"
            },
            next: "c9_node4_preg_cabin"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 4：【實景互動 2】後艙 32 週孕母左側臥、幼童墊肩與隱私遮蔽（checklist + 雙向連動 + 前後換圖）
    // -----------------------------------------------------------------------
    c9_node4_preg_cabin: {
      id: "c9_node4_preg_cabin",
      chapter: "節點 4：孕母左側臥與隱私防線",
      type: "sequence_bench",
      scene: "c9_preg_pose_before",
      stageMood: "night",
      speaker: "mother",
      leftChar: "c9_pregnant_mother",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "進到救護車後艙（擔架頭朝前艙、腳朝尾門），懷孕 32 週的母親平躺上擔架不到一分鐘突然臉色慘白、喘著氣喊「眼前發黑好暈」，左側監視器血壓猛掉到【84/52 mmHg】！\n同時剛放上安全座椅／軟墊的 3 歲幼童因為頭大、仰躺時下巴垂向胸口呼吸聲音變重；右側透明車窗外竟然還有兩名圍觀鄰居舉著手機貼窗偷拍！點擊畫面各部位與器材立即處置！",
        volunteer: "進到後艙後，懷孕 32 週的母親一平躺就頭暈冒冷汗、監視器血壓掉到【84/52 mmHg】，3 歲幼童仰躺著下巴壓向胸口，右側車窗外還有鄰居拿手機貼著玻璃錄影！\n老顧一邊準備小兒氧氣與通報急診一邊授權交代：「{{playerName}}，我授權你立刻協助處理孕母姿勢、幼童頭肩擺位跟車窗隱私——點畫面上的部位或毛毯窗簾直接做！」"
      },
      sequenceBench: {
        mode: "checklist",
        sceneKey: "c9_preg_pose_before",
        afterSceneKey: "c9_preg_pose_after",
        sceneAlt: "救護車後艙平躺 32 週低血壓孕母、仰躺 3 歲幼童與未拉閉車窗實景操作台",
        bannerTitle: "後艙母嬰擺位與隱私防線：點擊孕母、幼童、毛毯與車窗完成處置",
        howToLineByRole: {
          emt: "操作方式：點擊圖片上的孕母、毛毯、幼童或車窗（不限先後順序）→ 從下方選處置 → 完成後按右上送出",
          volunteer: "操作方式：獲老顧授權，點擊孕母、毛毯、幼童或車窗（不限順序）→ 下方選處置 → 完成後按右上送出"
        },
        submitBtnLabel: "完成後艙母嬰處置・發車送醫 →",
        defaultNoteByRole: {
          emt: "點擊畫面中平躺的 32 週孕母／毛毯、幼童頭肩部、右側車窗與左側監視器檢視並處置（不限順序）。",
          volunteer: "在老顧授權下，點擊孕母／毛毯、幼童頭肩與右側車窗完成保護處置（不限順序）。"
        },
        missNote: "這處車壁無須調整，試著點擊擔架上的 32 週孕母、捲折毛毯、幼童頭肩部、右側車窗或左側監視器。",
        requiredStepKeys: ["preg_left_tilt", "peds_shoulder_roll", "privacy_curtain"],
        hotspots: [
          {
            id: "c9_hs_preg_body",
            title: "平躺之 32 週孕母（右側腰背與低血壓）",
            shortTitle: "32 週孕母",
            sharedGroup: "preg_tilt",
            isKeyObject: true,
            exclusiveAction: true,
            x: 36, y: 38, w: 21, h: 34,
            doneTag: "已採左側臥",
            observeNote: "懷孕 32 週（子宮底已高於臍部）完全平躺時，子宮直接壓迫下腔靜脈致回心血量銳減，血壓掉至 84/52 mmHg 併眼前發黑！",
            actions: [
              {
                id: "c9_act_left_tilt",
                stepKey: "preg_left_tilt",
                shortLabel: "改採左側躺姿勢（右側墊高 10–15 cm）",
                label: "協助改採左側躺並墊高右背 10–15 公分",
                feedback: "將孕母平穩調整為左側躺、右側腰背以捲折毛毯墊高約 10–15 公分——解除下腔靜脈壓迫後，血壓迅速回升至 112/70 mmHg，頭暈明顯改善！",
                instructorHint: "正解（教科書 p.299）：懷孕 ≥20 週孕婦有休克徵候採左側躺後送（或右側墊高 10–15 cm）解除下腔靜脈壓迫。"
              },
              {
                id: "c9_act_keep_supine_be",
                stepKey: "keep_supine_trap",
                shortLabel: "維持平躺墊高雙腳觀察",
                label: "維持完全平躺僅墊高雙腿，等急診再調整姿勢",
                isFatal: true,
                fatalBeId: "c9_be2_supine_hypotension",
                feedback: "持續讓 32 週孕母完全平躺，子宮繼續死壓下腔靜脈，血壓一路下探……",
                instructorHint: "致命紅線（BE-2｜教科書 p.299）：懷孕 ≥20 週低血壓不可只平躺抬腿，必須左側臥解除腔靜脈壓迫！"
              },
              {
                id: "c9_act_right_tilt",
                stepKey: "right_tilt_trap",
                shortLabel: "往右側躺休息",
                label: "配合車廂操作空間，請孕母改往右側躺休息",
                isTrap: true,
                trapKey: "wrong_side_tilt",
                feedback: "下腔靜脈位於脊椎偏右側，右側躺反而持續受子宮壓迫、血壓毫無起色！",
                instructorHint: "錯誤（教科書 p.299）：下腔靜脈偏右側，必採『左側躺』才可有效解除壓迫。"
              }
            ]
          },
          {
            id: "c9_hs_blanket_pad",
            title: "長椅支撐枕墊（供孕母右側墊高）",
            shortTitle: "右背支撐枕",
            sharedGroup: "preg_tilt",
            isKeyObject: true,
            exclusiveAction: true,
            x: 80, y: 56, w: 12, h: 25,
            pillPos: "above",
            doneTag: "已墊右背左側臥",
            observeNote: "右側長椅上的乾淨支撐枕墊——可用來協助懷孕 32 週低血壓孕母墊高右側腰背約 10–15 公分採左側躺姿勢！",
            actions: [
              {
                id: "c9_act_pad_left_tilt",
                stepKey: "preg_left_tilt",
                shortLabel: "改採左側躺姿勢（右側墊高 10–15 cm）",
                label: "協助改採左側躺並墊高右背 10–15 公分",
                feedback: "拿起捲折毛毯穩穩墊在孕母右側腰背約 10–15 公分形成左側臥，下腔靜脈解除壓迫、血壓回穩至 112/70 mmHg！",
                instructorHint: "正解（教科書 p.299）：懷孕 ≥20 週孕婦休克徵候採左側躺／右側墊高 10–15 cm。"
              },
              {
                id: "c9_act_pad_supine_be",
                stepKey: "keep_supine_trap",
                shortLabel: "只墊雙腿仍維持平躺",
                label: "只把毛毯墊在雙腿下仍維持平躺，等急診處理",
                isFatal: true,
                fatalBeId: "c9_be2_supine_hypotension",
                feedback: "未採左側躺解除下腔靜脈壓迫，孕母血壓仍持續下滑……",
                instructorHint: "致命紅線（BE-2｜教科書 p.299）：必採左側躺解除腔靜脈壓迫。"
              }
            ]
          },
          {
            id: "c9_hs_peds_airway",
            title: "摺疊白毛巾（身旁 3 歲幼童頭肩氣道）",
            shortTitle: "幼童墊肩毛巾",
            isKeyObject: true,
            exclusiveAction: true,
            x: 68, y: 63, w: 12, h: 16,
            doneTag: "肩墊毛巾嗅吸",
            observeNote: "身旁小兒固定區內的 3 歲幼童頭部比例較成人大，直接仰躺時後腦勺會把頸部往前頂折壓迫呼吸道！拿起這條摺疊白毛巾決定要墊在哪裡：",
            actions: [
              {
                id: "c9_act_shoulder_pad",
                stepKey: "peds_shoulder_roll",
                shortLabel: "幼童肩下墊毛巾成嗅吸姿勢＋給氧",
                label: "在幼童肩下墊摺疊毛巾成嗅吸姿勢並給氧保暖",
                feedback: "摺疊薄毛巾墊在肩膀下方後，頭頸自然微仰拉直成嗅吸姿勢，幼童呼吸聲立刻轉順且血氧回升！",
                instructorHint: "正解（教科書 p.294 圖 9-1-1/9-1-2）：兒童頭部比例大，仰躺須在『肩下』墊毛巾形成呼吸道暢通的嗅吸姿勢。"
              },
              {
                id: "c9_act_head_pillow",
                stepKey: "peds_head_pillow_trap",
                shortLabel: "在幼童後腦墊高大枕頭",
                label: "在幼童後腦勺底下塞顆厚枕頭讓頭墊高",
                isTrap: true,
                trapKey: "bad_peds_airway",
                feedback: "後腦墊厚枕頭會讓幼兒下巴更貼近胸口，反而加重呼吸道折曲阻塞！",
                instructorHint: "錯誤（教科書 p.294）：幼兒頭大是墊『肩膀下方』，絕不是在後腦勺再加高枕頭。"
              }
            ]
          },
          {
            id: "c9_hs_window_privacy",
            title: "右側透明車窗（窗外鄰居舉手機拍攝）",
            shortTitle: "車窗與窗簾",
            isKeyObject: true,
            exclusiveAction: true,
            x: 85, y: 12, w: 14, h: 38,
            doneTag: "隱私遮蔽完成",
            observeNote: "車窗簾尚未拉上，外頭兩名圍觀住戶正拿手機貼近玻璃拍攝受驚的孕母與衣袖有痕的幼童！",
            actions: [
              {
                id: "c9_act_curtain_close",
                stepKey: "privacy_curtain",
                shortLabel: "拉閉窗簾遮蔽並請外圍員警勸阻拍攝",
                label: "立即拉上車窗簾遮蔽母子，請員警勸阻拍攝",
                feedback: "深色遮光窗簾俐落拉上，高剛警員同步在車外勸離舉手機的圍觀者——受驚的母親眼神明顯安定了許多！",
                instructorHint: "正解（手冊 p.188, p.190）：落實隱私保護四原則（遮蔽物、避免暴露、注意周遭與勸阻拍攝），並守《刑法》第 315 條之 1 防竊錄精神。"
              },
              {
                id: "c9_act_ignore_phone",
                stepKey: "privacy_skip_trap",
                shortLabel: "先不管窗外拍的人趕快開車就好",
                label: "救人要緊不管窗外拿手機的人，直接發車就好",
                isTrap: true,
                trapKey: "missed_privacy",
                feedback: "未拉窗簾遮蔽讓受驚母子與兒虐個案面容被拍進路人手機，造成嚴重二次傷害與隱私外洩風險。",
                instructorHint: "錯誤（手冊 p.188, p.190）：保護病人隱私與尊嚴是法定義務，拉窗簾只需兩秒。"
              }
            ]
          },
          {
            id: "c9_hs_monitor_bp",
            title: "左側生理監視器（孕母血壓讀數）",
            shortTitle: "生理監視器",
            isKeyObject: false,
            x: 24, y: 36, w: 11, h: 16,
            doneTag: "BP 84/52 警訊",
            observeNote: "孕母平躺後收縮壓已由 110 驟降至 84/52 mmHg、心跳加快至 116 次／分——高度典型懷孕後期仰臥低血壓症候群！",
            actions: []
          }
        ],
        evaluate: function (res, ctx) {
          const steps = (res && res.steps) || [];
          const keys = (res && res.stepKeys) || [];
          const teamVal = (ctx && ctx.team) || 0;
          if (steps.some((s) => s.isFatal)) return "be_supine";
          const hasTilt = keys.includes("preg_left_tilt");
          const hasPeds = keys.includes("peds_shoulder_roll");
          const hasPriv = keys.includes("privacy_curtain");
          const hasTrap = steps.some((s) => s.isTrap);
          if (!hasTilt) return "be_supine";
          if (hasTilt && hasPeds && hasPriv && !hasTrap) return "perfect";
          if (hasTilt && hasPeds && !hasTrap && teamVal >= 65) return "buddy_assist_priv";
          return "partial_ok";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c9_n4_perfect",
              label: "落實 32 週孕母左側臥、幼童肩下墊毛巾嗅吸與拉簾遮蔽防偷拍",
              stats: { safety: 16, control: 16, team: 12, stress: -4 },
              ppeOn: ["preg_privacy"],
              flags: { pregTiltSafe: true },
              competency: "c9_preg_privacy",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_smile",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "左側臥墊高右背後不到一分鐘，孕母血壓穩穩拉回 112/70、臉色回紅；幼童肩下墊妥薄毛巾呼吸轉順，深色窗簾也把所有窺探鏡頭隔在車外。\n老顧點點頭：「漂亮！我同步已經提前通報急診兒科、婦產科跟社工窗口——郝衝，穩穩發車！」"
              },
              next: "c9_node5_wheel"
            },
            buddy_assist_priv: {
              id: "c9_n4_buddy",
              label: "完成孕母左側臥與幼童墊肩氣道，高默契下老顧順手拉閉車窗簾阻擋偷拍",
              stats: { safety: 12, control: 12, team: 12, stress: 0 },
              ppeOn: ["preg_privacy"],
              ppeNote: { preg_privacy: "完成左側臥與幼童墊肩，高默契下老顧補拉隱私窗簾" },
              flags: { pregTiltSafe: true, buddyAssistPreg: true, buddyAssistAny: true },
              competency: "c9_preg_privacy",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_calm",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "老顧見你把孕母左側臥跟幼童墊肩顧得滴水不漏，順手一把拉上右側遮光簾對車外高剛比個手勢：「默契補位！隱私簾幫你拉上了，血壓也回穩，出發送急診！」"
              },
              next: "c9_node5_wheel"
            },
            partial_ok: {
              id: "c9_n4_partial",
              label: "完成孕母左側臥，但幼童墊肩嗅吸或拉簾隱私細節由老顧現場補上",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["preg_privacy"],
              ppeNote: { preg_privacy: "左側臥完成，幼童墊肩或拉簾隱私由老顧補齊" },
              flags: { pregTiltSafe: true, legalShortcut: true },
              mistake: "後艙處置漏掉幼童肩下墊毛巾嗅吸姿勢或未拉上車窗簾防範路人偷拍（教科書 p.294；手冊 p.188）。",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "老顧迅速補墊幼童肩下毛巾並拉閉遮光簾：「還好孕母左側臥有救回血壓！記得幼兒頭大是墊肩下、兒虐跟孕婦隱私更要馬上拉簾遮好。發車！」"
              },
              next: "c9_node5_wheel"
            },
            be_supine: {
              id: "c9_n4_be",
              label: "讓 32 週低血壓孕母持續平躺致仰臥低血壓休克惡化",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be2_supine_hypotension",
              mistake: "未將懷孕 32 週低血壓孕母改採左側躺（右側墊高 10–15 cm）解除下腔靜脈壓迫（教科書 p.299）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c9_n4_vol_perfect",
              label: "獲老顧授權完整協助孕母左側臥、幼童肩下墊毛巾與拉簾遮蔽隱私",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["preg_privacy"],
              flags: { pregTiltSafe: true },
              competency: "c9_preg_privacy",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_smile",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "在老顧指導下，你俐落用捲折毛毯替孕母墊高右背成左側臥、替幼童肩下墊毛巾並拉上遮光簾。孕母握著你的手輕聲說了句謝謝，血壓穩穩回升至 112/70！老顧點頭：「這三個細節守得太好了，出發！」"
              },
              next: "c9_node5_wheel"
            },
            buddy_assist_priv: {
              id: "c9_n4_vol_buddy",
              label: "授權協助完成左側臥與幼童墊肩，高默契下老顧順手拉閉車窗簾",
              stats: { safety: 12, control: 12, team: 14, stress: 0 },
              ppeOn: ["preg_privacy"],
              ppeNote: { preg_privacy: "完成左側臥與幼童墊肩，老顧順手補拉隱私窗簾" },
              flags: { pregTiltSafe: true, buddyAssistPreg: true, buddyAssistAny: true },
              competency: "c9_preg_privacy",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_calm",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "老顧順手拉上窗簾笑說：「默契補位！孕母左側臥跟幼童墊肩你都顧到位了，窗外也請高剛擋好了，發車送醫！」"
              },
              next: "c9_node5_wheel"
            },
            partial_ok: {
              id: "c9_n4_vol_partial",
              label: "協助完成左側臥，幼童墊肩或隱私窗簾由老顧補齊",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["preg_privacy"],
              ppeNote: { preg_privacy: "左側臥完成，幼童墊肩或拉簾由老顧補上" },
              flags: { pregTiltSafe: true, legalShortcut: true },
              mistake: "漏掉幼童肩下墊毛巾嗅吸姿勢或拉簾隱私保護（教科書 p.294；手冊 p.188）。",
              response: {
                speaker: "senior",
                scene: "c9_preg_pose_after",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "c9_pregnant_mother",
                activeSide: "left",
                text: "老顧補上幼童肩墊毛巾並拉起窗簾：「左側臥救回血壓很關鍵！下回順手把幼童墊肩跟窗簾一起收齊就滿分了，出發！」"
              },
              next: "c9_node5_wheel"
            },
            be_supine: {
              id: "c9_n4_vol_be",
              label: "未協助 32 週低血壓孕母採左側臥致休克惡化",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be2_supine_hypotension",
              mistake: "未將懷孕 32 週低血壓孕母調整為左側躺解除下腔靜脈壓迫（教科書 p.299）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 5：R1 現代 119 手持無線電 4 頻道途中突發（零劇透）
    // -----------------------------------------------------------------------
    c9_node5_wheel: {
      id: "c9_node5_wheel",
      chapter: "節點 5：119 途中母嬰無線電突發",
      type: "wheel",
      scene: "c9_preg_pose_after",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "c9_pregnant_mother",
      activeSide: "none",
      text: "救護車平穩駛離住宅區巷道，孕母血壓維持 112/70、3 歲幼童戴著小兒氧氣面罩暫時穩住。就在後送往責任醫院途中，後艙儀器與 119 無線電突然跳出插播……\n點擊掃描鎖定本趟突發狀況！"
    },

    // --- 突發甲：3 歲幼童收縮壓下限（70 + 3×2 = 76 mmHg）---
    c9_eventA_intro: {
      id: "c9_eventA_intro",
      chapter: "突發甲：血壓下限",
      type: "choice",
      isCrisisNode: true,
      scene: "c9_preg_pose_after",
      stageMood: "night",
      speaker: "partner",
      leftChar: "partner_eager",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "後艙小兒壓脈帶跳出 3 歲幼童收縮壓【72 mmHg】、心跳 146 次／分！前隔板旁的郝衝探頭看了一眼說：「三歲小孩血壓本來就比大人低很多吧？七十幾應該還在正常範圍，我們先觀察就好？」",
      choices: [
        {
          id: "c9_evA_good",
          label: "示警 3 歲最低血壓 76，72 已屬休克速通報處置",
          stats: { safety: 14, control: 14, team: 10, stress: -4 },
          instructorHint: "正解（教科書 p.294 表 9-2, p.296）：1–10 歲兒童最低收縮壓為 70 + 年齡 × 2；3 歲下限 76 mmHg，實測 72 已達低血壓休克，應提前預警急診並依評估建立處置（休克 N/S 10–20 mL/kg）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧立刻點頭：「沒錯！一到十歲最低收縮壓是七十加年齡乘二，三歲底線是七十六——七十二已經掉進失代償休克了！我馬上聽肺音確認無濕囉音準備輸液，並加急通報急診兒科急救室！」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evA_wait",
          label: "認同幼兒血壓偏低很常見，等進急診再請護理師重測",
          stats: { safety: -12, control: -12, team: -2, stress: 10 },
          flags: { legalShortcut: true },
          mistake: "誤判 3 歲幼童收縮壓 72 mmHg 為正常（3 歲下限為 70 + 3×2 ＝ 76 mmHg），延誤辨識低血壓性休克（教科書 p.294, p.296）。",
          instructorHint: "錯誤（教科書 p.294）：兒童血壓一旦掉破 70 + 年齡×2 即已失去代償，病情惡化極快。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧立刻糾正：「三歲最低收縮壓是七十加三乘二等於七十六！七十二已經是低血壓休克了，小朋友一失代償很快會掉心跳，馬上加急通報急診備好小兒急救！」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evA_flat_60",
          label: "記成兒童只要收縮壓高於 60 就算穩定，先繼續給氧",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { legalShortcut: true },
          mistake: "將足月新生兒收縮壓下限（60 mmHg）誤套用於 3 歲幼童（應為 70 + 3×2 ＝ 76 mmHg）（教科書 p.294 表 9-2）。",
          instructorHint: "錯誤（教科書 p.294 表 9-2）：60 mmHg 是足月新生兒下限，嬰兒為 70，1–10 歲兒童為 70 + 年齡×2。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧搖頭提醒：「六十是足月新生兒的底線！三歲要算七十加年齡乘二等於七十六，現在七十二已經偏低休克，立刻通報急診預備小兒輸液跟急救！」"
          },
          next: "c9_node6_isbar"
        }
      ]
    },

    // --- 突發乙：急診外直播手機與業務保密（手冊 p.188, p.190）---
    c9_eventB_intro: {
      id: "c9_eventB_intro",
      chapter: "突發乙：急診外鏡頭",
      type: "choice",
      isCrisisNode: true,
      scene: "c9_preg_pose_after",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "c9_pregnant_mother",
      rightChar: "senior_serious",
      activeSide: "none",
      text: "車剛停進急診車道拉開尾門，一名路邊自稱熱心直播主的男子舉著開著補光燈的手機快步貼過來拍擔架，大聲追問：「請問是不是剛才巷子裡那家家暴兒虐案？小朋友傷在哪裡、住幾號啊？」",
      choices: [
        {
          id: "c9_evB_good",
          label: "以被單遮護母子勸阻拍攝，婉拒透露任何個資病情",
          stats: { safety: 14, control: 14, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.188, p.190）：立即保護母子隱私勸阻拍攝並請急診保全協助，嚴守《緊急醫療救護法》第 35 條保密義務（無故洩漏依第 45 條處 1–5 萬元罰鍰）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c9_pregnant_mother",
            activeSide: "left",
            text: "你立刻拉起遮蔽被單擋住鏡頭、語氣堅定請對方退後：「先生這裡是醫療通道請勿拍攝，依法我們不能透露任何病人資訊！」急診保全隨即上前將人帶離，母親在被單下小聲吐了口氣。"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evB_hint_case",
          label: "提醒對方別拍正臉，但順口回一句確有兒虐已通報警",
          stats: { safety: -12, control: -14, team: -4, stress: 12 },
          flags: { legalShortcut: true },
          mistake: "向無關第三人透露因勤務知悉之疑似兒虐案情，違反《緊急醫療救護法》第 35 條保密義務（依同法第 45 條可處 1–5 萬元罰鍰）（手冊 p.188）。",
          instructorHint: "錯誤（手冊 p.188）：救護人員因業務知悉之秘密不得無故洩漏，連口頭證實案情都不行！",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c9_pregnant_mother",
            activeSide: "left",
            text: "老顧立刻伸手攔住話頭並示意保全勸離直播主：「任何案情都一個字不能往外講！依緊急醫療救護法第三十五條，洩漏業務秘密會挨罰一到五萬，還會害受暴家庭曝光！」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evB_grab_phone",
          label: "氣不過對方偷拍弱勢母子，伸手拍落手機要求刪影片",
          stats: { safety: -10, control: -10, team: -4, stress: 12 },
          flags: { legalShortcut: true },
          mistake: "直接拍落或強奪路人手機易衍生毀損與強制罪爭議且延誤推床進急診；應遮護病人、明確勸阻並由急診保全／警方處理（手冊 p.188, p.190）。",
          instructorHint: "錯誤：保護隱私要靠『遮蔽病人＋口頭勸阻＋保全／警方介入』，不可私自搶奪或打落對方手機。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧一把拉住你的手腕、轉身拉起被單遮護母子請急診保全接手勸離：「別碰他手機！把人遮好推進去、交給保全跟警察處理，別為了這種人讓自己背毀損官司！」"
          },
          next: "c9_node6_isbar"
        }
      ]
    },

    // --- 突發丙：兒童脈搏 <60 併休克啟動壓胸（教科書 p.294, p.296）---
    c9_eventC_intro: {
      id: "c9_eventC_intro",
      chapter: "突發丙：脈搏驟降",
      type: "choice",
      isCrisisNode: true,
      scene: "c9_preg_pose_after",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "c9_toddler_quiet",
      rightChar: "senior_serious",
      activeSide: "none",
      text: "進急診前兩分鐘，3 歲幼童嘴唇突然轉暗、呼吸變得微弱淺慢！你們立刻以小兒袋瓣罩甦醒球接純氧給予正壓通氣，但重測脈搏竟掉到每分鐘【54 下】且合併明顯休克灌流不良——",
      choices: [
        {
          id: "c9_evC_good",
          label: "識破給氧後脈搏仍低於 60，立即壓胸按 15:2 急救",
          stats: { safety: 14, control: 16, team: 12, stress: -2 },
          instructorHint: "正解（教科書 p.294, p.296）：兒童心輸出量高度仰賴心跳速度，給氧通氣後若脈搏仍 <60 次／分且合併休克徵候，須立即啟動壓胸（雙人急救 15:2）。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c9_toddler_quiet",
            activeSide: "left",
            text: "你立刻喊出節奏啟動兒童壓胸（雙人 15:2）並急呼急診門口待命！不到一分鐘幼童脈搏回彈上 92 次／分、唇色轉紅。老顧吐了口大氣：「小朋友心輸出量全靠心跳，低於六十合併休克立刻壓胸，這下救命了！」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evC_o2_only",
          label: "見還有微弱脈搏先不壓胸，持續單純擠甦醒球撐進院",
          stats: { safety: -14, control: -14, team: -2, stress: 12 },
          flags: { legalShortcut: true },
          mistake: "誤以成人有脈搏就不壓胸之概念套用於兒童；兒童給氧後脈搏仍 <60 次／分合併休克徵候須立即壓胸（教科書 p.294, p.296）。",
          instructorHint: "錯誤（教科書 p.294, p.296）：兒童不是縮小的成人，有脈搏但 <60 併休克就是壓胸適應症！",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c9_toddler_quiet",
            activeSide: "left",
            text: "老顧立刻喊停並接手壓胸：「小朋友不是縮小的成人！給氧後脈搏還小於六十又休克，要立刻啟動雙人十五比二壓胸，不能等到沒心跳才壓！」很快穩住循環進急診。"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evC_adult_ratio",
          label: "立即壓胸並照成人習慣壓 30 下吹 2 口氣搶時間",
          stats: { safety: -6, control: -8, team: 0, stress: 6 },
          flags: { legalShortcut: true },
          mistake: "雙人兒童急救壓胸吹氣比為 15:2（非成人 30:2），因兒童多屬缺氧性心搏過緩需更高比例通氣（教科書 p.294 表 9-1）。",
          instructorHint: "次級失誤（教科書 p.294）：雙人兒童 CPR 壓胸吹氣比為 15:2（新生兒 3:1）。",
          response: {
            speaker: "senior",
            leftChar: "senior_calm",
            rightChar: "c9_toddler_quiet",
            activeSide: "left",
            text: "老顧跟著接上吹氣同步提醒：「有立刻壓胸很棒！不過我們雙人救小朋友要改成十五比二，多給氣循環回來更快！」隨即順利把脈搏拉回 90 以上。"
          },
          next: "c9_node6_isbar"
        }
      ]
    },

    // --- 突發丁：友車急產確認（未見胎頭露出先儘速送醫｜教科書 p.298–299）---
    c9_eventD_intro: {
      id: "c9_eventD_intro",
      chapter: "突發丁：未露胎頭",
      type: "choice",
      isCrisisNode: true,
      scene: "c9_preg_pose_after",
      stageMood: "night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      text: "無線電插進同轄區另一台救護車的急詢：「三車問一下！我們這邊一名 38 週二胎孕婦陣痛間隔縮到 3 分鐘，剛確認還沒破水、也完全還沒看到胎頭露出，離醫院車程六分鐘——我們該現場拆生產包等接生還是直接送？」",
      choices: [
        {
          id: "c9_evD_good",
          label: "回報未露胎頭應立即儘速送醫，勿強留現場等接生",
          stats: { safety: 12, control: 14, team: 10, stress: -2 },
          instructorHint: "正解（教科書 p.298–299 圖 9-4）：陣痛 <5 分鐘須警覺即將分娩，但未見胎頭露出前應儘速送往醫院產房，同時備妥生產包以防途中突變。",
          response: {
            speaker: "dispatch",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "友車迅速覆誦：「收到！未見胎頭露出立刻平穩急送、備好生產包並先通報產房！」老顧比個讚：「流程記得超熟——看到胎頭露出才現場接生，沒露前趕快送進有產科團隊的醫院最安全。」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evD_stay_deliver",
          label: "陣痛已小於 5 分鐘怕半路生，建議先留現場拆包等生",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { legalShortcut: true },
          mistake: "未見胎頭露出即強留於非產科環境等待接生，延誤抵達醫療院所處理產科併發症之時機（教科書 p.298–299 圖 9-4）。",
          instructorHint: "錯誤（教科書 p.299 圖 9-4）：急產評估確認『無胎頭露出』即應儘速送醫。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻補麥更正：「三車更正！還沒看到胎頭露出就趕快送醫院產房，路上把生產包放手邊預備就好，別自己卡在非產科環境硬等！」"
          },
          next: "c9_node6_isbar"
        },
        {
          id: "c9_evD_hold_legs",
          label: "請孕婦雙腿併緊忍住別用力，一路撐到進產房再放鬆",
          stats: { safety: -12, control: -12, team: -2, stress: 10 },
          flags: { legalShortcut: true },
          mistake: "要求產婦強行夾腿或用力阻止胎兒產出會導致嚴重胎兒缺氧與產道傷害（教科書 p.299）。",
          instructorHint: "錯誤（教科書 p.299）：絕不可用力阻止胎兒產出，未露胎頭時應平穩儘速送醫並指導哈氣深呼吸。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧急忙切麥修正：「千萬別叫產婦夾腿硬憋！未露胎頭先穩穩快送醫院、教她哈氣深呼吸，真露頭就順勢保護接生絕不能硬擋！」"
          },
          next: "c9_node6_isbar"
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 節點 6：急診特殊個案 ISBAR 交班（隱藏字母防猜題）
    // -----------------------------------------------------------------------
    c9_node6_isbar: {
      id: "c9_node6_isbar",
      chapter: "節點 6：急診特殊個案 ISBAR 交班",
      type: "isbar_order",
      scene: "c4_er_triage_counter",
      stageMood: "er",
      speaker: "doctor",
      leftChar: "c2_er_doctor",
      rightChar: "senior_calm",
      activeSide: "left",
      dynamicText: {
        emt: "救護車平穩抵達責任醫院急診室！早一步收到預警的急診醫師、兒科護理師與社工窗口已於獨立診間外待命（避免大廳曝光隱私）。檢傷醫師迎上前：「辛苦了，請依序客觀交班母子狀況、處置變化與特殊個案保護重點！」",
        volunteer: "急診醫師與社工已在隱密診間外迎候母子。老顧把交班要點遞給你確認：「{{playerName}}，這趟從客廳到後艙你盯得最細，把五段交班順序排乾淨，我們用最客觀的語氣報給醫師與社工！」"
      },
      isbarConfig: {
        promptTitle: "依序點選 5 段交班內容，客觀交付母子傷情與保護線索（零字母提示）",
        segments: [
          {
            id: "seg_i",
            stepLabel: "自我介紹與母子身分（I）",
            text: "醫師您好，我是本轄區救護車組{{playerName}}，送來一位 3 歲男童與懷孕 32 週母親；",
            instructorHint: "I（Introduction）：報明出勤身分與母子基本資料（手冊 p.91；教科書 p.351）。"
          },
          {
            id: "seg_s",
            stepLabel: "主要急症與現場情境（S）",
            text: "晚間住宅通報稱幼童摔落且母親頭暈，現場見幼童異常安靜軟癱、鼻翼煽動併末梢蒼白，母親上車平躺一度血壓驟降；",
            instructorHint: "S（Situation）：交代通報主訴與母子核心危急徵象（手冊 p.91）。"
          },
          {
            id: "seg_b",
            stepLabel: "客觀現場觀察與背景（B）",
            text: "現場親屬口述單次剛跌落並曾要求代簽拒送，經轄區警員到場見證後母親同意就醫；客觀見幼童肩袖緣有淡紫與泛黃不同時期痕跡，與單次跌落說詞不符；",
            instructorHint: "B（Background）：客觀陳述見證經緯與不符說詞之新舊期痕跡，避免主觀定罪字眼（手冊 p.186–187；教科書 p.297）。"
          },
          {
            id: "seg_a",
            stepLabel: "已執行處置與反應趨勢（A）",
            text: "已替 32 週母親改採左側躺（右背墊高 10–15 公分）使血壓自 84/52 回升至 112/70，幼童肩下墊毛巾嗅吸給氧並監測生命徵象，且全程拉簾維護隱私；",
            instructorHint: "A（Assessment）：清楚報明擺位前後血壓趨勢與幼童氣道循環處置（教科書 p.294, p.299）。"
          },
          {
            id: "seg_r",
            stepLabel: "接手建議與保護通報（R）",
            text: "建議優先安排小兒休克與頭部外傷評估、婦產科胎心音追蹤，並請院方同步銜接社政與 113 兒少家暴保護通報機制。",
            instructorHint: "R（Recommendation）：提出兒科、產科評估與社政保護交接建議（手冊 p.185–186；教科書 p.297）。"
          }
        ],
        correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
        onSuccess: {
          stats: { safety: 10, control: 12, team: 12, stress: -4 },
          flags: { specialIsbarSharp: true },
          competency: "c9_special_isbar",
          response: {
            speaker: "doctor",
            leftChar: "c2_er_doctor",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "你沉穩念完交班：「{{assembled}}」\n急診醫師點頭接手：「客觀、精準又不帶情緒主觀字眼，連左側臥前後血壓跟新舊痕跡色澤都交代得清清楚楚！兒科、產科跟社工立刻進獨立診間接手，紀錄表我請檢傷護理師馬上簽章。」\n\n——【隔日清晨 07:35・分隊車庫值班台】\n一夜微雨剛停，剛交完班準備整理紀錄的郝衝卻突然在平板前臉色發白……"
          },
          next: "c9_node7_form_audit"
        },
        onWrongOrder: {
          stats: { safety: 2, control: -6, team: 2, stress: 6 },
          flags: { legalShortcut: true },
          mistake: "急診特殊個案交班順序略顯跳躍（應依 I 身分→S 急症→B 客觀觀察與警員見證→A 擺位趨勢→R 兒產科與社政保護建議），由老顧現場補述定錨（手冊 p.91–92, p.186）。",
          response: {
            speaker: "senior",
            leftChar: "c2_er_doctor",
            rightChar: "senior_calm",
            activeSide: "right",
            text: "老顧順勢把左側臥血壓回升與客觀新舊期痕跡依序重排報清，急診醫師與社工點頭接手並簽章確認紀錄表。老顧拍拍你：「剛才場面太緊繃順序跳了正常，記住照 {{correctOutline}} 依序報最快！」\n\n——【隔日清晨 07:35・分隊車庫值班台】\n隔天一早值班台前，盯著昨晚電子救護紀錄平板的郝衝突然臉色一白……"
          },
          next: "c9_node7_form_audit"
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 7：【全新互動模組】renderFormAuditSim — 清晨值班台電子公文書防呆審核台
    // -----------------------------------------------------------------------
    c9_node7_form_audit: {
      id: "c9_node7_form_audit",
      chapter: "節點 7：清晨值班台公文書審核",
      type: "form_audit",
      scene: "c9_epcr_duty_desk",
      stageMood: "dawn",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "【隔日清晨 07:35・分隊值班台】\n剛結束大夜班整理案件，負責填平板的郝衝突然抓著頭髮壓低嗓子拉住你：「糟了 {{playerName}}！昨晚急診太忙、護理師已經簽章鎖定昨晚那份母子電子救護紀錄表了——我剛剛複檢才發現裡頭好幾處漏記跟寫錯！」\n郝衝手指正懸在系統管理頁的「解鎖修改原欄位」鍵上：「趁社工跟警方還沒來調表，我直接解鎖改一改補齊就好吧？」\n老顧沒直接替你們下決定，只在旁冷靜盯著平板：「先自己把這六欄全部看過，再告訴我法定公文書該怎麼處理！」",
        volunteer: "【隔日清晨 07:35・分隊值班台】\n剛巧繞回分隊拿遺落背心的你，撞見郝衝滿頭大汗盯著昨晚已由急診簽章的電子救護紀錄表：「完蛋了！昨晚急著推床，我剛剛重看發現有幾欄寫漏跟寫歪了——我現在直接進系統解鎖改回原欄位比較整齊吧？」\n老顧把平板往桌中央推了半吋看向你：「{{playerName}}，我授權你以清醒的第二雙眼幫郝衝把這份已簽章的電子紀錄表逐欄核過，抓出問題後提醒他正確的法定程序！」"
      },
      formAudit: {
        sceneKey: "c9_epcr_duty_desk",
        bannerTitle: "電子救護紀錄表公文書防呆審核台",
        docStatusLabel: "急診醫護已簽章鎖定・法定公文書",
        docNoLabel: "電子表單編號：ePCR-0921-2115",
        docSignerLabel: "院端確認簽章：急診值班護理師（21:58 已簽章）",
        howToLineByRole: {
          emt: "操作方式：逐欄點開檢視昨晚已簽章的 6 個欄位（不限順序）→ 確認問題後，於下方選擇合法處理方式",
          volunteer: "操作方式：幫郝衝逐欄點開檢視 6 個紀錄欄位（不限順序）→ 確認疑點後，於下方提醒合法做法"
        },
        defaultNoteByRole: {
          emt: "點擊上方平板內各紀錄欄位查核內容與可能缺漏，再於下方決定這份已簽章公文書的合法處理方式。",
          volunteer: "點擊上方各欄位協助郝衝查核內容與疑點，再於下方選出符合法規的處理建議。"
        },
        decisionPrompt: "確認這份已由醫院簽章之電子救護紀錄表內容後，你的決定是：",
        fields: [
          {
            id: "fa_dispatch",
            label: "1. 派遣與時間紀錄",
            value: "21:15 派遣｜21:21 到場｜21:38 離開現場｜21:50 到院",
            isKeyIssue: false,
            auditNote: "派遣、到場、離場與到院時間均與無線電時間軸相符，填載正確無須變動。"
          },
          {
            id: "fa_vitals",
            label: "2. 母子生命徵象趨勢",
            value: "母 BP 84/52 → 左側臥後 112/70；幼童 SpO2 91% → 97%",
            isKeyIssue: false,
            auditNote: "孕母左側臥前後血壓趨勢與幼童給氧後血氧變化皆已如實登載，客觀完整。"
          },
          {
            id: "fa_airway_miss",
            label: "3. 途中呼吸與意識變化",
            value: "（空白）僅勾選「全程穩定後送」",
            isKeyIssue: true,
            auditNote: "發現重大遺漏！昨晚後送途中幼童曾出現約 30 秒呼吸變淺變慢、需即時調整墊肩與加強監測，原表卻漏記且誤勾全程穩定——此為急診評估腦傷與惡化之重要臨床連續資訊！"
          },
          {
            id: "fa_cps_miss",
            label: "4. 特殊個案交接與見證欄",
            value: "警員見證：已勾選｜兒少保護交接通報：（未勾選）",
            isKeyIssue: true,
            auditNote: "發現關鍵漏勾！現場明明已與高剛警員及急診社工完成疑兒虐特殊個案交接，系統『兒少保護交接通報』欄位卻漏勾留白，恐影響後續社政與司法追蹤銜接！"
          },
          {
            id: "fa_subjective",
            label: "5. 現場狀況備註欄",
            value: "「家中親屬態度極度惡劣、疑似長期家暴施暴，心虛阻擋送醫」",
            isKeyIssue: true,
            auditNote: "發現不當主觀寫法！法定公文書應以明確客觀事實描述（如「親屬口述單次跌落並表示拒送，客觀見肩袖緣有淡紫與泛黃不同時期痕跡」），不可寫入情緒評論或未經司法判定之主觀定罪字眼！"
          },
          {
            id: "fa_sign",
            label: "6. 院端醫護簽章確認欄",
            value: "依《緊急救護辦法》第 14 條・急診護理師已於 21:58 電子簽章鎖定",
            isKeyIssue: false,
            auditNote: "救護紀錄表為法定公文書，一經急診醫護簽章確認即具備法律公信力——事後私自解鎖竄改原始簽章欄位將直接觸法並使整份紀錄喪失證據力！"
          }
        ],
        decisionsByRole: {
          emt: [
            {
              id: "dec_legal_addendum",
              decisionKey: "legal_addendum",
              label: "保留原簽章欄不動，走補述欄客觀補記並通報急診",
              instructorHint: "正解（手冊 p.187, p.189–190 案例 2）：原簽章欄位絕不塗改，改於『補述欄』以客觀描述記明補述內容、時間與原因，並循行政程序同步調整急診留存紀錄。"
            },
            {
              id: "dec_tamper_be",
              decisionKey: "tamper_original",
              label: "趁還沒調閱先解鎖原欄位，補勾漏項並改順字眼",
              confirmGuard: true,
              confirmText: "此表已由醫護簽章具公文書效力，確定直接解鎖修改原欄位？→",
              confirmObs: "注意：這份電子救護紀錄表已經急診醫護簽章鎖定，屬於法定公文書。若仍確定直接解鎖改寫原始欄位，請再點一次該選項。",
              instructorHint: "致命紅線（BE-4｜手冊 p.189–190）：私自修改已簽章之法定公文書原始欄位，涉犯《刑法》第 213 條公務員登載不實罪（1–7 年徒刑）！"
            },
            {
              id: "dec_skip_quiet",
              decisionKey: "skip_quiet",
              label: "既已簽章怕程序麻煩，先維持原樣不補述也不通知",
              instructorHint: "次級失誤（手冊 p.190）：放任漏記『短暫呼吸變慢 30 秒』與保護交接欄未補述，會造成急診醫療與社政追蹤斷層。"
            }
          ],
          volunteer: [
            {
              id: "dec_vol_legal_addendum",
              decisionKey: "legal_addendum",
              label: "攔住郝衝別動原欄，建議走補述欄客觀記並報急診",
              instructorHint: "正解（手冊 p.187, p.189–190）：守住已簽章公文書原貌，改採合法補述欄客觀說明修正內容與原因，並循行政程序通知醫院同步。"
            },
            {
              id: "dec_vol_tamper_be",
              decisionKey: "tamper_original",
              label: "想說幫郝衝省公文流程，建議直接解鎖原表改齊就好",
              confirmGuard: true,
              confirmText: "此表已經醫護簽章具公文書效力，確定建議解鎖修改原欄位？→",
              confirmObs: "注意：此紀錄表已經急診醫護簽章鎖定為法定公文書；若仍確定建議解鎖塗改原欄位，請再點一次該選項。",
              instructorHint: "致命紅線（BE-4｜手冊 p.189–190）：私自竄改已簽章原欄位恐觸犯《刑法》第 213 條登載不實罪。"
            },
            {
              id: "dec_vol_skip_quiet",
              decisionKey: "skip_quiet",
              label: "覺得母子都進醫院安置了，建議先別補述免添麻煩",
              instructorHint: "次級失誤（手冊 p.190）：漏記途中呼吸變化與兒少交接紀錄而不補述，會造成院端與社政資訊斷層。"
            }
          ]
        },
        evaluate: function (res) {
          if (res.decisionKey === "tamper_original") return "be_tamper";
          if (res.decisionKey === "skip_quiet") return "partial_skip";
          const keyIds = ["fa_airway_miss", "fa_cps_miss", "fa_subjective"];
          const found = keyIds.filter((id) => (res.inspectedIds || []).includes(id)).length;
          return found >= 2 ? "perfect" : "partial_guess";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c9_n7_perfect",
              label: "查清三處公文缺漏，果斷攔下私改、改採合法補述欄並循程序同步急診",
              stats: { safety: 16, control: 16, team: 14, stress: -6 },
              ppeOn: ["epcr_addendum"],
              flags: { legalAddendumDone: true },
              competency: "c9_legal_addendum",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_calm",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "你一把按住郝衝懸在螢幕上的手：「這表護理師已經簽章就是法定公文書，私改原欄會背刑法二百一十三條一年到七年！」\n你帶著郝衝保留原欄一字不動，在『補述欄』逐條以客觀事實補載幼童途中 30 秒呼吸變慢、兒少保護交接紀錄，並把主觀評語更正為客觀傷痕描述，同步啟動行政程序知會急診修正院端病歷。\n郝衝背脊發涼直道謝，遠處剛下班換穿深色便服外套的林芝薇微笑比了個安心手勢報喜母子已由社工妥善安置——只是你轉頭時，卻見老顧安靜盯著桌上那顆沒動過半口的飯糰，眉頭緊得像壓了塊鉛。"
              },
              next: "ending_evaluation"
            },
            partial_guess: {
              id: "c9_n7_guess",
              label: "選對合法補述程序攔下私改，但未先逐欄核完三處缺漏由老顧補對",
              stats: { safety: 8, control: 6, team: 6, stress: 2 },
              ppeOn: ["epcr_addendum"],
              ppeNote: { epcr_addendum: "守住不改原欄底線，部分缺漏欄位由老顧一起核補" },
              flags: { legalAddendumDone: true, legalShortcut: true },
              competency: "c9_legal_addendum",
              mistake: "雖正確選擇走合法補述欄並通報急診，但送出前未完整點查途中呼吸遺漏、兒少交接漏勾與主觀字眼三處疑點（手冊 p.187, p.190）。",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧點點頭拉回平板逐欄指給你們看：「不改原欄走補述這個大原則守得很對！但補述前一定要把每欄都看透——途中三十秒呼吸變慢、兒少保護漏勾跟那句主觀評語，三項一起客觀補齊再知會急診！」"
              },
              next: "ending_evaluation"
            },
            partial_skip: {
              id: "c9_n7_skip",
              label: "未改原欄卻打算略過不補述，老顧提醒醫療連續性並帶隊完成合法補述",
              stats: { safety: 0, control: -8, team: 0, stress: 8 },
              ppeOn: ["epcr_addendum"],
              ppeNote: { epcr_addendum: "原打算略過不補述，由老顧指導改走合法補述與院端同步" },
              flags: { legalAddendumDone: true, legalShortcut: true },
              mistake: "發現已簽章救護紀錄表漏載重要臨床變化（幼童呼吸變慢 30 秒）與保護交接卻選擇不補述、不通知急診，易造成院端醫療與社政斷層（手冊 p.190）。",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧搖搖頭把平板轉正：「不私改原欄是對的，但不能因為怕麻煩就裝作沒看到！那三十秒呼吸變慢是兒科醫師判斷病情的重要線索——現在照規矩開『補述欄』寫清楚時間原因、改掉主觀字眼，再循程序同步急診！」"
              },
              next: "ending_evaluation"
            },
            be_tamper: {
              id: "c9_n7_be",
              label: "私自解鎖塗改已由急診醫護簽章之法定公文書原欄位",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be4_tampered_record",
              mistake: "私自修改已簽章之電子救護紀錄表原始欄位，涉犯《刑法》第 213 條公務員登載不實罪（手冊 p.189–190）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c9_n7_vol_perfect",
              label: "授權核對抓出三處缺漏，果斷攔下私改並協助走合法補述與院端同步",
              stats: { safety: 16, control: 16, team: 16, stress: -6 },
              ppeOn: ["epcr_addendum"],
              flags: { legalAddendumDone: true },
              competency: "c9_legal_addendum",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_calm",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "你俐落指著平板三處問題一把攔住郝衝：「這張表急診已經簽章就是法定公文書，不能解鎖改原欄！要把呼吸變慢、兒少通報跟客觀描述寫在補述欄，再循行政程序通知醫院！」\n郝衝冷汗直流連聲道謝，下班換回深色便服外套的林芝薇也帶來母子已由社工妥善接手的好消息；只是你瞥見老顧望著桌上沒動半口的飯糰，眼神出奇地沉。"
              },
              next: "ending_evaluation"
            },
            partial_guess: {
              id: "c9_n7_vol_guess",
              label: "攔下私改選對合法補述，但漏核部分缺漏欄位由老顧補對",
              stats: { safety: 8, control: 6, team: 8, stress: 2 },
              ppeOn: ["epcr_addendum"],
              ppeNote: { epcr_addendum: "守住不改原欄底線，老顧協助補齊三處缺漏細節" },
              flags: { legalAddendumDone: true, legalShortcut: true },
              competency: "c9_legal_addendum",
              mistake: "雖選對合法補述程序，但送出前未逐欄查清三處公文缺漏細節（手冊 p.187, p.190）。",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧點頭把三處缺漏一一點給你們看：「攔住郝衝別改原欄非常及時！記得把呼吸變慢、兒少漏勾跟主觀評語三項一起補述清楚，再通知急診同步！」"
              },
              next: "ending_evaluation"
            },
            partial_skip: {
              id: "c9_n7_vol_skip",
              label: "建議略過不補述，由老顧說明資訊連續性並完成合法補述",
              stats: { safety: 0, control: -8, team: 0, stress: 8 },
              ppeOn: ["epcr_addendum"],
              ppeNote: { epcr_addendum: "原建議維持原樣，由老顧指導補述並通知急診" },
              flags: { legalAddendumDone: true, legalShortcut: true },
              mistake: "未建議透過合法補述欄補記漏載呼吸變化與兒少交接紀錄，恐致院端醫療銜接斷層（手冊 p.190）。",
              response: {
                speaker: "senior",
                scene: "c9_end_addendum_dawn",
                stageMood: "dawn",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧拍了拍平板：「不亂改原欄是對的，但漏記三十秒呼吸變慢跟保護交接一定要走『補述欄』補乾淨再通知急診，這樣才不會害醫師漏判！」"
              },
              next: "ending_evaluation"
            },
            be_tamper: {
              id: "c9_n7_vol_be",
              label: "建議直接解鎖塗改已簽章法定公文書原始欄位",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c9_be4_tampered_record",
              mistake: "贊成私自修改已簽章之電子救護紀錄表原始欄位，恐觸犯《刑法》第 213 條登載不實罪（手冊 p.189–190）。"
            }
          }
        }
      }
    }
  }
};
