/**
 * 活著返隊｜All Buddies Come Back Home!
 * 幕間短章《分隊夜話》（純情感與心境互動，無考題、無 BE、課堂趕時間可直接略過）
 * ------------------------------------------------------------
 * 規範檢核：
 * - 純靜態零建置，直接掛載至 window.NIGHT_TALKS，完全相容 file:// 離線開啟。
 * - 零商業品牌（凌晨宵夜統一稱「巷口二十四小時豆漿店的飯糰跟熱豆漿」）。
 * - 林芝薇院外一律深色日常便服外套（c3_nurse_casual）或外罩志工反光背心（c3_nurse_vest），
 *   嚴禁將醫院護師服穿出醫院。
 */
window.NIGHT_TALKS = [
  {
    id: "nt_01_soy_milk",
    caseId: "case01_violence_apt",
    volLabel: "第一卷幕間",
    title: "凌晨三點的飯糰與豆漿",
    subtitle: "第一次高風險暴力勤務返隊後・分隊車庫",
    scene: "station_dawn",
    summary: "凌晨三點十分回到分隊，桌上還放著出勤前咬了幾口的飯糰跟豆漿。老顧第一次提起心裡一直沒忘的那位學長。",
    speakers: {
      narrator: { name: "分隊夜話", title: "凌晨 03:10・車庫值班桌" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      partner: { name: "郝衝", title: "同梯警消 EMT" }
    },
    steps: [
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt01_01",
        text: "凌晨三點十分，救護車倒回分隊車庫。\n鐵捲門喀啦一聲拉下來，把外頭的巷口跟警笛都關在門外。"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt01_02",
        text: "值班桌上還放著出勤前去巷口二十四小時豆漿店買回來的宵夜——咬到一半的飯糰、一杯還帶點溫熱的豆漿。\n你伸手要插吸管，才發現手指頭還在微微發抖。"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt01_03",
        text: "「欸剛才四樓門後面也太扯了吧？還好有等高剛先上，不然我手摸到門把差點直接衝進去，現在想起來背都涼了。」\n「……喂，你手在抖喔？豆漿快冷掉了啦，先喝兩口壓壓驚。」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt01_04",
        text: "老顧安靜看了桌上的飯糰跟豆漿兩秒，把自己那杯還熱的豆漿推到你面前。\n「剛跑完那種案子，手還在抖很正常啦。這杯還燙，先捧著暖手，飯糰慢慢啃。」"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt01_c1",
        prompt: "捧著熱呼呼的紙杯，剛才在樓梯間繃到快斷掉的那口氣慢慢鬆開。你想跟學長說——",
        choices: [
          {
            label: "「學長，剛剛在樓梯間我其實超怕自己拖累大家。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt01_04a1",
                text: "「會怕才活得久。我剛下分隊那年第一次碰到拿刀的，回到車庫連鞋帶都解不開，坐在車尾踏板發呆二十分鐘。」"
              },
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "senior_smile",
                rightChar: "partner_shocked",
                activeSide: "right",
                voiceId: "nt01_04a2",
                text: "「真的假的啦？老顧你也有腿軟過喔？你平常淡定成那樣，我還以為你心臟鐵打的欸！」"
              }
            ]
          },
          {
            label: "「剛剛那個家屬在樓下一直催，我們等警察，心裡其實有點過意不去。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt01_04b1",
                text: "「家屬急很正常，你會過意不去代表你還在乎病人。可如果我們自己栽在樓梯間，連能救他兒子的人都沒了。」"
              },
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "right",
                voiceId: "nt01_04b2",
                text: "郝衝收起玩笑臉，點點頭：「對啦，慢那兩分鐘被唸幾句，總比少一個弟兄好。」"
              }
            ]
          }
        ]
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt01_05",
        text: "老顧伸手把桌上半冷的飯糰塑膠袋輕輕壓平，聲音低了下來。\n「以前有個帶我的學長，也是像這樣半夜三點，坐這張桌子旁跟我分飯糰、喝熱豆漿，還笑著說下班回去補眠。」\n「……結果下一次再看到他，已經天人永隔了。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_serious",
        rightChar: "partner_shocked",
        activeSide: "none",
        voiceId: "nt01_06",
        text: "車庫一下子安靜下來，只剩頭頂日光燈管細細的電流聲。\n郝衝手上的噴瓶停在半空，一時接不出話。"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt01_07",
        text: "老顧抬起頭拍了拍你的肩，又回到平常那副穩穩的語氣。\n「所以我才不管你們動作帥不帥、有沒有搶快那三十秒。我要的就一件事——出勤前吃剩的那半顆飯糰，回來以後，每個人都還能親手把它吃完。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt01_08",
        text: "你捧著微燙的紙杯，一口口把熱豆漿喝完。\n原來「活著返隊」從來不是喊好聽的，而是半夜三點，這張桌子旁一個人都不能少。"
      }
    ]
  },

  {
    id: "nt_02_stone_senior",
    caseId: "case02_stair_carry",
    volLabel: "第二卷幕間",
    title: "比石頭還硬的背影",
    subtitle: "返隊沖洗搬運椅時・分隊車庫清洗區",
    scene: "station_night",
    summary: "返隊沖洗搬運椅的十分鐘，老顧說出影響他最深的退休老學長「石頭（石守正）」——勇猛是一時的，安全才是全部。",
    speakers: {
      narrator: { name: "分隊夜話", title: "返隊清消・分隊車庫" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      partner: { name: "郝衝", title: "同梯警消 EMT" }
    },
    steps: [
      {
        scene: "station_night",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt02_01",
        text: "交完班回到分隊，你跟郝衝在車庫外沖洗搬運椅的輪軸跟固定帶。\n水花濺在雨鞋上，混著淡淡的漂白水味。"
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt02_02",
        text: "郝衝邊甩手邊偷揉後腰，嘴硬碎唸：「呼，二樓那個轉角也太窄了吧……老顧剛剛唸我們拉扣帶唸超久，老實講，平常跑那麼多趟也沒幾次真的滑掉吧？」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt02_03",
        text: "老顧剛好拿著點檢板經過，腳步直接煞住。\n「郝衝，你剛剛那句再講一次，要是給我以前那個學長聽到，你今晚免睡了，直接去車庫把搬運椅收開五十遍。」"
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "senior_serious",
        rightChar: "partner_shocked",
        activeSide: "right",
        voiceId: "nt02_04",
        text: "郝衝縮了縮脖子：「啥？老顧你上面還有比你更硬的大魔王喔？」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt02_05",
        text: "老顧靠在救護車門邊，眼神裡帶著敬重跟一點藏不住的遺憾。\n「石守正，以前分隊都叫他『石頭』。脾氣跟石頭一樣硬，嘴巴壞到出名——我剛下分隊那時候比你還愛拚，總覺得衝夠快、扛夠重才叫帥。」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt02_06",
        text: "老顧用指節敲了敲搬運椅的卡榫。\n「那時候石頭學長整天罵我：『你這叫救人還是拿命去賭？』可真的碰到最重、最難搬、最危險的現場，他永遠自己頂在最前面扛。」\n「後來他帶著一身舊傷提前退休了——膝蓋跟腰只要變天一下雨就痛到睡不著。退下來那天吃飯，他喝完最後一口茶，只丟給我一句話。」"
      },
      {
        type: "choice",
        scene: "station_night",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt02_c1",
        prompt: "難得聽老顧聊起以前帶他的老學長，你忍不住問——",
        choices: [
          {
            label: "「石頭學長那天跟你說了什麼？」",
            replySteps: [
              {
                scene: "station_night",
                speaker: "senior",
                leftChar: "senior_serious",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt02_06a1",
                text: "「他說：『顧安泉，看清楚我這條腿。勇猛是一時的，安全才是全部。你以後帶新人要是敢放水，我瘸著腿也來分隊罵醒你。』」"
              }
            ]
          },
          {
            label: "「那石頭學長退休後還會回分隊嗎？」",
            replySteps: [
              {
                scene: "station_night",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt02_06b1",
                text: "「嘴硬得要死，說退休了懶得管我們死活，結果每次變天轉冷，還是會提兩大袋熱豆漿跟飯糰繞過來，順便把裝備櫃挑毛病挑到大家想哭。」"
              }
            ]
          }
        ]
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt02_07",
        text: "郝衝默默把剛剛沒擦乾的扣環重新拉緊扣了一次，喀噠一聲。\n「……好啦老顧我錯了，以後每條扣環我都拉到喀噠響，也不亂硬扛了行吧。」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt02_08",
        text: "老顧拍了拍你的肩。\n「聽說下個月大隊辦經驗分享，石頭學長會回來走走。到時候你們皮繃緊一點——他嘴巴跟石頭一樣硬，罵人比我難聽十倍，但他是真的想看你們每個人都健健康康退下來。」"
      }
    ]
  },

  {
    id: "nt_03_er_soymilk",
    caseId: "case03_rainy_road",
    volLabel: "第三卷幕間",
    title: "急診車道外的熱豆漿",
    subtitle: "雨停交班後・急診救護車道外",
    scene: "c3_er_ambulance_bay",
    summary: "雨差不多停了的急診車道外，穿著下班深色外套的林芝薇拎著幾杯熱豆漿走出來，聊起急診室與馬路現場的落差。",
    speakers: {
      narrator: { name: "分隊夜話", title: "雨停時分・急診救護車道" },
      nurse: { name: "林芝薇", title: "轄區急診室護理師（下班便服）" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" }
    },
    steps: [
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt03_01",
        text: "雨差不多停了，救護車停在急診車道旁，車頂紅藍警燈已經關掉，只剩水窪映著急診室的日光燈。\n你正把沾滿雨水的交通錐收進側艙，身後傳來輕輕的腳步聲。"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt03_02",
        text: "穿著深色下班便服外套的林芝薇拎著幾杯熱豆漿走出來，有點不好意思。\n「{{playerName}}學長！太好了你們還沒走！剛路過外面豆漿店想說半夜下雨超冷的，老顧跟郝衝剛進去洗手，我先拿熱豆漿給你暖暖手。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt03_03",
        text: "她接過你遞的紙巾擦掉傘上的水，語氣認真了起來。\n「其實……我剛在急診外面吹風站了五分鐘，越想越覺得自己超雷。」\n「在急診待久了，看到流血腦袋沒想就衝上去壓。剛才蹲在馬路中間被你們拉退到白線外，我才突然嚇醒——院內那套習慣搬到馬路上，差點害自己跟你們一起出事。」"
      },
      {
        type: "choice",
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "none",
        voiceId: "nt03_c1",
        prompt: "看著眼前有點懊惱又很認真的急診護理師，你想對她說——",
        choices: [
          {
            label: "「妳當下願意馬上退到白線外配合，其實已經幫我們省掉很大風險了。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt03_03a1",
                text: "林芝薇眼睛亮了一下，鬆口氣笑出來：「真的喔？我剛超怕你們心裡在翻白眼想說『這護理師跑出來亂什麼』……聽你這樣講我終於鬆一口氣了。」"
              }
            ]
          },
          {
            label: "「院內救人搶秒數，馬路上我們得先確定車不會撞過來，兩邊本來就不一樣。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt03_03b1",
                text: "林芝薇用力點頭：「對耶！以前推床推進來，我們只盯交班跟生命徵象，從沒想過你們進門前還要擋車、擺錐、防爆燃，把現場撐住才能把人送進來。」"
              }
            ]
          }
        ]
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt03_04",
        text: "她往救護車敞開的後門看了一眼，語氣有點好奇。\n「學長，問你一個有點蠢的問題喔——像我這種在醫院上班的護理師，排休的時候，也可以去你們分隊報名救護志工嗎？」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "right",
        voiceId: "nt03_05",
        text: "遠處老顧跟郝衝剛好走回來。老顧接過林芝薇遞來的熱豆漿，低頭看了一眼杯身，嘴角微微揚起。\n他沒插話，只是溫聲說了一句：「謝謝，這杯很暖。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt03_06",
        text: "林芝薇笑得有點害羞：「沒事啦我先隨口問問！下次送病人來急診再見，回去路上小心開喔，{{playerName}}學長。」"
      }
    ]
  },

  {
    id: "nt_04_volunteer_day",
    caseId: "case04_winter_co",
    volLabel: "第四卷幕間",
    title: "排休日的志工報到",
    subtitle: "寒流過後的週六清晨・分隊車庫",
    scene: "station_dawn",
    summary: "林芝薇真的趁排休日跑完報名、套上救護志工背心來到分隊報到；老顧退後半步把點檢表交給你，門口卻突然傳來一聲粗啞熟悉的大嗓門……",
    speakers: {
      narrator: { name: "分隊夜話", title: "週六清晨・分隊車庫" },
      nurse: { name: "林芝薇", title: "新進救護志工（便服＋反光背心）" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      partner: { name: "郝衝", title: "同梯警消 EMT" },
      stone: { name: "門外粗啞的嗓音", title: "未見其人、先聞其聲" }
    },
    steps: [
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt04_01",
        text: "寒流過後的週六清晨，分隊車庫透進難得的淡金色陽光。\n你剛把氣體偵測器插回充電座，車庫門口就探進一個熟悉的身影——身上套著一件剛領、還帶著摺痕的救護志工反光背心。"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt04_02",
        text: "林芝薇有點緊張地抓著背心邊角，朝你小跑過來。\n「{{playerName}}學長早安！我沒開玩笑喔，這禮拜排休我就真的跑完報名來報到了——新進救護志工林芝薇，以後請多指教！」"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_shocked",
        activeSide: "right",
        voiceId: "nt04_03",
        text: "郝衝在旁邊擦氧氣鋼瓶，差點把抹布掉地上。\n「哇靠真的來報到了喔！芝薇妳在急診超罩的欸，來這邊一直叫我們學長我壓力山大耶！」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt04_04",
        text: "林芝薇笑著搖頭，掏出一本貼滿頁籤的小筆記本。\n「哪有啦！在急診抽血打針我還行，可一出醫院門到馬路跟公寓裡，我根本超大菜鳥好不好！上次阿嬤那個一氧化碳案子，看你們從偵測器、撤離到交班整套跑下來，我才知道院前安全眉角超多的。」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "right",
        voiceId: "nt04_05",
        text: "老顧把車廂點檢表遞到你手上，順手往後退了半步。\n「人都來了，別光顧著聊天。{{playerName}}，今天巡車跟裝備實測，換你帶芝薇跑一遍。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "none",
        voiceId: "nt04_06",
        text: "你低頭看著手裡的點檢表，突然想起剛下分隊那趟深夜四樓的凌晨——那時候拿著這張表站在你面前的，是老顧。"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "none",
        voiceId: "nt04_c1",
        prompt: "第一次以學長身分帶新人巡車，你開口教她的第一件事是——",
        choices: [
          {
            label: "「芝薇，第一件事先記住：點班表不要只打勾，每個開關都要真的測試過。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "right",
                voiceId: "nt04_06a1",
                text: "老顧忍不住笑出來：「欸，盜用我台詞喔？不過這句偷得不錯。」"
              },
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "left",
                voiceId: "nt04_06a2",
                text: "林芝薇立刻低頭刷刷抄進筆記本：「收到！『不要只打勾，要真的測過』——學長剛才講那句超帥的欸！」"
              }
            ]
          },
          {
            label: "「沒問題，先從這台氣體偵測器怎麼長按開機跟歸零開始看。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "left",
                voiceId: "nt04_06b1",
                text: "林芝薇眼睛一亮，湊近工作台：「喔喔就是上次救了阿嬤全家那台！快快快，你操作一次給我看！」"
              },
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "right",
                voiceId: "nt04_06b2",
                text: "老顧在旁邊淡淡點頭：「一步一步來，不錯，有老手的樣子了。」"
              }
            ]
          }
        ]
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "none",
        voiceId: "nt04_07",
        text: "你正帶林芝薇檢查急救包跟氣體偵測器，車庫門口忽然傳來一聲粗啞又中氣十足的大嗓門，還伴著手杖輕點地面的叩叩聲。"
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_serious",
        activeSide: "none",
        voiceId: "nt04_08",
        text: "「顧安泉！這台車今天誰點班的？抹布直接丟車尾踏板是怎樣，要給誰踩滑摔死喔？！」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_smile",
        activeSide: "right",
        voiceId: "nt04_09",
        text: "老顧立刻挺直背，嘴角卻藏不住笑意，回頭看了你一眼。\n「各位，說誰誰到——石頭學長提著熱豆漿來巡田水了。{{playerName}}，第一次帶新人，剛好給他電一下。」"
      }
    ]
  },

  {
    id: "nt_05_after_rain",
    caseId: "case05_market_mci",
    volLabel: "第五卷幕間",
    title: "雨停之後的那杯熱豆漿",
    subtitle: "黃昏市場勤務隔天清晨・分隊車庫值班桌",
    scene: "station_dawn",
    summary: "隔天清晨雨過天晴，林芝薇帶來紅 A 阿伯搶回心跳的好消息；石頭學長提著熱豆漿繞來巡裝備，嘴硬唸完一輪，卻教會大家怎麼把沉重留在車庫門外。",
    speakers: {
      narrator: { name: "分隊夜話", title: "隔天清晨 08:15・分隊車庫" },
      nurse: { name: "林芝薇", title: "轄區急診室護理師（下班便服）" },
      partner: { name: "郝衝", title: "同梯警消 EMT" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      stone: { name: "石守正（石頭學長）", title: "帶傷退休資深老學長" }
    },
    steps: [
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt05_01",
        text: "隔天早上八點十五分，下了一整晚的大雨終於停了。\n太陽斜照進分隊車庫，你跟郝衝把剛曬乾的防水墊捲起來收進車廂，空氣裡還留著淡淡的雨後青草味。"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt05_02",
        text: "穿著深色便服外套的林芝薇剛下大夜班，順路繞進車庫，眼眶還有點紅卻笑得特別亮。\n「{{playerName}}學長、郝衝早安！我剛下班前繞去急診問過追蹤——昨晚那個紅 A 阿伯電擊加壓胸救回心跳了！現在還在加護病房觀察，醫師說還好現場第一時間沒放棄！」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt05_03",
        text: "她又接著補充：「另外那個右小腿大出血的紅 B 大哥開完刀也很穩定，外傷醫師還特別誇你們止血帶上得超標準、時間 17:51 寫得清清楚楚，連腳都保住了！」"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_shocked",
        activeSide: "right",
        voiceId: "nt05_04",
        text: "郝衝整個人垮在椅背上長長吐出一口氣，手蓋住額頭。\n「媽呀……聽完這個我整顆心才掉下來。老實講我昨晚躺床上一閉眼就是我手上那張黑卡，一直想著如果當時真的貼下去怎麼辦……{{playerName}}，謝啦，還好你那時候直接按住我。」"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt05_c1",
        prompt: "看著總算鬆開眉頭的郝衝跟紅著眼眶笑的林芝薇，你想跟他們說——",
        choices: [
          {
            label: "「其實昨晚我回到值班室手也還在抖，還好我們四個都在同一條線上撐住了。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "right",
                voiceId: "nt05_04a1",
                text: "郝衝吸了吸鼻子笑出來：「厚，你也會抖喔？害我以為只有我跟芝薇兩個菜雞在偷哭欸！」"
              },
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt05_04a2",
                text: "林芝薇也破涕為笑：「真的，昨晚洗完手出來還好學長先遞溫水沒急著開檢討會，不然我今天大夜班應該會一路想東想西。」"
              }
            ]
          },
          {
            label: "「那種大雨加十幾個傷患的場面，本來就不可能靠一個人硬扛，互相拉住才是救護。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt05_04b1",
                text: "林芝薇用力點點頭：「嗯！以前在急診覺得自己夠快就好，昨晚在騎樓才真的懂，有人幫你守防線、有人幫你踩煞車，比什麼都安心。」"
              },
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "right",
                voiceId: "nt05_04b2",
                text: "郝衝拍拍胸口：「下次換我看著你啦！誰手抖誰先喝豆漿！」"
              }
            ]
          }
        ]
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c5_stone_stern",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt05_05",
        text: "車庫門口響起清脆的手杖叩叩聲——石頭學長提著巷口二十四小時豆漿店的熱豆漿跟飯糰大步走進來，進門先往急救包瞄了一眼就開唸。\n「郝衝！止血帶歸位魔鬼氈沒摺平是怎樣？還有昨晚誰差點拿黑卡往活人身上貼？顧安泉，你這個帶隊的平時怎麼教的！」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c5_stone_warm",
        rightChar: "senior_smile",
        activeSide: "none",
        voiceId: "nt05_06",
        text: "嘴上唸得兇，石頭學長卻熟門熟路把四杯還燙手的熱豆漿跟熱飯糰一一推到每個人面前，自己拉張折疊椅坐下，順手輕揉了一下微痠的右膝蓋。"
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c5_stone_warm",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt05_07",
        text: "石頭學長語氣放軟下來，眼神直直看著你們三個年輕人。\n「聽好了，跑救護不是出勤沒受傷就叫過關。救回來的要記在心裡當底氣，救不回來的、昨晚腦袋裡那些畫面，回到車庫門外就給我放下來——有事就開口講，別跟傻子一樣自己悶著。」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "c5_stone_warm",
        rightChar: "senior_smile",
        activeSide: "right",
        voiceId: "nt05_08",
        text: "老顧端起熱豆漿朝石頭學長舉了舉杯，笑得一派輕鬆。\n「聽到了沒？石頭學長難得講這麼溫柔的話，趕快趁熱啃飯糰。芝薇，下禮拜換班休息記得別熬太晚，聽說最近急診跟救護線血體液暴露通報變多了，下回巡車我順便帶你們重看一次感控跟針扎處置。」"
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c5_stone_stern",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt05_09",
        text: "石頭學長撐著手杖起身往車庫外走，頭也不回丟下一句：「誰溫柔了！下禮拜我再來抽檢，要是被我抓到點班表只打勾沒實測，我拿手杖敲桌！」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "none",
        voiceId: "nt05_10",
        text: "清晨的陽光照在擦得發亮的紅色救護車身上，手裡那杯熱豆漿暖進掌心。\n雨停了，這張值班桌旁，每個人都好好的。"
      }
    ]
  },

  {
    id: "nt_06_warm_cups",
    caseId: "case06_mist_cough",
    volLabel: "第六卷幕間",
    title: "等報告的那兩杯溫水",
    subtitle: "凌晨清消與通報結束後・急診室外微霧長椅",
    scene: "c3_er_ambulance_bay",
    summary: "清晨微霧散開前，郝衝剛吞下第一顆預防性投藥坐在急診外長椅發愣；下大夜班換回深色便服外套的林芝薇遞來溫水，說出自己菜鳥第一年的眼淚，老顧也悄悄掏出那本準備帶上車的新小冊子。",
    speakers: {
      narrator: { name: "分隊夜話", title: "清晨 06:40・急診室外長椅" },
      partner: { name: "郝衝", title: "同梯警消 EMT" },
      nurse: { name: "林芝薇", title: "轄區急診室護理師（下班深色便服）" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" }
    },
    steps: [
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt06_01",
        text: "清晨六點四十分，急診室外頭的微霧還沒完全散開。\n救護車雙開尾門依然敞著通風，剛吞完第一顆預防性投藥的郝衝坐在走廊長椅上，低頭盯著左手食指那塊白色無菌敷料，少見地一整句話都沒說。"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "partner",
        leftChar: "partner_shocked",
        rightChar: "senior_calm",
        activeSide: "left",
        voiceId: "nt06_02",
        text: "郝衝苦笑了一下，指頭輕輕摩挲著膝蓋。\n「欸，{{playerName}}……平時聽學長說針扎通報我都覺得離自己很遠，真的輪到自己吞下那顆藥、想到還要追蹤等報告，手到現在還是冰的。我剛才是不是超遜啊？」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_shocked",
        activeSide: "left",
        voiceId: "nt06_03",
        text: "自動門滑開，剛下大夜班、已經在更衣室換回深色日常便服外套的林芝薇走了出來，把兩杯溫開水塞進你們掌心。\n「哪裡遜了？我進急診第一年抽動脈血被針扎到，躲在更衣室眼淚直接用噴的，等報告那兩週連吃飯都沒味道。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt06_04",
        text: "她坐到長椅另一頭，語氣溫柔卻很篤定。\n「會怕一點都不丟臉，郝衝。真的有肩膀的是你剛剛沒硬拗私了、乖乖沖水、乖乖抽血吃藥。對了，三樓那位阿伯已經穩穩收進負壓病房了，來源檢驗結果一出來我馬上幫你們盯進度。」"
      },
      {
        type: "choice",
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt06_c1",
        prompt: "看著掌心那杯微微發燙的溫開水，又看看終於肯抬頭的郝衝，你想對他說——",
        choices: [
          {
            label: "「這段追蹤期我陪你一起盯回診時間，下回清消誰再敢雙手回套針頭，我直接沒收他的飯糰。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "partner",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "right",
                voiceId: "nt06_05a1",
                text: "郝衝終於噗哧笑出來，舉起沒受傷那隻手發誓：「別動我飯糰啦！我發誓以後看到空針直接進黃盒，誰再手賤回套我先唸他十分鐘！」"
              },
              {
                scene: "c3_er_ambulance_bay",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt06_05a2",
                text: "老顧靠著牆柱笑出聲：「這句話我幫你記在分隊白板上了，明天交班大家一起監督。」"
              }
            ]
          },
          {
            label: "「今天換作是我手一急也可能出事，還好我們在現場互相喊停，沒讓誰自己吞下去。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "partner",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "right",
                voiceId: "nt06_05b1",
                text: "郝衝深深呼了一口氣，眼神重新亮起來：「謝啦 {{playerName}}，有你在旁邊按住我那一下，我現在真的安心多了。」"
              },
              {
                scene: "c3_er_ambulance_bay",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt06_05b2",
                text: "林芝薇微笑端起溫水碰碰你們的紙杯：「這才叫團隊嘛，一個人的手快，不如兩雙眼睛一起守住防線。」"
              }
            ]
          }
        ]
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt06_06",
        text: "霧氣漸漸退去，天邊透出淡金色晨光。老顧收好單位通報回執，順手從胸前口袋摸出一本紅藍黑綠四色頁籤、邊角才剛壓平的新小冊子。"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "senior",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt06_07",
        text: "老顧輕輕拍了拍那本藥物手冊，語氣一如往常沉穩。\n「今天這趟大家算又過了一道看不見的關卡。等下回分隊補完眠、下次上車前，我帶你們翻一翻這本新整理好的隨身藥物手冊——不只感控要防呆，緊急給藥更不能只靠人腦硬記。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "partner",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt06_08",
        text: "郝衝站起來伸了個懶腰，語氣恢復平常的爽朗：「走啦！巷口二十四小時豆漿店這時間飯糰剛起鍋，今天我請客，芝薇妳剛下班也順路帶一杯熱豆漿回家睡覺！」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "none",
        voiceId: "nt06_09",
        text: "晨光落進剛通風完畢的救護車尾門，手裡那杯溫開水早已喝乾，心頭卻暖得踏實。\n門後的風險看不見，但只要彼此肯停下來、肯開口拉住，再暗的霧夜也能走回天亮。"
      }
    ]
  },

  {
    id: "nt_07_dogeared_manual",
    caseId: "case07_breath_page",
    volLabel: "第七卷幕間",
    title: "翻皺邊角的那本小冊子",
    subtitle: "午後勤務結束後・黃昏分隊車庫值班桌",
    scene: "c7_garage_nearmiss_desk",
    summary: "夕陽照在車庫值班桌上，老顧慢慢壓平那本附有四色頁籤的《分隊隨身藥物使用手冊》捲角，坦然承認老鳥也會被疲憊鎖死；尾段手機亮起石頭學長膝蓋回診的簡訊，悄然揭開十年前往事的序幕。",
    speakers: {
      narrator: { name: "分隊夜話", title: "黃昏 17:45・分隊車庫值班桌" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      nurse: { name: "林芝薇", title: "救護志工（排休深色便服＋反光背心）" },
      partner: { name: "郝衝", title: "同梯警消 EMT" }
    },
    steps: [
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt07_01",
        text: "傍晚五點四十五分，金橘色夕陽斜斜鋪滿敞開鐵捲門的車庫地面。\n剛送完那張非懲罰幾近錯誤通報表，值班桌上攤著那本紅藍黑綠四色頁籤已經微微翻捲的藥物手冊，旁邊兩杯熱茶還在冒著細煙。"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "senior",
        leftChar: "senior_smile",
        rightChar: "c3_nurse_vest",
        activeSide: "left",
        voiceId: "nt07_02",
        text: "老顧用手掌慢慢把捲起來的綠頁籤壓平，難得笑得有點不好意思。\n「說真的，一開始分隊整理這本藥物手冊時，我心裡還偷偷想過『這不就考菜鳥背藥用的嗎，我跑十幾年閉著眼睛都會抽』。結果今天差點栽在自己嘴硬手上。」"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "nurse",
        leftChar: "senior_smile",
        rightChar: "c3_nurse_vest",
        activeSide: "right",
        voiceId: "nt07_03",
        text: "穿著深色便服外套配反光背心的林芝薇端來熱茶笑著接話。\n「醫院急診學姊也最怕我們覺得『這支藥我很熟』就不核對！我剛問過院裡，阿伯血壓跟呼吸都穩下來轉進病房了，醫師還說還好你們現場把霧化攔掉。」"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "partner",
        leftChar: "partner_eager",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt07_04",
        text: "郝衝捧著熱茶探頭過來翻了翻黑頁籤跟綠頁籤，吐了吐舌頭。\n「這本真的神，同款深棕色一毫克瓶子分兩個頁籤寫得一清二楚，不然光憑感覺抽真的會出大事！以後我開車前不只測壓力錶，連這本手冊都要確認有沒有放在急救包最上層！」"
      },
      {
        type: "choice",
        scene: "c7_garage_nearmiss_desk",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "c3_nurse_vest",
        activeSide: "none",
        voiceId: "nt07_c1",
        prompt: "看著老顧把那本邊角微皺的藥物手冊推回你手邊，你想對他說——",
        choices: [
          {
            label: "「老顧你肯在大家面前直接簽通報表、還叫我們照規矩喊停，這種學長才讓人真的敢開口。」",
            replySteps: [
              {
                scene: "c7_garage_nearmiss_desk",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "c3_nurse_vest",
                activeSide: "left",
                voiceId: "nt07_05a1",
                text: "老顧爽朗拍了拍你肩膀：「嘴巴這麼會講，下回換你帶新人時也要記得——學弟妹敢對你喊第二次停，才是你教得最成功的時候。」"
              }
            ]
          },
          {
            label: "「這本手冊以後每車留一本，不只救新人，今天證明它真的能救老鳥的命。」",
            replySteps: [
              {
                scene: "c7_garage_nearmiss_desk",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                voiceId: "nt07_05b1",
                text: "老顧哈哈大笑點頭：「沒錯！這句話拿去當分隊標語剛剛好——不是考記憶力，是讓大家在累到快斷線的時候還有工具接住自己！」"
              }
            ]
          }
        ]
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: null,
        activeSide: "none",
        voiceId: "nt07_06",
        text: "正說笑間，值班桌上老顧的手機突然「嗡、嗡」震動了兩下。螢幕跳出一則來自【石守正】的簡訊：「膝蓋積水抽完了，死小子別整天操心，巡車少偷懶。」"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt07_07",
        text: "老顧臉上的笑意靜靜收了起來，指腹停在手機螢幕上兩秒，才輕聲回了個「收到，早點休息」。\n他抬頭望向車庫外頭漸暗的晚霞，像是自言自語般吐出一句：「……石頭學長每次下雨天膝蓋就腫，嘴上卻永遠說沒事。」"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt07_08",
        text: "郝衝沒聽出那絲沉重，已經抓起車鑰匙準備交接：「老顧別想太多，石頭學長身體硬朗得很！晚點下班我繞去巷口二十四小時豆漿店多帶兩顆熱飯糰給大家補體力！」"
      },
      {
        scene: "c7_garage_nearmiss_desk",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "c3_nurse_vest",
        activeSide: "none",
        voiceId: "nt07_09",
        text: "天色完全沉了下來，車庫頂燈啪地亮起。\n你把翻皺邊角的藥物手冊小心塞回急救包夾層——總覺得老顧剛剛看著手機螢幕的那道眼神，藏著一段還沒說出口的十年前往事。"
      }
    ]
  },

  {
    id: "nt_08_washbay_apology",
    caseId: "case08_beyond_fireline",
    volLabel: "第八卷幕間",
    title: "凌晨水溝旁的那句對不起",
    subtitle: "火警支援返隊後・凌晨 00:35 分隊車庫清洗區",
    scene: "station_night",
    summary: "凌晨清洗區沖淨救護車尾的煙灰，老顧終於卸下十年心防說完當年石頭學長替他扛下鋼梁的秘密；下小夜班換回深色便服外套的林芝薇拎來巷口熱豆漿報喜，而值班室的電話也悄悄鋪下下一趟安靜卻沉重的住宅夜勤。",
    speakers: {
      narrator: { name: "分隊夜話", title: "凌晨 00:35・分隊車庫清洗區" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      nurse: { name: "林芝薇", title: "轄區急診室護理師（下小夜班深色便服）" },
      partner: { name: "郝衝", title: "同梯警消 EMT" }
    },
    steps: [
      {
        scene: "station_night",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt08_01",
        text: "凌晨零點三十五分，分隊車庫外頭的夏夜風總算涼了幾分。\n高壓水槍把救護車輪拱與車尾上的黑灰沖進排水溝，空氣裡還飄著一點淡煙味。老顧把水龍頭關上，坐在折疊椅上靜靜擦著泛紅的指節。"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt08_02",
        text: "老顧看著腳邊濕漉漉的水泥地，聲音比平常輕了許多。\n「剛才救助組把那小子抬出濃煙的時候，我手抖了一下，你應該看到了吧？十年前那場雨夜鐵皮倉儲火警，不聽勸硬往倒塌門下衝的愣頭青就是我。」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt08_03",
        text: "他低頭轉了轉手裡那支水壺，語氣慢慢沉下來。\n「石頭學長衝進來把我一把推出去，自己右膝挨了那根鋼梁。他在病房裡笑罵我『死了怎麼領便當』，從沒怪過我半句——可我這十年每次看他下雨天扶著膝蓋走路，心裡那句對不起從來沒講出口過。」"
      },
      {
        type: "choice",
        scene: "station_night",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: null,
        activeSide: "none",
        voiceId: "nt08_c1",
        prompt: "看著平常總是扛住全隊、今晚卻難得卸下防備的老顧，你想對他說——",
        choices: [
          {
            label: "「石頭學長把你推出來，就是為了讓你把這套安全底線教給我們——今晚你跟我們一起把弟兄完好接回來了。」",
            replySteps: [
              {
                scene: "station_night",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt08_04a1",
                text: "老顧愣了一秒，眼眶微紅卻笑出了聲：「臭小子，嘴巴怎麼突然這麼會講……嗯，今晚那位弟兄退燒了、腿也保住了，總算沒有讓學長白疼十年。」"
              }
            ]
          },
          {
            label: "「手會抖很正常啊老顧，以後遇上會讓你晃神的場面，換我們在旁邊替你盯監視器、翻手冊跟看路。」",
            replySteps: [
              {
                scene: "station_night",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt08_04b1",
                text: "老顧長長吐出一口悶了十年的濁氣，拍了拍你肩膀：「好，這句話我收下了。以前總覺得當學長的不能露怯，今晚才真的懂——有靠得住的搭檔拉住自己，原來這麼踏實。」"
              }
            ]
          }
        ]
      },
      {
        scene: "station_night",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt08_05",
        text: "車庫鐵門外腳步聲輕快傳來——剛下小夜班、在醫院更衣室換回深色日常便服外套的林芝薇，和郝衝一人拎著一大袋巷口二十四小時豆漿店的飯糰跟熱豆漿走了進來！\n「老顧、{{playerName}}！急診那邊剛回報——剛剛那位消防學長核心體溫穩穩降到三十七度二，預防性氣道保護非常順利，右小腿也完全沒事！」"
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "right",
        voiceId: "nt08_06",
        text: "郝衝把熱騰騰的飯糰塞進大家手裡，一面誇張地比手畫腳：「外傷醫師還特別誇你們把砸凹的頭盔一起帶進紅區，又翻藍籤攔下止痛針——剛剛要不是 {{playerName}} 拉住我，我真的會好心辦壞事！」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_smile",
        rightChar: "c3_nurse_casual",
        activeSide: "left",
        voiceId: "nt08_07",
        text: "老顧端起熱豆漿喝了一大口，嘴角終於回到平常那副冷靜又可靠的弧度。\n「還有剛才出發前那十秒鎖監視器跟安全帶——以後這條寫死在我們車組規矩裡，車輪轉動前只要檯面還有一樣沒鎖，誰都能喊停！」"
      },
      {
        scene: "station_night",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_calm",
        activeSide: "left",
        voiceId: "nt08_08",
        text: "林芝薇捧著熱豆漿暖手，神色忽然略微正經了幾分。\n「對了學長，我們兒科跟急診這陣子收了好幾件夜間住宅通報——現場沒有煙也沒有火，客廳安靜得要命，可小朋友異常沒哭鬧、大人又急著想簽拒送單……下回輪班遇到那種太安靜的門，大家千萬要多看兩眼。」"
      },
      {
        scene: "station_night",
        speaker: "narrator",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "none",
        voiceId: "nt08_09",
        text: "暖黃的車庫頂燈映在水溝邊漸乾的水痕上，四杯熱豆漿冒著柔白熱氣。\n火線外的滾燙背影今晚全數平安接回，明天找石頭學長喝豆漿時，老顧心裡那塊壓了十年的石頭，應該也能輕輕放下了。"
      }
    ]
  },

  {
    id: "nt_09_quiet_breakfast",
    caseId: "case09_quiet_cry",
    volLabel: "第九卷幕間",
    title: "沒動半口的飯糰與那場約定",
    subtitle: "補述公文完畢後的微雨清晨・分隊車庫外簷",
    scene: "station_dawn",
    summary: "清晨微雨中，郝衝替昨晚差點誤踩公文紅線心有餘悸，順勢調侃起林芝薇眼裡總盯著主角看；老顧卻在兒虐案後望著沒動半口的飯糰陷入少見沉默，而車庫外簷下，林芝薇第一次說出當初報名救護志工的另一半心事。",
    speakers: {
      narrator: { name: "分隊夜話", title: "清晨 08:05・微雨分隊車庫" },
      partner: { name: "郝衝", title: "同梯警消 EMT" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      nurse: { name: "林芝薇", title: "轄區急診室護理師（下班深色便服）" }
    },
    steps: [
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt09_01",
        text: "清晨八點零五分，巷口飄著細細的早雨。\n剛送出正式的電子紀錄補述單與院端通知函，郝衝把平板放回充電座，長長吐出一口氣，像剛從鬼門關前繞了一圈回來。"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "partner_shocked",
        rightChar: "c3_nurse_casual",
        activeSide: "left",
        voiceId: "nt09_02",
        text: "郝衝拍著胸口直呼好險：「天啊 {{playerName}}，剛才我食指真的離那個解鎖按鈕只差兩公分欸！還好你一把按住我，不然我好心補資料結果先幫自己領一張一年到七年的門票……」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "partner_eager",
        rightChar: "c3_nurse_casual",
        activeSide: "right",
        voiceId: "nt09_03",
        text: "剛下班、換回深色日常便服外套的林芝薇輕笑著把溫豆漿放上桌：「醫院病歷也一樣呀，簽完章就不能亂抹。對了，小弟弟血壓跟呼吸都穩下來了，社工跟兒科已經接手妥善安置，媽媽剛才還託我跟你們說一聲謝謝。」"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "partner_eager",
        rightChar: "c3_nurse_casual",
        activeSide: "left",
        voiceId: "nt09_04",
        text: "郝衝一聽精神立刻來了，故意朝你擠眉弄眼笑虧：「欸欸欸，芝薇妳每次下大夜明明累得要命，還專程繞去巷口買熱豆漿來分隊報平安——話說我怎麼看妳眼睛從進門到現在，幾乎都只盯著某個木頭學長看啊？{{playerName}} 你再不接球，下次排休我可要搶先約芝薇去吃蛋餅囉！」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "partner_eager",
        rightChar: "c3_nurse_casual",
        activeSide: "right",
        voiceId: "nt09_05",
        text: "林芝薇耳根微微一紅，輕輕拍了下郝衝手背：「你少在那邊起鬨啦！我明明也有帶你的份好不好！」\n坐在一旁的老顧聽見兩人鬥嘴，嘴角短暫扯起一抹長輩般的淡笑，卻在幾秒後又收斂回去——你這才發現，老顧面前那顆巷口豆漿店的飯糰已經涼了，塑膠袋連撕都沒撕開。"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt09_06",
        text: "老顧像是沒胃口般把飯糰袋子推到桌邊，起身拍拍郝衝：「郝衝，進值班室幫我把這份補述公文副件歸檔，順便核一下昨晚高剛留的兒少通報流水號。」\n郝衝識趣朝你比了個加油嘴型，跟著老顧進了辦公室，把微雨安靜的車庫外簷留給你們兩人。"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt09_07",
        text: "屋簷滴著細細的雨聲。林芝薇雙手捧著紙杯，語氣少了剛才被起鬨的慌張，多了幾分難得的認真與輕柔。\n「……其實郝衝剛剛也沒全亂講啦。上次寒流那趟一氧化碳案後我說排休要來分隊報救護志工，一半是真的想把院前安全學紮實；另一半……是覺得只要站在 {{playerName}} 學長旁邊，不管現場多亂，心都會莫名安定下來。」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt09_08",
        text: "她側頭望著你，眼角帶著雨後晨光的笑意：「每次見面不是在雨夜車道、急診負壓室，就是像昨晚那種讓人心揪起來的案子……學長，這波大夜輪班撐完以後，你願意嗎？」"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "none",
        voiceId: "nt09_c1",
        prompt: "雨聲輕輕落在車庫鐵門外，看著眼前等著你回應的林芝薇，你決定怎麼回答——",
        choices: [
          {
            label: "「一言為定。等這波大夜輪完，排休一起去吃一頓不會被 119 警鈴打斷的早餐。」",
            storyChoice: { key: "zhiweiBond", value: "breakfast_promise" },
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt09_08a1",
                text: "林芝薇眼睛瞬間亮了起來，嘴角藏不住笑意點點頭：「說好了喔，不能臨時又拿點班表放我鴿子！到時候不准再吃冷掉的飯糰，我要坐下來好好吃一份熱騰騰的蛋餅跟豆漿。」"
              },
              {
                scene: "station_dawn",
                speaker: "narrator",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "none",
                voiceId: "nt09_08a2",
                text: "從最初那個雨夜路口那杯熱豆漿算起，繞了這麼多趟警鳴與風雨，有些話終於不必再藏在交班紀錄背後了。"
              }
            ]
          },
          {
            label: "「有妳在院端跟冷區一起守防線，對我跟全隊來說比什麼都踏實——下次換我請整組吃早餐。」",
            storyChoice: { key: "zhiweiBond", value: "comrade" },
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                voiceId: "nt09_08b1",
                text: "林芝薇溫柔一笑，爽快端起豆漿跟你輕輕碰杯：「好呀！那我可要帶上郝衝、老顧跟石頭學長一起吃垮學長！不管院內還是院外，我們這條安全防線都要一直並肩守下去。」"
              },
              {
                scene: "station_dawn",
                speaker: "narrator",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "none",
                voiceId: "nt09_08b2",
                text: "紙杯輕碰的微響散在晨雨裡——並肩走過急診與街頭的這份信任，早已比任何口號都更牢靠。"
              }
            ]
          }
        ]
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_serious",
        rightChar: "c3_nurse_casual",
        activeSide: "left",
        voiceId: "nt09_09",
        text: "送林芝薇撐傘走進細雨後，你轉頭望向值班室玻璃窗——原本以為上一趟火場說出十年前的往事後老顧已經放下，但昨晚那張安靜到沒哭聲的小臉，顯然又把更深一層的舊傷勾了出來。\n窗內，老顧正獨自盯著那顆冷掉未拆的飯糰出神，手邊大夜班排班表上，明天凌晨還緊接著下一輪跨夜勤務……"
      }
    ]
  },
  {
    id: "nt_10_dawn_promise",
    caseId: "case10_before_dawn",
    volLabel: "第十卷幕間",
    title: "破曉的豆漿與不缺席的約定",
    subtitle: "清晨 06:00・老顧與石頭學長面對面和解，以及那頓終於兌現的早餐",
    scene: "station_dawn",
    summary: "破曉朝陽鋪滿分隊車庫，老顧預約完保密心理諮商後與石頭學長十年來首度舉杯釋懷；郝衝拍胸脯誓言承接安全底線，而舊銀哨與大夜後的早餐約定也在晨光中溫暖兌現。",
    speakers: {
      narrator: { name: "分隊夜話", title: "破曉車庫・十卷終章幕間" },
      senior: { name: "顧安泉（老顧）", title: "資深 EMT-P 帶隊學長" },
      stone: { name: "石守正（石頭學長）", title: "帶傷退休老前輩" },
      partner: { name: "郝衝", title: "同梯警消 EMT" },
      nurse: { name: "林芝薇", title: "急診護理師／救護志工（下班便服）" }
    },
    steps: [
      {
        scene: "c10_end_dawn_soymilk",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt10_01",
        text: "清晨六點整，金橘色的朝陽完全鋪滿敞開鐵捲門的分隊車庫。\n值班桌中央冒著白煙的，是石頭學長從巷口二十四小時豆漿店提來的六杯熱豆漿跟熱騰騰的飯糰；一旁靜靜躺著那本翻皺邊角的四色隨身手冊，和那只掛繩微舊的銀哨。"
      },
      {
        scene: "c10_end_dawn_soymilk",
        speaker: "stone",
        leftChar: "c5_stone_warm",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt10_02",
        text: "石頭學長用單拐輕輕點了兩下地磚，嘴上還是那副欠揍語氣，眼底卻全是藏不住的驕傲：「顧安泉，你剛剛預約完保密心理諮商還挺俐落的嘛——早說過求助不是軟弱，拖了十年才肯承認自己也會累，真是跟石頭一樣硬！」"
      },
      {
        scene: "c10_end_dawn_soymilk",
        speaker: "senior",
        leftChar: "c5_stone_warm",
        rightChar: "senior_smile",
        activeSide: "right",
        voiceId: "nt10_03",
        text: "老顧難得沒回嘴，笑著端起熱豆漿朝石頭學長輕碰了一下杯緣：「……對不起，學長。這十年我一直以為不准喊累、不准出錯，才對得起你當年推開我那一下，也才對得起以前沒回來的弟兄。今天才懂，能讓後輩接住自己，這支隊伍才算真的站穩了。」"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "partner_eager",
        rightChar: "senior_smile",
        activeSide: "left",
        voiceId: "nt10_04",
        text: "郝衝用力吸了口熱豆漿，拍拍胸口眼神亮得像清晨陽光：「老顧、石頭學長，你們放心啦！以後新進來的學弟，我跟 {{playerName}} 負責帶他們背『不要只打勾，要真的測過』——輪到我開車的時候，我一定也逐段停煞絕不亂衝！」"
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c5_stone_warm",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt10_05",
        text: "石頭學長哈哈大笑，指了指桌上那只銀哨看向你：「聽到沒 {{playerName}}？這傢伙以前踩油門比誰都急，現在連逐段停煞都會自己背了！那只舊銀哨留在你跟這張值班桌旁，以後換你們吹響提醒大家——勇猛是一時的，全部弟兄平安回家才是全部！」"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_smile",
        rightChar: "c5_stone_warm",
        activeSide: "none",
        voiceId: "nt10_c1",
        prompt: "晨光照在桌上那只舊銀哨與熱豆漿上，看著身旁笑成一團的夥伴們，你想說一句——",
        choices: [
          {
            label: "「這只銀哨跟這張桌子我們接住了——以後不管再晚出勤，一個人都不能少。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "c5_stone_warm",
                activeSide: "left",
                voiceId: "nt10_06a1",
                text: "老顧笑著把四色手冊輕推到你手邊：「有你這句話，我明天排休終於能安心關掉群組通知睡個好覺了。」"
              }
            ]
          },
          {
            label: "「老顧記得下禮拜諮商完要來報平安——我們隨時都在，飯糰永遠留你一份。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "c5_stone_warm",
                activeSide: "left",
                voiceId: "nt10_06b1",
                text: "老顧眼眶微暖卻爽快點頭：「一言為定！下禮拜我買整桌熱豆漿回來請你們，誰都不准缺席！」"
              }
            ]
          }
        ]
      },
      {
        whenStoryChoice: { key: "zhiweiBond", equals: "breakfast_promise" },
        scene: "epilogue_zhiwei_breakfast",
        musicTrack: "finale_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        voiceId: "nt10_07a",
        text: "——隔日排休清晨，巷口那間沒有警鳴也沒無線電的傳統早餐店窗邊。\n換回深色日常便服外套的林芝薇把剛煎好冒著熱氣的蛋餅推向你，笑眼彎成月牙：「抓到了喔 {{playerName}} 學長——這波大夜真的全數平安撐完了！今天手機翻面扣著，不准看班表、不准吃冷飯糰，我們好好把這頓早餐吃完吧！」"
      },
      {
        whenStoryChoice: { key: "zhiweiBond", equals: "breakfast_promise" },
        scene: "epilogue_zhiwei_breakfast",
        musicTrack: "finale_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt10_08a2",
        text: "窗外晨風清朗，桌上兩杯溫熱豆漿與熱騰騰的蛋餅沒有被任何警鈴打斷——繞過無數雨夜與火線，能好好坐在彼此對面吃一頓安穩早餐，就是「活著返隊」最溫柔的答案。"
      },
      {
        whenStoryChoice: { key: "zhiweiBond", notEquals: "breakfast_promise" },
        scene: "station_dawn",
        musicTrack: "finale_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "partner_eager",
        activeSide: "left",
        voiceId: "nt10_07b",
        text: "剛換下志工反光背心、身穿深色日常便服外套的林芝薇笑著端起熱豆漿朝眾人舉杯：「這波大夜全數安全下莊啦！{{playerName}} 學長別忘了上次說好要請全組吃早餐喔——老顧、石頭學長、郝衝，還得拉上剛收隊的高剛，今天誰都不准先溜！」"
      },
      {
        whenStoryChoice: { key: "zhiweiBond", notEquals: "breakfast_promise" },
        scene: "station_dawn",
        musicTrack: "finale_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt10_08b2",
        text: "六只素面紙杯在晨光裡輕輕碰響——不管急診還是街頭、暖區還是冷區，這條用彼此生命與信任築起來的安全防線，永遠少不了任何一個人。"
      },
      {
        scene: "station_dawn",
        musicTrack: "finale_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        voiceId: "nt10_09",
        text: "清晨的陽光照亮擦得發亮的紅色車身。從第一次踏上深夜四樓的菜鳥，到此刻能穩穩拉住學長、接住同袍的支柱——你低頭喝下最後一口溫熱豆漿，在心裡默念那句永遠不變的約定：\nAll Buddies Come Back Home！全部弟兄，平安回家。"
      }
    ]
  }
];
