/* OSTIA 튜토리얼 — AI(초급) 1명과 실제 게임을 하며, 상황에 맞는 안내가 나옵니다. (엔진: tutorial.js) */
function startOstiaTutorial(){
  const S=U.setup;S.np=2;S.names[0]=S.names[0]&&S.names[0]!=='플레이어 1'?S.names[0]:'나';S.names[1]='AI 초급';S.ai=[false,'beg','mid','mid'];S.patronus=false;S.personal=false;S.pirates=false;
  A.start();
  const card=t=>()=>[...document.querySelectorAll('section.card')].find(s=>{const h=s.querySelector('h2');return h&&h.textContent.includes(t);})||null;
  const human=()=>G&&!G.over&&!G.players[actor()].ai;
  const task=ty=>()=>human()&&G.queue.length>0&&G.queue[0].type===ty;
  const sel=()=>human()&&G.phase==='play'&&G.queue.length===0&&G.turn&&G.turn.stage==='select';
  const after=()=>human()&&G.phase==='play'&&G.queue.length===0&&G.turn&&G.turn.stage==='act';
  Tut.start({id:'ostia',tips:[
    {id:'welcome',block:true,when:()=>!!G,title:'📘 OSTIA 튜토리얼에 오신 걸 환영해요',
     text:'AI(초급)와 2명이서 <b>진짜 게임을 한 판</b> 하면서 필요한 순간마다 설명해 드려요.<ul><li>오스티아에서 출발해 <b>항로의 항구들</b>을 개척하고, 주문을 납품하고, 건물을 지어 <b>승점(VP)</b>을 모으는 게임이에요.</li><li>카드의 <b>[알겠어요]</b>를 누르면 닫혀요. 주황색으로 반짝이는 곳이 지금 볼 곳이에요.</li><li>연습이니 마음껏 해 보세요. 위쪽 「↶ 되돌리기」로 직전 행동을 취소할 수 있어요.</li></ul>'},
    {id:'initPort',when:task('initPort'),until:()=>!task('initPort')(),sel:'.actbar',title:'① 초기 무역항 고르기',
     text:'시작할 때 <b>초기 무역항</b>을 골라요. 원판 하나를 놓고 건물을 항구 보드의 초기 칸에 올리는데, <b>이 선택이 처음 구매 행동에서 쓸 수 있는 효과</b>가 돼요. 항구마다 효과가 다르니 아이콘을 보고 고르세요.'},
    {id:'pick',when:sel,sel:'.actbar',title:'② 내 차례 — 구역 고르기',
     text:'내 차례에는 항구 보드의 <b>구역</b>을 하나 골라요:<ul><li>🧭 <b>항해</b> · 🔨 <b>조선</b> · 🃏 <b>납품</b></li><li>🏗️ <b>건설</b> · 🛒 <b>구매</b> · ⚙️ <b>행정</b></li></ul>구역 이름 옆 숫자가 그 구역에 쌓인 <b>배의 수</b>예요. 배가 없는 구역은 고를 수 없어요. 위 버튼이나 항구 보드의 구역을 눌러서 고르세요.'},
    {id:'harbor',when:sel,sel:'.card.act',title:'③ 항구 보드',
     text:'여기가 <b>내 항구 보드</b>예요. 구역을 고르면 그 구역의 배를 <b>모두 집어서</b> 다음 구역부터 <b>한 척씩</b> 내려놓아요. <b>마지막 배가 놓인 구역</b>의 행동을 하게 돼요(하기 싫으면 건너뛸 수 있어요). 그래서 어느 구역을 고를지가 곧 어떤 행동을 할지예요!'},
    {id:'map',when:sel,sel:card('항로 지도'),title:'④ 항로 지도',
     text:'<b>오스티아</b>에서 출발해 항구와 환승 지점을 지나 <b>먼 목적지</b>(사르마티아·아르메니아·파르티아·인도)로 가는 4개의 항로예요. 🧭 항해로 배를 움직여 <b>새 항구</b>(🆕)와 <b>발견 타일</b>(🔍)을 얻어요.'},
    {id:'market',when:sel,sel:card('주문 시장'),title:'⑤ 주문 시장 · 명예 카드',
     text:'<b>주문 시장</b>은 🃏 납품으로 처리할 주문 카드들이에요. 아래 <b>공개 명예 카드</b>는 🛒 구매로 살 수 있어요. 둘 다 승점과 연결돼요.'},
    {id:'assets',when:sel,sel:card('자산 보드'),title:'⑥ 자산 보드',
     text:'내가 가진 <b>자원</b>(허가증·나무·밀·돌·금 등)과 개선 상태를 보는 곳이에요. 구역의 행동을 하려면 이 자원이 필요해요(🧭 항해는 허가증 📜, 🔨 조선은 나무, 🃏 납품은 밀, 🏗️ 건설은 돌, 🛒 구매는 금).'},
    {id:'drop',when:task('drop'),until:()=>!task('drop')(),sel:'.actbar',title:'배 내려놓기',
     text:'고른 구역의 배를 <b>다음 구역부터 한 척씩</b> 내려놓아요. [배치하기]를 누르면 자동으로 놓여요. <b>폰토</b>(생산 2배 배)가 있으면 어느 구역에 놓을지 직접 골라서 마지막 배가 놓일 구역을 조절할 수 있어요.'},
    {id:'act',when:task('act'),until:()=>!task('act')(),sel:'.actbar',title:'행동 하기',
     text:'마지막 배가 놓인 구역의 행동을 <b>할지 말지</b> 정해요. 자원이 모자라거나 득이 없으면 [건너뛰기]를 눌러도 돼요.'},
    {id:'sail',when:task('sail'),until:()=>!task('sail')(),sel:'.actbar',title:'🧭 항해',
     text:'먼저 <b>이동할 칸 수</b>를 정하고 <b>허가증 📜</b>을 내요. 그다음 움직일 <b>배와 방향</b>을 골라요. 이동 선택지에는 🆕 새 항구, 🔍 발견 타일, 🏁 목적지 같은 표시가 붙어요. 마우스를 올려 설명을 확인하세요.'},
    {id:'build',when:task('build'),until:()=>!task('build')(),sel:'.actbar',title:'🔨 조선',
     text:'나무를 써서 <b>새 배</b>를 만들고, 그 배를 놓을 <b>구역</b>을 골라요. 새 배는 고른 구역에 놓여요.'},
    {id:'deliver',when:task('deliver'),until:()=>!task('deliver')(),sel:'.actbar',title:'🃏 납품',
     text:'주문 시장의 카드 중 <b>납품할 주문</b>을 골라요. 밀을 내고 카드를 받아 승점·보상을 얻어요.'},
    {id:'construct',when:task('construct'),until:()=>!task('construct')(),sel:'.actbar',title:'🏗️ 건설',
     text:'돌을 내고 <b>원판</b>을 건설해요. 내 배가 <b>지나간 항구</b> 중 아직 내 원판이 없는 곳에 지을 수 있어요. 지은 원판은 나중에 🛒 구매에서 효과로 쓸 수 있어요.'},
    {id:'purchase',when:task('purchase'),until:()=>!task('purchase')(),sel:'.actbar',title:'🛒 구매',
     text:'금 🪙으로 <b>내 원판이 있는 항구의 효과</b>를 쓰고, <b>명예 카드</b>를 사거나, 군단병을 고용하고 무기를 살 수 있어요.'},
    {id:'admin',when:task('admin'),until:()=>!task('admin')(),sel:'.actbar',title:'⚙️ 행정',
     text:'행정은 <b>행동을 두 번</b> 하는 구역이에요. 먼저 하나를 고르고(구매는 불가), 끝나면 행정 구역의 배를 다시 내려놓고 <b>두 번째 행동</b>을 해요.'},
    {id:'free',when:after,sel:'.fbar',title:'⑦ 교역 · 자유 행동',
     text:'구역 행동이 끝났어요. 이제 <b>🔁 교역</b>으로 금을 내고 부족한 자원으로 바꿀 수 있어요(개당 비용이 표시돼요). 다 했으면 <b>[✔ 행동 확정 · 턴 종료]</b>를 눌러요. 확정 전에는 [↶ 되돌리기]로 한 단계씩 취소할 수 있어요.'},
    {id:'over',when:()=>G&&G.over,title:'🏁 게임 종료',
     text:'종료 조건이 되면(위쪽에 ⚑ 마지막 라운드 표시) 마지막 라운드 뒤 <b>최종 점수</b>를 계산해요. 수고했어요! 이제 후원자·개인 명예·해적 모듈과 여러 명으로도 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_ostia','1');}catch(e){}}});
}
