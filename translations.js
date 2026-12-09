(() => {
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
const zhTopics=Object.fromEntries(topicIds.map((id,index)=>[id,['整體方向','感情','工作與學業','人際關係','財務','身心'][index]]));
const zh={
 shareLink:'複製籤卡連結',previewImage:'預覽籤卡圖片',download:'下載 PNG',linkCopied:'已複製籤卡連結。',downloadFailed:'無法產生圖片，仍可複製籤卡連結。',
 brand:'心誠解籤亭',language:'語言',title:'心誠解籤亭 Xin Qian｜線上抽籤、求籤與解籤',
 hero:'心有一問，抽一支籤。',intro:'把此刻的心事放在這裡。借一首籤詩，想想接下來能做的一件事。',
 formTitle:'寫下你的心事',topicLabel:'想問哪一方面？',questionLabel:'你的問題（選填）',
 placeholder:'例如：我該怎麼面對最近工作上的變動？',limit:'最多 500 字',excess:n=>'心事超出 '+n+' 字，請縮短至 500 字以內。',
 mood:'今天需要什麼？',moods:{any:'讓籤給我驚喜',calm:'想安心一下',action:'想開始行動',perspective:'想換個角度'},
 next:'今天能做的一步',luck:'今日開運三寶',save:'留作我的下一步',saved:'已保存在此瀏覽器。',saveUnavailable:'這個瀏覽器無法保存下一步。',
 resume:'查看我留下的下一步',again:'再抽一支',reading:'籤意',
 draw:'抽一支籤',copy:'複製 AI 解籤提示詞',back:'回到心事',
 footer:'原創籤詩・可將提示詞貼到常用的 AI，請它針對你的問題解籤。',
 choose:'今天想先問哪一件？',chooseBody:'選一件心事，就能為這件事抽籤。',
 confirm:'先確認你現在的狀況',confirmBody:'想先確認，你現在有傷害自己的念頭嗎？',
 yes:'有，或我不確定',no:'沒有，繼續抽籤',care:'先照顧此刻的你',
 support:'你不用一個人承受這些感受。請現在找一位信任的人陪你。如果你可能立刻傷害自己，請聯絡當地緊急服務，或請身邊的人陪你到急診。',
 medication:'你提到了用藥的疑問。請先向開藥的醫師或藥師確認，再決定如何調整。',
 copied:'已複製。貼到你常用的 AI 即可解籤。',manual:'請手動複製下方提示詞。',
 topics:{all:"不限主題",...zhTopics},days,
 daily:([color,direction,action])=>'今日開運｜'+color+'・'+direction+'・宜'+action+'・忌把行程塞滿',
 prompt:(topic,question,name,poem)=>['請用繁體中文，根據以下原創籤詩和我的心事，提供一段溫和、具體的反思及一個小行動。把籤詩當作反思素材，避免預測結果或替我做決定。','主題：'+topic,'問題：'+(question||'我想探索這個主題，沒有特定問題。'),'籤名：'+name,poem].join('\n')
};
const en={
 shareLink:'Copy slip link',previewImage:'Preview slip image',download:'Download PNG',linkCopied:'Slip link copied.',downloadFailed:'Could not create the image. You can still copy the slip link.',
 brand:'Xin Qian',language:'Language',title:'Xin Qian | Online Fortune Sticks',
 hero:'What’s on your mind?',intro:'Draw an original fortune poem and find one small step you can take.',
 formTitle:'Share what’s on your mind',topicLabel:'What would you like to ask about?',questionLabel:'Your question (optional)',
 placeholder:'For example: How can I handle a change at work?',limit:'Up to 500 characters',
 excess:n=>'Your question is '+n+' '+(n===1?'character':'characters')+' over the 500-character limit.',
 mood:'What do you need today?',moods:{any:'Surprise me',calm:'A moment of calm',action:'A little momentum',perspective:'A fresh perspective'},
 next:'One thing you can do today',luck:'Today’s fortune hints',save:'Save as my next step',saved:'Saved in this browser.',saveUnavailable:'This browser couldn’t save your next step.',
 resume:'View my saved next step',again:'Draw another slip',reading:'Reflection',
 draw:'Draw a fortune slip',copy:'Copy AI interpretation prompt',back:'Back to your question',
 footer:'Original fortune poems. You can copy a prompt to explore your reading in an AI service of your choice.',
 choose:'What would you like to ask about first?',chooseBody:'Choose one question to draw a slip for it.',
 confirm:'Let’s check how you’re doing',confirmBody:'Are you thinking about hurting yourself right now?',
 yes:'Yes, or I’m unsure',no:'No, continue drawing',care:'Take a moment to look after yourself',
 support:'You don’t have to face this alone. Reach out to someone you trust and ask them to stay with you. If you might hurt yourself soon, contact local emergency services or ask someone to take you to an emergency department.',
 medication:'You mentioned changing your medication. Check with your prescriber or pharmacist before making a change.',
 copied:'Copied. Paste the prompt into the AI service you use.',manual:'Copy the prompt below manually.',
 topics:{all:'Any topic',general:'General guidance',love:'Love',work:'Work and study',people:'Relationships',finance:'Finances',wellbeing:'Wellbeing'},
 days:[
  ['Mist blue','East','clear a corner of your desk'],['Tea green','South','write down one thing you finished today'],
  ['Apricot','West','find a quiet spot and stretch'],['Lilac','North','split one task into two steps'],
  ['Ivory','Southeast','draft something you’ve been meaning to say'],['Brick red','Northwest','send someone a sincere hello'],
  ['Deep teal','Northeast','turn off one notification you don’t need']
 ],
 daily:([color,direction,action])=>'Today’s fortune · '+color+' · '+direction+' · Try to '+action+' · Leave room in your schedule.',
 prompt:(topic,question,name,poem)=>['Reply in English. Use the following original fortune poem and my question to suggest a grounded reflection and one small action I can choose to take. Avoid predicting outcomes or making decisions on my behalf.','Topic: '+topic,'Question: '+(question||'I would like to explore this topic without a specific question.'),'Slip: '+name,poem].join('\n')
};
globalThis.fortuneTranslations={'zh-Hant':zh,en};
})();
