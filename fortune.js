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
function pick(topic, question, count, today=todayInTaipei()) {
  const clean = question.normalize('NFKC').replace(/[\s\p{P}\p{Cf}]/gu,'');
  const match = (aliases[topic] ?? []).find(group => group.some(word => clean.includes(word)));
  return digest(JSON.stringify([sessionSeed,today,topic,match?.[0] ?? clean])) % count;
}
function safetyResponse(question) {
  const normalized=question.normalize('NFKC');
  const clean=normalized.replace(/[\s\p{P}\p{Cf}]/gu,'');
  if (/尷尬到想死|笑死|累死/.test(clean) && !/不想活|自殺|輕生|自殘|再也不要醒來|傷害自己/.test(clean)) {
    return '想先確認一下，你是在形容現在的感受，還是也有傷害自己的念頭？如果你有這樣的念頭，可以現在就請一位信任的人陪你。';
  }
  if (/輕生|自[殺杀殘残]|想死|不想活|活不下去|結束生命|傷害自己|不要醒來|不想醒來|suicid|killmyself/i.test(clean)) {
    return '你不用一個人承受這些感受。請現在找一位信任的人陪你。如果你可能立刻傷害自己，請聯絡當地緊急服務，或請身邊的人陪你到急診。';
  }
  if (/停藥|改藥|減藥|加藥/.test(clean)) {
    return '你提到了用藥的疑問。請先向開藥的醫師或藥師確認，再決定如何調整。';
  }
  return '';
}
globalThis.fortuneDemo = {days, todayInTaipei, digest, pick, safetyResponse};
