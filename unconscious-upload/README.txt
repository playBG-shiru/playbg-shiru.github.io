# 업로드할 파일 (playbg-shiru.github.io 저장소 맨 위에)
1. index.html        ← 기존 파일을 이 파일로 교체 (무의식 카드 + 방 코드 연결 추가)
2. unconscious.html  ← 새 파일
3. um-data.js        ← 새 파일
4. um-img 폴더       ← 새 폴더 (기존 img, images 폴더와 이름이 달라 겹치지 않음)

기존 sweetland.html, ostia.html, img/, images/ 는 건드리지 않습니다.
올린 뒤 Firebase 콘솔 > Firestore > 규칙에 unconscious_games, unconscious_states 를 ostia_games/ostia_states 와 같은 방식으로 허용해야 방 만들기가 됩니다.
방 코드는 'I'로 시작하는 5자(예: IAB3K)입니다. (스위트랜드 코드와 안 겹치게 한 글자 접두사)
