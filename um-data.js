/* Unconscious Mind — 카드 데이터 (직접 해독, 부분 완성본)
 * 표기법
 *  통찰: 'G'|'F'|'P'|'A'(아무색) + 레벨 1=Minor(◇) 2=Median(⬡) 3=Major(○)   예) 'G2' = 중간 성장
 *  비용(cost)은 사용할 통찰 목록, 보상(gain)은 토큰 목록
 *  gain 토큰: gen:XN(통찰 생성) coffee idea(bright) hsb(하트 모양 상자) res(연구 카드 획득) play(연구 카드 사용)
 *             pub(논문 발표) nb(노트 타일 획득) nbfx(노트 효과 1개 발동) prof(교수 이동 1-2/프로이트 위치)
 *             freud(프로이트 1-3) locany(원하는 장소 효과) ink(잉크병 이동) vp:N  s(억제) e(끌어올리기) t(이동)
 *  장소: LIB 도서관, THE 극장(Theater), OPE 오페라, UNI 박물관, MUS 대학, CAF 카페
 *  ※ 해독 신뢰도: 타일/꿈 = 높음(아이콘 선명), 나머지는 아직 미해독
 */
const LOC = { LIB:'도서관', THE:'극장', OPE:'오페라', UNI:'박물관', MUS:'대학', CAF:'카페' };
const DISTRICT = { LIB:'G', THE:'G', UNI:'R', CAF:'R', OPE:'P', MUS:'P' }; // 초록/빨강/보라

// 노트 타일: main = {cost?, gain}, banner = {loc} 또는 {gain}
const NB_L1 = [
 {main:{cost:['s'],gain:['e','gen:G1']},banner:{loc:'LIB'}},
 {main:{cost:['coffee'],gain:['gen:G2','gen:G1']},banner:{loc:'LIB'}},
 {main:{cost:['s'],gain:['gen:A2']},banner:{loc:'THE'}},
 {main:{cost:['s'],gain:['gen:A2']},banner:{loc:'OPE'}},
 {main:{cost:['s'],gain:['gen:A2']},banner:{loc:'UNI'}},
 {main:{cost:['s'],gain:['e','e']},banner:{loc:'THE'}},
 {main:{cost:['s'],gain:['e','e']},banner:{loc:'OPE'}},
 {main:{cost:['s'],gain:['e','e']},banner:{loc:'UNI'}},
 {main:{gain:['gen:G1','gen:G1']},banner:{gain:['e','t']}},
 {main:{gain:['gen:F1','gen:F1']},banner:{gain:['e','t']}},
 {main:{gain:['gen:P1','gen:P1']},banner:{gain:['e','t']}},
 {main:{cost:['s'],gain:['e','gen:F1']},banner:{loc:'MUS'}},
 {main:{gain:['gen:G2']},banner:{gain:['e','t']}},
 {main:{gain:['gen:F2']},banner:{gain:['e','t']}},
 {main:{gain:['gen:P2']},banner:{gain:['e','t']}},
 {main:{gain:['gen:G1','gen:G1']},banner:{gain:['gen:G2']}},
 {main:{gain:['gen:F1','gen:F1']},banner:{gain:['gen:F2']}},
 {main:{gain:['gen:P1','gen:P1']},banner:{gain:['gen:P2']}},
 {main:{gain:['gen:G2']},banner:{gain:['gen:G1','gen:G1']}},
 {main:{gain:['gen:F2']},banner:{gain:['gen:F1','gen:F1']}},
 {main:{gain:['gen:P2']},banner:{gain:['gen:P1','gen:P1']}},
 {main:{cost:['s'],gain:['e','gen:P1']},banner:{loc:'CAF'}},
 {main:{cost:['coffee'],gain:['gen:F2','gen:F1']},banner:{loc:'MUS'}},
 {main:{cost:['coffee'],gain:['gen:P2','gen:P1']},banner:{loc:'CAF'}},
];
const NB_L2 = [
 {main:{cost:['s'],gain:['res']},banner:{loc:'LIB'}},
 {main:{cost:['s'],gain:['res']},banner:{loc:'MUS'}},
 {main:{cost:['s'],gain:['res']},banner:{loc:'CAF'}},
 {main:{cost:['coffee'],gain:['gen:G3']},banner:{loc:'LIB'}},
 {main:{cost:['coffee'],gain:['gen:F3']},banner:{loc:'MUS'}},
 {main:{cost:['coffee'],gain:['gen:P3']},banner:{loc:'CAF'}},
 {main:{cost:['G1'],gain:['gen:G3']},banner:{loc:'THE'}},
 {main:{cost:['F1'],gain:['gen:F3']},banner:{loc:'OPE'}},
 {main:{cost:['P1'],gain:['gen:P3']},banner:{loc:'UNI'}},
 {main:{cost:['G1'],gain:['gen:G2','coffee']},banner:{loc:'THE'}},
 {main:{cost:['F1'],gain:['gen:F2','coffee']},banner:{loc:'OPE'}},
 {main:{cost:['P1'],gain:['gen:P2','coffee']},banner:{loc:'UNI'}},
 {main:{cost:['G2'],gain:['res','play']},banner:{gain:['gen:G2']}},
 {main:{cost:['F2'],gain:['res','play']},banner:{gain:['gen:F2']}},
 {main:{cost:['P2'],gain:['res','play']},banner:{gain:['gen:P2']}},
 {main:{cost:['G1','s'],gain:['gen:A3']},banner:{gain:['gen:G1','gen:G1']}},
 {main:{cost:['F1','s'],gain:['gen:A3']},banner:{gain:['gen:F1','gen:F1']}},
 {main:{cost:['P1','s'],gain:['gen:A3']},banner:{gain:['gen:P1','gen:P1']}},
 {main:{cost:['A2'],gain:['hsb']},banner:{gain:['gen:G2']}},
 {main:{cost:['A2'],gain:['hsb']},banner:{gain:['gen:F2']}},
 {main:{cost:['A2'],gain:['hsb']},banner:{gain:['gen:P2']}},
 {main:{cost:['G1','s'],gain:['hsb']},banner:{gain:['gen:G1','gen:G1']}},
 {main:{cost:['F1','s'],gain:['hsb']},banner:{gain:['gen:F1','gen:F1']}},
 {main:{cost:['P1','s'],gain:['hsb']},banner:{gain:['gen:P1','gen:P1']}},
];

