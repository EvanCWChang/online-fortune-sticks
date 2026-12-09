(() => {
  const byId=id=>document.getElementById(id);
  const {readLocal,writeLocal,todayInTaipei,digest,nextSlip,safetyRoute,separateIssues,personalLine}=fortuneDemo;
  const form=byId('form'),result=byId('result'),title=byId('title');
  const questionInput=byId('question'),questionError=byId('question-error'),topicSelect=byId('topic');
  const choices=byId('choices'),language=byId('language'),original=byId('original'),feedback=byId('feedback');
  const moodSelect=byId('mood'),actions=byId('actions'),luck=byId('luck'),resume=byId('resume');
  const cardsById=new Map(fortuneCards.map(card=>[card.id,card]));
  const savedKey='fortune.saved-step.v1';
  let savedId=readLocal(savedKey);
  let saveStatus='';
  const stored=readLocal('fortune.language');
  let locale=Object.hasOwn(fortuneTranslations,stored) ? stored :
    (navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'zh-Hant');
  let view=null;
  let copyStatus='';
  let shownAt=-Infinity;
  const texts=()=>fortuneTranslations[locale];
  const topicLabel=id=>texts().topics[id];
  const currentCard=()=>cardsById.get(view.slip)[locale];

  function validateLength() {
    const excess=[...questionInput.value].length-500;
    questionError.hidden=excess<=0;
    questionError.textContent=excess>0 ? texts().excess(excess) : '';
    if(excess>0) questionInput.setAttribute('aria-invalid','true');
    else questionInput.removeAttribute('aria-invalid');
    return excess<=0;
  }

  function promptText() {
    const [name,poem]=currentCard();
    return texts().prompt(topicLabel(view.topic),view.question,name,poem);
  }

  function renderFeedback() {
    feedback.replaceChildren();
    if(copyStatus==='copied') feedback.textContent=texts().copied;
    if(copyStatus==='manual') {
      const field=document.createElement('textarea');
      field.value=promptText();
      field.readOnly=true;
      field.setAttribute('aria-label',texts().copy);
      feedback.append(texts().manual,field);
      return field;
    }
  }

  function addChoice(label, onSelect) {
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.addEventListener('click',onSelect);
    choices.append(button);
  }

  function renderResult() {
    if (!view) return;
    const t=texts();
    const reading=view.type==='reading';
    byId('share-tools').hidden=!reading;
    for(const id of ['poem','card-category','reading-label','actions','luck','again','copy']) byId(id).hidden=!reading;
    original.hidden=!reading || locale!=='en';
    choices.replaceChildren();
    if(reading) {
      const [name,poem,meaning,action]=currentCard();
      const {topic,mood}=cardsById.get(view.slip);
      byId('card-category').textContent=t.topics[topic]+' · '+t.moods[mood];
      title.textContent=name;
      byId('poem').textContent=poem;
      byId('original-poem').textContent=cardsById.get(view.slip)['zh-Hant'][1];
      byId('meaning').textContent=[personalLine(locale,view.topic,view.question),meaning].filter(Boolean).join(' ');
      byId('step').textContent=action;
      byId('daily').textContent=t.daily(t.days[view.day]);
      byId('save-feedback').textContent=saveStatus ? t[saveStatus] : '';
    } else if(view.type==='choose'){
      title.textContent=t.choose;
      byId('meaning').textContent=t.chooseBody;
      for(const issue of view.issues) addChoice(issue.text,()=>draw(issue.topic,issue.text,view.mood));
    } else if(view.type==='confirm'){
      title.textContent=t.confirm;
      byId('meaning').textContent=t.confirmBody;
      addChoice(t.yes,()=>show({type:'support'}));
      addChoice(t.no,()=>continueQuestion(view.topic,view.question,view.mood));
    } else {
      title.textContent=t.care;
      byId('meaning').textContent=t[view.type];
    }
    renderFeedback();
  }

  function setLanguage() {
    const t=texts();
    document.documentElement.lang=locale;
    document.title=t.title;
    language.value=locale;
    for(const element of document.querySelectorAll('[data-copy]')) element.textContent=t[element.dataset.copy];
    for(const option of topicSelect.options) option.textContent=topicLabel(option.value);
    for(const option of moodSelect.options) option.textContent=t.moods[option.value];
    resume.hidden=!cardsById.has(savedId);
    questionInput.placeholder=t.placeholder;
    original.querySelector('summary').textContent='View the original Chinese poem';
    validateLength();
    renderResult();
  }

  function show(next) {
    view=next;
    copyStatus='';
    byId('share-feedback').replaceChildren();
    byId('share-image').hidden=true;
    saveStatus='';
    original.open=false;
    actions.open=Boolean(next.saved);
    luck.open=false;
    renderResult();
    form.hidden=true;
    result.hidden=false;
    shownAt=performance.now();
    title.focus();
  }

  function openReading(topic, question, mood, slip, saved=false) {
    show({type:'reading',topic,question,mood,slip,saved,day:digest(todayInTaipei())%texts().days.length});
    if(!saved && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      byId('poem').animate(
        [{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:240,easing:'ease-out'}
      );
    }
  }

  function draw(topic, question, mood) {
    openReading(topic,question,mood,nextSlip(fortuneCards,mood,topic));
  }
  function continueQuestion(topic, question, mood) {
    if(safetyRoute(question,true)==='medication') {
      show({type:'medication'});
      return;
    }
    const issues=separateIssues(question);
    if(issues.length) show({type:'choose',topic,issues,mood});
    else draw(topic,question,mood);
  }

  questionInput.addEventListener('input',validateLength);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(form.hidden) return;
    const topic=topicSelect.value,question=questionInput.value.trim(),mood=moodSelect.value;
    const route=safetyRoute(question);
    if(route==='support'){
      show({type:'support'});
      return;
    }
    if(!validateLength()){
      questionInput.focus();
      return;
    }
    if(route==='confirm') show({type:'confirm',topic,question,mood});
    else continueQuestion(topic,question,mood);
  });

  function ignoreActivationAfterReveal(event) {
    if(event.detail>1 && performance.now()-shownAt<500){
      event.preventDefault();
      event.stopPropagation();
      title.focus();
    }
  }

  document.addEventListener('mousedown',ignoreActivationAfterReveal,true);
  document.addEventListener('click',ignoreActivationAfterReveal,true);
  language.addEventListener('change',()=>{
    locale=language.value;
    writeLocal('fortune.language',locale);
    copyStatus='';
    byId('share-feedback').replaceChildren();
    byId('share-image').hidden=true;
    setLanguage();
  });
  byId('reset').onclick=()=>{
    view=null;
    result.hidden=true;
    form.hidden=false;
    questionInput.focus();
  };
  byId('again').onclick=()=>draw(view.topic,view.question,view.mood);
  byId('save').onclick=()=>{
    const stored=writeLocal(savedKey,view.slip);
    saveStatus=stored ? 'saved' : 'saveUnavailable';
    if(stored){
      savedId=view.slip;
      resume.hidden=false;
    }
    byId('save-feedback').textContent=texts()[saveStatus];
  };
  resume.onclick=()=>{
    const card=cardsById.get(savedId);
    if(card) openReading(card.topic,'',card.mood,card.id,true);
  };
  byId('copy').onclick=async()=>{
    const source=view;
    const sourceLocale=locale;
    let status='copied';
    try { await navigator.clipboard.writeText(promptText()); }
    catch { status='manual'; }
    if(view!==source || locale!==sourceLocale) return;
    copyStatus=status;
    renderFeedback()?.select();
  };
  const shareFeedback=byId('share-feedback');
  byId('share-link').onclick=async()=>{
    const source=view;
    const currentLocale=locale;
    const url=fortuneShare.shareUrl(source.slip,currentLocale);
    let copied=true;
    try { await navigator.clipboard.writeText(url); }
    catch { copied=false; }
    if(view!==source || locale!==currentLocale) return;
    if(copied) shareFeedback.textContent=texts().linkCopied;
    else {
      const field=document.createElement('input');
      field.value=url;
      field.readOnly=true;
      field.setAttribute('aria-label',texts().shareLink);
      shareFeedback.replaceChildren(field);
      field.select();
    }
  };
  byId('share-download').onclick=()=>{
    try {
      const figure=byId('share-image');
      const img=figure.querySelector('img');
      const [title]=currentCard();
      const url=fortuneShare.renderCard(locale,currentCard());
      const link=byId('image-file');
      img.src=url;
      img.alt=title;
      link.href=url;
      link.download='xin-qian-'+view.slip+'.png';
      figure.hidden=false;
      link.focus();
    }
    catch { shareFeedback.textContent=texts().downloadFailed; }
  };

  const params=new URLSearchParams(location.search);
  const sharedCard=cardsById.get(params.get('slip'));
  const sharedLocale=params.get('lang');
  if(sharedCard && Object.hasOwn(fortuneTranslations,sharedLocale)) locale=sharedLocale;
  setLanguage();
  if(sharedCard) openReading('all','','any',sharedCard.id,true);
})();
