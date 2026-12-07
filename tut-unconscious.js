/* 무의식 튜토리얼 — AI 1명과 실제 게임을 하며, 상황에 맞는 안내가 나옵니다. (엔진: tutorial.js) */
function startUMTutorial(){
  UI.opts={};UI.nick=UI.nick||'나';
  startAI(1);
  const box=t=>()=>[...document.querySelectorAll('.box')].find(b=>{const h=b.querySelector('h3');return h&&h.textContent.includes(t);})||null;
  const myTurn=()=>G&&G.phase==='play'&&!G.over&&canAct()&&!UI.prompt&&!UI.pickV&&!UI.busy;
  const ptitle=s=>()=>!!(UI.prompt&&String(UI.prompt.title).includes(s));
  const gone=f=>()=>!f();
  const me=()=>P();
  const mineOnTable=()=>G.table.some(t=>t.o===me().id);
  const guide1=()=>myTurn()&&G.round===1&&!me().acted&&!mineOnTable();
  const vtxList=()=>[...document.querySelectorAll('[data-a="vtx"]')].filter(b=>{const [x,y]=String(b.dataset.v).split(',').map(Number);try{return adjActs(x,y).includes(6);}catch(e){return false;}});
  const vtxSel=()=>vtxList()[0]||null;
  const guide1v=()=>!!UI.pickV&&G.round===1;
  const guide2=()=>myTurn()&&mineOnTable()&&!me().acted;
  const restP=()=>G&&G.phase==='play'&&(ptitle('휴식 보너스')()||ptitle('빈 장소 보너스')()||ptitle('가져올 타일')()||ptitle('타일을 놓을 칸')());
  const guide3=()=>myTurn()&&!me().acted&&!mineOnTable()&&G.round>=2;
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
     text:'내 <b>노트</b>의 시작 타일을 골라요. 타일은 <b>내가 있는 장소(교수 위치)</b>와 시작 <b>통찰</b>을 정해 줘요. 고른 뒤 내 보드 <b>1행(맨 윗줄) 1·2·3열 중 한 칸</b>에 놓아요.'},
    {id:'draftPlace',when:ptitle('시작 타일을 놓을 칸'),until:gone(ptitle('시작 타일을 놓을 칸')),sel:'.pbw',title:'노트 보드에 놓기',
     text:'내 보드(노트)의 <b>빛나는 빈칸</b>을 직접 눌러도 되고, 위 버튼을 눌러도 돼요. 노트는 가로·세로로 <b>줄을 채우면</b> 효과가 생겨요.'},
    {id:'turn',when:myTurn,sel:'.abar',title:'④ 내 차례 — 주 행동 하나',
     text:'내 차례에는 <b>주 행동을 딱 하나</b> 해요:<ul><li><b>아이디어 제시</b>: 회의 테이블에 아이디어를 놓고 행동을 발동</li><li><b>아이디어 회수</b>: 놓았던 아이디어를 거둬들이고 <b>휴식 보너스</b> 받기</li><li><b>내담자 치료</b>: 내담자의 💚 칸 채우기</li></ul><b>자유행동</b>은 언제든 할 수 있고, 마치면 <b>[턴 종료]</b>를 눌러요.'},
    {id:'table',when:myTurn,sel:box('회의 테이블'),title:'⑤ 회의 테이블',
     text:'아이디어를 놓는 판이에요. 판의 <b>꼭짓점</b>에 아이디어를 놓으면, 그 꼭짓점을 둘러싼 <b>행동칸</b> 중 하나를 말풍선 꼬리로 가리켜요. 행동칸 9개의 효과가 판에 적혀 있어요:<ul><li>☕1 / ☕2 / ☕3 → <b>노트 타일</b> 받기(커피를 낼수록 강한 타일)</li><li><b>끌어올리기 2회 + 이동 1회</b> (통찰 다이얼)</li><li><b>연구 카드</b> 사용·획득 / 논문 발표</li><li><b>교수</b> 이동 / 프로이트 위치로</li><li><b>저심도 통찰 3개 생성</b> (성장·자유·열정)</li><li><b>프로이트</b> 1~3칸 이동</li></ul>'},
    {id:'city',when:myTurn,sel:box('빈(Wien) 지도'),title:'⑥ 빈 지도 · 평판 트랙',
     text:'<b>프로이트</b>가 지도의 장소를 시계 방향으로 돌아요. 프로이트가 이동하면 <b>도착한 장소의 효과</b>가 발동돼요. 평판이 오를수록 트랙의 <b>보상</b>이 커지고, 평판이 <b>10</b>이 되면 종료 신호가 울려요(한 라운드 더 해요).'},
    {id:'goals',when:myTurn,sel:box('장소 목표'),title:'⑦ 장소 목표',
     text:'장소마다 <b>목표</b>가 있어요. 조건을 맞추면 점수를 얻어요.'},
    {id:'myboard',when:myTurn,sel:box('내 보드'),title:'⑧ 내 보드 — 통찰 다이얼',
     text:'<b>통찰</b>은 성장·자유·열정 세 색, <b>저심도·중심도·고심도</b> 세 단계로 쌓여요. 행동으로 통찰을 만들고 <b>끌어올려서</b> 치료 비용으로 써요. 맨 위 칩은 <b>점수·평판·커피·하트 모양 상자·기발한 아이디어·공급</b>이에요. 「중앙」은 아직 아무도 안 가진 통찰 더미예요.'},

    /* ---------- 따라 하기 ---------- */
    {id:'g1',when:guide1,sel:'[data-a="ideas"]',title:'🔨 따라 해 보기 ① 아이디어 제시',
     text:'첫 행동은 <b>[아이디어 제시]</b>예요. 아이디어(내 공급 3개)를 회의 테이블에 놓고 효과를 얻어요. 지금 눌러 보세요!'},
    {id:'g1v',when:()=>guide1v(),until:()=>!UI.pickV,sel:vtxSel,title:'놓을 자리 고르기',
     text:'회의 테이블의 <b>반짝이는 꼭짓점</b>을 누르세요. 이 꼭짓점은 <b>「성장·자유·열정 저심도 생성」</b> 행동칸을 가리킬 수 있어서 통찰을 얻기 좋아요.'},
    {id:'g1tail',when:ptitle('말풍선 꼬리'),until:gone(ptitle('말풍선 꼬리')),sel:'.abar',title:'가리킬 행동 고르기',
     text:'꼭짓점 둘레의 행동칸 중 <b>가리킬 행동</b>을 골라요. <b>「성장·자유·열정 저심도 생성」</b>을 누르세요. 한 번 가리킨 행동은 다시 못 골라요.'},
    {id:'g1count',when:ptitle('일반 아이디어 배치'),until:gone(ptitle('일반 아이디어 배치')),sel:'.abar',title:'아이디어 몇 개?',
     text:'<b>일반 아이디어를 몇 개</b> 놓을지 골라요. <b>개수만큼 그 행동이 여러 번</b> 발동돼요(한 번에 합쳐 최대 2개). <b>「일반 2개」</b>를 눌러 통찰을 두 번 받아 보세요!'},
    {id:'bright',when:ptitle('기발한 아이디어 배치'),until:gone(ptitle('기발한 아이디어 배치')),sel:'.abar',title:'기발한 아이디어 💡',
     text:'<b>기발한 아이디어</b>는 일반 아이디어와 같이 한 개로 세지만 내 <b>공급을 줄이지 않아요</b>. 일반을 0개로 하고 기발한 것만 놓을 수도 있어요.'},
    {id:'g1fire',when:ptitle('번째 발동'),until:gone(ptitle('번째 발동')),sel:'.abar',title:'행동 발동',
     text:'놓은 개수만큼 차례로 <b>발동</b>할지 물어봐요. <b>[발동]</b>을 누르면 효과를 받아요. 효과가 필요 없으면 [발동 안 함]도 돼요.'},
    {id:'g1pool',when:ptitle('중앙 통찰이 없어요'),until:gone(ptitle('중앙 통찰이 없어요')),sel:'.abar',title:'중앙 통찰이 바닥났어요',
     text:'새 통찰은 <b>중앙 더미</b>에서 가져와요. 중앙이 비면 <b>내 다이얼의 통찰 하나를 빼서</b> 쓰게 돼요(다른 색으로 바꿔 놓는 셈). 행동 전에 <b>중앙 통찰 수</b>(내 보드 위쪽 숫자)를 보면 좋아요. 아무거나 골라도 돼요.'},
    {id:'g1ink',when:ptitle('잉크병'),until:gone(ptitle('잉크병')),sel:'.abar',title:'잉크병 효과',
     text:'아이디어를 놓은 <b>줄</b>에 따라 <b>잉크병</b>이 정해진 칸만큼 움직이고, 도착한 칸의 <b>효과</b>를 받아요. <b>기발한 아이디어</b>가 있으면 1개당 이동을 ±1칸 조절할 수 있어요. 지금은 안내에 따라 효과를 눌러 마무리하세요.'},
    {id:'acted',when:()=>G&&G.phase==='play'&&canAct()&&!UI.prompt&&!UI.pickV&&P().acted,sel:'[data-a="end"]',title:'턴 종료',
     text:'주 행동을 했어요! 더 할 자유행동이 없으면 <b>[턴 종료]</b>를 눌러요. 종료하면 <b>하트 모양 상자를 사용</b>하고 → <b>내담자를 영입</b>한 뒤 → 다음 사람 차례예요. 잘못했다면 [↩ 되돌리기]로 직전 행동을 취소할 수 있어요(새 잠재몽을 뽑은 뒤엔 안 돼요).'},
    {id:'g2',when:guide2,sel:'[data-a="recall"]',title:'😴 따라 해 보기 ② 아이디어 회수',
     text:'테이블에 놓아 둔 아이디어(내 공급이 줄었어요)를 <b>되찾아야</b> 다시 쓸 수 있어요. <b>[아이디어 회수]</b>를 눌러 보세요. 회수하면 공급이 다시 채워지고, <b>휴식 보너스</b>(장소 보너스 → 노트 타일)도 받아요.'},
    {id:'g2rest',when:restP,until:()=>!restP(),sel:'.abar',title:'휴식 보너스 → 노트 타일',
     text:'회수의 보상이에요. ① <b>장소 보너스</b>를 하나 고르고(도서관·박물관 등), ② 그 장소의 <b>빈 보너스 칸</b>을 고르고, ③ <b>노트 타일</b>을 가져와서 ④ 내 보드(3×3)의 <b>빈칸에 놓아요</b>. 타일은 가로·세로 줄을 채우면 더 큰 효과가 생겨요. 안내대로 하나씩 눌러 보세요.'},
    {id:'g3',when:guide3,sel:'[data-a="treat"]',title:'🛋️ 내담자 치료 (다음 목표)',
     text:'이제 <b>[내담자 치료]</b>의 차례예요. 내담자 카드의 비용(통찰)을 내면 <b>💚 칸</b>이 하나씩 채워지고, 가득 차면 <b>완치 점수</b>를 얻어요. <b>한 번의 치료 행동에서 각 내담자는 1회씩만</b> 치료할 수 있어요. 통찰이 모이면 눌러 보세요. 아직 부족하면 위 두 행동을 반복해 통찰을 모으면 돼요!'},
    {id:'free',when:()=>!!UI.freeOpen&&canAct(),sel:'.abar',title:'자유행동',
     text:'자유행동은 <b>언제든</b>(다른 선택 도중에도) 할 수 있어요: ☕2 끌어올리기 · ☕2 이동 · ☕3→💡 · 통찰 3단→💚 · 💚→2점. 커피(☕)를 아껴 두면 유용해요.'},
    {id:'over',when:()=>G&&G.over,title:'🏁 게임 종료',
     text:'최종 점수에는 <b>점수 · 평판 순위 · 노트 줄 · 장소 태그 · 사례연구 · 하트 모양 상자 · 기발한 아이디어</b> 등이 반영돼요. 수고했어요! 이제 모듈과 여러 명으로 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_um','1');}catch(e){}}});
}