// 꿈 카드: cost(사용 통찰), therapy(치료점수=하트 수), gain(보상), choice(둘 중 하나), vp, icon(상심의 막 매칭: wind/cloud/eye)
const LATENT = [
 {cost:['G2','F1','F1'],th:2,gain:['res','play']},
 {cost:['F2','P1','P1'],th:2,gain:['res','play']},
 {cost:['P2','G1','G1'],th:2,gain:['res','play']},
 {cost:['G3','A3'],th:3,choice:['pub','idea']},
 {cost:['F3','A3'],th:3,choice:['pub','idea']},
 {cost:['P3','A3'],th:3,choice:['pub','idea']},
 {cost:['G2','F1','P1'],th:2,gain:['nb']},
 {cost:['F2','P1','G1'],th:2,gain:['nb']},
 {cost:['P2','G1','F1'],th:2,gain:['nb']},
 {cost:['G3','G1','P1'],th:3,gain:['prof']},
 {cost:['F3','F1','G1'],th:3,gain:['prof']},
 {cost:['P3','P1','F1'],th:3,gain:['prof']},
 {cost:['G3','F2'],th:2,gain:['ink:1']},
 {cost:['F3','P2'],th:2,gain:['ink:1']},
 {cost:['P3','G2'],th:2,gain:['ink:1']},
 {cost:['G3','A2'],th:3,gain:['freud']},
 {cost:['F3','A2'],th:3,gain:['freud']},
 {cost:['P3','A2'],th:3,gain:['freud']},
 {cost:['G3','P2'],th:2,gain:['nbcol']},
 {cost:['F3','G2'],th:2,gain:['nbcol']},
 {cost:['P3','F2'],th:2,gain:['nbcol']},
 {cost:['G3','G1','F1'],th:3,gain:['locany']},
 {cost:['F3','F1','P1'],th:3,gain:['locany']},
 {cost:['P3','P1','G1'],th:3,gain:['locany']},
];
const MANIFEST = [
 {cost:['G3','P1'],th:2,vp:3,icon:['wind']},
 {cost:['F3','G1'],th:2,vp:3,icon:['cloud']},
 {cost:['P3','F1'],th:2,vp:3,icon:['eye']},
 {cost:['G3','F1','F1'],th:3,gain:['idea']},
 {cost:['F3','P1','P1'],th:3,gain:['idea']},
 {cost:['P3','G1','G1'],th:3,gain:['idea']},
 {cost:['G3','F1'],th:2,vp:3,icon:['wind']},
 {cost:['F3','P1'],th:2,vp:3,icon:['cloud']},
 {cost:['P3','G1'],th:2,vp:3,icon:['eye']},
 {cost:['G3','F3'],th:4},
 {cost:['F3','P3'],th:4},
 {cost:['P3','G3'],th:4},
 {cost:['G3','P2'],th:2,gain:['idea'],icon:['wind','eye']},
 {cost:['F3','G2'],th:2,gain:['idea'],icon:['cloud','wind']},
 {cost:['P3','F2'],th:2,gain:['idea'],icon:['eye','cloud']},
 {cost:['G3','F2','F1'],th:3,vp:3},
 {cost:['F3','P2','P1'],th:3,vp:3},
 {cost:['P3','G2','G1'],th:3,vp:3},
 {cost:['G3','F2'],th:2,gain:['idea'],icon:['wind','cloud']},
 {cost:['F3','P2'],th:2,gain:['idea'],icon:['cloud','eye']},
 {cost:['P3','G2'],th:2,gain:['idea'],icon:['eye','wind']},
 {cost:['G3','P2','P1'],th:3,vp:3},
 {cost:['F3','G2','G1'],th:3,vp:3},
 {cost:['P3','F2','F1'],th:3,vp:3},
];
// 연구 카드 36장 = 볼륨 3색 × 12 (색: 초록=G, 보라=F, 빨강=P 가정, 논문 색 매칭은 논문 해독 후 확인)
// 같은 12장 구성이 색마다 반복. tags=장소 태그, gain=즉시 효과(없으면 [])
const RESEARCH_TEMPLATE = {
  G:{A:'THE',B:'LIB'}, F:{A:'OPE',B:'MUS'}, P:{A:'UNI',B:'CAF'}
};
function researchDeck(){
  const out=[];
  for(const q of ['G','F','P']){
    const A=RESEARCH_TEMPLATE[q].A, B=RESEARCH_TEMPLATE[q].B;
    // 그림(스프라이트) 순서가 색마다 다름: 초록=원래 순서, 보라·빨강=아래 순서 (사진과 대조)
    const set = q==='G' ? [
      {tags:[],gain:['coffee','coffee','coffee']},
      {tags:[A],gain:['gen:'+q+'1','gen:'+q+'1']},
      {tags:[B],gain:['gen:'+q+'1','gen:'+q+'1']},
      {tags:[A],gain:['gen:'+q+'2']},
      {tags:[B],gain:['gen:'+q+'2']},
      {tags:[A,A],gain:['gen:'+q+'1']},
      {tags:[B,B],gain:['gen:'+q+'1']},
      {tags:[A,B],gain:[]},
      {tags:[],gain:['e','e','e']},
      {tags:[],gain:['gen:'+q+'3']},
      {tags:[],gain:['hsb']},
      {tags:[],gain:['nb']},
    ] : [
      {tags:[],gain:['coffee','coffee','coffee']},
      {tags:[A,B],gain:[]},
      {tags:[],gain:['e','e','e']},
      {tags:[],gain:['gen:'+q+'3']},
      {tags:[],gain:['hsb']},
      {tags:[],gain:['nb']},
      {tags:[A],gain:['gen:'+q+'1','gen:'+q+'1']},
      {tags:[B],gain:['gen:'+q+'1','gen:'+q+'1']},
      {tags:[A],gain:['gen:'+q+'2']},
      {tags:[B],gain:['gen:'+q+'2']},
      {tags:[B,B],gain:['gen:'+q+'1']},
      {tags:[A,A],gain:['gen:'+q+'1']},
    ];
    set.forEach(c=>out.push({vol:q,...c}));
  }
  return out;
}
// ✔ 2026-12 원본 사진(github um-img)과 대조 완료: 보라/빨강 [A,A]/[B,B] 배치 정상 (순서만 시트와 다르고 구성은 동일)

