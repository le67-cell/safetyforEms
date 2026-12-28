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
    summary: "凌晨三點十分回到分隊，桌上還留著出勤前只咬了幾口的飯糰與微溫熱豆漿。老顧第一次提起自己心裡一直沒忘的那位學長。",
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
        text: "凌晨三點十分，救護車倒回分隊車庫。\n鐵捲門喀啦一聲拉下，把外頭的巷口和警笛都關在門外。"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: null,
        rightChar: null,
        activeSide: "none",
        text: "值班桌上還擺著出勤前從巷口二十四小時豆漿店買回來的宵夜——半顆還沒咬完的飯糰、一杯只剩微溫的熱豆漿。\n你伸手想插吸管，才發現指尖還在微微發抖。"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        text: "「欸，剛才四樓那個門後面超刺激的吧？還好我們有等高剛先上去，不然我差點就衝了。」\n「……喂，你手在抖喔？豆漿都快涼了啦，趁還有點熱快喝。」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "老顧安靜看著桌上的飯糰跟豆漿，停了兩秒，把自己的那杯熱豆漿推到你面前。\n「剛跑完高風險勤務，腎上腺素還沒退，手抖正常。這杯還燙，先暖暖手，飯糰慢慢吃。」"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "none",
        prompt: "捧著溫熱的紙杯，剛才在樓梯間緊繃的情緒慢慢鬆開。你想跟學長說——",
        choices: [
          {
            label: "「學長，剛剛在樓梯間我其實很怕拖累大家。」",
            replySteps: [
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "senior_smile",
                rightChar: "partner_eager",
                activeSide: "left",
                text: "「會怕才活得久。我剛下分隊那年，第一次碰到持刀案件，回到車庫連鞋帶都解不開，坐在車尾踏板發呆了二十分鐘。」"
              },
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "senior_smile",
                rightChar: "partner_shocked",
                activeSide: "right",
                text: "「真的假的？老顧你也有手軟過喔？你平常看起來像不會怕一樣欸！」"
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
                text: "「家屬急是人之常情，你會難受代表你還有心。但如果我們沒守住防線、倒在樓梯間，最後連能幫他兒子的人都沒了。」"
              },
              {
                scene: "station_dawn",
                speaker: "partner",
                leftChar: "senior_calm",
                rightChar: "partner_eager",
                activeSide: "right",
                text: "郝衝收起笑臉，點點頭：「對啦，慢那兩分鐘被唸幾句，總比少一個弟兄好。」"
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
        text: "老顧伸手把桌上半冷的飯糰塑膠袋輕輕壓平，語氣變得很輕。\n「以前我有個學長，也是像這樣凌晨三點，坐在值班桌旁跟我一人一顆飯糰、一杯熱豆漿，還笑著說下班去補眠。」\n「……結果下一次再見到他，已經是天人永隔了。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_serious",
        rightChar: "partner_shocked",
        activeSide: "none",
        text: "車庫裡安靜了下來，只剩日光燈管細微的電流聲。\n郝衝手上的噴瓶停在半空，一時不知道該接什麼話。"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "老顧抬起頭，拍了拍你的肩膀，恢復平常沉穩的語氣。\n「所以我不在乎你們動作帥不帥、有沒有搶快那三十秒。我要的只有一件事——出勤前吃剩的那半顆飯糰，回來以後，每個人都還能親手把它吃完。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "none",
        text: "你捧著微燙的紙杯，一口口把熱豆漿喝完。\n原來「活著返隊」從來不是牆上的標語，而是凌晨三點，這張桌子旁一個人都不能少。"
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
        text: "交完班回到分隊，你和郝衝正在車庫外沖洗搬運椅的輪軸與固定帶。\n水花濺在雨鞋上，帶著淡淡的漂白水味。"
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "right",
        text: "郝衝邊甩手邊偷揉後腰，嘴硬地唸：「呼，二樓那個轉角有夠窄……老顧剛剛唸我們拉扣帶唸超久，說真的，平常跑那麼多趟也沒幾次真的滑掉吧？」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "老顧剛好拿著點檢板經過，腳步停了半秒。\n「郝衝，把你那句話再講一次，要是給我以前那個學長聽到，你今晚不用睡了，直接去車庫把搬運椅收開五十遍。」"
      },
      {
        scene: "station_night",
        speaker: "partner",
        leftChar: "senior_serious",
        rightChar: "partner_shocked",
        activeSide: "right",
        text: "郝衝縮了縮脖子：「呃……老顧你還有比你更兇的學長喔？」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "老顧靠在救護車門邊，眼神裡帶著敬重和一點藏不住的遺憾。\n「石守正，大家都叫他『石頭』。硬派鐵血，嘴巴壞到出名——我剛下分隊那時候，比你還愛拚，覺得只要衝得夠快、扛得夠重，就是好消防員。」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_serious",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "老顧用指節敲了敲搬運椅的卡榫。\n「那時候石頭學長嘴巴整天罵我：『你這叫救人還是拿命去賭？』可真的遇到最重、最難搬、最危險的現場，他永遠自己擋在最前面扛。」\n「後來他帶著一身舊傷提前退休了——膝蓋跟腰只要一下雨就痛到睡不著。辦退休餐會那天，他喝完最後一口茶，只跟我講了一句話。」"
      },
      {
        type: "choice",
        scene: "station_night",
        speaker: "narrator",
        leftChar: "senior_calm",
        rightChar: "partner_eager",
        activeSide: "none",
        prompt: "聽著老顧罕見提起當年帶自己的老學長，你忍不住問——",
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
                text: "「嘴硬得要命，說退休就不想再管我們死活，結果每次換季變冷，還是會提著兩大袋熱豆漿跟飯糰繞來分隊，順便把裝備櫃挑毛病挑到大家想哭。」"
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
        text: "郝衝默默把剛剛沒擦乾的扣環重新拉緊扣了一次，喀噠一聲。\n「……好啦老顧，我知道了。以後扣環我一定拉到有聲音，腰也不亂硬扛了。」"
      },
      {
        scene: "station_night",
        speaker: "senior",
        leftChar: "senior_smile",
        rightChar: "partner_eager",
        activeSide: "left",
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
    summary: "雨停後的急診車道外，穿著下班深色外套的林芝薇拎著幾杯熱豆漿走出來，第一次敞開心聊起急診室與馬路現場的落差。",
    speakers: {
      narrator: { name: "分隊夜話", title: "雨歇時分・急診救護車道" },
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
        text: "雨勢漸歇，救護車停在急診車道旁，車頂紅藍警燈已經關掉，只剩水窪映著急診室的日光燈。\n你正在把沾滿雨水的交通錐收進側艙，身後傳來輕輕的腳步聲。"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        text: "穿著深色下班便服外套的林芝薇雙手拎著幾杯剛買的熱豆漿走出來，有點不好意思。\n「{{playerName}}學長，你們還沒走太好了！剛經過外面豆漿店想說下雨這麼冷，老顧跟郝衝去洗手了，我先拿熱豆漿給你們暖暖。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "left",
        text: "她接過你遞來的紙巾擦了擦傘上的水，語氣認真下來。\n「其實……我剛才在急診室外面站了五分鐘，有點自責。」\n「在院內值班那麼久，看到流血第一個反應就是衝上去壓住。今天蹲在馬路中間、被你們叫退到白線外那一刻，我才發現自己在急診室的『習慣』，拿到馬路上差點害大家一起出事。」"
      },
      {
        type: "choice",
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: null,
        activeSide: "none",
        prompt: "看著眼前神情認真又有點懊惱的急診護理師，你想對她說——",
        choices: [
          {
            label: "「妳當下願意立刻退到白線外配合，其實已經幫我們省掉很大風險了。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                text: "林芝薇眼睛亮了一下，鬆口氣笑出來：「真的嗎？我還以為你們心裡會想『這個急診護理師怎麼跑出來添亂』……聽到你這樣說，我安心好多。」"
              }
            ]
          },
          {
            label: "「院內救人看秒數，馬路上我們得先確定車子不會撞過來，兩邊本來就不一樣。」",
            replySteps: [
              {
                scene: "c3_er_ambulance_bay",
                speaker: "nurse",
                leftChar: "c3_nurse_casual",
                rightChar: null,
                activeSide: "left",
                text: "林芝薇用力點點頭：「對！以前推床推進急診，我們只看交班跟生命徵象，從沒想過你們在進門之前，要先擋車、擺錐、防爆燃，把整個現場撐住才能把人送進來。」"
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
        text: "她看向救護車敞開的後門，眼神有點好奇。\n「學長，問你一個有點蠢的問題喔——像我這種在醫院上班的護理師，排休的時候，也可以去你們分隊報名救護志工嗎？」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "narrator",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "right",
        text: "遠處老顧跟郝衝剛好走回來。老顧接過林芝薇遞來的熱豆漿，低頭看了一眼杯身，嘴角微微揚起。\n他沒插話，只是溫聲說了一句：「謝謝，這杯很暖。」"
      },
      {
        scene: "c3_er_ambulance_bay",
        speaker: "nurse",
        leftChar: "c3_nurse_casual",
        rightChar: "senior_smile",
        activeSide: "left",
        text: "林芝薇笑得有點靦腆：「沒事，我先隨口問問！下次送病人來急診再見，回去路上小心開車喔，{{playerName}}學長。」"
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
    summary: "林芝薇真的利用排休日完成報名、套上救護志工背心來到分隊報到；老顧退後半步把點檢表交給你，門口卻傳來一陣粗啞又熟悉的大嗓門……",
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
        text: "寒流過後的週六清晨，分隊車庫透進難得的淡金色陽光。\n你剛把氣體偵測器插回充電座，車庫門口就探進一個熟悉的身影——身上套著一件嶄新、還有摺痕的救護志工反光背心。"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "林芝薇有點緊張地抓著背心邊角，朝你小跑過來。\n「{{playerName}}學長早安！我沒開玩笑喔，這禮拜排休我就真的跑完報名手續來報到了——新進救護志工林芝薇，請多指教！」"
      },
      {
        scene: "station_dawn",
        speaker: "partner",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_shocked",
        activeSide: "right",
        text: "郝衝在旁邊擦氧氣鋼瓶，差點把抹布掉地上。\n「哇靠，真的來了！芝薇妳在急診是大姐頭，來這裡叫我們學長我們壓力很大耶！」"
      },
      {
        scene: "station_dawn",
        speaker: "nurse",
        leftChar: "c3_nurse_vest",
        rightChar: "partner_eager",
        activeSide: "left",
        text: "林芝薇笑著搖頭，拿出一本已經貼滿頁籤的小筆記本。\n「才沒有！在急診我懂抽血跟給藥，可在馬路上跟公寓裡，我是徹頭徹尾的菜鳥。上次阿嬤那個一氧化碳案子，我看你們從偵測器、退場到交班整套流程，真的覺得院前安全好深奧。」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "right",
        text: "老顧把車廂點檢表遞到你手上，順手往後退了半步。\n「既然人來了，別只顧著聊天。{{playerName}}，今天巡車跟裝備實測，換你帶芝薇跑一遍。」"
      },
      {
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "none",
        text: "你低頭看著手裡的點檢表，突然想起第一卷那個凌晨——那時候拿著這張表站在你面前的，是老顧。"
      },
      {
        type: "choice",
        scene: "station_dawn",
        speaker: "narrator",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_calm",
        activeSide: "none",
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
                text: "老顧忍不住笑出聲：「欸，盜用我台詞喔？不過這句偷得不錯。」"
              },
              {
                scene: "station_dawn",
                speaker: "nurse",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "left",
                text: "林芝薇立刻低頭刷刷抄進筆記本：「收到！『不要只打勾，要真的測試過』——學長講起來好有氣勢喔！」"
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
                text: "林芝薇眼睛一亮，湊近工作台：「就是上次救了阿嬤全家那台！好，你示範一次我看！」"
              },
              {
                scene: "station_dawn",
                speaker: "senior",
                leftChar: "c3_nurse_vest",
                rightChar: "senior_smile",
                activeSide: "right",
                text: "老顧在旁邊淡淡點頭：「穩紮穩打，像個老手了。」"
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
        text: "你一邊帶林芝薇檢查急救包與氣體偵測器，車庫門口忽然傳來一聲粗啞又中氣十足的嗓門，還伴著手杖輕點地面的叩叩聲。"
      },
      {
        scene: "station_dawn",
        speaker: "stone",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_serious",
        activeSide: "none",
        text: "「顧安泉！這台救護車的點檢表是誰寫的？怎麼還有人把抹布丟在車尾踏板上？！」"
      },
      {
        scene: "station_dawn",
        speaker: "senior",
        leftChar: "c3_nurse_vest",
        rightChar: "senior_smile",
        activeSide: "right",
        text: "老顧立刻挺直背，嘴角卻藏不住笑意，回頭看了你一眼。\n「各位，說曹操曹操到——石頭學長提著熱豆漿來查勤了。{{playerName}}，你第一次帶新人，正好讓老前輩驗收一下。」"
      }
    ]
  }
];
