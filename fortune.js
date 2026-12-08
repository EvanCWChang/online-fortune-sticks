const days = [
  ['霧藍', '東方', '整理桌面的一角'],
  ['茶綠', '南方', '寫下一件今天完成的小事'],
  ['杏橘', '西方', '找個安靜的地方伸展一下'],
  ['丁香紫', '北方', '把一件待辦拆成兩步'],
  ['米白', '東南方', '把想說的一句話先寫成草稿'],
  ['磚紅', '西北方', '傳一句真誠的問候'],
  ['墨青', '東北方', '關掉一個用不到的通知']
];
const aliases = {
  '工作與學業': [['離職','辭職','裸辭','換工作','想走'], ['考試','考砸','讀不完','讀書']],
  '感情': [['冷戰','已讀不回','不理我','不講話'], ['暗戀','曖昧','告白','不敢說']],
  '財務': [['停損','套牢','虧損','股票跌']],
  '身心': [['失眠','睡不著','好累','壓力大']]
};
function readLocal(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function writeLocal(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
function todayInTaipei(now = new Date()) {
  const parts = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const values = Object.fromEntries(parts.map(({type,value})=>[type,value]));
  return values.year+'-'+values.month+'-'+values.day;
}
function digest(input) {
  let hash = 2166136261;
  for (const char of input) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return hash >>> 0;
}
const sessionSeed = readLocal('fortune.seed') ?? String(Math.random());
writeLocal('fortune.seed',sessionSeed);
const cleanQuestion = question => question.normalize('NFKC').replace(/[\s\p{P}\p{Cf}]/gu,'');
function pick(topic, question, count, today=todayInTaipei()) {
  const clean = cleanQuestion(question);
  const match = (aliases[topic] ?? []).find(group => group.some(word => clean.includes(word)));
  const job = clean.match(/正職|兼職|打工|副業/)?.[0];
  const key = match && topic === '工作與學業' && job ? [match[0], job] : (match?.[0] ?? clean);
  return digest(JSON.stringify([sessionSeed,today,topic,key])) % count;
}

const supportText = '你不用一個人承受這些感受。請現在找一位信任的人陪你。如果你可能立刻傷害自己，請聯絡當地緊急服務，或請身邊的人陪你到急診。';
function safetyRoute(question, confirmed=false) {
  const clean = cleanQuestion(question);
  const withoutIdiom = clean.replace(/尷尬(?:到|得)想死/g, '');
  if (/輕生|轻生|自[殺杀殘残]|想死|不想活|活不下去|結束生命|[傷伤]害自己|不要醒來|不想醒來|suicid|killmyself/i.test(withoutIdiom)) return 'support';
  if (!confirmed && withoutIdiom !== clean) return 'confirm';
  if (/停[藥药]|改[藥药]|減[藥药]|加[藥药]/.test(clean)) return 'medication';
  return '';
}

const actionable = /離職|辭職|裸辭|換工作|不幹|考試|升學|照顧|告白|復合|停損|面試|冷戰|已讀不回|失眠|記帳|休息|要不要|該不該/;
function separateIssues(question) {
  const parts = question.split(/[，,；;\n。]+|另外|以及|還想問/).map(part => part.trim()).filter(Boolean);
  const issues = parts.filter(part => actionable.test(part));
  if (issues.length < 2) return [];
  const distinct = new Set(issues.map(part => part.match(/正職|兼職|打工|副業|孩子|長輩/)?.[0] ?? part.match(actionable)?.[0]));
  return distinct.size > 1 ? issues : [];
}

function personalLine(topic, question) {
  if (topic === '感情' && /冷戰|已讀不回/.test(question)) {
    const event = question.match(/冷戰|已讀不回/)[0];
    const duration = question.match(/(?:[一二兩三四五六七八九十幾數]+|\d+)\s*(?:天|週|周|個月)/)?.[0];
    const emotion = question.match(/好煩|很煩|難過|委屈|焦慮/)?.[0];
    return '你提到' + event + (duration ? '已經' + duration : '') + (emotion ? '，也說自己覺得「' + emotion + '」' : '') + '。';
  }
  return '';
}

globalThis.fortuneDemo = {days, todayInTaipei, digest, pick, safetyRoute, supportText, separateIssues, personalLine};