// 일반 내담자(Routine): th=치료트랙 길이(하트), vp=완치 점수, tag=장소 태그, fx=상시 효과(해독 중, 문장은 추정)
const ROUTINE = [
 {th:2,vp:8,tag:['MUS'],fx:'아이디어를 회수할 때 기발한 아이디어 2개'},
 {th:2,vp:8,tag:['OPE'],fx:'발동하는 장소 효과 횟수 +1 (상한도 +1)'},
 {th:2,vp:8,tag:['THE'],fx:'회수 시 교수/프로이트 장소에서 장소 보너스 1개 추가'},
 {th:2,vp:8,tag:['LIB'],fx:'논문 발표 대신 연구 카드 1장 획득 + 1장 사용'},
 {th:2,vp:8,tag:['CAF'],fx:'통찰 1개 억제 → 커피 1 (횟수 무제한)'},
 {th:2,vp:8,tag:['UNI'],fx:'끌어올리기 1회 대신 아무색 저심도 통찰 2개 생성'},
 {th:3,vp:10,tag:['MUS','MUS'],fx:'잉크병 이동값에 +1 가능'},
 {th:3,vp:10,tag:['OPE','OPE'],fx:'꿈 아이콘이 상심의 막 아이콘과 일치하게 치료하면 고심도 통찰 1개 생성'},
 {th:3,vp:10,tag:['THE','THE'],fx:'회수 시 지도의 아무 장소에서 장소 보너스 가능'},
 {th:3,vp:10,tag:['LIB','LIB'],fx:'평판 트랙 발동 시 프로이트 마커 아래 행동 2개(같거나 다르게)'},
 {th:3,vp:10,tag:['CAF','CAF'],fx:'저심도 통찰 이동 (횟수 무제한)'},
 {th:3,vp:10,tag:['UNI','UNI'],fx:'연구 카드를 얻을 때 커피 1'},
];
// 사례연구 내담자(Case-Study): 종료 시 per ○ 마다 pts점, 최대 cap점 (조건 아이콘은 일부 추정)
const CASESTUDY = [
 {th:3,vp:10,per:3,cap:12,cond:'같은 장소 태그 쌍 1쌍당',rule:'pairs'},
 {th:3,vp:10,per:3,cap:12,cond:'기발한 아이디어 1개당',rule:'bright'},
 {th:3,vp:10,per:4,cap:12,cond:'완성한 노트 열 1개당',rule:'cols'},
 {th:3,vp:10,per:3,cap:12,cond:'평판 트랙에서 전진한 칸 1칸당',rule:'rep'},
 {th:3,vp:10,per:3,cap:12,cond:'완치한 내담자 1명당',rule:'cured'},
 {th:3,vp:10,per:3,cap:12,cond:'논문·구역 보너스 칸의 내 플레이어 색상 통찰 1개당',rule:'pctd'},
 {th:4,vp:12,per:3,cap:15,cond:'태그 OPE/MUS',tags:['OPE','MUS'],rule:'tags'},
 {th:4,vp:12,per:3,cap:15,cond:'태그 THE/LIB',tags:['THE','LIB'],rule:'tags'},
 {th:4,vp:12,per:3,cap:15,cond:'태그 UNI/CAF',tags:['UNI','CAF'],rule:'tags'},
 {th:4,vp:12,per:3,cap:15,cond:'레벨 II 노트 타일 1장당',rule:'l2'},
 {th:4,vp:12,per:3,cap:15,cond:'레벨 I 노트 타일 1장당',rule:'l1'},
 {th:4,vp:12,per:3,cap:15,cond:'사용 중인 연구 카드·논문 볼륨 1개당',rule:'resvol'},
];
/* TODO(미해독/사진 필요): 상심의 막 24+시작 5+변이 12 (Unity 에셋번들이라 이미지 추출 불가 → 사진 필요),
 *   시작 노트 12(+Mad 6), 논문 9, 장소 효과 6, 구역 보너스, 평판 트랙,
 *   플레이어 보드(잉크병 칸·행/열 효과), 사무실 방 4, 장소 목표 7, 내담자 상시효과 정확한 문장 */

