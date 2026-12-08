/* 무의식 튜토리얼 — AI 1명과 실제 게임을 하며, 상황에 맞는 안내가 나옵니다. (엔진: tutorial.js)
   · 튜토리얼 동안은 난수를 고정 시드로 바꿔서, 시작 내담자·시작 노트 타일·덱 순서·AI 선택이 항상 같은 판으로 시작해요.
   · 설명하는 부분은 주황색 테두리로 표시돼요. */
function startUMTutorial(){
  if(window.Tut)Tut.stop(false); // 이전 튜토리얼이 남아 있으면 먼저 끝내서 난수를 원래대로 돌려놔요
  const _rnd0=window.__umRnd0||(window.__umRnd0=Math.random);
  (function(){let a=20240607;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();
  if(window.__umAdv0)advanceInk=window.__umAdv0;else window.__umAdv0=advanceInk;
  // 첫 턴: 행동을 모두 마친 뒤, 잉크병이 움직이기 직전에 "왜 움직이는지" 설명하고 확인을 받아요
  advanceInk=async function(p,n){
    if(window.Tut&&Tut.active()&&G&&G.phase==='play'&&G.round===1&&!p.bot&&!p.acted)await ask('잉크병 이동 준비 — 왜 움직일까요?',[{k:1,t:'🖋️ 잉크병 '+n+'칸 이동하기'}]);
    return window.__umAdv0(p,n);};
  window.__umFinal=0;
  // AI가 턴을 시작할 때마다 난수를 '라운드·단계·자리'로 정한 값으로 다시 맞춰요 → 누가 언제 해도 AI 선택이 항상 같아요
  if(!window.__umBot0)window.__umBot0=botTurn;
  // 휴식 보너스: AI는 도서관 대신 박물관의 2번째 칸을 고르게 고정 (내가 도서관 2번째 칸을 쓸 수 있게)
  if(!window.__umRaw0)window.__umRaw0=botPickRaw;
  botPickRaw=function(title,opts,cfg){try{if(Tut&&Tut.active()&&G){const t=String(title);
    // AI의 첫 행동: 타일 가져오기 대신 「성장·자유·열정 저심도 생성」 행동칸에 아이디어를 둬요
    if(G.round===1&&G.players[G.cur]&&G.players[G.cur].bot&&!G.table.some(x=>x.o===G.players[G.cur].id)){
      const gi=BOARD.actions.findIndex(a=>a.id==='gen3');
      if(t.includes('가리킬 행동')){const m=opts.find(x=>x.k===gi&&!x.dis);if(m)return m.k;}
      else if(t.includes('아이디어를 놓을 자리')){const m=opts.find(x=>{const [vx,vy]=String(x.k).split(',').map(Number);return !x.dis&&adjActs(vx,vy).includes(gi);});if(m)return m.k;}
    }
    if(t.includes('휴식 보너스 선택')){const m=opts.find(x=>x.k==='LMUS'&&!x.dis);window.__umAiMus=!!m;if(m)return m.k;}else if(t.includes('빈 장소 보너스 칸')&&window.__umAiMus){window.__umAiMus=false;const c=opts.find(x=>x.k===1&&!x.dis);if(c)return c.k;}}}catch(e){}return window.__umRaw0.apply(this,arguments);};
  botTurn=async function(){try{if(Tut&&Tut.active()&&G){let h=20240607;const k=[G.round,G.phase,G.cur,(G.table||[]).length,G.fp].join('|');for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;let a=h;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}}catch(e){}return window.__umBot0.apply(this,arguments);};window.__umFinalInfo=null;
  if(window.__umPub0)publish=window.__umPub0;else window.__umPub0=publish;
  // 마지막 장면: 논문 발표 전·후에 "인용"과 "내 통찰"을 설명하는 멈춤 단계
  publish=async function(p){
    if(window.Tut&&Tut.active()&&window.__umFinal===1&&!p.bot){
      const o=G.players.find(x=>x!==p);
      window.__umFinalInfo={vp0:p.vp,ovp0:o.vp,ob0:o.bright,pc0:p.pcOwned,n0:G.treat.filter(t=>t.o===p.id).length};
      await ask('논문 발표 준비 — 볼륨·인용·내 통찰 확인',[{k:1,t:'📘 논문 발표 진행'}]);
      await window.__umPub0(p);
      const i=window.__umFinalInfo;i.vp1=p.vp;i.ovp1=o.vp;i.ob1=o.bright;i.pc1=p.pcOwned;i.on=o.name;
      await ask('논문 발표 완료 — 결과 확인',[{k:1,t:'확인'}]);return;}
    return window.__umPub0(p);};
  UI.opts={};UI.nick='나';
  startAI(1);
  /* 고정 선택: 시작 내담자 = 일반 4번 카드, 발현몽 = 일반 18번 발현몽, 시작 타일 = 6번, 놓을 칸 = 1열 첫 칸 */
  const poolIdx=()=>G.disp.pool.findIndex(c=>c.i===4);
  const manKey=()=>'d'+G.disp.manifest.indexOf(18);
  // 휴식 보너스: 도서관을 우선, 이미 막혀 있으면 고를 수 있는 장소 / 빈 칸은 2번 → 3번 → 1번 순서로 (AI가 먼저 차지한 칸은 고를 수 없어요)
  const restLocKey=o=>{const ks=o.map(x=>x.k);return ks.includes('LLIB')?'LLIB':(ks.find(k=>String(k)[0]==='L')||ks[0]);};
  const restSlotKey=o=>{const ks=o.filter(x=>!x.dis).map(x=>x.k);return [1,2,0].find(k=>ks.includes(k));};
  const cl2Key=()=>{const j=G.disp.routine.findIndex(c=>c.i===11);return j>=0?'routine'+j:null;}; // 방 2에 들일 내담자 (일반 11번)
  const dr2Key=()=>{const j=G.disp.manifest.indexOf(3);return j>=0?'d'+j:null;}; // 방 2 발현몽 (3번)
  const FIX_TILE=6;
  const tail='튜토리얼 지시에 따라 주세요';
  UI.tutGate=(a,v,el)=>{
    if(!window.Tut||!Tut.active()||!G)return null;
    const pr=UI.prompt;
    if((a==='pk'||a==='pslot')&&pr){
      const t=String(pr.title),o=pr.opts[+v];if(!o)return null;
      if(t.includes('시작 일반 내담자')&&G.disp.pool[o.k]&&G.disp.pool[o.k].i!==4)return tail+' — 주황색으로 표시된 내담자 카드를 골라 주세요.';
      if(t.includes('방 2에 들일')&&cl2Key()&&o.k!==cl2Key())return tail+' — 주황색으로 표시된 내담자를 골라 주세요.';
      if(t.includes('잠재몽 위에 겹침')&&dr2Key()&&o.k!==dr2Key())return tail+' — 주황색으로 표시된 발현몽을 골라 주세요.';
      if(t.includes('발현몽 카드 선택')&&!t.includes('잠재몽 위에')&&o.k!==manKey())return tail+' — 주황색으로 표시된 발현몽을 골라 주세요.';
      if(t.includes('시작 노트 타일')&&o.k!==FIX_TILE)return tail+' — 주황색으로 표시된 타일을 골라 주세요.';
      if(t.includes('시작 타일을 놓을 칸')&&o.k!==0)return tail+' — 주황색으로 표시된 첫 번째 칸에 놓아 주세요.';
      if(t.includes('말풍선 꼬리')&&o.k!==tailNeed())return tail+(finalActive()?' — 「연구 카드 1-2장 사용 / 논문 발표」 행동을 골라 주세요.':' — 「☕2 → 타일+배너 효과」 행동을 골라 주세요.');
      if(R1()){
        if(t.includes('가져올 타일')){const need=nbCnt()<=1?1:2;if(o.k!==need)return tail+(need===1?' — 먼저 주황색으로 표시된 「I번 타일」을 가져와 주세요.':' — 이번에는 주황색으로 표시된 「II번 타일」을 가져와 주세요.');}
        if(/ 효과 [0-9]+[/][0-9]+/.test(t)&&o.k!==1)return tail+' — 가운데 「통찰 끌어올리기」를 골라 주세요.';
        if(t.includes('끌어올릴 통찰')){const r=raiseReq1();if(r&&o.k!==r)return tail+' — 주황색으로 표시된 통찰을 골라 주세요.';}
        if(t.includes('잉크병 효과')){const n=inkReq1(pr.opts);if(n&&!String(o.t).includes(n))return tail+' — 먼저 주황색으로 표시된 「'+n+'」 효과를 눌러 주세요.';}
        if(t.includes('통찰 억제')&&o.k!=='coffee'&&pr.opts.some(x=>x.k==='coffee'))return tail+' — 「☕ 커피 1 사용」으로 대신 내 주세요 (통찰을 지키려고요).';
      }
      if(finalActive()){
        if(t.includes('연구 카드 사용 또는 논문 발표')&&o.k!=='u')return tail+' — 「논문 발표」를 골라 주세요.';
        if(t.includes('발표할 논문')&&o.k!==FIN_T)return tail+' — 주황색으로 표시된 논문(보라·보라·빨강·초록)을 골라 주세요.';
      }
      if(G.round===2&&G.phase==='play'&&!me().acted){
        if(t.includes('휴식 보너스')&&o.k!==restLocKey(pr.opts))return tail+' — 주황색으로 표시된 「장소 보너스」를 골라 주세요 (내 교수나 프로이트가 있는 곳이에요).';
        if(t.includes('빈 장소 보너스')&&o.k!==restSlotKey(pr.opts))return tail+' — 주황색으로 표시된 칸을 골라 주세요.';
      }
      if(t.includes('끌어올릴 통찰')&&prepActive()&&raiseKey()&&o.k!==raiseKey())return tail+' — 주황색으로 표시된 통찰을 골라 주세요.';
      if(t.includes('내담자 치료 (')&&myCl()&&o.k!==0)return tail+' — 첫 번째 내담자(방 1)를 골라 주세요.';
      if(t.includes('일반 아이디어 배치')&&o.k!==cntNeed())return tail+' — 「일반 '+cntNeed()+'개」를 골라 주세요.';
    }
    if(R1()&&(a==='psk'||a==='pcn')&&UI.prompt){const t0=String(UI.prompt.title);if(!(t0.includes('잉크병 효과')&&!inkReq1(UI.prompt.opts)))return tail+' — 지금은 안내대로 진행해 주세요.';}
    if(R1()&&(a==='any'||a==='freemenu'))return tail+' — 이 턴에는 안내된 행동만 해 보세요.';
    if(a==='vtx'&&UI.pickV&&finalActive()){if(!finVtx().some(x=>x.dataset.v===el.dataset.v))return tail+' — 반짝이는 꼭짓점을 눌러 주세요.';}
    if(finalActive()&&(a==='any'||a==='freemenu'))return tail+' — 지금은 안내된 행동만 해 보세요.';
    if(a==='vtx'&&UI.pickV&&G.round===1&&!me().acted){if(!vtxList().some(x=>x.dataset.v===el.dataset.v))return tail+' — 반짝이는 꼭짓점을 눌러 주세요.';}
    if(G.phase==='play'&&!UI.prompt&&!UI.pickV&&!UI.busy&&['recall','treat','rdv','end','ideas'].includes(a)){
      if(finalActive()&&a!=='ideas')return tail+' — 지금은 [아이디어 제시]를 눌러 주세요.';
      if(guide1()&&a!=='ideas')return tail+' — 지금은 [아이디어 제시]를 눌러 주세요.';
      if(prepActive()){
        if(readyToTreat()&&a!=='treat')return tail+' — 필요한 통찰이 모였어요. [내담자 치료]를 눌러 주세요.';
        if(!readyToTreat()&&nextRaise()&&me().coffee>=2)return tail+' — 먼저 자유행동 ▾ → [☕2 끌어올리기]로 필요한 통찰을 만들어 보세요.';}
      if(guide2()&&a!=='recall')return tail+' — 지금은 [아이디어 회수]를 눌러 주세요.';
    }
    return null;
  };
  const box=t=>()=>[...document.querySelectorAll('.box')].find(b=>{const h=b.querySelector('h3');return h&&h.textContent.includes(t);})||null;
  const vcol=v=>'<span style="color:'+volColor(v)+'">■</span>';
  const myTurn=()=>G&&G.phase==='play'&&!G.over&&canAct()&&!UI.prompt&&!UI.pickV&&!UI.busy;
  const ptitle=s=>()=>!!(UI.prompt&&String(UI.prompt.title).includes(s));
  const gone=f=>()=>!f();
  const me=()=>P();
  const mineOnTable=()=>G.table.some(t=>t.o===me().id);
  const guide1=()=>myTurn()&&G.round===1&&!me().acted&&!mineOnTable();
  const vtxList=()=>[...document.querySelectorAll('[data-a="vtx"]')].filter(b=>{const [x,y]=String(b.dataset.v).split(',').map(Number);try{return y===0&&adjActs(x,y).includes(1);}catch(e){return false;}});
  const vtxSel=()=>vtxList()[0]||null;
  const finalActive=()=>window.__umFinal===1&&G&&G.phase==='play'&&!G.end&&!me().acted;
  const finVtx=()=>[...document.querySelectorAll('[data-a="vtx"]')].filter(b=>{const [x,y]=String(b.dataset.v).split(',').map(Number);try{return y===1&&adjActs(x,y).includes(4);}catch(e){return false;}});
  const tailNeed=()=>finalActive()?4:1;
  const cntNeed=()=>finalActive()?1:2;
  const FIN_T=8; // 발표할 논문: 보라·보라·빨강·초록 (자유·자유·열정·성장) 12점
  // 마지막 장면 준비: 프로이트 평판 9, 내려 둔 연구 카드, 다른 사람의 논문 (한 번만)
  const finalInject=()=>{
    if(window.__umFinal||!window.Tut||!Tut.active()||!G||G.phase!=='play'||G.round<4||G.end||!canAct()||UI.prompt||UI.pickV||UI.busy||P().acted)return;
    const pl=P(),ot=G.players.find(x=>x!==pl);
    const pick=(v,n)=>{const out=[];RES.forEach((r,i)=>{if(out.length<n&&r.vol===v&&!r.dbl)out.push(i);});return out;};
    const F=pick('F',4),Gv=pick('G',2),Pv=pick('P',1);
    pl.inplay=[F[0],F[1],Gv[0]];
    G.treat=[{i:2,o:pl.id,cards:[Gv[1],F[2]]},{i:0,o:ot.id,cards:[F[3],Pv[0]]}];
    G.table.forEach(t=>{G.players[t.o].ideaSup+=t.n-(t.b||0);});G.table=[];
    G.fp=9;pl.pcOwned=Math.max(pl.pcOwned,1);pl.res=Math.max(pl.res,1);pl.bright=0;
    const gi=BOARD.goals.findIndex(g=>g.id==='pub2');
    if(gi>=0){G.players.forEach(x=>{x.goals=(x.goals||[]).filter(z=>z!==gi);});if(!G.goals.includes(gi))G.goals.push(gi);}
    window.__umFinal=1;log('🏁 (튜토리얼) 게임 막바지 상황으로 이동했어요');commit();render();};
  const R1=()=>G&&G.phase==='play'&&G.round===1&&!me().acted; // 첫 턴(아직 행동 전)
  const nbCnt=()=>me().nb.reduce((a,r)=>a+r.filter(Boolean).length,0); // 내 노트 보드에 놓인 타일 수 (시작 타일 포함)
  const dl=(q,l)=>me().dial[q][l];
  // 첫 턴에 「끌어올릴 통찰」에서 눌러야 할 칸: ① 성장 저→중(대학 효과) ② 성장 중→고 ③ 자유 저→중 ④ 남는 건 열정
  const raiseReq1=()=>{if(dl('G',1)===0&&dl('G',2)===0)return 'G0';if(dl('G',2)===0)return 'G1';if(dl('F',0)>0)return 'F0';if(dl('P',0)>0)return 'P0';if(dl('P',1)>0)return 'P1';return 'F1';};
  const inkReq1=o=>{ // 잉크병 효과에서 지금 눌러야 할 노트 (열1 → 열3 순서, 그 뒤는 자유)
    const has=t=>o.some(x=>String(x.t).includes(t));return has('열1 타일')?'열1 타일':has('열3 타일')?'열3 타일':has('열2 타일')?'열2 타일':has('행 기본')?'행 기본':has('행 보너스')?'행 보너스':null;};
  const bannerLoc=()=>{try{const c=G.nb[1].center;return c!=null?TILE({l:1,i:c}).banner.loc:null;}catch(e){return null;}};
  const guide1v=()=>!!UI.pickV&&G.round===1;
  const guide2=()=>myTurn()&&mineOnTable()&&!me().acted;
  const restP=()=>G&&G.phase==='play'&&G.round>=2&&(ptitle('휴식 보너스')()||ptitle('빈 장소 보너스')()||ptitle('가져올 타일')()||ptitle('타일을 놓을 칸')());
  const guide3=()=>myTurn()&&!me().acted&&!mineOnTable()&&G.round>=2;
  // 지도 위쪽 「평판 트랙」 보상 띠를 가리키는 투명 칸 (지도가 다시 그려져도 다시 만들어요)
  const repTrack=()=>{const w=document.querySelector('.ctw');if(!w)return null;let e=w.querySelector('.tut-rt');if(!e){e=document.createElement('div');e.className='tut-rt';e.style.cssText='position:absolute;left:19%;top:6.5%;width:61%;height:13%;pointer-events:none';w.appendChild(e);}return e;};
  // 선택창에서 정해 준 버튼(옵션 k가 같은 것)을 가리켜요
  const optBtn=k=>()=>{if(!UI.prompt)return null;const i=UI.prompt.opts.findIndex(o=>o.k===k);return (i>=0&&document.querySelector('.abar [data-a="pk"][data-v="'+i+'"]'))||document.querySelector('.abar');};
  // 회의 테이블 오른쪽의 「잉크병 그림」 중 vy번째 줄(위에서 vy+1번째)을 가리키는 투명 칸 (이미지 좌표 1467×1072 기준)
  const inkRowEl=vy=>{const w=document.querySelector('.mtw');if(!w||vy==null||vy<0)return null;
    const cls='tut-ik'+vy;let e=w.querySelector('.'+cls);
    if(!e){w.querySelectorAll('[class^="tut-ik"]').forEach(x=>x.remove());e=document.createElement('div');e.className=cls;
      const cy=[420,580,740,908][vy];e.style.cssText='position:absolute;pointer-events:none;left:'+(1228/1467*100)+'%;width:'+(110/1467*100)+'%;top:'+((cy-52)/1072*100)+'%;height:'+(104/1072*100)+'%';w.appendChild(e);}
    return e;};
  const myRowVy=()=>{const t=G&&G.table.filter(x=>x.o===me().id);return t&&t.length?t[t.length-1].vy:null;};
  const inkSel=()=>inkRowEl(myRowVy())||document.querySelector('.abar');
  // 지도에서 장소 l의 「장소 보너스 칸 3개」 상자를 가리키는 투명 칸 (지도 좌표 2000×1427, CT.lb 사용)
  const locBoxEl=l=>{const w=document.querySelector('.ctw');if(!w||!CT.lb[l])return null;const cls='tut-lb-'+l;let e=w.querySelector('.'+cls);
    if(!e){w.querySelectorAll('[class^="tut-lb-"]').forEach(x=>x.remove());e=document.createElement('div');e.className=cls;const [lx,ys]=CT.lb[l];
      e.style.cssText='position:absolute;pointer-events:none;left:'+((lx-70)/2000*100)+'%;width:'+(140/2000*100)+'%;top:'+((ys[0]-60)/1427*100)+'%;height:'+((ys[2]-ys[0]+120)/1427*100)+'%';w.appendChild(e);}
    return e;};
  const restSel=()=>{
    if(UI.prompt&&String(UI.prompt.title).includes('빈 장소 보너스')&&UI.bonusLoc)return locBoxEl(UI.bonusLoc);
    if(UI.prompt&&String(UI.prompt.title).includes('휴식 보너스')){const ls=UI.prompt.opts.filter(o=>String(o.k)[0]==='L').map(o=>String(o.k).slice(1));
      if(ls.length===1)return locBoxEl(ls[0]);return document.querySelector('.ctw');}
    return document.querySelector('.abar');};
  const actedIdle=()=>G&&G.phase==='play'&&canAct()&&!UI.prompt&&!UI.pickV&&!UI.busy&&P().acted;
  const logText='방금 한 행동의 결과는 <b>📜 기록</b>에 한 줄씩 남아요 (누가 무엇을 얻었는지, 잉크병 이동, 평판 변화 등). AI가 한 일도 여기서 볼 수 있어요.<ul><li>이해가 안 되는 일이 생기면 <b>기록을 먼저 확인</b>하세요.</li><li>확인했으면 이어서 <b>[턴 종료]</b>를 눌러요.</li></ul>';
  /* ===== 치료 준비 안내: 필요한 통찰 확인 → 끌어올리기 → 내담자 치료 ===== */
  const myCl=()=>{const c=me().cl[0];return c&&c.dr.length===2?c:null;}; // 아직 한 번도 치료 안 한 첫 내담자
  const prepActive=()=>G&&G.phase==='play'&&!G.over&&G.round>=2&&G.round<4&&!!myCl()&&!me().acted&&!mineOnTable();
  const dreamCost=()=>{const c=myCl();return c?dreamOf(c.dr[1]).cost:[];};
  const tokName=t=>LVN[+t[1]-1]+' '+QN[t[0]];
  const readyToTreat=()=>prepActive()&&canPay(me(),dreamCost());
  const nextRaise=()=>{ // 비용을 맞추려면 지금 끌어올려야 하는 칸 (한 번에 한 단계)
    const cost=[...dreamCost()].sort((a,b)=>+b[1]-+a[1]);const d=JSON.parse(JSON.stringify(me().dial));
    for(const t of cost){const q=t[0],lv=+t[1]-1;if(q==='A')return null;let ok=false;
      for(let l=lv;l<3&&!ok;l++)if(d[q][l]>0){d[q][l]--;ok=true;}
      if(ok)continue;
      for(let b=lv-1;b>=0;b--)if(d[q][b]>0)return{q,l:b,tok:t};
      return null;}
    return null;};
  const raiseKey=()=>{const n=nextRaise();return n?n.q+n.l:null;};
  const dialText=()=>'GFP'.split('').map(q=>QN[q]+' '+[0,1,2].map(l=>LVN[l][0]+me().dial[q][l]).join('/')).join(' · ');
  // 첫 번째 내담자 방에서 지금 치료할 꿈 카드(맨 위 발현몽)
  const dreamEl=()=>{const st=document.querySelector('.cdw.room .dstack');return (st&&st.firstElementChild)||document.querySelector('.cdw.room')||null;};
  let coffee0=null;
  const raiseDone=()=>coffee0==null?0:Math.max(0,Math.floor((coffee0-me().coffee)/2));
  const needRaiseCond=i=>()=>prepActive()&&!!nextRaise()&&me().coffee>=2&&raiseDone()===i&&!UI.prompt&&!UI.pickV&&!UI.busy;
  const freeBtn=()=>UI.freeOpen?(document.querySelector('[data-a="any"][data-v="e"]')||document.querySelector('.abar')):(document.querySelector('[data-a="freemenu"]')||document.querySelector('.abar'));
  // 내 개인 보드에서 「잉크병이 도착한 줄(효과 줄)」을 가리키는 투명 칸 (보드 좌표 1632×963, PB 사용)
  const inkBoardEl=()=>{const w=document.querySelector('.myb .pbw')||document.querySelector('.pbw');if(!w)return null;const i=me().ink;
    const cls='tut-pb'+i;let e=w.querySelector('.'+cls);
    if(!e){w.querySelectorAll('[class^="tut-pb"]').forEach(x=>x.remove());e=document.createElement('div');e.className=cls;
      let x0,y0,x1,y1;
      if(i>=1&&i<=3){x0=PB.ink[i][0]-70;x1=PB.coinX+70;y0=PB.sy[i-1]-8;y1=PB.sy[i-1]+PB.sh+8;}
      else if(i===0){x0=PB.ink[0][0]-70;x1=PB.coinX+70;y0=PB.topY-60;y1=PB.topY+60;}
      else{x0=PB.ink[4][0]-85;x1=PB.ink[4][0]+85;y0=PB.ink[4][1]-85;y1=PB.ink[4][1]+85;}
      e.style.cssText='position:absolute;pointer-events:none;left:'+(x0/PB.w*100)+'%;top:'+(y0/PB.h*100)+'%;width:'+((x1-x0)/PB.w*100)+'%;height:'+((y1-y0)/PB.h*100)+'%';w.appendChild(e);}
    return e;};
  const inkWhere=()=>{const i=me().ink;
    if(i>=1&&i<=3)return '잉크병이 내 보드의 <b>'+i+'번째 줄</b>에 도착했어요. <b>주황색으로 표시된 줄</b>에서 효과를 받아요:<ul><li><b>행 기본</b> — 잉크병 바로 옆의 아이콘 (행마다 달라요)</li><li>이 줄에 놓인 <b>노트 타일</b>의 효과 (타일이 있을 때)</li><li>줄을 모두 채웠다면 줄 끝의 <b>행 보너스</b></li></ul>';
    if(i===0)return '잉크병이 보드 <b>맨 위</b>에 도착했어요. <b>열 하나</b>를 골라 그 열의 타일 효과와 <b>열 보너스</b>를 받아요 (주황색 표시 줄).';
    return '잉크병이 <b>평판 칸</b>(보드 안쪽 동그란 칸)에 도착했어요. <b>평판 효과</b>를 발동해서 내 평판에 해당하는 <b>점수·커피·행동</b>을 받아요.';};
  const first=()=>G&&G.phase==='play'; // 본 게임이 시작된 뒤
  /* ===== 안내 카드를 닫아도 "지금 눌러야 할 버튼"에는 주황색 깜빡임이 계속 남아요 ===== */
  if(!document.getElementById('tut-pulse-css')){const st=document.createElement('style');st.id='tut-pulse-css';st.textContent='.tut-pulse{outline:3px solid #ff8a00!important;outline-offset:2px;border-radius:10px;box-shadow:0 0 0 4px rgba(255,138,0,.28),0 0 16px rgba(255,138,0,.85)!important;animation:tutp 1.2s ease-in-out infinite}';document.head.appendChild(st);}
  const optEl=cond=>{if(!UI.prompt)return null;const i=UI.prompt.opts.findIndex(cond);return i>=0?document.querySelector('.abar [data-a="pk"][data-v="'+i+'"]'):null;};
  const pulseTargets=()=>{
    const out=[];if(!G||G.over)return out;const q=s=>document.querySelector(s);
    if(UI.prompt){
      const t=String(UI.prompt.title);let e=null;
      if(t.includes('시작 일반 내담자'))e=optEl(o=>G.disp.pool[o.k]&&G.disp.pool[o.k].i===4);
      else if(t.includes('방 2에 들일')&&cl2Key())e=optEl(o=>o.k===cl2Key());
      else if(t.includes('잠재몽 위에 겹침')&&dr2Key())e=optEl(o=>o.k===dr2Key());
      else if(t.includes('발현몽 카드 선택'))e=optEl(o=>o.k===manKey());
      else if(t.includes('시작 노트 타일'))e=optEl(o=>o.k===FIX_TILE);
      else if(t.includes('시작 타일을 놓을 칸'))e=optEl(o=>o.k===0);
      else if(t.includes('말풍선 꼬리'))e=optEl(o=>o.k===tailNeed());
      else if(finalActive()&&t.includes('연구 카드 사용 또는 논문 발표'))e=optEl(o=>o.k==='u');
      else if(finalActive()&&t.includes('발표할 논문'))e=optEl(o=>o.k===FIN_T);
      else if(t.includes('논문 발표 준비')||t.includes('논문 발표 완료'))e=optEl(o=>true);
      else if(finalActive()&&t.includes('번째 볼륨'))e=optEl(o=>true);
      else if(R1()&&t.includes('가져올 타일')){const need=nbCnt()<=1?1:2;e=optEl(o=>o.k===need);}
      else if(R1()&&/ 효과 [0-9]+[/][0-9]+/.test(t))e=optEl(o=>o.k===1);
      else if(R1()&&t.includes('끌어올릴 통찰')){const r=raiseReq1();if(r)e=optEl(o=>o.k===r);}
      else if(R1()&&t.includes('타일을 놓을 칸'))e=optEl(o=>o.k===0);
      else if(R1()&&t.includes('통찰 억제'))e=optEl(o=>o.k==='coffee');
      else if(R1()&&t.includes('잉크병 효과')){const n=inkReq1(UI.prompt.opts);const i=UI.prompt.opts.findIndex(o=>n?String(o.t).includes(n):!o.dis);if(i>=0)e=document.querySelector('.abar [data-a="pk"][data-v="'+i+'"]');}
      else if(G.round===2&&t.includes('휴식 보너스')){const rk=restLocKey(UI.prompt.opts);e=optEl(o=>o.k===rk);}
      else if(G.round===2&&t.includes('빈 장소 보너스')){const sk=restSlotKey(UI.prompt.opts);e=optEl(o=>o.k===sk);}
      else if(t.includes('잉크병 이동 준비'))e=optEl(o=>true);
      else if(t.includes('번째 발동'))e=optEl(o=>true);
      else if(t.includes('일반 아이디어 배치'))e=optEl(o=>o.k===cntNeed());
      else if(t.includes('끌어올릴 통찰')&&prepActive()&&raiseKey())e=optEl(o=>o.k===raiseKey());
      else if(t.includes('내담자 치료 (')&&myCl())e=optEl(o=>o.k===0);
      else if(t.includes('잉크병 효과')){const i=UI.prompt.opts.findIndex(o=>!o.dis);if(i>=0)e=document.querySelector('.abar [data-a="pk"][data-v="'+i+'"]');}
      if(e)out.push(e);return out;}
    if(UI.pickV){if(finalActive())finVtx().forEach(x=>out.push(x));else if(G.round===1&&!me().acted)vtxList().forEach(x=>out.push(x));return out;}
    if(UI.busy)return out;
    if(G.phase==='draftC'||G.phase==='draftT'){if(canAct()){const b=q('[data-a="draft"]');if(b)out.push(b);}return out;}
    if(G.phase!=='play'||!canAct())return out;
    if(me().acted){const b=q('[data-a="end"]');if(b)out.push(b);return out;}
    let e=null;
    if(finalActive())e=q('[data-a="ideas"]');
    else if(guide1())e=q('[data-a="ideas"]');
    else if(guide2())e=q('[data-a="recall"]');
    else if(prepActive()){
      if(readyToTreat())e=q('[data-a="treat"]');
      else if(nextRaise()&&me().coffee>=2)e=UI.freeOpen?q('[data-a="any"][data-v="e"]'):q('[data-a="freemenu"]');}
    if(e)out.push(e);return out;};
  const pulseTick=()=>{try{finalInject();}catch(e){}document.querySelectorAll('.tut-pulse').forEach(x=>x.classList.remove('tut-pulse'));try{if(window.Tut&&Tut.active())pulseTargets().forEach(x=>x.classList.add('tut-pulse'));}catch(e){}};
  if(window.__umPulse)clearInterval(window.__umPulse);window.__umPulse=setInterval(pulseTick,300);
  const reportErr=(id,k,e)=>{try{(window.__umTutErr=window.__umTutErr||[]).push(id+'.'+k+': '+e.message);console.error('[튜토리얼]',id,k,e);if(!window.__umTutErrShown){window.__umTutErrShown=1;toast('튜토리얼 안내 오류('+id+'): '+e.message);}}catch(_){}};
  // 안내 하나의 계산이 실패해도 전체 안내가 멈추지 않도록 감싸 둬요
  const safeTips=arr=>arr.map(t=>{const o=Object.assign({},t);[['when',false],['until',false],['text',''],['title',t.id],['sel',null]].forEach(([k,fb])=>{const f=t[k];if(typeof f==='function')o[k]=(...a)=>{try{return f(...a);}catch(e){reportErr(t.id,k,e);return fb;}};});return o;});
  window.__umTutErr=[];window.__umTutErrShown=0;
  const TIPS=[
    /* ================= 1. 게임 소개 ================= */
    {id:'welcome',block:true,when:()=>G&&!!G.players,title:'📘 무의식 튜토리얼에 오신 걸 환영해요',
     text:'AI 1명과 <b>같은 판</b>(시작 카드와 타일이 매번 똑같아요)을 직접 하면서, 필요한 순간마다 설명해 드려요.<ul><li><b>주황색 테두리</b>로 반짝이는 곳이 지금 설명하는 부분이에요.</li><li>카드의 <b>[알겠어요]</b>를 누르면 다음 설명이 나와요. 놓친 설명은 <b>[안내 목록]</b>에서 다시 볼 수 있어요.</li><li>연습이니 마음껏 해 보세요. 위쪽 「나가기」로 언제든 끝낼 수 있어요.</li></ul>'},
    {id:'goal',block:true,when:()=>G&&!!G.players,title:'🎯 이 게임은 이런 게임이에요',
     text:'당신은 <b>정신분석가</b>예요. 해야 할 일은 크게 세 가지:<ol><li><b>내담자 치료</b> — 내담자의 꿈을 치료(💚 칸을 줄여 0으로)해서 <b>완치 점수</b>를 얻어요.</li><li><b>통찰 모으기</b> — 아이디어를 회의 테이블에 놓아 <b>통찰</b>을 만들고, 그걸 치료 비용으로 써요.</li><li><b>평판 쌓기</b> — 목표를 달성해서 <b>평판</b>을 올려요. 평판은 <b>프로이트를 움직이고, 게임의 끝을 정해요</b>.</li></ol>모든 점수를 합쳐 가장 높은 사람이 이겨요.'},

    /* ================= 2. 게임 준비 ================= */
    {id:'clientrule',block:true,when:()=>G&&G.phase==='draftC',title:'🛋️ 내담자와 "치료 칸 수" — 먼저 알아 두세요',
     text:'<ul><li><b>내담자 카드</b>: 💚 숫자(기본 치료 칸 수)와 <b>완치 점수</b>가 적혀 있어요.</li><li><b>상심의 막</b>: 내담자 카드 위에 덮인 <b>마음의 방어막</b>이에요. 막마다 💚 숫자가 있어서 그만큼 치료 칸이 <b>더해져요</b>. 막이 벗겨질 때 받는 <b>보상</b>도 막마다 달라요.</li><li>👉 <b>필요한 치료 칸 수 = 내담자 💚 + 상심의 막 💚</b> (예: 2 + 3 = 5칸)</li><li><b>꿈 카드</b>(잠재몽·발현몽): 통찰을 내고 <b>치료</b>하면 카드의 💚 수만큼 남은 칸이 줄어요.</li><li>남은 칸이 <b>3칸</b>에 도달하는 순간 상심의 막이 벗겨져 <b>카타르시스(보상)</b>, <b>0칸</b>이 되면 <b>완치</b>해서 점수를 얻어요.</li></ul>'},
    {id:'draftgo',when:()=>G&&(G.phase==='draftC'||G.phase==='draftT')&&canAct()&&!UI.prompt&&!UI.busy,until:()=>!!UI.prompt,sel:'[data-a="draft"]',title:'게임 준비',
     text:'본 게임 전에 <b>① 시작 내담자 → ② 발현몽 → ③ 시작 노트 타일</b>을 차례로 골라요. 위쪽의 <b>[진행]</b> 버튼을 눌러 시작하세요.'},
    {id:'draftC',when:ptitle('시작 일반 내담자'),until:gone(ptitle('시작 일반 내담자')),sel:()=>document.querySelector('[data-a="pk"][data-v="'+G.disp.pool.findIndex(c=>c.i===4)+'"]')||document.querySelector('.abar'),title:'① 시작 내담자 고르기 (표시된 카드)',
     text:()=>{const j=G.disp.pool.findIndex(c=>c.i===4),c=G.disp.pool[j],r=ROUTINE[4];return '<b>주황색으로 표시된 내담자</b>를 골라 주세요. 이 내담자는 💚 <b>'+r.th+'</b>칸 + 상심의 막 💚 <b>'+(c?c.g.th:'?')+'</b>칸 = <b>총 '+(r.th+(c?c.g.th:0))+'칸</b>을 치료하면 완치돼서 <b>'+r.vp+'점</b>을 얻어요. 고르면 <b>잠재몽</b> 카드 한 장이 자동으로 붙어요.<br><small>※ 튜토리얼에서는 항상 같은 카드를 고르게 돼요.</small>';}},
    {id:'draftM',when:ptitle('발현몽 카드 선택'),until:gone(ptitle('발현몽 카드 선택')),sel:()=>document.querySelector('[data-a="pk"][data-v="'+G.disp.manifest.indexOf(18)+'"]')||document.querySelector('.abar'),title:'② 발현몽 카드 고르기 (표시된 카드)',
     text:'내담자 한 명은 <b>잠재몽(자동) + 발현몽(내가 고름)</b> 두 장의 꿈으로 치료해요. 각 선택지는 <b>비용(통찰) ▶ 💚 칸 수</b>예요: 비용을 내고 치료하면 <b>💚 수만큼</b> 남은 칸이 줄어요. <b>주황색으로 표시된 발현몽</b>(비용이 적은 💚2짜리)을 골라 주세요. 마우스를 올리면 효과 설명이 나와요.<br><br>🔖 <b>문양 맞추기 보너스</b>: 발현몽 카드에 있는 <b>문양</b>이 내담자 위 <b>상심의 막 카드의 문양과 똑같으면</b>, 그 발현몽으로 치료할 때 <b>하트 모양 상자 1개</b>를 추가로 얻어요. 발현몽을 고를 때 막의 문양도 함께 살펴보세요!<br><small>※ 튜토리얼에서는 항상 같은 카드를 고르게 돼요.</small>'},
    {id:'draftgoT',when:()=>G&&G.phase==='draftT'&&canAct()&&!UI.prompt&&!UI.busy,until:()=>!!UI.prompt||(G&&G.phase!=='draftT'),sel:'[data-a="draft"]',title:'게임 준비 — 마지막 선택',
     text:'시작 내담자와 발현몽 고르기를 마쳤어요. 이제 마지막으로 <b>③ 시작 노트 타일</b>을 골라 내 보드에 놓아요. 깜빡이는 <b>[진행]</b> 버튼을 눌러 주세요.'},
    {id:'draftT',when:ptitle('시작 노트 타일'),until:gone(ptitle('시작 노트 타일')),sel:()=>document.querySelector('[data-a="pk"][data-v="'+[...(UI.prompt?UI.prompt.opts:[])].findIndex(o=>o.k===6)+'"]')||document.querySelector('.abar'),title:'③ 시작 노트 타일 (표시된 타일)',
     text:'<b>노트 타일</b>은 내 보드(노트)에 놓는 타일이에요. 시작 타일은 <b>내 교수의 시작 장소</b>와 <b>시작 통찰</b>을 정해 줘요. <b>주황색으로 표시된 타일</b>을 골라 주세요. 고른 뒤 내 보드 <b>1열(맨 왼쪽 세로줄)의 1·2·3번째 칸 중 한 곳</b>에 놓아요.<br><small>※ 튜토리얼에서는 항상 같은 타일을 고르게 돼요.</small>'},
    {id:'draftPlace',when:ptitle('시작 타일을 놓을 칸'),until:gone(ptitle('시작 타일을 놓을 칸')),sel:'.pbw',title:'노트 보드에 놓기 (첫 번째 칸)',
     text:'내 보드의 <b>빛나는 빈칸</b>(1열의 1~3번째 칸)이 놓을 수 있는 자리예요. 튜토리얼에서는 <b>맨 위 첫 번째 칸</b>에 놓아 주세요 (위 버튼 [1열 · 1번째 칸]이나 보드의 칸을 눌러요).<ul><li>노트 보드는 <b>3×3 칸</b>이에요.</li><li><b>가로·세로 한 줄을 모두 채우면</b> 줄 보너스를 받아요. 게임이 끝날 때도 <b>완성한 줄</b>마다 점수가 있어요.</li></ul>'},

    /* ================= 3. 보드 둘러보기 (내 차례가 되면 차례로) ================= */
    {id:'table',when:myTurn,sel:'.mtw',title:'④ 회의 테이블 — 아이디어를 놓는 곳',
     text:'아이디어(내 말)를 판의 <b>꼭짓점</b>에 놓아요. 놓으면 그 꼭짓점을 둘러싼 <b>행동칸</b> 중 하나를 골라 <b>말풍선 꼬리</b>로 가리켜요. 그 행동이 발동돼요.<ul><li>☕1 / ☕2 / ☕3 → <b>노트 타일</b> 받기 (커피를 많이 낼수록 좋은 타일)</li><li><b>끌어올리기 2회 + 이동 1회</b> (통찰 다이얼 조작)</li><li><b>연구 카드</b> 사용·획득 / 논문 발표</li><li><b>교수 이동</b>: 시계 방향으로 <b>1칸 또는 2칸</b>, 또는 <b>프로이트가 있는 장소로 바로</b> 이동 (이동한 장소의 효과가 발동돼요)</li><li><b>저심도 통찰 3개 생성</b> (성장·자유·열정)</li><li><b>프로이트</b> 1~3칸 이동</li></ul>같은 행동칸을 가리킨 내 아이디어가 이미 있으면 그 칸은 쓸 수 없어요.'},
    {id:'turn',when:myTurn,sel:'.abar',title:'⑤ 내 차례 — 이 막대가 행동 막대예요',
     text:'게임 화면 위쪽의 <b>행동 막대</b>에서 모든 행동을 해요. 내 차례에는 <b>주 행동을 딱 하나</b>만 해요:<ul><li><b>아이디어 제시</b> — 회의 테이블에 아이디어를 놓고 행동을 발동</li><li><b>아이디어 회수</b> — 놓았던 아이디어를 되찾고 <b>휴식 보너스</b> 받기</li><li><b>내담자 치료</b> — 통찰을 내고 내담자의 💚 칸 줄이기</li></ul><b>자유행동</b>은 주 행동 전후 언제든 할 수 있어요. 다 했으면 <b>[턴 종료]</b>를 눌러요.'},
    {id:'city',when:myTurn,sel:'.ctw',title:'⑥ 빈(Wien) 지도 — 프로이트와 6개 장소',
     text:'지도의 <b>프로이트 말</b>은 6개 장소를 <b>시계 방향</b>으로 돌아요.<ul><li>프로이트가 어떤 장소에 <b>도착하면 그 장소의 효과</b>가 발동돼요 (이동시킨 사람이 받아요).</li><li>프로이트는 <b>① 테이블의 「프로이트 이동」 행동</b>, 또는 <b>② 평판이 오를 때 특정 칸에 도달하면</b> 움직여요.</li><li>지도 옆의 <b>평판 트랙</b>은 아래에서 따로 설명할게요.</li></ul>장소는 <b>교수</b>가 있는 곳에 따라 쓸 수 있는 보너스·태그가 달라요.'},
    {id:'goals',when:myTurn,sel:'.gbox',title:'⑦ 장소 목표 — 달성하면 "평판"을 얻어요',
     text:'<b>목표 카드</b>는 조건을 가장 먼저 맞춘 사람이 가져가요 (예: 사례연구 내담자 2명 완치, 논문 2개 발표, 노트 2열 완성 …).<ul><li>⚠️ 목표 달성의 보상은 <b>점수가 아니라 「평판 +1」</b>이에요!</li><li>각 목표는 한 명만 달성할 수 있으니 <b>먼저 맞추는 게 중요</b>해요.</li><li>목표에 적힌 <b>장소 태그</b>는 최종 점수의 「서로 다른 장소 태그」 계산에도 쓰여요.</li></ul>'},
    {id:'rep',when:myTurn,sel:repTrack,title:'⭐ 평판이 오르면 일어나는 일 (중요!)',
     text:'<b>내 평판이 +1</b> 오르면, 그와 <b>동시에 프로이트의 평판도 +1</b> 올라요. 둘이 <b>같이 전진</b>해요.<ul><li><b>내 평판</b>이 높을수록 <b>「평판 효과」</b>(잉크병 마지막 칸 등)를 발동할 때 받는 <b>점수·커피·행동</b>이 커져요 (<b>평판 0: 1점+☕2, 평판 1~3: 3점+☕1, 4~6: 6점, 7~9: 10점</b> — 지도 위쪽의 <b>주황색 띠</b>가 평판 트랙 보상이에요). 내 평판이 <b>9 이상</b>이면 더 못 오르는 대신 <b>+3점</b>을 받아요.</li><li><b>프로이트 평판</b>(트랙 위의 공용 말)은 모두가 함께 올려요. <b>2·3·4·7·8·9칸에 새로 도달</b>하면 프로이트 말이 <b>도시에서 시계 방향으로 한 칸 이동</b>해요. (내 평판이 이 칸에 도달해도 마찬가지예요.) 이때는 <b>장소 효과가 발동하지 않아요</b> — 대신 프로이트가 선 장소가 바뀌어서 <b>「프로이트가 있는 장소로 이동」</b> 행동의 목적지와 <b>장소 효과의 인물 수</b>가 달라져요.</li><li><b>프로이트 평판이 10</b>이 되면 <b>종료 신호</b>! 올린 사람은 <b>+3점</b>, 그리고 <b>이번 라운드 + 한 라운드 더</b> 하고 게임이 끝나요.</li></ul>'},
    {id:'repend',when:myTurn,sel:'.ctw',title:'🏁 평판과 최종 점수',
     text:'게임이 끝나면 <b>평판 순위</b>로 보너스를 받아요: <b>평판 1위는 (논문 수 + 완치 수) × 2점</b>, <b>2위는 × 1점</b>, 그 아래는 0점. 동점이면 <b>먼저 그 평판에 오른 사람</b>이 앞서요.<br>그래서 평판은 <b>① 프로이트를 움직이고 ② 게임을 끝내는 시계이고 ③ 최종 점수의 열쇠</b>예요. 너무 늦게 올리면 손해예요!'},
    {id:'treat',when:myTurn,sel:box('논문'),title:'⑧ 논문 — 발표해서 점수 얻기',
     text:'<b>논문</b>은 <b>연구 카드 / 테이블 행동</b>으로 <b>발표</b>해요. 논문 수는 <b>평판 순위 보너스</b>(위 설명)와 <b>목표 「논문 2개 발표」</b>에도 쓰여요. 본인색상 통찰을 비용으로 제출해야하니 확인해 보세요.'},
    {id:'clients',when:myTurn,sel:box('내담자 · 꿈'),title:'⑨ 내담자 · 꿈 · 연구 전시',
     text:'내담자(일반/사례연구), 발현몽, 연구 카드가 <b>전시</b>돼 있어요. 내 <b>턴 종료</b> 때 내담자 방이 비어 있으면 여기서 <b>새 내담자를 영입</b>해요. 연구카드는 손에서 내려 둘 때 보너스 보상을 받아요.'},
    {id:'myboard',when:myTurn,sel:box('통찰 다이얼'),title:'⑩ 내 보드 — 통찰 다이얼',
     text:'<b>통찰</b>은 <b>성장·자유·열정</b> 세 색, <b>저심도·중심도·고심도</b> 세 단계로 쌓여요.<ul><li>아이디어로 <b>저심도</b>를 만들고, 「끌어올리기」로 <b>중심도→고심도</b>로 올려요.</li><li><b>높은 단계의 통찰은 낮은 단계 통찰 대신 사용할 수 있어요.</b></li><li>「중앙」은 내가 쓸 수 있는 <b>통찰 더미</b>예요. 처음에는 <b>기본 통찰 7개</b>로 시작하고, 바닥나면 다이얼의 것을 빼서 써야 해요.</li><li><b>본인 색상 통찰</b>은 보드에서 <b>해금</b>하면 다이얼에 추가할 수 있어요. 최대 <b>6개</b>까지 추가할 수 있어요.</li></ul>'},
    {id:'clientroom',when:myTurn,sel:box('내담자 방'),title:'⑪ 내담자 방 — 치료하는 곳',
     text:'내가 치료 중인 <b>내담자 두 명</b>(잠재몽 + 발현몽 카드)이 있는 곳이에요. 각 꿈 카드의 <b>비용(통찰)</b>을 내면 <b>💚 칸</b>이 줄어들고(꿈 카드의 💚 수만큼), <b>0이 되면 완치</b>예요. 완치하면 점수를 얻고 그 내담자는 <b>완치 목록</b>으로 가요. 완치 수는 <b>목표·평판 순위 보너스</b>에도 쓰여요.'},
    {id:'resboard',when:myTurn,sel:box('연구 카드'),title:'⑫ 연구 카드',
     text:'<b>손패</b>는 나만 볼 수 있어요. 카드를 <b>손에서 내려 두면(사용)</b> 「사용 중」에 놓이고, 그때 카드의 <b>보너스 보상</b>을 받아요. 테이블의 「연구 카드」 행동으로 새 카드를 얻거나 사용해요.'},
    {id:'chips',when:myTurn,sel:'.abar',title:'⑬ 맨 위 칩 읽는 법',
     text:'행동 막대의 칩들: <b>점수 · 평판 · 커피(☕) · 하트 모양 상자(💚) · 기발한 아이디어(💡) · 아이디어 말</b>이에요.<ul><li><b>☕ 커피</b>: 자유행동·노트 타일 구입에 써요.</li><li><b>💚 하트 모양 상자</b>: 턴 종료 때 사용해 내담자의 💚 칸을 줄여요. 자유행동으로 <b>2점</b>으로 바꿀 수도 있어요.</li><li><b>기발한 아이디어</b>: 내 아이디어 대신 회의 테이블에 배치 할 수 있고 턴 종료시 사라져요.</li></ul>'},

    /* ================= 4. 따라 하기 ================= */
    {id:'g1',when:guide1,until:()=>!guide1(),sel:'[data-a="ideas"]',title:'🔨 따라 해 보기 ① 아이디어 제시',
     text:'첫 행동은 <b>[아이디어 제시]</b>예요. 아이디어 말(3개 보유중)을 회의 테이블에 놓고 효과를 얻어요.<br>이번 턴에는 <b>커피 ☕로 노트 타일을 얻는 행동</b>을 해 볼 거예요. 지금 눌러 보세요!'},
    {id:'g1v',when:()=>guide1v(),until:()=>!UI.pickV,sel:vtxSel,title:'놓을 자리 고르기',
     text:'회의 테이블의 <b>반짝이는 꼭짓점</b>을 누르세요. 맨 윗줄의 이 꼭짓점은 <b>「☕2 → 타일+배너 효과」</b> 행동칸을 가리킬 수 있어요 (내 ☕ 5개 중 2개를 내고 노트 타일을 얻는 행동).<br><br>📌 <b>잉크병 이동 칸 수</b>는 놓는 꼭짓점의 <b>줄</b>로 정해져요. 테이블 오른쪽 끝의 <b>잉크병 그림 개수</b>가 그 줄의 이동 칸 수예요 (위에서부터 1·2·3·4번째 줄 = 1·2·3·4칸). 맨 윗줄이니 잉크병은 <b>1칸</b>만 움직여요.'},
    {id:'g1tail',when:ptitle('말풍선 꼬리'),until:gone(ptitle('말풍선 꼬리')),sel:optBtn(1),scroll:false,title:'가리킬 행동 고르기',
     text:'꼭짓점 둘레의 행동칸 중 <b>가리킬 행동</b>을 골라요. <b>「☕2 → 타일+배너 효과」</b>를 누르세요. ☕2를 내고 <b>노트 타일 1개</b>를 가져오면서, 타일 아래의 <b>배너 효과</b>도 바로 받는 행동이에요. 한 번 가리킨 행동은 다시 못 골라요.'},
    {id:'g1count',when:ptitle('일반 아이디어 배치'),until:gone(ptitle('일반 아이디어 배치')),sel:optBtn(2),scroll:false,title:'아이디어 몇 개?',
     text:'<b>일반 아이디어를 몇 개</b> 놓을지 골라요. <b>개수만큼 그 행동이 여러 번</b> 발동돼요(한 번에 합쳐 최대 2개). 대신 놓은 아이디어 말은 <b>내 손을 떠나</b> 회수해야 돌아와요. <b>「일반 2개」</b>를 누르면 ☕2짜리 행동을 <b>두 번</b> 해서 <b>타일 2개</b>를 얻어요 (☕ 4개 사용).'},
    {id:'bright',when:ptitle('기발한 아이디어 배치'),until:gone(ptitle('기발한 아이디어 배치')),sel:'.abar',title:'기발한 아이디어 💡',
     text:'<b>기발한 아이디어</b>는 일반 아이디어와 같이 한 개로 세지만 내 <b>아이디어 말을 쓰지 않아요</b>. 일반을 0개로 하고 기발한 것만 놓을 수도 있어요. 지금 없으면 그냥 넘어가세요.'},
    {id:'g1inkwhy',when:()=>ptitle('번째 발동')()&&mineOnTable(),until:gone(ptitle('번째 발동')),sel:inkSel,title:'🖋️ 왜 잉크병이 이만큼 움직일까?',
     text:()=>{const vy=myRowVy(),n=vy==null?'?':BOARD.inkRows[vy];return '방금 아이디어를 놓은 곳은 테이블의 <b>위에서 '+(vy==null?'?':vy+1)+'번째 줄</b>이에요. 테이블 오른쪽 끝에 <b>주황색으로 표시된 잉크병 그림('+n+'개)</b>이 이 줄의 이동 칸 수예요.<ul><li>행동을 모두 발동한 뒤, 내 개인 보드의 <b>잉크병이 '+n+'칸</b> 움직여요.</li><li>잉크병이 도착한 칸의 <b>효과</b>를 받아요.</li><li>위쪽 줄일수록 적게 움직이고, 아래쪽 줄일수록 많이 움직여 <b>더 빨리 효과를 받아요</b>.</li></ul>';}},
    {id:'g1fire',when:ptitle('1번째 발동'),until:gone(ptitle('번째 발동')),sel:'.abar',title:'행동 발동',
     text:'놓은 개수만큼 차례로 <b>발동</b>할지 물어봐요. <b>[발동]</b>을 누르면 효과를 받아요. 효과가 필요 없으면 [발동 안 함]도 돼요.'},
    {id:'g1pool',when:ptitle('중앙 통찰이 없어요'),until:gone(ptitle('중앙 통찰이 없어요')),sel:'.abar',title:'중앙 통찰이 바닥났어요',
     text:'새 통찰은 <b>중앙 더미</b>에서 가져와요. 중앙이 비면 <b>내 다이얼의 통찰 하나를 빼서</b> 쓰게 돼요(다른 색으로 바꿔 놓는 셈). 행동 전에 <b>중앙 통찰 수</b>(통찰 다이얼 제목의 숫자)를 보면 좋아요. 아무거나 골라도 돼요.'},
    {id:'tileI',when:()=>R1()&&ptitle('가져올 타일')()&&nbCnt()<=1,until:gone(ptitle('가져올 타일')),sel:optBtn(1),scroll:false,title:'🗒️ ① I번 타일 가져오기',
     text:()=>'<b>노트 타일</b>은 두 부분으로 되어 있어요.<ul><li><b>배너(타일 아래 줄)</b> — 타일을 <b>가져오는 순간</b> 바로 받는 효과예요. 이 타일은 <b>'+(LN[bannerLoc()]||'장소')+'</b> 배너라서, <b>'+(LN[bannerLoc()]||'장소')+'의 장소 효과</b>를 한 번 발동해요.</li><li><b>본 효과(타일 위 줄)</b> — 내 보드에 놓은 뒤, <b>잉크병이 그 타일이 있는 줄·열에 도착했을 때</b> 발동해요. 앞쪽의 비용(통찰)을 내고 오른쪽의 효과를 받아요.</li></ul>고를 수 있는 건 <b>I번(레벨 1)</b>과 <b>II번(레벨 2)</b> 타일이에요. 먼저 <b>주황색 I번 타일</b>을 누르세요.'},
    {id:'tileIfx',when:()=>R1()&&/ 효과 \d+\/\d+/.test(UI.prompt?String(UI.prompt.title):'')&&nbCnt()<=1,until:()=>!UI.prompt||!/ 효과 \d+\/\d+/.test(String(UI.prompt.title)),sel:optBtn(1),scroll:false,title:()=>'🏛️ '+(LN[bannerLoc()]||'장소')+' 장소 효과 받기',
     text:'배너 덕분에 <b>장소 효과</b>를 받아요. 장소마다 3가지 중 <b>하나</b>를 골라요 (지도의 해당 장소에도 같은 효과가 적혀 있어요).<ul><li>저심도 통찰 1개 생성</li><li><b>통찰 끌어올리기</b> — 통찰 1개를 한 단계 위로 (저→중→고)</li><li>비용을 내고 연구 카드 획득</li></ul>가운데 <b>「통찰 끌어올리기」</b>를 누르세요.'},
    {id:'raiseA',when:()=>R1()&&ptitle('끌어올릴 통찰')()&&raiseReq1()==='G0',until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn('G0')(),scroll:false,title:'⬆️ 끌어올리기 — 성장 저심도 → 중심도',
     text:'<b>끌어올리기</b>는 내 다이얼의 통찰 1개를 <b>한 단계 높은 심도</b>로 올리는 거예요 (◇저심도 → ⬡중심도 → ○고심도). 높은 심도의 통찰이 있어야 어려운 꿈을 치료할 수 있어요.<br>주황색 <b>「성장 ◇저심도」</b>를 눌러 <b>성장 중심도</b>를 만들어요.'},
    {id:'place1',when:()=>R1()&&ptitle('타일을 놓을 칸')()&&nbCnt()===1,until:gone(ptitle('타일을 놓을 칸')),sel:()=>document.querySelector('.myb .pbw')||document.querySelector('.pbw'),scroll:false,title:'🗒️ 타일 놓기 — 원하는 빈 칸에',
     text:'가져온 타일은 <b>내 보드의 빈 칸</b>에 놓아요. <b>어느 빈 칸에 놓아도 돼요</b>. 이 튜토리얼에서는 시작 타일 옆인 <b>1행 2번째 칸</b>을 추천해요 (아래 버튼을 누르거나 보드의 빛나는 칸을 눌러도 돼요).<br><br>💡 타일 본 효과의 <b>비용</b>(예: 통찰 1개)은 효과를 쓸 때 내는데, 낸 통찰은 <b>내 다이얼에서 빠져 「중앙」으로 돌아가요</b> (통찰 다이얼 제목의 <b>중앙 ○개</b>가 늘어요). 중앙에 있는 통찰은 나중에 다시 새 통찰을 만들 때 쓰여요.'},
    {id:'tileII',when:()=>R1()&&ptitle('가져올 타일')()&&nbCnt()===2,until:gone(ptitle('가져올 타일')),sel:optBtn(2),scroll:false,title:'🗒️ ② II번 타일 가져오기',
     text:'타일이 <b>다시 깔렸어요!</b> 방금 가져간 자리에 새 I번 타일이 채워져서 <b>I번을 또 가져올 수도 있어요</b>. 이번에는 더 강한 <b>II번 타일</b>을 가져와요.<ul><li><b>배너</b>: 자유 중심도 통찰 1개를 바로 얻어요.</li><li><b>본 효과</b>: 중심도 통찰 1개를 내고 <b>하트 모양 상자</b> 1개를 얻어요.</li></ul>주황색 <b>II번 타일</b>을 누르세요.'},
    {id:'place2',when:()=>R1()&&ptitle('타일을 놓을 칸')()&&nbCnt()===2,until:gone(ptitle('타일을 놓을 칸')),sel:()=>document.querySelector('.myb .pbw')||document.querySelector('.pbw'),scroll:false,title:'🗒️ 타일 놓기 — 원하는 빈 칸에',
     text:'이번에도 <b>원하는 빈 칸</b>에 놓을 수 있어요 (추천: <b>1행 3번째 칸</b>). 이 타일의 비용으로 낼 <b>중심도 통찰도 효과를 쓸 때 내 다이얼에서 빠져 중앙으로 가요</b>.<br>1행이 3칸 모두 채워지면 <b>행 완성!</b> → <b>내 색 통찰이 해금</b>되고, 잉크병이 이 줄에 도착할 때 <b>행 보너스</b>도 받을 수 있어요.'},
    {id:'inkgo',when:()=>R1()&&ptitle('잉크병 이동 준비')(),until:gone(ptitle('잉크병 이동 준비')),sel:()=>{const e=inkSel();return (e&&e.getBoundingClientRect().height>=20)?e:inkBoardEl();},scroll:false,title:'🖋️ 왜 잉크병이 움직일까요?',
     text:()=>{const vy=myRowVy(),n=vy==null?'?':BOARD.inkRows[vy];return '노트 타일을 가져와 내 보드에 놓기만 해서는 <b>타일 본 효과가 발동하지 않아요</b>. 아이디어를 놓는 행동의 마지막에 내 보드의 <b>잉크병이 움직이고</b>, <b>잉크병이 도착한 줄의 효과</b>(그 줄의 노트 타일 · 행 기본 · 행 보너스)를 받는 규칙이에요.<ul><li>이동 칸 수 = 내가 아이디어를 놓은 줄 오른쪽의 <b>잉크병 그림 개수</b> (회의 테이블 오른쪽 끝, 지금은 <b>'+n+'칸</b>)</li><li>잉크병은 내 보드의 <b>0(맨 위) → 1행 → 2행 → 3행 → 평판 칸</b> 순서로 돌아요. 주황색으로 표시된 <b>보드 맨 위(0)</b>에서 출발해 <b>'+n+'칸</b> 움직이면 <b>1행</b>에 도착해요.</li></ul>그래서 방금 1행에 타일을 3개 채운 거예요. 아래 버튼을 눌러 잉크병을 움직여 보세요!';}},
    {id:'g1ink',when:()=>ptitle('잉크병 효과')()&&R1(),until:gone(ptitle('잉크병 효과')),sel:inkBoardEl,title:'🖋️ 잉크병이 1칸 움직였어요 — 노트 효과 발동!',
     text:()=>'잉크병이 맨 윗줄 기준 <b>1칸</b> 움직여 내 보드의 <b>1번째 줄(1행)</b>에 도착했어요. <b>주황색으로 표시된 줄</b>의 효과를 받아요:<ul><li><b>노트 타일 3개</b> (열1 시작 타일 · 열2 I번 타일 · 열3 II번 타일) — 이 줄에 놓인 타일이 모두 발동해요</li><li><b>행 기본</b> (잉크병 옆 아이콘: 성장 저심도 1개)</li><li><b>행 보너스</b> (줄을 완성해서: 끌어올리기 1회)</li></ul><b>이 효과들은 원하는 순서대로</b> 눌러서 발동할 수 있어요.<br><br>이번에는 <b>① 열1(시작 타일)</b> → <b>② 열3(II번 타일)</b> 순서로 눌러 보세요. 시작 타일은 성장 저심도 1개를 내고 <b>끌어올리기 2번</b>을 해 주고, II번 타일은 중심도 통찰을 내고 <b>하트</b>를 줘요.'},
    {id:'raiseB',when:()=>R1()&&ptitle('끌어올릴 통찰')()&&raiseReq1()==='G1',until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn('G1')(),scroll:false,title:'⬆️ 끌어올리기 ① 성장 → 고심도',
     text:'시작 타일의 끌어올리기 <b>첫 번째</b>예요. 아까 만든 <b>성장 ⬡중심도</b>를 눌러 <b>성장 ○고심도</b>로 올려요. 이렇게 <b>고심도 성장</b>이 만들어져요!'},
    {id:'raiseC',when:()=>R1()&&ptitle('끌어올릴 통찰')()&&raiseReq1()==='F0',until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn('F0')(),scroll:false,title:'⬆️ 끌어올리기 ② 자유 → 중심도',
     text:'<b>두 번째</b> 끌어올리기예요. <b>자유 ◇저심도</b>를 눌러 <b>자유 ⬡중심도</b>로 올려요. 이제 <b>중심도 자유</b>가 2개가 됐어요.'},
    {id:'heartTile',when:()=>R1()&&ptitle('잉크병 효과')()&&inkReq1(UI.prompt.opts)==='열3 타일',until:gone(ptitle('잉크병 효과')),sel:inkBoardEl,title:'💚 이제 II번 타일(열3) — 중심도 자유로 하트 만들기',
     text:'<b>열3 타일</b>을 누르면 <b>중심도 통찰 1개</b>를 내고(다이얼에서 빠져 <b>중앙</b>으로 가요) <b>하트 모양 상자 1개</b>를 얻어요. 방금 만든 <b>중심도 자유</b> 중 하나를 쓰게 돼요. 그래도 중심도 자유가 1개 남아요!<br>하트 모양 상자는 <b>턴 종료 때 내담자 치료(치료 칸 1칸 줄이기)</b>에 쓸 수 있어요.'},
    {id:'raiseD',when:()=>R1()&&ptitle('끌어올릴 통찰')()&&raiseReq1()==='F1',until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn('F1')(),scroll:false,title:'⬆️ 마지막 끌어올리기 — 자유 중심도 → 고심도',
     text:'<b>행 보너스</b>(줄을 완성하면 받는 끌어올리기)예요. <b>자유 ⬡중심도</b>를 눌러 <b>자유 ○고심도</b>로 올려요. <b>높은 심도의 통찰은 낮은 심도 대신 쓸 수 있어서</b>, 고심도 자유는 중심도 자유가 필요한 꿈에도 쓸 수 있어요.'},
    {id:'heartUse',when:()=>ptitle('하트 모양 상자 사용')()&&G.round===1,until:gone(ptitle('하트 모양 상자 사용')),sel:'.abar',title:'💚 하트 모양 상자 사용',
     text:'턴을 마칠 때, 가지고 있는 <b>하트 모양 상자</b>를 내담자 치료에 쓸 수 있어요. 내담자를 고르면 <b>치료 칸이 1칸</b> 줄어요. 방금 만든 하트를 첫 내담자(방 1)에게 써 보세요!'},
    {id:'inkRest',when:()=>R1()&&ptitle('잉크병 효과')()&&!inkReq1(UI.prompt.opts)&&me().hsb>=1,until:gone(ptitle('잉크병 효과')),sel:'.abar',title:'✅ 고심도 성장 + 중심도 자유 완성!',
     text:'이제 <b>내 다이얼</b>에 <b>고심도 성장 ○</b>과 <b>중심도 자유 ⬡</b>이 있어요. 나중에 치료할 꿈 카드의 비용이 바로 이 조합이에요!<br>남은 <b>열2 타일 → 행 기본 → 행 보너스</b>도 차례로 눌러 받아요. (열2 타일의 통찰 비용은 <b>☕ 커피 1</b>로 대신 낼 수 있어요.) 마지막 <b>행 보너스</b>의 끌어올리기로 마무리해요.'},
    {id:'g1ink_old',when:ptitle('잉크병 이동'),until:gone(ptitle('잉크병 이동')),sel:'.abar',title:'잉크병 이동',
     text:'아이디어를 놓은 <b>줄</b>(테이블 오른쪽 잉크병 그림 개수)에 따라 <b>잉크병</b>이 정해진 칸만큼 움직이고, 도착한 칸의 <b>효과</b>를 받아요. <b>기발한 아이디어</b>가 있으면 1개당 이동을 ±1칸 조절할 수 있어요. 안내에 따라 효과를 눌러 마무리하세요.'},
    {id:'log1',when:()=>actedIdle()&&mineOnTable(),sel:box('기록'),title:'📜 기록 확인하기',
     text:logText},
    {id:'acted',when:()=>G&&G.phase==='play'&&canAct()&&!UI.prompt&&!UI.pickV&&P().acted,sel:'[data-a="end"]',title:'턴 종료',
     text:'주 행동을 했어요! 더 할 자유행동이 없으면 <b>[턴 종료]</b>를 눌러요. 종료하면 <b>하트 모양 상자 사용</b> → <b>내담자 영입</b> → 다음 사람 차례예요. 잘못했다면 <b>[↩ 되돌리기]</b>로 직전 행동을 취소할 수 있어요 (카드를 새로 뽑은 뒤에는 안 돼요).'},
    {id:'g2',when:guide2,sel:'[data-a="recall"]',title:'😴 따라 해 보기 ② 아이디어 회수',
     text:'테이블에 놓아 둔 아이디어(내 아이디어 말이 줄었어요)를 <b>되찾아야</b> 다시 쓸 수 있어요. <b>[아이디어 회수]</b>를 눌러 보세요. 회수하면 아이디어 말이 다시 돌아오고, <b>휴식 보너스</b>(장소 보너스 → 노트 타일)도 받아요.'},
    {id:'g2rest',when:restP,until:()=>!restP(),sel:restSel,title:'휴식 보너스 받기',
     text:'회수하면 놓아 둔 아이디어 <b>자리 수만큼 ☕</b>을 받고, 이어서 <b>휴식 보너스</b>를 받아요.<ul><li>① <b>장소 보너스 고르기</b> — 고를 수 있는 장소는 <b>내 교수가 있는 장소</b>와 <b>프로이트가 있는 장소</b> 두 곳뿐이에요 (그중 빈 보너스 칸이 남은 곳). 그래서 <b>교수를 어디에 두느냐</b>가 중요해요! 지도에서 내 교수와 프로이트 말의 위치를 확인하세요.</li><li>② 그 장소의 <b>빈 보너스 칸</b> 고르기 — 칸마다 효과가 달라요. 한 번 차지한 칸은 다른 플레이어가 쓸 수 없어요.</li><li>③ 칸에 적힌 <b>효과</b>를 받아요 (예: 노트 타일을 가져와서 내 보드 3×3의 <b>빈칸</b>에 놓기). 타일은 가로·세로 줄을 채우면 더 큰 효과가 생겨요.</li></ul><br>👉 <b>이번에는</b> ① 주황색으로 표시된 <b>장소</b>(보통 내 교수가 있는 도서관)를 고르고, ② 지도에서 <b>다른 사람이 이미 덮어 둔 칸은 쓸 수 없으니</b> 주황색으로 표시된 <b>빈 칸</b>을 골라 주세요.<br><b>주황색 테두리</b>는 지금 고른 보너스가 있는 곳(지도의 <b>장소 보너스 칸</b>)이에요. 안내대로 하나씩 눌러 보세요.'},
    {id:'log2',when:()=>actedIdle()&&!mineOnTable()&&G.round>=2,sel:box('기록'),title:'📜 기록 확인하기',
     text:logText},
    {id:'end2',when:()=>actedIdle()&&!mineOnTable()&&G.round>=2,sel:'[data-a="end"]',title:'턴 종료 — 회수를 마쳤어요',
     text:'회수한 아이디어 말이 돌아왔고, 놓아 둔 자리 수만큼 ☕도 받았어요. 휴식 보너스까지 받았다면 이번 턴 행동은 끝이에요. 더 할 <b>자유행동</b>(☕2 끌어올리기 등)이 없으면 <b>[턴 종료]</b>를 눌러요.<ol><li>하트 모양 상자 사용</li><li>내담자 영입 (내담자 방이 비어 있으면)</li><li>다음 플레이어(AI) 차례</li></ol>잘못 눌렀다면 <b>[↩ 되돌리기]</b>로 직전 행동을 취소할 수 있어요.'},
    {id:'g3need',when:()=>prepActive()&&myTurn(),sel:dreamEl,title:'🎯 치료 준비 ① 필요한 통찰 확인',
     text:()=>{coffee0=me().coffee;const names=dreamCost().map(tokName);const ok=canPay(me(),dreamCost());
       return '이제 <b>내담자를 치료</b>해 볼게요. 치료하려면 꿈 카드의 <b>비용(통찰)</b>을 내야 해요.<br>👉 <b>주황색으로 표시된 카드</b>가 지금 치료할 <b>발현몽</b>이에요. 카드의 <b>왼쪽(▶ 앞쪽)에 그려진 통찰 아이콘이 비용</b>이고, 오른쪽의 💚는 치료되는 칸 수예요.<ul><li>이 발현몽의 비용: <b>'+names.join(' + ')+'</b></li><li>지금 내 통찰 (저/중/고): '+dialText()+'</li></ul>'+(ok?'<b>이미 필요한 통찰이 모였어요!</b> 바로 [내담자 치료]를 눌러도 돼요.':'아직 <b>높은 단계의 통찰이 부족해요</b>. <b>높은 단계의 통찰은 낮은 단계 통찰 대신 쓸 수 있지만, 낮은 단계로 높은 단계를 대신할 수는 없어요.</b> 그래서 먼저 <b>「끌어올리기」</b>로 통찰을 한 단계씩 올려야 해요 (저심도 → 중심도 → 고심도). 다음 안내를 따라 해 보세요!');}},
    {id:'g3raise0',when:needRaiseCond(0),until:()=>!!UI.prompt||readyToTreat(),sel:freeBtn,scroll:false,title:'⬆️ 치료 준비 ② 끌어올리기 (1번째)',
     text:()=>{const n=nextRaise();if(!n)return '';return '<b>'+tokName(n.tok)+'</b>이(가) 필요한데 지금은 '+LVN[n.l]+' '+QN[n.q]+'뿐이에요. <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 한 단계 끌어올려 볼까요?<ol><li><b>자유행동 ▾</b>을 눌러요.</li><li><b>[☕2 끌어올리기]</b>를 눌러요 (커피 2개를 써요).</li><li>올릴 통찰로 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 골라요.</li></ol><small>(회의 테이블의 「끌어올리기 2회 + 이동 1회」 행동으로도 할 수 있어요. 이건 커피를 쓰지 않지만 주 행동을 써요.)</small>';}},
    {id:'g3pick0',when:()=>ptitle('끌어올릴 통찰')()&&prepActive()&&!!raiseKey(),until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn(raiseKey())(),scroll:false,title:'⬆️ 올릴 통찰 고르기',
     text:()=>{const n=nextRaise();return n?'주황색으로 표시된 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 눌러요. 한 단계 올라서 <b>'+LVN[n.l+1]+' '+QN[n.q]+'</b>이(가) 돼요.':'';}},
    {id:'g3raise1',when:needRaiseCond(1),until:()=>!!UI.prompt||readyToTreat(),sel:freeBtn,scroll:false,title:'⬆️ 치료 준비 ② 끌어올리기 (2번째)',
     text:()=>{const n=nextRaise();if(!n)return '';return '<b>'+tokName(n.tok)+'</b>이(가) 필요한데 지금은 '+LVN[n.l]+' '+QN[n.q]+'뿐이에요. <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 한 단계 끌어올려 볼까요?<ol><li><b>자유행동 ▾</b>을 눌러요.</li><li><b>[☕2 끌어올리기]</b>를 눌러요 (커피 2개를 써요).</li><li>올릴 통찰로 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 골라요.</li></ol><small>(회의 테이블의 「끌어올리기 2회 + 이동 1회」 행동으로도 할 수 있어요. 이건 커피를 쓰지 않지만 주 행동을 써요.)</small>';}},
    {id:'g3pick1',when:()=>ptitle('끌어올릴 통찰')()&&prepActive()&&!!raiseKey(),until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn(raiseKey())(),scroll:false,title:'⬆️ 올릴 통찰 고르기',
     text:()=>{const n=nextRaise();return n?'주황색으로 표시된 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 눌러요. 한 단계 올라서 <b>'+LVN[n.l+1]+' '+QN[n.q]+'</b>이(가) 돼요.':'';}},
    {id:'g3raise2',when:needRaiseCond(2),until:()=>!!UI.prompt||readyToTreat(),sel:freeBtn,scroll:false,title:'⬆️ 치료 준비 ② 끌어올리기 (3번째)',
     text:()=>{const n=nextRaise();if(!n)return '';return '<b>'+tokName(n.tok)+'</b>이(가) 필요한데 지금은 '+LVN[n.l]+' '+QN[n.q]+'뿐이에요. <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 한 단계 끌어올려 볼까요?<ol><li><b>자유행동 ▾</b>을 눌러요.</li><li><b>[☕2 끌어올리기]</b>를 눌러요 (커피 2개를 써요).</li><li>올릴 통찰로 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 골라요.</li></ol><small>(회의 테이블의 「끌어올리기 2회 + 이동 1회」 행동으로도 할 수 있어요. 이건 커피를 쓰지 않지만 주 행동을 써요.)</small>';}},
    {id:'g3pick2',when:()=>ptitle('끌어올릴 통찰')()&&prepActive()&&!!raiseKey(),until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn(raiseKey())(),scroll:false,title:'⬆️ 올릴 통찰 고르기',
     text:()=>{const n=nextRaise();return n?'주황색으로 표시된 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 눌러요. 한 단계 올라서 <b>'+LVN[n.l+1]+' '+QN[n.q]+'</b>이(가) 돼요.':'';}},
    {id:'g3raise3',when:needRaiseCond(3),until:()=>!!UI.prompt||readyToTreat(),sel:freeBtn,scroll:false,title:'⬆️ 치료 준비 ② 끌어올리기 (4번째)',
     text:()=>{const n=nextRaise();if(!n)return '';return '<b>'+tokName(n.tok)+'</b>이(가) 필요한데 지금은 '+LVN[n.l]+' '+QN[n.q]+'뿐이에요. <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 한 단계 끌어올려 볼까요?<ol><li><b>자유행동 ▾</b>을 눌러요.</li><li><b>[☕2 끌어올리기]</b>를 눌러요 (커피 2개를 써요).</li><li>올릴 통찰로 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 골라요.</li></ol><small>(회의 테이블의 「끌어올리기 2회 + 이동 1회」 행동으로도 할 수 있어요. 이건 커피를 쓰지 않지만 주 행동을 써요.)</small>';}},
    {id:'g3pick3',when:()=>ptitle('끌어올릴 통찰')()&&prepActive()&&!!raiseKey(),until:gone(ptitle('끌어올릴 통찰')),sel:()=>optBtn(raiseKey())(),scroll:false,title:'⬆️ 올릴 통찰 고르기',
     text:()=>{const n=nextRaise();return n?'주황색으로 표시된 <b>'+LVN[n.l]+' '+QN[n.q]+'</b>을(를) 눌러요. 한 단계 올라서 <b>'+LVN[n.l+1]+' '+QN[n.q]+'</b>이(가) 돼요.':'';}},
    {id:'g3ready',when:()=>readyToTreat()&&myTurn(),sel:'[data-a="treat"]',title:'🛋️ 치료 준비 ③ 이제 [내담자 치료]!',
     text:()=>'필요한 통찰(<b>'+dreamCost().map(tokName).join(' + ')+'</b>)이 모두 모였어요. <b>[내담자 치료]</b>를 눌러요.<ul><li>치료할 내담자(방 1)를 고르면, 꿈 카드의 비용으로 통찰을 써요.</li><li>쓰고 나면 꿈 카드의 <b>💚 수만큼</b> 남은 치료 칸이 줄어요.</li><li>한 번의 치료 행동에서 각 내담자는 <b>1회씩만</b> 치료할 수 있어요.</li></ul>'},
    {id:'g3pay',when:ptitle('사용할 통찰'),until:gone(ptitle('사용할 통찰')),sel:'.abar',title:'비용으로 낼 통찰 고르기',
     text:'비용에 맞는 통찰을 골라요. <b>같은 조건이면 가장 낮은 단계의 통찰을 먼저</b> 써서 높은 단계는 아껴요.'},
    {id:'g3after',when:()=>G&&G.phase==='play'&&canAct()&&!UI.prompt&&!UI.pickV&&me().acted&&me().cl[0]&&me().cl[0].dr.length===1,sel:box('내담자 방'),title:'✅ 치료했어요!',
     text:()=>{const c=me().cl[0];return '꿈 카드를 치료해서 내담자의 남은 치료 칸이 <b>'+c.pos+'칸</b>이 됐어요. 남은 칸이 <b>3칸 이하</b>가 되면 <b>상심의 막</b>이 벗겨져 <b>카타르시스(보상)</b>를 받고, <b>0칸</b>이 되면 <b>완치 점수</b>를 얻어요. 상심의 막이 벗겨지면 그 내담자 카드에 적힌 <b>패시브 효과는 언제든 계속 발동(적용)되고 있어요</b> — 따로 누르지 않아도 조건이 맞으면 자동으로 받아요. 남은 꿈 카드는 다음 턴에 치료해요. 📜 기록도 확인하고 [턴 종료]를 눌러요.';}},

    {id:'room2',when:ptitle('방 2에 들일'),until:gone(ptitle('방 2에 들일')),sel:'.abar',scroll:false,title:'🛋️ 방 2 열림 — 새 내담자 들이기',
     text:'첫 내담자의 <b>카타르시스</b>를 받아서 <b>방 2</b>가 열렸어요. 이제 내담자를 한 명 더 들일 수 있어요 (일반 또는 사례연구). 이번에는 <b>주황색으로 표시된 일반 내담자</b>를 골라 주세요. 내담자마다 <b>치료 칸 수</b>와 <b>패시브 효과</b>가 달라요.'},
    {id:'room2dream',when:ptitle('잠재몽 위에 겹침'),until:gone(ptitle('잠재몽 위에 겹침')),sel:'.abar',scroll:false,title:'🌙 발현몽 고르기',
     text:'새 내담자 카드 아래에는 <b>잠재몽</b>이 깔리고, 그 위에 <b>발현몽</b>을 겹쳐요. 치료는 위의 발현몽부터 해요. <b>주황색으로 표시된 발현몽</b>을 골라 주세요.<br><br>🔖 <b>문양 맞추기 보너스</b>: 발현몽 카드에 있는 <b>문양</b>이 내담자 위 <b>상심의 막 카드의 문양과 똑같으면</b>, 그 발현몽으로 치료할 때 <b>하트 모양 상자 1개</b>를 추가로 얻어요. 발현몽을 고를 때 막의 문양도 함께 살펴보세요!'},

    /* ================= 마지막 장면: 프로이트 9 → 10, 논문 발표와 인용 ================= */
    {id:'fin0',when:()=>finalActive()&&myTurn(),sel:'.ctw',title:'🏁 마지막 장면 — 프로이트 평판 9/10',
     text:'시간이 흘러 <b>프로이트 평판이 9</b>까지 올라갔어요 (화면 위 「프로이트 평판 9/10」). 평판이 <b>10</b>에 닿는 순간 <b>종료 신호</b>가 울리고, <b>한 라운드를 더</b> 하면 게임이 끝나요. 올린 사람은 <b>+3점</b>이에요.<br><br>이번 턴은 <b>논문 발표</b>로 마무리해 볼게요. 이 논문이 <b>「논문 2개 발표」 목표</b>를 채워 <b>평판 +1</b>을 주고, 그래서 프로이트가 9에서 10으로 넘어가요.'},
    {id:'finRes',when:()=>finalActive()&&myTurn(),sel:box('연구 카드'),title:'🃏 내가 내려 둔 연구 카드',
     text:()=>'지금 내 <b>사용 중(내려 둔)</b> 연구 카드는 '+vcol('F')+'<b>보라(자유) 2장</b> + '+vcol('G')+'<b>초록(성장) 1장</b>이에요. 논문의 <b>볼륨(■ 칸)</b>은 이렇게 내려 둔 연구 카드로 채워요. 카드 색이 볼륨 색과 같아야 하고, 「야생」 카드는 아무 색이나 대신해요.'},
    {id:'finPaper',when:()=>finalActive()&&myTurn(),sel:box('논문'),title:'📘 이미 발표된 논문들',
     text:()=>'지금 <b>다른 플레이어(AI)</b>가 '+vcol('F')+'<b>보라</b>+'+vcol('P')+'<b>빨강</b> 논문을 이미 발표해 뒀어요. 나도 논문을 <b>1개</b> 발표했어요. 이번에 하나 더 발표하면 <b>논문 2개</b>가 되어 목표를 달성해요.<br>내가 발표할 논문은 '+vcol('F')+vcol('F')+vcol('P')+vcol('G')+' <b>(보라·보라·빨강·초록, 12점)</b>이에요.'},
    {id:'finGo',when:()=>finalActive()&&myTurn(),until:()=>!!UI.prompt||!!UI.pickV||!!UI.busy,sel:'[data-a="ideas"]',title:'🔨 마지막 행동 — 논문 발표',
     text:'[아이디어 제시]를 눌러 <b>가운데의 「연구 카드 1-2장 사용 / 논문 발표」 행동칸</b>을 가리킬 거예요.'},
    {id:'finV',when:()=>finalActive()&&!!UI.pickV,until:()=>!UI.pickV,sel:()=>finVtx()[0]||null,title:'놓을 자리 고르기',
     text:'반짝이는 꼭짓점은 <b>「연구 카드 1-2장 사용 / 논문 발표」</b> 행동칸(가운데)을 가리킬 수 있어요. 위에서 2번째 줄이라 잉크병은 <b>2칸</b> 움직여요.'},
    {id:'finTail',when:()=>finalActive()&&ptitle('말풍선 꼬리')(),until:gone(ptitle('말풍선 꼬리')),sel:optBtn(4),scroll:false,title:'가리킬 행동 고르기',
     text:'<b>「연구 카드 1-2장 사용 / 논문 발표」</b>를 눌러요.'},
    {id:'finCnt',when:()=>finalActive()&&ptitle('일반 아이디어 배치')(),until:gone(ptitle('일반 아이디어 배치')),sel:optBtn(1),scroll:false,title:'아이디어 몇 개?',
     text:'논문은 한 번만 발표하면 되니 <b>「일반 1개」</b>를 골라요.'},
    {id:'finPlay',when:()=>finalActive()&&ptitle('연구 카드 사용 또는 논문 발표')(),until:gone(ptitle('연구 카드 사용 또는 논문 발표')),sel:optBtn('u'),scroll:false,title:'연구 카드 사용? 논문 발표?',
     text:'이 행동은 <b>연구 카드를 더 내려놓거나</b>, <b>논문을 발표</b>하거나 둘 중 하나예요. 이번에는 <b>「논문 발표」</b>를 눌러요.'},
    {id:'finPick',when:()=>finalActive()&&ptitle('발표할 논문')(),until:gone(ptitle('발표할 논문')),sel:optBtn(FIN_T),scroll:false,title:'발표할 논문 고르기',
     text:()=>'지금 채울 수 있는 논문 중에서 고르는 거예요. 주황색 '+vcol('F')+vcol('F')+vcol('P')+vcol('G')+' <b>(보라·보라·빨강·초록)</b> 논문은 <b>12점</b>이에요. 논문마다 필요한 <b>볼륨 색과 순서</b>가 달라요.'},
    {id:'finPre',when:()=>finalActive()&&ptitle('논문 발표 준비')(),until:gone(ptitle('논문 발표 준비')),sel:box('논문'),scroll:false,title:'📘 볼륨 채우기 · 인용 · 내 통찰',
     text:()=>'논문은 볼륨을 <b>왼쪽부터 차례로</b> 채워요:<ol><li>'+vcol('F')+'<b>보라</b> — 내 보라 카드 1장 (<b>첫 번째 볼륨은 반드시 내 카드</b>)</li><li>'+vcol('F')+'<b>보라</b> — 내 보라 카드 1장</li><li>'+vcol('P')+'<b>빨강</b> — 내겐 빨강 카드가 없어요! 이럴 땐 <b>다른 플레이어가 발표한 논문의 「맨 위 볼륨」을 인용(빌려 쓰기)</b>할 수 있어요. AI의 논문 맨 위가 빨강이라 그걸 빌려요.</li><li>'+vcol('G')+'<b>초록</b> — 내 초록 카드 1장</li></ol>📌 <b>인용 규칙</b>: 두 번째 볼륨부터 가능하고, <b>인용당하는 사람은 +2점과 💡 기발한 아이디어 1개</b>를 받아요 (그래서 인용은 공짜가 아니에요).<br>📌 <b>내 통찰</b>: 논문을 발표할 때는 <b>내 개인색 통찰 1개</b>를 올려 둬야 해요 (그만큼 개인색 통찰이 줄어요). 개인색 통찰이 없으면 발표할 수 없어요 — 노트 줄·열을 완성하면 얻는 통찰이에요.<br>아래 버튼을 눌러 진행해요. 고를 게 하나뿐인 볼륨은 <b>자동으로 채워져요</b>.'},
    {id:'finFirst',when:()=>finalActive()&&ptitle('번째 볼륨')(),until:gone(ptitle('번째 볼륨')),sel:'.abar',title:'첫 번째 볼륨 — 내 카드로',
     text:'내가 내려 둔 <b>보라 카드</b> 중 하나를 골라요. 같은 카드라 아무거나 눌러도 돼요.'},
    {id:'finDone',when:()=>ptitle('논문 발표 완료')(),until:gone(ptitle('논문 발표 완료')),sel:box('논문'),scroll:false,title:'✅ 논문 발표 완료!',
     text:()=>{const i=window.__umFinalInfo||{};const d=(a,b)=>(b-a);return '발표했어요!<ul><li>내 점수 <b>+'+d(i.vp0,i.vp1)+'점</b></li><li>빨강 볼륨을 <b>인용</b>해서 '+(i.on||'상대')+'가 <b>+'+d(i.ovp0,i.ovp1)+'점, 💡 +'+d(i.ob0,i.ob1)+'</b>을 받았어요</li><li>내 <b>개인색 통찰이 '+d(i.pc1,i.pc0)+'개</b> 올라가(줄어) 갔어요</li><li>이제 내 논문이 <b>2개</b>가 됐어요 → <b>「논문 2개 발표」 목표 달성!</b></li></ul>목표 달성의 보상은 <b>평판 +1</b>이에요. 행동이 끝나면 확인돼요.';}},

    /* ================= 5. 상황별 안내 ================= */
    {id:'repGot',when:()=>first()&&G.players.some(p=>p.rep>=1),sel:'.ctw',title:'⭐ 평판이 올랐어요!',
     text:'누군가 <b>평판을 얻었어요</b> (목표 달성 등). 그러면 <b>그 사람의 평판 말과 프로이트 평판이 같이 1칸 전진</b>해요. 2·3·4·7·8·9칸에 도달하면 <b>프로이트 말이 도시에서 한 칸 움직여요</b> (장소 효과는 발동하지 않아요). 로그(📜 기록)에서 방금 일을 확인해 보세요.'},
    {id:'free',when:()=>!!UI.freeOpen&&canAct(),sel:'.abar',title:'자유행동',
     text:'자유행동은 <b>언제든</b>(다른 선택 도중에도) 할 수 있어요:<ul><li>☕2 → 통찰 <b>끌어올리기</b></li><li>☕2 → 통찰 <b>이동</b></li><li>☕3 → 💡 <b>기발한 아이디어</b></li><li>통찰 3단 → 💚 <b>하트 모양 상자</b></li><li>💚 → <b>2점</b></li></ul>커피(☕)를 아껴 두면 유용해요. 되돌리기 버튼으로 실수도 취소할 수 있어요.'},
    {id:'endsig',when:()=>G&&G.end&&!G.over,sel:()=>[...document.querySelectorAll('.tag')].find(x=>x.textContent.includes('프로이트 도착')||x.textContent.includes('마지막 턴'))||document.querySelector('.abar'),scroll:false,title:'⏰ 프로이트 9 → 10! 종료 신호',
     text:'논문 2개 발표 → 목표 달성 → <b>평판 +1</b> → <b>프로이트 평판이 9에서 10으로 넘어갔어요!</b> 화면 위에 <b>빨간 표시</b>가 떴죠? 「프로이트 도착! 이번 라운드 + 한 라운드 더」라고 알려 줘요. 올린 사람(나)은 <b>+3점</b>이에요.<ul><li>이번 라운드를 끝까지 하고 <b>한 라운드를 더</b> 한 뒤 게임이 끝나요.</li><li>모든 플레이어의 <b>턴 수가 같아지도록</b> 진행돼요 (먼저 시작한 사람이 끝냈다면 뒤 순서 사람은 한 번 더 해요).</li><li>마지막 라운드에는 표시가 <b>「마지막 턴입니다 — 이번 턴이 끝나면 게임 종료」</b>로 바뀌어요.</li></ul>남은 턴에 점수를 최대한 쌓으세요 (완치·논문·노트 줄 완성!).'},
    {id:'over',when:()=>G&&G.over,title:'🏁 게임 종료',
     text:'최종 점수에는 <b>현재 점수 · 평판 레벨 · 평판 순위 보너스 · 구역 통찰 · 완성한 노트 줄 · 장소 태그 · 사례연구 · 하트 모양 상자 · 기발한 아이디어</b> 등이 반영돼요. 수고했어요! 이제 모듈과 여러 명으로 도전해 보세요.'}
  ];
  Tut.start({id:'um',tips:safeTips(TIPS),onDone:()=>{Math.random=_rnd0;if(window.__umBot0)botTurn=window.__umBot0;if(window.__umRaw0)botPickRaw=window.__umRaw0;if(window.__umPub0)publish=window.__umPub0;window.__umFinal=0;if(window.__umAdv0)advanceInk=window.__umAdv0;clearInterval(window.__umPulse);document.querySelectorAll('.tut-pulse').forEach(x=>x.classList.remove('tut-pulse'));try{localStorage.setItem('tut_um','1');}catch(e){}}});
}
