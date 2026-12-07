/* 스위트랜드 튜토리얼 — AI(초급)와 2인으로 실제 게임을 하며, 1라운드는 "건설 → 산업 → 패스"를 직접 따라 해 보는 안내가 나옵니다. (엔진: tutorial.js) */
function startSweetTutorial(){
  // 고정 설정: 나(엘사, 선공) vs AI 초급, 기본 규칙, 1라운드 시작 카드는 리롤 방식
  SETUP.mode='local';SETUP.n=2;SETUP.adv=false;SETUP.turnVariant=false;SETUP.handMode='reroll';SETUP.patchMode=false;SETUP.pick='free';SETUP.mapMode='free';SETUP.randStart=false;
  SETUP.players[0].name='나';SETUP.players[0].char='elsa';SETUP.players[0].map='A';
  SETUP.players[1].type='beginner';SETUP.players[1].map='A';
  if(!CHARACTERS.some(c=>c.id==='elsa'))SETUP.players[0].char=CHARACTERS[0].id;
  if(SETUP.players[1].char===SETUP.players[0].char){const o=CHARACTERS.find(c=>c.id!==SETUP.players[0].char);if(o)SETUP.players[1].char=o.id;}
  const cfg=SETUP.players.slice(0,2).map((p,i)=>({name:i===0?'나':'AI 초급',char:p.char,ai:i>0?'beginner':null,map:'A'}));
  newGame(cfg,{advSkills:false,turnOrder:false,handMode:'reroll',aiBonus:true,patches:{}});
  UI.view=0;if(!SMALL_SCREEN())UI.overview=false;UI.foldInit=true;
  beginSetupAid();afterChange();
  const me=()=>P(0);
  const mine=()=>G&&G.phase!=='setup'&&humanHere();
  const ptxt=(s,t)=>()=>!!(UI.prompt&&!UI.prompt.ai&&(!t||UI.prompt.type===t)&&(!s||String(UI.prompt.text).includes(s)));
  const gone=f=>()=>!f();
  const act=()=>G&&G.phase==='action'&&humanHere()&&!UI.prompt;
  const built=()=>{const p=me();return (p.props.tent+p.props.house+p.props.building+p.props.lab)>0||p.props.coffee.some(x=>x);};
  const area=id=>`[data-a="area"][data-v="${id}"]`;
  const guideBuild=()=>act()&&G.round===1&&!built()&&!G.turn.mainDone;
  const guideInd=()=>act()&&G.round===1&&built()&&me().ind.car===0&&!G.turn.mainDone;
  const guidePass=()=>act()&&G.round===1&&built()&&me().ind.car>0&&!G.turn.mainDone;
  Tut.start({id:'sweetland',tips:[
    {id:'welcome',block:true,when:()=>G&&G.phase!=='setup',title:'📘 스위트랜드 튜토리얼에 오신 걸 환영해요',
     text:'AI(초급)와 2명이서 <b>진짜 게임을 한 판</b> 하면서 설명해 드려요. 특히 <b>1라운드는 건물 짓기 → 산업 트랙 → 패스</b>를 같이 해 봐요.<ul><li>게임은 <b>5라운드</b>, 매 라운드 「수입 → 행동 → 정리」 순서예요.</li><li>이 카드의 <b>[알겠어요]</b>를 누르면 닫혀요. 주황색으로 반짝이는 곳이 지금 볼 곳이에요.</li><li>카드가 가리면 <b>↕</b> 버튼으로 위아래로 옮기세요. 연습이니 마음껏 해 보세요 (잘못 눌러도 [되돌리기] 가능).</li></ul>'},
    {id:'goal',when:()=>G&&G.phase!=='setup',title:'🎯 게임의 목표',
     text:'5라운드 동안 영지를 키워 <b>승점</b>을 가장 많이 모으면 이겨요. 승점은 이런 데서 나와요:<ul><li><b>도시 점수</b>(건물을 지어 도시를 만들기)</li><li><b>산업 점수</b>(산업 트랙, <b>패스할 때마다</b> 받음)</li><li><b>번영 트랙</b>, 항구 연결, 금·다이아, 마일스톤, 최종 점수 타일</li></ul>지금 가진 점수 합계 예상치는 아래 내 시트의 <b>예상 점수</b>에서 볼 수 있어요.'},
    {id:'aid',when:ptxt('', 'aid'),until:gone(ptxt('', 'aid')),sel:'#aid-panel',title:'① 라운드 지원 보드',
     text:'먼저 <b>라운드 지원 토큰</b>을 놓을 칸을 골라요. 이 보드의 열마다 위·아래에 <b>지원 타일</b>이 있고, 내가 고른 칸의 타일이 <b>이번 라운드 수입</b>이 돼요.<br><img src="img/ic/pass.png" alt="패스" style="height:1.3em;vertical-align:middle"> 아이콘이 붙은 <b>밝은 타일</b>(「패스 지원」)은 <b>패스할 때 승점</b>을 줘요.<br><b>지금은 마음에 드는 열을 아무거나</b> 눌러 보세요.'},
    {id:'reroll',when:ptxt('', 'cards'),until:gone(ptxt('', 'cards')),sel:'#hand',title:'② 시작 손패 리롤',
     text:'1라운드 시작 카드예요. 마음에 안 드는 카드는 <b>손패에서 눌러 선택</b>하고 [리롤]을 누르면 새 카드로 바뀌어요. 그대로 두려면 「리롤하지 않음」을 누르세요.<br>손패 카드(<b>시민 카드</b>)는 두 가지로 쓰여요: ① 행동 구역을 쓸 때 <b>비용으로 버리기</b> ② 카드 자체의 <b>효과 사용</b>. <b>지금은 「리롤하지 않음」</b>을 누르세요.'},
    {id:'alloc',when:ptxt('','alloc'),until:gone(ptxt('','alloc')),sel:'.abar',title:'기본 자원 고르기',
     text:'수입 효과로 <b>기본 자원</b>(밀·목재·철)을 원하는 만큼 나눠 받아요. <b>+ 버튼</b>으로 개수를 정하고 [확인]을 누르세요. 곧 <b>건물을 지을 거라서</b> 목재와 철이 필요해요 — 철 쪽을 넉넉히 받아 두면 좋아요.'},
    {id:'income',when:()=>G&&G.phase==='income'&&mine(),sel:'.resbar',title:'③ 수입 단계 · 내 자원',
     text:'라운드가 시작되면 <b>수입</b>을 받아요. 자원은 5가지예요: <b>금 · 밀 · 목재 · 철 · 다이아</b>. 각 자원의 <b>큰 숫자</b>는 지금 가진 양, 옆의 <b>작은 숫자</b>는 매 라운드 들어오는 수입이에요(다이아는 수입이 없어요).<br>수입은 건물·산업 열·카드로 늘려 가요.'},
    {id:'sheet',when:act,sel:'.sheet',title:'④ 내 캐릭터 시트',
     text:'위쪽 시트는 내 <b>캐릭터</b>(엘사)예요. <b>기본 능력</b>이 항상 적용되고, <b>시계탑</b>을 해금하면 더 강한 능력이 열려요(해금 조건은 시트 아래 줄에 진행도로 나와요). 오른쪽 위 숫자는 지금 <b>승점</b>이에요.'},
    {id:'turn',when:act,sel:'.abar',title:'⑤ 행동 단계 — 내 차례',
     text:'행동 단계에서는 번갈아 가며 <b>주요 행동을 딱 하나</b> 해요:<ul><li><b>행동 구역 사용</b> (아래 「행동 구역」에서 고르기)</li><li><b>시민 카드 사용</b> (손패 카드 누르기)</li><li><b>기술 타일 뒤집기</b></li><li><b>패스</b> (이번 라운드는 더 안 함)</li></ul>자원 바꾸기 같은 <b>자유행동</b>은 언제든 가능해요. 주요 행동을 하면 <b>[행동 확정]</b>으로 차례를 넘기고, 실수하면 [되돌리기]! 모두가 패스하면 라운드가 끝나요.'},
    {id:'areas',when:act,sel:'.areas',title:'⑥ 행동 구역 — 무엇이 있나',
     text:'구역마다 <b>비용 ➜ 효과</b>가 적혀 있어요. 기본 구역:<ul><li><b>A 개간</b> 밀6 → 지형 타일 3개 놓기</li><li><b>B 식량</b> 밀4 → 음식 +2 · <b>C 토끼쿠키</b> 밀4 → 토끼 1</li><li><b>D 도로</b> 목재6 → 도로 3개</li><li><b>E 건설</b> 건축물 토큰 비용 → 건물 2개까지</li><li><b>F 산업</b> 철3 → 산업 트랙 +2</li></ul>특수 구역: <b>G 번영</b>(다이아2) · <b>H 행동 디스크</b> · <b>I 다이아 1개</b> · <b>J 카드 2장</b> · <b>K 금 6</b>. 고급 구역(M~Q)은 2·3라운드에 열려요.'},
    {id:'slots',when:act,sel:'.areas',title:'⑦ 자리 = 손패 비용',
     text:'구역마다 아래에 <b>동그란 자리</b>가 있어요. 자리는 한정이고, <b>먼저 쓴 사람이 차지</b>해요. 쓰려면 <b>손패 카드를 버려야</b> 하는데: <b>왼쪽 칸 = 1장 · 가운데 = 2장 · 오른쪽 = 3장</b>이에요. 그래서 일찍 쓸수록 싸요!'},
    {id:'map',when:act,sel:'#map-panel',title:'⑧ 영지 보드',
     text:'내 영지예요. 점선 타일은 <b>아직 안 뒤집힌 지형</b>이고, <b>도로</b>가 닿으면 <b>뒤집혀서</b> 보상을 줘요. <b>뒤집힌 지형(또는 가운데 수도)</b>에만 건물을 지을 수 있어요. 항구를 몇 개 연결했는지에 따라 마지막에 점수가 가감돼요(0개 -40 … 4개 +10).'},
    {id:'props',when:act,sel:'.props',title:'⑨ 건축물 토큰 — 어떻게 짓나',
     text:'<b>텐트 · 하우스 · 빌딩</b>은 <b>아래 줄부터 순서대로</b> 지어요(왼쪽이 줄 비용). 지을 때마다 그 줄의 <b>보너스</b>(수입 올리기, 번영 등)를 받아요. <b>연구소</b>는 산업 트랙의 문을 열고, <b>커피숍</b>은 산업 보너스를 줘요. 지은 건 ✓로 표시돼요.<br><b>짓는 법</b>: ① 「E 건설」 구역을 누른다 → ② 손패 1장 낸다 → ③ 토큰 고르기(비용 지불) → ④ 지도의 반짝이는 칸에 놓기. 곧 같이 해 봐요!'},
    {id:'tracks',when:act,sel:'.trackwrap',title:'⑩ 산업 · 음식 트랙 — 산업 점수는 어디?',
     text:'<b>산업 점수</b>는 이 트랙 그림에서 나와요. <b>마차</b>(주황 칸)와 <b>기관차</b>(초록 칸)가 칸을 지나갈 때마다 그 칸의 보너스를 받고, 트랙의 <b>우유병 아이콘</b> 위치를 지나가면 <b>그 뒤 패스할 때마다 산업 점수</b>를 받아요(아이콘 점수 1·1·2·2점).<br>트랙 아래 <b>「다음 패스 산업 점수 +N」</b>이 지금 패스하면 받을 점수예요. 일부 칸은 <b>연구소</b>를 지어야 문이 열려요(「개방」 표시).<br><b>음식 트랙</b>: 음식 마커가 앞으로 가면 <b>토끼 쿠키</b>를 꺼낼 수 있어요.'},
    {id:'prosp',when:act,sel:'.prosp',title:'⑪ 번영 트랙',
     text:'번영 트랙에서 앞으로 나아갈수록 <b>게임 종료 시 점수</b>가 커져요. 다이아몬드 표시 칸은 <b>다이아 1개</b>를 내야 들어갈 수 있어요. 끝칸에 <b>가장 먼저</b> 도착하면 보너스(선점)가 있어요.'},
    {id:'goals',when:act,sel:'.miles',title:'⑫ 마일스톤 · 최종 점수 타일',
     text:'<b>마일스톤</b>은 조건을 먼저 달성한 사람이 <b>10점</b>을 가져가요(내 진행도가 칸마다 보여요). <b>최종 점수 타일</b>은 게임 끝에 1위 15점 · 2위 7점이에요.'},

    /* ---------- 1라운드 따라 하기 ---------- */
    {id:'g1',when:guideBuild,sel:area('E'),title:'🔨 따라 해 보기 ① 건물 짓기',
     text:'자, 첫 행동은 <b>건물 짓기</b>예요. 지금 자원(철6·목재7)이면 텐트 하나를 지을 수 있어요. <b>「E 건설」 구역</b>을 눌러 보세요.'},
    {id:'g1card',when:ptxt('손패 비용','cards'),until:gone(ptxt('손패 비용','cards')),sel:'#hand',title:'손패 카드 내기',
     text:'구역을 쓰는 <b>비용</b>이에요. 첫 자리라서 <b>카드 1장</b>만 내면 돼요. 손패에서 <b>아무 카드나 눌러</b> 선택한 뒤 위의 <b>[확인]</b>을 누르세요. (쓸모 없어 보이는 카드를 버리는 게 좋아요)'},
    {id:'g1tok',when:ptxt('건축물 토큰 선택'),until:gone(ptxt('건축물 토큰 선택')),sel:'.abar',title:'건축물 토큰 고르기',
     text:'지을 건물을 골라요. 각 버튼에 <b>비용(목재·철)</b>과 <b>줄 보너스</b>가 나와요. 처음이니 <b>「치즈 텐트 1줄」</b>을 골라 보세요(목재2·철3). 건설 구역은 <b>최대 2개</b>까지 지을 수 있어요.'},
    {id:'g1hex',when:ptxt('을(를) 놓을 칸'),until:gone(ptxt('을(를) 놓을 칸')),sel:'#map-panel',title:'건물 놓을 칸',
     text:'영지에서 <b>반짝이는 칸</b>(수도 또는 뒤집힌 지형)을 눌러 건물을 놓아요. 놓으면 <b>그 지형 타일의 효과</b>도 같이 받아요. 아래 [영지 보드로 이동]을 누르면 지도로 스크롤돼요.'},
    {id:'g1bonus',when:()=>ptxt('보너스를 하나')()||ptxt('올릴 수입 트랙')(),until:()=>!(ptxt('보너스를 하나')()||ptxt('올릴 수입 트랙')()),sel:'.abar',title:'줄 보너스',
     text:'건물을 지으면 그 줄의 <b>보너스</b>를 받아요. 여기서는 <b>수입을 올릴 자원</b>이나 <b>번영 +1</b> 중에서 골라요. 수입을 올리면 <b>매 라운드 더 받으니</b> 초반엔 수입이 좋아요. 골라 보세요!'},
    {id:'g1more',when:ptxt('건축물 토큰 선택 (2/2)'),until:gone(ptxt('건축물 토큰 선택 (2/2)')),sel:'.abar',title:'두 번째 건물?',
     text:'「E 건설」은 건물을 2개까지 지어요. 하지만 <b>철이 모자라면</b> 못 지어요(철 3 남음). 이번엔 위의 <b>[그만하기]</b>를 눌러 마치세요.'},
    {id:'g1done',when:()=>act()&&G.round===1&&built()&&G.turn.mainDone&&me().ind.car===0,sel:'[data-a="endturn"]',title:'✔ 건물 완성! 행동 확정',
     text:'첫 건물을 지었어요! 이제 <b>[행동 확정]</b>을 눌러 차례를 넘기세요. AI가 한 번 행동하고 다시 내 차례가 와요.'},
    {id:'g2',when:guideInd,sel:area('F'),title:'🚂 따라 해 보기 ② 산업 트랙 올리기',
     text:'이번엔 <b>「F 산업」</b>(철 3)을 눌러 <b>산업 트랙</b>을 올려 봐요. 손패 카드 1장을 내면 마차가 <b>2칸</b> 전진하고, 지나가는 칸의 보너스를 받아요. (이번 라운드 남은 철이 딱 3이에요!)'},
    {id:'g2mix',when:ptxt('지형 ','mixed'),until:gone(ptxt('지형 ','mixed')),sel:'#map-panel',title:'트랙 칸 보너스: 지형 + 도로',
     text:'마차가 3번 칸에 도착해서 <b>지형 1 + 도로 1</b> 보너스가 나왔어요. 지도에서 <b>지형 타일을 놓을 칸</b>, <b>도로를 놓을 가장자리</b>를 눌러 채워 보세요. 순서는 마음대로예요. 도로가 지형 타일에 닿으면 뒤집혀서 보상이 생겨요.'},
    {id:'g2track',when:()=>act()&&G.round===1&&built()&&me().ind.car>0,sel:'.trackwrap',title:'산업 트랙을 확인해요',
     text:'마차 마커가 트랙 위로 <b>전진</b>했어요(트랙 아래 「마차 N번 칸」). 아직 우유병 아이콘까지는 멀어서 「다음 패스 산업 점수」는 +0이에요. 마차·기관차를 아이콘 너머로 보낼수록 <b>패스할 때마다</b> 점수가 쌓여요. 이게 산업 점수의 핵심이에요.'},
    {id:'g2done',when:()=>act()&&G.round===1&&built()&&me().ind.car>0&&G.turn.mainDone,sel:'[data-a="endturn"]',title:'✔ 행동 확정',
     text:'<b>[행동 확정]</b>을 눌러 차례를 넘기세요.'},
    {id:'g3',when:guidePass,sel:'[data-a="pass"]',title:'🏳️ 따라 해 보기 ③ 패스',
     text:'이번 라운드는 여기까지! <b>[패스]</b>를 눌러 보세요. 패스하면 이번 라운드 행동이 끝나고, <b>산업 점수</b>와 라운드 지원 보드의 <b>패스 효과</b>를 받아요.'},
    {id:'g3cards',when:ptxt('패스 전에 카드'),until:gone(ptxt('패스 전에 카드')),sel:'.abar',title:'패스 전에 남은 카드',
     text:'<b>손패에 남은 카드는 정리 단계에서 그냥 버려져요</b>(다음 라운드로 안 넘어가요). 그러니 패스 전에 남은 카드를 <b>쓰거나 자원으로 바꿀 수 있어요</b>. 쓸 카드가 없으면 보이는 선택지 중 마지막/건너뛰기를 고르세요.'},
    {id:'pass',when:()=>G&&G.phase==='action'&&humanHere()&&!UI.prompt&&G.round>=2&&G.players.some(p=>p.passed)&&!P(G.cur).passed,sel:'[data-a="pass"]',title:'패스 (상대가 먼저 했네요)',
     text:'상대가 먼저 <b>패스</b>했네요. 패스하면 이번 라운드 행동을 끝내고 산업 점수·지원 타일 효과 등을 받아요. 할 일이 없거나 자원이 바닥나면 패스하세요. 모두 패스하면 라운드가 끝나요.'},
    {id:'round2',when:()=>G&&G.round===2&&G.phase==='income'&&mine(),title:'🔁 2라운드 — 수입 다시',
     text:'새 라운드가 시작됐어요. 다시 <b>수입</b>을 받고행동 구역의 자리는 모두 비워졌어요. 2라운드부터는 <b>고급 구역 N·P</b>도 쓸 수 있어요. 이제 배운 것을 응용해 보세요: 건물을 더 짓고, 도로로 지형을 뒤집고, 산업 트랙을 올리세요!'},
    {id:'cleanup',when:()=>G&&G.phase==='cleanup',title:'정리 단계',
     text:'모두 패스하면 <b>정리 단계</b>예요. 행동 구역의 자리가 모두 비워지고 손패가 정리돼요. 3라운드엔 고급 구역 O·Q가 열려요. <b>5라운드</b>가 끝나면 최종 점수를 계산해요.'},
    {id:'final',when:()=>G&&G.phase==='end',title:'🏁 게임 종료',
     text:'최종 점수에는 <b>도시·산업 점수, 항구, 번영 트랙, 금·다이아, 마일스톤, 최종 점수 타일</b>이 반영돼요. 수고했어요! 이제 일반 게임에서 다양한 캐릭터와 AI 난이도로 도전해 보세요.'}
  ],onDone:()=>{try{localStorage.setItem('tut_sweetland','1');}catch(e){}}});
}