/* ================= 보드 데이터 (★=사진으로 확정, tmp=아직 임시) =================
 * ★ 구역: 초록=극장·도서관 / 빨강=대학(기둥 건물)·카페 / 보라=오페라·박물관(팔레트)
 * ★ 도시 시계방향: 극장→도서관→오페라→박물관→대학→카페 */
const BOARD = {
  ring: ['THE','LIB','OPE','MUS','UNI','CAF'],
  // ★ 장소 효과(최대 5회): 3칸 구성. 극장/오페라/대학 = [저심도 생성, 끌어올리기, 저심도 사용→연구 카드], 도서관/박물관/카페 = [저심도 생성, 커피, 중간 사용→하트 모양 상자]
  locFx: {
    THE:[{gain:['gen:G1']},{gain:['e']},{cost:['G1'],gain:['res']}],
    OPE:[{gain:['gen:F1']},{gain:['e']},{cost:['F1'],gain:['res']}],
    UNI:[{gain:['gen:P1']},{gain:['e']},{cost:['P1'],gain:['res']}],
    LIB:[{gain:['gen:G1']},{gain:['coffee']},{cost:['G2'],gain:['hsb']}],
    MUS:[{gain:['gen:F1']},{gain:['coffee']},{cost:['F2'],gain:['hsb']}],
    CAF:[{gain:['gen:P1']},{gain:['coffee']},{cost:['P2'],gain:['hsb']}],
  },
  locFxTmp: [],
  // ★ 구역 보너스(필요 태그 3/4/5/6): 잉크병 N칸 + 하트 모양 상자, 6번 칸은 평판 +1
  districtSlots: [3,4,5,6],
  districtFx: (()=>{const f=[{gain:['ink:1','hsb']},{gain:['ink:2','hsb']},{gain:['ink:3','hsb','hsb']},{gain:['ink:4','hsb','hsb','rep']}];return {G:f,R:f,P:f};})(),
  districtTmp: false,
  // ★ 장소 보너스(장소당 3칸): [타일효과/타일, Major 생성, 연구 카드/기발한 아이디어]
  locBonus: {
    THE:[{gain:['nbfx']},{gain:['gen:G3']},{gain:['res']}],
    LIB:[{gain:['nb']},{gain:['gen:G3']},{gain:['idea']}],
    OPE:[{gain:['nbfx']},{gain:['gen:F3']},{gain:['res']}],
    MUS:[{gain:['nb']},{gain:['gen:F3']},{gain:['idea']}],
    UNI:[{gain:['nbfx']},{gain:['gen:P3']},{gain:['res']}],
    CAF:[{gain:['nb']},{gain:['gen:P3']},{gain:['idea']}],
  },
  // ★ 평판 트랙 1~9: 위(점수+커피) / 아래(구역별 행동). 시작(0칸)=1점+커피2
  repStart: {vp:1,coffee:2},
  rep: [
    {vp:3,coffee:1,acts:[{gain:['idea']},{gain:['play']}]},   // 구역 A (프로이트 1~3)
    {vp:3,coffee:1,acts:[]},{vp:3,coffee:1,acts:[]},
    {vp:6,coffee:0,acts:[{gain:['nb']},{gain:['play','play']}]}, // 구역 B (4~6)
    {vp:6,coffee:0,acts:[]},{vp:6,coffee:0,acts:[]},
    {vp:10,coffee:0,acts:[{gain:['hsb']},{gain:['pub']}]},    // 구역 C (7~9)
    {vp:10,coffee:0,acts:[]},{vp:10,coffee:0,acts:[]},
  ],
  repCross: [2,3,4,7,8,9],   // ★ 이 칸에 새로 도달하면(플레이어/프로이트) 프로이트가 도시에서 한 칸 이동
  repTmp: false,
  // ★ 잉크병 트랙(시계방향): 0=위(열) 1~3=행1~3 4=평판, 4→0 넘을 때 아이디어 해금
  inkLen: 5,
  rowBase: [{gain:['gen:G1']},{gain:['gen:F1']},{gain:['gen:P1']}],   // ★ 행1=성장 행2=자유 행3=열정 저심도 생성
  rowBonus: {gain:['e']},       // ★ 행 완성(플레이어 색상 통찰 해금) 시 끌어올리기
  colBonus: [{gain:['gen:A1']},{gain:['gen:A2']},{gain:['gen:A3']}],  // ★ 열 완성 시 아무색 저심도/중간/고심도 생성
  // ★ 회의 테이블 3×3 (행 우선)
  actions: [
    {id:'nb1',name:'☕1 → 노트 타일',cap:1},{id:'nb2',name:'☕2 → 타일+배너 효과',cap:2},{id:'nb3',name:'☕3 → 타일+본효과+배너',cap:3},
    {id:'elev',name:'끌어올리기 2회 + 이동 1회'},{id:'play',name:'연구 카드 1-2장 사용 / 논문 발표'},{id:'prof',name:'교수 1-2칸 / 프로이트 위치로'},
    {id:'gen3',name:'성장·자유·열정 저심도 생성'},{id:'res',name:'연구 카드 획득'},{id:'freud',name:'프로이트 1-3칸'},
  ],
  inkRows: [1,2,3,4],   // ★ 아이디어 자리 행(위→아래)별 잉크병 칸수
  // ★ 시작 노트 타일 12종 (상담실 카드 A/B/Γ(G)/Δ(D) × 색). main=본 효과, ban=배너(교수 시작 장소 + 시작 통찰 4개)
  startTiles: [
    {g:'A',img:'Ap',main:{cost:['F1'],gain:['gen:A2']},ban:{loc:'OPE',ins:['F','F','P','G']}},
    {g:'A',img:'Ar',main:{cost:['P1'],gain:['e','e']},ban:{loc:'CAF',ins:['P','P','G','F']}},
    {g:'A',img:'Ag',main:{cost:['G1'],gain:['idea']},ban:{loc:'THE',ins:['G','G','F','P']}},
    {g:'B',img:'Bg',main:{cost:['G1'],gain:['gen:A2']},ban:{loc:'THE',ins:['G','G','F','P']}},
    {g:'B',img:'Bp',main:{cost:['F1'],gain:['e','e']},ban:{loc:'MUS',ins:['F','F','P','G']}},
    {g:'B',img:'Br',main:{cost:['P1'],gain:['coffee','coffee']},ban:{loc:'CAF',ins:['P','P','G','F']}},
    {g:'G',img:'Gg',main:{cost:['G1'],gain:['e','e']},ban:{loc:'LIB',ins:['G','G','F','P']}},
    {g:'G',img:'Gr',main:{cost:['P1'],gain:['idea']},ban:{loc:'UNI',ins:['P','P','G','F']}},
    {g:'G',img:'Gp',main:{cost:['F1'],gain:['coffee','coffee']},ban:{loc:'MUS',ins:['F','F','P','G']}},
    {g:'D',img:'Dg',main:{cost:['G1'],gain:['coffee','coffee']},ban:{loc:'LIB',ins:['G','G','F','P']}},
    {g:'D',img:'Dp',main:{cost:['F1'],gain:['idea']},ban:{loc:'OPE',ins:['F','F','P','G']}},
    {g:'D',img:'Dr',main:{cost:['P1'],gain:['gen:A2']},ban:{loc:'UNI',ins:['P','P','G','F']}},
  ],
  // ★ 악몽 확장 광기 시작 타일 6종 (madness=광기 1 + 효과, crack=배너의 균열 구역)
  madStarts: [
    {img:'M1',main:{gain:['madness','gen:A2']},ban:{loc:'MUS',crack:'F'}},
    {img:'M2',main:{gain:['madness','res']},ban:{loc:'LIB',crack:'G'}},
    {img:'M3',main:{gain:['madness','gen:A1','gen:A1']},ban:{loc:'OPE',crack:'F'}},
    {img:'M4',main:{gain:['madness','e','t']},ban:{loc:'THE',crack:'G'}},
    {img:'M5',main:{gain:['madness','idea']},ban:{loc:'UNI',crack:'P'}},
    {img:'M6',main:{gain:['madness','coffee','coffee']},ban:{loc:'CAF',crack:'P'}},
  ],
  // ★ 장소 덮개(색 면): 장소 보너스 3칸 대체 — 구역별 2장
  overlays: {
    G:[[{gain:['hsb']},{gain:['gen:G3']},{gain:['e','e']}],[{gain:['play']},{gain:['gen:G3']},{gain:['pub']}]],
    R:[[{gain:['ink:2']},{gain:['gen:P3']},{gain:['idea']}],[{gain:['nbfx']},{gain:['gen:P3']},{gain:['gen:A1','gen:A1']}]],
    P:[[{gain:['nb']},{gain:['gen:F3']},{gain:['res']}],[{gain:['reptrig']},{gain:['gen:F3']},{gain:['gen:A2']}]],
  },
  // ★ 랑데부 목표: 위(요건) 6장 / 아래(효과) 6장 중 무작위 3쌍
  rdvReq: [
    {id:'bulb4',t:'💡 기발한 아이디어 4개 보유'},{id:'res5',t:'🗞️ 손에 연구 카드 5장'},{id:'pc2',t:'🌈 다이얼에 플레이어 색상 통찰 2개'},
    {id:'tag9',t:'🏷️ 장소 태그 9개(아무 장소)'},{id:'maj3',t:'○ 다이얼에 고심도 통찰 3개'},{id:'idea3',t:'💬 회의 테이블 서로 다른 자리 3곳에 내 아이디어'},
  ],
  rdvEff: [
    {id:'res2',t:'연구 카드 2장 획득 + 2장 사용',gain:['res','res','play','play']},
    {id:'tbl',t:'내가 놓았던 아이디어가 가리키는 행동칸 1회 발동 + 그 행의 잉크병 이동'},
    {id:'rep2',t:'프로이트 마커 아래(왼쪽 포함) 행동 아무거나 2개'},
    {id:'loc3',t:'구역별로 장소 효과 1곳씩, 총 3곳 발동'},
    {id:'nb4',t:'내 노트 타일 효과 4번 발동(같거나 다른 타일)'},
    {id:'cof6',t:'커피 6',gain:['coffee','coffee','coffee','coffee','coffee','coffee']},
  ],
  petFx: ['e','nbfx','hsb','treat1'],
  petName: ['통찰 끌어올리기 1회','노트 타일 효과 1개','하트 모양 상자 1개','내담자 치료 1회'],
  petFxN: ['t','madm2','dark:A','treat1'],
  petNameN: ['통찰 1개 이동','광기 2개를 일반 공급처로 반환','광기 통찰 1개 생성','치료 1번 수행(꿈 하나로 내담자 1명 치료)'],
  // ★ 논문 9개: vols=필요 볼륨(앞=첫 볼륨, 내 연구 카드 필수) G=초록 F=보라 P=빨강, tags=장소 태그 2개
  treatises: [
    {vols:['F','P'],vp:8,tags:['OPE','MUS']},{vols:['P','G'],vp:8,tags:['UNI','CAF']},{vols:['G','F'],vp:8,tags:['THE','LIB']},
    {vols:['F','F','G'],vp:10,tags:['OPE','MUS']},{vols:['P','P','F'],vp:10,tags:['UNI','CAF']},{vols:['G','G','P'],vp:10,tags:['THE','LIB']},
    {vols:['G','G','F','P'],vp:12,tags:['THE','LIB']},{vols:['P','P','G','F'],vp:12,tags:['UNI','CAF']},{vols:['F','F','P','G'],vp:12,tags:['OPE','MUS']},
  ],
  // ★ 상심의 막
  startGrief: {th:3,fx:['idea','coffee','coffee'],vp:0,start:true},
  griefDeck: [
    {th:3,vp:7,fx:['gen:A1'],icon:'wind'},{th:3,vp:5,fx:['idea'],icon:'wind'},{th:2,vp:3,fx:['gen:G1'],icon:'wind'},{th:2,vp:1,fx:['gen:G2'],icon:'wind'},
    {th:4,vp:8,fx:['gen:G2','gen:G2'],icon:'wind'},{th:3,vp:7,fx:['coffee'],icon:'cloud'},{th:4,vp:8,fx:['gen:F2','gen:F2'],icon:'cloud'},
    {th:3,vp:7,fx:['e'],icon:'eye'},{th:3,vp:6,fx:['gen:G1','gen:G1'],icon:'wind'},{th:3,vp:5,fx:['coffee','coffee'],icon:'cloud'},{th:3,vp:6,fx:['gen:F1','gen:F1'],icon:'cloud'},
    {th:3,vp:5,fx:['e','e'],icon:'eye'},{th:3,vp:4,fx:['gen:G3'],icon:'wind'},{th:2,vp:3,fx:['gen:F1'],icon:'cloud'},{th:3,vp:4,fx:['gen:F3'],icon:'cloud'},
    {th:2,vp:3,fx:['gen:P1'],icon:'eye'},{th:2,vp:2,fx:['gen:A1'],icon:'wind'},{th:2,vp:2,fx:['coffee'],icon:'cloud'},{th:2,vp:1,fx:['gen:P2'],icon:'eye'},
    {th:2,vp:1,fx:['gen:F2'],icon:'cloud'},{th:4,vp:8,fx:['gen:P2','gen:P2'],icon:'eye'},{th:2,vp:2,fx:['e'],icon:'eye'},{th:3,vp:4,fx:['gen:P3'],icon:'eye'},{th:3,vp:6,fx:['gen:P1','gen:P1'],icon:'eye'},
  ],
  hsbMax: 3,
  col3NeedsCured: true,
  // 장소 목표 7: 조건은 룰북 확정, 타일 태그(도시 2개)는 임시
  // ★ 장소 목표 7 (사진 확정): 조건과 태그(도시 2개)
  goals: [
    {id:'case2',text:'사례연구 내담자 2명 완치',tag:'THE'},{id:'pub2',text:'논문 2개 발표',tag:'LIB'},{id:'rout3',text:'일반 내담자 3명 완치',tag:'OPE'},
    {id:'ideas3',text:'아이디어 3개 전부 해금',tag:'MUS'},{id:'pc2',text:'도시 지도에 플레이어 색상 통찰 2개',tag:'UNI'},{id:'cols2',text:'노트 2열 완성',tag:'CAF'},{id:'cure5',text:'내담자 5명 완치',tag:null},
  ],
  finalLoc: {1:0,2:1,3:3,4:6,5:10,6:15},
  finalDistrict: {1:4,2:10,3:18},
  finalRows: {1:1,2:5,3:16},
};




