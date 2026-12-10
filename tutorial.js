/* 공용 튜토리얼 엔진 — 게임 화면 위에 "지금 상황에 맞는 안내 카드"를 띄우고, 가리킬 곳을 반짝이는 테두리로 강조합니다.
   사용: Tut.start({id:'sweetland', lock:true, tips:[{id, when:()=>true, sel:'#hand', title:'..', text:'..'}, ...]})
   - tips 는 순서대로 검사하고, when() 이 참인 "아직 안 본" 첫 안내 하나를 보여 줍니다 (게임 상태가 바뀌면 다음 안내가 자동으로 나옴)
   - sel: 강조할 요소. 선택자 문자열 / 요소를 돌려주는 함수 / (여러 곳이면) 그 배열. 안 보이면 강조 없이 카드만
   - text/title 은 HTML 가능, text 는 함수도 가능
   - allow 가 있는 안내 = "따라 하기" 안내: [알겠어요] 버튼이 없고, until() 이 참이 될 때(= 시킨 행동을 했을 때) 자동으로 넘어갑니다.
       lock:true 일 때는 allow 에 적은 곳(선택자 문자열/함수/배열)만 누를 수 있고, 다른 곳을 누르면 막힙니다.
       allow 가 없는 안내(설명 카드)가 떠 있는 동안에도, lock 이면 카드 안의 버튼 말고는 누를 수 없어요.
   - unlock:true 인 안내가 뜨면 그 뒤로는 잠금이 풀립니다(자유롭게 플레이). */
