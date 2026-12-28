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
        text: "你低頭看著手裡的點檢表，突然想起第一卷那個凌晨——那時候拿著這張表站在你面前的，是老顧。"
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
  }
];