// ★ 거울 내담자 5장(양면): 치료 2칸·완치 7점. 카타르시스 후 평판 트랙을 발동할 때 효과를 함께 발동할 수 있음. A/B=앞/뒤
const MIRROR=[
  {name:'프로이트',A:{gain:['freud']},B:{opt:[['freud'],['profF']]}},
  {name:'힐퍼딩',A:{gain:['hsb']},B:{gain:['idea','coffee']}},
  {name:'융',A:{gain:['nbfx']},B:{opt:[['pub'],['res']]}}, // A=노트 타일 효과 1개 발동 / B=논문 출판 또는 연구 카드 1장 (룰북)
  {name:'슈필라인',A:{gain:['e','t']},B:{gain:['coffee','coffee','coffee']}},
  {name:'아들러',A:{gain:['gen:A2']},B:{gain:['gen:G1','gen:F1','gen:P1']}},
];

// ★ 환상 꿈 6장: 비용 = 같은 성질·같은 단계 통찰 쌍('pair',단계) / 억제 / 밝은아이디어 / 커피 개수. 효과 = 남은 치료 칸을 모두 채워 완치 + 평판 트랙 발동
const ILLUSION=[
  {pair:[3],sup:3},{pair:[3],idea:1},{pair:[3,1]},{pair:[2],coffee:4},{pair:[2,2]},{pair:[3],coffee:2},
];

