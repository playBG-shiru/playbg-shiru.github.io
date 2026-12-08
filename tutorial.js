/* 공용 튜토리얼 엔진 — 게임 화면 위에 "지금 상황에 맞는 안내 카드"를 띄우고, 가리킬 곳을 반짝이는 테두리로 강조합니다.
   사용: Tut.start({id:'sweetland', tips:[{id, when:()=>true, sel:'#hand', title:'..', text:'..'}, ...]})
   - tips 는 순서대로 검사하고, when() 이 참인 "아직 안 본" 첫 안내 하나를 보여 줍니다 (게임 상태가 바뀌면 다음 안내가 자동으로 나옴)
   - sel 은 강조할 요소(없거나 안 보이면 강조 없이 카드만), text 는 HTML 가능
   - 카드의 [다음] = 이 안내 닫기, [그만 보기] = 튜토리얼 끝내기, [안내 목록] = 지금까지 본 안내 다시 보기 */
(function(){
  const css=`
  #tut-card{position:fixed;z-index:99990;left:12px;bottom:12px;width:min(360px,calc(100vw - 24px));background:#fffaf0;color:#3b2a1a;border:2px solid #e0a040;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.35);padding:12px 14px;font:14px/1.5 system-ui,sans-serif}
  #tut-card.top{bottom:auto;top:56px}
  #tut-card h4{margin:0 0 4px;font-size:15px}
  #tut-card .tut-b{margin:0 0 8px}
  #tut-card .tut-b ul{margin:4px 0 0;padding-left:18px}
  #tut-card .tut-r{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  #tut-card button{font:inherit;border-radius:8px;border:1px solid #c9a46a;background:#fff;color:#3b2a1a;padding:4px 10px;cursor:pointer}
  #tut-card button.pri{background:#e0a040;border-color:#c98a20;color:#fff;font-weight:700}
  #tut-card .tut-n{margin-left:auto;font-size:12px;opacity:.7}
  #tut-hl{position:fixed;z-index:99980;pointer-events:none;border:3px solid #ff8a00;border-radius:10px;box-shadow:0 0 0 4px rgba(255,138,0,.25),0 0 18px rgba(255,138,0,.7);animation:tutp 1.2s ease-in-out infinite;display:none}
  @keyframes tutp{50%{box-shadow:0 0 0 8px rgba(255,138,0,.12),0 0 26px rgba(255,138,0,.9)}}
  #tut-mini{position:fixed;z-index:99990;left:12px;bottom:12px;background:#e0a040;color:#fff;border:0;border-radius:20px;padding:6px 12px;font:600 13px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}`;
  let T=null,timer=null,card=null,hl=null,mini=null,showing=null,hlTarget=null;
  const $=s=>{try{return typeof s==='function'?s():document.querySelector(s)}catch(e){return null}};
  function visible(el){if(!el)return false;const r=el.getBoundingClientRect();return r.width>4&&r.height>4;}
  function ensureDom(){
    if(!document.getElementById('tut-css')){const s=document.createElement('style');s.id='tut-css';s.textContent=css;document.head.appendChild(s);}
    if(!card){card=document.createElement('div');card.id='tut-card';card.style.display='none';document.body.appendChild(card);
      card.addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;const a=b.dataset.t;
        if(a==='next')Tut.next();else if(a==='stop')Tut.stop(true);else if(a==='list')Tut.list();else if(a==='pos'){card.dataset.manual='1';card.classList.toggle('top');}else if(a==='again')Tut.replay(b.dataset.i);});}
    if(!hl){hl=document.createElement('div');hl.id='tut-hl';document.body.appendChild(hl);}
  }
  function place(){
    if(!hlTarget||!document.body.contains(hlTarget)||!visible(hlTarget)){hl.style.display='none';return;}
    const r=hlTarget.getBoundingClientRect(),vh=innerHeight;
    if(r.bottom<0||r.top>vh){hl.style.display='none';return;}
    if(!card.dataset.manual)card.classList.toggle('top',(r.top+Math.min(r.height,vh))/2>vh*0.5-20&&r.top>vh*0.25);
    hl.style.display='block';hl.style.left=(r.left-4)+'px';hl.style.top=(r.top-4)+'px';hl.style.width=(r.width+8)+'px';hl.style.height=Math.min(r.height,vh*1.5)+8+'px';
  }
  function show(tip){
    showing=tip;ensureDom();
    const idx=T.tips.indexOf(tip)+1,seen=T.seen.size;
    card.innerHTML=`<h4>${typeof tip.title==='function'?tip.title():(tip.title||'안내')}</h4><div class="tut-b">${typeof tip.text==='function'?tip.text():tip.text}</div><div class="tut-r"><button class="pri" data-t="next">알겠어요 ›</button><button data-t="pos" title="카드를 위·아래로 옮겨요">↕</button><button data-t="list">안내 다시 보기</button><button data-t="stop">그만 보기</button><span class="tut-n">${seen+1}/${T.tips.length}</span></div>`;
    card.style.display='block';if(mini)mini.style.display='none';
    hlTarget=tip.sel?$(tip.sel):null;
    if(hlTarget&&visible(hlTarget)&&tip.scroll!==false){const r=hlTarget.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)hlTarget.scrollIntoView({block:'center',behavior:'smooth'});}
    place();
  }
  function hide(){if(card)card.style.display='none';if(hl)hl.style.display='none';hlTarget=null;showing=null;}
  function tick(){
    if(!T||T.paused)return;
    if(showing){ // 보이는 안내가 더 이상 맞지 않으면(상황이 바뀜) 조용히 닫음
      if(showing.until&&showing.until()){T.seen.add(showing.id);hide();}
      else{if(showing.sel&&(!hlTarget||!document.body.contains(hlTarget)))hlTarget=$(showing.sel);place();}
      return;}
    for(const tip of T.tips){
      if(T.seen.has(tip.id))continue;
      let ok=false;try{ok=!!tip.when();}catch(e){}
      if(ok){show(tip);return;}
      if(tip.block)return; // block:true 안내는 조건이 맞을 때까지 뒤 안내가 먼저 나오지 않음
    }
  }
  window.Tut={
    active:()=>!!T,
    start(o){this.stop(false);T={id:o.id,tips:o.tips,seen:new Set(),paused:false,done:o.onDone};ensureDom();if(mini)mini.style.display='none';
      timer=setInterval(tick,350);addEventListener('scroll',place,true);addEventListener('resize',place);setTimeout(tick,50);},
    next(){if(!T||!showing)return;T.seen.add(showing.id);hide();setTimeout(tick,30);},
    stop(ask){
      if(!T)return;
      if(ask&&!confirm('튜토리얼 안내를 끝낼까요? (게임은 그대로 계속돼요)'))return;
      clearInterval(timer);timer=null;removeEventListener('scroll',place,true);removeEventListener('resize',place);hide();
      if(mini){mini.remove();mini=null;}
      const d=T.done;T=null;try{if(d)d();}catch(e){}
    },
    list(){
      if(!T)return;T.paused=true;hide();ensureDom();
      const items=T.tips.filter(t=>T.seen.has(t.id)||(showing&&t.id===showing.id));
      card.innerHTML=`<h4>지금까지 본 안내</h4><div class="tut-b">${items.length?'<ul>'+items.map(t=>`<li><button data-t="again" data-i="${T.tips.indexOf(t)}">${t.title}</button></li>`).join('')+'</ul>':'아직 없어요'}</div><div class="tut-r"><button class="pri" data-t="again" data-i="-1">닫기</button></div>`;
      card.style.display='block';
    },
    replay(i){
      if(!T)return;i=+i;T.paused=false;hide();
      if(i>=0){show(T.tips[i]);} // 다시 보는 안내는 본 것으로 두고 그대로 표시
    },
    skipAll(){if(T)T.tips.forEach(t=>T.seen.add(t.id));}
  };
})();
