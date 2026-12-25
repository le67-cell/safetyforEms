/**
 * 活著返隊｜All Buddies Come Back Home! — 第一卷劇本：《深夜四樓》
 * =========================================================================
 * 【本版強化重點】
 * 1. 轉盤標籤完全去劇透，僅呈現臨場突發感，不洩漏解法。
 * 2. 全劇本「真實合理誘答」升級：移除錯誤項輕率／偷懶詞彙，改為一線同仁出於熱忱、
 *    效率或慣性真的會猶豫的合理選擇；正確項去大禮包化、拉齊各選項字數與結構。
 * 3. 每局選項順序（含戰術圖 A/B/C 座標標籤）皆隨機洗牌。
 */
window.CASE_01 = {
  id: "case01_violence_apt",
  volumeTag: "第一卷",
  shortTitle: "深夜四樓",
  themeBadge: "暴力預防・現場降階",
  title: "第一卷・深夜四樓：門後失控的嘶吼",
  subtitle: "高風險暴力／失控住宅現場｜二級分工實務演練",
  summary: "凌晨 01:40 無電梯老舊公寓四樓疑似持刀家暴案，演練班前整備、先警後救、屋內站位與臨場撤離。",
  tacticalMapId: "apt4f",
  tacticalZoomTitle: "四樓玄關與客廳・全尺寸戰術俯視圖",
  tacticalChoicePrefix: "站位",
  ppePanelLabel: "個人防護裝備（點擊看說明）",
  ppeSectionTitle: "個人防護著裝",
  ppeStatusLabels: { on: "已著裝", off: "未檢", unavailable: "無餘件" },
  stationTrackNodes: ["intro_dispatch", "intro_senior", "node1_prep", "node2a_park"],
  statLabels: {
    safety: "安全防護",
    control: "現場掌控",
    team: "團隊協作",
    calm: "冷靜抗壓",
    mastery: "考點落實",
    stress: "壓力負荷"
  },
  manualRefs: [
    "《救護安全手冊》第 1 章〈安全文化與勤務準備〉",
    "《救護安全手冊》第 2 章〈團隊資源管理與情境感知〉",
    "《救護安全手冊》第 4 章〈操作與現場安全〉",
    "《救護安全手冊》第 6 章〈暴力預防與降階應對〉",
    "《救護安全手冊》第 12 章〈案例討論與整合學習〉",
    "《0504教科書（全）》第 3 章、第 11 章〈行為急症〉"
  ],

  characters: {
    senior: { id: "senior", name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長", defaultSprite: "senior_calm" },
    partner: { id: "partner", name: "郝衝", title: "熱血同梯 EMT", defaultSprite: "partner_eager" },
    police: { id: "police", name: "高剛警員", title: "轄區支援員警", defaultSprite: "police_tense" },
    patient: { id: "patient", name: "四樓住戶", title: "現場個案（38歲男性）", defaultSprite: "patient_agitated" },
    family: { id: "family", name: "報案家屬", title: "現場配偶", defaultSprite: "family_anxious" },
    dispatch: { id: "dispatch", name: "119 勤指中心", title: "派遣無線電", defaultSprite: null },
    narrator: { id: "narrator", name: "現場紀實", title: "", defaultSprite: null }
  },

  roles: [
    {
      id: "emt",
      tier: "emt",
      label: "警消（EMT）",
      badge: "第一級・主導接觸",
      summary: "擔任第一線主手，負責現場風險研判、警消協調、單一窗口對話與緊急撤離決策；優先配發防穿刺背心與救助頭盔。",
      redline: "明確持械暴力全員退守等警；潛在風險維持安全距離與安全站位，撤退優先於反擊。"
    },
    {
      id: "volunteer",
      tier: "volunteer",
      label: "救護協勤（義消／志工）",
      badge: "第二級・協勤守望",
      summary: "同層級志願協勤夥伴：主動提醒學長安全盲點、配戴口罩手套、嚴守玄關門口與退路暢通、守望死角與協助疏散圍觀。",
      redline: "明確威脅全員退守冷區；潛在風險嚴守門口警戒位不深入屋內，無防穿刺裝備絕不踏入熱區。"
    }
  ],

  chapters: [
    { id: "intro_dispatch", label: "序幕：深夜 01:40 派遣令" },
    { id: "node1_prep", label: "節點 1：出勤前整備與建議" },
    { id: "node2a_park", label: "節點 2A：巷口停車評估" },
    { id: "node2b_door", label: "節點 2B：四樓門外聽聲判讀" },
    { id: "node3_police", label: "節點 3：警方到場與跨單位溝通" },
    { id: "node4_tactical", label: "節點 4：屋內戰術俯視站位" },
    { id: "node5_defuse", label: "節點 5：現場對話與死角守望" },
    { id: "node6_wheel", label: "節點 6：現場突發羅盤" }
  ],

  /**
   * 轉盤事件定義（tag 完全無劇透，僅呈現臨場緊張感！）
   */
  wheelEvents: [
    { id: "A", shortTitle: "桌邊寒光", title: "突發狀況：桌邊寒光驟現", instructorLabel: "桌邊美工刀突襲（撤退優先）", tag: "屋內氣氛驟變，有人摸向桌面", color: "#8f241f", targetNode: "eventA_intro" },
    { id: "B", shortTitle: "內外夾擊", title: "突發狀況：房門驟開與施壓", instructorLabel: "家屬衝出與關門施壓（掩護 vs 掩蔽）", tag: "房門突然打開，走廊也傳出騷動", color: "#7c4b1e", targetNode: "eventB_intro" },
    { id: "C", shortTitle: "異常掙扎", title: "突發狀況：狂冒冷汗與劇烈掙扎", instructorLabel: "低血糖偽裝與約束底線（禁趴姿）", tag: "狀況解除後病人突然劇烈反應", color: "#25495c", targetNode: "eventC_intro" },
    { id: "D", shortTitle: "梯間變故", title: "突發狀況：未拴犬隻與昏暗梯間", instructorLabel: "未拴犬隻與昏暗雜物樓梯撤離", tag: "房內竄出黑影，梯間燈光剛好熄滅", color: "#314a34", targetNode: "eventD_intro" }
  ],

  competencies: [
    { id: "prep_ppe", label: "4S 事前整備與個人防護（口罩／手套／防穿刺背心／頭盔）", ref: "手冊 p.7, p.68, p.116" },
    { id: "scene_staging", label: "停看聽聞感與明確威脅全員退守冷區（Staging）", ref: "手冊 p.68, p.107, p.113" },
    { id: "trm_comm", label: "TRM 團隊守望、私下告誡與 One Voice 閉圈通報", ref: "手冊 p.25, p.114；教科書 p.334" },
    { id: "tactical_space", label: "動態安全距離、V/L 型站位與二級分工門口紅線", ref: "手冊 p.110–115；教科書 p.336" },
    { id: "crisis_response", label: "DEFUSE 言語降階、撤退優先於反擊與安全底線", ref: "手冊 p.108–112；教科書 p.337" }
  ],

  nodes: {
    // =========================================================================
    // 序幕：深夜派遣
    // =========================================================================
    intro_dispatch: {
      chapter: "序幕：深夜 01:40 派遣令",
      scene: "station_night",
      speaker: "dispatch",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "none",
      text: "【嘟——嘟——】凌晨 01:40 警鈴響徹車庫。「救護出勤！○○巷老舊公寓四樓，38 歲男性酒後摔物大吼，太太反鎖房內報案，擔心對方情緒失控傷人或自傷。」",
      next: "intro_senior"
    },

    intro_senior: {
      chapter: "序幕：深夜 01:40 派遣令",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      dynamicText: {
        emt: "老顧順手抓起無線電，看了一眼急著往駕駛座衝的郝衝，轉頭對你說：「{{playerName}}，這趟你當主手。記住，全部弟兄活著返隊比什麼都重要——發車前還有一點空檔，你先抓重點準備。」",
        volunteer: "老顧笑著拍拍你的肩：「{{playerName}}，半夜還來幫忙協勤辛苦了！這件報案氣氛不太單純，等等前面我跟郝衝會扛，不過隊上最需要的就是多一雙冷靜的眼睛。發車前你覺得我們還該先補哪兩件事？有想到就大方開口提醒我！」"
      },
      next: "node1_prep"
    },

    // =========================================================================
    // 節點 1：出勤前整備（誘答升級：四個選項聽起來都有現場理由，不再一眼看出偷懶）
    // =========================================================================
    node1_prep: {
      type: "prep",
      chapter: "節點 1：車庫出勤前整備",
      scene: "station_night",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "left",
      maxActions: 2,
      dynamicText: {
        emt: "車庫鐵捲門正緩緩升起，發車前你決定優先把哪【2 件事】做到位？",
        volunteer: "老顧一邊發動救護車一邊看你：「還有點空檔，{{playerName}} 你覺得出門前我們先補哪【2 件事】最穩當？」"
      },
      rolePrepActions: {
        emt: [
          {
            id: "prep_ppe",
            label: "穿好防穿刺背心、帶上救助頭盔與口罩手套，順手按亮手電筒跟無線電測一下電量。",
            instructorHint: "正確（手冊 p.7 班前功能測試、p.116 防割背心／手套／頭盔是高風險保命關鍵）。",
            ppeOn: ["mask", "gloves", "vest", "helmet"],
            ppeNote: {
              mask: "已戴好醫用口罩",
              gloves: "已備妥雙層／防割手套",
              vest: "警消第一線優先穿著防穿刺背心",
              helmet: "救助頭盔置於手邊（抵達即扣戴）"
            },
            feedback: "你迅速穿好個人防護、按下無線電跟手電筒測電量。「對，點班表不要只打勾，要真的測試過。」老顧滿意點頭。",
            stats: { safety: 10, control: 5, team: 5, stress: -5 },
            flags: { checkedPPE: true, hasFlashlight: true },
            competency: "prep_ppe"
          },
          {
            id: "prep_dispatch",
            label: "先呼叫勤指中心問清楚屋裡有沒有刀、確切在幾樓，並請他們先通報轄區員警一起過來。",
            instructorHint: "正確（手冊 p.105、p.116：4S 事前評估與預先申請警力支援）。",
            feedback: "勤指中心很快回報：「四樓無電梯老舊公寓、屋內疑有廚房刀械、沒有通報列管紀錄；高剛警員已同步前往！」提前掌握風險又叫好警力，心裡踏實許多。",
            stats: { safety: 8, control: 12, team: 5, stress: -5 },
            flags: { calledPoliceEarly: true, hasIntel: true }
          },
          {
            id: "prep_brief",
            label: "趁出車前三十秒跟老顧、郝衝對好誰是主手、誰看退路，先講好進場照分工走、別各自亂衝。",
            instructorHint: "優良選項（手冊 p.25 TRM 事前簡報 Brief、p.110 接觸與掩護分工及 One Voice）。",
            feedback: "三個人很快講好分工，老顧順勢敲了下郝衝：「聽到沒，沒確認安全前不准自己當先鋒！」三個人一下就有默契了。",
            stats: { safety: 5, control: 5, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "prep_rush",
            label: "太太反鎖房裡可能隨時有危險，車上器材早班剛點過，我們搶黃金時間先開出車庫再沿路戴手套！",
            instructorHint: "逼真陷阱（用「搶救人時間／早班剛點過」合理化跳過班前確認與叫警，屬手冊 p.32 正常化偏差與 p.226 案例三）。",
            endsPrepImmediately: true,
            feedback: "郝衝一聽立刻催油門衝出車庫！老顧眉頭深鎖：「想搶時間幫家屬沒錯，但最怕覺得『早班點過應該沒事』又不先叫警察，久了出事就來不及——裝備沒測、警力沒叫，到現場很容易吃大虧！」",
            stats: { safety: -12, control: -10, team: -10, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "節點 1：因想搶時效且輕信既有檢查，省略高風險防護著裝與預先叫警（手冊 p.32, p.226）。"
          }
        ],
        volunteer: [
          {
            id: "prep_ppe",
            label: "「學長，我先把口罩手套戴好、測一下手電筒；防穿刺背心跟頭盔你跟郝衝先穿，我沒穿防護等等就守在外面！」",
            instructorHint: "正確（警消優先配發防穿刺背心頭盔；協勤戴口罩手套並自覺無防具不進熱區，手冊 p.7, p.116）。",
            ppeOn: ["mask", "gloves"],
            ppeUnavailable: ["vest", "helmet"],
            ppeNote: {
              mask: "已戴好醫用口罩",
              gloves: "已戴好防護手套",
              vest: "車上 2 套已優先配發第一線警消（無餘件：嚴禁踏入熱區）",
              helmet: "車上 2 頂已優先配發第一線警消（無餘件：嚴禁踏入熱區）"
            },
            feedback: "老顧笑著說：「提醒得剛好！防穿刺背心跟頭盔我跟郝衝穿好，你把口罩手套戴好拿好手電筒——沒防刺裝備就牢牢守住外圍，絕不硬往屋裡擠。」",
            stats: { safety: 10, control: 5, team: 12, stress: -5 },
            flags: { checkedPPE: true, hasFlashlight: true },
            competency: "prep_ppe"
          },
          {
            id: "prep_dispatch",
            label: "「學長，報案講到有傷人疑慮，我們要不要請勤指中心先問清楚有沒有刀，順便提早通報轄區員警一起過來？」",
            instructorHint: "正確（主動提醒帶隊官落實 4S 事前評估與先警後救，手冊 p.105, p.116）。",
            feedback: "「差點忘了先問武器跟叫警！」老顧立刻無線電聯繫勤指中心，很快回傳：四樓無電梯老舊公寓、屋裡疑有刀械，高剛警員已經同步出發！",
            stats: { safety: 8, control: 12, team: 10, stress: -5 },
            flags: { calledPoliceEarly: true, hasIntel: true }
          },
          {
            id: "prep_brief",
            label: "「學長，到現場是我幫你們顧門口跟樓梯間嗎？順便先跟郝衝說好別搶第一個衝上去吧！」",
            instructorHint: "優良選項（協勤主動確認二級分工與 TRM 事前簡報，明確守門口與退路角色，手冊 p.25, p.110）。",
            feedback: "老顧點頭：「沒錯！真有明確危險全員退回安全區；如果只是一般酒醉口角，前面我們來談，你幫我們看住門口跟樓梯間，順便幫我盯住郝衝。」",
            stats: { safety: 5, control: 5, team: 15, stress: -5 },
            flags: { didBrief: true }
          },
          {
            id: "prep_rush",
            label: "「學長，太太反鎖在房裡感覺很急，車上裝備我剛瞄過都在，我們是不是先趕過去，手套路上再戴？」",
            instructorHint: "逼真陷阱（以「家屬很急／目測裝備都在」取代功能性檢查與叫警，屬手冊 p.7, p.32 正常化偏差）。",
            endsPrepImmediately: true,
            feedback: "郝衝順勢一腳油門開出車庫！老顧嘆口氣看你：「關心家屬是好事，但協勤最關鍵的是幫我們踩住急躁的煞車——用眼睛瞄不等於真的能用，沒先叫警力也容易在現場被動。」",
            stats: { safety: -12, control: -10, team: -10, stress: 12 },
            flags: { rushedPrep: true },
            mistake: "節點 1：為搶到場時間僅目視裝備而省略功能確認與預先叫警（手冊 p.7, p.32）。"
          }
        ]
      },
      next: "node2a_park"
    },

    // =========================================================================
    // 節點 2A：巷口停車（超逼真誘答：連錯誤項都關了警報器，考的是死巷與視線外撤離！）
    // =========================================================================
    node2a_park: {
      chapter: "節點 2A：抵達老舊公寓巷口",
      scene: "alley_arrival",
      speaker: "partner",
      leftChar: "senior_calm",
      rightChar: "partner_eager",
      activeSide: "right",
      text: "救護車轉進狹窄昏暗的住宅巷口，遠處四樓鐵窗亮著刺眼白燈，隱約飄來爭吵聲。開車的郝衝放慢車速問：「剛轉進巷口我先把警報器聲音關小了，這條巷子勉強進得去，要直接開到樓下門口還是停在外面？」",
      roleChoices: {
        emt: [
          {
            label: "「警報器全關掉，車直接停在巷口外、車頭朝外留好出路，我們在車上先掃一圈四周再下車。」",
            instructorHint: "正確（手冊 p.68 高風險案停視線外並關警報器避刺激；教科書 p.76 避免需倒車之停放）。",
            stats: { safety: 10, control: 10, team: 5, stress: -5 },
            flags: { safeParking: true },
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "老顧點頭：「穩！停在視線外又車頭朝外，萬一待會局勢不對要撤車，一腳油門就能直接開走，不用在窄巷慢慢倒車。先隔窗看一下周圍再下車。」"
            },
            next: "node2b_door"
          },
          {
            label: "「警報器先關掉，慢慢把車開進去停在公寓樓下門口旁，萬一裡面真有人流血急送，推擔架上車比較近。」",
            instructorHint: "逼真誘答（雖然關了警報器很細心，但把車開進窄巷正門口既暴露在屋內視線下，緊急撤離時也無法調頭需危險倒車，手冊 p.68；教科書 p.76）。",
            stats: { safety: -10, control: -15, team: -5, stress: 12 },
            flags: { safeParking: false },
            mistake: "節點 2A：雖已關閉警報，但仍將救護車駛入高風險住宅窄巷正門口，暴露視線且不利快速撤車（手冊 p.68；教科書 p.76）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "車才剛停到大門口，四樓窗簾立刻被猛力拉開往下瞪！老顧低聲提醒：「雖然你有記得關警報，但高風險案千萬別把車直接塞進窄巷門口——一來被看光動態，二來真要撤退你根本沒辦法倒車出去！」"
            },
            next: "node2b_door"
          }
        ],
        volunteer: [
          {
            label: "「郝衝先別轉進去！學長，要不要請他關掉警報停在外面巷口、車頭朝外，大家先看過環境再走進去？」",
            instructorHint: "正確（主動提醒停於視線外、全關警報器且免倒車，手冊 p.68；教科書 p.76）。",
            stats: { safety: 10, control: 10, team: 10, stress: -5 },
            flags: { safeParking: true },
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "「好判斷！郝衝聽協勤的，停巷口外、車頭朝外全關警報！」老顧回頭對你笑：「高風險案寧可多走三十公尺，也絕不把救護車開進死巷給自己斷後路。」"
            },
            next: "node2b_door"
          },
          {
            label: "「警報器關掉的話應該不會吵到裡面，學長要不要先開到公寓大門口停好，萬一等一下要急送搬擔架比較順？」",
            instructorHint: "逼真誘答（出於搬運效率好意且想到關警報，但忽略暴力現場「停放視線外」與「免倒車撤離」兩大原則，手冊 p.68；教科書 p.76）。",
            stats: { safety: -10, control: -15, team: -5, stress: 12 },
            flags: { safeParking: false },
            mistake: "節點 2A：建議將車輛開進高風險窄巷大門口，忽略停於視線外與避免倒車撤離原則（手冊 p.68；教科書 p.76）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "車燈剛掃過樓下，四樓鐵窗立刻傳來一陣拍打怒吼！老顧低聲說：「關警報有想到很棒，但暴力現場車子絕不能開進死巷正門口——撤離路線比少走幾步路重要得多！」"
            },
            next: "node2b_door"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 2B：四樓門外（三選項全都有真實救人動機與接近字數）
    // =========================================================================
    node2b_door: {
      chapter: "節點 2B：四樓樓梯間鐵門外",
      scene: "apt_4f_door",
      speaker: "narrator",
      leftChar: "senior_armored",
      rightChar: "partner_eager",
      activeSide: "right",
      text: "無電梯老舊公寓昏暗狹窄，樓梯間堆滿鞋櫃與雨傘。才踏上四樓轉角，刺鼻酒味從門縫竄出，屋內突然「匡噹！」一聲玻璃碎裂，男子嘶吼：「誰敢敲門我就拿菜刀砍出去！」走在最前面的郝衝手已經抬起來了……",
      roleChoices: {
        emt: [
          {
            label: "一把扣住郝衝手臂往後拉，全員立刻退回三樓以下樓梯口等待警方，同時無線電回報持刀威脅。",
            instructorHint: "正確（手冊 p.107 停看聽聞感＋AOJ 能力意圖已現屬熱區，全員退守冷區 Staging 先警後救，手冊 p.113）。",
            stats: { safety: 12, control: 12, team: 10, stress: -5 },
            flags: { stagedProperly: true },
            competency: "scene_staging",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "你果斷拉住郝衝全員退至樓下冷區並無線電回報，老顧點頭說：「對！進門前先停、看、聽、聞，聽到裡面喊拿菜刀就是高風險熱區，警察還沒進來前誰都不准硬上！」"
            },
            next: "node3_police"
          },
          {
            label: "先拉開郝衝不讓他敲門，自己貼著門邊牆側站好（不對正面）、壓低聲音隔著門表明 119 身分，想先安撫住屋內情緒。",
            instructorHint: "逼真誘答（懂得側身不敲門，但在無警力戒護且鐵門未上鎖下滯留持刀熱區門外，極易遭突襲，手冊 p.113）。",
            stats: { safety: -18, control: -10, team: -5, stress: 15 },
            mistake: "節點 2B：雖採側身未敲門，但面對明確持刀威脅仍滯留熱區鐵門外喊話，未即刻退守冷區（手冊 p.113）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "門鎖突然「喀噠」一聲轉動！老顧一把把你們推往樓下：「退回三樓！知道側身貼牆很好，但門沒反鎖、裡面喊拿菜刀，沒武裝留在門口講話一樣會出事！」"
            },
            next: "node3_police"
          },
          {
            label: "擔心反鎖在房裡的太太已遭割傷，迅速站到鐵門前敲門大喊 119 到場，先確認屋內有沒有人急需止血。",
            instructorHint: "觸發 BE-1〈無武裝闖熱區〉：正對門面敲門＋無視持刀威脅違反先警後救（手冊 p.110–113）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "節點 2B（致命紅線）：面對明確持刀威脅仍正對門面敲門，違反先警後救與側身原則（手冊 p.110–113）。",
            triggerBE: "be1_hotzone"
          }
        ],
        volunteer: [
          {
            label: "立刻輕拉郝衝袖子並急聲提醒老顧：「學長，裡面喊要拿菜刀了！我們是不是全隊先退回三樓等警察？」",
            instructorHint: "正確（明確威脅下全員退守冷區，協勤勇敢拉住同梯並提醒帶隊官，手冊 p.25, p.107, p.113）。",
            stats: { safety: 12, control: 12, team: 15, stress: -5 },
            flags: { stagedProperly: true },
            competency: "scene_staging",
            response: {
              speaker: "senior",
              leftChar: "senior_armored",
              activeSide: "left",
              text: "「拉得好！全員先退回三樓以下！」老顧立刻無線電回報並拍拍你：「這就是明確威脅紅線——不管警消還是協勤，聽到拿刀一律先退冷區等警察排除！」"
            },
            next: "node3_police"
          },
          {
            label: "提醒郝衝別敲門，自己貼著樓梯口側牆站穩、放輕語氣隔著門跟大哥說我們是消防隊來幫忙的。",
            instructorHint: "逼真誘答（懂得不敲門且語氣緩和，但無防穿刺裝備卻滯留持刀熱區門外喊話極度危險，手冊 p.113）。",
            stats: { safety: -18, control: -10, team: -5, stress: 15 },
            mistake: "節點 2B：遇明確持刀威脅仍未即時退回安全冷區，冒險滯留門外隔門喊話（手冊 p.113）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "門把猛然往下壓了一聲！老顧立刻護著大家往樓下退：「全部退到三樓！裡面喊拿菜刀，尤其你身上沒防刺背心，絕對不能待在熱區門口當箭靶！」"
            },
            next: "node3_police"
          },
          {
            label: "擔心反鎖在房裡的太太已經受傷，趕緊幫忙敲兩下鐵門表明 119 到了，順便從門縫查看屋內傷患位置。",
            instructorHint: "觸發 BE-1〈無武裝闖熱區〉：正對門面敲門＋無視持刀威脅（手冊 p.110–113）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "節點 2B（致命紅線）：面對明確持刀威脅仍站門前敲門探看，違反先警後救與退守原則（手冊 p.110–113）。",
            triggerBE: "be1_hotzone"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 3：警方到場與跨專業協調（三個選項全都很客氣或出於尊重，真正考團隊守望！）
    // =========================================================================
    node3_police: {
      chapter: "節點 3：高剛警員到場會合",
      scene: "apt_4f_door",
      speaker: "police",
      leftChar: "police_tense",
      rightChar: "patient_agitated",
      activeSide: "left",
      dynamicText: {
        emt: "高剛警員先入內確認住戶已將菜刀放回遠處流理台、目前空手（轉為潛在風險）。但警員語氣強硬地唸道：「半夜喝酒摔東西害鄰居報警，你知道很困擾嗎！」住戶瞬間瞪眼、喘氣、雙手握拳！這時你怎麼處理？",
        volunteer: "高剛警員先確認住戶已將菜刀放回遠處流理台、目前空手（轉為潛在風險），老顧與郝衝在門邊準備接手。站在門外轉角的你清楚看到：警員語氣強硬正在訓斥住戶，對方眼神轉兇、呼吸變快且握緊拳頭！你怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "走近高剛警員身旁壓低音量請託：「學長辛苦了，他拳頭都握起來了，要不要換我一個人慢慢跟他聊？麻煩幫我盯著他雙手。」",
            instructorHint: "正確（手冊 p.110 One Voice、p.114 表達疑慮、p.116 案例；教科書 p.334「公開稱讚、私下告誡」）。",
            stats: { safety: 10, control: 15, team: 15, stress: -5 },
            competency: "trm_comm",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "高剛警員點頭立刻收住口氣退後半步：「好，辛苦你們，我幫你盯著他雙手跟廚房方向。」先私下跟員警講好改由一個人單獨對話，既給彼此留面子，又立刻穩住現場！"
            },
            next: "node4_tactical"
          },
          {
            label: "直接在門邊笑著打圓場提醒警員：「警察學長先別這麼兇啦，他只是喝多情緒比較衝，我們好好講就好！」",
            instructorHint: "逼真誘答（雖語氣笑著打圓場，但在個案面前當眾糾正員警仍會破壞跨專業互信，且多人插話刺激情緒，教科書 p.334）。",
            stats: { safety: -8, control: -15, team: -20, stress: 12 },
            mistake: "節點 3：在個案面前當眾糾正警員語氣，違背「公開稱讚、私下告誡」與 One Voice 原則（教科書 p.334）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "高剛警員臉色微沉，屋裡住戶更是越罵越兇！老顧急忙圓場並低聲提醒：「跨單位協作切記『私下告誡』，就算笑著在個案面前糾正警察也會讓場面更僵！」"
            },
            next: "node4_tactical"
          },
          {
            label: "尊重警方正在進行初步盤查與控制，暫時先不打斷對話，等警員問完確認穩定後再上前做救護評估。",
            instructorHint: "逼真誘答（以『尊重執法流程』為由沉默旁觀，卻眼睜睜放任『眼耳鼻舌身意』暴力曲線衝進危機階段，手冊 p.25, p.106）。",
            stats: { safety: -5, control: -18, team: -10, stress: 15 },
            mistake: "節點 3：察覺暴力升溫警兆卻因顧忌打斷警員而沉默旁觀，未落實 TRM 主動溝通（手冊 p.25, p.114）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "對罵聲越拉越高，住戶腳步差點往廚房移動！幸好老顧立刻上前私下向警員換手：「尊重專業不是放著局勢升溫不管——看到瞪眼握拳就該主動用私下溝通切進來降溫！」"
            },
            next: "node4_tactical"
          }
        ],
        volunteer: [
          {
            label: "先不和屋內或警員插話，輕拉身旁顧學長衣角壓低聲音提醒：「學長，他呼吸變快又握拳，警員口氣讓他快爆走了！」",
            instructorHint: "正確（落實 TRM 守望反映風險給帶隊官，由專職領導統一協調警方，維持指揮鏈與門口警戒，手冊 p.25, p.114）。",
            stats: { safety: 10, control: 12, team: 18, stress: -5 },
            competency: "trm_comm",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "老顧一聽就懂，立刻上前私下向高剛警員協調換手由救護端單獨對話降溫，回頭朝你比了個讚：「這樣就對了！看到狀況立刻提醒我，又不搶話插嘴。」"
            },
            next: "node4_tactical"
          },
          {
            label: "想幫學長跟警察緩和現場，往前跨進門邊語氣溫和地對住戶勸道：「大哥別激動，警察也是擔心大家安全，先深呼吸坐下來好嗎？」",
            instructorHint: "逼真誘答（雖然語氣極為溫和善意，但協勤越界進屋搶話會破壞 One Voice 且拉近自身至危險距離，手冊 p.110）。",
            stats: { safety: -15, control: -15, team: -15, stress: 15 },
            mistake: "節點 3（協勤越界）：雖出於好意溫和勸說，但擅自入屋插話破壞 One Voice 且暴露於衝突紅區（手冊 p.110）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "住戶立刻轉頭怒瞪你：「這裡怎麼又多一個人指手畫腳！」老顧趕緊拉你退回玄關外：「現場只能由一個人對住戶講話，口氣再溫和也別自己跨進去插話，先悄悄提醒我就好！」"
            },
            next: "node4_tactical"
          },
          {
            label: "覺得警員跟學長都很有經驗，怕自己多嘴反而打亂現場，先安靜待在樓梯口看狀況。",
            instructorHint: "逼真誘答（出於尊重資深人員而保持沉默，卻違背手冊 p.24–25 公正文化與 TRM：任何層級看到安全警兆都應主動發聲提醒）。",
            stats: { safety: -5, control: -15, team: -12, stress: 12 },
            mistake: "節點 3：因尊重資深人員未即時反映觀察到的暴力升溫警兆（手冊 p.24–25）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "屋裡火氣瞬間衝高，老顧急忙介入協調，事後低聲跟你說：「別因為資歷或協勤身分就吞回觀察——前面的人有時陷入隧道視野，就是靠你多一雙眼睛開口提醒！」"
            },
            next: "node4_tactical"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 4：屋內戰術俯視圖（圖上站位 A/B/C 每局洗牌同步！）
    // =========================================================================
    node4_tactical: {
      type: "tactical",
      mapId: "apt_4f_living",
      chapter: "節點 4：客廳空間與站位判斷",
      scene: "apt_livingroom",
      speaker: "senior",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "left",
      dynamicText: {
        emt: "高剛警員退後半步戒護，換你接手對話。檢視【四樓客廳俯視圖】：上方是玄關大門、右側是高剛警員、住戶在沙發旁、茶几邊有碎玻璃、左下是昏暗廚房死角。請點圖上位置或右側選項決定站位：",
        volunteer: "老顧跟高剛警員在客廳外緣展開對話，現場屬「潛在風險」。檢視【四樓客廳俯視圖】，考量你目前是協勤且未著防穿刺裝備，請點圖上位置或右側選項決定站位："
      },
      roleChoices: {
        emt: [
          {
            geomId: "safe",
            label: "站在玄關內側偏左，隔著實木茶几與住戶保持兩、三公尺距離、側身面向他，和警員錯開角度且身後直通大門。",
            instructorHint: "正確（手冊 p.110–114：2–3 公尺動態距離、茶几緩衝、V/L 型避火線交叉、位於個案與出口間；教科書 p.336 側身重心置中）。",
            stats: { safety: 15, control: 12, team: 10, stress: -5 },
            flags: { goodPosition: true, exitClear: true },
            competency: "tactical_space",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "你側身站穩、隔著茶几留好反應距離，和警員錯開成 L 型不站正對面，身後大門完全暢通。「漂亮！有緩衝、不擋警員視線又守住退路。」老顧暗自點頭。"
            },
            next: "node5_defuse"
          },
          {
            geomId: "trapped",
            label: "繞過茶几走到沙發內側靠近住戶一點，方便就近看清他雙手與腳踝有沒有被地上碎玻璃割傷。",
            instructorHint: "失誤（縮短反應距離且背對玄關出口與廚房死角，退路被住戶與茶几截斷，手冊 p.110–111）。",
            stats: { safety: -25, control: -12, team: -5, stress: 18 },
            flags: { goodPosition: false, exitClear: false },
            mistake: "節點 4：為就近檢視割傷繞入沙發內側，背對大門導致退路受阻（手冊 p.110–111）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你剛繞進沙發內側，住戶戒備地逼近半步，回門口的動線瞬間被他跟茶几卡死！老顧低聲急喝：「千萬別背對出口！永遠讓自己站在『住戶與大門之間』！」"
            },
            next: "node5_defuse"
          },
          {
            geomId: "crossfire",
            label: "站到客廳左側與對面高剛警員呈一直線前後呼應，從兩個方向留意住戶手部動作比較有安全感。",
            instructorHint: "失誤（與警員呈 180° 陷入『火線交叉』！一旦警方動用辣椒水或警械極易誤傷隊友，應採 V/L 型，手冊 p.113–114；教科書 p.336）。",
            stats: { safety: -20, control: -10, team: -15, stress: 15 },
            flags: { goodPosition: false, exitClear: true },
            mistake: "節點 4：與支援警員呈 180 度包夾陷入「火線交叉」，忽略警械誤傷風險（手冊 p.113–114）。",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "高剛警員立刻比手勢示意你換位：「別站我正對面！這叫『火線交叉』，待會萬一我噴辣椒水或用警械會直接打到你！團隊要站 V 型或 L 型！」"
            },
            next: "node5_defuse"
          }
        ],
        volunteer: [
          {
            geomId: "door_guard",
            label: "守在玄關門外不踏進客廳，用腳擋穩防盜門避免關上，眼睛同時盯著樓梯間動靜跟屋裡死角。",
            instructorHint: "正確（二級分工紅線：潛在風險下協勤嚴守門口警戒位不深入屋內、防門反鎖、180 度守望，手冊 p.110–111）。",
            stats: { safety: 15, control: 10, team: 15, stress: -5 },
            flags: { goodPosition: true, exitClear: true },
            competency: "tactical_space",
            response: {
              speaker: "senior",
              leftChar: "senior_calm",
              activeSide: "left",
              text: "你穩守敞開的門框外卡好門擋防反鎖，一邊留意樓梯間避免鄰居闖入，一邊盯著客廳茶几與臥室門。老顧回頭對你點頭——守住門口跟退路，就是協勤最關鍵的位置。"
            },
            next: "node5_defuse"
          },
          {
            geomId: "enter_room",
            label: "提著急救包先站進客廳茶几旁靠老顧近一點，等一下學長如果需要遞紗布、止血帶比較不用來回跑。",
            instructorHint: "觸發 BE-2A〈越界涉險〉：未著防穿刺裝備卻因熱心遞器材踏入潛在暴力屋內紅區。",
            stats: { safety: -50, control: -15, team: -15, stress: 25 },
            mistake: "節點 4（協勤紅線）：未著防穿刺裝備卻因就近遞器材踏入潛在暴力屋內紅區。",
            triggerBE: "be2a_cross_redline"
          },
          {
            geomId: "close_door",
            label: "站在玄關門內順手把防盜鐵門輕輕帶上留點小縫，避免半夜吵鬧引來鄰居圍觀更加刺激住戶。",
            instructorHint: "觸發 BE-2B〈退路反鎖〉：老舊防盜門帶上即自動扣鎖，切斷全隊緊急撤離動線（手冊 p.111）。",
            stats: { safety: -50, control: -20, team: -15, stress: 25 },
            mistake: "節點 4（致命疏失）：顧及隱私順手帶上防盜門導致反鎖，封死撤離動線（手冊 p.111）。",
            triggerBE: "be2b_door_locked"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 5：屋內接觸對話與守望（超逼真誘答：三個選項都很客氣，考真正降階眉角！）
    // =========================================================================
    node5_defuse: {
      chapter: "節點 5：客廳對話與死角守望",
      scene: "apt_livingroom",
      speaker: "patient",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "四樓住戶抱胸退了一步，聲音尖銳低吼：「你們全部都把我當瘋子看對不對？叫警察來抓我幹嘛！我沒事，全部給我出去！」你注意到他餘光正飄向茶几右下角。你怎麼回應？",
        volunteer: "老顧正放慢語速跟住戶對話。守在門口的你眼觀四面，猛然瞥見茶几右下角報紙底下露出一截【推出刀片的美工刀】！而背對茶几一角的郝衝正準備往前遞紗布。你立刻怎麼做？"
      },
      roleChoices: {
        emt: [
          {
            label: "「大哥別誤會，我們不是來抓你的，看地上碎玻璃怕你割到。我退半步給你空間，但雙手麻煩放桌上讓我們看得到好嗎？」",
            instructorHint: "正確（完整落實手冊 p.108–109 DEFUSE：拉開距離、建立信任、同理確認需求並清楚設下安全界線）。",
            stats: { safety: 10, control: 18, team: 10, stress: -8 },
            flags: { defusedWell: true },
            competency: "crisis_response",
            response: {
              speaker: "patient",
              leftChar: "senior_calm",
              rightChar: "patient_agitated",
              activeSide: "right",
              text: "住戶緊繃的肩膀明顯鬆了一點，呼吸漸緩：「……我只是跟她吵架氣不過，手剛剛好像真的劃到一點玻璃。」先退半步給空間、講清楚不是來抓人的，同時把「雙手放桌上」的底線先講明，住戶明顯安心不少！"
            },
            next: "node6_wheel"
          },
          {
            label: "「大哥你先深呼吸冷靜下來，我們是來幫你檢查傷口的，你太太很擔心你，只要你配合量個血壓沒事我們馬上就走好不好？」",
            instructorHint: "逼真誘答（語氣極溫和，但踩中兩個高頻盲點：① 主動提起正在爭吵的『太太』戳中刺激引信；② 未設安全界線就急著要求量血壓，手冊 p.108–109）。",
            stats: { safety: -12, control: -22, team: -5, stress: 18 },
            flags: { defusedWell: false },
            mistake: "節點 5：語氣雖溫和卻主動提及衝突對象（配偶）刺激引信，且未針對雙手與桌面利器設下安全界線（手冊 p.108–109）。",
            response: {
              speaker: "patient",
              rightChar: "patient_agitated",
              activeSide: "right",
              text: "一聽到「太太」兩個字，住戶眼神瞬間再度點燃怒火：「她哪會擔心我！她就是要報警抓我！」老顧立刻壓低聲提醒：「降階時先別亂提爭吵的對象，更要記得設下『手放看得到的地方』的安全界線！」"
            },
            next: "node6_wheel"
          },
          {
            label: "「好好好我們不打擾你，你坐著別動，我過去十秒鐘幫你快速把個脈、看一下手有沒有流血，確定沒事我們就收隊！」",
            instructorHint: "逼真誘答（看似退讓安撫，卻未經同意跨入兩公尺攻擊半徑並試圖肢體碰觸，極易誘發防衛攻擊，手冊 p.108, p.224）。",
            stats: { safety: -22, control: -18, team: -5, stress: 18 },
            flags: { defusedWell: false },
            mistake: "節點 5：為求快速結束任務而未經同意近身碰觸躁動個案，侵犯安全距離誘發防衛攻擊（手冊 p.108, p.224）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你剛往前一步，住戶本能猛力揮手推開大吼「別碰我！」老顧沉聲叫停：「沒取得合作前千萬別急著靠上去碰他，十秒鐘就夠他反擊受傷了！」"
            },
            next: "node6_wheel"
          }
        ],
        volunteer: [
          {
            label: "不和住戶對話，立刻大聲喊出來提醒位置：「顧學長、高剛警員！茶几右下角有一把推出刀片的美工刀！」同時把玄關退路空出來。",
            instructorHint: "正確（教科書 p.334「大聲通報、回覆確認」＋維持 One Voice 與門口退路暢通）。",
            stats: { safety: 12, control: 15, team: 18, stress: -5 },
            flags: { spottedKnife: true, defusedWell: true },
            competency: "crisis_response",
            response: {
              speaker: "police",
              leftChar: "police_tense",
              activeSide: "left",
              text: "「收到！我看到刀了，救護組先後退！」高剛警員立刻覆誦確認拉開戒備，郝衝也應聲急煞！一聲大聲提醒加上員警立刻覆誦確認，幫全隊搶出最關鍵的反應時間！"
            },
            next: "node6_wheel"
          },
          {
            label: "擔心大喊出來反而提醒住戶抓刀，趁他正專心跟學長講話時，自己放輕腳步繞過去把報紙下的美工刀先悄悄收走。",
            instructorHint: "逼真誘答（怕刺激對方的想法很常見，但無防穿刺裝備擅自靠近紅區徒手收刀且未通知隊友風險極高，手冊 p.114）。",
            stats: { safety: -25, control: -18, team: -15, stress: 22 },
            flags: { spottedKnife: false, exitClear: false },
            mistake: "節點 5（協勤紅線）：擔心刺激個案而未通報隊友，反而未著防具靠近紅區試圖私下收刀（手冊 p.114）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "你才剛靠近茶几，住戶立刻警覺伸手護住桌面！老顧一把把你拉回門外：「看到武器一定要大聲通報讓警察知道！自己摸過去搶只會變成第一個受傷的人！」"
            },
            next: "node6_wheel"
          },
          {
            label: "立刻溫和開口轉移住戶注意力：「大哥我幫你拿杯溫水好不好？先坐回沙發休息一下，我們大家只是想幫你檢查手傷。」",
            instructorHint: "逼真誘答（看似體貼轉移焦點，卻破壞 One Voice 單一窗口且讓現場沒人知道茶几上藏著打開的美工刀，手冊 p.110, p.114）。",
            stats: { safety: -14, control: -15, team: -15, stress: 16 },
            flags: { spottedKnife: false },
            mistake: "節點 5：擅自插話轉移注意破壞 One Voice，且未即時向學長與警員通報美工刀威脅（手冊 p.110, p.114）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "住戶轉頭不耐煩吼了一句「不用！」，同時老顧猛然發現茶几邊的刀片反光，神色凝重：「門口的任務是守望跟即時通報危險，千萬別自己插話而漏報武器！」"
            },
            next: "node6_wheel"
          }
        ]
      }
    },

    // =========================================================================
    // 節點 6：水墨羅盤（突發事件）
    // =========================================================================
    node6_wheel: {
      type: "wheel",
      chapter: "節點 6：現場突發羅盤",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "none",
      text: "救護現場沒有「一次安全就永遠安全」。轉動【現場突發羅盤】，面對動態升溫的突發考驗——唯有守住底線，才能讓所有弟兄平安返隊。"
    },

    // -------------------------------------------------------------------------
    // 突發 A：桌邊寒光驟現（三個選項皆為一線真實直覺，無輕率詞）
    // -------------------------------------------------------------------------
    eventA_intro: {
      chapter: "突發狀況：桌邊寒光驟現",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_armored",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】樓下鄰居突然急促按門鈴並隔空大罵，情緒瞬間衝破臨界點！四樓住戶猛然抓起茶几上的美工刀朝前揮舞逼近：「全都給我滾出去！」",
        volunteer: "【現場突變！】樓下鄰居突然按門鈴大罵，徹底引爆屋內情緒！守在玄關門口的你親眼看見住戶猛然抓起茶几上的美工刀朝屋內的老顧跟郝衝揮舞逼近：「全都給我滾出去！」"
      },
      roleChoices: {
        emt: [
          {
            label: "大喊「有刀！快撤！」立刻沿著預留退路往門外拉開距離，必要時把急救包舉在身前擋一下，交給高剛警員處理。",
            instructorHint: "正確（手冊 p.111 防禦與撤退優先於反擊、p.113 撤至冷區交武裝警力排除）。",
            checkExitAndGear: true,
            stats: { safety: 15, control: 15, team: 15, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你果斷大喊撤退、沿著暢通玄關迅速拉出門外安全距離！高剛警員隨即獲得充裕空間以警棍喝令放刀並控制現場。全員平安無傷！"
            },
            next: "ending_evaluation"
          },
          {
            label: "見郝衝離茶几太近怕他閃不及，立刻從側後方上前試圖扣住住戶持刀手腕，配合高剛警員一起把刀壓下來！",
            instructorHint: "觸發 BE-3〈熱血反傷與血體液暴露〉（出於救隊友心切仍違背手冊 p.111 撤退優先於反擊與 p.224 案例二徒手架住反傷）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "突發 A（致命紅線）：面對持械攻擊貿然徒手衝上前奪刀架住，違反撤退優先於反擊原則（手冊 p.111, p.224）。",
            triggerBE: "be3_barehand_knife"
          },
          {
            label: "舉起雙手掌心朝外穩住原地，保持冷靜沉聲喊道：「大哥把刀放下，我們馬上退開不靠近你，別衝動！」",
            instructorHint: "逼真誘答（看似標準降階姿勢，但對方已持刀逼近屬『危機階段』，停在原地不動光講話極易被揮砍，必須邊說邊立即後撤，手冊 p.106, p.110）。",
            stats: { safety: -28, control: -15, stress: 25 },
            mistake: "突發 A：對方已持刀逼近卻停留原地企圖以口頭安撫化解，未立即拉開動態安全距離撤退（手冊 p.106, p.110）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "刀鋒幾乎掃過急救包背帶！幸好高剛警員持警棍喝阻、老顧奮力將你扯出大門才驚險避開。「看到刀逼近就是危機階段，口頭降階要邊『退』邊講，絕不能站原地硬扛！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "立刻大喊「有刀！全隊往門外撤！」牢牢拉開玄關大門並側身讓出樓梯通道，接應老顧與郝衝撤離並準備通報。",
            instructorHint: "正確（協勤最佳掩護：不衝進紅區添亂，第一時間撐開撤離動線接應前線安全退至冷區，手冊 p.111, p.113）。",
            checkExitAndGear: true,
            stats: { safety: 15, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你迅速拉開門扇清空梯口，老顧與郝衝兩秒內就順利撤出門外，讓高剛警員毫無顧忌地控制現場！老顧鬆了口氣：「門外有你幫我們開路，大家才能全身而退！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "見屋內郝衝差點躲不及，順手舉起硬殼急救包衝進客廳想從側面擋開住戶手臂，替隊友爭取後撤空檔！",
            instructorHint: "觸發 BE-3〈熱血反傷與血體液暴露〉（雖出於掩護同袍與拿急救包，但無防穿刺裝備主動衝向利器極易重傷且妨礙警力，手冊 p.111, p.224）。",
            stats: { safety: -60, control: -20, stress: 30 },
            mistake: "突發 A（致命紅線）：未著防穿刺裝備主動衝進持械紅區試圖擋刀架人（手冊 p.111, p.224）。",
            triggerBE: "be3_barehand_knife"
          },
          {
            label: "站在玄關門框中間高聲向屋裡喊：「大哥冷靜別拿刀！我們全部往後退了，千萬別傷到自己！」試圖幫學長分散注意。",
            instructorHint: "逼真誘答（看似幫學長分神喊話，卻正好堵在狹窄玄關門口擋住屋內警消緊急後撤動線，手冊 p.111）。",
            stats: { safety: -22, control: -15, team: -15, stress: 22 },
            mistake: "突發 A：緊急撤退瞬間站於窄門正中央喊話，反而阻礙屋內警消撤離通道（手冊 p.111）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧跟郝衝往外撤時差點跟你撞在門框上，幸好警員及時喝阻對方！老顧喘著氣說：「危機爆發時門口第一鐵則就是『拉開門、閃邊讓路』，站門中間會塞死退路！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 B：房門驟開與關門施壓（掩護 Cover vs 掩蔽 Concealment 逼真誘答）
    // -------------------------------------------------------------------------
    eventB_intro: {
      chapter: "突發狀況：房門驟開與施壓",
      scene: "apt_livingroom",
      speaker: "family",
      leftChar: "family_anxious",
      rightChar: "patient_agitated",
      activeSide: "left",
      dynamicText: {
        emt: "【現場突變！】臥室門突然打開，報案太太哭著衝出來拉住郝衝，樓梯間也有兩名鄰居湊上前圍觀！住戶暴怒舉起厚玻璃菸灰缸作勢砸向門口吼道：「把大門關上！別讓鄰居看笑話！」",
        volunteer: "【現場突變！】後方臥室門突然撞開，報案太太崩潰往玄關跑出來，走廊兩名鄰居同時湊近探頭張望！屋內住戶舉起厚玻璃菸灰缸對門口暴吼：「叫門口的把大門關起來！別讓鄰居看！」"
      },
      roleChoices: {
        emt: [
          {
            label: "堅決不關門！立刻側退至玄關厚實的水泥門柱後方掩護，同時喊門外協勤把圍觀鄰居與太太帶往樓梯下安全處。",
            instructorHint: "正確（手冊 p.70, p.111：絕不關門斷退路、找水泥牆等硬『掩護 Cover』、疏散圍觀與家屬）。",
            stats: { safety: 15, control: 15, team: 15, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "玻璃菸灰缸重砸在厚實水泥門柱上碎裂，全員在硬掩護後方平安無恙！鄰居跟家屬也被迅速帶往樓下冷區，警方順勢控制現場。「不關門又找對『掩護』，漂亮！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看鄰居越圍越多顯然是刺激他的主因，先暫時把大門虛掩帶上隔開外頭視線，同時安撫夫妻倆先坐下來談。",
            instructorHint: "觸發 BE-5〈自斷後路〉（看似合理的移除刺激源做法，但虛掩帶門反鎖會讓全隊陷入密閉危局，應改於門外疏散鄰居，手冊 p.111）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "突發 B（致命紅線）：為隔開圍觀者而順從帶上大門，導致團隊受困密閉高風險空間（手冊 p.111）。",
            triggerBE: "be5_shut_door"
          },
          {
            label: "不關大門，但動作飛快閃進客廳一旁的塑膠折疊拉門與長窗簾後面，先避開他的視線與投擲鎖定再重整站位。",
            instructorHint: "逼真誘答（記得不關門，但誤將僅遮視線的『掩蔽 Concealment』當成能物理擋擊的『掩護 Cover』，手冊 p.70, p.111）。",
            stats: { safety: -20, control: -10, stress: 18 },
            mistake: "突發 B：誤把無法擋擊的塑膠拉門與窗簾「掩蔽（Concealment）」當成「掩護（Cover）」（手冊 p.70, p.111）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "厚玻璃菸灰缸直接砸穿薄拉門，碎片擦過手肘！老顧趕忙把你拉到水泥柱後：「窗簾跟薄拉門只能擋視線，根本擋不住東西砸過來！要躲水泥牆、門柱這種硬的才擋得住！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "絕不關門！揮手請圍觀鄰居先退回三樓，立刻護著衝出來的太太退至樓梯水泥轉角牆後方，同時把大門留給屋內隊友撤退。",
            instructorHint: "正確（守住不關門底線、管理圍觀者與隔離干擾源，並選用水泥牆作硬掩護 Cover，手冊 p.70, p.111）。",
            stats: { safety: 15, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你果斷請鄰居退下樓、又把太太護在厚實水泥轉角後方，大門全程暢通！菸灰缸砸空後高剛警員隨即控場，老顧比了個讚：「外圍控場跟找硬掩護太穩了！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看住戶因為鄰居圍觀快要砸東西，先從門外順手把鐵門虛掩帶上幫屋裡隔開視線，自己守在外面等學長叫開門。",
            instructorHint: "觸發 BE-5〈自斷後路〉（老舊防盜門帶上即可能扣鎖且封死屋內人員撤退路線，應疏散門外鄰居而非關門，手冊 p.111）。",
            stats: { safety: -55, control: -25, stress: 30 },
            mistake: "突發 B（致命紅線）：為隔絕鄰居視線將玄關大門帶上，封死屋內隊友緊急退路（手冊 p.111）。",
            triggerBE: "be5_shut_door"
          },
          {
            label: "不關大門，但趕緊拉著受驚的太太就近蹲躲到梯廳角落的大瓦楞紙箱與曬衣布簾後面，先避開住戶視線。",
            instructorHint: "逼真誘答（記得不關門也護了家屬，但紙箱布簾僅是『掩蔽 Concealment』擋不住飛砸重物，須退至水泥牆『掩護 Cover』，手冊 p.70, p.111）。",
            stats: { safety: -20, control: -10, stress: 18 },
            mistake: "突發 B：誤把紙箱布簾「掩蔽（Concealment）」當成可擋衝擊的「掩護（Cover）」（手冊 p.70, p.111）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "飛出來的玻璃砸扁了紙箱！老顧急忙拉你們進水泥樓梯牆後：「紙箱跟布簾只能擋視線，遇到砸東西一定要找水泥牆這種硬的才擋得住！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 C：狂冒冷汗與劇烈掙扎（去大禮包＋極度逼真的現場效率陷阱！）
    // -------------------------------------------------------------------------
    eventC_intro: {
      chapter: "突發狀況：狂冒冷汗與劇烈掙扎",
      scene: "apt_livingroom",
      speaker: "narrator",
      leftChar: "senior_calm",
      rightChar: "patient_agitated",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】警方排除危險後，住戶突然全身狂冒冷汗、雙手發抖、講話更加混亂，並對著擔架劇烈踢打掙扎！一旁太太焦急提到：「對了，他有糖尿病，今晚喝酒還沒吃晚餐！」現在須護送就醫，你要怎麼做？",
        volunteer: "【現場突變！】警方控制現場準備護送就醫，你剛把擔架備好，看到住戶突然全身狂冒冷汗、手抖個不停又對擔架劇烈踢打！太太在一旁焦急喊道：「他有糖尿病，今晚喝酒沒吃飯！」現場手忙腳亂，你立刻怎麼協助並提醒學長？"
      },
      roleChoices: {
        emt: [
          {
            label: "「先戴好手套口罩測血糖跟血氧！如果要上擔架固定，讓他平躺朝上、約束帶綁在床架上，派一個人專門盯呼吸！」",
            instructorHint: "正確（教科書 p.338 低血糖常表現為行為異常、p.337 仰臥面朝上＋綁床架非床欄；手冊 p.112 防體位性窒息）。",
            checkStandardPPE: true,
            stats: { safety: 15, control: 18, team: 15, stress: -8 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "一驗血糖竟然只有 42 mg/dL！原來狂躁背後藏著致命低血糖！團隊先清楚告知要固定送醫的理由，讓他仰躺綁在擔架床架上、全程盯緊呼吸迅速後送——差點被「酒醉」的第一印象騙過去，及時救回一命！"
            },
            next: "ending_evaluation"
          },
          {
            label: "「他掙扎力氣太大怕翻倒擔架，先請警員協助面朝下壓穩並固定四肢快速帶離客廳，到一樓冷區再翻正面評估！」",
            instructorHint: "觸發 BE-6〈體位性窒息危機〉（看似『先撤冷區再翻正』很有效率，但嚴禁面朝下趴姿約束運送，極易在搬運途中窒息猝死，手冊 p.112）。",
            stats: { safety: -20, control: -55, team: -20, stress: 30 },
            mistake: "突發 C（致命紅線）：為求快速撤離採面朝下趴姿約束運送，引發體位性窒息風險且漏判低血糖（手冊 p.112）。",
            triggerBE: "be6_positional_asphyxia"
          },
          {
            label: "「客廳燈光太暗又怕有玻璃，先用約束帶快速繞在擔架床欄上穩住他抬下樓，進救護車空間亮一點再來測血糖跟血氧！」",
            instructorHint: "逼真誘答（看似考量照明與玻璃很有道理，但踩了兩個實務地雷：① 延誤致命低血糖即時處置；② 約束帶綁在活動床欄不穩且難快拆，手冊 p.112；教科書 p.337）。",
            stats: { safety: -18, control: -22, team: -10, stress: 18 },
            mistake: "突發 C：延誤低血糖即時評估，且將約束帶誤固定於活動床欄（應固定於床架並可快速移除，手冊 p.112；教科書 p.337）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧立刻喊停重綁：「兩個關鍵眉角！第一，約束帶只能綁在堅固『床架』不能綁活動床欄；第二，糖尿病加狂冒冷汗很可能是致命低血糖，安全解除當下就要立刻先驗！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "立刻遞出血糖機與約束帶提醒學長：「他有糖尿病又狂冒冷汗，要不要先測血糖？固定時我們讓他朝上平躺綁在床架，我幫你看著呼吸！」",
            instructorHint: "正確（協勤發揮守望相助與器材支援價值：提醒低血糖線索＋提醒仰臥綁床架與盯呼吸，手冊 p.112, p.114；教科書 p.337–338）。",
            checkStandardPPE: true,
            stats: { safety: 15, control: 18, team: 18, stress: -8 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "老顧一測血糖只有 42 mg/dL，驚呼：「還好你把太太的話聽進去了！差點當成單純酒醉！仰臥綁床架、盯呼吸，這趟多虧你提醒！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "看他踢打得太兇怕學長被踹傷，幫忙上前建議：「學長，先請警員讓他背銬面朝下壓穩固定帶下樓，進救護車比較安全再翻正面吧！」",
            instructorHint: "觸發 BE-6〈體位性窒息危機〉（即便預計上車再翻正，面朝下趴姿約束搬運過程即可能造成窒息猝死，手冊 p.112, p.114）。",
            stats: { safety: -20, control: -55, team: -20, stress: 30 },
            mistake: "突發 C（致命紅線）：建議並協助採面朝下背銬趴姿搬運，造成體位性窒息危機（手冊 p.112）。",
            triggerBE: "be6_positional_asphyxia"
          },
          {
            label: "為了幫學長爭取上車時間，趕緊拿約束帶先幫他把雙手穩穩繞綁在擔架兩側的活動床欄上，提議到車上亮處再驗血糖。",
            instructorHint: "逼真誘答（出於熱心分勞，但約束帶不可固定於活動床欄，且糖尿病冒冷汗應提醒現場即刻測血糖，教科書 p.337–338）。",
            stats: { safety: -18, control: -22, team: -10, stress: 18 },
            mistake: "突發 C：將約束帶誤綁於活動床欄且未提醒即刻評估糖尿病低血糖（教科書 p.337–338）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "老顧立刻伸手解開重綁：「約束帶千萬不能綁在活動『床欄』，要綁在『床架』才能快拆又穩固！而且太太說有糖尿病又冒冷汗，現在安全了就要先測血糖！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    },

    // -------------------------------------------------------------------------
    // 突發 D：未拴犬隻與昏暗雜物梯（三個選項皆為真實直覺）
    // -------------------------------------------------------------------------
    eventD_intro: {
      chapter: "突發狀況：未拴犬隻與昏暗梯間",
      scene: "apt_4f_door",
      speaker: "narrator",
      leftChar: "senior_serious",
      rightChar: "partner_shocked",
      activeSide: "right",
      dynamicText: {
        emt: "【現場突變！】半掩房門猛然撞開，一隻受驚沒拴繩的大型犬狂吠著朝客廳撲衝出來！住戶不肯制止，全隊必須立刻撤離——偏偏四樓樓梯間的感應燈剛好熄滅，階梯邊堆滿鞋櫃跟雨傘！",
        volunteer: "【現場突變！】屋內半掩房門突然被撞開，一隻受驚未拴繩的大型犬狂吠著往門口猛衝！老顧喊大家撤離——就在這一秒，你身後四樓樓梯間的感應燈突然熄滅，階梯旁全是鞋櫃與雨傘桶！"
      },
      roleChoices: {
        emt: [
          {
            label: "保持面向狗不轉身！把硬殼急救包橫在身前擋開，退過門檻順手帶門把狗隔在屋內，拿手電筒照亮樓梯雜物一步一步退回三樓。",
            instructorHint: "正確（手冊 p.29 犬隻危害、p.110–111 以器材與門扇阻隔防禦、光源不足開照明防踩空雜物梯）。",
            stats: { safety: 15, control: 15, team: 16, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "你沉著拿硬殼急救包隔開撲咬、退過門檻後反手帶門阻隔犬隻，手電筒照亮鞋櫃邊緣，全隊一步步平安退回三樓冷區，通知飼主與警方拴好犬隻！"
            },
            next: "ending_evaluation"
          },
          {
            label: "狗已經撲到眼前來不及開燈，立刻轉身帶隊照剛才上來的路快速衝下四樓樓梯，先脫離咬擊範圍再說！",
            instructorHint: "觸發 BE-7〈摸黑踩空摔傷／犬咬危機〉（背對快跑會刺激犬隻追咬，且無照明衝進雜物樓梯極易踩空翻滾重傷，手冊 p.29, p.110–111）。",
            stats: { safety: -58, control: -20, stress: 30 },
            mistake: "突發 D（致命失誤）：面對未拴犬隻背對奔跑且未照明確認昏暗雜物梯動線，導致踩空摔傷（手冊 p.29, p.110–111）。",
            triggerBE: "be7_dog_stairs"
          },
          {
            label: "趁狗剛衝出來還沒站穩，靠著身上厚手套彎腰去抓牠脖子上的項圈把狗拉住，好讓後方隊友安全撤出門外。",
            instructorHint: "逼真誘答（看似靠厚手套掩護隊友很英勇，但受驚大型犬咬合力極強，絕不可徒手抓扯，應以器材／門扇阻隔撤離，手冊 p.29, p.111）。",
            stats: { safety: -24, control: -15, team: -10, stress: 20 },
            mistake: "突發 D：試圖徒手抓扯受驚大型犬項圈而非以器材或門扇阻隔撤離（手冊 p.29, p.111）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "大狗猛然回頭低吼差點咬穿手套，所幸老顧拿急救包橫擋隔開！「一般手套擋不住大型犬咬力！用急救包跟門板隔開就好，千萬別伸手去抓牠！」"
            },
            next: "ending_evaluation"
          }
        ],
        volunteer: [
          {
            label: "立刻開手電筒照亮昏暗階梯與鞋櫃邊緣，喊住大家「看腳下別跑！」並扶穩門把，等學長退過門檻後反手帶門把狗擋在屋內。",
            instructorHint: "正確（協勤最佳掩護：搶先照明雜物梯防隊友踩空，並配合帶門阻隔犬隻，手冊 p.29, p.110–111）。",
            stats: { safety: 15, control: 15, team: 18, stress: -5 },
            response: {
              speaker: "senior",
              leftChar: "senior_smile",
              activeSide: "left",
              text: "手電筒光束瞬間照亮整段雜物階梯，老顧與郝衝拿急救包擋著狗穩步退出，你順手「砰」地帶門把狗隔在裡面！老顧大笑：「這盞燈跟這道門關得太神了！」"
            },
            next: "ending_evaluation"
          },
          {
            label: "為了立刻幫屋內隊友清出樓梯空間，轉身憑記憶快速往三樓樓梯下衝並回頭喊大家快跟上！",
            instructorHint: "觸發 BE-7〈摸黑踩空摔傷／犬咬危機〉（雖出於讓路好意，但熄燈雜物梯憑記憶快跑極易絆倒滾落重傷，手冊 p.110–111）。",
            stats: { safety: -58, control: -20, stress: 30 },
            mistake: "突發 D（致命失誤）：熄燈後未先開照明確認雜物梯便轉身快跑，導致踩空摔傷（手冊 p.110–111）。",
            triggerBE: "be7_dog_stairs"
          },
          {
            label: "家裡養的狗通常聽得懂安撫，站在門邊蹲低伸手安撫牠、想順手拉住項圈，幫學長解圍。",
            instructorHint: "逼真誘答（平常對溫馴寵物有效，但在主人情緒失控高壓現場犬隻會強烈護主攻擊陌生人，應以門扇阻隔撤離，手冊 p.29）。",
            stats: { safety: -24, control: -15, team: -10, stress: 20 },
            mistake: "突發 D：對高壓現場下受驚護主犬隻伸手安撫抓項圈，暴露於嚴重咬傷風險（手冊 p.29）。",
            response: {
              speaker: "senior",
              leftChar: "senior_serious",
              activeSide: "left",
              text: "大狗猛撲低吼險些咬上手腕，老顧趕緊用急救包推開拉你下樓：「主人情緒激動時家犬會護主咬陌生人，千萬別伸手去摸，直接用門隔開最安全！」"
            },
            next: "ending_evaluation"
          }
        ]
      }
    }
  },

  badEndings: {
    be1_hotzone: {
      id: "be1_hotzone",
      stamp: "闖入熱區",
      title: "事故結局 BE-1：無武裝闖入熱區",
      scene: "apt_4f_door",
      summary: "你站到鐵門前敲門的瞬間，鐵門從內猛力被踹開撞中胸肩，屋內男子情緒失控揮舞菜刀衝出！狹窄昏暗的樓梯轉角毫無迴避距離，團隊陷入險境、隊員摔落階梯掛彩，任務被迫緊急中止。",
      vestNoteIfWorn: "（註：雖然事前穿著了防穿刺背心與救助頭盔，擋下了部分撞擊與穿刺致命傷，但仍遭劇烈推撞摔傷——防具是最後一道防線，絕不是硬闖熱區的通行證！）",
      violatedRules: [
        "【動態二級分工紅線】出現明確暴力／持械威脅時，不論警消（EMT）或救護協勤（義消／志工），一律全員退守安全冷區等待警方排除。",
        "【《救護安全手冊》p.113 分段分區】有已知直接威脅處屬「熱區（Hot Zone）」，僅配備武裝之執法人員能先行進入，救護人員應於冷區 Staging 待命。",
        "【《救護安全手冊》p.110–111 門前站位】敲門前應執行「停看聽聞感」與 AOJ 判斷，絕不可正對門面站立。"
      ],
      justCulture: "公正文化反思：第一線人員常因擔心房內家屬傷勢想趕快確認，但「出勤人員的安全才是最高指導原則，自己受傷就再也幫不了任何人」（手冊 p.104）。"
    },
    be2a_cross_redline: {
      id: "be2a_cross_redline",
      stamp: "越界涉險",
      title: "事故結局 BE-2A：協勤越界踏入紅區",
      scene: "apt_livingroom",
      summary: "未著防穿刺裝備的你提著急救包踏入狹窄客廳內側，突然多出的人影與近距離壓迫感徹底點燃住戶恐慌！對方猛然推翻茶几，碎玻璃四濺劃傷小腿與前臂，現場瞬間失控。",
      violatedRules: [
        "【二級分工安全紅線】在「潛在風險」暴力住宅現場，由警消（EMT）主導接觸，救護協勤（義消／志工）應嚴守玄關門口警戒位，絕不深入屋內。",
        "【裝備配賦底線】車上防穿刺背心與救助頭盔優先配發第一線警消，無防穿刺裝備之協勤人員更不可進入潛在衝突核心區。",
        "【《救護安全手冊》p.110 接觸與掩護】多人擠進狹窄空間會削弱掩護視角，並對躁動個案形成圍堵壓迫感。"
      ],
      justCulture: "公正文化反思：想就近遞器材是出於熱心，但協勤守在門口穩住退路、180 度守望並準備通報，對全隊安全的貢獻遠大於擠進客廳內側。"
    },
    be2b_door_locked: {
      id: "be2b_door_locked",
      stamp: "退路反鎖",
      title: "事故結局 BE-2B：防盜門反鎖切斷退路",
      scene: "apt_livingroom",
      summary: "你出於好意想顧及住戶隱私、順手帶上玄關舊式防盜鐵門——「喀噠」一聲，老舊暗鎖自動彈扣！下一秒屋內氣氛突變，全隊回頭急尋出口卻卡在門鎖前動彈不得！",
      violatedRules: [
        "【《救護安全手冊》p.69、p.111 撤退動線】進入任何室內高風險現場前，必須確保至少一條暢通無阻的撤退路線（Egress Path），絕不可讓大門關上或反鎖。",
        "【《救護安全手冊》p.106 居安思危】「居」即評估居住環境之介入與撤離空間；門口警戒位最核心任務之一就是確實擋門防鎖死。"
      ],
      justCulture: "公正文化反思：顧及民眾隱私固然體貼，但在安全解除前撤離通道永遠第一優先；應於門外疏散鄰居，而非把大門關上。"
    },
    be3_barehand_knife: {
      id: "be3_barehand_knife",
      stamp: "熱血反傷",
      title: "事故結局 BE-3：徒手奪刀與血體液暴露危機",
      scene: "apt_livingroom",
      summary: "你衝上前試圖架住揮舞美工刀的住戶手臂——混亂推擠中，對方反手一劃割破袖口見血，同時遭指甲抓傷！高剛警員緊急壓制後，你被迫即刻後送急診並面臨血體液暴露風險評估。",
      noPpeExtra: "【額外感染警示】整備階段未確實配戴口罩與手套，遭抓傷與血體液接觸後，須立即依縣市流程啟動職業暴露通報與暴露後預防性投藥（PEP）評估！（《救護安全手冊》p.224–225 案例二）",
      violatedRules: [
        "【《救護安全手冊》p.111 防禦與撤退優先於反擊】救護與協勤人員皆無武裝，面對持械攻擊絕不可主動近身奪刀或強行壓制，應立即撤離交由警方排除。",
        "【《救護安全手冊》p.104 最高指導原則】持刀時即便 6 公尺都不夠安全，能多遠就離多遠。",
        "【《救護安全手冊》p.224 案例二】貿然上前架住躁動個案，極易反遭抓傷見血並衍生血體液感染暴露風險。"
      ],
      justCulture: "公正文化反思：想救隊友是可貴的同袍情誼，但無武裝撲向利器只會多添傷患並妨礙警械施展；大喊「有刀！」並拉開門協助同伴撤離才是真正救了隊友。"
    },
    be4_trapped: {
      id: "be4_trapped",
      stamp: "受困死角",
      title: "事故結局 BE-4：站位失誤導致退路受阻",
      scene: "apt_livingroom",
      summary: "美工刀亮出的瞬間你想立即撤退——卻因稍早在節點 4 深入沙發內側背對出口，逃生路線正好被茶几與持刀住戶完全封死！你倉皇攀撞傢俱躲避遭碎玻璃劃傷，幸賴警員介入才驚險脫身。",
      violatedRules: [
        "【《救護安全手冊》p.110–111 退路想定】撤退必須在進屋前就規劃完成；永遠讓自己站在「個案與安全出口之間」。",
        "【前因後果連結】安全是環環相扣的：前期站位掉以輕心，突發危機時即使想撤也無路可退。"
      ],
      justCulture: "公正文化反思：每移動一步都要習慣反問自己：如果他現在暴起，我三秒內要往哪裡退？"
    },
    be5_shut_door: {
      id: "be5_shut_door",
      stamp: "自斷後路",
      title: "事故結局 BE-5：順從關門陷入密閉危局",
      scene: "apt_livingroom",
      summary: "順從住戶怒吼帶上玄關大門後，狹窄客廳瞬間成為無處可逃的密閉空間！飛砸而來的重物與情緒崩潰的家屬擠成一團，外援無法第一時間進入，隊員於混亂中遭砸傷肩頸。",
      violatedRules: [
        "【《救護安全手冊》p.111 撤退路線底線】絕對不可為了迎合情緒激動者而主動關閉出口門扇。",
        "【《救護安全手冊》p.109 DEFUSE 設下界線】同理對方不想被鄰居圍觀的感受，但「大門保持開啟確保安全」是不可退讓的底線，應改採門外疏散鄰居解決。"
      ],
      justCulture: "公正文化反思：降階溝通不是無條件順從，而是在守住「安全界線」前提下替對方尋找雙贏做法。"
    },
    be6_positional_asphyxia: {
      id: "be6_positional_asphyxia",
      stamp: "窒息危機",
      title: "事故結局 BE-6：趴姿約束引發體位性窒息危機",
      scene: "apt_livingroom",
      summary: "將掙扎的住戶以背銬面朝下趴姿固定於擔架上匆忙抬下樓後，才走到二樓，原本劇烈掙扎的病人突然安靜不動、呼吸變得淺快微弱——陷入嚴重的體位性窒息與低血糖休克危機！",
      violatedRules: [
        "【《救護安全手冊》p.112 約束安全底線】被約束病人具高猝死風險，嚴禁以面朝下（趴姿）或妨礙呼吸道方式約束；病人「突然停止掙扎、淺快費力呼吸」是危及生命的警訊！",
        "【《0504教科書》p.337–338】約束須採仰臥面朝上、約束帶固定於床架非床欄並持續監測呼吸；且不可落入定錨偏誤而忽略低血糖、顱內出血等生理急症。"
      ],
      justCulture: "公正文化反思：高壓現場容易產生定錨偏誤（以為只是酒醉亂鬧），不論警消或協勤，看到背銬趴姿送醫或聽見糖尿病線索時，都應立刻開口提醒（手冊 p.114 例句 5）。"
    },
    be7_dog_stairs: {
      id: "be7_dog_stairs",
      stamp: "摸黑踩空",
      title: "事故結局 BE-7：背對犬隻與昏暗雜物梯踩空摔傷",
      scene: "apt_4f_door",
      summary: "轉身背對撲出的大型犬、憑記憶衝進熄燈又堆滿鞋櫃的四樓老舊樓梯間——奔跑動作激發犬隻追逐本能，更慘的是腳踝被陰暗處的雨傘桶絆倒，直接從磨石子階梯滾落扭傷骨折！",
      violatedRules: [
        "【《救護安全手冊》p.29、p.110–111】老舊公寓昏暗雜物梯與屋內犬隻均屬常見危害；光源不足應立即開啟手電筒照明、放慢腳步確認動線。",
        "【防禦撤離原則】面對未拴犬隻切忌轉身狂奔，應以急救包、硬物或門扇橫向阻隔防咬，冷靜一步步後撤至安全冷區。"
      ],
      justCulture: "公正文化反思：一線救護人員許多嚴重外傷來自慌亂撤離時的樓梯踩空。進場時順手記住鞋櫃雜物與手電筒位置，就能避免這場職災。"
    }
  }
};