// ★ 악몽 확장 ----------------------------------------------------------------
// 악몽 21장: need=광기 통찰 1개 외에 쓸 통찰, coffee, mad=얻는 광기, gain=보상. 효과: 카타르시스 치료 1점 (남은 칸이 카타르시스 위치보다 오른쪽이면 그 위치까지, 아니면 일반 1점)
const NM_DREAMS=[
 {need:['F1'],mad:2,gain:['idea']},{need:['F1'],mad:2,gain:['vp:3']},{need:['F3'],mad:1,gain:['idea']},{need:['G1'],mad:2,gain:['idea']},
 {need:['G2'],mad:1,gain:['idea']},{need:['P2'],mad:1,gain:['vp:3']},{need:['F2'],mad:1,gain:['vp:3']},{need:['G3'],mad:0,gain:['vp:3']},
 {need:['P3'],mad:0,gain:['vp:3']},{need:['P1'],mad:2,gain:['vp:3']},{need:['F1'],coffee:1,mad:1,gain:['vp:3']},{need:['F2'],mad:1,gain:['idea']},
 {need:['F3'],mad:0,gain:['vp:3']},{need:['G1'],mad:2,gain:['vp:3']},{need:['G2'],mad:1,gain:['vp:3']},{need:['P2'],mad:1,gain:['idea']},
 {need:['P1'],mad:2,gain:['idea']},{need:['G3'],mad:0,gain:['idea']},{need:['P1'],coffee:1,mad:1,gain:['vp:3']},{need:['P3'],mad:0,gain:['idea']},
 {need:['G1'],coffee:1,mad:1,gain:['vp:3']},
];
[1,5,6,7,8,9,10,12,13,14,15,18,20].forEach(i=>NM_DREAMS[i].icon=true); // 카드 그림 오른쪽 위에 파도 아이콘이 있는 악몽 (변이 상심의 막 내담자의 하트 상자 보상 조건)
// 변이 상심의 막 12장: 카타르시스 시 점수 + 광기 1 + 효과 (loc:X = 그 장소 태그 효과)
const META=[
 {th:3,vp:6,fx:['madness','loc:OPE']},{th:4,vp:13,fx:['madness','prof']},{th:3,vp:6,fx:['madness','loc:CAF']},{th:3,vp:6,fx:['madness','loc:LIB']},
 {th:3,vp:6,fx:['madness','prof']},{th:4,vp:13,fx:['madness','nbfx']},{th:3,vp:6,fx:['madness','loc:THE']},{th:3,vp:6,fx:['madness','loc:MUS']},
 {th:4,vp:13,fx:['madness','freud']},{th:3,vp:6,fx:['madness','freud']},{th:3,vp:6,fx:['madness','loc:UNI']},{th:3,vp:6,fx:['madness','nbfx']},
];
// 으스스한 내담자: 일반 6장(카타르시스 시 어두운 통찰) / 사례연구 4장(광기 통찰로 종료 점수)
ROUTINE.push(
 {th:3,vp:6,tag:['CAF','CAF'],q:'P',unc:true,fx:'카타르시스: 열정 구역 균열에 어두운 통찰 1개'},
 {th:3,vp:6,tag:['MUS','MUS'],q:'F',unc:true,fx:'카타르시스: 자유 구역 균열에 어두운 통찰 1개'},
 {th:3,vp:6,tag:['THE','THE'],q:'G',unc:true,fx:'카타르시스: 성장 구역 균열에 어두운 통찰 1개'},
 {th:3,vp:6,tag:['UNI','UNI'],q:'P',unc:true,fx:'카타르시스: 열정 구역 균열에 어두운 통찰 1개'},
 {th:3,vp:6,tag:['LIB','LIB'],q:'G',unc:true,fx:'카타르시스: 성장 구역 균열에 어두운 통찰 1개'},
 {th:3,vp:6,tag:['OPE','OPE'],q:'F',unc:true,fx:'카타르시스: 자유 구역 균열에 어두운 통찰 1개'});
