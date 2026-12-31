/**
 * 活著返隊｜All Buddies Come Back Home! — 第八卷劇本：《火線之外：滾燙的背影》
 * =========================================================================
 * 【設計基準與官方教材／工具依據（全數實查確認，零推測）】
 * 1. 案件主軸（十年鋼梁閃回 × 跟車逐段停煞 × 上風冷區 × 冷區急脫重裝降溫 × 藍籤藥物手冊攔停禁忌止痛針 × 後艙零拋射物鎖固）：
 *    - 幕一泛黃回憶閃回（c8_flashback_steel_beam）：100% 銜接卷五石頭學長右膝舊傷與夜話 #7 伏筆——
 *      十年前雨夜鐵皮倉儲起火歪斜，年輕衝動的老顧往裡搶進，壯年石頭學長一把將他推開、自己硬扛掉落鋼梁留下終身舊傷。
 *    - 深夜 22:40 悶濕夏夜，工業區連棟鐵皮工廠火警局部塌陷（全面去化災，聚焦火場外圍待命與負傷同袍救援）。
 *    - 跟車過紅燈逐段停煞（手冊 p.54）：隨水箱車車組出勤，前車過紅燈後不可緊跟搶快，須逐段停煞、按鳴喇叭。
 *    - 上風冷區 2.5D 立體配置（手冊 p.67, p.71–73 圖 4-2）：辨識風向濃煙往右下飄散，將救護站設於右上風無煙開闊處並留單向撤出路。
 *    - 冷區負傷同袍實景作業台（renderSequenceBenchSim｜c8_ff_cool_before → c8_ff_cool_after）：
 *      受困約 20 分鐘獲救之年輕消防弟兄核心耳溫 40.3°C 仍大量出汗（約半數運動型中暑仍會出汗，教科書 p.357）、
 *      口鼻微燻痕併輕微吸氣喘鳴、前臂局部二度灼傷、右小腿加壓仍滲血、頭盔右側有明顯撞擊凹痕。
 *      核心處置：急卸滾燙消防衣＋大量清水濡濕搧風「先降溫再送醫」（單塞冰袋不脫衣觸發 BE-2）、
 *      預充非再吸入純氧面罩（10–15 L/min 洗出 CO 並戒備吸入性嗆傷）、右小腿近心端 5–8 cm 止血帶高緊鎖扣記時、
 *      前臂灼傷鬆覆乾淨無菌紗布（不撕黏衣、不破水泡、不貼膠布）、測指尖血糖防中暑併低血糖。
 *    - 跨卷複用《分隊隨身藥物使用手冊》藍・創傷頁籤（renderDrugManualSim｜allowHoldOnly 模式）：
 *      上車後弟兄劇痛躁動（疼痛 8 分）但意識微混亂（GCS 13：E3V4M6）且頭盔有明確撞擊凹痕、吸氣微喘鳴。
 *      面對同梯詢問是否給予藍籤 #2 曲馬多止痛針（Tramadol），主角於後艙實景查核線索並翻閱藍籤 #2 正反面，
 *      依明確禁忌（GCS <14 或合併頭部創傷不得給藥、且須防呼吸抑制）果斷喊停不施打；放行則觸發 BE-3。
 *    - 開車前「零拋射物」鎖固作業台（renderSequenceBenchSim｜c8_cabin_unsecured → c8_cabin_zero_proj）：
 *      逐項落實手冊 p.75–77, p.80, p.98：擔架雙鎖點＋肩／骨盆束帶、生理監視器推入金屬底座鎖死、
 *      綠肩氧瓶束環扣緊確認氣量、長椅急救包與硬殼點檢板收納、後艙人員繫安全帶；漏鎖監視器或未告知起身觸發 BE-4。
 *    - 119 手持無線電 4 頻道途中突發：甲〈紅燈後段〉、乙〈聲音變輕〉（喘鳴突消失＝氣道幾近完全阻塞立即輔助通氣與預警插管）、
 *      丙〈起身的瞬間〉（手冊 p.75 解安全帶前先同步告知駕駛放慢避急煞）、丁〈另一頭的傷者〉（延伸藍籤 #3 傳明酸 TXA 3 小時內止血休克 vs 藍 #1 受困 4 小時）。
 *    - 凌晨 00:30 清洗區結局 CG（c8_end_honest_night）：老顧卸下十年心防，下小夜班換回深色便服外套的林芝薇（不穿護師服）拎熱豆漿來報喜。
 * 2. 官方教材依據：
 *    - 內政部消防署《救護安全手冊》（2026 年 7 月初版）：
 *      Ch.1（p.14–16 心理韌性與同袍支持）、Ch.3（p.54 車組跟車逐段停煞）、
 *      Ch.4（p.67, p.71–73 上風冷區與三區管制；p.75 醫療艙安全帶與起身告知駕駛；p.76–77, p.80 防範拋射物與監視器飛砸案例）、
 *      Ch.5（p.91–92 ISBAR 交班；p.98 開車前 7 項確認清單）。
 *    - 初／中級救護技術員《參考教科書》：
 *      Ch.5（p.141–143 止血與止血帶）、Ch.6–7（p.195–196, p.225 上呼吸道喘鳴警訊）、
 *      Ch.8（p.259–261 止血帶操作；p.262–265 灼燙傷分類與處置原則）、Ch.12（p.351 ISBAR）、
 *      Ch.13（p.356–359 冷熱急症「先降溫再送醫」、濡濕搧風、中暑併低血糖、避免過度輸液肺水腫）、
 *      Ch.14（p.390–391 顏面口鼻燻黑吸入性嗆傷與 100% 純氧、預防性插管警覺）。
 *    - 《分隊隨身藥物使用手冊》藍・創傷頁籤（#1 碳酸氫鈉、#2 曲馬多止痛、#3 傳明酸止血）。
 */
