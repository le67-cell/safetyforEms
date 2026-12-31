/**
 * 活著返隊｜All Buddies Come Back Home! — 第五卷劇本：《雨暮市場：紅 A 與防線》
 * =========================================================================
 * 【設計基準與官方教材依據】
 * 1. 案件主軸（冷開場＋多重傷病患實務＋石頭學長正式登場）：
 *    傍晚 17:42 大雨，剛結束上趟返隊途中遇失控大貨車衝撞轄區黃昏市場外圍，
 *    初估 12 名傷患（多重傷病患事件，未超載地區系統能量、多車支援陸續可達）。
 *    - 現場存在垂落低壓電線入積水、傾斜鬆動鐵皮棚架、貨車底盤滲油等二次危害；
 *    - 必須先守住下車防護與 4S 安全評估、用 METHANE 回報請求救助車斷電穩固與多車支援、
 *      將冷區傷患收集點（CCP）設於外圍高處遮雨騎樓；
 *    - 林芝薇首次以新進救護志工身分跟車出勤（深色便服外套＋反光背心，嚴禁穿護師服），
 *      須嚴守冷區協勤紅線，絕不可無防護衝入熱／暖區；
 *    - 檢傷核心考點：本案屬「多重傷病患事件」而非系統崩潰之災難現場，
 *      倒地無呼吸脈搏且無明顯死亡法定六項徵象的傷患，必判「紅 A（第一優先急救復甦）」，
 *      嚴禁誤掛黑牌放棄！同步辨識下肢動脈大出血（紅 B）、中傷（黃）、輕傷可走（綠）並管制輕傷分流；
 *    - 實景止血帶處置：依教科書 A–E 規範——傷口近心端 5–8 cm（避開膝關節）→ 旋桿朝外側、穿日字環拉緊貼魔鬼氈（束帶先不入 C 型固定槽）
 *      → 旋桿旋緊至出血停止先入槽再確認遠端脈搏摸不到 → 剩餘束帶入槽收整黏橫向魔鬼氈寫時間 17:51，並於雨天蓋保暖毛毯防失溫；
 *    - 進階玩法：① 冷開場打破車庫點檢套路；② 團隊高默契（team >= 75）於次級非致命漏項觸發隊友互助補位
 *      （致命紅線絕不放水）；
 *    - 返隊收尾：面對重大外傷後隊友的急性壓力反應（ASD），落實 REACT 同儕支援五步驟，
 *      並由帶著腿腰舊傷拄手杖退休的「石守正（石頭學長）」提著熱豆漿與飯糰正式登場，
 *      親口道出當年雨夜衝進未斷電倒塌棚架落下的終身舊傷，點題「勇猛是一時的，安全才是全部」。
 * 2. 官方教材與實務依據（皆已實查工作區 PDF）：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.9〈特殊與大量傷患事件〉（p.158–175：警消接合靜止表明身分、熱暖冷三區、CCP 傷患收集點、LCAN/MIST 回報）、
 *      Ch.10〈溝通、交接與法律責任〉（p.186 ISBAR、p.189 現場隱私保護）、
 *      Ch.11〈個人健康與職業韌性〉（p.208–210 壓力雷達與 REACT 同儕支援五步驟、EAP/1925/1980/1995、p.216 案例討論）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.3（p.66–67 職業傷害、p.82–85 面對死亡與 PTSD）、
 *      Ch.6（p.192 多重傷病患 vs. 大量傷病患事件定義）、
 *      Ch.7（p.219 現場明顯死亡法定六項條件：屍腐、屍僵、焦黑、無首、內臟外溢、軀幹斷體）、
 *      Ch.8（p.259–260 止血帶操作規範 A–E：近心端 5–8 cm、日字環拉緊先不入槽、旋桿旋緊入 C 型固定槽、確認遠端脈搏摸不到、收整寫時間）、
 *      Ch.12（p.351 表 12-4 ISBAR 交班五步驟）、
 *      Ch.16（p.418–427 大量與多重傷病患 4S、METHANE、ICS、3T 與檢傷、人員 PTSD 防護）、
 *      Ch.18（p.451–454 TECC 熱暖冷三區與外傷低體溫預防）。
 *    - 台灣一線多重傷病患檢傷實務基準（如實標註，不偽造教材頁碼）：
 *      地區系統未崩潰之多重傷病患現場，無明顯死亡徵象之 OHCA 列為「紅 A（第一優先急救復甦）」，
 *      與仍有循環之重傷「紅 B」區隔並立即復甦，不套用災難黑牌直接放棄。
 */
