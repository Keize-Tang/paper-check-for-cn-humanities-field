(function(){
  var root=document.documentElement;
  var btn=document.getElementById('themeBtn');
  if(btn){
    try{if(localStorage.getItem('paper-check-theme')==='dark'){root.setAttribute('data-theme','dark');btn.textContent='◐ 浅色'}}catch(e){}
    btn.addEventListener('click',function(){
      var d=root.getAttribute('data-theme')==='dark';
      root.setAttribute('data-theme',d?'light':'dark');
      btn.textContent=d?'◐ 深色':'◐ 浅色';
      try{localStorage.setItem('paper-check-theme',d?'light':'dark')}catch(e){}
    });
  }
  var bar=document.getElementById('progress');
  if(bar){window.addEventListener('scroll',function(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(h>0?(window.scrollY/h*100):0)+'%';
  },{passive:true});}

  // 首页计数器：自动读取论文列表卡片，新增论文只需加卡片，数字自动更新
  var cards=Array.prototype.slice.call(document.querySelectorAll('.paper-card'));
  if(cards.length){
    var items=0,sources=0;
    cards.forEach(function(c){
      items+=parseInt(c.getAttribute('data-items')||'0',10);
      sources+=parseInt(c.getAttribute('data-sources')||'0',10);
    });
    var set=function(id,v){var el=document.getElementById(id);if(el)el.textContent=v};
    set('count-papers',String(cards.length).padStart(2,'0'));
    set('count-items',String(items).padStart(2,'0'));
    set('count-sources',String(sources));
    set('list-count',String(cards.length).padStart(2,'0'));
  }

  // 详情页筛选与检索
  var chips=document.querySelectorAll('#chips .chip');
  var entries=Array.prototype.slice.call(document.querySelectorAll('.entry'));
  var q=document.getElementById('q');
  if(chips.length&&entries.length){
    function apply(){
      var f=document.querySelector('#chips .chip.on').getAttribute('data-filter');
      var s=q?q.value.trim().toLowerCase():'';
      entries.forEach(function(el){
        var ok=(f==='all'||el.getAttribute('data-cat')===f)&&(!s||el.textContent.toLowerCase().indexOf(s)!==-1);
        el.style.display=ok?'':'none';
      });
    }
    chips.forEach(function(c){c.addEventListener('click',function(){
      chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');apply();})});
    if(q)q.addEventListener('input',apply);
    var toggle=document.getElementById('toggleAll');
    if(toggle)toggle.addEventListener('click',function(){
      var open=toggle.textContent==='全部展开';
      entries.forEach(function(el){if(el.style.display!=='none')el.open=open});
      toggle.textContent=open?'全部收起':'全部展开';
    });
  }

  window.copyText=function(btn,id){
    var el=document.getElementById(id);if(!el)return;
    var t=el.innerText;
    function done(){var old=btn.textContent;btn.textContent='已复制 ✓';setTimeout(function(){btn.textContent=old},1800)}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done)}
    else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');done()}catch(e){btn.textContent='请手动选中复制'}document.body.removeChild(ta)}
  };

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.06});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('show')})}
})();
