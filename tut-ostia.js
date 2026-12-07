/* OSTIA 튜토리얼 — AI(초급) 1명과 실제 게임을 하며, 첫 두 턴(항해 → 조선)을 따라 해 보는 안내가 나옵니다. (엔진: tutorial.js) */
function startOstiaTutorial(){
  const S=U.setup;S.np=2;S.names[0]=S.names[0]&&S.names[0]!=='플레이어 1'?S.names[0]:'나';S.names[1]='AI 초급';S.ai=[false,'beg','mid','mid'];S.patronus=false;S.personal=false;S.pirates=false;
  A.start();
  const card=t=>()=>[...document.querySelectorAll('section.card')].find(s=>{const h=s.querySelector('h2');return h&&h.textContent.includes(t);})||null;
  const human=()=>G&&!G.over&&!G.players[actor()].ai;
  const mark=(k,f)=>()=>{const r=!!f();if(r)st[k]=true;return r;};
  const st={sail:false,build:false};
  const task=ty=>()=>human()&&G.queue.length>0&&G.queue[0].type===ty;
  const sel=()=>human()&&G.phase==='play'&&G.queue.length===0&&G.turn&&G.turn.stage==='select';
  const after=()=>human()&&G.phase==='play'&&G.queue.length===0&&G.turn&&G.turn.stage==='act';
  const NM=['항해','조선','납품','건설','구매','행정'];
  // 구역 s의 배를 모두 내려놓으면 마지막 배는 (s + 배 수) % 6 번째 구역에 놓인다
  const segFor=target=>{const P0=G.players[actor()];for(let s=0;s<6;s++){const n=P0.harbor[s].length;if(n>0&&(s+n)%6===target)return s;}return -1;};
  const pickSel=target=>()=>{const s=segFor(target);return s<0?null:document.querySelector('.actbar [data-a="pickSeg"][data-v="'+s+'"]');};
  const pickTxt=target=>{const s=segFor(target);const P0=G.players[actor()];if(s<0)return '지금은 배치가 맞는 구역이 없어요. 아무 구역이나 눌러 보고, 배가 어디에 놓이는지 지켜보세요.';const n=P0.harbor[s].length;return `<b>${SEGS[s].ic} ${NM[s]} 구역</b>을 누르세요! 그 구역의 배 ${n}척을 집어서 다음 구역부터 한 척씩 놓으면 <b>마지막 배가 ${SEGS[target].ic} ${NM[target]} 구역</b>에 놓여요. (이름이 다른 구역을 눌러도 행동은 마지막 배가 놓인 구역에서 하는 게 이 게임의 핵심이에요)`;};
  Tut.start({id:'ostia',tips:[
    {id:'welcome',block:true,when:()=>!!G,title:'📘 OSTIA 튜토리얼에 오신 걸 환영해요',
     text:'AI(초급)와 2명이서 <b>진짜 게임을 한 판</b> 하면서 설명해 드려요. 특히 <b>첫 두 턴(항해 → 조선)</b>을 같이 해 봐요.<ul><li>오스티아에서 출발해 <b>항로의 항구들</b>을 개척하고, 주문을 납품하고, 건물을 지어 <b>승점(VP)</b>을 모으는 게임이에요.</li><li>카드의 <b>[알겠어요]</b>를 누르면 닫혀요. 주황색으로 반짝이는 곳이 지금 볼 곳이에요.</li><li>연습이니 마음껏 해 보세요. 위쪽 「↶ 되돌리기」로 직전 행동을 취소할 수 있어요.</li></ul>'},
    {id:'initPort',when:task('initPort'),until:()=>!task('initPort')(),sel:'.actbar',title:'① 초기 무역항 고르기',
     text:'시작할 때 <b>초기 무역항</b>을 골라요. 원판 하나를 놓고 건물을 항구 보드의 초기 칸에 올리는데, <b>이 선택이 처음 구매 행동에서 쓸 수 있는 효과</b>가 돼요. 항구마다 효과가 다르니 아이콘을 보고 고르세요. 모르겠으면 <b>첫 번째</b>를 골라도 괜찮아요.'},
    {id:'pick',when:sel,sel:'.actbar',title:'② 내 차례 — 구역 고르기',
     text:'내 차례에는 항구 보드의 <b>구역</b>을 하나 골라요. 구역은 6개이고, 구역마다 <b>할 수 있는 행동</b>이 달라요:<ul><li>🧭 <b>항해</b> — 배를 항로 위로 움직이기 (허가증 📜)</li><li>🔨 <b>조선</b> — 새 배 만들기 (목재)</li><li>🃏 <b>납품</b> — 주문 처리하기 (밀)</li><li>🏗️ <b>건설</b> — 항구에 원판 짓기 (석재)</li><li>🛒 <b>구매</b> — 항구 효과·명예 카드·군단병 (금)</li><li>⚙️ <b>행정</b> — 행동을 두 번 하기</li></ul>구역 이름 옆 숫자가 그 구역에 놓인 <b>배의 수</b>예요.'},
    {id:'harbor',when:sel,sel:'.card.act',title:'③ 항구 보드 — 가장 중요한 규칙',
     text:'<b>구역을 고르면 그 구역의 배를 모두 집어서, 다음 구역부터 한 척씩 내려놓아요.</b> <b>마지막 배가 놓인 구역</b>의 행동을 하게 돼요(하기 싫으면 건너뛸 수 있어요).<br>예) 배 2척이 있는 🛒 구매를 고르면 → 배가 ⚙️ 행정, 🧭 항해에 한 척씩 놓이고 → <b>항해 행동</b>을 해요!<br>그래서 어느 구역을 고를지는 <b>어떤 행동을 할지</b>이면서 <b>배를 어디로 옮길지</b>예요.'},
    {id:'map',when:sel,sel:card('항로 지도'),title:'④ 항로 지도',
     text:'<b>오스티아</b>에서 출발해 항구와 환승 지점을 지나 <b>먼 목적지</b>(사르마티아·아르메니아·파르티아·인도)로 가는 4개의 항로(A~D)예요. 🧭 항해로 배(코르비타)를 움직여 <b>새 항구</b>(🆕)와 <b>발견 타일</b>(🔍)을 얻어요. 항구에 도착하면 보상을 받을 수 있어요.'},
    {id:'market',when:sel,sel:card('주문 시장'),title:'⑤ 주문 시장 · 명예 카드',
     text:'<b>주문 시장</b>은 🃏 납품으로 처리할 주문 카드들이에요. 아래 <b>공개 명예 카드</b>는 🛒 구매로 살 수 있어요. 둘 다 승점과 연결돼요.'},
    {id:'assets',when:sel,sel:card('자산 보드'),title:'⑥ 자산 보드 — 자원',
     text:'내 <b>자원</b>이 보이는 곳이에요: 📜 <b>허가증</b>(항해) · 🪵 <b>목재</b>(조선) · 🌾 <b>밀</b>(납품) · 🪨 <b>석재</b>(건설) · 🪙 <b>금</b>(구매·교역). 구역 행동을 하려면 해당 자원이 필요해요. 모자라면 아래 <b>🔁 교역</b>으로 금을 내고 바꿀 수 있어요.'},

    /* ---------- 따라 하기 ---------- */
    {id:'g1',when:mark('g1',()=>sel()&&!st.sail&&segFor(0)>=0),sel:pickSel(0),title:'🧭 따라 해 보기 ① 항해하러 가요',
     text:()=>'첫 행동은 <b>항해</b>예요. '+pickTxt(0)},
    {id:'drop',when:task('drop'),until:()=>!task('drop')(),sel:'.actbar',title:'배 내려놓기',
     text:()=>{const t=G.queue[0],P0=G.players[t.p],n=P0.harbor[t.src].length;const last=(t.src+n)%6;return `고른 구역의 배 ${n}척을 <b>${NM[(t.src+1)%6]} 구역부터</b> 한 척씩 내려놓아요. 마지막 배는 <b>${SEGS[last].ic} ${NM[last]}</b>에 놓일 거예요. [배치하기]를 누르세요. (<b>폰토</b>가 있으면 놓을 구역을 직접 고를 수도 있어요)`;}},
    {id:'act',when:task('act'),until:()=>!task('act')(),sel:'.actbar',title:'행동 하기',
     text:'마지막 배가 놓인 구역의 행동을 <b>할지 말지</b> 정해요. 이번엔 <b>[행동 하기]</b>를 누르세요. (자원이 모자라거나 득이 없으면 [건너뛰기]도 돼요)'},
    {id:'sail',when:mark('sail',task('sail')),until:()=>!task('sail')(),sel:'.actbar',title:'🧭 항해하기',
     text:'먼저 <b>이동할 칸 수</b>를 정해요. 칸 수만큼 <b>허가증 📜</b>을 내요(지금 2장 있어요). <b>「2」</b>를 눌러 보세요. 그다음 <b>움직일 배와 방향</b>을 고르는데, 선택지에 🆕 새 항구 · 🔍 발견 타일 · 🏁 목적지 표시가 붙어요. 남은 이동이 없으면 자동으로 끝나요.'},
    {id:'g1done',when:()=>after()&&st.sail&&!st.build,sel:'.fbar',title:'교역 · 행동 확정',
     text:'항해를 마쳤어요! 자원이 모자라면 <b>🔁 교역</b>(금을 내고 자원 바꾸기)을 할 수 있어요. 더 할 게 없으면 <b>[✔ 행동 확정 · 턴 종료]</b>를 눌러요. 확정 전에는 [↶ 되돌리기]로 한 단계씩 취소할 수 있어요.'},
    {id:'g2',when:mark('g2',()=>sel()&&st.sail&&!st.build&&segFor(1)>=0),sel:pickSel(1),title:'🔨 따라 해 보기 ② 배 늘리기',
     text:()=>'이번엔 <b>조선</b>으로 새 배를 만들어 봐요. 배가 많아야 구역을 크게 돌릴 수 있어요. '+pickTxt(1)},
    {id:'build',when:mark('build',task('build')),until:()=>!task('build')(),sel:'.actbar',title:'🔨 조선',
     text:'<b>목재</b>를 써서 <b>새 배</b>를 만들고, 그 배를 놓을 <b>구역</b>을 골라요. 새 배는 고른 구역에 놓이니, <b>다음에 하고 싶은 행동 구역</b>에 놓아 두면 좋아요. 배가 많은 구역을 고르면 배를 많이 옮길 수 있어요.'},
    {id:'g2done',when:()=>after()&&st.build,sel:'[data-a="endTurn"]',title:'✔ 행동 확정',
     text:'새 배를 만들었어요! <b>[✔ 행동 확정 · 턴 종료]</b>을 눌러 차례를 넘기세요.'},
    {id:'next',when:()=>sel()&&st.build,sel:'.actbar',title:'이제 스스로 해 보세요!',
     text:'기본은 끝났어요. 이제 <b>어떤 행동을 하려면 어느 구역을 눌러야 마지막 배가 거기에 놓일까?</b>를 생각하며 진행하세요.<ul><li>🃏 <b>납품</b>: 밀을 내고 주문을 처리해 승점·보상</li><li>🏗️ <b>건설</b>: 석재로 항구에 원판을 지어 구매 효과 늘리기</li><li>🛒 <b>구매</b>: 금으로 항구 효과, 명예 카드 사기</li><li>⚙️ <b>행정</b>: 행동 2번(구매 제외)</li></ul>모르는 건 마우스를 올려 설명을 보세요.'},
    {id:'purchase',when:task('purchase'),until:()=>!task('purchase')(),sel:'.actbar',title:'🛒 구매',
     text:'금 🪙으로 <b>내 원판이 있는 항구의 효과</b>를 쓰고, <b>명예 카드</b>를 사거나, 군단병을 고용하고 무기를 살 수 있어요.'},
    {id:'deliver',when:task('deliver'),until:()=>!task('deliver')(),sel:'.actbar',title:'🃏 납품',
     text:'주문 시장의 카드 중 <b>납품할 주문</b>을 골라요(여러 장 선택 가능). 필요한 밀을 내고 카드를 처리하면 승점·보상을 얻어요. [납품 확정]으로 처리하고, 끝내려면 [납품 종료]를 누르세요.'},
    {id:'construct',when:task('construct'),until:()=>!task('construct')(),sel:'.actbar',title:'🏗️ 건설',
     text:'석재를 내고 <b>원판</b>을 건설해요. 내 배가 <b>지나간 항구</b> 중 아직 내 원판이 없는 곳에 지을 수 있어요. 지은 원판은 나중에 🛒 구매에서 효과로 쓸 수 있어요.'},
    {id:'admin',when:task('admin'),until:()=>!task('admin')(),sel:'.actbar',title:'⚙️ 행정',
     text:'행정은 <b>행동을 두 번</b> 하는 구역이에요. 먼저 하나를 고르고(구매는 불가), 끝나면 행정 구역의 배를 다시 내려놓고 <b>두 번째 행동</b>을 해요.'},
    {id:'over',when:()=>G&&G.over,title:'🏁 게임 종료',
     text:'종료 조건이 되면(위쪽에 ⚑ 마지막 라운드 표시) 마지막 라운드 뒤 <b>최종 점수</b>를 계산해요. 수고했어요! 이제 후원자·개인 명예·해적 모듈과 여러 명으로도 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_ostia','1');}catch(e){}}});
}