window.CASE_05 = {
  id: "case05_market_mci",
  volumeTag: "第五卷",
  shortTitle: "雨暮市場",
  themeBadge: "多重傷患・紅 A 防線",
  title: "第五卷・雨暮市場：紅 A 與防線",
  subtitle: "雨天黃昏市場貨車失控衝撞・多重傷病患分流與同儕支持",
  summary: "傍晚 17:42 傾盆大雨，返隊途中勤指中心緊急插撥：大貨車失控衝進轄區黃昏市場外圍，現場通報十餘人倒地待援，第一梯次救護車就近直奔現場……",
  tacticalMapId: "market_mci_zones",
  tacticalZoomTitle: "黃昏市場雨夜衝撞現場・2.5D 立體三區配置圖",
  tacticalChoicePrefix: "分區",
  ppePanelLabel: "現場安全與檢傷紀錄（點擊看說明）",
  ppeSectionTitle: "現場安全與檢傷紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c5_end_stone_soymilk",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 勇猛是一時的，安全才是全部",
  startNode: "c5_cold_open",
  wheelNodeId: "c5_node5_wheel",
  stationTrackNodes: ["c5_node7_react"],
  initialStats: { safety: 60, control: 50, team: 60, stress: 32 },
  initialFlags: {
    coldOpenSafe: false,
    hazardsCleared: false,
    coldZoneGood: false,
    methaneReported: false,
    keptVolunteerSafe: false,
    triageRedACorrect: false,
    triageAllPerfect: false,
    crowdDirected: false,
    tourniquetPerfect: false,
    tourniquetTimeMarked: false,
    warmBlanketApplied: false,
    sharpHandover: false,
    reactSupported: false,
    buddyAssistCrowd: false,
    buddyAssistTime: false,
    mciShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "檢傷分流",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "gear_gobag",
      name: "反光裝備與急救包",
      shortName: "防護輕裝",
      tier: "standard",
      icon: "vest",
      desc: "雨天傍晚視線不良，下車前穿上高能見度反光裝備與手套，攜帶輕量止血帶與檢傷傷票，先確認安全再行動（手冊 p.73, p.173）。"
    },
    {
      id: "methane_cold",
      name: "4S 危害排查與冷區設站",
      shortName: "排查設站",
      tier: "highrisk",
      icon: "shield",
      desc: "面對垂落電線積水、傾斜鋼架與滲油，先拉開距離回報 METHANE 請救助車斷電穩固與多車增援，並於外圍遮雨高處設冷區收集點（手冊 p.159–160；參考教科書 p.420–421）。"
    },
    {
      id: "triage_reda",
      name: "多重傷病患紅 A 檢傷",
      shortName: "紅 A 檢傷",
      tier: "standard",
      icon: "triage",
      desc: "10 多人受傷但未超載地區能量屬「多重傷病患」；無明顯死亡法定六徵象之 OHCA 必列「紅 A」立即復甦，嚴禁誤掛黑牌（參考教科書 p.192, p.219；台灣多重傷病患檢傷實務基準）。"
    },
    {
      id: "tourniquet_warm",
      name: "止血帶近端鎖緊與保暖",
      shortName: "止血保暖",
      tier: "standard",
      icon: "tourniquet",
      desc: "肢體動脈大出血依教科書 A–E 規範：傷口近心端 5–8 cm（約 4 指幅）旋桿朝外側、穿日字環拉緊貼平魔鬼氈且束帶先不入 C 型固定槽 → 旋緊旋桿至出血停止並先入 C 型固定槽 → 確認遠端脈搏摸不到 → 剩餘束帶入槽收整黏上橫向魔鬼氈並註記時間，同步保暖（參考教科書 p.259–260, p.454）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 9 章〈特殊與大量傷患事件〉（p.158–175）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 10 章〈溝通、交接與法律責任〉（p.186, p.189）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 11 章〈個人健康與職業韌性〉（p.208–210, p.216 REACT 同儕支援）",
    "參考教科書：第 3 章（p.66, p.82–85）、第 6 章（p.192 多重傷病患）、第 7 章（p.219 明顯死亡判定）、第 8 章（p.259–260 止血帶）、第 12 章（p.351 ISBAR）、第 16 章（p.418–427 4S/METHANE/3T）、第 18 章（p.451–454 熱暖冷三區與防失溫）",
    "台灣一線多重傷病患檢傷實務基準：地區支援能量可支應時，無明顯死亡徵象之 OHCA 列「紅 A（第一優先復甦）」，與重傷「紅 B」區隔、不可掛黑牌"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P・初期救護指揮官", defaultSprite: "senior_serious" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯警消 EMT", defaultSprite: "partner_eager" },
    nurse: { id: "nurse", name: "林芝薇", title: "新進救護志工（便服＋反光背心）", defaultSprite: "c5_nurse_rain_tense" },
    police: { id: "police", name: "高剛警員", title: "轄區支援員警", defaultSprite: "police_tense" },
    stone: { id: "stone", name: "石守正（石頭學長）", title: "退休資深老學長・拄拐查勤", defaultSprite: "c5_stone_stern" },
    doctor: { id: "doctor", name: "急診檢傷醫師", title: "責任醫院急診部", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導檢傷",
      summary: "擔任第一梯次救護主手，在老顧初期指揮下執行現場二次危害排查、冷區設站、多重傷病患檢傷、止血處置與返隊同儕支援。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・冷區協勤",
      summary: "同層級協勤搭檔，主動提醒隊友現場二次危害與紅 A 檢傷盲點，在學長授權下於冷區收集點協助分流、止血與防失溫；無全套防護絕不進熱區。"
    }
  ],

  chapters: [
    { id: "c5_cold_open", label: "冷開場：17:42 雨暮黃昏市場直擊" },
    { id: "c5_node1_hazard", label: "節點 1：實景危害掃描與三區設站" },
    { id: "c5_node2_police_line", label: "節點 2：警消接合與冷區協勤防線" },
    { id: "c5_node3_triage", label: "節點 3：多重傷病患實景檢傷分類" },
    { id: "c5_node4_tourniquet", label: "節點 4：冷區下肢止血帶與防失溫" },
    { id: "c5_node5_wheel", label: "節點 5：119 現場無線電突發插播" },
    { id: "c5_node6_handover", label: "節點 6：後送分流與結構化交班" },
    { id: "c5_node7_react", label: "節點 7：返隊同儕支援與石頭學長" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "手機直播",
      title: "突發狀況：圍觀路人衝近拍急救直播",
      instructorLabel: "路人持手機近拍 OHCA 急救（病人隱私保護＋交警力勸離，手冊 Ch.10 p.189）",
      tag: "兩名撐傘路人鑽過封鎖線邊緣，高舉手機對準平躺的紅 A 傷患開直播",
      color: "#8f241f",
      targetNode: "c5_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "黃牌驟變",
      title: "突發狀況：原本清醒的黃牌傷患突然安靜",
      instructorLabel: "次級動態再檢傷——黃牌突安靜且呼吸飆至 34 次／分應立刻升級紅 B（手冊 p.88；教科書 p.425）",
      tag: "騎樓角落原本還能對答的小腿骨折婦人突然不再喊痛、額頭直冒冷汗",
      color: "#7c4b1e",
      targetNode: "c5_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "家屬攔車",
      title: "突發狀況：輕傷家屬肉身攔住支援救護車",
      instructorLabel: "後送優先序管制與分散送醫防單一急診壅塞（教科書 p.427, p.431）",
      tag: "剛進巷口的支援救護車被兩名情緒激動的輕傷家屬拍窗攔下，吵著要先上車",
      color: "#25495c",
      targetNode: "c5_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "看板異響",
      title: "突發狀況：雨勢轉強、外圍招牌發出金屬撕裂聲",
      instructorLabel: "現場風險動態變化——立即擴大警戒撤退線，人員安全優先（手冊 p.169；教科書 p.451）",
      tag: "一陣強風灌進市場口，貨車旁原本沒動靜的高掛鐵皮看板喀啦一聲往下歪斜",
      color: "#314a34",
      targetNode: "c5_eventD_intro"
    }
  ],

  competencies: [
    { id: "c5_4s_coldzone", plainLabel: "先排查電線、鋼架與滲油，把收集點設在安全冷區並回報增援", label: "4S 現場安全排查、METHANE 通報增援與熱暖冷三區分界", ref: "手冊 p.158–160；教科書 p.420–421" },
    { id: "c5_volunteer_line", plainLabel: "警消接合穩妥，守住無防護協勤不進熱暖區的紅線", label: "跨單位接合紀律與無防護協勤冷區分工底線", ref: "手冊 p.158–160, p.175" },
    { id: "c5_triage_reda", plainLabel: "正確區分多重傷病患，把無明顯死亡的 OHCA 列紅 A 立即復甦", label: "多重傷病患檢傷分類（紅 A 復甦非黑牌）與輕傷分流管制", ref: "教科書 p.192, p.219, p.423；台灣實務基準" },
    { id: "c5_tourniquet", plainLabel: "依 A–E 步驟近心端定位、穿環拉緊先不入槽、旋桿旋緊入槽確無遠脈、收整寫時間並保暖", label: "肢體大出血止血帶標準操作（動作 A–E）與預防外傷低體溫", ref: "教科書 p.259–260, p.454" },
    { id: "c5_isbar_react", plainLabel: "結構化交班報清止血帶時間與趨勢，返隊主動用同儕支援接住夥伴", label: "ISBAR 趨勢交班與返隊 REACT 心理支持", ref: "手冊 p.91–92, p.209–210；教科書 p.351" }
  ],

  nearMissStamps: [
    {
      id: "c5_nm_buddy_save",
      seal: "默契\n補位",
      title: "差一步・還好隊友有拉住",
      stampName: "默契補位",
      flagKey: "buddyAssistAny",
      comment: "老顧端著熱豆漿笑了一下：「這趟你平常跟隊友默契夠好，次級漏項馬上有人幫你接手補位。但下回別光靠夥伴盯場，自己把分流跟時間標記一次收乾淨才穩！」",
      badgeNote: "高默契下搭檔及時補上了你的次級漏項！但不能每次都靠別人提醒，下趟記得自己一次做到位。"
    },
    {
      id: "c5_nm_shortcut",
      seal: "險中\n過關",
      title: "人全救出來了・但冷汗流滿背",
      stampName: "險中過關",
      flagKey: "mciShortcut",
      comment: "老顧把毛巾丟給你擦擦雨水：「人都有平安回來、紅 A 也守住了，但這趟好幾個細節靠運氣跟隊友幫忙補位才撐過。趁記憶還熱順過一遍，下次碰上多傷患就不會手忙腳亂。」",
      badgeNote: "這趟靠支援快趕到撐了過去，但檢傷或現場細節漏了幾拍，回分隊趁記憶猶新順過一次。"
    }
  ],

  rankCopy: {
    perfectEmt: {
      seal: "守住\n防線",
      title: "雨暮守線・全部弟兄平安返隊",
      comment: "老顧把熱豆漿遞進你手裡：「這趟真的穩。冷開場先擋住衝熱區、電油危害掃乾淨、多重傷病患守住紅 A 不亂判黑、止血帶防失溫跟交班一氣呵成，回來還懂得接住發抖的夥伴——連石頭學長都點頭了。」"
    },
    perfectVolunteer: {
      seal: "冷區\n王牌",
      title: "冷區守望・最讓人放心的協勤夥伴",
      comment: "老顧拍了拍你淋濕的肩：「今天多虧你跟芝薇把冷區撐住、及時擋下黑牌改列紅 A，又不越線亂衝熱區。協勤最大的價值就是當全隊最清醒的眼睛，這杯熱豆漿你當之無愧。」"
    },
    good: {
      seal: "平安\n返隊",
      title: "雨停返隊・守住核心底線",
      comment: "老顧遞來一杯熱豆漿：「重頭戲的危害排查跟紅 A 復甦都守住了，這最重要！剛才漏掉的一兩處小細節回分隊順一下就好，今天大家一個沒少回來，辛苦了。」"
    },
    nearMiss: {
      seal: "險象\n環生",
      title: "驚險撐過・回頭復盤別靠運氣",
      comment: "老顧拉張板凳坐到你身旁：「別垂頭喪氣，全部人安全返隊就是賺到。不過多重傷病患現場變化太快，剛才幾處漏拍真算運氣好——趁現在把檢傷與分流流程再走一遍。」"
    },
    be: {
      seal: "演練\n喊卡",
      title: "現場定格・把失誤留在演練裡",
      comment: "老顧按住你肩膀：「幸好這只是演練，不是真的把命留在黃昏市場。石頭學長當年用一條腿換來的教訓，就是希望你們在螢幕裡先踩過坑、真出勤時平安回家。喘口氣，回溯再試一次。」"
    }
  },

  juniorEpilogue: {
    badge: "隱藏認可・石頭學長的交棒",
    speakerName: "石守正（石頭學長）",
    avatarKey: "c5_stone_warm",
    requireZeroMistakes: true,
    forbidFlag: "mciShortcut",
    requiredFlags: ["coldOpenSafe", "coldZoneGood", "triageRedACorrect", "tourniquetPerfect", "sharpHandover", "reactSupported"],
    codexHiddenHint: "零失誤守住市場二次危害、紅 A 復甦、止血帶操作、ISBAR 與返隊同儕支援即可解鎖",
    unlockEndingCgKey: "c5_end_stone_soymilk",
    unlockEndingCgCaption: "活著返隊｜隱藏結局解鎖 — 石頭學長把舊銀哨交到你手上：「勇猛是一時的，安全才是全部。」",
    text: "石頭學長把手杖靠在桌邊，從外套口袋掏出一只磨得發亮的舊銀哨放進你掌心：「{{playerName}}，今天你沒讓菜鳥衝熱區、沒亂掛黑牌，返隊還懂得拉住發抖的學妹——我那條腿換來的東西，你真的聽進去了。這顆哨子給你，以後換你看著大家平安下班。」"
  },

  badEndings: {
    c5_be1_hotzone_shock: {
      id: "c5_be1_hotzone_shock",
      cgKey: "c5_be1_hotzone_shock",
      stamp: "誤闖\n熱區",
      title: "事故結局 BE-1：未做安全排查直衝積水電線與傾斜棚架",
      summary: "救人心切沒等排查就踩進大貨車撞擊點旁的積水與歪斜鐵皮棚下，垂落電線瞬間爆出電弧、鬆動鋼架發出巨響下墜——還沒拉出傷患，自己先成了新的重傷者。",
      justCulture: "聽到有人喊救命、看到現場很慘，想馬上衝過去是每個救護人的本能。但石頭學長當年就是這樣把一條腿賠在歪斜棚架下的——你倒下以後，救護車不只要救市場裡的人，還得分人力先救你。先停三秒看清電線、鋼架跟滲油，叫救助車斷電穩固，不是冷血，是把命留著救更多人。",
      violatedRules: [
        "《救護安全手冊》p.159–160：熱區僅限具備完整防護與裝備之專責人員進入，一般救護人員嚴禁冒進不安全熱區。",
        "《救護安全手冊》p.169：多重與大量傷患檢傷前必須持續評估坍塌碎片、漏油、電線與車流等物理二次危害。",
        "《參考教科書》Ch.16 p.420（4S 原則）：第一梯次到場首重 Safety（確保安全），確認危害並規劃安全撤離動線。"
      ]
    },
    c5_be2_black_tag_ohca: {
      id: "c5_be2_black_tag_ohca",
      cgKey: "c5_be2_black_tag_ohca",
      stamp: "誤判\n黑牌",
      title: "事故結局 BE-2：多重傷病患誤把無明顯死亡的 OHCA 掛上黑牌",
      summary: "現場其實只有 12 名傷患、鄰近分隊支援救護車五分鐘內已陸續趕抵路口，但你死套災難黑牌流程，把剛倒地且無明顯死亡徵象的阿伯直接判黑放棄急救，白白錯失黃金復甦時機。",
      justCulture: "很多人在書上背過災難檢傷，一看到十幾個人倒地就以為要直接發黑卡。停下來想清楚：這裡不是系統整個垮掉的大地震，咱們多組救護車馬上就到了！只要地區支援能量撐得住、病人又沒有明顯死亡徵象，多重傷病患的 OHCA 就是「紅 A」，要立刻壓胸貼電擊片搶救，絕不能隨便判黑。",
      violatedRules: [
        "《參考教科書》Ch.6 p.192：多重傷病患係指傷病患超過 1 人但未超出地區或系統所能負荷之能量，與 15 人以上系統過載之大量傷病患應明確區分。",
        "《參考教科書》Ch.7 p.219：現場明顯死亡法定條件僅限屍腐、屍僵、焦黑、無首、內臟外溢、軀幹斷體，不得任意判定死亡放棄急救。",
        "台灣一線多重傷病患檢傷實務基準：地區支援能量可支應時，無明顯死亡徵象之 OHCA 應列「紅 A（第一優先急救復甦）」，與重傷「紅 B」區隔並立即處置。"
      ]
    },
    c5_be3_bleed_shock: {
      id: "c5_be3_bleed_shock",
      cgKey: "c5_be3_bleed_shock",
      stamp: "止血\n失效",
      title: "事故結局 BE-3：止血帶綁錯位置或未轉緊導致失血休克惡化",
      summary: "止血帶誤放在膝關節或傷口遠端，或未穿過日字環拉緊、未將旋桿確實旋緊固定於 C 型固定槽內，雨天寒冷加上持續動脈失血，傷患在後送前迅速陷入低血容性休克與意識喪失。",
      justCulture: "大雨裡雙手又濕又抖，止血帶最容易少拉緊一拍或急著把束帶塞進 C 型固定槽卡住旋桿。記住教科書 A–E 五動：近心端 5 到 8 公分避開關節（衣物難辨就綁高綁緊）、穿日字環拉緊服貼先不入槽、旋桿旋緊到出血停止先入槽再確認遠端脈搏摸不到、剩餘束帶入槽收整黏上橫向魔鬼氈並寫時間，加上雨天保暖，平時練成手感，混亂現場才救得了命。",
      violatedRules: [
        "《參考教科書》Ch.8 p.259–260（止血帶操作 A–E）：A. 距傷口近心端 5–8 cm（約 4 指幅；不明確採 High and Tight）→ B. 旋桿朝肢體外側、穿日字環拉緊服貼貼魔鬼氈，束帶先不入 C 型固定槽 → C. 旋緊旋桿至出血停止、先固定於 C 型固定槽並確認遠端脈搏摸不到 → D. 剩餘束帶入槽收整、黏上橫向魔鬼氈並註記時間 → E. 到院交接出血狀況與時間。",
        "《參考教科書》Ch.18 p.454（MARCH-H）：低體溫、酸血症與凝血病變為外傷致死三聯徵，雨天處置大出血傷患須同步積極保暖。"
      ]
    },
    c5_be4_gridlock_chaos: {
      id: "c5_be4_gridlock_chaos",
      cgKey: "c5_be4_gridlock_chaos",
      stamp: "動線\n癱瘓",
      title: "事故結局 BE-4：漏報現場態勢與輕傷失控，救護車全卡死在巷口",
      summary: "沒在第一時間向勤指中心報清精準位置、危害與進場動線，又放任輕傷民眾湧出攔車與私人車輛擠進窄巷，導致支援救護車與救助車被堵死在外圍，重傷紅 A／紅 B 傷患遲遲送不出去。",
      justCulture: "第一台車衝進現場最容易犯的錯，就是一頭埋進第一個傷患身上、完全忘了打開無線電把全局報出去。救護不是單打獨鬥——你這通清楚的報案跟動線管制，決定了後面五台車能不能順利開進來接走重傷病人。",
      violatedRules: [
        "《參考教科書》Ch.16 p.420–421（4S 與 METHANE）：第一梯次到場應迅速回報精準地點、災害類型、現有危害、進出動線、傷患估算與所需支援。",
        "《參考教科書》Ch.16 p.427, p.431：須設立安全集結點與單向車輛動線，並妥善分流管制綠牌輕傷，避免自行湧入擠爆鄰近急救責任醫院。"
      ]
    }
  },

  nodes: {
    // =========================================================================
    // 冷開場（Cold Open）：不進車庫點班，直接切進 17:42 雨暮黃昏市場撞擊現場！
    // =========================================================================
    c5_cold_open: {
      id: "c5_cold_open",
      chapter: "冷開場：17:42 雨暮黃昏市場",
      type: "choice",
      scene: "c5_market_crash_rain",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "right",
      typewriter: true,
      onEnterSfx: "dispatch",
      isCrisisNode: true,
      dynamicText: {
        emt: "傍晚五點四十二分，大雨把擋風玻璃打得一片模糊！你們剛結束上一趟返隊途中，無線電突然炸響——前方一百公尺的黃昏市場遭失控大貨車斜插撞進鐵皮棚，菜籃滿地飛、尖叫聲此起彼落，初看至少十多人倒地！\n郝衝已經解開安全帶、手抓門把喊著：「{{playerName}}，貨車頭底下有人在喊救命，我先衝過去拉出來！」",
        volunteer: "傍晚五點四十二分，大雨把擋風玻璃打得一片模糊！你跟剛來見習的林芝薇正隨車返隊，無線電突然炸響——前方黃昏市場遭失控大貨車斜插撞進鐵皮棚，尖叫聲四起、現場十多人倒地！\n郝衝已經解開安全帶手抓門把：「貨車頭底下有人在喊救命，我先衝進去拉人，你們兩個快跟上！」"
      },
      roleChoices: {
        emt: [
          {
            id: "c5_co_stop_gear",
            label: "先拉住郝衝停三秒！穿上反光背心手套、拎上輕裝急救包，先停外圍看清車頭周圍危害",
            stats: { safety: 10, control: 10, team: 10, stress: -4 },
            ppeOn: ["gear_gobag"],
            flags: { coldOpenSafe: true },
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧順手把救護車斜停在市場外圍上風安全處，眼神一凜點頭：「拉得好！這場雨大、棚架又歪成那樣，衝進去先變第二個傷患就完了。全車反光裝備穿好、帶止血帶跟檢傷傷票下車——芝薇妳今天第一次跟車，緊跟在安全外圍別亂跑！」"
            },
            next: "c5_node1_hazard"
          },
          {
            id: "c5_co_follow_rush",
            label: "人命關天分秒必爭，先抓著手套直接跟著郝衝跑進貨車頭下先把受困民眾拉出來",
            stats: { safety: -60, control: -15, stress: 25 },
            triggerBE: "c5_be1_hotzone_shock",
            mistake: "冷開場未先做安全排查與防護，直接衝進歪斜棚架與積水垂落電線的貨車撞擊熱區。",
            instructorHint: "致命紅線（手冊 p.159、教科書 p.420）：第一梯次到場切忌被呼救聲吸進熱區，未排查電線、坍塌與漏油直衝會直接釀成二次傷亡（BE-1）。"
          },
          {
            id: "c5_co_stay_car",
            label: "現場看起來太混亂了，先全車關窗停在五十公尺外按喇叭等警察跟救助車到齊再下車",
            stats: { safety: 2, control: -10, team: -8, stress: 8 },
            ppeOn: ["gear_gobag"],
            flags: { mciShortcut: true },
            mistake: "冷開場過度觀望停在遠處未及時下車完成初步環境排查與 METHANE 回報，延誤支援調度與冷區建立。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧眉頭一皺：「不冒進熱區是對的，但全關在車上不看環境也不報案，後面支援車根本不知道該派幾台、從哪條路進來！反光裝備穿好，跟我下車在外圍安全距離先掃危害！」"
            },
            next: "c5_node1_hazard"
          }
        ],
        volunteer: [
          {
            id: "c5_co_vol_stop",
            label: "出聲拉住郝衝別硬闖！提醒學長穿好反光背心手套，先在安全外圍停看聽掃描危害",
            stats: { safety: 10, control: 10, team: 12, stress: -4 },
            ppeOn: ["gear_gobag"],
            flags: { coldOpenSafe: true },
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧穩穩把車停在外圍安全處，回頭看你一眼：「{{playerName}}這聲喊得漂亮！郝衝你給我煞車！你跟芝薇都沒有全套消防防護，一律守在安全外圍幫我看環境、設收集點，車頭底下的交給待會到的救助車！」"
            },
            next: "c5_node1_hazard"
          },
          {
            id: "c5_co_vol_rush",
            label: "多一雙手就能多拉一個人，先跟著郝衝快跑進貨車頭下幫忙把人抬到馬路邊",
            stats: { safety: -60, control: -15, stress: 25 },
            triggerBE: "c5_be1_hotzone_shock",
            mistake: "無全套防護之協勤人員直接衝進垂落電線積水與歪斜棚架熱區，違反協勤安全紅線。",
            instructorHint: "致命紅線（手冊 p.159–160）：無高風險防護裝備之救護協勤嚴禁踏入熱區，應守住外圍協助安全排查與冷區作業（BE-1）。"
          },
          {
            id: "c5_co_vol_stay",
            label: "我們是協勤先別亂動，跟林芝薇留在車上等老顧自己下去看完再叫我們下車",
            stats: { safety: 2, control: -8, team: -10, stress: 6 },
            ppeOn: ["gear_gobag"],
            flags: { mciShortcut: true },
            mistake: "協勤留在車內未主動於安全外圍協助守望、穿戴反光裝備與整備檢傷器材。",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧推開車門回頭招手：「不進熱區是對的，但在安全外圍我們很需要你們這兩雙眼睛！反光背心穿好、急救包跟檢傷袋帶著，下車一起先把現場危險點看清楚！」"
            },
            next: "c5_node1_hazard"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 1：【實景互動 1】市場二次危害實景掃描 → 2.5D 立體三區設站＋METHANE 回報
    // =========================================================================
    c5_node1_hazard: {
      id: "c5_node1_hazard",
      chapter: "節點 1：實景危害掃描與三區設站",
      type: "scene_inspect",
      scene: "c5_market_crash_rain",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "c5_nurse_rain_tense",
      activeSide: "left",
      dynamicText: {
        emt: "老顧打開無線電準備向勤指中心回報：「{{playerName}}，我先暫代初期救護指揮，你幫我把眼前市場的二次危害全部掃一遍，再挑出最適合設傷患收集點的安全冷區跟救護車動線！」",
        volunteer: "老顧切進指揮頻道：「{{playerName}}，我授權你先在安全外圍幫我當眼睛——把貨車跟攤架周邊的二次危害找出來，再跟我確認哪一區最適合設冷區收集點讓你們跟芝薇作業！」"
      },
      sceneInspect: {
        requiredCount: 3,
        controlBonus: 14,
        cutawayScene: "c5_market_cutaway_zones",
        cutawayAlt: "黃昏市場 2.5D 立體鳥瞰三區配置圖",
        inspectPrompt: "雨中實景掃描：直接點擊畫面各處物件確認現場二次危害",
        ctaInspectDone: "結束危害掃描・進入三區配置 →",
        decidePrompt: "2.5D 立體街廓：點圖上區域預覽位置，決定冷區設站與無線電回報",
        backLabel: "← 回看市場現場實景",
        defaultNote: "傾盆大雨中能見度極差——直接點選畫面上方棚架、貨車車身、積水地面與右側騎樓逐一檢視。",
        missNote: "這處雨霧空地暫時沒有明顯結構或電油異常，試著查看傾斜棚架、積水處與貨車底盤下方。",
        objects: [
          {
            id: "c5_hz_roof",
            title: "傾斜鬆動鐵皮棚架",
            isAnomaly: true,
            x: 2, y: 6, w: 36, h: 32, pinX: 20, pinY: 22,
            note: "發現二次危害！被貨車撞歪的鐵皮遮雨棚鋼架螺絲半脫落、在強風雨中嘎吱作響，隨時可能二次坍塌砸傷下方人員！"
          },
          {
            id: "c5_hz_wire",
            title: "垂落低壓電線與積水",
            isAnomaly: true,
            x: 13, y: 42, w: 22, h: 52, pinX: 24, pinY: 84,
            note: "發現二次危害！一條扯斷的黑色低壓電線直接垂落在市場積水邊緣，未確認台電與救助車斷電前，踩進積水就有感電致命風險！"
          },
          {
            id: "c5_hz_oil",
            title: "貨車底盤滲油水漬",
            isAnomaly: true,
            x: 36, y: 74, w: 32, h: 24, pinX: 52, pinY: 88,
            note: "發現二次危害！貨車底盤下方滲出大片五彩反光油膜並飄出濃重柴油味，既有打滑摔傷風險，遇電線火花更可能起火！"
          },
          {
            id: "c5_ok_cab",
            title: "斜撞大貨車車頭",
            isAnomaly: false,
            x: 30, y: 31, w: 38, h: 42, pinX: 48, pinY: 50,
            note: "大貨車已熄火停住、雙黃警示燈閃爍，但車體斜卡攤架尚未穩固，須交由消防救助車組以墊塊穩固後再靠近處理受困者。"
          },
          {
            id: "c5_ok_arcade",
            title: "外圍騎樓與散落菜籃",
            isAnomaly: false,
            x: 72, y: 42, w: 26, h: 52, pinX: 86, pinY: 74,
            note: "右側水泥騎樓地勢較高、屋頂結構完好可遮雨，離貨車積水電線有足夠安全距離，且臨近外圍寬敞道路方便救護車進出。"
          }
        ],
        cutawayZones: {
          zone_hot: { zoneTitle: "貨車旁攤位內側", x: 4, y: 40, w: 42, h: 54 },
          zone_mid: { zoneTitle: "市場入口濕滑車道", x: 47, y: 50, w: 24, h: 46 },
          zone_cold: { zoneTitle: "外圍高處遮雨騎樓", x: 56, y: 24, w: 40, h: 38 }
        }
      },
      roleChoices: {
        emt: [
          {
            id: "c5_n1_cold_methane",
            geomId: "zone_cold",
            label: "選外圍高處遮雨騎樓設收集點！立刻無線電回報精準地點、電油危害、約 12 人多重傷患與單向進場動線，申請救助車與多台救護車",
            stats: { safety: 14, control: 15, team: 12, stress: -4 },
            ppeOn: ["methane_cold"],
            flags: { hazardsCleared: true, coldZoneGood: true, methaneReported: true },
            competency: "c5_4s_coldzone",
            response: {
              speaker: "dispatch",
              leftChar: "senior_smile",
              rightChar: "partner_eager",
              activeSide: "left",
              text: "無線電立刻傳來勤指中心俐落覆誦：「收到！黃昏市場多重傷病患初估 12 人，現場有電線積水與滲油。已加派救助車組、水箱車、4 台救護車與轄區警力，一律依你回報之外圍東側單向動線集結！」\n老顧拍了拍你：「報得乾淨又完整——位置、危害、人數、動線跟支援需求一個都沒漏。」"
            },
            next: "c5_node2_police_line"
          },
          {
            id: "c5_n1_mid_no_report",
            geomId: "zone_mid",
            label: "先在市場入口馬路正中央就近開張急救墊收傷患，等把眼前兩個人包紮完再回報勤指",
            stats: { safety: -40, control: -35, stress: 22 },
            triggerBE: "c5_be4_gridlock_chaos",
            mistake: "將收集點設在狹窄入口車道正中央且延誤 METHANE 態勢回報，導致後續支援車輛全面卡死巷口。",
            instructorHint: "致命紅線（教科書 p.420–421）：第一梯次到場未先以 METHANE 回報並規劃單向進出動線，又在入口車道設站，會讓救護動線完全打結（BE-4）。"
          },
          {
            id: "c5_n1_hot_near",
            geomId: "zone_hot",
            label: "貨車旁棚架下有遮雨又離傷患最近，乾脆就在貨車旁邊就地設站省掉搬運距離",
            stats: { safety: -60, control: -20, stress: 24 },
            triggerBE: "c5_be1_hotzone_shock",
            mistake: "把傷患收集點設在垂落電線積水與傾斜鬆動鋼架的撞擊熱區內，導致人員與傷患暴露於二次災害。",
            instructorHint: "致命紅線（手冊 p.159–160, p.169）：收集點（CCP）與治療區必須設於安全冷區，絕不可靠近未排除電油與坍塌風險之熱區（BE-1）。"
          }
        ],
        volunteer: [
          {
            id: "c5_n1_vol_cold",
            geomId: "zone_cold",
            label: "建議老顧把收集點設在外圍高處遮雨騎樓，並整理好電油危害、約 12 人傷患數與單向動線供學長立刻無線電回報增援",
            stats: { safety: 14, control: 15, team: 14, stress: -4 },
            ppeOn: ["methane_cold"],
            flags: { hazardsCleared: true, coldZoneGood: true, methaneReported: true },
            competency: "c5_4s_coldzone",
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧立刻把你的觀察原封不動報進勤指中心，不到五秒無線電就覆誦加派救助車、水箱車與 4 台支援救護車！\n老顧點頭：「協勤能幫主手把危害、人數跟冷區動線一次盤清楚，等於幫全場搶回最關鍵的五分鐘！」"
            },
            next: "c5_node2_police_line"
          },
          {
            id: "c5_n1_vol_mid",
            geomId: "zone_mid",
            label: "先在市場入口馬路中間鋪防水墊方便接人，等支援救護車開過來看到現場自然會再叫加派",
            stats: { safety: -40, control: -35, stress: 22 },
            triggerBE: "c5_be4_gridlock_chaos",
            mistake: "未提醒學長即刻回報 METHANE 且在入口車道設站，造成支援救護車與私人車輛在雨中卡死。",
            instructorHint: "致命紅線（教科書 p.420–421）：切忌等後續車到場才回報，且入口車道不可當收集點以免阻斷救援動線（BE-4）。"
          },
          {
            id: "c5_n1_vol_hot",
            geomId: "zone_hot",
            label: "貨車旁邊有鐵皮棚可以擋雨、又不用搬太遠，直接拉芝薇過去鋪墊子收傷患",
            stats: { safety: -60, control: -20, stress: 24 },
            triggerBE: "c5_be1_hotzone_shock",
            mistake: "將無防護協勤與收集點帶入垂落電線積水與傾斜鋼架的撞擊熱區。",
            instructorHint: "致命紅線（手冊 p.159–160）：熱區嚴禁無防護協勤與設站作業（BE-1）。"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 2：警消接合 ＋ 林芝薇首次志工實戰的冷區紅線拉扯
    // =========================================================================
    c5_node2_police_line: {
      id: "c5_node2_police_line",
      chapter: "節點 2：警消接合與冷區防線",
      type: "choice",
      scene: "c5_market_crash_rain",
      speaker: "nurse",
      leftChar: "police_tense",
      rightChar: "c5_nurse_rain_tense",
      activeSide: "right",
      dynamicText: {
        emt: "三分鐘後，高剛警員與先遣消防救助車組火速趕抵拉起外圍封鎖線、著裝入內斷電並陸續將傷患由安全通道撤出。\n突然，披著反光背心的林芝薇盯著十公尺外暖區通道旁一名按著腿哭喊的民眾，急診室的反射動作一湧上來，拎起紗布就要跨過封鎖線往前衝：「{{playerName}}學長，那邊有人在噴血，我先過去壓住！」",
        volunteer: "高剛警員與先遣消防救助車組趕抵拉起封鎖線、著裝排除電油危害並陸續由安全通道撤出傷患。\n身旁剛報到不久的林芝薇看見暖區通道旁有人按著小腿呼救，院內反射動作發作、拎著紗布就要跨過封鎖線：「{{playerName}}學長，他流好多血，我先跑過去壓住！」"
      },
      roleChoices: {
        emt: [
          {
            id: "c5_n2_hold_nurse",
            label: "立刻叫停拉回林芝薇！向高剛確認安全通道與警戒線，明確指派她守住冷區騎樓接手撤出傷患與防失溫",
            stats: { safety: 12, control: 10, team: 12, stress: -3 },
            flags: { keptVolunteerSafe: true },
            competency: "c5_volunteer_line",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "高剛警員伸手穩住封鎖帶、朝你點點頭：「做得好！裡面棚架剛穩固好，著裝的救助弟兄十秒內就會把他抬出來交給你們！」\n林芝薇煞住腳步深吸一口氣，握緊筆記本：「對不起學長，剛剛腦袋一熱又差點忘了外面的規矩……我守冷區，撤出來的我馬上接手保暖跟記錄！」"
            },
            next: "c5_node3_triage"
          },
          {
            id: "c5_n2_let_nurse_go",
            label: "她是急診護理師止血最拿手，讓她低著頭快跑過去壓三十秒，等救助組抬出來剛好接手",
            stats: { safety: -18, control: -8, team: -10, stress: 14 },
            flags: { mciShortcut: true },
            mistake: "放任無頭盔與消防防護裝備的新進救護志工跨過封鎖線進入未完全解除風險之暖區。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧跟高剛同時大喊把芝薇攔在線邊！老顧臉色少見地沉了下來：「{{playerName}}，不管她在急診多資深，來到現場沒戴頭盔、沒裝備就是不能跨過這條線！石頭學長當年就是覺得『進去三十秒就好』！」\n林芝薇也嚇白了臉，立刻退回騎樓冷區就位。"
            },
            next: "c5_node3_triage"
          },
          {
            id: "c5_n2_scold_harsh",
            label: "大聲喝斥她搞不清楚狀況別添亂，要她把紗布放下站去最角落不要碰傷患",
            stats: { safety: 4, control: 2, team: -14, stress: 10 },
            flags: { keptVolunteerSafe: true },
            mistake: "雖守住封鎖線但口氣過於嚴厲未給明確冷區任務分工，徒增新進協勤焦慮並浪費冷區照護戰力。",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "林芝薇僵在原地低頭退後半步。老顧趕緊打圓場：「守線是對的，但急診護理師在冷區幫我們看趨勢、記時間跟防失溫超好用！芝薇別愣著，騎樓防潮墊交給妳盯緊，撤出來馬上接手！」"
            },
            next: "c5_node3_triage"
          }
        ],
        volunteer: [
          {
            id: "c5_n2_vol_hold",
            label: "一手拉住芝薇退回線後！跟高剛警員口頭確認安全通道，邀她一起在冷區鋪墊備妥止血與毛毯接應",
            stats: { safety: 12, control: 10, team: 14, stress: -3 },
            flags: { keptVolunteerSafe: true },
            competency: "c5_volunteer_line",
            response: {
              speaker: "nurse",
              leftChar: "police_tense",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "right",
              text: "高剛警員點頭致意：「封鎖線外安全，著裝救助弟兄正把人沿安全通道抬過來！」\n林芝薇吐了口氣拍拍胸口：「呼……還好{{playerName}}學長拉住我！在醫院習慣衝第一排，差點忘了我們兩個都只穿反光背心。走，我們把冷區接應點撐起來！」"
            },
            next: "c5_node3_triage"
          },
          {
            id: "c5_n2_vol_go_together",
            label: "看救助車已經進去了應該沒事，陪著芝薇一起快步跨過線幫忙壓住出血再一起抬出來",
            stats: { safety: -18, control: -8, team: -10, stress: 14 },
            flags: { mciShortcut: true },
            mistake: "兩名無防護裝備之協勤人員自行跨過警方封鎖線進入暖區，增加現場人員暴露與指揮混亂。",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "高剛警員立刻吹哨攔阻：「停住！沒有防護裝備跟指揮官放行，通通退回騎樓冷區！」老顧也在無線電裡補了一句：「別學我以前那個老學長硬衝，守住冷區就是幫大忙！」兩人趕緊退回冷區就位。"
            },
            next: "c5_node3_triage"
          },
          {
            id: "c5_n2_vol_freeze",
            label: "擔心跨職權指揮同梯志工，先原地回頭大喊叫老顧自己過來勸林芝薇",
            stats: { safety: 2, control: -6, team: -8, stress: 8 },
            flags: { keptVolunteerSafe: true, mciShortcut: true },
            mistake: "目睹夥伴即將跨入風險區時猶豫未即刻出聲制止，錯失第一拍同儕守望時機。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c5_nurse_rain_tense",
              activeSide: "left",
              text: "老顧遠遠喊停芝薇，回頭叮嚀你：「看到同伴要踩進危險區不用等指揮官，每個人當下都有權力先拉住人！現在冷區歸你們兩個一起顧好。」"
            },
            next: "c5_node3_triage"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：【實景互動 2】多重傷病患實景檢傷分類（OHCA 必列紅 A 非黑牌！）
    // =========================================================================
    c5_node3_triage: {
      id: "c5_node3_triage",
      chapter: "節點 3：多重傷病患實景檢傷分類",
      type: "triage_sim",
      scene: "c5_ccp_triage_rain",
      speaker: "partner",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "right",
      dynamicText: {
        emt: "救助車組沿安全通道陸續把傷患撤到遮雨騎樓冷區，清點全場共 12 名傷患，無線電回報首批 4 台支援救護車三分鐘內陸續抵達路口！\n郝衝蹲在最左側阿伯旁量完呼吸脈搏，手一抖抽出一張黑色傷票：「{{playerName}}，這位阿伯沒呼吸沒脈搏了……十幾個人受傷，我們是不是要照大量傷病患直接掛黑牌跳過？！」",
        volunteer: "救助車組陸續將傷患撤到騎樓冷區，全場清點 12 名傷患，無線電回報首批支援救護車三分鐘內就到路口！\n老顧授權你在冷區協助初級檢傷登錄。一旁的郝衝查完最左側阿伯手一抖，竟抽出一張黑色傷票：「{{playerName}}，這位阿伯沒呼吸沒脈搏了……十幾個人受傷，是不是直接掛黑牌先看下一個？！」"
      },
      triageSim: {
        sceneKey: "c5_ccp_triage_25d_bg",
        sceneAlt: "冷區遮雨騎樓 2.5D 立體傷患收集點移動檢傷場",
        bannerTitle: "2.5D 現場移動檢傷：點選人物走過去評估並掛牌",
        defaultNote: "現場共 12 人受傷、支援車組 3 分鐘內抵達。直接點擊場上傷患、路邊人群或騎樓空地移動（桌機亦可用 WASD／方向鍵走動）。",
        missNote: "你跨步在騎樓收集點內移動——點選防水墊上的傷患或右側路邊人群走近檢傷與分流。",
        submitLabel: "確認檢傷與分流結果 →",
        playerStart: { x: 18, y: 86 },
        seniorStart: { x: 24, y: 48 },
        seniorCprPos: { x: 37.2, y: 73.0, facing: -1 },
        playerSpriteSet: "emt",
        seniorSpriteSet: "gu",
        arena25d: {
          depthCurve: { minY: 20, maxY: 94, minScale: 0.72, maxScale: 1.06 },
          // 貼合遮雨騎樓內牆柱腳與外緣人行道緣石之斜向透視可行走多邊形（防穿鐵捲門、防踏積水馬路）
          walkablePolygon: [
            [5, 62],
            [22, 46],
            [48, 36],
            [74, 23],
            [94, 15],
            [95, 36],
            [80, 62],
            [73, 76],
            [55, 94],
            [10, 94],
            [5, 84]
          ],
          // 騎樓柱腳靜態障礙物（點擊走位與鍵盤走位會自動繞行柱子）
          pillars: [
            { id: "pillar_1", x: 35.5, y: 54.0, rx: 3.6, ry: 3.2 },
            { id: "pillar_2", x: 60.5, y: 34.8, rx: 3.0, ry: 2.6 }
          ],
          puddleZone: { minX: 44, maxX: 98, minY: 42, maxY: 98 }
        },
        crowdHotspot: {
          id: "crowd_walk",
          title: "路邊準備攔計程車的輕傷民眾",
          spriteKey: "c5_sp_crowd",
          spriteWidth: 14,
          x: 86, y: 76,
          standX: 72, standY: 72,
          greenPos: { x: 13, y: 63 },
          doneTag: "已引導綠區",
          actionNote: "你快步走近路邊大聲吹哨喊話：「能自己走路的民眾，全部跟我移動到左側騎樓安全綠區坐著登記！請不要自己攔計程車，以免把最近的急診堵死、耽誤重傷救命！」這群輕傷民眾立刻轉身步行移往左側安全綠區。",
          obsText: "3 名手肘微擦傷、能自由行走的買菜民眾正焦急朝馬路探頭揮手想攔計程車直衝最近的急診。"
        },
        tags: [
          { id: "red_a", label: "紅 A（OHCA 復甦）", shortLabel: "紅 A", tone: "reda" },
          { id: "red_b", label: "紅 B（重傷立即）", shortLabel: "紅 B", tone: "redb" },
          { id: "yellow", label: "黃（中傷暫緩）", shortLabel: "黃", tone: "yellow" },
          { id: "green", label: "綠（輕傷可走）", shortLabel: "綠", tone: "green" },
          { id: "black", label: "黑（明顯死亡）", shortLabel: "黑", tone: "black" }
        ],
        patients: [
          {
            id: "pt1_ohca",
            name: "傷患 1（60 歲阿伯）",
            expectedTag: "red_a",
            fatalIfNotRedA: true,
            spriteKey: "c5_sp_pt1",
            pose: "lying",
            assessAction: "kneel",
            spriteWidth: 25,
            x: 39, y: 80,
            standX: 26, standY: 76,
            cprChestSocket: { u: 0.34, v: 0.38 },
            cprFacing: -1,
            findings: "剛被貨車氣浪推倒撞擊後倒地；【意識】無反應；【呼吸】打開呼吸道後仍無自發呼吸；【脈搏】無頸動脈搏動；【外觀】身體完整，無屍僵、焦黑、斷首或軀幹斷裂等明顯死亡徵象。提醒：全場 12 人、多車支援 3 分鐘內抵達！",
            instructorHint: "多重傷病患（未超載地區能量）＋無明顯死亡法定六徵象 → 必判「紅 A（第一優先急救復甦）」，不可判黑牌！"
          },
          {
            id: "pt2_bleed",
            name: "傷患 2（40 歲男性）",
            expectedTag: "red_b",
            spriteKey: "c5_sp_pt2",
            assessAction: "kneel",
            spriteWidth: 14.5,
            x: 61, y: 58,
            standX: 52, standY: 60,
            findings: "無法自行行走；右小腿褲管持續湧出鮮紅動脈血；【呼吸】34 次／分（> 30）；【循環】皮膚濕冷蒼白、橈動脈微弱、微血管回填 3 秒；【意識】躁動逐漸模糊。",
            instructorHint: "呼吸 > 30、休克徵象合併動脈大出血 → 必判「紅 B（重傷立即處置與優先後送）」！"
          },
          {
            id: "pt3_fx",
            name: "傷患 3（50 歲婦人）",
            expectedTag: "yellow",
            spriteKey: "c5_sp_pt3",
            assessAction: "kneel",
            spriteWidth: 13.5,
            x: 79, y: 39,
            standX: 70, standY: 42,
            findings: "左小腿疑似閉鎖性骨折腫脹變形、無法自行行走；【呼吸】22 次／分；【循環】橈動脈清楚有力、微血管回填 < 2 秒、無大出血；【意識】清醒、能準確聽從指令點頭報出姓名。",
            instructorHint: "無法行走，但呼吸 < 30、橈動脈清楚、能聽從指令 → 「黃牌（中傷暫緩，但須持續動態再評估）」。"
          },
          {
            id: "pt4_minor",
            name: "傷患 4（28 歲年輕人）",
            expectedTag: "green",
            spriteKey: "c5_sp_pt4",
            assessAction: "idle",
            spriteWidth: 10.5,
            x: 73, y: 68,
            standX: 65, standY: 71,
            greenWalkPos: { x: 22, y: 59 },
            findings: "前額擦挫傷輕微紅腫、已無明顯出血；聽到口令能自行穩定站立與行走，意識清楚、對答流利。",
            instructorHint: "具行走能力且無危及生命傷勢 → 「綠牌（輕傷可走，掛牌後引導步行移往左側騎樓綠區）」。"
          }
        ],
        outcomes: {
          emt: {
            perfect: {
              label: "完成多重傷病患檢傷分類（紅 A／紅 B／黃／綠）並引導路邊輕傷群移往綠區",
              stats: { safety: 10, control: 16, team: 12, stress: -5 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, triageAllPerfect: true, crowdDirected: true },
              competency: "c5_triage_reda",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "你一把按住郝衝拿著黑卡的手：「這場只有十二人、支援車馬上就到，不是系統崩潰的大災難！阿伯又沒有明顯死亡徵象，掛『紅 A』馬上壓胸貼電擊片！」\n老顧已經跪下展開高品質壓胸，語氣帶著讚許：「對極了！多重傷病患 OHCA 是紅 A 不是黑牌！郝衝接手跟我做紅 A 復甦，{{playerName}}，你立刻接手旁邊噴血那位紅 B 上止血帶！」"
              },
              next: "c5_node4_tourniquet"
            },
            buddy_assist_crowd: {
              label: "完成四名傷患檢傷分類（紅 A／紅 B／黃／綠），由高默契搭檔林芝薇即時補位管制路邊輕傷群",
              stats: { safety: 8, control: 12, team: 10, stress: -2 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, crowdDirected: true, buddyAssistCrowd: true, buddyAssistAny: true },
              competency: "c5_triage_reda",
              response: {
                speaker: "nurse",
                leftChar: "senior_smile",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "right",
                text: "【團隊高默契互助！】你果斷把阿伯判「紅 A」攔下黑卡並精準分完四名傷患，正要轉身時，林芝薇早一步察覺騎樓邊有三位輕傷民眾要攔計程車，立刻吹哨笑著把人全帶回綠區：「{{playerName}}學長專心顧重傷，路邊這幾位我幫你攔下來登記好了，不能讓他們塞爆最近急診！」\n老顧已經展開紅 A 壓胸：「默契不錯！現在立刻換你接手那位紅 B 上止血帶！」"
              },
              next: "c5_node4_tourniquet"
            },
            partial: {
              label: "完成紅 A 檢傷守住底線，但部分中輕傷分級或路邊輕傷管制仍有漏項",
              stats: { safety: 2, control: 4, team: 2, stress: 6 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, mciShortcut: true },
              competency: "c5_triage_reda",
              mistake: "已正確將多重傷病患 OHCA 列為「紅 A」啟動復甦，但部分紅 B／黃／綠分類或路邊輕傷管制有缺漏，由老顧與芝薇現場補位修正。",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "left",
                text: "老顧一邊按胸一邊提醒：「至少你守住了最關鍵的『紅 A』沒亂掛黑牌，救回阿伯一線生機！不過中輕傷分級跟路邊要攔車的綠牌漏了幾拍，剛已請芝薇補上分流——現在別耽誤，立刻幫右邊那位動脈出血的紅 B 上止血帶！」"
              },
              next: "c5_node4_tourniquet"
            },
            be_ohca: {
              label: "將無明顯死亡徵象之多重傷病患 OHCA 誤判為黑牌或未列紅 A 復甦",
              stats: { safety: -25, control: -55, stress: 25 },
              triggerBE: "c5_be2_black_tag_ohca",
              mistake: "於支援能量可支應之多重傷病患現場，將無明顯死亡六項徵象之 OHCA 傷患誤掛黑牌（或未列紅 A 復甦），錯失黃金搶救時間。"
            }
          },
          volunteer: {
            perfect: {
              label: "協助完成多重傷病患檢傷分類（紅 A／紅 B／黃／綠）並主動引導路邊輕傷群至綠區",
              stats: { safety: 10, control: 16, team: 14, stress: -5 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, triageAllPerfect: true, crowdDirected: true },
              competency: "c5_triage_reda",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "你一把按住郝衝的黑卡：「學長，全場才十二人、支援車三分鐘就到，阿伯沒明顯死亡徵象，這是多重傷病患要列『紅 A』馬上復甦！」\n老顧立刻跪地壓胸、眼神發亮：「協勤點醒得太關鍵了！我跟郝衝先顧紅 A，{{playerName}}，我現場授權你跟芝薇立刻幫旁邊那位紅 B 上止血帶、顧好保暖！」"
              },
              next: "c5_node4_tourniquet"
            },
            buddy_assist_crowd: {
              label: "完成四名傷患檢傷分類（紅 A／紅 B／黃／綠），由林芝薇主動補位攔下路邊輕傷群",
              stats: { safety: 8, control: 12, team: 12, stress: -2 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, crowdDirected: true, buddyAssistCrowd: true, buddyAssistAny: true },
              competency: "c5_triage_reda",
              response: {
                speaker: "nurse",
                leftChar: "senior_smile",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "right",
                text: "【團隊高默契互助！】你及時擋下黑卡把阿伯列為「紅 A」並分完四名傷患，林芝薇隨即默契補位，跑去騎樓邊把準備攔車的三位輕傷民眾全帶回綠區坐好：「{{playerName}}學長放心，路邊那幾位我攔下來了！」\n老顧接手紅 A 壓胸並授權：「{{playerName}}，馬上幫旁邊流血那位紅 B 上止血帶！」"
              },
              next: "c5_node4_tourniquet"
            },
            partial: {
              label: "守住紅 A 檢傷底線，但部分中輕傷分級或輕傷管制仍有漏項",
              stats: { safety: 2, control: 4, team: 4, stress: 6 },
              ppeOn: ["triage_reda"],
              flags: { triageRedACorrect: true, mciShortcut: true },
              competency: "c5_triage_reda",
              mistake: "已正確提醒將多重傷病患 OHCA 列「紅 A」，但部分黃／綠判定或路邊輕傷管制漏項，由學長與芝薇現場補位。",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "left",
                text: "老顧點頭肯定：「擋下黑卡改列紅 A 這一拍價值連城！其餘中輕傷分級跟綠區引導剛已補齊。我授權你跟芝薇立刻先處理旁邊右小腿大出血的紅 B 傷患！」"
              },
              next: "c5_node4_tourniquet"
            },
            be_ohca: {
              label: "同意將無明顯死亡徵象之多重傷病患 OHCA 掛黑牌或未列紅 A 復甦",
              stats: { safety: -25, control: -55, stress: 25 },
              triggerBE: "c5_be2_black_tag_ohca",
              mistake: "於支援能量可支應之多重傷病患現場，未阻止將無明顯死亡六徵象之 OHCA 誤判黑牌，錯失紅 A 復甦時機。"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 4：【實景互動 3】冷區止血帶教科書 A–D 三階段實景操作＋防失溫（步驟 E 於節點 6 交班）
    // =========================================================================
    c5_node4_tourniquet: {
      id: "c5_node4_tourniquet",
      chapter: "節點 4：冷區止血帶（動作 A–D）與防失溫",
      type: "tourniquet_sim",
      scene: "c5_act_tourniquet_base",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "c5_nurse_rain_tense",
      activeSide: "left",
      dynamicText: {
        emt: "老顧與剛趕到的支援車組接手紅 A 復甦並已貼上電擊片。你蹲到紅 B 傷患旁——右小腿持續湧血、全身在雨中發抖打顫。眼前備妥旋緊式止血帶、油性筆與保暖毛毯，直接點擊畫面依標準流程實作處置！",
        volunteer: "老顧與首批支援車組接手紅 A 復甦，授權你在冷區跟林芝薇協力為紅 B 傷患止血保暖：「照訓練動作一步步做確實，別漏了遠端脈搏確認、收整時間跟雨天保暖！」直接點擊畫面實作處置。"
      },
      tourniquetSim: {
        baseSceneKey: "c5_act_tourniquet_base",
        midSceneKey: "c5_act_tourniquet_mid",
        doneSceneKey: "c5_act_tourniquet_done",
        bannerTitle: "止血帶實景操作：點擊畫面各部位完成定位、拉緊、旋桿、確脈與註記",
        doneBanner: "止血帶 A–D 步驟與雨天保暖皆已完成，確認畫面後推進下一步！",
        submitLabel: "完成止血處置，推進現場分流 →",
        defaultNoteByRole: {
          emt: "直接點擊腿部適當位置放置止血帶，並依序操作日字環束帶、旋桿、C 型固定槽、足背遠端脈搏、油性筆與保暖毛毯。",
          volunteer: "經學長授權於冷區協助止血：點擊畫面中腿部定位、日字環、旋桿、C 型固定槽、足背脈搏、油性筆與保暖毛毯。"
        },
        missNote: "點擊畫面中的腿部位置、日字環束帶、旋桿、C 型固定槽、遠端足背、油性筆或保暖毛毯進行處置。",
        requiredTaskIds: [
          "tq_place",
          "tq_strap_tight",
          "tq_wind",
          "tq_clip_rod",
          "tq_pulse_check",
          "tq_tuck_velcro",
          "tq_time",
          "tq_blanket"
        ],
        beIfMissingAny: ["tq_place", "tq_strap_tight", "tq_wind", "tq_clip_rod"],
        optionalAssistTaskId: "tq_time",
        outcomes: {
          emt: {
            perfect: {
              label: "完整落實止血帶 A–D 步驟（近心端 5–8 cm、穿日字環拉緊先不入槽、旋桿旋緊入槽、確認遠端無脈、收整橫向魔鬼氈寫 17:51）與防失溫",
              stats: { safety: 10, control: 15, team: 10, stress: -4 },
              ppeOn: ["tourniquet_warm"],
              flags: { tourniquetPerfect: true, tourniquetTimeMarked: true, warmBlanketApplied: true },
              competency: "c5_tourniquet",
              response: {
                speaker: "nurse",
                leftChar: "senior_smile",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "right",
                text: "林芝薇壓穩毛毯邊角、看著乾爽不再滲血的繃帶鬆口氣：「近心端定位、穿環拉緊先不入槽、旋桿先入槽再摸足背沒脈搏、收整束帶寫上 17:51 一次做滿！剛複量血壓 92/58、心跳降回 118，後送車一到就能直接上床！」"
              },
              next: "c5_node5_wheel"
            },
            buddy_assist_time: {
              label: "完成止血帶定位、拉緊、旋桿入槽、遠脈確認與收整，由高默契搭檔郝衝即時遞筆補寫 17:51",
              stats: { safety: 8, control: 11, team: 10, stress: -1 },
              ppeOn: ["tourniquet_warm"],
              flags: { tourniquetPerfect: true, tourniquetTimeMarked: true, buddyAssistTime: true, buddyAssistAny: true },
              competency: "c5_tourniquet",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "left",
                text: "【團隊高默契互助！】你剛收整剩餘束帶黏上橫向魔鬼氈並確認遠端無脈，交棒完紅 A 的郝衝一把遞來油性筆喊住你：「欸{{playerName}}！時間還沒寫啦，待會到院急診醫師一定要看幾點綁的！」你立刻在橫向魔鬼氈上寫下「17:51」。"
              },
              next: "c5_node5_wheel"
            },
            partial: {
              label: "成功於近心端旋緊止血並固定旋桿，但遺漏遠端脈搏確認、剩餘束帶收整、時間註記或保暖",
              stats: { safety: 3, control: 5, team: 2, stress: 5 },
              ppeOn: ["tourniquet_warm"],
              flags: { mciShortcut: true },
              competency: "c5_tourniquet",
              mistake: "止血帶雖成功於近心端旋緊止血並入槽，但遺漏遠端脈搏確認、剩餘束帶入槽收整與橫向魔鬼氈、註記時間「17:51」或雨天保暖其中一項以上，由林芝薇現場補上。",
              response: {
                speaker: "nurse",
                leftChar: "senior_calm",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "right",
                text: "林芝薇趕緊蹲下來補摸足背確認遠端無脈、把剩餘束帶收整黏上橫向魔鬼氈寫好「17:51」並拉上毛毯：「{{playerName}}學長，出血有壓住超關鍵，但剛才漏了幾步收尾跟保暖，我幫你補齊囉，下回一次順完更穩！」"
              },
              next: "c5_node5_wheel"
            },
            be: {
              label: "未於近心端 5–8 cm 定位、未穿日字環拉緊或未旋緊旋桿入 C 型固定槽即結束處置",
              stats: { safety: -35, control: -45, stress: 25 },
              triggerBE: "c5_be3_bleed_shock",
              mistake: "肢體動脈大出血未完成近心端定位、穿日字環拉緊服貼、旋緊旋桿至出血停止或未固定於 C 型固定槽，導致持續失血惡化為低血容性休克。"
            }
          },
          volunteer: {
            perfect: {
              label: "在學長授權下完整落實止血帶 A–D 步驟（定位、拉緊不入槽、旋桿入槽、確認遠端無脈、收整寫 17:51）與雨天保暖",
              stats: { safety: 10, control: 15, team: 12, stress: -4 },
              ppeOn: ["tourniquet_warm"],
              flags: { tourniquetPerfect: true, tourniquetTimeMarked: true, warmBlanketApplied: true },
              competency: "c5_tourniquet",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "left",
                text: "老顧瞥過來確認了一眼足背無脈、收整好的橫向魔鬼氈與「17:51」字樣，比了個讚：「A 到 D 每一步都紮實！你們兩個在冷區把這名紅 B 穩住，幫整組扛下了最硬的一關。」"
              },
              next: "c5_node5_wheel"
            },
            buddy_assist_time: {
              label: "完成止血帶定位、拉緊、旋桿入槽、遠脈確認與收整，由高默契搭檔郝衝遞筆提醒補寫 17:51",
              stats: { safety: 8, control: 11, team: 12, stress: -1 },
              ppeOn: ["tourniquet_warm"],
              flags: { tourniquetPerfect: true, tourniquetTimeMarked: true, buddyAssistTime: true, buddyAssistAny: true },
              competency: "c5_tourniquet",
              response: {
                speaker: "partner",
                leftChar: "partner_eager",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "left",
                text: "【團隊高默契互助！】你剛把剩餘束帶收整黏上橫向魔鬼氈並摸完足背確認無脈，郝衝跑過來順手塞給你油性筆：「讚喔血停了！欸差最後一筆——時間快寫上去，等等到院交班醫師一定問！」你立刻補寫「17:51」。"
              },
              next: "c5_node5_wheel"
            },
            partial: {
              label: "成功止血並固定旋桿，但漏做遠端脈搏確認、剩餘束帶收整、時間註記或保暖",
              stats: { safety: 3, control: 5, team: 4, stress: 5 },
              ppeOn: ["tourniquet_warm"],
              flags: { mciShortcut: true },
              competency: "c5_tourniquet",
              mistake: "止血帶雖成功於近心端旋緊止血並入槽，但遺漏確認遠端脈搏、剩餘束帶收整黏上橫向魔鬼氈、註記時間「17:51」或覆蓋保暖毛毯，由林芝薇現場提醒補齊。",
              response: {
                speaker: "nurse",
                leftChar: "senior_calm",
                rightChar: "c5_nurse_rain_tense",
                activeSide: "right",
                text: "林芝薇順手補摸足背確認無脈、收整束帶黏好橫向魔鬼氈寫上「17:51」並拉緊毛毯：「血有止住好險！下回記得遠端脈搏、收整魔鬼氈、寫時間跟保暖一次做完才算完整喔。」"
              },
              next: "c5_node5_wheel"
            },
            be: {
              label: "未完成近心端定位、穿環拉緊或未旋緊旋桿入 C 型固定槽即送出處置",
              stats: { safety: -35, control: -45, stress: 25 },
              triggerBE: "c5_be3_bleed_shock",
              mistake: "肢體動脈大出血未完成近心端定位、穿日字環拉緊服貼或未旋緊旋桿固定於 C 型固定槽，導致休克惡化。"
            }
          }
        }
      }
    },

    // =========================================================================
    // 節點 5：R1 119 現場無線電突發插播（四頻道零劇透，高壓 ≥ 70 自動縮時 10s）
    // =========================================================================
    c5_node5_wheel: {
      id: "c5_node5_wheel",
      chapter: "節點 5：119 現場無線電突發插播",
      type: "wheel",
      scene: "c5_ccp_triage_rain",
      speaker: "dispatch",
      leftChar: "senior_serious",
      rightChar: "police_tense",
      activeSide: "left",
      text: "首批四台支援救護車已抵達外圍接駁點，現場準備依紅 A、紅 B、黃、綠順序分流後送——就在節奏最緊繃的這一秒，肩上無線電突然切進一則緊急插播！"
    },

    // --- 突發 A：圍觀路人衝近拍急救直播（隱私保護＋警力勸離） ---
    c5_eventA_intro: {
      id: "c5_eventA_intro",
      chapter: "突發頻道・甲：騎樓封鎖線外異狀",
      type: "choice",
      isCrisisNode: true,
      scene: "c5_ccp_triage_rain",
      speaker: "police",
      leftChar: "police_tense",
      rightChar: "c5_nurse_rain_tense",
      activeSide: "left",
      text: "兩名撐傘路人趁著擔架調度鑽到封鎖線邊緣，把手機舉得老高直拍正在急救的紅 A 傷患，還邊大聲念直播留言：「大家快看現場好慘！」一旁家屬氣得要衝上去搶手機！",
      choices: [
        {
          id: "c5_evA_shield_police",
          label: "請芝薇拉起防水布／毛毯遮擋病人隱私，同步通報高剛警員依序勸離圍觀群眾、自己絕不與路人推擠",
          stats: { safety: 10, control: 12, team: 10, stress: -3 },
          response: {
            speaker: "police",
            leftChar: "police_tense",
            rightChar: "c5_nurse_rain_tense",
            activeSide: "left",
            text: "高剛立刻上前將圍觀民眾請退到封鎖線十公尺外，林芝薇順手拉開隔簾布護住急救區隱私：「醫療隱私跟現場秩序都守住了，也沒有多添衝突！」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evA_grab_phone",
          label: "立刻衝過去拍掉路人手機大聲喝斥刪除影片，免得傷患畫面流出被公審",
          stats: { safety: -12, control: -10, team: -8, stress: 14 },
          flags: { mciShortcut: true },
          mistake: "救護人員與圍觀民眾發生肢體搶奪衝突，不僅分心影響傷患照護，更易衍生執勤傷害與法律糾紛（手冊 p.189）。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "police_tense",
            activeSide: "left",
            text: "高剛趕緊把你拉開接手勸離。老顧皺眉叮嚀：「保護病人隱私是對的，但動手搶手機只會讓我們自己捲進衝突跟妨害秩序！把圍觀交給警察，我們先遮擋、穩住病人。」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evA_ignore",
          label: "現在救人比較要緊，先別管他們拍什麼，低頭繼續把擔架推上車就好",
          stats: { safety: -4, control: -10, team: -4, stress: 8 },
          flags: { mciShortcut: true },
          mistake: "放任圍觀者近距離直播侵入急救區，未通知警力維護醫療隱私與現場作業空間（手冊 p.189–190）。",
          response: {
            speaker: "nurse",
            leftChar: "police_tense",
            rightChar: "c5_nurse_rain_tense",
            activeSide: "right",
            text: "家屬跟圍觀者差點在擔架旁扭打起來，還好高剛及時衝來隔開。林芝薇低聲說：「病人隱私跟家屬情緒也是現場安全的一部分，早一步請警察清開就不會亂成一團。」"
          },
          next: "c5_node6_handover"
        }
      ]
    },

    // --- 突發 B：原先黃牌傷患突然安靜、呼吸飆至 34（動態次級再檢傷） ---
    c5_eventB_intro: {
      id: "c5_eventB_intro",
      chapter: "突發頻道・乙：冷區角落病情驟變",
      type: "choice",
      isCrisisNode: true,
      scene: "c5_ccp_triage_rain",
      speaker: "nurse",
      leftChar: "senior_serious",
      rightChar: "c5_nurse_rain_tense",
      activeSide: "right",
      text: "林芝薇突然急喊：「{{playerName}}學長！剛剛掛黃牌那個小腿骨折的阿姨本來一直喊痛，這兩分鐘突然整個人安靜下來、臉色變灰白、呼吸飆到每分鐘 34 下、皮膚又濕又冷！」",
      choices: [
        {
          id: "c5_evB_upgrade_redb",
          label: "立刻從呼吸道重新評估並將她升級為「紅 B」！拉高氧氣、積極保暖並立即通知後送官調前送醫順序",
          stats: { safety: 10, control: 15, team: 12, stress: -4 },
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c5_nurse_rain_tense",
            activeSide: "left",
            text: "老顧立刻把第二台待命救護車調給阿姨：「檢傷從來不是貼完一次就結案！突然安靜、呼吸飆破三十就是隱性內出血休克的早期警訊，妳跟{{playerName}}這波動態再評估直接救了她一命！」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evB_keep_yellow",
          label: "她剛剛已經初級檢傷掛黃牌了，先讓她躺著多休息五分鐘，照原定清單把紅牌全送完再輪她",
          stats: { safety: -14, control: -18, team: -8, stress: 14 },
          flags: { mciShortcut: true },
          mistake: "誤認初級檢傷結果固定不變，未辨識「突然安靜＋呼吸速率 > 30＋濕冷」之急性休克惡化警訊並升級檢傷（手冊 p.88；教科書 p.425）。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c5_nurse_rain_tense",
            activeSide: "left",
            text: "不到兩分鐘阿姨血壓掉到 76/48，老顧緊急喊停原排程把她拉上車：「記牢了，傷患病情會隨時變化，突然不喊痛往往不是變好而是快休克了，治療區一定要持續做次級再檢傷！」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evB_give_water",
          label: "可能是淋雨又受驚嚇低血糖，先倒半杯溫開水讓她喝兩口壓壓驚再觀察看看",
          stats: { safety: -12, control: -14, team: -6, stress: 12 },
          flags: { mciShortcut: true },
          mistake: "疑似內出血休克且意識轉差之外傷傷患不可經口給水（增加嘔吐嗆吸與後續緊急手術風險），須立即升級紅 B 後送。",
          response: {
            speaker: "nurse",
            leftChar: "senior_serious",
            rightChar: "c5_nurse_rain_tense",
            activeSide: "right",
            text: "林芝薇立刻伸手攔住水杯：「學長不能喝水！她疑似內出血快休克、到院可能要立刻進開刀房，給水會嗆到又影響麻醉，馬上升級紅 B 給氧優先送醫！」"
          },
          next: "c5_node6_handover"
        }
      ]
    },

    // --- 突發 C：輕傷家屬肉身攔住支援救護車（後送分流與防單院壅塞） ---
    c5_eventC_intro: {
      id: "c5_eventC_intro",
      chapter: "突發頻道・丙：接駁點攔車衝突",
      type: "choice",
      isCrisisNode: true,
      scene: "c5_market_crash_rain",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "police_tense",
      activeSide: "left",
      text: "剛倒車進接駁點的高級救護車被兩名情緒激動的輕傷家屬拍打車門攔住，大喊「我媽手擦傷流血了先送我們去巷口那家大醫院！」後方等待載運紅 A／紅 B 的動線眼看又要塞住！",
      choices: [
        {
          id: "c5_evC_divert_triage",
          label: "穩住語氣同理安撫並請高剛協助引離車道，堅持由紅 A／紅 B 優先搭救護車並分散後送不同責任醫院，輕傷待統一評估分流",
          stats: { safety: 10, control: 14, team: 10, stress: -3 },
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "police_tense",
            activeSide: "left",
            text: "高剛溫和將家屬帶回遮雨綠區，老顧對無線電點頭：「分流得漂亮！紅 A 送最近重度急救責任醫院、紅 B 分流到另一家創傷中心，才不會把單一急診全部塞爆！」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evC_let_board",
          label: "為了快點平息吵鬧讓車道通暢，先讓兩位輕傷家屬擠上救護車副座一起載去最近那家醫院",
          stats: { safety: -30, control: -35, stress: 22 },
          triggerBE: "c5_be4_gridlock_chaos",
          mistake: "放任輕傷佔用高階救護車資源且全數集中送往單一最近醫院，造成重傷延誤與急診壅塞。",
          instructorHint: "致命紅線（教科書 p.427, p.431）：多重／大量傷病患必須依檢傷等級排定後送順序並跨院分流，不可讓輕傷擠佔重傷救護車與單一急診量能（BE-4）。"
        },
        {
          id: "c5_evC_argue_loud",
          label: "直接對著家屬大吼不要妨礙公務，要求他們全部自己叫計程車去急診不要煩救護車",
          stats: { safety: -8, control: -10, team: -10, stress: 12 },
          flags: { mciShortcut: true },
          mistake: "與激動家屬正面對嗆且放任輕傷自行搭車湧入最近急診，易升高衝突並造成鄰近急診壅塞（教科書 p.431）。",
          response: {
            speaker: "police",
            leftChar: "senior_calm",
            rightChar: "police_tense",
            activeSide: "right",
            text: "高剛趕忙出面打圓場才把火氣壓下去。老顧搖頭：「語氣降下來、用安撫加引導才不會激化衝突；而且綠牌輕傷一窩蜂自己搭計程車去最近急診，一樣會害急診室爆掉！」"
          },
          next: "c5_node6_handover"
        }
      ]
    },

    // --- 突發 D：雨勢轉強、外圍傾斜看板發出金屬撕裂聲（動態擴大撤退線） ---
    c5_eventD_intro: {
      id: "c5_eventD_intro",
      chapter: "突發頻道・丁：強風雨中結構異響",
      type: "choice",
      isCrisisNode: true,
      scene: "c5_market_crash_rain",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "left",
      text: "雨勢突然轉大，一陣怪風灌進市場口！貨車斜前方原本沒動靜的高掛鐵皮看板突然喀啦一聲往下傾斜十度，正下方五公尺就是剛才救護器材臨時擺放點！",
      choices: [
        {
          id: "c5_evD_expand_zone",
          label: "立刻大喊警戒並帶隊把人員與傷患再往騎樓內側後撤五公尺、通知指揮官擴大封鎖線，器材放著別回去撿",
          stats: { safety: 14, control: 12, team: 10, stress: -4 },
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "三秒後看板一角轟然垂落砸在空無一人的積水上！郝衝倒抽一口氣：「媽呀差點砸到！」老顧穩聲說：「現場安全永遠是動態的——器材砸壞消防局再買就有，弟兄少一個補不回來。」"
          },
          next: "c5_node6_handover"
        },
        {
          id: "c5_evD_grab_bag",
          label: "那袋急救包裡有備用止血帶跟監視器很貴，快步衝過去一秒抓回來再退",
          stats: { safety: -55, control: -15, stress: 25 },
          triggerBE: "c5_be1_hotzone_shock",
          mistake: "為搶救財物器材折返結構不穩墜落風險區，將人員性命置於二次坍塌威脅下（手冊 p.169）。",
          instructorHint: "致命紅線（手冊 p.169、教科書 p.451）：環境風險隨時可能由暖轉熱，絕對不可為了器材重返不安全區域（BE-1）。"
        },
        {
          id: "c5_evD_watch_only",
          label: "看板還離收集點有五公尺應該砸不到這裡，原地派一個人盯著看就好不用動傷患",
          stats: { safety: -12, control: -8, team: -6, stress: 12 },
          flags: { mciShortcut: true },
          mistake: "面對明顯結構失穩警兆未即時擴大安全警戒與後撤，憑運氣賭墜落範圍。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧當機立斷吹哨喝令全員再往內退五公尺——下一秒鐵片彈飛擦過方才器材袋的位置！老顧語氣沉重：「永遠別跟鋼架賭它會往哪邊掉，聽到異響先退再說。」"
          },
          next: "c5_node6_handover"
        }
      ]
    },

    // =========================================================================
    // 節點 6：後送交接（ISBAR 隱藏字母五段順序組句交班）
    // =========================================================================
    c5_node6_handover: {
      id: "c5_node6_handover",
      chapter: "節點 6：責任醫院急診・結構化交班",
      type: "isbar_order",
      scene: "c4_er_triage_counter",
      speaker: "doctor",
      leftChar: "c2_er_doctor",
      rightChar: "senior_calm",
      activeSide: "left",
      dynamicText: {
        emt: "所有重傷已完成跨院分流後送，你們這組將右小腿動脈出血的紅 B 傷患穩穩送進責任醫院急診室。\n檢傷醫師推來備血與外傷團隊：「辛苦了！現場好幾個傷患，請照順序報一下這位傷患的傷勢、趨勢跟止血帶時間！」",
        volunteer: "所有重傷已完成跨院分流後送，你們隨車將紅 B 傷患送抵責任醫院急診。老顧讓你練習當面做完整交班。\n檢傷醫師點頭：「辛苦了，請照順序報一下這位傷患的現況、背景趨勢跟止血帶時間！」"
      },
      isbarConfig: {
        prompt: "請依標準交班順序，依序點選下方 5 個段落湊成完整急診交班（完成後點送出）：",
        segments: [
          {
            id: "I",
            stepLabel: "I・自我介紹",
            text: "醫師您好，我是本轄分隊執勤人員 {{playerName}}，剛從黃昏市場貨車衝撞多重傷病患現場分流後送一位紅 B 傷患。",
            instructorHint: "第 1 步 I（Introduction 自我介紹）：表明單位、執勤身分與案件來源（手冊 p.92；參考教科書 p.351）。"
          },
          {
            id: "S",
            stepLabel: "S・情況",
            text: "40 歲男性，右小腿動脈撕裂大出血，目前血壓 96/60、心率 114、呼吸 24、意識已較方才清醒，出血已由止血帶控制。",
            instructorHint: "第 2 步 S（Situation 情況）：精簡回報病人基本資料、主訴與當前生命徵象（手冊 p.92）。"
          },
          {
            id: "B",
            stepLabel: "B・背景",
            text: "約 17:42 遭貨車衝撞倒地，初評時躁動、呼吸 34、皮膚濕冷；我們已於 17:51 在傷口近心端 5–8 公分上好止血帶、旋桿固定於 C 型固定槽且確認遠端足背脈搏消失，並覆蓋保暖毛毯防低體溫，過敏史目前未知。",
            instructorHint: "第 3 步 B（Background 背景／止血帶動作 E）：交代受傷機轉、趨勢、出血狀況與 17:51 止血帶時間及未知過敏史（手冊 p.92, p.99；教科書 p.260）。"
          },
          {
            id: "A",
            stepLabel: "A・評估",
            text: "評估為下肢動脈大出血合併初期低血容性休克，上止血帶後循環趨穩；頭胸腹初檢暫無明顯外出血，但仍須警惕隱性內傷與雨天失溫。",
            instructorHint: "第 4 步 A（Assessment 評估）：說明嚴重度研判、處置後反應與已排除部位（手冊 p.92）。"
          },
          {
            id: "R",
            stepLabel: "R・建議",
            text: "建議立即接手外傷小組評估、檢視 17:51 綁紮之止血帶與備血處置；另通報院方，現場其餘紅 A 與黃牌傷患已分流送往其他責任醫院。",
            instructorHint: "第 5 步 R（Recommendation 建議）：明確提出急診後續處置建議與現場跨院分流資訊（手冊 p.92）。"
          }
        ],
        correctOrder: ["I", "S", "B", "A", "R"],
        onSuccess: {
          stats: { safety: 8, control: 14, team: 10, stress: -6 },
          flags: { sharpHandover: true },
          response: {
            speaker: "doctor",
            leftChar: "c2_er_doctor",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "急診醫師立刻記下「17:51 止血帶」並通知外傷團隊：「這段交班無可挑剔！從最初呼吸 34 到現在 24 的趨勢、止血帶精準時間、過敏史誠實報未知，連分流狀況都講清楚了，幫急診省下超多時間！」"
          },
          next: "c5_node7_react"
        },
        onWrongOrder: {
          stats: { safety: 2, control: 4, team: 2, stress: 4 },
          flags: { mciShortcut: true },
          mistake: "急診交班順序略顯跳躍（應依 I 自我介紹→S 情況→B 背景與止血帶時間趨勢→A 評估→R 建議），由老顧現場補述定錨（手冊 p.91–92；教科書 p.351）。",
          response: {
            speaker: "senior",
            leftChar: "c2_er_doctor",
            rightChar: "senior_calm",
            activeSide: "right",
            text: "老顧在旁順勢把止血帶 17:51 時間與變化趨勢再重申一次，醫師點頭接手病人。老顧拍拍你：「大案子結束腦袋還在轉，順序有點跳正常，下回記住照 {{correctOutline}} 依序報，急診接手最快。」"
          },
          next: "c5_node7_react"
        }
      }
    },

    // =========================================================================
    // 節點 7：返隊 REACT 同儕支援 ＋ 石守正（石頭學長）拄手杖正式登場！
    // =========================================================================
    c5_node7_react: {
      id: "c5_node7_react",
      chapter: "節點 7：返隊同儕支援與石頭學長",
      type: "choice",
      scene: "station_night",
      speaker: "narrator",
      leftChar: "c5_nurse_rain_tense",
      rightChar: "partner_shocked",
      activeSide: "none",
      typewriter: true,
      text: "晚上八點半，雨終於停了。救護車倒回分隊車庫，醫院回報紅 B 進開刀房已穩住、那位紅 A 阿伯則還在加護病房與死神拔河。\n沖洗擔架時，你注意到平常最愛講幹話的郝衝一聲不吭、盯著水溝發呆：「……早知道一開始跑快兩秒，阿伯會不會就不用插管？」旁邊的林芝薇抹著微紅的眼眶，手拿毛巾還在微微發抖。",
      choices: [
        {
          id: "c5_n7_react_good",
          label: "先停下洗車遞上溫水，拍肩肯定兩人「這不是你們的錯、已經做到最好」，陪著聊聊並提醒可善用分隊心理支持與 1925 專線",
          stats: { safety: 10, control: 8, team: 16, stress: -14 },
          flags: { reactSupported: true },
          competency: "c5_isbar_react",
          response: {
            speaker: "stone",
            scene: "station_night",
            leftChar: "c5_stone_stern",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "話才說完，車庫門口傳來清脆的手杖叩叩聲——花白平頭、穿著深灰舊防風衣的石守正（石頭學長）拎著兩大袋冒白煙的熱豆漿跟飯糰走了進來。\n「哼，顧安泉你這群後輩嘴巴比你當年還甜嘛。」石頭學長用鋁合金手杖輕敲了敲自己受傷的右膝，嘴角雖然硬著、眼神卻柔了下來：「聽清楚——十年前我也跑過一場雨夜大貨車連環撞。那時候沒等斷電穩固就自以為英雄衝進歪斜棚架下硬扛人，結果一根鋼梁滑下來，換我瘸著這條腿提早退下來。」站在一旁的老顧眼神微沉、垂在身側的指節悄悄扣緊，卻沒打斷前輩的話。\n他把熱豆漿塞進林芝薇跟郝衝發抖的手裡：「勇猛是一時的，安全才是全部。今天你們沒盲目衝熱區、沒對阿伯亂掛黑牌、回來還會彼此接住情緒——比我當年強多了。把熱豆漿喝完，全部弟兄，平安回家。」"
          },
          next: "ending_evaluation"
        },
        {
          id: "c5_n7_tough_out",
          label: "安慰他們跑消防本來就會看生死，勸兩人別想太多、忍一下睡一覺或下班喝兩杯就沒事了",
          stats: { safety: -4, control: -2, team: -10, stress: 10 },
          flags: { mciShortcut: true },
          mistake: "以「硬忍就好／喝酒解悶」回應重大現場後的急性壓力徵兆，忽略同儕心理支持與去污名化求助資源（手冊 Ch.11 p.208–210, p.216）。",
          response: {
            speaker: "stone",
            scene: "station_night",
            leftChar: "c5_stone_stern",
            rightChar: "senior_calm",
            activeSide: "left",
            text: "車庫門口突然傳來「叩！」一聲重重的手杖點地聲！花白平頭的石頭學長提著兩袋熱豆漿大步走進來，直接開罵：「誰教你們用喝酒硬扛過關的？！我當年就是膝蓋痛硬忍、心裡有畫面也硬忍，最後人跟心一起報銷！」\n老顧趕緊遞上熱豆漿接話：「學長說得對，硬扛不是抗壓性好。有閃回或睡不著隨時開口講、善用員工協助方案跟 1925 專線——勇猛是一時的，安全才是全部，先照顧好自己才能當彼此的靠山。」"
          },
          next: "ending_evaluation"
        },
        {
          id: "c5_n7_review_tech_only",
          label: "趁大家記憶還新鮮，立刻把點檢板跟檢傷紀錄攤在桌上逐條檢討剛才哪裡可以再快十秒",
          stats: { safety: 0, control: 2, team: -8, stress: 8 },
          flags: { mciShortcut: true },
          mistake: "在隊友明顯出現震驚、手抖與自責的急性壓力反應當下，急於追問技術缺失而未先進行心理急救與情緒正常化（手冊 p.210, p.216）。",
          response: {
            speaker: "stone",
            scene: "station_night",
            leftChar: "c5_stone_warm",
            rightChar: "senior_calm",
            activeSide: "left",
            text: "門口響起叩叩的手杖聲，石頭學長提著冒熱氣的豆漿飯糰直接往點檢板上一壓：「檢討表明天再寫會死喔？沒看到這兩個菜鳥手都在抖、眼神都直了！」\n石頭學長敲了敲自己的舊傷膝蓋，語氣硬邦邦卻塞給每人一杯熱豆漿：「先喝熱的、吃飯糰，告訴他們今天已經救下很多人了。勇猛是一時的，安全才是全部——人先穩住，明天才有力氣繼續出勤。」"
          },
          next: "ending_evaluation"
        }
      ]
    }
  }
};
