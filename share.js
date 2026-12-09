(() => {
  function shareUrl(id, locale) {
    const url=new URL(location.href);
    url.search='';
    url.hash='';
    url.searchParams.set('slip',id);
    url.searchParams.set('lang',locale);
    return url.href;
  }

  function downloadCard(id, locale, [title,poem,,action]) {
    const canvas=document.createElement('canvas');
    canvas.width=1080;
    canvas.height=1080;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#243129';
    ctx.fillRect(0,0,1080,1080);
    ctx.fillStyle='#f3e9d6';
    ctx.fillRect(65,65,950,950);
    ctx.strokeStyle='#a88b5e';
    ctx.lineWidth=2;
    ctx.strokeRect(85,85,910,910);
    function text(value, y, size, color, bold=false) {
      ctx.font=`${bold?'600':'400'} ${size}px "Noto Serif TC", Georgia, serif`;
      ctx.fillStyle=color;
      for(const paragraph of value.split('\n')) {
        let line='';
        const words=new Intl.Segmenter(locale,{granularity:locale==='en'?'word':'grapheme'}).segment(paragraph);
        for(const {segment} of words) {
          if(line && ctx.measureText(line+segment).width>800) {
            ctx.fillText(line.trim(),140,y);
            y+=size*1.5;
            line='';
          }
          line+=segment;
        }
        ctx.fillText(line.trim(),140,y);
        y+=size*1.5;
      }
      return y;
    }
    text(locale==='en'?'XIN QIAN':'心誠解籤亭',169,32,'#823d2f',true);
    const afterTitle=text(title,282,62,'#292b22',true);
    const afterPoem=text(poem,afterTitle+32,42,'#292b22');
    text(locale==='en'?'One thing you can do today':'今天能做的一步',afterPoem+35,30,'#823d2f',true);
    text(action,afterPoem+99,35,'#292b22');
    text('evancwchang.github.io/online-fortune-sticks',947,23,'#544c3e');
    const link=document.createElement('a');
    link.download=`xin-qian-${id}.png`;
    link.href=canvas.toDataURL('image/png');
    link.click();
  }
  globalThis.fortuneShare={shareUrl,downloadCard};
})();