window.CASE_08 = {
  id: "case08_beyond_fireline",
  volumeTag: "第八卷",
  shortTitle: "火線之外",
  themeBadge: "火警外圍待命",
  title: "第八卷・火線之外：滾燙的背影",
  subtitle: "夏夜工廠火警外圍支援・冷區降溫、藍籤核藥與後艙安全防線",
  summary: "深夜 22:40 悶濕夏夜，工業區外圍鐵皮工廠傳出火警濃煙與局部塌陷通報，救護車奉派隨同水箱車前往支援。火光映在擋風玻璃上，老顧握著無線電的指節卻微微發白……",
  ppePanelLabel: "火場外圍與後艙安全紀錄（點擊看說明）",
  ppeSectionTitle: "火場外圍與後艙安全紀錄",
  ppeStatusLabels: { on: "已落實", off: "未檢核", offLong: "未檢核", unavailable: "不適用", unavailableLong: "不適用" },
  endingCgKey: "c8_end_honest_night",
  endingCgCaption: "活著返隊｜All Buddies Come Back Home! — 把滾燙的背影穩穩接住，也把十年沒說出口的結輕輕解開",
  startNode: "c8_node1_flashback",
  wheelNodeId: "c8_node6_wheel",
  stationTrackNodes: ["c8_node7_isbar"],
  initialStats: { safety: 60, control: 52, team: 62, stress: 30 },
  initialFlags: {
    followedStopCheck: false,
    upwindColdZone: false,
    coolBenchComplete: false,
    blueTabHeldSafe: false,
    zeroProjLocked: false,
    fireIsbarSharp: false,
    buddyAssistCool: false,
    buddyAssistProj: false,
    fireShortcut: false
  },
  statLabels: {
    safety: "安全防護",
    control: "冷區處置",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  ppeCatalog: [
    {
      id: "convoy_stop",
      name: "車組跟車逐段停煞與上風冷區",
      shortName: "跟車停煞",
      tier: "standard",
      icon: "shield",
      desc: "隨消防水箱車出勤過紅燈或無號誌路口時，絕不可緊隨前車闖越，須逐段停煞、按鳴喇叭；抵場後將救護站設於上風無煙冷區並留單向撤出路（手冊 p.54, p.67, p.71–73）。"
    },
    {
      id: "cool_first",
      name: "急卸重裝濡濕降溫與創傷純氧",
      shortName: "重裝降溫",
      tier: "highrisk",
      icon: "oxygen",
      desc: "熱中暑落實『先降溫再送醫』：立即卸除厚重悶熱消防衣並全身濡濕搧風（單塞冰袋不足），同步給予高流量非再吸入純氧、止血帶高緊鎖扣記時、灼傷鬆覆無菌紗布並測血糖（教科書 p.264, p.357–359）。"
    },
    {
      id: "blue_tab_hold",
      name: "藍籤創傷核藥與氣道水腫戒備",
      shortName: "藍籤核藥",
      tier: "highrisk",
      icon: "medical",
      desc: "翻閱《分隊隨身藥物使用手冊》藍・創傷 #2 曲馬多止痛正反兩面，辨識意識昏迷指數低於 14 分與頭盔撞擊史屬明確禁忌症，果斷喊停不施打並緊盯吸入性灼傷氣道變化（藥物手冊藍 #2；教科書 p.390–391）。"
    },
    {
      id: "zero_proj",
      name: "開車前零拋射物鎖固與起身通報",
      shortName: "零拋射物",
      tier: "standard",
      icon: "belt",
      desc: "車輛移動前確實完成擔架雙鎖點與肩橫束帶、生理監視器入座鎖死、氧瓶束環扣緊、長椅雜物收納及全員安全帶；途中因病情須起身必先同步告知駕駛放慢避急煞（手冊 p.75–77, p.80, p.98）。"
    }
  ],
  manualRefs: [
    "內政部消防署《救護安全手冊》（2026.07 初版）第 1 章（p.14–16 心理韌性）、第 3 章（p.54 車組跟車逐段停煞）",
    "內政部消防署《救護安全手冊》（2026.07 初版）第 4 章（p.67, p.71–73 上風冷區三區管制；p.75 醫療艙安全帶與起身告知駕駛；p.76–77, p.80 零拋射物）及第 5 章（p.91–92 ISBAR；p.98 開車前確認）",
    "參考教科書：第 5、8 章（p.141–143, p.259–265 止血帶與灼燙傷處置）、第 6–7 章（p.195–196, p.225 喘鳴警訊）、第 12 章（p.351 ISBAR）、第 13 章（p.356–359 熱急症先降溫再送醫）、第 14 章（p.390–391 吸入性灼傷與 100% 純氧）",
    "《分隊隨身藥物使用手冊》藍・創傷頁籤（#1 碳酸氫鈉、#2 曲馬多止痛禁忌、#3 傳明酸止血）"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_serious" },
    partner: { id: "partner", name: "郝衝", title: "同梯警消 EMT（駕駛與支援）", defaultSprite: "partner_eager" },
    nurse: { id: "nurse", name: "林芝薇", title: "轄區急診室護理師（下班便服）", defaultSprite: "c3_nurse_casual" },
    stone: { id: "stone", name: "石守正（石頭學長）", title: "十年前帶隊老學長（回憶）", defaultSprite: "c5_stone_stern" },
    injured_ff: { id: "injured_ff", name: "負傷消防弟兄", title: "火場獲救同袍・高熱併吸入與外傷", defaultSprite: "c8_injured_ff" },
    liaison: { id: "liaison", name: "救助組隊員", title: "火場熱冷區接駁同袍", defaultSprite: "c8_rescue_liaison" },
    doctor: { id: "doctor", name: "急診外傷醫師", title: "責任醫院急診部", defaultSprite: "c2_er_doctor" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "火場指揮與派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・冷區主手",
      summary: "隨同水箱車出勤火警外圍支援，擔任救護主手：盯緊跟車路口停煞、規劃上風冷區設站、接手處置獲救的負傷消防同袍，並依藥物手冊與後艙安全流程守住運送全程。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・外圍守望",
      summary: "隨車協勤並嚴守冷區防線（無結構火場重裝絕不靠近暖熱區）；在老顧現場授權下協助副駕路口守望、冷區降溫與器材整備、翻冊核對用藥禁忌及開車前零拋射物巡檢。"
    }
  ],

  chapters: [
    { id: "c8_node1_flashback", label: "節點 1：十年鋼梁閃回與跟車停煞" },
    { id: "c8_node2_coldzone_map", label: "節點 2：火場外圍巡檢與上風冷區" },
    { id: "c8_node3_cool_bench", label: "節點 3：冷區卸裝降溫與創傷實景台" },
    { id: "c8_node4_drug_blue", label: "節點 4：隨身藥物手冊・藍籤核藥台" },
    { id: "c8_node5_zero_proj", label: "節點 5：發車前零拋射物實景鎖固" },
    { id: "c8_node6_wheel", label: "節點 6：119 後送途中無線電突發" },
    { id: "c8_node7_isbar", label: "節點 7：院端趨勢交班與凌晨清洗區" }
  ],

  wheelEvents: [
    {
      id: "A",
      shortTitle: "紅燈後段",
      title: "突發狀況：前方支援車剛過無號誌路口、右側大貨車逼近",
      instructorLabel: "車組跟車逐段停煞（手冊 p.54）：跟在前方消防支援車後過無號誌或紅燈路口仍須逐段停煞、按鳴喇叭，絕不可假設右側來車已停等第二輛車",
      tag: "駛離工業區外圍無號誌大路口，前方器材車鳴笛剛過中線，右側視線盲區亮起貨車刺眼頭燈",
      color: "#8f241f",
      targetNode: "c8_eventA_intro"
    },
    {
      id: "B",
      shortTitle: "聲音變輕",
      title: "突發狀況：弟兄原本高尖的吸氣聲突然變得異常安靜",
      instructorLabel: "吸入性灼傷氣道水腫警訊（教科書 p.195–196, p.264, p.390–391）：原本吸氣喘鳴突然消失、胸廓起伏微弱且血氧下滑代表氣道幾近完全阻塞，須立即以甦醒球輔助通氣並提前通報醫院備妥插管",
      tag: "車行過半，原本還能聽見的沙啞喘鳴聲突然靜了下來，弟兄胸口起伏瞬間變淺、血氧往下掉",
      color: "#7c4b1e",
      targetNode: "c8_eventB_intro"
    },
    {
      id: "C",
      shortTitle: "起身的瞬間",
      title: "突發狀況：高流量氧氣管接頭鬆脫、必須探身跨過擔架固定",
      instructorLabel: "醫療艙動態溝通（手冊 p.75）：途中因病情須解開安全帶起身或探身時，必先明確口頭告知駕駛放慢車速、避免急煞與劇烈過彎，絕不可默默起身硬撐",
      tag: "一個路面坑洞震動讓左側氧氣流量計下方接頭鬆脫，想站起來重新插緊接頭",
      color: "#25495c",
      targetNode: "c8_eventC_intro"
    },
    {
      id: "D",
      shortTitle: "另一頭的傷者",
      title: "突發狀況：火場另一側通報受困移出傷患疑軀幹內出血休克",
      instructorLabel: "藍籤 #3 傳明酸（Tranexamic Acid）vs 藍籤 #1 碳酸氫鈉：傷後 25 分鐘（3 小時內）、無法綁止血帶之骨盆內出血併血壓 82/50、心跳 128，對應藍籤 #3 傳明酸 4 支 1000 mg 滴注 10 分鐘；藍 #1 僅限夾困 ≥4 小時",
      tag: "無線電傳來友車請求核對藍籤用藥：廠房側門撤出一名傷後 25 分鐘、疑骨盆內出血血壓 82/50 的傷患",
      color: "#314a34",
      targetNode: "c8_eventD_intro"
    }
  ],

  competencies: [
    { id: "c8_convoy_coldzone", plainLabel: "跟車過紅燈逐段停煞，抵場依風向將救護站設於上風冷區", label: "車組跟車逐段停煞與火場上風冷區三區管制", ref: "手冊 p.54, p.67, p.71–73" },
    { id: "c8_cool_trauma", plainLabel: "先卸滾燙消防衣濡濕搧風降溫，同步給純氧、上止血帶、鬆覆灼傷並測血糖", label: "熱中暑先降溫再送醫（濡濕搧風）、吸入性純氧、止血帶與灼傷處置", ref: "教科書 p.141, p.260–265, p.357–359, p.390" },
    { id: "c8_blue_tab_hold", plainLabel: "翻閱藥物手冊藍籤抓出昏迷指數與頭創禁忌，果斷喊停止痛針並盯緊氣道", label: "隨身藥物手冊藍籤 #2（Tramadol）禁忌攔停與吸入性氣道水腫警覺", ref: "藥物手冊藍 #2；教科書 p.195–196, p.390–391" },
    { id: "c8_zero_proj", plainLabel: "發車前把監視器、氧瓶、擔架、雜物與安全帶全數鎖妥，起身前先告知駕駛", label: "醫療艙零拋射物鎖固清單與起身動態溝通", ref: "手冊 p.75–77, p.80, p.98" },
    { id: "c8_fire_isbar", plainLabel: "依序完整交班體溫變化、吸入性警訊、止血帶時間與未施打止痛針依據", label: "ISBAR 結構化交班與危急氣道提前預警", ref: "手冊 p.91–92；教科書 p.351" }
  ],

  nearMissStamps: [
    {
      id: "c8_nm_buddy_save",
      seal: "同袍\n補位",
      title: "滾燙現場默契補位・穩住防線",
      stampName: "默契補位",
      flagKey: "buddyAssistAny",
      comment: "在火場外圍高壓與滾燙裝備前，還好搭檔即時補上一手把細節收齊——把漏掉那一步記進心裡，下回會更俐落。"
    },
    {
      id: "c8_nm_close_call",
      seal: "驚險\n收煞",
      title: "火線外緣急煞・還好沒出大事",
      stampName: "急煞過關",
      minMistakes: 2,
      comment: "凌晨水溝旁，老顧遞來一條乾淨毛巾：「剛才那幾下差點踩到紅線，好在大家互相拉住了。越是自己弟兄受傷，越要照冷靜的規矩走。」"
    }
  ],

  rankCopy: {
    be: {
      seal: "演練\n喊卡",
      title: "火線外失守・幸好只是演練",
      comment: "老顧握著已經冷掉的紙杯，嗓音比平時低沉：「自己人倒在眼前，誰都會急到忘記看路、忘記鎖機器。當年我就是這樣害石頭學長賠上一條腿——喘口氣，回溯回去把這道防線守穩。」"
    },
    perfectEmt: {
      seal: "冷靜\n接棒",
      title: "冷靜接棒・火線外最穩的一雙手",
      comment: "凌晨零點三十分，清洗區暖燈照在微濕的地坪上。老顧第一次把十年前那場雨夜的結親口說完，接著拍了拍你肩膀：「當年沒人拉住我，今晚還好有你把跟車、降溫、藍籤跟監視器一道道鎖死——我們把弟兄完好帶回來了。」"
    },
    perfectVolunteer: {
      seal: "守望\n同袍",
      title: "守望同袍・冷區與後艙最可靠防線",
      comment: "凌晨車庫裡，林芝薇提著溫豆漿微笑點頭，老顧難得真誠地向你舉杯：「你今晚沒越過冷區半步，卻靠冷靜提醒跟手冊把關，替全車擋掉所有看不見的險關。協勤守住底線，真的能救全隊。」"
    },
    good: {
      seal: "平安\n接回",
      title: "平安接回・把弟兄穩穩送進急診",
      comment: "老顧沖乾淨手上的水珠笑了笑：「關鍵的降溫、藍籤止痛禁忌跟監視器鎖固都守住了，弟兄狀況也穩下來。剛才小漏的細節記進復盤，下趟會更無懈可擊。」"
    },
    pass: {
      seal: "驚險\n返隊",
      title: "驚險返隊・火線外細節還要更紮實",
      comment: "老顧望著剛洗淨的救護車尾：「這趟總算把人送進醫院了，但一路上有幾關差點失守。記住——救自己弟兄最忌諱靠熱血硬衝，把流程再走順一遍。」"
    }
  },

  // =========================================================================
  // 4 大致命事故結局（BE）— 嚴格對應實圖 c8_be1..c8_be4 與官方教材頁碼
  // =========================================================================
  badEndings: {
    c8_be1_blind_redlight: {
      id: "c8_be1_blind_redlight",
      stamp: "跟車險撞",
      title: "事故結局 BE-1：只看前車的紅燈",
      summary: "看見前方紅色水箱消防車鳴笛通過紅燈路口，便以為整個十字路口已經淨空、直接踩油門緊跟衝出停止線——右側綠燈車道的大貨車根本不知道後方還有第二輛車，刺眼頭燈伴隨尖銳煞車聲瞬間逼近車側，整車被迫急煞失控中止任務。",
      roleSummary: {
        emt: "見前車消防水箱車通過紅燈即催促緊跟，未落實車組出勤『逐段停煞、按鳴喇叭』原則，讓救護車直接暴露於橫向綠燈來車撞擊盲區。",
        volunteer: "坐在副駕協助守望卻只盯著前方水箱車車尾，未提醒駕駛紅燈路口須逐段停煞確認右側來車，險釀重大側面碰撞事故。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.3 第三節六（p.54）：火場待命或救助車組跟車出勤時，跟隨在消防車後的救護車通過紅燈或無號誌路口仍應『逐段停煞、按鳴喇叭』，切勿以為前車安全通過後車即可緊隨。",
        "《救護安全手冊》p.52–54：一般民眾不清楚車組同行概念，常於第一輛消防車通過後即搶快起步，成為第二輛緊急車輛最常見之側撞風險。"
      ],
      justCulture: "老顧關掉警鳴、手背擦掉額角冷汗：「水箱車過了不代表路權自動送給第二台車！路口的阿伯跟貨車司機根本不知道後面還跟著救護車。差三秒停看確認，我們才到得了火場。回溯重來吧。」"
    },
    c8_be2_trapped_heat: {
      id: "c8_be2_trapped_heat",
      stamp: "悶熱惡化",
      title: "事故結局 BE-2：悶在衣裡的高燒",
      summary: "急著把負傷同袍抬進救護車送醫，沒在冷區立即卸除沾滿餘熱的厚重消防防護衣，只在領口與腋下塞了兩包小冰袋就匆匆上車——隔熱防火層把超過 40.3°C 的核心體溫死死悶在裡面，上車不到五分鐘弟兄便意識驟降抽搐、演變為重度熱中暑危象。",
      roleSummary: {
        emt: "誤以為先趕上車吹冷氣比較快，違反『先降溫再送醫院』原則，未立即脫除重裝並大量清水濡濕搧風，僅用兩包冰袋無法有效拉低核心體溫。",
        volunteer: "獲授權協助冷區降溫整備時順著搶快念頭只遞小冰袋、未主動提醒先協助卸除厚重消防衣並大量濡濕散熱，延誤關鍵降溫時機。"
      },
      violatedRules: [
        "《參考教科書》Ch.13（p.357–359）：中樞體溫超過 40°C 併中樞神經異常即高度懷疑熱中暑（約半數運動型中暑仍會持續出汗）；處理核心為『先降溫再送醫院』。",
        "《參考教科書》p.359：到院前『全身濡濕並搧風』是僅次於冰水浸泡的第二有效降溫法；單用冰袋置於腋窩、頸動脈或股動脈處不足以快速降低中樞體溫，必先卸除厚重阻熱衣物。"
      ],
      justCulture: "老顧拉起那件還冒著悶熱水氣的厚重消防衣嘆氣：「防火衣本來就是用來鎖住熱源不讓火進來的，但裡頭人過熱時它就變成悶燒鍋！先脫重裝、大量灑水搧風把核心體溫拉下來再上車，才是真的搶時間。回溯重來。」"
    },
    c8_be3_silent_airway: {
      id: "c8_be3_silent_airway",
      stamp: "氣道危象",
      title: "事故結局 BE-3：沒聽見的寂靜",
      summary: "心疼同袍劇痛卻未依《分隊隨身藥物使用手冊》藍籤 #2 禁忌攔下曲馬多止痛針——在弟兄昏迷指數已降至 13 分、頭盔留有撞擊凹痕且合併吸入性灼傷水腫的狀態下強行施打，藥物迅速抑制呼吸中樞並掩蓋意識惡化，原本微弱的吸氣喘鳴在數分鐘內化為致命寂靜、血氧斷崖式崩跌。",
      roleSummary: {
        emt: "未在藍籤 #2（Tramadol）正面抓出『昏迷指數 <14 或合併頭部創傷不得給藥』禁忌，且未警覺口鼻燻黑合併喘鳴的氣道水腫風險，放任禁忌止痛針施打引發呼吸抑制危象。",
        volunteer: "獲授權翻閱藥物手冊協助把關時，因不忍看同袍疼痛而放行藍籤止痛針、未依紅框禁忌喊停，使團隊失去最後一道雙眼防呆防線。"
      },
      violatedRules: [
        "《分隊隨身藥物使用手冊》藍・創傷 #2（Tramadol 曲馬多止痛）：明確禁忌『意識昏迷指數 GCS <14 或合併頭部創傷』不得給藥，以免掩蓋腦傷惡化並造成嗜睡與呼吸抑制。",
        "《參考教科書》p.195–196, p.264, p.390–391：火場密閉空間傷患見口鼻燻黑與吸氣喘鳴須高度警戒吸入性灼傷氣道水腫，應持續給高流量純氧、緊盯氣道變化並預警醫院準備預防性插管。"
      ],
      justCulture: "老顧合上那頁藍色創傷頁籤，語氣低沉卻堅定：「看自己弟兄喊痛誰都心軟，但頭盔有裂痕、對答已經迷糊到十三分，還帶吸入性煙痕——這針止痛打下去不是幫他，是把他的呼吸開關關掉。回溯回去，照藍籤禁忌果斷喊停。」"
    },
    c8_be4_flying_monitor: {
      id: "c8_be4_flying_monitor",
      stamp: "拋射傷人",
      title: "事故結局 BE-4：急煞飛出的監視器",
      summary: "發車前趕著搶送負傷弟兄，把已經滑偏在左側檯面邊緣的攜帶式生理監視器與散落器材直接晾在原地，也沒確認全員束帶與安全帶——出工業區路口遇到前方車輛無預警切入急煞，沉重的監視器瞬間化為高速拋射物向前飛砸，不僅砸傷後艙同仁肩膀，整組後送被迫中斷。",
      roleSummary: {
        emt: "因病患危急而省略開車前『零拋射物』鎖固清單，放任未入座的生理監視器、鬆開的氧瓶束環或散放雜物隨車移動，於急煞時引發嚴重二次傷害。",
        volunteer: "協助後艙出發前確認時漏看檯面未鎖入底座的監視器或未繫妥安全帶，未能及時喊停發車落實『車動前先鎖器材、人員繫妥』鐵則。"
      },
      violatedRules: [
        "《救護安全手冊》Ch.4 第六節（p.76–77）與案例討論（p.80）：所有可攜式器材（生理監視器、氧氣瓶、急救包、點檢板等）在車輛移動前均須置於專屬固定槽或扣緊束帶；未固定之監視器急煞將成致命拋射物。",
        "《救護安全手冊》Ch.4 第五節（p.75）與 Ch.5（p.98）：開車前必確認擔架雙鎖點、病人束帶、監視器與氧瓶固定、雜物清空與全員安全帶；途中因病情起身必先告知駕駛放慢。"
      ],
      justCulture: "老顧指著檯面上那個金屬固定扣座：「手冊裡那個鎖骨被監視器砸斷的案例不是寫好看的——越是十萬火急，開車前那十秒越不能省。把底座喀噠鎖死、安全帶扣上，我們才送得到醫院。回溯回去鎖好再發車。」"
    }
  },

  // =========================================================================
  // 7 大核心劇情與實景互動節點
  // =========================================================================
  nodes: {
    // -----------------------------------------------------------------------
    // 節點 1：十年前雨夜鋼梁閃回（flashback 濾鏡）→ 深夜 22:40 跟車過紅燈逐段停煞
    // -----------------------------------------------------------------------
    c8_node1_flashback: {
      id: "c8_node1_flashback",
      chapter: "節點 1：十年鋼梁閃回與跟車停煞",
      type: "choice",
      scene: "c8_flashback_steel_beam",
      stageMood: "flashback",
      speaker: "stone",
      leftChar: "c5_stone_stern",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "【十年前・傾盆大雨的鐵皮倉儲火場（回憶片段）】\n濃煙裡傳來微弱呼救，當年剛下分隊、血氣方剛的顧安泉沒聽勸阻便衝進歪斜的鐵皮門下。下一秒，頭頂一聲金屬撕裂巨響——壯年時的石頭學長雙目圓睜，衝上來用盡全力一把將年輕老顧推向門外安全地帶：「滾出去——！」沉重鋼梁順勢砸落，壓碎了學長的右膝……\n\n【回到現實・深夜 22:40 工業區聯外大道】\n刺耳的 119 警鳴把晃神的老顧拉回副駕。你們正奉派隨紅色水箱消防車組出勤「工業區鐵皮工廠火警局部塌陷」。抵達雙向多線道紅燈大路口，前方水箱車剛拉著警報器穿過停止線，駕駛座的郝衝一腳油門正準備緊貼前車尾燈一起衝過紅燈——",
        volunteer: "【十年前・傾盆大雨的鐵皮倉儲火場（回憶片段）】\n歪斜冒煙的鐵皮屋簷下，年輕衝動的老顧往裡急衝，壯年時的石頭學長怒吼一聲將他狠狠推回門外，自己卻為了擋下崩落的鋼梁賠上右膝、從此拄著手杖退休……\n\n【回到現實・深夜 22:40 工業區聯外大道】\n這趟你以救護協勤身分跟車坐在前艙警戒席。剛收完石頭學長簡訊沒多久、今晚又遇上「鐵皮工廠火警局部塌陷」，老顧握著無線電的指節罕見地泛白。眼看前方水箱消防車剛鳴笛穿過紅燈大路口，郝衝直盯著前車尾燈準備直接跟進闖過停止線，你立刻出聲——"
      },
      roleChoices: {
        emt: [
          {
            id: "c8_n1_stop_horn",
            label: "喊停郝衝在紅燈前逐段停煞、按喇叭確認再過",
            stats: { safety: 14, control: 12, team: 12, stress: -4 },
            flags: { followedStopCheck: true },
            instructorHint: "正解（手冊 p.54）：車組跟車出勤通過紅燈或無號誌路口時，絕不可因前車已過便緊隨；民眾不知有第二輛車常搶快起步，必做到逐段停煞、按鳴喇叭。",
            response: {
              speaker: "partner",
              scene: "c8_factory_fire_night",
              stageMood: "fireground",
              leftChar: "partner_shocked",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "郝衝聽見你喊停猛地收油門在停止線前穩穩煞住、補按兩聲短喇叭——就在這一秒，右側綠燈車道一輛剛起步的箱型車硬生生在車頭前兩公尺急煞停住！\n郝衝倒抽一口涼氣：「媽呀！他以為只有前面那台消防車過而已！還好 {{playerName}} 你有喊！」老顧深深吐出一口氣，眼神重新回到專注：「幹得好，前面就是火場外圍了，看仔細風向跟場地。」"
            },
            next: "c8_node2_coldzone_map"
          },
          {
            id: "c8_n1_follow_close_be",
            label: "趁水箱車剛清開路口警笛響著，緊貼車尾跟過去",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c8_be1_blind_redlight",
            mistake: "誤認前方消防水箱車通過紅燈即代表路口持續淨空，緊隨跟車闖紅燈致險遭右側橫向綠燈大貨車側面撞擊（手冊 p.54）。",
            instructorHint: "致命紅線（BE-1｜手冊 p.54）：車組跟車絕不可緊隨前車闖紅燈，民眾常在第一輛消防車過後即起步搶快。"
          },
          {
            id: "c8_n1_slow_no_stop",
            label: "略鬆油門切雙音警笛滑過停止線，靠警聲壓住來車",
            stats: { safety: -10, control: -8, team: -2, stress: 10 },
            flags: { fireShortcut: true },
            mistake: "通過紅燈路口未落實逐段停煞與按鳴喇叭，僅靠滑行與低頭切警報器音頻容易分心且無法及時煞停（手冊 p.52–54）。",
            instructorHint: "次級失誤（手冊 p.52–54）：變換警報器音頻容易使駕駛視線下移，跟車過紅燈必須確實逐段停煞確認每線道淨空。",
            response: {
              speaker: "senior",
              scene: "c8_factory_fire_night",
              stageMood: "fireground",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧果斷喊停：「別低頭切警報器也別用滑的！紅燈前逐段煞停、按喇叭看清楚每一線道！」右側一輛剛起步的機車險險停住，郝衝滿頭冷汗點頭減速通過，車隊駛入工業區火場外圍。"
            },
            next: "c8_node2_coldzone_map"
          }
        ],
        volunteer: [
          {
            id: "c8_n1_vol_stop_horn",
            label: "提醒前車過後民眾仍會起步，請逐段停煞按喇叭",
            stats: { safety: 14, control: 12, team: 14, stress: -4 },
            flags: { followedStopCheck: true },
            instructorHint: "正解（手冊 p.54）：副駕協勤發揮第二雙眼睛守望死角，提醒跟車過紅燈仍須逐段停煞、按鳴喇叭。",
            response: {
              speaker: "partner",
              scene: "c8_factory_fire_night",
              stageMood: "fireground",
              leftChar: "partner_shocked",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "郝衝立刻踩住煞車、按了兩聲短喇叭——右側綠燈線道果然冒出一輛搶快起步的箱型車，急煞停在兩公尺外！\n郝衝拍著胸口喊：「謝啦 {{playerName}}！副駕有你幫我看右側死角真的救命！」老顧神情回穩點頭：「前面就是工業區鐵皮廠房，抵達前先幫我看好外圍跟風向。」"
            },
            next: "c8_node2_coldzone_map"
          },
          {
            id: "c8_n1_vol_follow_be",
            label: "看水箱車才剛過去怕脫隊迷路，催郝衝緊跟車尾",
            stats: { safety: -60, control: -25, stress: 24 },
            triggerBE: "c8_be1_blind_redlight",
            mistake: "於副駕催促緊跟前車闖紅燈，忽略橫向用路人不知車組同行而搶快起步之致命風險（手冊 p.54）。",
            instructorHint: "致命紅線（BE-1｜手冊 p.54）：跟車過紅燈絕不可緊貼前車闖越，必逐段停煞確認。"
          },
          {
            id: "c8_n1_vol_silent",
            label: "顧慮自己是協勤不好干預開車，抓扶手默默跟過",
            stats: { safety: -10, control: -8, team: -4, stress: 10 },
            flags: { fireShortcut: true },
            mistake: "發現跟車闖紅燈風險卻因身分顧慮保持沉默，未能落實副駕風險提醒與開放式安全溝通（手冊 p.11, p.54）。",
            instructorHint: "次級失誤（手冊 p.11, p.54）：不論資歷或身分，看見危險駕駛紅旗都應立即出聲提醒。",
            response: {
              speaker: "senior",
              scene: "c8_factory_fire_night",
              stageMood: "fireground",
              leftChar: "senior_serious",
              rightChar: "partner_shocked",
              activeSide: "left",
              text: "老顧及時出聲把郝衝在停止線前喊停，驚險閃過右側搶快車輛！老顧回頭看你一眼：「{{playerName}}，車上沒有誰不能開口——看到紅燈盲區馬上喊出來，安全不分正職跟協勤。」"
            },
            next: "c8_node2_coldzone_map"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 2：火場外圍實景巡檢（c8_factory_fire_night）→ 2.5D 三區配置（c8_coldzone_cutaway）
    // -----------------------------------------------------------------------
    c8_node2_coldzone_map: {
      id: "c8_node2_coldzone_map",
      chapter: "節點 2：火場外圍巡檢與上風冷區",
      type: "scene_inspect",
      scene: "c8_factory_fire_night",
      stageMood: "fireground",
      speaker: "senior",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "【深夜 22:48・工業區鐵皮工廠火警外圍】\n熱浪混著焦煙撲面而來，遠方連棟鐵皮廠房冒出翻滾黑煙，無線電傳來現場指揮官通報：「一名內攻弟兄疑遭局部塌落鐵皮擦砸受困，救助組正準備將人拖出，救護組立即建立冷區待命點！」\n老顧戴上救護頭盔與反光背心，指節緊握了一下又鬆開：「{{playerName}}，先把眼前火場外圍的風向、結構跟車道全掃過，再決定我們救護冷區設在哪一側！」",
        volunteer: "【深夜 22:48・工業區鐵皮工廠火警外圍】\n濃煙夾著高溫夜風捲過路面，無線電通報救助組正將一名受困負傷的消防弟兄往外撤出！\n老顧迅速套上反光背心與救護頭盔，轉頭明確分工：「{{playerName}}，你沒有結構火場防火衣跟呼吸器，絕對不能跨進暖熱區！我授權你幫我把外圍環境、煙向跟撤退動線看仔細，跟我一起敲定最安全的冷區設站點。」"
      },
      sceneInspect: {
        requiredCount: 3,
        controlBonus: 14,
        cutawayScene: "c8_coldzone_cutaway",
        cutawayAlt: "工業區火警外圍熱暖冷三區 2.5D 立體配置圖",
        inspectPrompt: "火場外圍實景巡檢：點擊畫面各處辨識風向、塌陷結構與動線，再決定設站位置",
        ctaInspectDone: "結束外圍觀察・進入三區配置 →",
        decidePrompt: "2.5D 立體街區：點選圖面各區檢視地形，決定救護站設點與進出動線",
        backLabel: "← 回看火場外圍夜景",
        defaultNote: "別急著往濃煙處靠近——先點擊畫面左側廠房、上方濃煙飄向、中景水箱車水線、左下碎鐵皮與右側封鎖線空地逐一檢視。",
        missNote: "這處柏油路面暫無特殊結構風險，試著檢視左側廠房、上空濃煙方向、中景水箱車或右側空地。",
        objects: [
          {
            id: "c8_obj_smoke_wind",
            title: "上空濃煙飄散方向",
            isAnomaly: true,
            x: 34, y: 2, w: 44, h: 36, pinX: 56, pinY: 18,
            note: "發現關鍵風向！滾滾黑灰濃煙正從廠房猛烈竄升並朝左上方翻捲——遠離火場的右側開闊路燈車道處於無煙【上風處】！"
          },
          {
            id: "c8_obj_collapse_roof",
            title: "左側傾斜塌陷鐵皮廠房",
            isAnomaly: true,
            x: 6, y: 30, w: 38, h: 46, pinX: 25, pinY: 50,
            note: "發現高風險熱區！鐵皮屋頂受高溫軟化明顯歪斜，仍有二次崩塌與閃燃風險，僅限著全套消防衣與呼吸器之搶救組進入。"
          },
          {
            id: "c8_obj_hot_debris",
            title: "廠房前緣高溫掉落鐵皮與餘燼",
            isAnomaly: true,
            x: 16, y: 66, w: 18, h: 16, pinX: 25, pinY: 74,
            note: "發現地面危害！牆角散落燙手扭曲碎材與未熄餘燼，一般救護勤務服與救護鞋絕對不可踏入這條墜落帶。"
          },
          {
            id: "c8_obj_pumper_hose",
            title: "中景紅色水箱車與加壓水線",
            isAnomaly: false,
            x: 51, y: 54, w: 22, h: 27, pinX: 62, pinY: 67,
            note: "水箱車正滿載加壓供水、地面佈滿多條高壓水帶；若把救護車硬擠進這裡不僅會碾壓水帶，也會卡死後送退路。"
          },
          {
            id: "c8_obj_upwind_lot",
            title: "右側上風開闊封鎖區與聯外車道",
            isAnomaly: false,
            x: 74, y: 58, w: 24, h: 29, pinX: 86, pinY: 72,
            note: "空氣清晰無煙、遠離倒塌半徑，且救護車車頭可直接朝向雙向聯外幹道，接手傷患後能一秒順暢撤出送醫！"
          }
        ],
        cutawayZones: {
          zone_hot_factory: { zoneTitle: "左下塌陷燃燒鐵皮廠房", x: 2, y: 34, w: 38, h: 46 },
          zone_downwind_hose: { zoneTitle: "中下段水箱車與密集水線區", x: 42, y: 54, w: 38, h: 36 },
          zone_upwind_cold: { zoneTitle: "右上風無煙開闊騎樓與聯外道", x: 54, y: 8, w: 40, h: 32 }
        }
      },
      roleChoices: {
        emt: [
          {
            id: "c8_n2_upwind_safe",
            geomId: "zone_upwind_cold",
            label: "設站右上風無煙處、車頭朝外留退路等救助交接",
            stats: { safety: 16, control: 15, team: 12, stress: -4 },
            ppeOn: ["convoy_stop"],
            flags: { upwindColdZone: true },
            competency: "c8_convoy_coldzone",
            instructorHint: "正解（手冊 p.67, p.71–73）：一般救護人員不進熱區，依上風、無煙原則於冷區設站、穿戴高能見度背心與救護頭盔並預留單向撤出車道。",
            response: {
              speaker: "liaison",
              leftChar: "c8_rescue_liaison",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "剛拉好防水急救墊，兩名全副武裝的救助組隊員已合力將負傷同袍撤出濃煙區交到上風冷區！\n救助組接駁隊員拉下面罩喘著粗氣交接：「他在裡頭高溫受困大約二十分鐘！剛剛屋頂碎鐵片砸到頭盔右側有點裂、小腿被鐵皮割到一直滲血，人剛出來意識有點迷糊——拜託你們了！」"
            },
            next: "c8_node3_cool_bench"
          },
          {
            id: "c8_n2_downwind_near",
            geomId: "zone_downwind_hose",
            label: "停中段水箱車旁縮短搬運，借燈光在車邊鋪墊子",
            stats: { safety: -8, control: -8, team: -2, stress: 10 },
            ppeOn: ["convoy_stop"],
            ppeNote: { convoy_stop: "原停下風水線側，經老顧立即移往上風無煙冷區" },
            flags: { upwindColdZone: true, fireShortcut: true },
            mistake: "將救護點設於下風濃煙與水線交錯處，會讓救護員與傷患持續吸入濃煙且堵住進撤車道（手冊 p.71–72）。",
            instructorHint: "次級失誤（Near-Miss）：水箱車旁位於下風濃煙路徑且滿地高壓水帶，極易造成二次暴露與車輛受困。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c8_rescue_liaison",
              activeSide: "left",
              text: "一陣濃煙立刻灌得大家直咳嗽！老顧迅速揮手指揮把車移往右上風無煙空地、車頭朝外停妥：「下風處又吸煙又壓水帶，退回來上風冷區設站！」救助組隨即將受困約二十分鐘、頭盔有撞痕且小腿滲血的弟兄交接過來。"
            },
            next: "c8_node3_cool_bench"
          },
          {
            id: "c8_n2_hot_rush",
            geomId: "zone_hot_factory",
            label: "擔心弟兄受困太久，戴頭盔提急救包衝廠口拉人",
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            ppeOn: ["convoy_stop"],
            ppeNote: { convoy_stop: "欲近廠房熱區前被老顧與救助組即時喝止退回冷區" },
            flags: { upwindColdZone: true, fireShortcut: true },
            mistake: "未著全套結構消防衣與自給式空氣呼吸器即欲踏入火場熱區，恐導致救護組傷亡並癱瘓冷區醫療量能（手冊 p.71–72）。",
            instructorHint: "嚴重失誤（手冊 p.71–72）：熱區僅限全副武裝之搶救／救助人員作業，一般救護員嚴禁擅入火場熱區。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c8_rescue_liaison",
              activeSide: "left",
              text: "老顧聲音罕見地嚴厲炸開、一把死死揪住你反光背心後領：「站住！你身上穿的是救護服不是防火衣！當年我就是這樣差點害死人——退回右上風冷區把墊子跟水桶準備好，裡頭交給救助組！」\n片刻後救助組將受困約二十分鐘的同袍穩穩撤到上風冷區交接。"
            },
            next: "c8_node3_cool_bench"
          }
        ],
        volunteer: [
          {
            id: "c8_n2_vol_upwind_safe",
            geomId: "zone_upwind_cold",
            label: "建議設站右上風無煙處、車頭朝外，守冷區備水桶",
            stats: { safety: 16, control: 15, team: 14, stress: -4 },
            ppeOn: ["convoy_stop"],
            flags: { upwindColdZone: true },
            competency: "c8_convoy_coldzone",
            instructorHint: "正解（手冊 p.67, p.71–73）：協勤協助確認上風無煙冷區並堅守安全界線，提早備妥冷區處置器材等候救助組交接。",
            response: {
              speaker: "liaison",
              leftChar: "c8_rescue_liaison",
              rightChar: "senior_calm",
              activeSide: "left",
              text: "老顧點頭肯定：「站位選得太準了！」剛在右上風無煙空地鋪好急救墊與清水桶，兩名全套防護的救助組隊員便合力把受困約二十分鐘的負傷弟兄撤出冷區交接：「他頭盔右側被掉落鐵片砸出凹痕、右小腿一直滲血、剛出來滿身大汗講話有點亂——交給你們了！」"
            },
            next: "c8_node3_cool_bench"
          },
          {
            id: "c8_n2_vol_downwind",
            geomId: "zone_downwind_hose",
            label: "建議靠水箱車旁設站省搬運路，先在水線旁拉擔架",
            stats: { safety: -8, control: -8, team: -2, stress: 10 },
            ppeOn: ["convoy_stop"],
            ppeNote: { convoy_stop: "原近水線下風側，經老顧移回上風無煙冷區" },
            flags: { upwindColdZone: true, fireShortcut: true },
            mistake: "於下風濃煙與高壓水帶區設站，不僅吸入濃煙也易阻擋救護車退路（手冊 p.71–72）。",
            instructorHint: "次級失誤（Near-Miss）：下風水線處濃煙密布且動線混亂，應設於右上風無煙開闊處。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c8_rescue_liaison",
              activeSide: "left",
              text: "濃煙迎風捲來，老顧立刻拉大家退往右上風空地、將車頭掉頭朝向出口：「不能站下風跟水帶區！退回上風冷區接人。」救助組隨即將受困約二十分鐘的負傷弟兄送達冷區。"
            },
            next: "c8_node3_cool_bench"
          },
          {
            id: "c8_n2_vol_hot",
            geomId: "zone_hot_factory",
            label: "見救助組扛人吃力，戴頭盔跨封鎖線到廠口接一把",
            stats: { safety: -14, control: -12, team: -6, stress: 14 },
            ppeOn: ["convoy_stop"],
            ppeNote: { convoy_stop: "跨線前遭老顧喝止退回冷區守望線" },
            flags: { upwindColdZone: true, fireShortcut: true },
            mistake: "救護協勤無防火衣與空氣呼吸器竟企圖跨入火場熱／暖區，違反分區作業安全底線（手冊 p.71–72）。",
            instructorHint: "嚴重失誤（手冊 p.71–72）：無結構火場防護裝嚴禁踏入暖／熱區，協勤應堅守冷區待救助組交接。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              rightChar: "c8_rescue_liaison",
              activeSide: "left",
              text: "老顧立刻伸臂攔在封鎖線前：「{{playerName}} 不准過去！裡頭高溫又會掉鐵皮，沒背空氣呼吸器衝過去只會多倒一個人！退回上風冷區準備水跟器材，接手的事我們在這裡做！」"
            },
            next: "c8_node3_cool_bench"
          }
        ]
      }
    },

    // -----------------------------------------------------------------------
    // 節點 3：【核心互動 1】冷區負傷消防弟兄實景處置台（renderSequenceBenchSim）
    // c8_ff_cool_before → 完成核心必做後自動無縫切換 c8_ff_cool_after
    // -----------------------------------------------------------------------
    c8_node3_cool_bench: {
      id: "c8_node3_cool_bench",
      chapter: "節點 3：冷區卸裝降溫與創傷實景台",
      type: "sequence_bench",
      scene: "c8_ff_cool_before",
      stageMood: "fireground",
      speaker: "injured_ff",
      leftChar: "c8_injured_ff",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "負傷年輕弟兄半靠在冷區防潮墊上，仍穿著沾灰滾燙的厚重深藍消防衣與背帶，臉頰通紅、大汗淋漓、耳溫一量竟飆到 40.3°C！他嗓音沙啞迷糊呢喃：「學長……我好燙、腿好痛……我是不是還在二樓……」\n老顧看著那身沾煙防火衣，瞬間想起十年前的石頭學長，手微頓了半秒便深吸口氣穩住：「{{playerName}}，我幫你維持氣道跟備擔架——你直接點畫面上的傷處或器材，把要做的處置一項項做完再移上車！」",
        volunteer: "負傷消防弟兄半靠在防潮墊上，厚重深藍防火衣還沒脫、耳溫飆破 40.3°C 卻仍全身冒汗，講話有些斷續迷茫：「好燙……剛剛是不是有東西掉下來……」\n老顧穩住情緒迅速授權分工：「{{playerName}}，我現場授權你在我視線內一起執行冷區降溫與基礎創傷處置整備，我同步顧好他的呼吸與通報指揮官——點擊畫面各部位或器材，把關鍵項目逐項處理好！」"
      },
      sequenceBench: {
        mode: "checklist",
        sceneKey: "c8_ff_cool_before",
        afterSceneKey: "c8_ff_cool_after",
        sceneAlt: "火場上風冷區防潮墊上仍著厚重深藍消防衣之負傷同袍與降溫水桶、氧氣面罩、止血帶、血糖機實景操作台",
        bannerTitle: "冷區實景處置作業台：點擊同袍部位或周邊器材逐項處置",
        howToLineByRole: {
          emt: "操作方式：點擊圖片上的部位或對應器材（不限先後順序）→ 從下方選處置 → 全部完成後按右上送出",
          volunteer: "操作方式：獲老顧授權，點擊圖片上的部位或器材（不限順序）→ 下方選處置 → 完成後按右上送出"
        },
        submitBtnLabel: "完成冷區處置・移上救護車 →",
        defaultNoteByRole: {
          emt: "直接點擊消防衣／水桶、氧氣面罩／口鼻、小腿／止血帶、前臂／無菌紗布、頭盔或血糖機（點傷處或點器材皆可操作，不限順序）。",
          volunteer: "在老顧授權監看下，點擊弟兄各部位或墊邊對應器材即可選擇處置（不限順序），完成後按右上角移上救護車。"
        },
        missNote: "防潮墊邊緣暫無需要操作的器材，試著點選消防衣、口鼻、前臂、小腿，或水桶、氧氣面罩、頭盔、止血帶、無菌紗布與血糖機。",
        requiredStepKeys: ["strip_cool_wet", "high_flow_o2", "tourniquet_calf", "burn_loose_gauze"],
        hotspots: [
          {
            id: "c8_hs_turnout",
            title: "滾燙厚重深藍消防衣與背帶",
            shortTitle: "厚重消防衣",
            sharedGroup: "cool",
            isKeyObject: true,
            exclusiveAction: true,
            x: 15, y: 22, w: 29, h: 35,
            doneTag: "已卸裝降溫",
            observeNote: "防火衣外層沾滿高溫煙灰、內層悶熱如蒸籠，核心耳溫 40.3°C 且全身大汗、對答已有些混亂（約半數運動型中暑仍會持續出汗！）。",
            actions: [
              {
                id: "c8_act_strip_wet_fan",
                stepKey: "strip_cool_wet",
                shortLabel: "卸重裝＋大量濡濕搧風",
                label: "卸厚重消防衣，常溫水全身濡濕搧風先降溫",
                feedback: "你俐落解開背帶卸下滾燙消防衣，以大水桶清水濡濕內衣與濕毛巾並強力搧風散熱，弟兄緊鎖的眉頭略微鬆開！",
                instructorHint: "正解（教科書 p.357–359）：熱中暑務必『先降溫再送醫院』，先脫阻熱重裝並以全身濡濕＋搧風快速帶走核心熱量。"
              },
              {
                id: "c8_act_icepack_only_be",
                stepKey: "icepack_only",
                shortLabel: "不脫衣塞兩包冰袋上車",
                label: "不脫重裝只在領口腋下塞兩包冰袋，快抬上車",
                isFatal: true,
                fatalBeId: "c8_be2_trapped_heat",
                feedback: "你將兩包小冰袋塞進未脫的厚重防火衣內準備立刻上車，但防火層持續把高溫死死鎖在軀幹裡面……",
                instructorHint: "致命紅線（BE-2｜教科書 p.359）：單用冰袋放腋／頸／股不足以快速降核心體溫，不脫防火重裝直接送醫會惡化熱中暑。"
              },
              {
                id: "c8_act_unzip_only",
                stepKey: "unzip_only",
                shortLabel: "僅拉開領口擦臉",
                label: "僅拉開領口拿乾毛巾擦汗，消防褲上車再脫",
                isTrap: true,
                trapKey: "weak_cooling",
                feedback: "只拉開領口散熱速度遠遠不夠，耳溫仍高掛 40.2°C，核心體溫幾乎沒降下來。",
                instructorHint: "不足（教科書 p.358–359）：未完全卸除阻熱裝備且未採濡濕蒸發散熱，降溫效率遠不足以逆轉中暑。"
              }
            ]
          },
          {
            id: "c8_hs_water_bucket",
            title: "右上墊邊大水桶、清水瓶與毛巾",
            shortTitle: "水桶與毛巾",
            sharedGroup: "cool",
            isKeyObject: true,
            exclusiveAction: true,
            x: 66, y: 18, w: 30, h: 43,
            doneTag: "已濕敷降溫",
            observeNote: "冷區備妥的一大桶常溫清水、備用瓶裝水與厚毛巾（旁有冰袋）——配合卸除厚重消防衣做全身濡濕與搧風，是最迅速有效的到院前降溫法。",
            actions: [
              {
                id: "c8_act_bucket_strip_wet_fan",
                stepKey: "strip_cool_wet",
                shortLabel: "卸重裝＋大量濡濕搧風",
                label: "卸厚重消防衣，常溫水全身濡濕搧風先降溫",
                feedback: "你先幫弟兄卸下滾燙消防衣，提起清水桶濡濕毛巾與全身並持續搧風散熱，核心熱量迅速帶走！",
                instructorHint: "正解（教科書 p.357–359）：熱中暑務必『先降溫再送醫院』，卸除阻熱重裝並以常溫清水全身濡濕搧風。"
              },
              {
                id: "c8_act_bucket_icepack_be",
                stepKey: "icepack_only",
                shortLabel: "不脫衣塞兩包冰袋上車",
                label: "不脫重裝只在領口腋下塞兩包冰袋，快抬上車",
                isFatal: true,
                fatalBeId: "c8_be2_trapped_heat",
                feedback: "未脫除厚重阻熱防火衣、僅塞兩包小冰袋準備上車，核心體溫在防火層內持續飆升……",
                instructorHint: "致命紅線（BE-2｜教科書 p.359）：單靠冰袋無法逆轉穿著重裝的 40.3°C 熱中暑。"
              },
              {
                id: "c8_act_bucket_unzip",
                stepKey: "unzip_only",
                shortLabel: "僅拉開領口擦臉",
                label: "僅拉開領口拿乾毛巾擦汗，消防褲上車再脫",
                isTrap: true,
                trapKey: "weak_cooling",
                feedback: "只用乾毛巾擦臉、未卸重裝濡濕搧風，耳溫仍高掛 40.2°C 降不下來。",
                instructorHint: "不足（教科書 p.358–359）：必先卸除阻熱重裝再大量濡濕搧風。"
              }
            ]
          },
          {
            id: "c8_hs_helmet_dent",
            title: "墊中卸下的黃色消防頭盔",
            shortTitle: "黃色頭盔",
            isKeyObject: false,
            x: 44, y: 25, w: 14, h: 22,
            doneTag: "頭盔凹痕",
            observeNote: "重要伏筆！頭盔右側盔殼有一道清楚的撞擊凹陷與鐵灰刮痕——代表剛才塌落鐵片確實曾重擊頭部，上車後務必牢記【疑似合併頭部創傷】！"
          },
          {
            id: "c8_hs_o2_face",
            title: "墊上非再吸入純氧面罩與儲氣袋",
            shortTitle: "氧氣面罩",
            sharedGroup: "o2",
            isKeyObject: true,
            exclusiveAction: true,
            x: 55, y: 37, w: 15, h: 13,
            pillPos: "above",
            doneTag: "高流量純氧",
            observeNote: "透明非再吸入氧氣面罩與扁平儲氣袋就在頭盔旁——弟兄口鼻有煙痕、嗓音沙啞帶輕微吸氣喘鳴，屬密閉火場吸入性灼傷警訊！",
            actions: [
              {
                id: "c8_act_nrm_15l",
                stepKey: "high_flow_o2",
                shortLabel: "預充非再吸入純氧 15 L/min",
                label: "開 15 L/min 壓閥充飽儲氣袋，戴非再吸入純氧",
                feedback: "儲氣袋飽滿鼓起、高流量純氧穩定輸送，同時協助洗出可能吸入的一氧化碳並維持氧合！",
                instructorHint: "正解（教科書 p.264, p.358, p.390）：密閉空間灼傷與中暑皆應給予非再吸入型高流量 100% 純氧（先預充儲氣袋）。"
              },
              {
                id: "c8_act_nasal_2l",
                stepKey: "low_flow_o2",
                shortLabel: "鼻導管低流量 2 L/min",
                label: "血氧還有 96%，先掛鼻導管開 2 L/min 省著用",
                isTrap: true,
                trapKey: "low_o2_smoke",
                feedback: "密閉火場可能合併一氧化碳與吸入性嗆傷，低流量鼻導管無法有效洗出毒氣也無法支撐潛在氣道水腫缺氧。",
                instructorHint: "錯誤（教科書 p.264, p.390）：火場密閉空間傷患血氧數值易受一氧化碳干擾，必給高流量非再吸入純氧。"
              }
            ]
          },
          {
            id: "c8_hs_face_check",
            title: "負傷弟兄臉頰與口鼻煙痕",
            shortTitle: "臉部口鼻",
            sharedGroup: "o2",
            isKeyObject: true,
            exclusiveAction: true,
            x: 23, y: 4, w: 13, h: 22,
            doneTag: "已給純氧",
            observeNote: "臉頰因高熱漲紅滿是汗水，口鼻周圍留有明顯灰黑煙痕，吸氣時伴隨淡淡高音喘鳴——屬『吸入性灼傷』重要警訊，須立即高濃度給氧並全程盯緊呼吸音！",
            actions: [
              {
                id: "c8_act_face_nrm_15l",
                stepKey: "high_flow_o2",
                shortLabel: "預充非再吸入純氧 15 L/min",
                label: "開 15 L/min 壓閥充飽儲氣袋，戴非再吸入純氧",
                feedback: "已將旁側非再吸入面罩開至 15 L/min 壓閥充飽儲氣袋戴上，穩定給予 100% 高流量純氧！",
                instructorHint: "正解（教科書 p.264, p.390）：火場密閉空間見口鼻燻黑與喘鳴必給預充高流量非再吸入純氧。"
              },
              {
                id: "c8_act_face_nasal_2l",
                stepKey: "low_flow_o2",
                shortLabel: "鼻導管低流量 2 L/min",
                label: "血氧還有 96%，先掛鼻導管開 2 L/min 省著用",
                isTrap: true,
                trapKey: "low_o2_smoke",
                feedback: "低流量鼻導管無法有效洗出一氧化碳，對潛在氣道水腫也保護不足。",
                instructorHint: "錯誤（教科書 p.264, p.390）：密閉火場吸入性傷患不可因血氧看似正常而只給低流量鼻導管。"
              }
            ]
          },
          {
            id: "c8_hs_glucometer",
            title: "墊邊指尖血糖機",
            shortTitle: "血糖機",
            isKeyObject: true,
            exclusiveAction: true,
            x: 68, y: 47, w: 8, h: 11,
            pillPos: "above",
            doneTag: "血糖已測",
            observeNote: "弟兄高燒 40.3°C 且意識略顯迷茫——熱中暑病患常合併低血糖，是否順手扎一下指尖排除低血糖？",
            actions: [
              {
                id: "c8_act_check_bg",
                stepKey: "check_bg",
                shortLabel: "測指尖血糖排除低血糖",
                label: "扎指尖測血糖排除中暑併低血糖（實測 94）",
                feedback: "指尖血糖 94 mg/dL 在正常範圍，成功排除中暑併發低血糖干擾，更確立意識迷糊源自高熱與疑似頭部撞擊！",
                instructorHint: "加分關鍵（教科書 p.359）：熱中暑病人常併發低血糖，應測量血糖並適時矯正。"
              }
            ]
          },
          {
            id: "c8_hs_calf_bleed",
            title: "右小腿滲血紗布傷處",
            shortTitle: "滲血小腿",
            sharedGroup: "tq",
            isKeyObject: true,
            exclusiveAction: true,
            x: 48, y: 66, w: 22, h: 26,
            doneTag: "止血帶鎖扣",
            observeNote: "右小腿遭倒塌鐵皮深割，救助組剛壓上的紗布已被暗紅鮮血浸透並持續滲出，單純加壓無法止住活動性大出血！",
            actions: [
              {
                id: "c8_act_tourniquet_ok",
                stepKey: "tourniquet_calf",
                shortLabel: "傷口近心端止血帶旋緊記時",
                label: "傷口近心端 5–8 公分上止血帶旋緊，記時 22:52",
                feedback: "旋桿卡入 C 型槽固定、滲血徹底止住，你在白色時間條清楚寫下【22:52】！",
                instructorHint: "正解（教科書 p.141, p.260）：加壓無法控制之四肢活動性大出血應儘早於近心端 5–8 cm 避開關節上止血帶並標記時間。"
              },
              {
                id: "c8_act_stack_gauze",
                stepKey: "only_more_gauze",
                shortLabel: "僅再疊兩塊紗布貼膠帶",
                label: "怕止血帶太痛，在濕紗布上再疊兩塊貼透氣膠帶",
                isTrap: true,
                trapKey: "weak_hemostasis",
                feedback: "新疊上去的紗布沒幾秒又開始透紅，持續失血在高溫脫水下極易加速休克惡化！",
                instructorHint: "錯誤（教科書 p.141, p.260）：加壓已無法止住之活動性肢體大出血須立即使用止血帶，不可拖延。"
              }
            ]
          },
          {
            id: "c8_hs_tourniquet_kit",
            title: "左下墊邊旋緊式止血帶與時間標記筆",
            shortTitle: "止血帶與筆",
            sharedGroup: "tq",
            isKeyObject: true,
            exclusiveAction: true,
            x: 13, y: 70, w: 18, h: 18,
            doneTag: "已用止血帶",
            observeNote: "黑色旋緊式止血帶與記時油性筆已備好——右小腿敷料正持續滲出暗紅鮮血，可直接拿起器材處置！",
            actions: [
              {
                id: "c8_act_kit_tourniquet_ok",
                stepKey: "tourniquet_calf",
                shortLabel: "傷口近心端止血帶旋緊記時",
                label: "傷口近心端 5–8 公分上止血帶旋緊，記時 22:52",
                feedback: "拿起止血帶於右小腿傷口近心端避開關節鎖緊旋桿、止血成功，並用油性筆寫下【22:52】！",
                instructorHint: "正解（教科書 p.141, p.260）：加壓無法止血之肢體大出血應儘早上止血帶並記錄時間。"
              },
              {
                id: "c8_act_kit_stack_gauze",
                stepKey: "only_more_gauze",
                shortLabel: "僅再疊兩塊紗布貼膠帶",
                label: "怕止血帶太痛，在濕紗布上再疊兩塊貼透氣膠帶",
                isTrap: true,
                trapKey: "weak_hemostasis",
                feedback: "放棄止血帶改再疊紗布，滲血仍迅速穿透敷料止不住。",
                instructorHint: "錯誤（教科書 p.141, p.260）：加壓已無法止住之活動性出血不可只靠再疊紗布拖延。"
              }
            ]
          },
          {
            id: "c8_hs_arm_burn",
            title: "右前臂局部二度灼傷處",
            shortTitle: "前臂灼傷",
            sharedGroup: "burn",
            isKeyObject: true,
            exclusiveAction: true,
            x: 23, y: 57, w: 12, h: 13,
            doneTag: "灼傷鬆覆",
            observeNote: "右前臂約兩個手掌大小皮膚紅腫起水泡（局部二度灼傷），袖口邊緣沒有黏死在傷口上，墊邊備有乾淨無菌紗布包。",
            actions: [
              {
                id: "c8_act_burn_gauze_ok",
                stepKey: "burn_loose_gauze",
                shortLabel: "不破水泡・鬆覆無菌紗布",
                label: "短暫沖水不破水泡不塗藥，用無菌紗布鬆覆保護",
                feedback: "前臂灼傷妥善以無菌紗布鬆覆隔絕污染，水泡完整保留且無黏撕風險。",
                instructorHint: "正解（教科書 p.263–265）：不弄破水泡、不撕黏著皮膚衣物、不塗偏方藥膏，以無菌敷料鬆覆防感染。"
              },
              {
                id: "c8_act_burn_ice_pop",
                stepKey: "burn_bad_care",
                shortLabel: "冰塊直敷並挑破水泡",
                label: "拿冰袋直壓水泡止痛，挑破鼓起水泡再貼緊膠帶",
                isTrap: true,
                trapKey: "bad_burn_care",
                feedback: "冰塊直敷會導致局部血管收縮加深組織傷害，刺破水泡更大幅提高傷口感染風險！",
                instructorHint: "錯誤（教科書 p.263–265）：灼傷患處嚴禁冰敷、挑破水泡或將膠帶直接貼於灼傷皮膚上。"
              }
            ]
          },
          {
            id: "c8_hs_gauze_pack",
            title: "中下墊邊無菌紗布包",
            shortTitle: "無菌紗布",
            sharedGroup: "burn",
            isKeyObject: true,
            exclusiveAction: true,
            x: 42, y: 88, w: 14, h: 12,
            pillPos: "above",
            doneTag: "已覆無菌紗",
            observeNote: "全新密封無菌紗布敷料包——可用來處理弟兄右前臂紅腫起水泡的局部二度灼傷。",
            actions: [
              {
                id: "c8_act_pack_burn_ok",
                stepKey: "burn_loose_gauze",
                shortLabel: "不破水泡・鬆覆無菌紗布",
                label: "短暫沖水不破水泡不塗藥，用無菌紗布鬆覆保護",
                feedback: "拆開無菌紗布鬆覆於右前臂灼傷處，妥善保護完整水泡且不在傷口直接貼膠帶。",
                instructorHint: "正解（教科書 p.263–265）：灼傷以無菌紗布鬆覆，不破水泡、不塗藥膏、不冰敷。"
              },
              {
                id: "c8_act_pack_burn_bad",
                stepKey: "burn_bad_care",
                shortLabel: "冰塊直敷並挑破水泡",
                label: "拿冰袋直壓水泡止痛，挑破鼓起水泡再貼緊膠帶",
                isTrap: true,
                trapKey: "bad_burn_care",
                feedback: "冰敷與挑破水泡會加深組織傷害並大幅增加感染風險！",
                instructorHint: "錯誤（教科書 p.263–265）：灼傷嚴禁冰敷、刺破水泡或於傷處直接貼膠帶。"
              }
            ]
          }
        ],
        evaluate: function (res, ctx) {
          const steps = (res && res.steps) || [];
          const keys = (res && res.stepKeys) || [];
          const teamVal = (ctx && (typeof ctx.team === "number" ? ctx.team : ctx.stats && ctx.stats.team)) || 0;
          const fatal = steps.find((s) => s.isFatal && s.fatalBeId);
          if (fatal) {
            return "be_trapped_heat";
          }
          const hasStripCool = keys.includes("strip_cool_wet");
          const hasO2 = keys.includes("high_flow_o2");
          const hasTq = keys.includes("tourniquet_calf");
          const hasBurn = keys.includes("burn_loose_gauze");
          const hasBg = keys.includes("check_bg");
          const hasTrap = steps.some((s) => s.isTrap);

          if (!hasStripCool) {
            return "be_trapped_heat";
          }
          if (hasStripCool && hasO2 && hasTq && hasBurn && hasBg && !hasTrap) {
            return "perfect";
          }
          if (hasStripCool && hasO2 && hasTq && hasBurn && !hasTrap && teamVal >= 65) {
            return "buddy_assist_bg";
          }
          if (hasStripCool && hasO2 && hasTq) {
            return "partial_ok";
          }
          return "partial_rough";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c8_n3_perfect",
              label: "卸除重裝濡濕搧風先降溫、預充高流量純氧、小腿止血帶記時、前臂鬆覆並測血糖",
              stats: { safety: 16, control: 16, team: 12, stress: -4 },
              ppeOn: ["cool_first"],
              flags: { coolBenchComplete: true },
              competency: "c8_cool_trauma",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_smile",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "十分鐘後再量耳溫已從 40.3°C 降回 39.1°C、小腿止血帶穩穩鎖住滲血、血糖 94 也排除了低血糖！\n老顧吐出一口長氣點頭：「{{playerName}}，剛才我看著他這身防火衣腦袋差點空白，多虧你手穩把降溫、純氧、止血帶跟血糖一次做到滿分！好，抬上後艙開空調繼續每五到十分鐘追蹤體溫！」"
              },
              next: "c8_node4_drug_blue"
            },
            buddy_assist_bg: {
              id: "c8_n3_buddy",
              label: "完成核心卸裝降溫、純氧、止血帶與灼傷鬆覆，高默契下老顧順手補測指尖血糖",
              stats: { safety: 12, control: 12, team: 12, stress: 0 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "完成核心冷區降溫與創傷處置，高默契下老顧補測指尖血糖" },
              flags: { coolBenchComplete: true, buddyAssistCool: true, buddyAssistAny: true },
              competency: "c8_cool_trauma",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_calm",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "降溫、純氧、止血帶跟前臂敷料全數俐落完成！老顧順手拿起血糖機補扎一針：「默契補位！熱中暑常併低血糖，我幫你測完是 94 正常——耳溫已經往下降了，我們快把弟兄平穩移進開好冷氣的後艙！」"
              },
              next: "c8_node4_drug_blue"
            },
            partial_ok: {
              id: "c8_n3_partial_ok",
              label: "完成主要降溫、純氧與止血帶，前臂灼傷細節或指尖血糖由老顧現場補上",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "主要降溫與止血完成，部分灼傷包紮或血糖由老顧補齊" },
              flags: { coolBenchComplete: true, fireShortcut: true },
              mistake: "冷區處置漏掉前臂灼傷正確鬆覆或未順手測指尖血糖排除熱中暑併發低血糖（教科書 p.264, p.359）。",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_serious",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "老顧迅速補換前臂無菌鬆覆紗布並扎指尖測完血糖 94：「還好降溫、純氧跟止血帶三個大項有守住！記得熱中暑必測血糖、灼傷別亂碰水泡。耳溫開始退了，立刻移上開好空調的後艙！」"
              },
              next: "c8_node4_drug_blue"
            },
            partial_rough: {
              id: "c8_n3_partial_rough",
              label: "冷區雖卸裝降溫，但高流量純氧或止血帶未即時到位，由老顧接手補救",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "純氧或小腿止血帶漏項，由老顧現場補做完成" },
              flags: { coolBenchComplete: true, fireShortcut: true },
              mistake: "火場獲救同袍冷區處置遺漏預充高流量非再吸入純氧或右小腿止血帶（教科書 p.141, p.260, p.264, p.390）。",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_serious",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "老顧趕緊補上充飽儲氣袋的高流量純氧面罩並替右小腿鎖緊止血帶寫下時間 22:52：「降溫做得對，但口鼻燻黑一定要給純氧、大出血要快上止血帶！先移上開好冷氣的後艙繼續處理！」"
              },
              next: "c8_node4_drug_blue"
            },
            be_trapped_heat: {
              id: "c8_n3_be",
              label: "未卸除滾燙厚重消防衣並大量濡濕搧風降溫即欲抬上車送醫",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be2_trapped_heat",
              mistake: "違反熱急症『先降溫再送醫院』原則，未急卸阻熱消防衣並全身濡濕搧風，僅塞冰袋致核心體溫悶燒惡化（教科書 p.357–359）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c8_n3_vol_perfect",
              label: "獲老顧授權完整落實卸裝濡濕降溫、純氧、止血帶、灼傷鬆覆與指尖血糖",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["cool_first"],
              flags: { coolBenchComplete: true },
              competency: "c8_cool_trauma",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_smile",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "在老顧授權監看下，你與郝衝俐落完成卸裝濡濕搧風、充飽純氧面罩、止血帶鎖扣記時 22:52、無菌鬆覆並確認血糖 94！\n老顧看著耳溫降到 39.1°C 鬆了口氣：「{{playerName}}，有你在冷區補上每一雙手，真的穩！我們移進開好空調的後艙，記得把那頂裂痕頭盔也一起帶上去給急診看！」"
              },
              next: "c8_node4_drug_blue"
            },
            buddy_assist_bg: {
              id: "c8_n3_vol_buddy",
              label: "授權完成核心降溫、純氧、止血帶與灼傷鬆覆，高默契下老顧補測指尖血糖",
              stats: { safety: 12, control: 12, team: 14, stress: 0 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "授權完成冷區核心處置，高默契下老顧補測指尖血糖" },
              flags: { coolBenchComplete: true, buddyAssistCool: true, buddyAssistAny: true },
              competency: "c8_cool_trauma",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_calm",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "老顧順手補扎完血糖報出 94：「默契補位！你把降溫、純氧跟止血帶都顧得滴水不漏，血糖也排除了低血糖。來，小心移上開好冷氣的救護車後艙！」"
              },
              next: "c8_node4_drug_blue"
            },
            partial_ok: {
              id: "c8_n3_vol_partial_ok",
              label: "授權協助完成核心降溫與止血，灼傷鬆覆或指尖血糖由老顧現場補齊",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "核心降溫與止血完成，老顧補上灼傷鬆覆與血糖" },
              flags: { coolBenchComplete: true, fireShortcut: true },
              mistake: "冷區處置遺漏前臂灼傷正確鬆覆或指尖血糖量測（教科書 p.264, p.359）。",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_serious",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "老顧補上無菌紗布與血糖確認（94 mg/dL）：「重點降溫跟止血都有抓到！中暑要記得測血糖、灼傷不破水泡不貼膠帶。好，先移上後艙！」"
              },
              next: "c8_node4_drug_blue"
            },
            partial_rough: {
              id: "c8_n3_vol_partial_rough",
              label: "卸裝降溫外遺漏高流量純氧或止血帶，由老顧接手補做",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["cool_first"],
              ppeNote: { cool_first: "高流量純氧或止血帶漏項，由老顧即時補做" },
              flags: { coolBenchComplete: true, fireShortcut: true },
              mistake: "冷區作業漏掉高流量非再吸入純氧或右小腿止血帶（教科書 p.141, p.260, p.264）。",
              response: {
                speaker: "senior",
                scene: "c8_ff_cool_after",
                stageMood: "fireground",
                leftChar: "senior_serious",
                rightChar: "c8_injured_ff",
                activeSide: "left",
                text: "老顧迅速補戴純氧面罩與小腿止血帶記時 22:52：「降溫方向對，但口鼻燻黑的純氧跟大出血止血帶絕對不能漏！先抬進開好空調的救護車後艙。」"
              },
              next: "c8_node4_drug_blue"
            },
            be_trapped_heat: {
              id: "c8_n3_vol_be",
              label: "未卸除滾燙消防衣並濡濕搧風降溫即欲抬上車送醫",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be2_trapped_heat",
              mistake: "未卸除厚重阻熱防火衣並先以全身濡濕搧風降溫，僅塞冰袋上車致熱中暑急劇惡化（教科書 p.357–359）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 4：【核心互動 2】跨卷複用《分隊隨身藥物使用手冊》藍・創傷頁籤核藥台
    // -----------------------------------------------------------------------
    c8_node4_drug_blue: {
      id: "c8_node4_drug_blue",
      chapter: "節點 4：隨身藥物手冊・藍籤核藥台",
      type: "drug_manual_sim",
      scene: "c8_cabin_unsecured",
      stageMood: "night",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "c8_injured_ff",
      activeSide: "left",
      dynamicText: {
        emt: "移上開著冷氣的救護車後艙（頭朝前艙、腳朝尾門），弟兄體溫稍退，但小腿止血帶束緊處與灼傷劇痛讓他咬牙直喊「痛到受不了（疼痛自評 8 分）」！\n剛把擔架推進來的郝衝心疼得眼睛發紅，指著藥盒喊：「學長，自己弟兄痛成這樣！我們分隊手冊藍籤二號不是有外傷止痛針嗎，要不要快打半支曲馬多讓他好過一點？」\n老顧沒直接答應，依分隊新制把那本紅藍黑綠四色《分隊隨身藥物使用手冊》遞給你：「{{playerName}}，不靠感覺決定——你先點查眼前弟兄的意識、胸口呼吸、監視器跟長椅上的交接點檢板，再把藍籤正反兩面對清楚跟我講能不能打！」",
        volunteer: "移上開著冷氣的救護車後艙後，負傷弟兄被止血帶與灼傷痛得直冒汗、連聲喊痛（自評 8 分）。郝衝心急地問老顧：「學長，藍籤二號不是有曲馬多止痛針嗎？快給弟兄打半支吧！」\n具高級救護技術員給藥資格的老顧冷靜把《分隊隨身藥物使用手冊》遞到你手裡：「{{playerName}}，打針由我把關，但我授權你擔任這趟的核對安全官——先把畫面裡弟兄的意識狀態、胸口喘鳴、監視器跟長椅交接點檢板全看過，再翻開藍籤正反面核對，告訴我這針該不該放行！」"
      },
      drugManualSim: {
        sceneKey: "c8_cabin_unsecured",
        sceneAlt: "救護車後艙擔架床上負傷弟兄、左側生理監視器、右側長椅交接點檢板與急救包實景",
        bannerTitle: "隨身藥物手冊・藍籤核藥台：先查後艙臨床徵象，再翻藍籤核對正反八步",
        proposedLabel: "藍 2-Tramadol（曲馬多止痛注射液）",
        proposedDrugId: "blue_2_tramadol",
        initialTabId: "blue",
        initialDrugId: "blue_2_tramadol",
        recommendedDrugId: "blue_2_tramadol",
        allowHoldOnly: true,
        hideSwapBtn: true,
        requireBackFlipForHold: true,
        approveBtnLabelByRole: {
          emt: "核對無誤，放行「藍 2-曲馬多止痛針」→",
          volunteer: "核對無誤，回報放行「藍 2-曲馬多止痛針」→"
        },
        holdOnlyBtnLabelByRole: {
          emt: "依藍籤禁忌喊停！不打止痛針，盯緊氣道 →",
          volunteer: "依藍籤禁忌向老顧喊停！提醒盯緊氣道 →"
        },
        defaultNoteByRole: {
          emt: "先點擊左側畫面上的弟兄面容、胸口呼吸、長椅交接點檢板（頭盔凹痕紀錄）、雙腿止血帶、左側監視器與急救包，再翻閱右側藍籤正反面！",
          volunteer: "先點左側實景確認弟兄意識分數、交接點檢板頭創紀錄與呼吸音，再把右側藍籤正反面翻完，給老顧最穩的把關建議！"
        },
        missNote: "這個角落沒有給藥判斷線索，試著檢視擔架上弟兄面容、胸口呼吸、下肢止血帶、左側監視器，或右側長椅的交接點檢板與急救包。",
        hotspots: [
          {
            id: "c8_dm_gcs",
            title: "弟兄眼神與對答意識狀態",
            shortTitle: "弟兄面容",
            isKeyClue: true,
            x: 45, y: 37, w: 11, h: 15,
            doneTag: "GCS 13 分",
            note: "發現關鍵禁忌線索！叫喚才張眼（E3）、回答時間地點略混亂重複問自己在不在二樓（V4）、可依指令動手（M6）——昏迷指數僅【GCS 13 分】（已低於 14 分）！"
          },
          {
            id: "c8_dm_airway",
            title: "弟兄口鼻煙痕與呼吸音",
            shortTitle: "胸口呼吸",
            isKeyClue: true,
            x: 36, y: 50, w: 18, h: 17,
            doneTag: "吸氣微喘鳴",
            note: "發現危急警訊！純氧面罩下仍聽見細微高音【吸氣喘鳴】且嗓音比五分鐘前更沙啞——吸入性灼傷氣道水腫正逐漸進展，絕不能給任何可能抑制呼吸的止痛針！"
          },
          {
            id: "c8_dm_monitor",
            title: "左側檯面生理監視器",
            shortTitle: "監視器",
            isKeyClue: true,
            x: 25, y: 37, w: 11, h: 16,
            doneTag: "BP 118/74・HR 114",
            note: "生命徵象：血壓 118/74 mmHg、脈搏 114 次／分、呼吸 24 次／分、血氧 96%（高流量純氧下）、核心耳溫 39.0°C；同時留意監視器底座還沒扣緊（發車前要鎖好！）。"
          },
          {
            id: "c8_dm_leg",
            title: "右小腿止血帶與受困時間核對",
            shortTitle: "雙腿止血帶",
            isKeyClue: false,
            x: 15, y: 63, w: 28, h: 26,
            doneTag: "已止血・困20分",
            note: "右小腿出血已由止血帶確實控制（非無法壓迫之軀幹大出血，無須藍籤 #3 傳明酸），且受困僅約 20 分鐘（未達藍籤 #1 碳酸氫鈉夾困 4 小時條件）。"
          },
          {
            id: "c8_dm_book",
            title: "右側長椅急救包與四色藥物手冊",
            shortTitle: "急救包手冊",
            isKeyClue: false,
            opensBookOnMobile: true,
            x: 73, y: 56, w: 18, h: 24,
            doneTag: "翻閱藍籤",
            note: "手冊已翻至【藍・創傷】頁籤——請仔細核對藍 #2 曲馬多正面紅框禁忌（第 3 步）並點擊右下角翻至背面確認呼吸抑制注意事項（第 8 步）！"
          },
          {
            id: "c8_dm_helmet",
            title: "右側長椅交接點檢板（頭盔撞擊紀錄）",
            shortTitle: "交接點檢板",
            isKeyClue: true,
            x: 66, y: 74, w: 14, h: 17,
            doneTag: "疑似頭部創傷",
            note: "發現關鍵禁忌線索！救助組交接點檢板註記「黃色頭盔右側遭掉落鐵片砸出明顯凹痕刮傷、受困約 20 分鐘」——高度懷疑【合併頭部創傷】！"
          }
        ],
        evaluate: function (res) {
          if (res.decision === "approve_proposed") {
            return "be_silent_airway";
          }
          // hold_only
          const flippedBlue2 =
            Array.isArray(res.flippedDrugIds) && res.flippedDrugIds.includes("blue_2_tramadol");
          const keyClues = ["c8_dm_gcs", "c8_dm_helmet", "c8_dm_airway"];
          const foundCount = keyClues.filter((id) => (res.inspectedIds || []).includes(id)).length;
          if (flippedBlue2 && foundCount >= 2) {
            return "perfect";
          }
          if (foundCount >= 1 || flippedBlue2) {
            return "partial_ok";
          }
          return "partial_guess";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c8_n4_perfect",
              label: "查明 GCS 13、頭盔撞擊史與吸氣喘鳴，翻完藍籤 #2 正反面果斷喊停止痛針",
              stats: { safety: 16, control: 16, team: 12, stress: -4 },
              ppeOn: ["blue_tab_hold"],
              flags: { blueTabHeldSafe: true },
              competency: "c8_blue_tab_hold",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你把藍籤二號正反面亮給郝衝看，語氣冷靜篤定：「這針絕對不能打！弟兄昏迷指數掉到十三分、頭盔右側有明確撞擊凹痕，藍籤紅框明寫低於十四分跟頭部創傷是禁忌，背面更警告會抑制呼吸——他口鼻燻黑還帶喘鳴，打了會直接蓋掉惡化！」\n老顧把安瓿收回藥盒，欣慰拍了拍你：「這才是這本手冊真正的價值——不只是『給對藥』，更是『敢在該停的時候喊停』！我們立刻備好甦醒球，先做發車前檢查！」"
              },
              next: "c8_node5_zero_proj"
            },
            partial_ok: {
              id: "c8_n4_partial_ok",
              label: "依禁忌喊停藍籤止痛針，老顧補齊背面呼吸抑制與氣道水腫警訊提醒",
              stats: { safety: 8, control: 6, team: 6, stress: 2 },
              ppeOn: ["blue_tab_hold"],
              ppeNote: { blue_tab_hold: "已喊停禁忌止痛針，老顧補充背面呼吸抑制與氣道觀察" },
              flags: { blueTabHeldSafe: true, fireShortcut: true },
              mistake: "雖正確喊停藍籤 #2 曲馬多止痛針，但未同時檢視完整現場線索（GCS 13、頭盔凹痕、吸氣喘鳴）或未翻至背面核對步驟 5–8 呼吸抑制注意（藥物手冊藍 #2）。",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧點頭把針收起來，同時替你把藍籤二號翻到背面：「喊停方向完全正確！記得正反兩面都要看齊——正面看 GCS 低於十四跟頭部外傷禁忌，背面看嗜睡跟呼吸抑制警告，特別是他口鼻燻黑帶喘鳴，氣道一分鐘都不能漏盯！」"
              },
              next: "c8_node5_zero_proj"
            },
            partial_guess: {
              id: "c8_n4_partial_guess",
              label: "未先查清實景線索與翻背即喊停止痛針，老顧帶你補對關鍵依據",
              stats: { safety: 2, control: -4, team: 2, stress: 6 },
              ppeOn: ["blue_tab_hold"],
              ppeNote: { blue_tab_hold: "憑直覺喊停，老顧補齊 GCS 13 與頭盔凹痕依據" },
              flags: { blueTabHeldSafe: true, fireShortcut: true },
              mistake: "喊停給藥前未逐項核對弟兄意識分數（GCS 13）、裂痕頭盔與藍籤 #2 正反兩面依據，易在實務中難以說服搭檔（藥物手冊藍 #2）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧幫你指著頭盔凹痕跟手冊藍籤二號：「停下來沒錯，但喊停不能只靠感覺！你看他對答只有十三分、頭盔砸凹了還帶微喘鳴，把證據跟手冊正反面攤出來，全車才會心服口服！」"
              },
              next: "c8_node5_zero_proj"
            },
            be_silent_airway: {
              id: "c8_n4_be",
              label: "未依藍籤 #2 禁忌喊停，放行對昏迷指數 13 且疑頭創吸入性傷患施打曲馬多止痛針",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be3_silent_airway",
              mistake: "未依《分隊隨身藥物使用手冊》藍 #2 禁忌攔停（GCS <14 且合併頭部創傷），施打止痛針掩蓋腦傷並加速吸入性氣道水腫呼吸抑制。"
            }
          },
          volunteer: {
            perfect: {
              id: "c8_n4_vol_perfect",
              label: "獲授權查明 GCS 13、頭盔凹痕與微喘鳴，翻完藍籤 #2 正反面向老顧喊停止痛針",
              stats: { safety: 16, control: 16, team: 14, stress: -4 },
              ppeOn: ["blue_tab_hold"],
              flags: { blueTabHeldSafe: true },
              competency: "c8_blue_tab_hold",
              response: {
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你把藍籤二號正反面攤在老顧與郝衝面前清楚報告：「學長，這針符合禁忌不能打！弟兄昏迷指數十三分、頭盔右側有撞擊凹痕，而且聲音更啞帶喘鳴，背面也提醒會呼吸抑制！」\n老顧把安瓿收妥，眼神滿是信任：「這關守得太漂亮了！協勤雙眼幫我把所有禁忌都攤在檯面上，郝衝也看懂了。備好甦醒球，發車前把後艙先鎖乾淨！」"
              },
              next: "c8_node5_zero_proj"
            },
            partial_ok: {
              id: "c8_n4_vol_partial_ok",
              label: "向老顧喊停止痛針，老顧補齊背面呼吸抑制與氣道警訊核對",
              stats: { safety: 8, control: 6, team: 8, stress: 2 },
              ppeOn: ["blue_tab_hold"],
              ppeNote: { blue_tab_hold: "已提醒喊停，老顧補對藍籤背面呼吸抑制注意" },
              flags: { blueTabHeldSafe: true, fireShortcut: true },
              mistake: "向學長喊停時未完整檢視實景線索或未翻閱藍籤 #2 背面呼吸抑制注意事項（藥物手冊藍 #2）。",
              response: {
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧點頭把藥收回並翻開背面：「提醒喊停很及時！下回記得把正面 GCS 低於十四跟頭部外傷、背面呼吸抑制都一起翻完報出來，我們把甦醒球放手邊準備發車！」"
              },
              next: "c8_node5_zero_proj"
            },
            partial_guess: {
              id: "c8_n4_vol_partial_guess",
              label: "未先點查線索與翻背即建議不打，老顧帶你對完藍籤依據",
              stats: { safety: 2, control: -4, team: 4, stress: 6 },
              ppeOn: ["blue_tab_hold"],
              ppeNote: { blue_tab_hold: "憑直覺建議不打，老顧補對 GCS 13 與頭盔依據" },
              flags: { blueTabHeldSafe: true, fireShortcut: true },
              mistake: "未先查明現場線索與藍籤 #2 正反兩面內容即提出喊停建議（藥物手冊藍 #2）。",
              response: {
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧指著頭盔凹痕與藍籤二號：「感覺對了，但協勤核對要把實景證據跟手冊正反頁一起核實，說出來的每句提醒才有份量！準備檢查後艙發車。」"
              },
              next: "c8_node5_zero_proj"
            },
            be_silent_airway: {
              id: "c8_n4_vol_be",
              label: "未依藍籤 #2 禁忌向老顧喊停，放行給予禁忌止痛針",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be3_silent_airway",
              mistake: "協助核藥時未抓出藍籤 #2『GCS <14 或合併頭部創傷不得給藥』禁忌，釀成呼吸抑制與吸入性氣道惡化危象。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 5：【核心互動 3】開車前「零拋射物」後艙實景鎖固作業台（renderSequenceBenchSim）
    // c8_cabin_unsecured → 全鎖固後自動無縫切換 c8_cabin_zero_proj
    // -----------------------------------------------------------------------
    c8_node5_zero_proj: {
      id: "c8_node5_zero_proj",
      chapter: "節點 5：發車前零拋射物實景鎖固",
      type: "sequence_bench",
      scene: "c8_cabin_unsecured",
      stageMood: "night",
      speaker: "partner",
      leftChar: "partner_eager",
      rightChar: "senior_serious",
      activeSide: "left",
      dynamicText: {
        emt: "急著送同袍去有燒傷與外傷能力的責任醫院，郝衝已經翻進前艙駕駛座手握排檔桿大喊：「後面好了吧？弟兄嗓子越來越啞，我直接踩油門衝出去了！」\n你一眼掃過混亂的救護車後艙——剛才忙著抬人跟核藥，左檯面的攜帶式生理監視器還歪在檯緣、擔架束帶垂在兩側、長椅上散著急救包跟點檢板！發車前你立刻喊住郝衝，親自把後艙所有隱藏風險逐項鎖妥。",
        volunteer: "前艙的郝衝已發動引擎回頭喊：「後面好了沒？弟兄喘鳴聽起來不妙，我要踩油門直奔責任醫院了！」\n老顧一手穩住負傷弟兄的氧氣面罩並預警急診，一面授權交代：「{{playerName}}，車子還沒鎖穩絕不能動！我顧著氣道，你幫我把整個後艙每一個沒鎖好、會飛起來砸人的地方全部清查鎖死，確定沒問題再喊發車！」"
      },
      sequenceBench: {
        mode: "checklist",
        sceneKey: "c8_cabin_unsecured",
        afterSceneKey: "c8_cabin_zero_proj",
        sceneAlt: "發車前台灣 119 救護車後艙（頭朝前艙）：未入座監視器、鬆開氧瓶束環、未扣擔架束帶與散放雜物實景",
        bannerTitle: "開車前零拋射物實景巡檢：點擊後艙器材與安全設備逐項鎖固",
        howToLineByRole: {
          emt: "操作方式：點擊後艙裡待鎖固的器材與安全帶（不限先後順序）→ 從下方選處置 → 全部完成後按右上發車",
          volunteer: "操作方式：獲老顧授權，點擊後艙待鎖固器材與安全帶（不限順序）→ 下方選處置 → 完成後按右上發車"
        },
        submitBtnLabel: "鎖固完畢・喊「後艙 OK，發車！」→",
        defaultNoteByRole: {
          emt: "直接點擊後艙裡的生理監視器、左側壁掛氧瓶、擔架床束帶與紅色地板鎖、右側長椅雜物及右下安全帶逐一確認鎖固（不限順序）。",
          volunteer: "點擊畫面中所有可能成為拋射物的器材、擔架鎖點與右下角安全帶（不限順序），確認鎖固後再通知駕駛出發。"
        },
        missNote: "這處車壁平整無鬆脫物，試著檢查左側檯面監視器、壁掛綠肩氧瓶、擔架床束帶與紅色地板鎖、右側長椅雜物及右下安全帶。",
        requiredStepKeys: ["lock_monitor", "lock_stretcher", "lock_o2_ring", "stow_bench", "crew_belt"],
        hotspots: [
          {
            id: "c8_zp_o2_cyl",
            title: "左側壁掛綠肩銀身氧氣鋼瓶與輸液固定架",
            shortTitle: "氧瓶與掛鉤",
            isKeyObject: true,
            exclusiveAction: true,
            x: 33, y: 23, w: 12, h: 25,
            doneTag: "氧瓶束環扣妥",
            observeNote: "壁面固定的大型綠肩氧氣鋼瓶金屬束環還沒扣緊，一旁輸液掛鉤若掛輸液袋也須確實固定防晃落。",
            actions: [
              {
                id: "c8_act_lock_o2",
                stepKey: "lock_o2_ring",
                shortLabel: "氧瓶束環扣緊＋殘壓與輸液固定",
                label: "扣死氧瓶金屬束環核殘壓，輸液袋卡入固定夾",
                feedback: "氧氣鋼瓶雙道金屬束環扣緊、壓力錶飽滿，輸液袋穩妥卡入固定夾不會隨急煞甩落！",
                instructorHint: "正解（手冊 p.77, p.98）：氧瓶固定環扣上、確認剩餘氣量，且輸液袋須固定至固定架非單純懸掛。"
              }
            ]
          },
          {
            id: "c8_zp_monitor",
            title: "左側檯面滑偏的攜帶式生理監視器",
            shortTitle: "監視器",
            isKeyObject: true,
            exclusiveAction: true,
            x: 25, y: 37, w: 11, h: 16,
            doneTag: "監視器鎖死",
            observeNote: "沉重的灰黑色生理監視器整個脫離金屬固定扣座、歪斜滑到檯面邊緣——一個急煞就會變成致命飛彈直衝人員！",
            actions: [
              {
                id: "c8_act_lock_mon",
                stepKey: "lock_monitor",
                shortLabel: "監視器推回底座喀噠鎖死",
                label: "推回金屬底座壓扣喀噠鎖死，回拉確認不動",
                feedback: "「喀噠！」生理監視器牢牢咬死在檯面金屬底座上，用力試拉完全不動！",
                instructorHint: "正解（手冊 p.77, p.80）：手冊案例即為未入座的生理監視器急煞飛出砸斷同仁鎖骨，開車前必鎖入固定架。"
              },
              {
                id: "c8_act_hold_mon_be",
                stepKey: "hold_monitor_hand",
                shortLabel: "先發車、用手扶著監視器",
                label: "插槽一時難卡上，先發車再用手肘壓著扶穩",
                isFatal: true,
                fatalBeId: "c8_be4_flying_monitor",
                feedback: "你決定不鎖底座改靠手扶著就喊發車，沉重監視器在檯緣隨著起步晃動……",
                instructorHint: "致命紅線（BE-4｜手冊 p.77, p.80）：急煞慣性力道遠超人手能扶住的極限，未鎖固重型器材將成致命拋射物。"
              }
            ]
          },
          {
            id: "c8_zp_stretcher",
            title: "擔架床肩橫束帶與紅色地板雙鎖點",
            shortTitle: "擔架與地板鎖",
            isKeyObject: true,
            exclusiveAction: true,
            x: 14, y: 55, w: 42, h: 41,
            doneTag: "擔架束帶鎖妥",
            observeNote: "弟兄頭朝前艙躺在擔架床上，但肩部束帶未扣、床底紅色地板滑槽鎖舌明顯彈開翹起，尚未回拉確認咬合！",
            actions: [
              {
                id: "c8_act_lock_str",
                stepKey: "lock_stretcher",
                shortLabel: "雙鎖點回拉＋肩橫束帶扣緊",
                label: "回拉確認地板雙鎖點咬合，扣緊肩部與骨盆束帶",
                feedback: "擔架地板雙鎖點穩穩咬死、肩部與骨盆束帶平整服貼扣緊（避開小腿止血帶壓迫）！",
                instructorHint: "正解（手冊 p.77, p.98）：開車前須雙重確認擔架鎖點卡聲，並落實肩部與橫向束帶固定防急煞滑脫。"
              },
              {
                id: "c8_act_only_waist",
                stepKey: "half_strap",
                shortLabel: "只扣單條腰帶省時間",
                label: "怕壓傷口只扣單條鬆腰帶，滑槽推到底就發車",
                isTrap: true,
                trapKey: "weak_stretcher",
                feedback: "僅扣一條鬆垮腰帶且沒回拉確認地板鎖，遇急煞時傷患極易往前衝撞前隔板！",
                instructorHint: "錯誤（手冊 p.77, p.98）：須使用配備之肩部與橫向束帶並回拉確認擔架雙鎖點。"
              }
            ]
          },
          {
            id: "c8_zp_bench_items",
            title: "右側長椅未扣蓋急救包與硬殼點檢板",
            shortTitle: "急救包與點檢板",
            isKeyObject: true,
            exclusiveAction: true,
            x: 66, y: 56, w: 25, h: 33,
            doneTag: "雜物收納完畢",
            observeNote: "右側長椅散放著敞開拉鍊的紅色急救包與硬殼金屬夾點檢板，都是行車急煞最常飛起割人的拋射物！",
            actions: [
              {
                id: "c8_act_stow_all",
                stepKey: "stow_bench",
                shortLabel: "急救包拉妥扣帶＋收納點檢板",
                label: "手冊入袋拉鍊扣帶固定，點檢板收進專屬置物格",
                feedback: "長椅面瞬間清出零雜物空間，急救包與點檢板穩穩收入固定槽，手冊伸手即取又不怕飛拋！",
                instructorHint: "正解（手冊 p.77, p.98）：急救包、點檢板與個人用品均須收納固定，嚴禁隨意散置於空座椅或擔架上。"
              }
            ]
          },
          {
            id: "c8_zp_crew_belt",
            title: "右側長椅人員安全帶",
            shortTitle: "後艙安全帶",
            isKeyObject: true,
            exclusiveAction: true,
            x: 80, y: 83, w: 16, h: 15,
            pillPos: "above",
            doneTag: "全員安全帶",
            observeNote: "黑色安全帶扣環正散落在椅面右下角尚未繫上——待會行進間若因病情真的必須站起來處置，也得牢記先告知駕駛！",
            actions: [
              {
                id: "c8_act_belt_on",
                stepKey: "crew_belt",
                shortLabel: "全員坐好繫安全帶並約定起身通報",
                label: "全員坐好繫緊安全帶，約定起身先喊駕駛放慢",
                feedback: "安全帶扣環清脆卡上！郝衝從前隔板回喊：「收到！要站起來先喊一聲我就收油門，準備出發！」",
                instructorHint: "正解（手冊 p.75）：全員繫安全帶是絕對底線，若病情需要解開站立必同步明確告知駕駛放慢避急煞。"
              },
              {
                id: "c8_act_stand_ready_be",
                stepKey: "stand_no_belt",
                shortLabel: "不繫安全帶方便隨時站起處置",
                label: "怕隨時得急救先不繫安全帶，半蹲抓扶手撐著",
                isFatal: true,
                fatalBeId: "c8_be4_flying_monitor",
                feedback: "你沒繫安全帶便半蹲抓著扶手喊發車，遇上突然煞車時雙手根本抓不住車身慣性……",
                instructorHint: "致命紅線（BE-4｜手冊 p.75）：嚴禁行車中無必要不繫安全帶或默默站立操作，急煞極易造成嚴重撞擊傷亡。"
              }
            ]
          },
          {
            id: "c8_zp_front_cab",
            title: "前隔板通道與駕駛座郝衝",
            shortTitle: "前艙駕駛",
            isKeyObject: false,
            x: 56, y: 15, w: 12, h: 48,
            doneTag: "前艙通訊",
            observeNote: "透過前隔板通道能清楚看見前艙駕駛背影與工業區夜路——後艙所有項目確認完畢後，點右上角確認鍵即可清楚下達發車指令。"
          }
        ],
        evaluate: function (res, ctx) {
          const steps = (res && res.steps) || [];
          const keys = (res && res.stepKeys) || [];
          const teamVal = (ctx && (typeof ctx.team === "number" ? ctx.team : ctx.stats && ctx.stats.team)) || 0;
          const fatal = steps.find((s) => s.isFatal && s.fatalBeId);
          if (fatal) {
            return "be_flying_monitor";
          }
          const hasMon = keys.includes("lock_monitor");
          const hasStr = keys.includes("lock_stretcher");
          const hasO2 = keys.includes("lock_o2_ring");
          const hasStow = keys.includes("stow_bench");
          const hasBelt = keys.includes("crew_belt");
          const hasTrap = steps.some((s) => s.isTrap);

          if (!hasMon) {
            return "be_flying_monitor";
          }
          if (hasMon && hasStr && hasO2 && hasStow && hasBelt && !hasTrap) {
            return "perfect";
          }
          if (hasMon && hasStr && hasBelt && (hasO2 || hasStow) && !hasTrap && teamVal >= 65) {
            return "buddy_assist_proj";
          }
          if (hasMon && hasStr && hasBelt) {
            return "partial_ok";
          }
          return "partial_rough";
        },
        outcomes: {
          emt: {
            perfect: {
              id: "c8_n5_perfect",
              label: "發車前五項零拋射物全數鎖固（監視器、擔架、氧瓶、雜物、安全帶），急煞紋絲不動",
              stats: { safety: 16, control: 14, team: 12, stress: -4 },
              ppeOn: ["zero_proj"],
              flags: { zeroProjLocked: true },
              competency: "c8_zero_proj",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "五處全部喀噠鎖死！剛駛出工業區閘口，一輛違規搶道的機車突然竄出——郝衝一個重踩急煞，全車劇震一下，左側生理監視器、氧氣鋼瓶、擔架床跟長椅面竟然紋絲不動！\n老顧低聲笑了出來：「看到沒？剛剛多花的那十秒，把我們整車人的命跟鎖骨全保住了！」"
              },
              next: "c8_node6_wheel"
            },
            buddy_assist_proj: {
              id: "c8_n5_buddy",
              label: "鎖死監視器、擔架與安全帶，高默契下老顧順手幫你扣妥最後一處氧瓶束環或長椅雜物",
              stats: { safety: 12, control: 10, team: 12, stress: 0 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "鎖妥核心器材與安全帶，高默契下老顧補扣氧瓶或雜物" },
              flags: { zeroProjLocked: true, buddyAssistProj: true, buddyAssistAny: true },
              competency: "c8_zero_proj",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你把監視器跟擔架鎖死坐好，老顧出發前順手幫你把長椅雜物收進格、扣緊最後一道金屬束環：「默契補位！全車零拋射物就位，郝衝發車！」"
              },
              next: "c8_node6_wheel"
            },
            partial_ok: {
              id: "c8_n5_partial_ok",
              label: "鎖妥監視器、擔架與安全帶，漏收氧瓶束環或長椅雜物經老顧急喊補鎖",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "監視器已鎖妥，氧瓶束環或長椅雜物由老顧發車前補收" },
              flags: { zeroProjLocked: true, fireShortcut: true },
              mistake: "發車前漏掉氧瓶金屬束環扣緊或右側長椅散落點檢板／急救包固定（手冊 p.77, p.98）。",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "車剛要起步，老顧眼尖喊停兩秒把長椅硬殼點檢板塞進固定格、扣上氧瓶束環：「還好監視器有鎖死！記得車內只要沒扣好的小東西，急煞一樣會飛起來砸人。好，出發！」"
              },
              next: "c8_node6_wheel"
            },
            partial_rough: {
              id: "c8_n5_partial_rough",
              label: "雖鎖妥監視器，但擔架雙鎖點或安全帶未確實扣妥，由老顧出聲攔車補救",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "擔架束帶或人員安全帶漏確認，由老顧喊停補妥" },
              flags: { zeroProjLocked: true, fireShortcut: true },
              mistake: "開車前確認清單遺漏擔架雙鎖點／肩橫束帶或後艙安全帶（手冊 p.75, p.77, p.98）。",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧直接敲隔板喊停郝衝：「等一下再踩！擔架肩部束帶跟我們自己安全帶還沒扣好！」迅速補扣聽見喀噠聲後才正式出發前往責任醫院。"
              },
              next: "c8_node6_wheel"
            },
            be_flying_monitor: {
              id: "c8_n5_be",
              label: "漏鎖檯面攜帶式生理監視器或未繫安全帶即發車，途經急煞釀拋射撞擊",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be4_flying_monitor",
              mistake: "省略開車前零拋射物鎖固清單，使未入座之生理監視器於急煞時騰空飛砸造成嚴重二次傷害（手冊 p.75, p.77, p.80）。"
            }
          },
          volunteer: {
            perfect: {
              id: "c8_n5_vol_perfect",
              label: "獲授權完成後艙五項零拋射物全數鎖固與安全帶確認，急煞紋絲不動",
              stats: { safety: 16, control: 14, team: 14, stress: -4 },
              ppeOn: ["zero_proj"],
              flags: { zeroProjLocked: true },
              competency: "c8_zero_proj",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "你逐項清查鎖死後高聲回報：「後艙零拋射物全數就位、安全帶扣妥，發車！」\n才出工業區路口就遇上一台違規竄出的機車逼得郝衝急煞——車廂一晃，監視器、氧瓶與擔架紋絲不動！老顧豎起大拇指：「剛才這十秒把關，值千金！」"
              },
              next: "c8_node6_wheel"
            },
            buddy_assist_proj: {
              id: "c8_n5_vol_buddy",
              label: "鎖妥監視器、擔架與安全帶，高默契下老顧順手補扣剩餘一項雜物或氧瓶束環",
              stats: { safety: 12, control: 10, team: 14, stress: 0 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "鎖妥核心器材，高默契下老顧順手補齊最後一道固定" },
              flags: { zeroProjLocked: true, buddyAssistProj: true, buddyAssistAny: true },
              competency: "c8_zero_proj",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧順手把最後一件點檢板收進格並扣妥金屬束環：「默契補位！監視器跟擔架你鎖得超牢，全員繫妥安全帶，郝衝出發！」"
              },
              next: "c8_node6_wheel"
            },
            partial_ok: {
              id: "c8_n5_vol_partial_ok",
              label: "鎖妥監視器與安全帶，老顧補收漏掉的氧瓶束環或長椅點檢板",
              stats: { safety: 2, control: 0, team: 2, stress: 6 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "監視器已鎖固，老顧補收長椅雜物或氧瓶束環" },
              flags: { zeroProjLocked: true, fireShortcut: true },
              mistake: "發車前巡檢漏掉氧瓶固定束環或長椅散落點檢板／急救包收納（手冊 p.77, p.98）。",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "老顧在發車前一秒補收長椅點檢板並扣好氧瓶束環：「監視器鎖得漂亮！順眼再掃一遍椅面跟氧瓶束環就滿分了。好，發車！」"
              },
              next: "c8_node6_wheel"
            },
            partial_rough: {
              id: "c8_n5_vol_partial_rough",
              label: "鎖妥監視器但擔架雙鎖點或安全帶漏檢，由老顧喊停補鎖",
              stats: { safety: -8, control: -8, team: -2, stress: 10 },
              ppeOn: ["zero_proj"],
              ppeNote: { zero_proj: "擔架鎖點或安全帶由老顧喊停補扣" },
              flags: { zeroProjLocked: true, fireShortcut: true },
              mistake: "後艙巡檢漏確認擔架雙鎖點束帶或後艙乘員安全帶（手冊 p.75, p.77, p.98）。",
              response: {
                speaker: "senior",
                scene: "c8_cabin_zero_proj",
                stageMood: "night",
                leftChar: "senior_serious",
                rightChar: "partner_shocked",
                activeSide: "left",
                text: "老顧敲隔板暫停出發兩秒，補扣擔架肩帶與安全帶：「監視器鎖了，擔架跟人的安全帶一樣缺一不可！現在穩了，出發！」"
              },
              next: "c8_node6_wheel"
            },
            be_flying_monitor: {
              id: "c8_n5_vol_be",
              label: "漏鎖檯面生理監視器或未繫安全帶即喊發車，急煞釀拋射事故",
              stats: { safety: -60, control: -25, stress: 24 },
              triggerBE: "c8_be4_flying_monitor",
              mistake: "未於發車前將生理監視器確實鎖入固定底座或未繫安全帶，急煞致重型器材飛拋傷人（手冊 p.75, p.77, p.80）。"
            }
          }
        }
      }
    },

    // -----------------------------------------------------------------------
    // 節點 6：119 手持無線電 4 頻道途中突發（零劇透，強化火場後送安全與藍籤延伸）
    // -----------------------------------------------------------------------
    c8_node6_wheel: {
      id: "c8_node6_wheel",
      chapter: "節點 6：119 後送途中無線電突發",
      type: "wheel",
      scene: "c8_cabin_zero_proj",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "c8_injured_ff",
      activeSide: "none",
      text: "救護車平穩駛離工業區外圍，空調冷風持續吹送、耳溫穩步退至 38.6°C。就在趕往責任醫院的深夜幹道上，胸前 119 無線電與後艙突然跳出緊急插播……\n點擊掃描鎖定本趟突發狀況！"
    },

    // --- 突發甲：紅燈後段（無號誌路口跟車盲區逐段停煞）---
    c8_eventA_intro: {
      id: "c8_eventA_intro",
      chapter: "突發甲：紅燈後段",
      type: "choice",
      isCrisisNode: true,
      scene: "c8_cabin_zero_proj",
      stageMood: "night",
      speaker: "partner",
      leftChar: "partner_shocked",
      rightChar: "senior_serious",
      activeSide: "left",
      text: "駛出工業區外圍無號誌四線道大路口，前方替你們開路的消防器材車剛鳴笛穿過中央。右側工地圍籬擋住視線，一束刺眼的大貨車頭燈正高速逼近路口——前艙的郝衝猶豫著問：「前面器材車幫我們把路開好了，我直接踩過去嗎？」",
      choices: [
        {
          id: "c8_evA_good",
          label: "喊停比照紅燈逐段停煞按喇叭，確認貨車停再過",
          stats: { safety: 14, control: 12, team: 10, stress: -4 },
          instructorHint: "正解（手冊 p.53–54）：無號誌路口一律比照紅燈採逐段停煞、按鳴喇叭，即使有前車開路也不可假設視線盲區來車已讓行。",
          response: {
            speaker: "partner",
            leftChar: "partner_eager",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "郝衝穩穩在停止線煞住、連續短按喇叭——右側砂石貨車聽見喇叭趕緊放慢閃燈讓行！郝衝咧嘴笑著報回後艙：「安全過關！真的不能偷懶看前車屁股！」"
          },
          next: "c8_node7_isbar"
        },
        {
          id: "c8_evA_rush_be",
          label: "開著紅藍燈又跟器材車後，催油門搶貨車前通過",
          stats: { safety: -60, control: -25, stress: 24 },
          triggerBE: "c8_be1_blind_redlight",
          mistake: "於無號誌視線盲區跟車搶快未逐段停煞，險遭右側大貨車側面高速撞擊（手冊 p.53–54）。",
          instructorHint: "致命紅線（BE-1｜手冊 p.53–54）：無號誌路口比照紅燈，跟車搶快是最致命的路口事故主因。"
        },
        {
          id: "c8_evA_cross_yellow",
          label: "跨雙黃線借對向車道繞過路口慢車，先拉開距離",
          stats: { safety: -12, control: -10, team: -4, stress: 12 },
          flags: { fireShortcut: true },
          mistake: "於路口跨越雙黃線逆向超車，極易與橫向直行或轉彎車輛發生正面與側向碰撞（手冊 p.54 圖 3-18）。",
          instructorHint: "錯誤（手冊 p.54 圖 3-18）：切記避免在交岔路口跨越雙黃線逆向行駛。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_shocked",
            activeSide: "left",
            text: "老顧馬上制止：「路口絕不能跨雙黃線逆向！維持車道逐段停煞、按喇叭確認右側貨車停下再穩穩過！」兩人這才安全駛離路口。"
          },
          next: "c8_node7_isbar"
        }
      ]
    },

    // --- 突發乙：聲音變輕（吸入性灼傷吸氣喘鳴突然消失＝氣道幾近完全阻塞！）---
    c8_eventB_intro: {
      id: "c8_eventB_intro",
      chapter: "突發乙：聲音變輕",
      type: "choice",
      isCrisisNode: true,
      scene: "c8_cabin_zero_proj",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "c8_injured_ff",
      rightChar: "senior_serious",
      activeSide: "none",
      text: "車程還剩四分鐘。剛才還聽得見的沙啞嗓音與高尖吸氣喘鳴聲，這秒鐘突然變得異常安靜——你一抬頭，卻見弟兄眉頭緊鎖掙扎、胸口起伏明顯變淺、嘴唇開始泛暗，監視器血氧從 96% 驟降到 87%！",
      choices: [
        {
          id: "c8_evB_good",
          label: "識破氣道快完全阻塞，甦醒球接純氧並急呼插管",
          stats: { safety: 14, control: 16, team: 10, stress: -2 },
          instructorHint: "正解（教科書 p.195–196, p.264, p.390–391）：原本吸氣喘鳴突消失伴血氧驟降代表上呼吸道幾乎完全閉鎖；給高濃度氧後 SpO2 <90% 且惡化即應以甦醒球輔助通氣並預警急診立即插管。",
          response: {
            speaker: "senior",
            leftChar: "senior_smile",
            rightChar: "c8_injured_ff",
            activeSide: "left",
            text: "你秒抓手邊袋瓣罩甦醒球扣緊接上高流量氧氣配合節奏輔助通氣，同時無線電急呼急診：「吸入性灼傷氣道惡化、血氧掉到 87%，請立即備妥氣管插管與燒傷團隊在門口接車！」血氧緩緩拉回 93%，老顧眼神滿是讚許：「差點被『安靜』騙過去，抓得太準！」"
          },
          next: "c8_node7_isbar"
        },
        {
          id: "c8_evB_relieved_be",
          label: "以為喘鳴停了是純氧見效，調暗車燈讓他休息",
          stats: { safety: -60, control: -25, stress: 24 },
          triggerBE: "c8_be3_silent_airway",
          mistake: "誤將吸入性灼傷上呼吸道喘鳴突然消失當成病情好轉，未即刻輔助通氣與預警插管致急性窒息缺氧（教科書 p.195–196, p.264, p.390）。",
          instructorHint: "致命紅線（BE-3）：吸入性灼傷病患原本有喘鳴卻突然『沒聲音＋胸廓變淺＋血氧驟降』，絕非好轉，而是上呼吸道快完全腫死的前兆！"
        },
        {
          id: "c8_evB_mist_neb",
          label: "懷疑煙塵誘發支氣管痙攣，先換綠籤霧化吸看看",
          stats: { safety: -12, control: -12, team: -2, stress: 12 },
          flags: { fireShortcut: true },
          mistake: "混淆上呼吸道熱水腫喘鳴與下呼吸道支氣管痙攣哮鳴，延誤甦醒球輔助通氣與急診插管預警（教科書 p.225, p.264）。",
          instructorHint: "錯誤（教科書 p.225, p.264）：吸氣喘鳴屬上呼吸道阻塞，不可浪費時間改上霧化器而拖延輔助通氣與預警醫院。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "c8_injured_ff",
            activeSide: "left",
            text: "老顧一把拿過甦醒球接手輔助通氣並急喊急診預警：「這不是氣喘哮鳴，是喉頭熱水腫快堵死了！血氧低於九十且變差立刻甦醒球加壓通氣、叫醫院門口準備插管！」血氧總算回穩至 92%。"
          },
          next: "c8_node7_isbar"
        }
      ]
    },

    // --- 突發丙：起身的瞬間（醫療艙行進間解安全帶站立必先告知駕駛｜手冊 p.75）---
    c8_eventC_intro: {
      id: "c8_eventC_intro",
      chapter: "突發丙：起身的瞬間",
      type: "choice",
      isCrisisNode: true,
      scene: "c8_cabin_zero_proj",
      stageMood: "night",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_eager",
      activeSide: "none",
      text: "高速幹道上一個柏油路面接縫劇烈震動，左側壁面流量計下方的純氧導管接頭被震脫了！伸手在原位差了十公分勾不到，必須解開安全帶探身跨過擔架插緊。前面郝衝正以時速六十公里準備切線超車——",
      choices: [
        {
          id: "c8_evC_good",
          label: "大喊告知郝衝要解帶探身，等車放慢穩住再接管",
          stats: { safety: 14, control: 12, team: 12, stress: -4 },
          instructorHint: "正解（手冊 p.75）：醫療艙內救護員因病情須解開安全帶站立或探身時，必先同步明確告知駕駛放慢車速、避免急煞與劇烈過彎。",
          response: {
            speaker: "partner",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "right",
            text: "郝衝立刻收油門穩住方向盤大聲覆誦：「收到！時速降到三十穩穩直行不切線，好了再跟我講！」你三秒插緊氧氣接頭、坐回長椅喀噠扣回安全帶：「接妥坐好了，可以正常開！」整趟穩如平地。"
          },
          next: "c8_node7_isbar"
        },
        {
          id: "c8_evC_silent_stand_be",
          label: "接管只要兩秒不想打擾駕駛，悄悄解帶起身插緊",
          stats: { safety: -55, control: -20, stress: 22 },
          triggerBE: "c8_be4_flying_monitor",
          mistake: "未先告知駕駛即擅自解開安全帶於行進間站立操作，遇車輛變道急煞釀成嚴重拋跌撞傷（手冊 p.75）。",
          instructorHint: "致命紅線（BE-4｜手冊 p.75）：永遠不要在駕駛不知情下默默解開安全帶起身，那兩秒正好夠一個急煞把人甩飛。"
        },
        {
          id: "c8_evC_wait_hospital",
          label: "安全帶不能解且剩四分鐘，先忍著到急診再重接",
          stats: { safety: -12, control: -12, team: -2, stress: 12 },
          flags: { fireShortcut: true },
          mistake: "放任疑似吸入性灼傷與一氧化碳暴露傷患斷氧長達四分鐘，未善用『同步告知駕駛減速』機制安全完成必要醫療處置（手冊 p.75；教科書 p.264）。",
          instructorHint: "錯誤（手冊 p.75）：安全帶規定允許為挽救生命的必要處置解開，但前提是『同步明確告知駕駛放慢避急煞』，絕非放任病人斷氧。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧馬上敲隔板大喊：「郝衝先放慢別急煞，我們後艙要探身插回氧氣管！」車速放穩後老顧秒接回管路坐好繫回安全帶：「安全守則不是叫你放著病人斷氧，而是叫你先跟駕駛講好再動！」"
          },
          next: "c8_node7_isbar"
        }
      ]
    },

    // --- 突發丁：另一頭的傷者（延伸藍籤 #3 Tranexamic Acid 傳明酸 vs 藍 #1 碳酸氫鈉）---
    c8_eventD_intro: {
      id: "c8_eventD_intro",
      chapter: "突發丁：另一頭的傷者",
      type: "choice",
      isCrisisNode: true,
      scene: "c8_cabin_zero_proj",
      stageMood: "night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      text: "無線電忽然插進同梯支援友車的緊急確認：「二車呼叫一車！廠房側門剛拉出一名傷後 25 分鐘遭倒塌鋼架壓撞的男性工人，骨盆不穩疑似嚴重內出血、無法綁止血帶，現在血壓 82/50、心跳 128！請問翻藍籤應該走哪一支藥跟怎麼給？」",
      choices: [
        {
          id: "c8_evD_good",
          label: "報藍籤三號傳明酸：抽四支 1000 mg 滴注十分鐘",
          stats: { safety: 12, control: 14, team: 12, stress: -2 },
          instructorHint: "正解（藥物手冊藍籤 #3 Tranexamic Acid）：創傷後 3 小時內、無法以止血帶／壓迫止血且 SBP <90 或 HR ≥120 之出血休克，抽 4 支（1000 mg）加入 100 mL N/S 滴注 10 分鐘（同時固定骨盆、保暖與預警外傷小組）。",
          response: {
            speaker: "dispatch",
            leftChar: "senior_smile",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "友車立刻大聲覆誦：「收到！藍籤三號傳明酸、確認傷後二十五分鐘在三小時內、無併用凝血酶與過敏史，四支一千毫克滴注十分鐘、同步骨盆固定保暖！」老顧笑著看你：「連藍籤三兄弟都分得這麼清楚，出師了！」"
          },
          next: "c8_node7_isbar"
        },
        {
          id: "c8_evD_nahco3",
          label: "聽見被重物壓撞，先報藍籤一號碳酸氫鈉防擠壓",
          stats: { safety: -8, control: -10, team: -2, stress: 8 },
          flags: { fireShortcut: true },
          mistake: "混淆藍籤 #1（Sodium Bicarbonate：限肢體夾困且預期受困 ≥4 小時經醫導啟動）與藍籤 #3（Tranexamic Acid：傷後 3 小時內嚴重內出血休克）（藥物手冊藍 #1, #3）。",
          instructorHint: "錯誤（藥物手冊藍 #1 vs #3）：該傷患僅受困 25 分鐘未滿 4 小時，且核心危象為骨盆內出血休克（BP 82/50、HR 128），應走藍 #3 傳明酸。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧立刻切回麥克風更正：「二車更正！受困才二十五分鐘沒滿四小時不是藍一碳酸氫鈉！現在是骨盆內出血休克血壓八十二、心跳一二八，對照【藍籤三號傳明酸】抽四支一千毫克滴注十分鐘、同步骨盆固定！」"
          },
          next: "c8_node7_isbar"
        },
        {
          id: "c8_evD_txa_fast_push",
          label: "報藍籤三號傳明酸，休克太急建議直接靜脈快推",
          stats: { safety: -10, control: -10, team: -2, stress: 10 },
          flags: { fireShortcut: true },
          mistake: "藍籤 #3 傳明酸嚴禁過快推注（易引發低血壓惡化），須加入 100 mL 生理食鹽水靜脈滴注 10 分鐘（約每秒 3 滴）（藥物手冊藍 #3）。",
          instructorHint: "錯誤（藥物手冊藍 #3）：滴注速度過快會引發低血壓惡化，必照背面步驟 7–8 滴注 10 分鐘。",
          response: {
            speaker: "senior",
            leftChar: "senior_serious",
            rightChar: "partner_eager",
            activeSide: "left",
            text: "老顧急忙補麥：「藥對了但別快推！藍三背面注意事項寫明滴太快會讓血壓更掉，一定要加一百毫升生理食鹽水穩穩滴注十分鐘！」"
          },
          next: "c8_node7_isbar"
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 節點 7：院端趨勢交班（isbar_order，隱藏字母）→ 凌晨 00:30 清洗區溫馨結局
    // -----------------------------------------------------------------------
    c8_node7_isbar: {
      id: "c8_node7_isbar",
      chapter: "節點 7：院端趨勢交班與凌晨清洗區",
      type: "isbar_order",
      scene: "c4_er_triage_counter",
      stageMood: "er",
      speaker: "doctor",
      leftChar: "c2_er_doctor",
      rightChar: "senior_calm",
      activeSide: "left",
      dynamicText: {
        emt: "救護車平穩停妥在具備燒傷與外傷處置能力的責任醫院急診室！早一步接到預警的急診外傷與呼吸道團隊已經在紅區門口待命。主治醫師迎上前：「辛苦了，請依序把這位火場獲救消防弟兄的完整狀況、降溫趨勢、止血帶時間與氣道警訊一次報給我！」",
        volunteer: "責任醫院急診外傷團隊推著推床迎上前接手負傷同袍。老顧把交班紀錄板遞給你：「{{playerName}}，這趟從冷區降溫、藍籤核藥到後艙鎖固你全程最清楚——照順序把交班五段排好，我們一起向醫師回報！」"
      },
      isbarConfig: {
        promptTitle: "依序點選 5 段交班內容，完整交付火場負傷同袍趨勢與關鍵警訊（零字母提示）",
        segments: [
          {
            id: "seg_i",
            stepLabel: "自我介紹與傷患身分（I）",
            text: "醫師您好，我是本轄區救護車組{{playerName}}，送來一位火場受困獲救的二十多歲男性消防同袍；",
            instructorHint: "I（Introduction）：報明出勤人員與傷患基本身分（手冊 p.91；教科書 p.351）。"
          },
          {
            id: "seg_s",
            stepLabel: "主要傷情與現場機轉（S）",
            text: "鐵皮工廠火警高溫受困約二十分鐘，撤出時核心耳溫 40.3°C 併大汗與意識微混亂，合併右小腿割裂出血、前臂二度灼傷及口鼻煙痕；",
            instructorHint: "S（Situation）：交代高溫受困時間、中暑表徵與複合創傷機轉（手冊 p.91）。"
          },
          {
            id: "seg_b",
            stepLabel: "關鍵背景與禁忌依據（B）",
            text: "消防頭盔右側留有鐵片撞擊凹痕疑合併頭部創傷，上車時昏迷指數 13 分且帶吸氣喘鳴，依藍籤禁忌未給予曲馬多止痛針並排除低血糖（血糖 94）；",
            instructorHint: "B（Background）：明確交代頭盔撞擊史、血糖結果與依法攔停藍籤止痛針之臨床依據（手冊 p.91；藥物手冊藍 #2）。"
          },
          {
            id: "seg_a",
            stepLabel: "處置歷程與體溫血氧趨勢（A）",
            text: "已於冷區卸除重裝濡濕搧風先降溫，耳溫自 40.3°C 降至 38.6°C，給高流量純氧、右小腿止血帶於 22:52 上妥止血、前臂鬆覆無菌紗布，目前血壓 118/74、脈搏 114；",
            instructorHint: "A（Assessment）：報清降溫趨勢、確切止血帶時間 22:52 與現行生命徵象（手冊 p.91–92；教科書 p.260, p.359）。"
          },
          {
            id: "seg_r",
            stepLabel: "接手建議與危急預警（R）",
            text: "因口鼻燻黑合併聲音沙啞與喘鳴變化，強烈建議優先評估預防性氣管插管、持續監控核心體溫避免過度輸液肺水腫，並交外傷團隊處理小腿止血帶與頭創檢查。",
            instructorHint: "R（Recommendation）：預警吸入性灼傷預防性插管、中暑體液重新分配肺水腫風險與止血帶接續處置（手冊 p.92；教科書 p.359, p.390）。"
          }
        ],
        correctOrder: ["seg_i", "seg_s", "seg_b", "seg_a", "seg_r"],
        onSuccess: {
          stats: { safety: 10, control: 12, team: 12, stress: -4 },
          flags: { fireIsbarSharp: true },
          competency: "c8_fire_isbar",
          response: {
            speaker: "doctor",
            leftChar: "c2_er_doctor",
            rightChar: "senior_smile",
            activeSide: "left",
            text: "你沉穩流暢地念完交班：「{{assembled}}」\n急診主治醫師立刻點頭接棒：「降溫做得非常紮實、頭盔一起帶上來又沒亂打止痛針，連止血帶 22:52 跟氣道預警都一條不漏！放心交給我們，你們辛苦了！」\n\n凌晨零點三十分，回到分隊清洗區沖淨救護車尾。暖黃頂燈下，老顧坐在折疊椅上緩緩開口，終於把十年前那個雨夜說完；遠處剛下小夜班、換穿深色日常便服外套的林芝薇正和郝衝提著巷口二十四小時豆漿店的熱豆漿笑著走來：「好消息！弟兄核心體溫降回正常、預防性氣道保護很順利，右小腿也保住了！」"
          },
          next: "ending_evaluation"
        },
        onWrongOrder: {
          stats: { safety: 2, control: -6, team: 2, stress: 6 },
          flags: { fireShortcut: true },
          mistake: "急診交班段落順序略顯跳躍（應依 I 自我介紹→S 現場傷情→B 頭創禁忌與背景→A 降溫趨勢與止血帶時間→R 氣道預警建議），由老顧現場重排補述（手冊 p.91–92；教科書 p.351）。",
          response: {
            speaker: "senior",
            leftChar: "c2_er_doctor",
            rightChar: "senior_calm",
            activeSide: "right",
            text: "老顧順勢把耳溫 40.3 降到 38.6、止血帶 22:52 與頭盔凹痕未給止痛針的重點按順序重覆誦一遍，急診醫師點頭火速推進處置室。老顧拍拍你：「剛才撐完高壓順序跳了正常，記住照 {{correctOutline}} 依序報最快！」\n\n凌晨零點三十分，剛下小夜班換回深色便服外套的林芝薇拎著巷口二十四小時豆漿店的熱豆漿來到車庫清洗區報喜：「弟兄退燒了、氣道跟右腿都穩穩保住了！」"
          },
          next: "ending_evaluation"
        }
      }
    }
  }
};
