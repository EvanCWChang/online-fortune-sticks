(() => {
  function readLocal(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  function todayInTaipei(now = new Date()) {
    const parts = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    const values = Object.fromEntries(parts.map(({type,value})=>[type,value]));
    return values.year+'-'+values.month+'-'+values.day;
  }
  function digest(input) {
    let hash = 2166136261;
    for (const char of input) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
    return hash >>> 0;
  }

  const deckKey='fortune.deck.v2';
  let storedDeck;
  try { storedDeck=JSON.parse(readLocal(deckKey)); } catch {}
  const seen=new Set(Array.isArray(storedDeck?.seen) ? storedDeck.seen : []);
  let last=storedDeck?.last;

  function nextSlip(cards, mood, topic) {
    const pool=cards.filter(card=>(mood==='any' || card.mood===mood) && (topic==='all' || card.topic===topic));
    let available=pool.filter(card=>!seen.has(card.id));
    if (!available.length) {
      for (const card of pool) seen.delete(card.id);
      available=pool;
    }
    const alternatives=available.filter(card=>card.id!==last);
    if (alternatives.length) available=alternatives;
    const chosen=available[Math.floor(Math.random()*available.length)];
    seen.add(chosen.id);
    last=chosen.id;
    writeLocal(deckKey,JSON.stringify({seen:[...seen],last}));
    return chosen.id;
  }
  const cleanChinese=question=>question.normalize('NFKC').replace(/[\s\p{P}\p{Cf}]/gu,'');
  function safetyRoute(question, confirmed=false) {
    const original=question.normalize('NFKC').replace(/[\u2018\u2019]/g,"'").replace(/\p{Cf}/gu,'');
    const zh=cleanChinese(original);
    const neutralZh=zh.replace(/尷尬(?:到|得)想死/g,'');
    const neutralEn=original.replace(/(?:so embarrassed (?:i )?(?:could|want to) die|dying of embarrassment)/gi,'');
    const crisisEn= /\b(?:suicid\w*|self[- ]?harm|(?:kill|hurt|harm)\s+myself|(?:want|wish|going|plan)\s+to\s+die|(?:wish|hope)\s+(?:that\s+)?i\s+(?:were|was|would\s+be)\s+dead|i\s+want\s+to\s+be\s+dead|i(?:'d|\s+would)\s+rather\s+be\s+dead|(?:don't|do not)\s+want\s+to\s+(?:live|be alive)|(?:never|not)\s+(?:to\s+)?wake\s+up|(?:end|take)\s+my\s+(?:own\s+)?life)\b/i;
    if (/輕生|轻生|自[殺杀殘残]|想死|不想活|活不下去|結束生命|[傷伤]害自己|不要醒來|不想醒來/i.test(neutralZh) || crisisEn.test(neutralEn)) return 'support';
    if (!confirmed && (neutralZh!==zh || neutralEn!==original)) return 'confirm';
    if (/停[藥药]|改[藥药]|減[藥药]|加[藥药]/.test(zh) || /\b(?:stop|quit|skip|change|reduce|increase|adjust|lower|raise|come off)\b[^.!?\n]{0,45}\b(?:medication|meds|medicine|prescription|dosage|dose|antidepressants?)\b/i.test(original)) return 'medication';
    return '';
  }

  const issueGroups=[
    ['work',/離職|辭職|裸辭|換工作|不幹|\b(?:quit|resign|leave (?:my|the) job|change jobs)\b/i],
    ['work',/考試|升學|\b(?:exams?|study|college)\b/i],
    ['people',/照顧|\b(?:care for|caregiving|take care of)\b/i],
    ['love',/告白|復合|冷戰|已讀不回|\b(?:confess|breakup|get back together|silent treatment|left me on read)\b/i],
    ['finance',/停損|記帳|\b(?:budget|expenses|invest(?:ing|ment)?)\b/i],
    ['work',/面試|\b(?:interviews?)\b/i],
    ['wellbeing',/失眠|休息|\b(?:insomnia|sleep|rest)\b/i]
  ];
  function separateIssues(question) {
    const parts=question.split(/[，,；;\n。]+|另外|以及|還想問|\band (?:also |should I )|\bI also (?:want|need)\b/i);
    const subjects=[/正職|full[- ]time/i,/兼職|part[- ]time/i,/打工|副業|side (?:job|gig)/i,/孩子|my (?:child|kid)/i,/長輩|my (?:parent|grandparent)/i];
    const issues=new Map();
    for (const part of parts.map(text=>text.trim()).filter(Boolean)) {
      const group=issueGroups.findIndex(([,pattern])=>pattern.test(part));
      if(group<0) continue;
      const subject=subjects.findIndex(pattern=>pattern.test(part));
      const key=group+':'+subject;
      if(!issues.has(key)) issues.set(key,{text:part,topic:issueGroups[group][0]});
    }
    return issues.size>1 ? [...issues.values()] : [];
  }

  function personalLine(locale, topic, question) {
    if (topic!=='love') return '';
    const zhEvent=question.match(/冷戰|已讀不回/)?.[0];
    const enEvent=question.match(/silent treatment|left (?:me )?on read|haven['’]t spoken|not speaking/i)?.[0];
    if (!zhEvent && !enEvent) return '';
    const duration=question.match(/(?:[一二兩三四五六七八九十幾數]+|\d+)\s*(?:天|週|周|個月)|\b(?:\d+|one|two|three|four|five|six|seven|several|a few)\s+(?:days?|weeks?|months?)\b/i)?.[0];
    const emotion=question.match(/好煩|很煩|難過|委屈|焦慮|\b(?:frustrated|upset|sad|anxious)\b/i)?.[0];
    if (locale==='en') {
      const situation=zhEvent==='已讀不回' || /read/i.test(enEvent ?? '') ? 'a message going unanswered' : 'a period of silence';
      return 'You mentioned '+situation+(duration?' ('+duration+')':'')+(emotion?' and described feeling “'+emotion+'”':'')+'.';
    }
    return '你提到'+(zhEvent ?? '彼此的沉默')+(duration?'已經 '+duration:'')+(emotion?'，也說自己覺得「'+emotion+'」':'')+'。';
  }
  globalThis.fortuneDemo={readLocal,writeLocal,todayInTaipei,digest,nextSlip,safetyRoute,separateIssues,personalLine};
})();