CASESTUDY.push(
 {th:4,vp:13,per:6,cap:18,cond:'광기 통찰이 있는 구역 1개당',rule:'madsecs',unc:true},
 {th:4,vp:13,per:6,cap:18,cond:'성장 구역의 광기 통찰 1개당',rule:'madq',q:'G',unc:true},
 {th:4,vp:13,per:6,cap:18,cond:'자유 구역의 광기 통찰 1개당',rule:'madq',q:'F',unc:true},
 {th:4,vp:13,per:6,cap:18,cond:'열정 구역의 광기 통찰 1개당',rule:'madq',q:'P',unc:true});

// ★ 야생 연구 카드 12장(악몽 확장): vol 'W'=회색 볼륨(아무 색 대신), tags '*'=와일드 태그
const WILD_RES=[
 {vol:'W',tags:['UNI','LIB'],gain:['madness']},{vol:'W',tags:['OPE','CAF'],gain:['madness']},{vol:'W',tags:['THE','MUS'],gain:['madness']},
 {vol:'W',tags:['*'],gain:['madness','madness','gen:F1']},{vol:'W',tags:['*'],gain:['madness','madness','gen:G1']},{vol:'W',tags:['UNI','MUS'],gain:['madness']},
 {vol:'W',tags:['*'],gain:['madness','madness','gen:P1']},{vol:'W',tags:[],gain:['optmad:F']},{vol:'W',tags:[],gain:['optmad:P']},
 {vol:'W',tags:[],gain:['optmad:G']},{vol:'W',tags:['OPE','LIB'],gain:['madness']},{vol:'W',tags:['THE','CAF'],gain:['madness']},
];
// ★ 죽음의 논문(악몽 확장): 회색 볼륨 2개, 13점, 와일드 태그. 인용당하면 소유자는 광기 1 + 기발한 아이디어 1
BOARD.treatises.push({vols:['W','W'],vp:13,tags:['*'],dead:true});

