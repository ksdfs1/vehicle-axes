# Vehicle axes in 3-D — 독립 실행 패키지

Open Engineering의 원본 `axes3d` 시뮬레이터만 실행하는 정적 웹사이트입니다.

## 실행

`index.html`을 브라우저로 엽니다. 서버, 빌드, npm 설치, 외부 CDN 연결이 필요 없습니다. 전체 폴더 구조를 유지하세요.

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다. 예: `vehicle-dynamics-widgets`. 무료 개인 계정으로 Pages를 사용한다면 공개(Public) 저장소를 선택합니다. 공개하면 이 패키지의 코드도 누구나 볼 수 있습니다.
2. 이 폴더의 **내용물**을 저장소 루트에 업로드합니다. `index.html`, `assets/`, `LICENSE.md`, `SOURCE.json`, `.nojekyll`을 포함합니다. ZIP 자체를 올리지 마세요. 숨김 파일 `.nojekyll`은 파일 선택기에 표시되지 않을 수 있습니다. 이 사이트는 일반 HTML/CSS/JS이므로 해당 파일이 빠져도 Jekyll 변환에 의존하지 않습니다.
3. 저장소의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택합니다.
4. **Branch: main**, 폴더 **/(root)** 를 선택하고 **Save**를 누릅니다. 기본 브랜치 이름이 다르면 업로드한 브랜치를 선택합니다.
5. 배포가 완료되면 Pages 설정 화면의 실제 URL을 복사합니다. 예시 형식: `https://YOUR-USERNAME.github.io/vehicle-dynamics-widgets/` (아직 실제 배포 주소가 아닙니다).
6. 사이트를 열어 아래 브라우저 확인 목록을 실행합니다. 배포 실패나 404가 나면 Actions의 Pages 실행 결과와 루트의 `index.html` 위치를 확인합니다.

공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Notion Embed

1. Notion의 원하는 페이지에서 `/embed`를 입력합니다.
2. **배포 완료된 HTTPS Pages URL**을 붙여 넣고 임베드를 만듭니다. GitHub 저장소 주소나 로컬 파일 경로는 사용하지 않습니다.
3. 블록을 넓히고 높이를 조절합니다. 데스크톱에서는 약 1000 × 650px부터 조정하고, 좁은 블록에서는 컨트롤이 아래로 쌓이므로 높이를 더 확보합니다.
4. SAE/ISO 버튼, 슬라이더, 드래그를 Notion 안에서도 확인합니다. 내부 스크롤이 생기면 임베드 높이를 늘립니다.

공식 안내: https://www.notion.com/help/embed-and-connect-other-apps

## 보존 및 변경 내역

- `assets/axes.js`, `plot.js`, `components.js`, `course.css`: 다운로드한 원본 그대로 보존. 원본 차량 형상, 색, SVG 투영, SAE/ISO, 슬라이더, 드래그, Reset 로직 유지.
- `index.html`: 원본 위젯 HTML만 추출. 강의와 탐색 메뉴 제거. 출처 및 라이선스 표시 추가.
- `assets/standalone.js`: 해당 위젯만 초기화.
- `assets/standalone.css`: 바깥쪽 여백과 최대 너비, 출처 글꼴만 설정. 내부 위젯 스타일은 원본 사용.
- 원본 Reset은 roll/pitch/yaw를 모두 0으로 설정하며 카메라 궤도는 초기화하지 않습니다. 최초 yaw는 20°입니다. 이 동작도 그대로 유지했습니다.
- `axes.js`의 다른 위젯 등록 코드와 공통 파일의 미사용 유틸리티도 원본 보존을 위해 남아 있지만, 화면에는 axes3d만 마운트됩니다.
- KaTeX, three.js, course.js, course-data.js는 이 위젯 실행에 필요하지 않아 포함하지 않았습니다. 외부 요청이나 별도 차량 모델 파일은 없습니다.

## 라이선스와 출처

“Vehicle axes in 3-D” by Open Engineering (https://openengineering.ca), © 2026 Open Engineering · © ProfCyr.
원본 및 이 변경본: **CC BY-NC-SA 4.0**. 출처 표시, 비상업적 사용, 동일조건변경허락 조건을 지켜 공유하세요. 원본 `LICENSE.md`를 함께 제공합니다. 상업적 사용 권한은 이 패키지에 포함되어 있지 않습니다.

원본 페이지: https://openengineering.ca/race-vehicle-dynamics/modules/m00-orientation/l2-axis-systems.html#axes3d
원본 저장소: https://github.com/edcyr/openengineering
정확한 추출 커밋과 보존 파일 SHA-256은 `SOURCE.json`에 기록했습니다.

## 검증 결과와 남은 확인

2026-12-14: Node 기반 최소 DOM 테스트에서 위젯 초기화, SVG 생성, 세 회전 슬라이더, SAE↔ISO 전환 시 차체 형상 유지와 pitch/yaw 부호 반전, 포인터 드래그와 해제, Reset의 각도 0 초기화가 통과했습니다. 보존 파일은 원본과 바이트 단위로 동일합니다.

이 테스트는 실제 브라우저 렌더링이나 터치/포인터 캡처를 검증하지 않습니다. 로컬 HTML 브라우저 미리보기가 도구 보안 정책으로 차단되어 시각 검증과 실제 Notion 임베드 검증은 미완료입니다. 공개 배포와 Notion 변경도 수행하지 않았습니다.

브라우저 확인 목록:
- 차량, 세 축, 회전 화살표와 라벨이 정상 표시되는가?
- 각각의 슬라이더로 차량이 회전하는가?
- SAE/ISO를 바꿔도 차량 자세가 유지되고 축 방향과 표시 부호가 바뀌는가?
- 마우스 드래그로 시점을 바꾸고 놓으면 회전이 멈추는가?
- Reset 후 세 각도가 0이고 시점은 유지되는가?
- 좁은 화면과 다크 모드에서 읽을 수 있고 가로 잘림이 없는가?
- Pages의 브라우저 콘솔 오류가 없고 Notion에서도 동일하게 조작되는가?

## 추가 시뮬레이터: Steer, sideslip and slip angles

`angles.html`은 같은 원본 페이지의 `angles-top` 위젯을 분리한 파일입니다. 원본 설명문, SAE/ISO 전환, 네 가지 프리셋, 조향각·요율·사이드슬립·속도 슬라이더, 각도 확대/실제 크기 전환, 전후륜 슬립각 및 힘 방향 표시를 보존했습니다. 기존 assets를 공유하며 외부 라이브러리가 필요 없습니다. 원본과 동일한 CC BY-NC-SA 4.0 라이선스를 적용합니다.

공개 주소: https://ksdfs1.github.io/vehicle-axes/angles.html

2026-12-14 최소 DOM 로직 검사: 초기화, 네 슬라이더, SAE/ISO 전환 시 물리 자세 유지와 부호 전환, 네 프리셋, 확대/실제 크기 전환 시 수치 유지가 통과했습니다. `node angles-logic-test.cjs`로 재실행할 수 있습니다. 실제 브라우저 및 Notion 내부의 화면·조작 검증은 별도로 필요합니다.
