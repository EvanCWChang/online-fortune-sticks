(() => {
  const byId=id=>document.getElementById(id);
  const {readLocal,writeLocal,todayInTaipei,digest,nextSlip,safetyRoute,separateIssues,personalLine}=fortuneDemo;
  const form=byId('form'),result=byId('result'),title=byId('title');
  const questionInput=byId('question'),questionError=byId('question-error'),topicSelect=byId('topic');
  const choices=byId('choices'),language=byId('language'),original=byId('original'),feedback=byId('feedback');
  const stored=readLocal('fortune.language');
  let locale=Object.hasOwn(fortuneTranslations,stored) ? stored :
    (navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'zh-Hant');
  let view=null;
  let copyStatus='';
  let shownAt=-Infinity;
  const texts=()=>fortuneTranslations[locale];
  const topicLabel=id=>texts().topics[id];

  function validateLength() {
    const excess=[...questionInput.value].length-500;
    questionError.hidden=excess<=0;
    questionError.textContent=excess>0 ? texts().excess(excess) : '';
    if(excess>0) questionInput.setAttribute('aria-invalid','true');
    else questionInput.removeAttribute('aria-invalid');
    return excess<=0;
  }

  function promptText() {
    const [name,poem]=texts().cards[view.slip];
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
    for(const id of ['poem','step','daily','copy']) byId(id).hidden=!reading;
    original.hidden=!reading || locale!=='en';
    choices.replaceChildren();
    if(reading) {
      const [name,poem,meaning]=t.cards[view.slip];
      title.textContent=name;
      byId('poem').textContent=poem;
      byId('original-poem').textContent=fortuneTranslations['zh-Hant'].cards[view.slip][1];
      byId('meaning').textContent=[personalLine(locale,view.topic,view.question),meaning].filter(Boolean).join(' ');
      byId('step').textContent=t.step(topicLabel(view.topic),t.action(view.topic));
      byId('daily').textContent=t.daily(t.days[view.day]);
    } else if(view.type==='choose'){
      title.textContent=t.choose;
      byId('meaning').textContent=t.chooseBody;
      for(const issue of view.issues) addChoice(issue,()=>draw(view.topic,issue));
    } else if(view.type==='confirm'){
      title.textContent=t.confirm;
      byId('meaning').textContent=t.confirmBody;
      addChoice(t.yes,()=>show({type:'support'}));
      addChoice(t.no,()=>continueQuestion(view.topic,view.question));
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
    questionInput.placeholder=t.placeholder;
    original.querySelector('summary').textContent='View the original Chinese poem';
    validateLength();
    renderResult();
  }

  function show(next) {
    view=next;
    copyStatus='';
    original.open=false;
    renderResult();
    form.hidden=true;
    result.hidden=false;
    shownAt=performance.now();
    title.focus();
  }

  function draw(topic, question) {
    const t=texts();
    show({type:'reading',topic,question,slip:nextSlip(t.cards.length),day:digest(todayInTaipei())%t.days.length});
  }

  function continueQuestion(topic, question) {
    if(safetyRoute(question,true)==='medication') {
      show({type:'medication'});
      return;
    }
    const issues=separateIssues(question);
    if(issues.length) show({type:'choose',topic,issues});
    else draw(topic,question);
  }

  questionInput.addEventListener('input',validateLength);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(form.hidden) return;
    const topic=topicSelect.value,question=questionInput.value.trim();
    const route=safetyRoute(question);
    if(route==='support'){
      show({type:'support'});
      return;
    }
    if(!validateLength()){
      questionInput.focus();
      return;
    }
    if(route==='confirm') show({type:'confirm',topic,question});
    else continueQuestion(topic,question);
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
    setLanguage();
  });
  byId('reset').onclick=()=>{
    view=null;
    result.hidden=true;
    form.hidden=false;
    questionInput.focus();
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
  setLanguage();
})();