// ★ 학술 연구 카드 12장(자유연상 모듈): 사용 시 연구 카드를 더 사용하거나 논문 즉시 발표. dbl=볼륨 2개(논문의 맨 앞 두 볼륨을 채움, 인용 불가)
const SCHOLAR_RES=[
 {vol:'F',tags:['MUS'],gain:['play','play']},{vol:'F',tags:['OPE'],gain:['play','play']},{vol:'F',tags:[],gain:['play','pub']},{vol:'F',tags:[],gain:['pub'],dbl:true},
 {vol:'G',tags:['LIB'],gain:['play','play']},{vol:'G',tags:['THE'],gain:['play','play']},{vol:'G',tags:[],gain:['play','pub']},{vol:'G',tags:[],gain:['pub'],dbl:true},
 {vol:'P',tags:['UNI'],gain:['play','play']},{vol:'P',tags:['CAF'],gain:['play','play']},{vol:'P',tags:[],gain:['play','pub']},{vol:'P',tags:[],gain:['pub'],dbl:true},
];

// AI 자기대결 학습 결과(가중치)
const AIW_SAVED={"vp":63.2,"hsb":322.32,"coffee":44.75,"bright":1.05,"pc":41.94,"res":0.42,"rep":6.22,"prog":17.89,"rdy":13.49,"rdyAll":1.66,"d0":0.83,"d1":26.69,"d2":14.24,"tbl":3.39,"sup":0.17,"nb":8.21,"play":0.64,"hand":0.69,"mad":5.46,"gap":0,"a_gen3":4.75,"a_elev":1.44,"a_nb1":18.31,"a_nb2":0.65,"a_nb3":6.56,"a_res":2.09,"a_play":0.32,"a_prof":1.54,"a_freud":0.77};
