(() => {
  const cards = [
    // Calm
    {
      id:'shore', topic:'wellbeing', mood:'calm',
      'zh-Hant':['岸邊一刻','潮水把腳印帶走，\n沙灘還能接住下一步。','今天如果被一件事打亂，先讓那件事停在那裡。你還可以自己決定下一步的大小。','花兩分鐘，把腳踩穩、肩膀放下。寫一句「接下來我只需要＿＿」。'],
      en:['A Moment on the Shore','The tide takes the footprints.\nThe shore can still hold your next step.','If one thing threw off your day, let it sit for a moment. You still get to choose the size of your next step.','Take two minutes. Set your feet on the ground, relax your shoulders, and finish this sentence: “For now, I only need to ___.”']
    },
    {
      id:'cup', topic:'wellbeing', mood:'calm',
      'zh-Hant':['杯中留白','茶倒到七分滿，\n端著走，才不怕灑。','有些事能撐得久，是因為你留了一點空間給自己。今天可以從減少一件事開始。','花三分鐘看待辦清單。圈出一件能晚點做的事，把它移到明天或另一個合適的時間。'],
      en:['Room in the Cup','Leave a little room above the tea.\nThen you can carry it without spilling.','Some things are easier to sustain when you leave yourself room. Today, begin by making one thing smaller.','Spend three minutes on your to-do list. Move one task that can safely wait to tomorrow or another suitable time.']
    },
    {
      id:'bench', topic:'wellbeing', mood:'calm',
      'zh-Hant':['雨棚下','雨棚借你半步乾地，\n坐一會，路還在。','停一下可以讓你分清楚，眼前的難處來自事情本身，還是你已經太累。','用兩分鐘寫下「現在最消耗我的是＿＿」。再想一件今天可以請人分擔的小事。'],
      en:['Under the Awning','The awning makes a small dry place.\nSit for a while. The road will still be there.','A pause may help you tell what is difficult about the situation and what feels harder because you are tired.','Take two minutes to write, “What is wearing me out most right now is ___.” Think of one small thing you could ask someone to help with.']
    },
    {
      id:'unfold', topic:'general', mood:'calm',
      'zh-Hant':['攤開一角','摺了太久的紙，\n先攤開一角，就看見一行字。','事情混在一起時，能看清其中一部分，就已經有地方可以著手。','拿張紙，花三分鐘寫下這件事裡「我知道的」和「我還在猜的」，各寫一項。'],
      en:['Unfold One Corner','A page folded for too long\nreveals a line when you open one corner.','When everything feels tangled, seeing one piece clearly gives you somewhere to start.','Take three minutes to write one thing you know about the situation and one thing you are still guessing.']
    },
    {
      id:'pocket', topic:'general', mood:'calm',
      'zh-Hant':['留一盞燈','屋裡只留一盞燈，\n也照得見桌上的手。','你可以先把注意力放在眼前，挑一個自己能掌握的小範圍。','選一個伸手可及的小角落，整理兩分鐘。時間到就停，留意它和剛才有哪一點不同。'],
      en:['Leave One Light On','One lamp is enough\nto see your hands on the table.','You can give your attention to a small part of the situation that is within reach.','Choose one small area within reach and tidy it for two minutes. Stop when time is up and notice one thing that changed.']
    },
    {
      id:'thread', topic:'general', mood:'calm',
      'zh-Hant':['一條線頭','結還盤著，\n手裡已摸到一條線頭。','想一次解開所有困難容易讓人疲憊。先找出哪一件事最值得今天處理。','花五分鐘把心事寫成一句問句。讀一遍，畫線標出你最想先釐清的那幾個字。'],
      en:['One Loose Thread','The knot is still there.\nYour fingers have found one loose end.','Trying to untangle everything at once can wear you out. Find the part most worth your attention today.','Spend five minutes turning the worry into a single question. Underline the words you most want to clarify.']
    },
    // Action
    {
      id:'door', topic:'work', mood:'action',
      'zh-Hant':['門縫有光','門還沒開，光先從縫裡進來。\n今晚先看清，自己想走向哪裡。','猶豫的時候，可以先分清哪些事已經不合適，以及你想給自己多一點什麼。','在便條上各寫一項「我想離開什麼」和「我想走向什麼」。花五分鐘，今天先寫就好。'],
      en:['Light Under the Door','The door is still closed. Light slips through first.\nTonight, look at where you might want to go.','When you feel torn, name what no longer works and what you would like more of.','Spend five minutes writing one item under “What I want to leave” and one under “What I want to move toward.” Leave the decision for another time.']
    },
    {
      id:'bridge', topic:'love', mood:'action',
      'zh-Hant':['橋先搭一端','橋可以先搭一端，\n話也可以先有一個開頭。','你能決定怎麼開口，對方也有回應的空間。一句真心話就是夠小的起點。','花三分鐘寫一則草稿：「這幾天我的感覺是＿＿。你方便時，我想聊聊。」先存著，何時送出由你決定。'],
      en:['Start at One End of the Bridge','A bridge can begin at one bank.\nA conversation can begin with one sentence.','You can choose how to begin and give the other person room to respond. One honest sentence is enough for now.','Take three minutes to draft: “I’ve been feeling ___. When you have time, I’d like to talk.” Save it and decide later whether to send it.']
    },
    {
      id:'page', topic:'work', mood:'action',
      'zh-Hant':['還有半頁','紅筆只圈住一題。\n翻過去，還有半頁是空白。','一次做得不順，至少讓你看清了一個可以練的地方。這就是下一頁的開頭。','挑一個做錯或卡住的地方，花五分鐘找出第一個不懂的步驟。把它寫下來就好。'],
      en:['Half a Page Left','The red pen circles one answer.\nTurn the page. There is still room to write.','One setback can show you exactly where you could practice. Start the next page there.','Pick one mistake or point where you got stuck. Spend five minutes finding the first step you did not understand and write it down.']
    },
    {
      id:'corner', topic:'general', mood:'action',
      'zh-Hant':['起一個角','風掀起地圖的一角，\n剛好露出腳下這條街。','你可以先弄清離你最近的一步。走到那裡之後，再決定要不要換方向。','設五分鐘計時，查一個你一直沒確認的資訊。結束時寫一句「我現在知道＿＿」。'],
      en:['A Corner of the Map','The wind lifts a corner of the map\nand reveals the street beneath your feet.','Start by learning what is closest to you. Once you reach it, you can decide whether to change course.','Set a five-minute timer and check one detail you have kept putting off. Finish with, “Now I know ___.”']
    },
    {
      id:'first-mark', topic:'work', mood:'action',
      'zh-Hant':['第一筆','筆尖沾了墨，\n先在紙邊試一筆。','可以先做一次很小的試驗，看看真實的感覺。你要不要繼續，試完再決定。','挑一件想做但卡住的小事。花兩分鐘做它最小的版本，例如開一個檔案並寫一行。'],
      en:['The First Mark','The brush has ink.\nTry one stroke at the edge of the page.','A tiny trial can tell you how it actually feels. Decide whether to continue after you have tried it.','Pick something you have been stuck on. Spend two minutes doing the smallest version, such as opening a file and writing one line.']
    },
    {
      id:'basket', topic:'general', mood:'action',
      'zh-Hant':['提一個籃子','攤上選擇太多，\n今天手裡只提一個籃子。','進展可以很小，也可以很清楚。先選一件值得今天花力氣的事。','花三分鐘寫兩件想做的事，圈出更容易開始的一件。替它留一個五分鐘的時段。'],
      en:['One Basket','The market is full of choices.\nToday you are carrying one basket.','Progress can be small and clear. Choose one thing worth spending your energy on today.','Take three minutes to list two things you want to do. Circle the easier one to start and give it five minutes on your calendar.']
    },
    // Perspective
    {
      id:'window', topic:'general', mood:'perspective',
      'zh-Hant':['換扇窗','從這扇窗只見一堵牆，\n隔壁窗還看得見一棵樹。','同一件事可以有兩個解釋。多看一種可能，會多一種可以採取的做法。','花五分鐘寫下你目前對這件事的解讀，再寫一句「也有可能是＿＿」。兩句都先保留。'],
      en:['Another Window','This window shows a wall.\nThe one next door looks onto a tree.','The same situation can have more than one explanation. A second possibility can open up another response.','Spend five minutes writing your current explanation. Then add, “It might also be that ___.” Keep both for now.']
    },
    {
      id:'shadow', topic:'wellbeing', mood:'perspective',
      'zh-Hant':['影子換邊','下午的影子拖得很長，\n走過轉角，它就換了方向。','距離會影響你看見什麼。想像這件事發生在朋友身上，看看你會對他說什麼。','花三分鐘，寫一句你會對朋友說的話。再把稱呼換成自己的名字，讀一遍。'],
      en:['When the Shadow Turns','The afternoon shadow stretches long.\nTurn the corner and it points another way.','Distance changes what you can see. Imagine a friend faced the same situation. What would you say to them?','Take three minutes to write one sentence you would say to that friend. Substitute your own name and read it once.']
    },
    {
      id:'drawer', topic:'general', mood:'perspective',
      'zh-Hant':['沒找這一格','櫃子還有一格沒拉開，\n你找的東西也許有第二個位置。','如果兩個選項都卡住，試找一個暫時的做法。它能給你更多時間或資訊。','花五分鐘寫下目前的兩個選項，再加一個折衷版本，例如先詢問、試一週或延後決定。'],
      en:['The Unopened Drawer','One drawer has yet to be opened.\nWhat you need may have a second place.','If both obvious options feel stuck, consider a temporary third one that buys time or information.','Spend five minutes listing your two options. Add a middle path, such as asking a question, trying something for a week, or deciding later.']
    },
    {
      id:'footprints', topic:'work', mood:'perspective',
      'zh-Hant':['回頭看一眼','只顧著看坡頂，\n差點忘了腳下已有幾個腳印。','有些進展很小，正在忙的人很難看見。回頭看一眼，可能會找回一個自己做得到的辦法。','用三分鐘寫下最近一週已經做過的一步。圈出其中最容易再做一次的部分。'],
      en:['Look Back Once','With your eyes on the hilltop,\nyou almost miss the footprints below.','Small progress is easy to miss while you are busy. Looking back may remind you of something you can already do.','Take three minutes to note one step you took this week. Circle the part that would be easiest to repeat.']
    },
    {
      id:'translation', topic:'general', mood:'perspective',
      'zh-Hant':['把問句換一面','寫滿的紙翻過來，\n背面還能再問一次。','如果原來的問題只容得下「成功」或「失敗」，換個問法，看看還能選什麼。','花五分鐘把「我做不做得到？」改寫成「什麼會讓這件事比較容易開始？」寫下一個答案。'],
      en:['Turn the Question Over','Turn over the crowded page.\nThere is room on the back to ask again.','If your first question only allows success or failure, change the wording and see what other choices appear.','Spend five minutes changing “Can I do this?” to “What would make this a little easier to start?” Write one answer.']
    },
    {
      id:'seed', topic:'general', mood:'perspective',
      'zh-Hant':['只埋一粒種子','今天只埋下一粒種子，\n卻給明天留了一小塊地。','一件小事不必立刻有結果。它也可以只是替未來的自己，多留一個選項。','花五分鐘做一件未來可能用得到的事。存下一則資訊、寫一個問題，或找一個可以請教的人。'],
      en:['One Seed','Plant a single seed today\nand leave a little ground for tomorrow.','A small effort need not pay off right away. It can give your future self one more option.','Spend five minutes doing something you might use later. Save one useful detail, write one question, or identify one person you could ask.']
    }
  ];

  globalThis.fortuneCards=cards;
})();
