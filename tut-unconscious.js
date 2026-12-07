/* 무의식 튜토리얼 — AI 1명과 실제 게임을 하며, 상황에 맞는 안내가 나옵니다. (엔진: tutorial.js) */
function startUMTutorial(){
  UI.opts={};UI.nick=UI.nick||'나';
  startAI(1);
  const box=t=>()=>[...document.querySelectorAll('.box')].find(b=>{const h=b.querySelector('h3');return h&&h.textContent.includes(t);})||null;
  const myTurn=()=>G&&G.phase==='play'&&!G.over&&canAct()&&!UI.prompt&&!UI.pickV&&!UI.busy;
  const ptitle=s=>()=>!!(UI.prompt&&String(UI.prompt.title).includes(s));
  const gone=f=>()=>!f();
  Tut.start({id:'um',tips:[
    {id:'welcome',block:true,when:()=>G&&!!G.players,title:'📘 무의식 튜토리얼에 오신 걸 환영해요',
     text:'AI 1명과 <b>진짜 게임을 한 판</b> 하면서 필요한 순간마다 설명해 드려요.<ul><li>이 게임은 <b>내담자</b>의 꿈을 <b>치료</b>하고, <b>프로이트의 평판</b>을 올리면서 점수를 모으는 게임이에요.</li><li>카드의 <b>[알겠어요]</b>를 누르면 닫혀요. 주황색으로 반짝이는 곳이 지금 볼 곳이에요.</li><li>연습이니 마음껏 해 보세요. 위쪽 「나가기」로 언제든 끝낼 수 있어요.</li></ul>'},
    {id:'draftgo',when:()=>G&&(G.phase==='draftC'||G.phase==='draftT')&&canAct()&&!UI.prompt&&!UI.busy,sel:'[data-a="draft"]',title:'게임 준비',
     text:'게임을 시작하기 전에 <b>시작 내담자 → 발현몽 → 시작 노트 타일</b>을 차례로 골라요. 위쪽의 <b>[진행]</b> 버튼을 눌러 시작하세요.'},
    {id:'draftC',when:ptitle('시작 일반 내담자'),until:gone(ptitle('시작 일반 내담자')),sel:'.abar',title:'① 시작 내담자 고르기',
     text:'게임을 시작할 <b>내담자</b>(상담받는 사람)를 한 명 골라요. 카드마다 <b>치료에 필요한 칸 수</b>와 <b>완치했을 때 점수</b>가 달라요. 고르면 <b>잠재몽</b> 카드 한 장이 자동으로 붙어요.'},
    {id:'draftM',when:ptitle('발현몽 카드 선택'),until:gone(ptitle('발현몽 카드 선택')),sel:'.abar',title:'② 발현몽 카드 고르기',
     text:'내담자에게 붙일 <b>발현몽</b>을 골라요. 각 선택지는 <b>비용(통찰) ▶ 💚(치료 칸 수)</b>와 <b>점수</b>로 되어 있어요. 마우스를 올리면 효과 설명이 나와요.'},
    {id:'draftT',when:ptitle('시작 노트 타일'),until:gone(ptitle('시작 노트 타일')),sel:'.abar',title:'③ 시작 노트 타일',
     text:'내 <b>노트</b>의 시작 타일을 골라요. 타일은 <b>내가 있는 장소(교수 위치)</b>와 시작 <b>통찰</b>을 정해 줘요. 고른 뒤 내 보드 3×3 칸 중 <b>놓을 곳</b>을 골라요.'},
    {id:'draftPlace',when:ptitle('시작 타일을 놓을 칸'),until:gone(ptitle('시작 타일을 놓을 칸')),sel:'.pbw',title:'노트 보드에 놓기',
     text:'내 보드(노트)의 <b>빛나는 빈칸</b>을 직접 눌러도 되고, 위 버튼을 눌러도 돼요. 노트는 가로·세로로 <b>줄을 채우면</b> 효과가 생겨요.'},
    {id:'turn',when:myTurn,sel:'.abar',title:'④ 내 차례 — 주 행동 하나',
     text:'내 차례에는 <b>주 행동을 딱 하나</b> 해요:<ul><li><b>아이디어 제시</b>: 회의 테이블에 아이디어를 놓고 행동을 발동</li><li><b>아이디어 회수</b>: 놓았던 아이디어를 거둬들이기</li><li><b>내담자 치료</b>: 내담자의 💚 칸 채우기</li></ul><b>자유행동</b>은 언제든 할 수 있고, 마치면 <b>[턴 종료]</b>를 눌러요.'},
    {id:'table',when:myTurn,sel:box('회의 테이블'),title:'⑤ 회의 테이블',
     text:'아이디어를 놓는 판이에요. 꼭짓점에 아이디어를 놓으면 그 둘레의 <b>행동칸</b> 중 하나를 말풍선 꼬리로 가리켜요. 행동칸마다 <b>효과</b>(타일 받기, 통찰 끌어올리기, 연구 카드, 프로이트 이동…)가 적혀 있어요.'},
    {id:'city',when:myTurn,sel:box('빈(Wien) 지도'),title:'⑥ 빈 지도 · 평판 트랙',
     text:'<b>프로이트</b>가 지도의 장소를 시계 방향으로 돌아요. 평판이 오를수록 트랙의 <b>보상</b>이 커져요. 평판이 <b>10</b>이 되면 종료 신호가 울리고 한 라운드 더 해요.'},
    {id:'goals',when:myTurn,sel:box('장소 목표'),title:'⑦ 장소 목표',
     text:'장소마다 <b>목표</b>가 있어요. 조건을 맞추면 점수를 얻어요.'},
    {id:'myboard',when:myTurn,sel:box('내 보드'),title:'⑧ 내 보드 — 통찰 다이얼',
     text:'<b>통찰</b>은 성장·자유·열정 세 색, <b>저심도·중심도·고심도</b> 세 단계로 쌓여요. 행동으로 통찰을 만들고 <b>끌어올려서</b> 치료 비용으로 써요. 맨 위 칩은 <b>점수·평판·커피·하트 모양 상자·기발한 아이디어·공급</b>이에요.'},
    {id:'pickV',when:()=>!!UI.pickV,until:()=>!UI.pickV,sel:box('회의 테이블'),title:'아이디어 놓을 자리',
     text:'회의 테이블에서 <b>빈 꼭짓점</b>을 눌러 아이디어를 놓을 자리를 고르세요. 마음이 바뀌면 [취소]를 누르세요.'},
    {id:'tail',when:ptitle('말풍선 꼬리'),until:gone(ptitle('말풍선 꼬리')),sel:'.abar',title:'가리킬 행동 고르기',
     text:'놓은 자리 둘레의 행동칸 중 <b>가리킬 행동</b>을 골라요. 이미 내가 가리킨 행동은 다시 못 골라요.'},
    {id:'count',when:ptitle('일반 아이디어 배치'),until:gone(ptitle('일반 아이디어 배치')),sel:'.abar',title:'아이디어 몇 개?',
     text:'먼저 <b>일반 아이디어</b>(내 공급)를 몇 개 놓을지 골라요. <b>개수만큼 그 행동이 여러 번</b> 발동돼요. 한 번에 합쳐서 최대 2개예요.'},
    {id:'bright',when:ptitle('기발한 아이디어 배치'),until:gone(ptitle('기발한 아이디어 배치')),sel:'.abar',title:'기발한 아이디어 💡',
     text:'<b>기발한 아이디어</b>는 일반 아이디어와 같이 한 개로 세지만 내 <b>공급을 줄이지 않아요</b>. 일반을 0개로 하고 기발한 것만 놓을 수도 있어요.'},
    {id:'fire',when:ptitle('번째 발동'),until:gone(ptitle('번째 발동')),sel:'.abar',title:'행동 발동',
     text:'놓은 개수만큼 차례로 <b>발동</b>할지 물어봐요. 효과가 필요 없으면 [발동 안 함]을 눌러도 돼요.'},
    {id:'ink',when:ptitle('잉크병 이동'),until:gone(ptitle('잉크병 이동')),sel:'.abar',title:'잉크병 이동',
     text:'아이디어를 놓은 <b>줄</b>에 따라 <b>잉크병</b>이 정해진 칸만큼 움직이고, 도착한 칸의 효과를 받아요. <b>기발한 아이디어</b>가 있으면 1개당 이동을 ±1칸 조절할 수 있어요.'},
    {id:'free',when:()=>!!UI.freeOpen&&canAct(),sel:'.abar',title:'자유행동',
     text:'자유행동은 <b>언제든</b>(다른 선택 도중에도) 할 수 있어요: ☕2 끌어올리기 · ☕2 이동 · ☕3→💡 · 통찰 3단→💚 · 💚→2점. 커피(☕)를 아껴 두면 유용해요.'},
    {id:'acted',when:()=>G&&G.phase==='play'&&canAct()&&!UI.prompt&&!UI.pickV&&P().acted,sel:'[data-a="end"]',title:'턴 종료',
     text:'주 행동을 했어요! 더 할 자유행동이 없으면 <b>[턴 종료]</b>를 눌러요. 종료하면 <b>하트 모양 상자를 사용</b>하고 → <b>내담자를 영입</b>한 뒤 → 다음 사람 차례예요. 잘못했다면 [↩ 되돌리기]로 직전 행동을 취소할 수 있어요(새 잠재몽을 뽑은 뒤엔 안 돼요).'},
    {id:'over',when:()=>G&&G.over,title:'🏁 게임 종료',
     text:'최종 점수에는 <b>점수 · 평판 순위 · 노트 줄 · 장소 태그 · 사례연구 · 하트 모양 상자 · 기발한 아이디어</b> 등이 반영돼요. 수고했어요! 이제 모듈과 여러 명으로 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_um','1');}catch(e){}}});
}
