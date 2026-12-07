/* 스위트랜드 튜토리얼 — AI(초급)와 2인으로 실제 게임을 하면서, 상황에 맞는 안내가 차례로 나옵니다. (엔진: tutorial.js) */
function startSweetTutorial(){
  // 고정 설정: 나(엘사) vs AI 초급, 기본 규칙, 1라운드 시작 카드는 리롤 방식
  SETUP.mode='local';SETUP.n=2;SETUP.adv=false;SETUP.turnVariant=false;SETUP.handMode='reroll';SETUP.patchMode=false;SETUP.pick='free';SETUP.mapMode='free';SETUP.randStart=false;
  SETUP.players[0].name='나';SETUP.players[0].char='elsa';SETUP.players[0].map='A';
  SETUP.players[1].type='beginner';SETUP.players[1].map='A';
  if(!CHARACTERS.some(c=>c.id==='elsa'))SETUP.players[0].char=CHARACTERS[0].id;
  if(SETUP.players[1].char===SETUP.players[0].char){const o=CHARACTERS.find(c=>c.id!==SETUP.players[0].char);if(o)SETUP.players[1].char=o.id;}
  const cfg=SETUP.players.slice(0,2).map((p,i)=>({name:i===0?'나':'AI 초급',char:p.char,ai:i>0?'beginner':null,map:'A'}));
  newGame(cfg,{advSkills:false,turnOrder:false,handMode:'reroll',aiBonus:true,patches:{}});
  UI.view=0;if(!SMALL_SCREEN())UI.overview=false;UI.foldInit=true;
  beginSetupAid();afterChange();
  const mine=()=>G&&G.phase!=='setup'&&humanHere();
  const pr=t=>UI.prompt&&!UI.prompt.ai&&(!t||UI.prompt.type===t);
  const act=()=>G&&G.phase==='action'&&humanHere()&&!UI.prompt;
  Tut.start({id:'sweetland',tips:[
    {id:'welcome',block:true,when:()=>G&&G.phase!=='setup',title:'📘 스위트랜드 튜토리얼에 오신 걸 환영해요',
     text:'AI(초급)와 2명이서 <b>진짜 게임을 한 판</b> 하면서 필요한 순간마다 설명해 드려요.<br><ul><li>게임은 <b>5라운드</b>, 매 라운드 「수입 → 행동 → 정리」 순서예요.</li><li>오른쪽 아래 카드는 <b>[알겠어요]</b>를 누르면 닫혀요. 노랗게 반짝이는 곳이 지금 보라는 곳이에요.</li><li>튜토리얼은 연습이니 마음껏 해 보세요. 언제든 위쪽 「나가기」(목록으로)로 끝낼 수 있어요.</li></ul>'},
    {id:'aid',when:()=>pr('aid'),until:()=>!pr('aid'),sel:'#aid-panel',title:'① 라운드 지원 보드',
     text:'먼저 <b>라운드 지원 토큰</b>을 놓을 칸을 골라요. 이 보드의 열마다 위·아래에 <b>지원 타일</b>이 있고, 내가 고른 칸의 타일이 <b>이번 라운드 수입</b>이 돼요.<br><img src="img/ic/pass.png" alt="패스" style="height:1.3em;vertical-align:middle"> 아이콘이 붙은 <b>밝은 타일</b>(「패스 지원」)은 <b>패스할 때 승점</b>을 줘요. 마음에 드는 열의 버튼을 눌러 보세요.'},
    {id:'reroll',when:()=>pr('cards'),until:()=>!pr('cards'),sel:'#hand',title:'② 시작 손패 리롤',
     text:'1라운드 시작 카드예요. 마음에 안 드는 카드는 <b>손패에서 눌러 선택</b>하고 [리롤]을 누르면 새 카드로 바뀌어요. 그대로 두려면 「리롤하지 않음」을 누르세요.<br>손패 카드는 <b>시민 카드</b>예요. 행동 구역을 쓸 때 <b>비용</b>으로 내거나, 카드 자체를 써서 효과를 얻을 수 있어요.'},
    {id:'income',when:()=>G&&G.phase==='income'&&mine(),sel:'.resbar',title:'③ 수입 단계 · 내 자원',
     text:'라운드가 시작되면 <b>수입</b>을 받아요. 각 자원 옆의 작은 숫자가 <b>라운드마다 들어오는 수입</b>이고, 큰 숫자가 지금 가진 양이에요.<br>카드·건축물·산업 열(자동화)로 수입을 늘려 가는 게 게임의 큰 줄기예요.'},
    {id:'sheet',when:act,sel:'.sheet',title:'④ 내 캐릭터 시트',
     text:'위쪽 시트는 내 <b>캐릭터</b>예요. 기본 능력이 항상 적용되고, <b>시계탑</b>을 해금하면 더 강한 능력이 열려요(해금 조건은 시트 아래 줄에 진행도로 나와요). 오른쪽 위 숫자는 지금 <b>승점</b>이에요.'},
    {id:'turn',when:act,sel:'.abar',title:'⑤ 행동 단계 — 내 차례',
     text:'행동 단계에서는 번갈아 가며 <b>주요 행동을 딱 하나</b> 해요:<ul><li><b>행동 구역 사용</b> (아래 「행동 구역」에서 고르기)</li><li><b>시민 카드 사용</b> (손패 카드 누르기)</li><li><b>기술 타일 뒤집기</b></li><li><b>패스</b> (이번 라운드 더 안 함)</li></ul>자원 바꾸기 같은 <b>자유행동</b>은 언제든 할 수 있고, 주요 행동 뒤에는 <b>[행동 확정]</b>으로 차례를 넘겨요. 잘못 눌렀다면 [되돌리기]!'},
    {id:'areas',when:act,sel:'.areas',title:'⑥ 행동 구역',
     text:'칸을 누르면 그 구역의 행동을 해요. 구역마다 <b>비용 ➜ 효과</b>가 적혀 있고, 아래 동그란 칸이 <b>자리</b>예요: 왼쪽 칸부터 <b>손패 1장·2장·3장</b>을 내야 해요. 자리는 한정이라 먼저 차지하면 상대가 못 써요.<br>짧은 모자 표시는 <b>기본 구역</b>, 긴 모자는 <b>고급 구역</b>(2·3라운드에 개방)이에요. 눌러서 한 번 해 보세요!'},
    {id:'map',when:act,sel:'#map-panel',title:'⑦ 영지 보드',
     text:'내 영지예요. <b>도로</b>를 깔아 타일에 닿으면 지형 타일이 <b>뒤집혀서</b> 보상을 줘요. 뒤집힌 지형이나 수도에는 <b>건축물</b>을 지을 수 있고, 항구를 몇 개 연결했는지에 따라 마지막에 점수가 가감돼요(0개 -40 … 4개 +10).'},
    {id:'props',when:act,sel:'.props',title:'⑧ 건축물 토큰',
     text:'텐트·하우스·빌딩은 <b>아래 줄부터</b> 순서대로 지어요. 줄 왼쪽이 <b>건설 비용</b>이에요. 연구소와 커피숍은 따로 있어요. 이미 지은 건 ✓로 표시돼요.'},
    {id:'tracks',when:act,sel:'.trackwrap',title:'⑨ 산업 · 음식 트랙',
     text:'<b>산업 트랙</b>: 마차(주황 칸)와 기관차(초록 칸)가 칸마다 보너스를 줘요. <b>패스할 때마다 산업 점수</b>가 들어와요(트랙 아래에 다음 패스 점수가 표시돼요).<br><b>음식 트랙</b>: 음식 마커가 앞으로 가면 <b>토끼 쿠키</b>를 꺼낼 수 있어요.'},
    {id:'prosp',when:act,sel:'.prosp',title:'⑩ 번영 트랙',
     text:'번영 트랙에서 앞으로 나아갈수록 <b>게임 종료 시 점수</b>가 커져요. 다이아몬드 표시 칸은 <b>다이아 1개</b>를 내야 들어갈 수 있어요. 끝칸에 <b>가장 먼저</b> 도착하면 보너스(선점)가 있어요.'},
    {id:'goals',when:act,sel:'.miles',title:'⑪ 마일스톤 · 최종 점수 타일',
     text:'<b>마일스톤</b>은 조건을 먼저 달성한 사람이 <b>10점</b>을 가져가요(내 진행도가 칸마다 보여요). <b>최종 점수 타일</b>은 게임 끝에 1위 15점 · 2위 7점이에요.'},
    {id:'endturn',when:()=>G&&G.phase==='action'&&humanHere()&&!UI.prompt&&G.turn&&G.turn.mainDone,sel:'[data-a="endturn"]',title:'행동 확정',
     text:'주요 행동을 했어요! 더 할 자유행동이 없으면 <b>[행동 확정]</b>을 눌러 차례를 넘기세요. 마음에 안 들면 [되돌리기]로 행동 전으로 돌아갈 수 있어요.'},
    {id:'pass',when:()=>G&&G.phase==='action'&&humanHere()&&!UI.prompt&&G.round>=1&&P(G.cur).passed===false&&G.players.some(p=>p.passed),sel:'[data-a="pass"]',title:'패스',
     text:'상대가 먼저 <b>패스</b>했네요. 패스하면 이번 라운드 행동을 끝내고 <b>산업 점수</b>·지원 타일 효과 등을 받아요. 할 일이 없거나 자원이 바닥나면 패스하세요. 모두 패스하면 라운드가 끝나요.'},
    {id:'cleanup',when:()=>G&&G.phase==='cleanup',title:'정리 단계',
     text:'모두 패스하면 <b>정리 단계</b>예요. 행동 구역의 자리가 모두 비워지고 다음 라운드가 시작돼요. 2라운드엔 고급 구역 N·P, 3라운드엔 O·Q가 열려요. <b>5라운드</b>가 끝나면 최종 점수를 계산해요.'},
    {id:'final',when:()=>G&&G.phase==='end',title:'🏁 게임 종료',
     text:'최종 점수에는 <b>도시·산업 점수, 항구, 번영 트랙, 금·다이아, 마일스톤, 최종 점수 타일</b>이 반영돼요. 수고했어요! 이제 일반 게임에서 다양한 캐릭터와 AI 난이도로 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_sweetland','1');}catch(e){}}});
}
