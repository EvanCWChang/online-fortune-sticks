(() => {const cards=[
 ['雨歇','小雨初收遠岫明\n且循石徑聽溪聲','局勢漸漸明朗時，可以先走一小段，沿路看見的新線索會幫你調整方向。'],
 ['舟待潮','渡口晨光照繫舟\n潮來自有一篙柔','等待時可以做一點準備，也可以先定好回頭檢視的日子。'],
 ['竹影','竹影移牆午後長\n開窗一寸納微涼','當原來的做法讓你卡住，可以換一個小角度試試。'],
 ['燈下','燈前展紙問來程\n先寫今宵一件能','把遠處的問題收回到手邊，找一件今天能完成的小事。'],
 ['山徑','山徑分岔各生苔\n行到回頭見路開','每條路都有代價。想想哪一種代價是你現在願意承擔的。'],
 ['新芽','舊籬斜倚春泥暖\n一點新芽向日開','留意最近已經出現的小變化，看看有哪些值得繼續投入。']
];
const steps={
 '整體方向':'寫下一件你能掌握的事，今天留十分鐘試做。',
 '感情':'先寫下你想讓對方理解的一件事，再想想適合開口的時機。',
 '工作與學業':'列出目前最需要釐清的一個問題，找一位了解情況的人請教。',
 '人際關係':'想一句你能平靜說出的話，描述你觀察到的事和你的需求。',
 '財務':'挑三筆最近的支出，記下金額與用途，再看看哪個分類需要釐清。',
 '身心':'找出今天一段可以休息的時間，先把一件能延後的事移開。'
};
const days = [
  ['霧藍', '東方', '整理桌面的一角'],
  ['茶綠', '南方', '寫下一件今天完成的小事'],
  ['杏橘', '西方', '找個安靜的地方伸展一下'],
  ['丁香紫', '北方', '把一件待辦拆成兩步'],
  ['米白', '東南方', '把想說的一句話先寫成草稿'],
  ['磚紅', '西北方', '傳一句真誠的問候'],
  ['墨青', '東北方', '關掉一個用不到的通知']
];
const topicIds=['general','love','work','people','finance','wellbeing'];
const zhTopics=Object.fromEntries(topicIds.map((id,index)=>[id,Object.keys(steps)[index]]));
const zh={
 brand:'心誠解籤亭',language:'語言',title:'心誠解籤亭 Xin Qian｜線上抽籤、求籤與解籤',
 hero:'心有一問，抽一支籤。',intro:'把此刻的心事放在這裡。借一首籤詩，想想接下來能做的一件事。',
 formTitle:'寫下你的心事',topicLabel:'想問哪一方面？',questionLabel:'你的問題（選填）',
 placeholder:'例如：我該怎麼面對最近工作上的變動？',limit:'最多 500 字',excess:n=>'心事超出 '+n+' 字，請縮短至 500 字以內。',
 draw:'抽一支籤',copy:'複製 AI 解籤提示詞',back:'回到心事',
 footer:'原創籤詩・可將提示詞貼到常用的 AI，請它針對你的問題解籤。',
 choose:'今天想先問哪一件？',chooseBody:'選一件心事，就能為這件事抽籤。',
 confirm:'先確認你現在的狀況',confirmBody:'想先確認，你現在有傷害自己的念頭嗎？',
 yes:'有，或我不確定',no:'沒有，繼續抽籤',care:'先照顧此刻的你',
 support:'你不用一個人承受這些感受。請現在找一位信任的人陪你。如果你可能立刻傷害自己，請聯絡當地緊急服務，或請身邊的人陪你到急診。',
 medication:'你提到了用藥的疑問。請先向開藥的醫師或藥師確認，再決定如何調整。',
 copied:'已複製。貼到你常用的 AI 即可解籤。',manual:'請手動複製下方提示詞。',
 topics:zhTopics,cards,days,
 step:(topic,action)=>topic+'｜'+action,
 daily:([color,direction,action])=>'今日開運｜'+color+'・'+direction+'・宜'+action+'・忌把行程塞滿',
 action:id=>steps[zhTopics[id]],
 prompt:(topic,question,name,poem)=>['請用繁體中文，根據以下原創籤詩和我的心事，提供一段溫和、具體的反思及一個小行動。把籤詩當作反思素材，避免預測結果或替我做決定。','主題：'+topic,'問題：'+(question||'我想探索這個主題，沒有特定問題。'),'籤名：'+name,poem].join('\n')
};
const enActions={
 general:'Write down one thing you can influence and spend ten minutes on it today.',
 love:'Write one sentence you would like the other person to understand. Consider when you might feel ready to share it.',
 work:'Write down one question you need to clarify and ask someone who knows the situation.',
 people:'Draft one calm sentence about what you noticed and what you need.',
 finance:'Pick three recent purchases and write down what each cost and why you made it.',
 wellbeing:'Set aside a short break today by moving one task that can wait.'
};
const en={
 brand:'Xin Qian',language:'Language',title:'Xin Qian | Online Fortune Sticks',
 hero:'What’s on your mind?',intro:'Draw an original fortune poem and find one small step you can take.',
 formTitle:'Share what’s on your mind',topicLabel:'What would you like to ask about?',questionLabel:'Your question (optional)',
 placeholder:'For example: How can I handle a change at work?',limit:'Up to 500 characters',
 excess:n=>'Your question is '+n+' '+(n===1?'character':'characters')+' over the 500-character limit.',
 draw:'Draw a fortune slip',copy:'Copy AI interpretation prompt',back:'Back to your question',
 footer:'Original fortune poems. You can copy a prompt to explore your reading in an AI service of your choice.',
 choose:'What would you like to ask about first?',chooseBody:'Choose one question to draw a slip for it.',
 confirm:'Let’s check how you’re doing',confirmBody:'Are you thinking about hurting yourself right now?',
 yes:'Yes, or I’m unsure',no:'No, continue drawing',care:'Take a moment to look after yourself',
 support:'You don’t have to face this alone. Reach out to someone you trust and ask them to stay with you. If you might hurt yourself soon, contact local emergency services or ask someone to take you to an emergency department.',
 medication:'You mentioned changing your medication. Check with your prescriber or pharmacist before making a change.',
 copied:'Copied. Paste the prompt into the AI service you use.',manual:'Copy the prompt below manually.',
 topics:{general:'General guidance',love:'Love',work:'Work and study',people:'Relationships',finance:'Finances',wellbeing:'Wellbeing'},
 cards:[
  ['After the Rain','The drizzle lifts and distant hills grow clear.\nFollow the stone path and listen to the stream.','As things become clearer, try a small step. What you learn along the way can help you adjust.'],
  ['Waiting for the Tide','Morning light falls on a boat tied at the dock.\nWhen the tide comes in, a gentle push will do.','Use the waiting time to prepare. Pick a day to check in and decide what comes next.'],
  ['Bamboo Shadows','Bamboo shadows stretch across the afternoon wall.\nOpen the window a little and let the cool air in.','If your usual approach has left you stuck, try looking at the situation from one new angle.'],
  ['By Lamplight','By lamplight, unfold a page and ask what lies ahead.\nFirst write down one thing you can do tonight.','Bring a distant problem closer by choosing one thing you can finish today.'],
  ['The Mountain Path','At the fork, moss grows on both paths.\nWalk on a little, then look back and see the way open.','Every route asks something of you. Consider which trade-off you are willing to accept right now.'],
  ['New Growth','Spring warms the soil beside the old leaning fence.\nA small green shoot opens toward the sun.','Notice a small change that has already begun and consider what is worth tending.']
 ],
 days:[
  ['Mist blue','East','clear a corner of your desk'],['Tea green','South','write down one thing you finished today'],
  ['Apricot','West','find a quiet spot and stretch'],['Lilac','North','split one task into two steps'],
  ['Ivory','Southeast','draft something you’ve been meaning to say'],['Brick red','Northwest','send someone a sincere hello'],
  ['Deep teal','Northeast','turn off one notification you don’t need']
 ],
 action:id=>enActions[id],
 step:(topic,action)=>topic+' · '+action,
 daily:([color,direction,action])=>'Today’s fortune · '+color+' · '+direction+' · Try to '+action+' · Leave room in your schedule.',
 prompt:(topic,question,name,poem)=>['Reply in English. Use the following original fortune poem and my question to suggest a grounded reflection and one small action I can choose to take. Avoid predicting outcomes or making decisions on my behalf.','Topic: '+topic,'Question: '+(question||'I would like to explore this topic without a specific question.'),'Slip: '+name,poem].join('\n')
};
globalThis.fortuneTranslations={'zh-Hant':zh,en};
})();
