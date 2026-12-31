/**
 * 活著返隊｜All Buddies Come Back Home!
 * 《分隊隨身藥物使用手冊》全 18 種藥品純靜態資料庫與無商標劑型 SVG（M2）
 * =========================================================================
 * - 忠實保留四色頁籤（紅・心臟 4／藍・創傷 3／黑・心肺停止 2／綠・其他 9）與正反 8 步驟實戰防呆結構
 * - 全面去縣市機關化、去商業商品名（一律採藥理學名與台灣臨床通用名）
 * - 已於資料層更正原印製參考本 p.19（Ketamine＝鎮靜／誘導麻醉）與 p.20（Succinylcholine＝肌肉鬆弛劑）用途對調
 * - 純靜態零相依（相容 file:// 與 GitHub Pages，0 張外部藥瓶圖槽）
 */
(function () {
  "use strict";

  const TABS = [
    { id: "red", label: "紅・心臟", shortLabel: "心臟", color: "#b73832", count: 4 },
    { id: "blue", label: "藍・創傷", shortLabel: "創傷", color: "#2c6b9e", count: 3 },
    { id: "black", label: "黑・心肺停止", shortLabel: "停止", color: "#363c46", count: 2 },
    { id: "green", label: "綠・其他", shortLabel: "其他", color: "#2e7d55", count: 9 }
  ];

  const DISCLAIMER = "教學演練版・實務給藥依所屬機關最新預立醫療流程與醫療指導醫師指示為準";

  const DRUGS = [
    // =========================================================================
    // 紅・心臟（4 種｜TP / TPS）
    // =========================================================================
    {
      id: "red_1_aspirin",
      tab: "red",
      num: "1",
      name: "Aspirin",
      zhName: "阿斯匹靈口嚼錠",
      shortZh: "阿斯匹靈",
      strength: "100 mg／顆（鋁箔排錠）",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員依預立流程評估給藥；救護協勤與中級同仁可協助翻冊核對禁忌症。",
      containerKind: "blister_white",
      appearance: "白色圓錠封裝於銀白鋁箔排，單顆 100 mg。",
      purpose: "疑似急性冠心症／缺血性胸痛之抗血小板處置。",
      contraindications: [
        "對阿斯匹靈或水楊酸類藥物過敏",
        "貧血、凝血功能缺陷或正在服用抗凝血劑",
        "身體有不明原因出血、瘀血或疑似消化道出血",
        "疑似主動脈剝離（如撕裂樣胸背痛、雙側脈壓差 ≥20 mmHg）",
        "曾有顱內出血病史"
      ],
      timing: "評估為疑似缺血性胸痛且排除所有出血與主動脈剝離風險後盡早給予。",
      recheckContra: "再次確認病患是否固定服用抗凝血劑、有無活動性出血或胸背撕裂痛，並比對雙側血壓。",
      dosage: "口服 3 顆（共 300 mg），請意識清楚之病患「咬碎吞服」以加速吸收。",
      precautions: [
        "盡快執行 12 導程心電圖並與醫院端連線回傳。",
        "量測雙側上肢血壓，確認雙側脈壓差 <20 mmHg 以協助排除主動脈剝離。",
        "記錄給藥時間與劑量，交班時明確轉告急診醫師。"
      ]
    },
    {
      id: "red_2_atropine",
      tab: "red",
      num: "2",
      name: "Atropine",
      zhName: "阿托品注射液",
      shortZh: "阿托品",
      strength: "1 mg／1 mL 透明安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "屬靜脈推注用藥，由高級救護技術員執行。",
      containerKind: "amp_clear_small",
      appearance: "1 mL 透明玻璃小安瓿（無色澄明液體）。",
      purpose: "症狀性不穩定心搏過緩（心跳 <50 次／分併低血壓、意識改變或休克徵象）。",
      contraindications: [
        "對阿托品過敏",
        "已達最大累積劑量 3 mg 上限"
      ],
      timing: "心電圖確認心搏過緩 <50 次／分且伴隨低血壓、冒冷汗、意識模糊或胸痛等不穩定表徵。",
      recheckContra: "確認為不穩定心搏過緩（非單純代償或無症狀緩脈），核對已給予累積劑量未逾 3 mg。",
      dosage: "靜脈推注（IV）1 支（1 mg），每 3–5 分鐘可重複一次，最多 3 次（總上限 3 mg）。",
      precautions: [
        "全程持續監測心電圖心律與血壓變化。",
        "同步備妥經皮體外節律器（TCP），若藥物無效立即銜接電氣節律處置。",
        "確實記錄每次推注時間與心率反應。"
      ]
    },
    {
      id: "red_3_ticagrelor",
      tab: "red",
      num: "3",
      name: "Ticagrelor",
      zhName: "替格瑞洛口服錠",
      shortZh: "替格瑞洛",
      strength: "90 mg／顆（黃色圓錠）",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "須經醫療指導醫師線上確認 12 導程心電圖後由高級救護技術員給藥。",
      containerKind: "blister_yellow",
      appearance: "黃色圓形膜衣錠封於鋁箔排，單顆 90 mg。",
      purpose: "經確認為 ST 段上升型心肌梗塞之雙重抗血小板負荷劑量。",
      contraindications: [
        "對本藥過敏或具活動性出血、凝血功能異常、正在服用抗凝血劑",
        "曾有顱內出血病史或疑似主動脈剝離、消化道出血",
        "嚴重肝功能不全"
      ],
      timing: "12 導程心電圖顯示疑似急性心肌梗塞，經線上醫療指導醫師判讀並授權後給藥。",
      recheckContra: "逐項再次核對出血史、抗凝血劑用藥史與嚴重肝病史，確認已獲醫療指導醫師指示。",
      dosage: "經線上醫療指導後，口服 2 顆（共 180 mg）。",
      precautions: [
        "全程持續心電圖監測並備妥去顫貼片。",
        "鎖定具備心導管室能力之責任醫院並提前預警啟動心導管團隊（目標進門到打通 <90 分鐘）。",
        "記錄給藥時間與醫導醫師姓名，到院完整交班。"
      ]
    },
    {
      id: "red_4_ntg",
      tab: "red",
      num: "4",
      name: "NTG",
      zhName: "硝化甘油舌下錠",
      shortZh: "硝化甘油",
      strength: "0.6 mg／顆（棕色玻璃瓶）",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "預立流程由高級救護技術員評估給藥（中級救護技術員依教科書僅於符合條件時協助病人服用自備藥；協勤可翻冊協助核對五大禁忌與效期）。",
      containerKind: "amber_bottle",
      appearance: "深棕色避光小玻璃瓶裝微小白色舌下錠，單顆 0.6 mg。",
      purpose: "缺血性胸痛、經確認之急性肺水腫（高血壓合併雙肺濕囉音／粉紅泡沫痰）。",
      contraindications: [
        "收縮壓 <90 mmHg（低血壓）",
        "脈搏 <50 次／分（註：教科書協助自備藥亦避開 >100 次／分）",
        "48 小時內曾服用壯陽藥物（PDE5 抑制劑）",
        "對硝化甘油過敏",
        "疑似右心室心肌梗塞／右心衰竭"
      ],
      timing: "確認符合缺血性胸痛或急性肺水腫（如雙肺濕囉音、粉紅泡沫痰、高血壓且無禁忌）時使用。",
      recheckContra: "給藥前必須逐條問清五大禁忌（含 48 小時壯陽藥史）、量測當下血壓脈搏，並核對病患到場前是否已自行含服。",
      dosage: "舌下含服 1 顆（0.6 mg，勿直接吞服），每 5 分鐘評估血壓與症狀後可重複，總計最多 3 顆（含病患自服顆數）。",
      precautions: [
        "務必確認棕色玻璃瓶「開瓶日期未超過 6 個月」效期，開瓶後須避光旋緊保存。",
        "給藥前後均須重測血壓並讓病患採坐姿或半坐臥防姿勢性低血壓。",
        "本藥為血管擴張劑，嚴禁漏問 48 小時壯陽藥史以免引發致命性休克。"
      ]
    },

    // =========================================================================
    // 藍・創傷（3 種｜TP / TPS｜卷八跨卷核心複用頁籤）
    // =========================================================================
    {
      id: "blue_1_nahco3",
      tab: "blue",
      num: "1",
      name: "Sodium Bicarbonate",
      zhName: "碳酸氫鈉注射液",
      shortZh: "碳酸氫鈉",
      strength: "20 mL＝1400 mg／長安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "須經線上醫療指導醫師指示，由高級救護技術員執行靜脈滴注。",
      containerKind: "amp_clear_long",
      appearance: "20 mL 透明長型安瓿（澄明液體），每支含碳酸氫鈉 1400 mg。",
      purpose: "肢體遭重物夾困且預期受困時間達 4 小時以上，預防擠壓後橫紋肌溶解導致高血鉀與急性腎衰竭。",
      contraindications: [
        "不可與鈣製劑混合或由同一管路同時滴注（會產生沉澱失效）",
        "原有腎功能異常者須審慎評估並遵醫導指示"
      ],
      timing: "確認傷患肢體遭夾壓且預期受困滿 4 小時（脫困前／脫困期），經線上醫療指導啟動。",
      recheckContra: "確認管路未同時給鈣製劑、核對腎功能病史與心電圖波形（留意高血鉀徵象）。",
      dosage: "經線上醫療指導後，抽取 2 支加入 500 mL 生理食鹽水，靜脈滴注 30 分鐘（約每秒 5 滴）。",
      precautions: [
        "全程持續接上心電圖監視器，密切觀察有無高血鉀心律變化。",
        "記錄受困起始時間、脫困時間與開始滴注時間，完整交班外傷團隊。"
      ]
    },
    {
      id: "blue_2_tramadol",
      tab: "blue",
      num: "2",
      name: "Tramadol",
      zhName: "曲馬多止痛注射液",
      shortZh: "曲馬多止痛",
      strength: "2 mL＝100 mg／小安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員執行肌肉注射；核對意識分數與有無頭部外傷為最關鍵防線。",
      containerKind: "amp_clear_small",
      appearance: "2 mL 透明玻璃小安瓿，整支含 100 mg（單次僅打半支 1 mL）。",
      purpose: "年齡 ≥18 歲急性外傷中重度疼痛（疼痛指數 6–10 分）之院前止痛。",
      contraindications: [
        "意識昏迷指數 GCS <14 或合併頭部創傷（不符合用藥條件，恐掩蓋腦傷惡化或抑制呼吸）",
        "年齡未滿 18 歲",
        "對鴉片類藥物過敏",
        "懷孕婦女"
      ],
      timing: "限年滿 18 歲、意識清楚（GCS ≥14）、無頭部外傷且外傷疼痛評分達 6–10 分者。",
      recheckContra: "再次確認 GCS 確實 ≥14 且無任何頭盔撞擊／頭部外傷、非孕婦且無鴉片類過敏。",
      dosage: "「緩慢」肌肉注射（IM）半支 50 mg（1 mL），切勿整支 100 mg 推入。",
      precautions: [
        "給藥後持續觀察呼吸速率、血氧與意識分數變化，防範嗜睡與呼吸抑制。",
        "記錄給藥時間、劑量 50 mg 與注射部位，交班急診。"
      ]
    },
    {
      id: "blue_3_txa",
      tab: "blue",
      num: "3",
      name: "Tranexamic Acid",
      zhName: "傳明酸止血注射液",
      shortZh: "傳明酸止血",
      strength: "5 mL＝250 mg／透明安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員執行靜脈滴注（亦適用於產後大出血休克）。",
      containerKind: "amp_clear_small",
      appearance: "5 mL 透明玻璃安瓿，每支含 250 mg（單次須抽 4 支共 1000 mg）。",
      purpose: "無法以止血帶或直接加壓止血之嚴重創傷出血休克（如骨盆／軀幹內出血），或產後大出血休克。",
      contraindications: [
        "正在接受凝血酶（Thrombin）治療者",
        "對傳明酸過敏",
        "創傷發生已超過 3 小時（超過黃金時窗不宜給予）"
      ],
      timing: "創傷後 3 小時內、無法以止血帶或壓迫止血之大出血，且收縮壓 <90 mmHg 或心跳 ≥120 次／分。",
      recheckContra: "再次確認受傷時間在 3 小時以內、無凝血酶併用與過敏史。",
      dosage: "抽取 4 支（共 1000 mg）加入 100 mL 生理食鹽水，靜脈滴注 10 分鐘（約每秒 3 滴）。",
      precautions: [
        "滴注速度勿過快，避免引發低血壓惡化。",
        "同期持續骨盆固定、保暖防低體溫，並於無線電預警責任醫院啟動外傷小組。"
      ]
    },

    // =========================================================================
    // 黑・心肺停止（2 種｜TP / TPS）
    // =========================================================================
    {
      id: "black_1_epi",
      tab: "black",
      num: "1",
      name: "Epinephrine（心肺停止）",
      zhName: "腎上腺素注射液（心肺停止用）",
      shortZh: "腎上腺素・心肺",
      strength: "1 mg／1 mL 深棕色避光安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "注意：本藥與【綠籤 #5 過敏性休克】為完全相同之深棕色 1 mg 安瓿，但途徑與劑量截然不同！",
      containerKind: "amp_amber",
      appearance: "1 mL 深棕色避光玻璃安瓿（與綠籤 #5 外觀完全相同，務必核對頁籤！）。",
      purpose: "到院前心肺功能停止（OHCA）之高級心臟救命術復甦給藥。",
      contraindications: [
        "心肺功能停止搶救情境下無特殊絕對禁忌症（惟仍須確認病患確為無脈搏心肺停止，勿與過敏性休克途徑混淆）"
      ],
      timing: "確認無呼吸、無脈搏之心肺功能停止，於持續高品質壓胸與建立靜脈／骨針管路後給予。",
      recheckContra: "再次核對目前是否為『黑・心肺停止』情境（有脈搏之過敏性休克嚴禁直接 IV 整支！）。",
      dosage: "靜脈推注（IV）整支 1 mg（1 支），每 3–5 分鐘可重複推注一次並沖注生理食鹽水。",
      precautions: [
        "高劑量並不比標準 1 mg 劑量更有效，切勿擅自加倍劑量。",
        "確實記錄每次推注時間與次數，避免重複給藥並完整交班急診。"
      ]
    },
    {
      id: "black_2_amiodarone",
      tab: "black",
      num: "2",
      name: "Amiodarone",
      zhName: "胺碘酮抗心律不整針",
      shortZh: "胺碘酮",
      strength: "150 mg／3 mL 安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員於頑固性可電擊心律時執行靜脈推注。",
      containerKind: "amp_clear_small",
      appearance: "3 mL 玻璃安瓿（淡黃色澄明液體），每支含 150 mg。",
      purpose: "心肺功能停止經電擊 3 次後仍呈現頑固性心室纖維顫動／無脈搏心室頻脈。",
      contraindications: [
        "頑固性心肺功能停止情境下無特殊絕對禁忌症"
      ],
      timing: "高品質心肺復甦並完成第 3 次去顫電擊後仍為可電擊心律時考慮給予。",
      recheckContra: "核對已執行電擊次數（須滿 3 次）與當次為第 1 劑（2 支）或第 2 劑（1 支）。",
      dosage: "靜脈推注（IV）最多 2 次：第 1 次給予 300 mg（2 支）；若仍未恢復，第 2 次給予 150 mg（1 支）。",
      precautions: [
        "給藥過程勿中斷胸外按壓，每次推注後沖注生理食鹽水。",
        "精確記錄給藥次數、總毫克數與時間點，到院逐筆交班。"
      ]
    },

    // =========================================================================
    // 綠・其他（9 種｜#1–#5 TP/TPS；#6–#9 僅 TPS）
    // =========================================================================
    {
      id: "green_1_d50w",
      tab: "green",
      num: "1",
      name: "D50W",
      zhName: "50% 高濃度葡萄糖注射液",
      shortZh: "葡萄糖液",
      strength: "20 mL／支（塑膠／玻璃安瓿）",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員執行靜脈推注；意識改變或疑似中風時務必先測指尖血糖排除低血糖。",
      containerKind: "amp_clear_long",
      appearance: "20 mL 透明塑膠／玻璃大安瓿（無色濃稠液體）。",
      purpose: "成人與兒童急性低血糖（血糖 <60 mg/dL 或血糖機顯示 low）之緊急矯正。",
      contraindications: [
        "低血糖確認情境下無特殊絕對禁忌症（惟不可於未測血糖前盲目給予高張葡萄糖）"
      ],
      timing: "量測指尖血糖確實 <60 mg/dL 或顯示 low，且病患意識不清或無法安全口服糖水。",
      recheckContra: "確認靜脈留置針回血順暢無外滲（50% 高張液外滲易造成組織壞死），並區分成人或小兒配製濃度。",
      dosage: "成人：靜脈緩慢推注 2 支（40 mL）。兒童：改稀釋為 10% 葡萄糖（20 mL 空針抽 D50W 4 mL 加生理食鹽水至 20 mL），以 5 mL/kg 緩慢靜脈推注。",
      precautions: [
        "推注過程密切確認針頭位置防外滲，給藥後重測意識與指尖血糖。",
        "低血糖常偽裝成單側嘴角歪斜或意識模糊（偽中風），遇疑似中風必先測血糖。"
      ]
    },
    {
      id: "green_2_fenoterol",
      tab: "green",
      num: "2",
      name: "Fenoterol",
      zhName: "短效支氣管擴張定量噴霧",
      shortZh: "支氣管噴霧",
      strength: "100 mcg／下（定量吸入瓶）",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "預立醫囑亮燈為 TP／TPS；中級救護技術員（T2）僅為「協助患者使用」自備噴霧。",
      containerKind: "mdi_inhaler",
      appearance: "手持式 L 型定量壓力吸入噴霧器附吸嘴（每壓一下 100 mcg）。",
      purpose: "氣喘或支氣管痙攣引起之呼吸喘且雙肺聽見明顯哮鳴聲、病患可配合吸氣者。",
      contraindications: [
        "對本藥過敏",
        "心因性呼吸窘迫（如急性肺水腫、心衰竭引起之喘）",
        "明顯心搏過速（心跳過快）"
      ],
      timing: "確認為非心因性支氣管痙攣（哮鳴聲）且病患意識清醒能配合深吸閉氣。",
      recheckContra: "務必排除心因性呼吸窘迫（粉紅泡沫痰、雙肺濕囉音、下肢水腫）與嚴重心搏過速！",
      dosage: "搭配吸嘴吸入 2 下，兩下之間間隔 1 分鐘；使用前先搖勻並請病患深吸氣後閉氣數秒。",
      precautions: [
        "T2 同仁僅協助患者使用自備藥，並持續監測心跳、血氧與呼吸音變化。",
        "若使用後心跳飆升、胸悶加劇或喘未緩解，立即停用並重評病因。"
      ]
    },
    {
      id: "green_3_salbutamol",
      tab: "green",
      num: "3",
      name: "Salbutamol",
      zhName: "支氣管擴張霧化液",
      shortZh: "擴張霧化液",
      strength: "5 mg／2.5 mL 塑膠霧化支管",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員評估給藥；使用前務必排除「心因性呼吸窘迫」（如急性肺水腫）。",
      containerKind: "neb_amp",
      appearance: "2.5 mL 單支透明塑膠霧化管（含 5 mg），須倒入氣霧杯搭配氧氣驅動。",
      purpose: "非心因性嚴重支氣管痙攣／氣喘發作（明顯哮鳴聲、無法配合定量噴霧或動用呼吸輔助肌且血氧 <90%）。",
      contraindications: [
        "對本藥過敏",
        "心因性呼吸窘迫（急性肺水腫、心臟衰竭造成之喘息與濕囉音——不得給藥！）"
      ],
      timing: "確認雙肺為氣喘／支氣管痙攣哮鳴聲且無法使用噴霧，或出現輔助肌費力併血氧 <90%。",
      recheckContra: "再次辨識呼吸音與臨床徵象：若見粉紅泡沫痰、雙肺底濕囉音、雙下肢水腫與高血壓，屬心因性肺水腫，嚴禁給予！",
      dosage: "成人：1 支（2.5 mL）倒入氣霧杯加生理食鹽水 4 mL，以氧氣流量 6 L/min 驅動霧化吸入。1–8 歲或體重 <40 kg 兒童劑量減半。",
      precautions: [
        "給藥期間持續監測心跳速率與血氧，留意心悸、手抖或心跳過速副作用。",
        "若屬心因性肺水腫誤給乙型支氣管擴張劑，會加重心搏過速與心肌耗氧使病情惡化！"
      ]
    },
    {
      id: "green_4_midazolam",
      tab: "green",
      num: "4",
      name: "Midazolam（抗痙攣）",
      zhName: "咪達唑侖抗痙攣注射液",
      shortZh: "抗痙攣針",
      strength: "5 mg／1 mL（或 5 mL）安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "由高級救護技術員執行肌肉注射；高齡 ≥70 歲須減半劑量。",
      containerKind: "amp_clear_small",
      appearance: "透明玻璃安瓿（每支含 5 mg 澄明液體）。",
      purpose: "癲癇重積狀態（持續抽搐超過 5 分鐘，或 5 分鐘內連續抽搐 2 次且期間意識未恢復）。",
      contraindications: [
        "對苯二氮平類（BZD）藥物過敏",
        "嚴重肝功能不全"
      ],
      timing: "確認持續抽搐 >5 分鐘或 5 分鐘內兩度抽搐未醒（同步記得先測血糖排除低血糖抽搐）。",
      recheckContra: "核對病患年齡是否 ≥70 歲（須減半）、有無過敏或嚴重肝病，以及是否為懷孕婦女。",
      dosage: "肌肉注射（IM）：≥18 歲成人給予 5 mg（1 支）；≥70 歲長者減半給予 2.5 mg（半支）。5 分鐘後未改善可重複 1 次，最多 2 次。",
      precautions: [
        "高度警戒「呼吸抑制」與低血壓風險，旁側備妥袋瓣罩甦醒球與抽吸設備。",
        "孕婦抽搐須同時警覺子癲症風險並即刻通報急診產科團隊。"
      ]
    },
    {
      id: "green_5_epi_anaph",
      tab: "green",
      num: "5",
      name: "Epinephrine（過敏性休克）",
      zhName: "腎上腺素注射液（過敏性休克用）",
      shortZh: "腎上腺素・過敏",
      strength: "1 mg／1 mL 深棕色避光安瓿",
      roles: { t2: false, tp: true, tps: true },
      roleNote: "高警訊對照：與【黑籤 #1 心肺停止】為同一款深棕色 1 mg 安瓿！過敏休克必採「肌肉注射半支 0.5 mg」，嚴禁誤用黑籤 IV 整支！",
      containerKind: "amp_amber",
      appearance: "1 mL 深棕色避光玻璃安瓿（與黑籤 #1 外觀完全相同，務必核對頁籤與途徑！）。",
      purpose: "嚴重過敏性休克（接觸過敏原後出現喉頭喘鳴聲、呼吸困難、全身蕁麻疹併低血壓休克）。",
      contraindications: [
        "危及生命之嚴重過敏性休克情境下無絕對禁忌症（但嚴禁將靜脈推注整支當作肌肉注射使用！）"
      ],
      timing: "確認過敏暴露合併呼吸道喘鳴或循環休克徵象，應立即於大腿前外側肌肉注射。",
      recheckContra: "雙人覆核頁籤為【綠籤 #5 過敏性休克】而非黑籤心肺停止——確認途徑為 IM、成人劑量僅「半支 0.5 mg」。",
      dosage: "成人：大腿前外側「肌肉注射（IM）半支 0.5 mg」，5 分鐘未改善可再重複 1 次。小兒：0.01 mg/kg（上限 0.3 mg；取 1 支加 9 mL 生理食鹽水稀釋成 10 mL，每 10 kg 打 1 mL、上限 3 mL）。",
      precautions: [
        "給藥前與給藥後皆須持續監測心律與血壓（防範誤給靜脈整支引發致死性心律不整或高血壓腦出血）。",
        "記錄每次注射時間與位置，同步高流量給氧與建立靜脈輸液。"
      ]
    },
    {
      id: "green_6_atropine_dai",
      tab: "green",
      num: "6",
      name: "Atropine（插管前驅）",
      zhName: "阿托品（藥物輔助插管前驅用）",
      shortZh: "阿托品・插管",
      strength: "1 mg／1 mL 透明安瓿",
      roles: { t2: false, tp: false, tps: true },
      roleNote: "僅具進階藥物輔助插管（DAI）認證資格之 TPS 人員，於醫療指導醫師指示與家屬同意後方可使用。",
      containerKind: "amp_clear_small",
      appearance: "1 mL 透明玻璃小安瓿（無色澄明液體）。",
      purpose: "執行進階藥物輔助插管（DAI）程序之前驅保護用藥，預防插管反射性心搏過緩。",
      contraindications: [
        "對阿托品過敏",
        "不具備 TPS／DAI 認證資格或未取得線上醫療指導與同意程序"
      ],
      timing: "執行藥物輔助插管程序前 5 分鐘給予。",
      recheckContra: "確認資格（僅 TPS）、線上醫療指導授權與家屬同意，核對體重換算劑量。",
      dosage: "插管前 5 分鐘靜脈推注（IV）0.01 mg/kg，單次最低劑量 0.1 mg。",
      precautions: [
        "須完成完整 DAI 預給氧與氣道備援器具（含聲門上氣道與抽吸）整備。",
        "全程監測心電圖、血氧與吐氣末二氧化碳濃度。"
      ]
    },
    {
      id: "green_7_midazolam_dai",
      tab: "green",
      num: "7",
      name: "Midazolam（插管鎮靜）",
      zhName: "咪達唑侖（藥物輔助插管鎮靜用）",
      shortZh: "鎮靜・插管",
      strength: "5 mg／安瓿",
      roles: { t2: false, tp: false, tps: true },
      roleNote: "僅具 DAI 資格之 TPS 人員使用；與 Ketamine 擇一選用，適用腦傷但血壓穩定者。",
      containerKind: "amp_clear_small",
      appearance: "透明玻璃安瓿（每支含 5 mg）。",
      purpose: "執行藥物輔助插管（DAI）程序之鎮靜誘導藥物（與 Ketamine 擇一，適用於腦傷病患）。",
      contraindications: [
        "對苯二氮平類（BZD）藥物過敏",
        "低血壓或休克不穩定病患（易致血壓進一步下降，低血壓應改考量 Ketamine）"
      ],
      timing: "執行藥物輔助插管程序前 2 分鐘靜脈給予。",
      recheckContra: "確認血壓穩定（無低血壓）、無過敏史，且與 Ketamine 僅擇一使用。",
      dosage: "插管前 2 分鐘靜脈推注（IV）0.1–0.3 mg/kg（單次最大上限 5 mg）。",
      precautions: [
        "推注後密切觀察血壓與呼吸抑制，隨時準備升壓與輔助通氣支援。"
      ]
    },
    {
      id: "green_8_ketamine_dai",
      tab: "green",
      num: "8",
      name: "Ketamine（插管鎮靜誘導）",
      zhName: "氯胺酮（藥物輔助插管鎮靜誘導）",
      shortZh: "誘導・插管",
      strength: "500 mg／10 mL 藥瓶",
      roles: { t2: false, tp: false, tps: true },
      roleNote: "僅具 DAI 資格之 TPS 人員使用；與 Midazolam 擇一選用，適用於低血壓病患。（註：本數位版已校正原印製手冊 p.19/p.20 鎮靜與肌鬆標示對調誤植）",
      containerKind: "vial_rubber",
      appearance: "10 mL 橡皮塞鋁蓋玻璃藥瓶（50 mg/mL，總含 500 mg）。",
      purpose: "執行藥物輔助插管（DAI）程序之鎮靜／解離麻醉誘導藥物（與 Midazolam 擇一，適用於血壓偏低者）。",
      contraindications: [
        "對本藥過敏",
        "鬱血性心臟衰竭（CHF）",
        "青光眼",
        "思覺失調症病史"
      ],
      timing: "執行藥物輔助插管程序前 2 分鐘靜脈給予，協助於維持血壓下完成鎮靜誘導。",
      recheckContra: "確認資格僅限 TPS、核對濃度 50 mg/mL 避免換算錯誤，並排除心衰竭、青光眼與思覺失調病史。",
      dosage: "插管前 2 分鐘靜脈推注（IV）1–2 mg/kg。",
      precautions: [
        "已依臨床藥理更正為「鎮靜誘導藥物」（非肌肉鬆弛劑）；須先鎮靜再給肌鬆藥。",
        "密切監測血壓、心率與氣道分泌物，備妥抽吸與氣道備援。"
      ]
    },
    {
      id: "green_9_succinyl_dai",
      tab: "green",
      num: "9",
      name: "Succinylcholine（插管肌鬆）",
      zhName: "琥珀醯膽鹼（藥物輔助插管肌肉鬆弛劑）",
      shortZh: "肌鬆・插管",
      strength: "500 mg／藥瓶",
      roles: { t2: false, tp: false, tps: true },
      roleNote: "僅具 DAI 資格之 TPS 人員使用；必於鎮靜誘導後使用。（註：本數位版已校正原印製手冊 p.19/p.20 標示對調誤植）",
      containerKind: "vial_rubber",
      appearance: "500 mg 橡皮塞鋁蓋玻璃藥瓶（須依規範稀釋核對濃度）。",
      purpose: "執行藥物輔助插管（DAI）程序之速效去極化肌肉鬆弛劑（無鎮靜止痛作用）。",
      contraindications: [
        "個人或家族有「惡性高熱」病史（絕對禁忌）",
        "末期腎臟病／高血鉀、重症肌無力、大面積燒燙傷或長期臥床壓傷者須極度審慎或避用"
      ],
      timing: "須於完成鎮靜誘導後、執行氣管內插管前 1 分鐘靜脈給予。",
      recheckContra: "已依臨床藥理更正為「肌肉鬆弛劑」（非鎮靜藥物）——嚴禁在未給鎮靜藥下單獨施打，並再次排除惡性高熱與高血鉀風險。",
      dosage: "插管前 1 分鐘靜脈推注（IV）1–2 mg/kg。",
      precautions: [
        "給藥後約 45–60 秒呼吸肌即完全麻痺，必須確保袋瓣罩與插管備援立即到位。",
        "密切監測心電圖防高血鉀心律不整，並做好插管後持續鎮靜與吐氣末二氧化碳監測。"
      ]
    }
  ];

  /**
   * 8 種無商標醫療劑型＋公分比例尺純向量 SVG（零圖片槽消耗、精準區辨深棕避光安瓿等高警訊外觀）
   */
  function getContainerSvg(kind) {
    const ruler = `<g class="dm-ruler" stroke="#9aa3b2" stroke-width="1" opacity="0.72">
      <line x1="16" y1="74" x2="104" y2="74"/>
      <line x1="20" y1="70" x2="20" y2="74"/><line x1="36" y1="71" x2="36" y2="74"/>
      <line x1="52" y1="70" x2="52" y2="74"/><line x1="68" y1="71" x2="68" y2="74"/>
      <line x1="84" y1="70" x2="84" y2="74"/><line x1="100" y1="71" x2="100" y2="74"/>
      <text x="20" y="83" fill="#9aa3b2" font-size="7" font-family="monospace">0</text>
      <text x="50" y="83" fill="#9aa3b2" font-size="7" font-family="monospace">2</text>
      <text x="82" y="83" fill="#9aa3b2" font-size="7" font-family="monospace">4cm</text>
    </g>`;

    const wrap = (body) =>
      `<svg class="dm-container-svg" viewBox="0 0 120 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}${ruler}</svg>`;

    if (kind === "blister_white" || kind === "blister_yellow") {
      const pillFill = kind === "blister_yellow" ? "#e5c158" : "#f4f1ea";
      const pillStroke = kind === "blister_yellow" ? "#9e7b1c" : "#9aa0a8";
      return wrap(`
        <rect x="22" y="12" width="76" height="50" rx="6" fill="#cfd6df" stroke="#5c6675" stroke-width="1.8"/>
        <rect x="26" y="16" width="68" height="42" rx="4" fill="#dde3ec" stroke="#8c96a6" stroke-width="1" stroke-dasharray="2 2"/>
        <circle cx="42" cy="28" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
        <circle cx="60" cy="28" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
        <circle cx="78" cy="28" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
        <circle cx="42" cy="47" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
        <circle cx="60" cy="47" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
        <circle cx="78" cy="47" r="8" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1.5"/>
      `);
    }

    if (kind === "amber_bottle") {
      return wrap(`
        <rect x="47" y="10" width="26" height="9" rx="2" fill="#e6e1d6" stroke="#6d6456" stroke-width="1.5"/>
        <rect x="51" y="19" width="18" height="6" fill="#6f3b16" stroke="#3f1e08" stroke-width="1.4"/>
        <path d="M44 27 C44 24 76 24 76 27 L76 62 C76 65 73 66 60 66 C47 66 44 65 44 62 Z" fill="#824214" stroke="#3d1d08" stroke-width="1.8"/>
        <rect x="46" y="34" width="28" height="22" rx="2" fill="#f3ebd9" stroke="#998468" stroke-width="1"/>
        <line x1="50" y1="41" x2="70" y2="41" stroke="#b73832" stroke-width="2"/>
        <line x1="50" y1="47" x2="66" y2="47" stroke="#6d6456" stroke-width="1.5"/>
        <circle cx="88" cy="59" r="3.4" fill="#f7f4ec" stroke="#8a8172" stroke-width="1.1"/>
        <circle cx="96" cy="61" r="3.4" fill="#f7f4ec" stroke="#8a8172" stroke-width="1.1"/>
      `);
    }

    if (kind === "amp_amber") {
      return wrap(`
        <path d="M56 10 L64 10 L63 22 L68 30 L68 63 C68 65 52 65 52 63 L52 30 L57 22 Z" fill="#7a3b10" stroke="#3a1804" stroke-width="1.8"/>
        <line x1="56" y1="22" x2="64" y2="22" stroke="#e4b96b" stroke-width="2"/>
        <rect x="53.5" y="36" width="13" height="19" rx="1.5" fill="#f3ebd8" opacity="0.92"/>
        <line x1="55.5" y1="42" x2="64.5" y2="42" stroke="#3a1804" stroke-width="1.5"/>
        <line x1="55.5" y1="48" x2="62.5" y2="48" stroke="#7a3b10" stroke-width="1.3"/>
        <circle cx="60" cy="18" r="1.6" fill="#f5d48a"/>
      `);
    }

    if (kind === "amp_clear_long") {
      return wrap(`
        <path d="M22 33 L36 33 L42 28 L94 28 C98 28 100 32 100 38 C100 44 98 48 94 48 L42 48 L36 43 L22 43 Z" fill="#d9eef5" fill-opacity="0.72" stroke="#537282" stroke-width="1.8"/>
        <rect x="48" y="32" width="38" height="12" rx="2" fill="#f7f5ee" stroke="#859aa6" stroke-width="1"/>
        <line x1="53" y1="36" x2="80" y2="36" stroke="#2c6b9e" stroke-width="1.8"/>
        <line x1="53" y1="40" x2="72" y2="40" stroke="#6f8491" stroke-width="1.3"/>
        <line x1="36" y1="33" x2="36" y2="43" stroke="#537282" stroke-width="1.5"/>
      `);
    }

    if (kind === "mdi_inhaler") {
      return wrap(`
        <rect x="46" y="10" width="20" height="24" rx="3" fill="#c9d3dc" stroke="#4d5a68" stroke-width="1.7"/>
        <path d="M42 24 L70 24 L70 50 L88 50 L88 63 L46 63 C43 63 42 60 42 57 Z" fill="#3a8460" stroke="#1e4d36" stroke-width="1.8"/>
        <rect x="85" y="51" width="7" height="11" rx="1.5" fill="#e8ece9" stroke="#2d5b44" stroke-width="1.3"/>
      `);
    }

    if (kind === "neb_amp") {
      return wrap(`
        <path d="M52 10 L68 10 L66 19 L72 25 L72 58 C72 62 68 64 60 64 C52 64 48 62 48 58 L48 25 L54 19 Z" fill="#d7eef2" fill-opacity="0.78" stroke="#457885" stroke-width="1.8"/>
        <path d="M50 40 L70 40 L70 57 C70 60 67 62 60 62 C53 62 50 60 50 57 Z" fill="#9cd0df" fill-opacity="0.55"/>
        <line x1="53" y1="20" x2="67" y2="20" stroke="#457885" stroke-width="1.4" stroke-dasharray="2 2"/>
      `);
    }

    if (kind === "vial_rubber") {
      return wrap(`
        <rect x="46" y="11" width="28" height="8" rx="2" fill="#8996a6" stroke="#3e4957" stroke-width="1.6"/>
        <rect x="50" y="19" width="20" height="6" fill="#cfd8e3" stroke="#536273" stroke-width="1.4"/>
        <rect x="42" y="25" width="36" height="40" rx="5" fill="#dcebf2" fill-opacity="0.75" stroke="#4e6478" stroke-width="1.8"/>
        <rect x="45" y="34" width="30" height="22" rx="2" fill="#f6f2e7" stroke="#8b96a3" stroke-width="1"/>
        <line x1="49" y1="41" x2="71" y2="41" stroke="#2e7d55" stroke-width="2"/>
        <line x1="49" y1="47" x2="66" y2="47" stroke="#5a6572" stroke-width="1.4"/>
      `);
    }

    // default: amp_clear_small
    return wrap(`
      <path d="M56 11 L64 11 L63 23 L68 31 L68 62 C68 65 52 65 52 62 L52 31 L57 23 Z" fill="#d9edf4" fill-opacity="0.76" stroke="#4d6d7d" stroke-width="1.8"/>
      <line x1="56" y1="23" x2="64" y2="23" stroke="#2e7d55" stroke-width="2.2"/>
      <rect x="53.5" y="36" width="13" height="19" rx="1.5" fill="#f7f4ec" opacity="0.94"/>
      <line x1="55.5" y1="42" x2="64.5" y2="42" stroke="#2c6b9e" stroke-width="1.5"/>
      <line x1="55.5" y1="48" x2="62.5" y2="48" stroke="#5d6b78" stroke-width="1.3"/>
    `);
  }

  function getDrugById(id) {
    return DRUGS.find((d) => d.id === id) || null;
  }

  function getDrugsByTab(tabId) {
    return DRUGS.filter((d) => d.tab === tabId);
  }

  window.DRUG_MANUAL_DATA = {
    version: "3.2.0-m2",
    title: "分隊隨身藥物使用手冊",
    disclaimer: DISCLAIMER,
    tabs: TABS,
    drugs: DRUGS,
    getDrugById: getDrugById,
    getDrugsByTab: getDrugsByTab,
    getContainerSvg: getContainerSvg
  };
})();