(function(){
  const css=`
  #tut-card{position:fixed;z-index:99990;left:12px;bottom:12px;width:min(360px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:#fffaf0;color:#3b2a1a;border:2px solid #e0a040;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.35);padding:12px 14px;font:14px/1.5 system-ui,sans-serif}
  #tut-card.top{bottom:auto;top:56px}
  #tut-card.right{left:auto;right:12px}
  #tut-card h4{margin:0 0 4px;font-size:15px}
  #tut-card .tut-b{margin:0 0 8px}
  #tut-card .tut-b ul{margin:4px 0 0;padding-left:18px}
  #tut-card .tut-r{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
  #tut-card button{font:inherit;border-radius:8px;border:1px solid #c9a46a;background:#fff;color:#3b2a1a;padding:4px 10px;cursor:pointer}
  #tut-card button.pri{background:#e0a040;border-color:#c98a20;color:#fff;font-weight:700}
  #tut-card .tut-n{margin-left:auto;font-size:12px;opacity:.7}
  #tut-card .tut-do{background:#ffe9c2;border:1px dashed #e0a040;border-radius:8px;padding:5px 8px;margin:0 0 8px;font-weight:700}
  #tut-card .tut-w{display:none;background:#ffd9d2;color:#8a1f0f;border-radius:8px;padding:4px 8px;margin:0 0 8px;font-weight:700}
  #tut-card.shake{animation:tuts .35s}
  @keyframes tuts{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .tut-hl{position:fixed;z-index:99980;pointer-events:none;border:3px solid #ff8a00;border-radius:10px;box-shadow:0 0 0 4px rgba(255,138,0,.25),0 0 18px rgba(255,138,0,.7);animation:tutp 1.2s ease-in-out infinite;display:none}
  @keyframes tutp{50%{box-shadow:0 0 0 8px rgba(255,138,0,.12),0 0 26px rgba(255,138,0,.9)}}
  #tut-mini{position:fixed;z-index:99990;left:12px;bottom:12px;background:#e0a040;color:#fff;border:0;border-radius:20px;padding:6px 12px;font:600 13px system-ui;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}`;
  let T=null,timer=null,card=null,mini=null,showing=null,targets=[],hls=[],warnTimer=null;
  const ALWAYS=['[data-a="gopanel"]','[data-a="gohand"]','[data-a="pfold"]']; // 화면 이동 버튼은 항상 허용
  const $=s=>{try{return typeof s==='function'?s():document.querySelector(s)}catch(e){return null}};
  const $$=s=>{if(!s)return[];const arr=Array.isArray(s)?s:[s];const out=[];for(const x of arr){let r=null;try{r=typeof x==='function'?x():document.querySelector(x);}catch(e){}if(Array.isArray(r))out.push(...r.filter(Boolean));else if(r)out.push(r);}return out;};
  function box(el){const r=el.getBoundingClientRect();let w=r.width,h=r.height,l=r.left,t=r.top;if(w<20){l-=(20-w)/2;w=20;}if(h<20){t-=(20-h)/2;h=20;}return {l,t,w,h,ok:r.width+r.height>4};}
  function ensureDom(){
    if(!document.getElementById('tut-css')){const s=document.createElement('style');s.id='tut-css';s.textContent=css;document.head.appendChild(s);}
    if(!card){card=document.createElement('div');card.id='tut-card';card.style.display='none';document.body.appendChild(card);
      card.addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;const a=b.dataset.t;
        if(a==='next')Tut.next();else if(a==='stop')Tut.stop(true);else if(a==='list')Tut.list();else if(a==='pos'){card.dataset.manual='1';card.classList.toggle('top');}else if(a==='again')Tut.replay(b.dataset.i);});}
  }
  function hlEl(i){while(hls.length<=i){const d=document.createElement('div');d.className='tut-hl';document.body.appendChild(d);hls.push(d);}return hls[i];}
  function place(){
    let any=false;const vis=[];
    targets.forEach((el,i)=>{
      const h=hlEl(i);
      if(!document.body.contains(el)){h.style.display='none';return;}
      const b=box(el),vh=innerHeight;
      if(!b.ok||b.t+b.h<0||b.t>vh){h.style.display='none';return;}
      vis.push(b);
      any=true;h.style.display='block';h.style.left=(b.l-4)+'px';h.style.top=(b.t-4)+'px';h.style.width=(b.w+8)+'px';h.style.height=Math.min(b.h,vh*1.5)+8+'px';
    });
    for(let i=targets.length;i<hls.length;i++)hls[i].style.display='none';
    // 카드가 강조한 곳을 가리지 않도록 위/아래 중 덜 겹치는 쪽에 놓음 (직접 ↕로 옮긴 뒤에는 그대로)
    if(any&&card&&card.style.display!=='none'&&!card.dataset.manual){
      const vh=innerHeight,ch=Math.min(card.offsetHeight,vh*0.7),cw=Math.min(360,innerWidth-24);
      const ov=(left,top)=>vis.reduce((s,b)=>{const x=Math.max(0,Math.min(left+cw,b.l+b.w)-Math.max(left,b.l)),y=Math.max(0,Math.min(top+ch,b.t+b.h)-Math.max(top,b.t));const small=b.w*b.h<30000;return s+x*y*(small?50:1);},0);
      const L=12,R=Math.max(12,innerWidth-12-cw);
      const cand=[[L,vh-12-ch,0,0],[L,56,1,0],[R,vh-12-ch,0,1],[R,56,1,1]].map(c=>({c,v:ov(c[0],c[1])})).sort((a,b)=>a.v-b.v)[0].c;
      card.classList.toggle('top',!!cand[2]);card.classList.toggle('right',!!cand[3]);
    }
    return any;
  }
  let lastScroll=0;
  function rescue(){ // 강조할 곳이 화면 밖이면 다시 스크롤해서 보여 줌
    if(!targets.length||(showing&&showing.scroll===false))return;
    const el=targets.find(e=>document.body.contains(e)&&box(e).ok);if(!el)return;
    const b=el.getBoundingClientRect();
    if((b.bottom<0||b.top>innerHeight)&&Date.now()-lastScroll>1500){lastScroll=Date.now();el.scrollIntoView({block:'center',behavior:'auto'});}
  }
  const isAct=tip=>!!tip&&tip.allow!==undefined&&!tip.replayed;
  function show(tip){
    showing=tip;ensureDom();
    const seen=T.seen.size,act=isAct(tip);
    const doLine=act&&tip.doText?`<div class="tut-do">👉 ${typeof tip.doText==='function'?tip.doText():tip.doText}</div>`:'';
    card.innerHTML=`<h4>${typeof tip.title==='function'?tip.title():(tip.title||'안내')}</h4><div class="tut-b">${typeof tip.text==='function'?tip.text():tip.text}</div>${doLine}<div class="tut-w"></div><div class="tut-r">${act?'':'<button class="pri" data-t="next">알겠어요 ›</button>'}<button data-t="pos" title="카드를 위·아래로 옮겨요">↕</button><button data-t="list">안내 다시 보기</button><button data-t="stop">그만 보기</button><span class="tut-n">${seen+1}/${T.tips.length}</span></div>`;
    card.style.display='block';if(mini)mini.style.display='none';
    if(tip.unlock)T.lock=false;
    targets=$$(tip.sel);
    const f=targets.find(el=>{const b=box(el);return b.ok;});
    if(f&&tip.scroll!==false){const r=f.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)f.scrollIntoView({block:'center',behavior:'auto'});}
    place();
  }
  function hide(){if(card)card.style.display='none';hls.forEach(h=>h.style.display='none');targets=[];showing=null;}
  function tick(){
    if(!T||T.paused)return;
    if(showing){
      if(showing.until&&!showing.replayed&&showing.until()){const t0=showing;T.seen.add(t0.id);hide();try{if(t0.after)t0.after();}catch(e){}setTimeout(tick,30);return;} // 시킨 행동을 했으면 바로 다음으로
      if(showing.sel){const t2=$$(showing.sel);if(t2.length!==targets.length||t2.some((el,i)=>el!==targets[i]))targets=t2;}
      place();rescue();return;}
    for(const tip of T.tips){
      if(T.seen.has(tip.id))continue;
      let ok=false;try{ok=!!tip.when();}catch(e){}
      if(ok){show(tip);return;}
      if(tip.block)return; // block:true 안내는 조건이 맞을 때까지 뒤 안내가 먼저 나오지 않음
    }
  }
  function allowed(e){
    const t=e.target;if(!t||!t.closest)return true;
    if(t.closest('#tut-card')||t.closest('#tut-mini'))return true;
    if(ALWAYS.some(s=>t.closest(s)))return true;
    if(!showing||!isAct(showing))return false; // 설명 카드가 떠 있거나 안내 사이에는 카드 안 버튼만
    const al=showing.allow;const arr=Array.isArray(al)?al:[al];
    for(const a of arr){
      if(!a)continue;
      if(typeof a==='function'){let r=null;try{r=a(t,e);}catch(x){}if(r===true)return true;if(r&&r.nodeType&&(r===t||r.contains(t)))return true;if(Array.isArray(r)&&r.some(n=>n&&(n===t||n.contains(t))))return true;}
      else if(t.closest(a))return true;
    }
    return false;
  }
  function warn(){
    if(!card||card.style.display==='none')return;
    const w=card.querySelector('.tut-w');
    if(w){w.textContent=(showing&&isAct(showing))?'👆 지금은 반짝이는 곳만 누를 수 있어요':'👆 이 안내를 읽고 [알겠어요]를 눌러 주세요';w.style.display='block';clearTimeout(warnTimer);warnTimer=setTimeout(()=>{if(w)w.style.display='none';},2500);}
    card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');
  }
  function guard(e){
    if(!T||!T.lock)return;
    if(allowed(e))return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();warn();
  }
  window.Tut={
    active:()=>!!T,
    start(o){this.stop(false);T={id:o.id,tips:o.tips,seen:new Set(),paused:false,done:o.onDone,lock:!!o.lock};ensureDom();if(mini)mini.style.display='none';
      timer=setInterval(tick,350);addEventListener('scroll',place,true);addEventListener('resize',place);
      ['click','dblclick','contextmenu','auxclick'].forEach(ev=>window.addEventListener(ev,guard,true));
      setTimeout(tick,50);},
    next(){if(!T||!showing||isAct(showing))return;const t0=showing;T.seen.add(t0.id);hide();try{if(t0.after&&!t0.replayed)t0.after();}catch(e){}setTimeout(tick,30);},
    stop(ask){
      if(!T)return;
      if(ask&&!confirm('튜토리얼 안내를 끝낼까요? (게임은 그대로 계속돼요)'))return;
      clearInterval(timer);timer=null;removeEventListener('scroll',place,true);removeEventListener('resize',place);
      ['click','dblclick','contextmenu','auxclick'].forEach(ev=>window.removeEventListener(ev,guard,true));
      hide();
      if(mini){mini.remove();mini=null;}
      const d=T.done;T=null;try{if(d)d();}catch(e){}
    },
    list(){
      if(!T)return;T.paused=true;hide();ensureDom();
      const items=T.tips.filter(t=>T.seen.has(t.id)&&t.allow===undefined);
      card.innerHTML=`<h4>지금까지 본 안내</h4><div class="tut-b">${items.length?'<ul>'+items.map(t=>`<li><button data-t="again" data-i="${T.tips.indexOf(t)}">${typeof t.title==='function'?t.title():t.title}</button></li>`).join('')+'</ul>':'아직 없어요'}</div><div class="tut-r"><button class="pri" data-t="again" data-i="-1">닫기</button></div>`;
      card.style.display='block';
    },
    replay(i){
      if(!T)return;i=+i;T.paused=false;hide();
      if(i>=0){const tip=Object.assign({},T.tips[i],{replayed:true,allow:undefined,unlock:false});show(tip);} // 다시 보는 안내는 설명 카드로만 표시
    },
    skipAll(){if(T)T.tips.forEach(t=>T.seen.add(t.id));},
    cur(){return showing;}
  };
})();
