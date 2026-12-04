# Roky Studio

로키 워킷, 용사월드, 내일은 탁구왕, 스트레스 브레이크를 소개하는 정적 홈페이지입니다. 별도 빌드 없이 `index.html`을 열어 확인할 수 있습니다.

## 개발 전 읽을 문서

스튜디오와 모든 프로젝트의 공통 메뉴에는 [전자책](https://litt.ly/roky.studio) 버튼도 포함합니다. 신규 앱의 필수 기준은 `PROJECT_BASELINE.md` 11절, 적용 기록은 [전자책 링크 반영 기록](docs/EBOOK_LINK_ROLLOUT_2026-10-24.md)에 있습니다.

새 프로젝트나 기능 수정을 시작하기 전에 [프로젝트 기본 틀](PROJECT_BASELINE.md)과 [게임 개발 스킬 분석·적용 기준](docs/GAMEDEV_SKILLS_GUIDE.md)을 읽습니다. `AGENTS.md`에도 같은 참조 규칙을 기록했습니다.

모든 프로젝트는 향후 Google Play 출시를 목표로 합니다. 기획·구조 설계부터 [Google Play 출시 준비 기준](docs/GOOGLE_PLAY_READINESS.md)을 함께 적용합니다. Android 빌드, 터치·뒤로가기, 저장 호환성, 개인정보와 배포판별 결제 정책을 확인합니다.

웹의 **더 좋은 앱을 위한 후원** 버튼은 [공식 Buy Me a Coffee 페이지](https://buymeacoffee.com/roky.studio)로 연결합니다. 홈페이지에는 자율 후원의 목적을 안내합니다. Google Play 배포판의 표시는 별도 정책 검토와 채널 설정을 거칩니다.

기존 프로젝트의 적용 위치·빌드·배포 결과는 [공통 이체 버튼 적용 기록](docs/BANK_TRANSFER_ROLLOUT_2026-10-24.md)에 있습니다.

용사월드와 내일은 탁구왕의 후속 개발에는 [스킬 기준 점검·개선 목록](docs/GAME_REVIEW_2026-10-24.md)도 참고합니다.

저장·경기 안정성 개선 결과는 [2026-10-24 수정·배포 기록](docs/GAME_FIXES_2026-10-24.md)에 있습니다.

## GitHub Pages 배포

공개 주소: <https://mcroky.github.io/roky-studio/>

이 폴더는 `mcroky/roky-studio` 저장소의 `main` 브랜치를 추적합니다. 변경 사항을 `main`에 push하면 `.github/workflows/pages.yml`이 홈페이지를 자동 배포합니다. GitHub Pages의 배포 소스는 **GitHub Actions**로 설정되어 있습니다.

## 프로젝트 추가·수정

- `index.html`의 `.project-grid` 안에 있는 `article.project-card`를 복사해 제목, 설명, 특징, 링크와 `data-category`를 바꿉니다. `projects.js`가 카드의 분류 버튼, 검색 결과 수, 상단 프로젝트 수를 자동으로 갱신합니다. 화면이 넓고 표시할 카드가 5개 이상이면 3열로 배치합니다.
- `styles.css`에서 새 카드의 색상과 그림을 조정합니다.
- CSS를 수정할 때는 `index.html`의 `styles.css?v=...` 버전도 바꿔 브라우저가 새 스타일을 받게 합니다.
- 메인 궤도 회전, 미리보기 카드 부유, 마우스 시차, 프로젝트 카드 기울기와 빛, 스크롤 등장 효과는 `styles.css`와 `effects.js`에 있습니다. 스크립트를 수정할 때는 `index.html`의 `effects.js?v=...` 버전도 갱신합니다. 움직임 줄이기 설정에서는 효과가 꺼집니다.
- 프로젝트 썸네일은 `assets/`에 넣고 카드의 `img.project-thumbnail` 경로와 설명을 바꿉니다. 이미지 전체가 보이도록 표시됩니다.
- 프로젝트 공개 주소가 바뀌면 해당 카드의 `a.project-link`와 업데이트 카드의 링크를 함께 수정합니다.
- 프로젝트 수와 `THE COLLECTION` 번호는 `projects.js`가 카드 개수로 계산하므로 수동으로 바꿀 필요가 없습니다.
- 홈페이지를 열면 `updates.mjs`가 네 프로젝트의 공개 업데이트 자료를 읽고 `#updates` 카드의 최신 내용·지난 내역·기준일을 자동 갱신합니다. 워킷은 공개 업데이트 페이지, 용사월드는 공개 빌드의 릴리스 데이터, 탁구왕은 `club-updates.js`, 스트레스 브레이크는 `app.js`의 변경 기록을 사용합니다. 원본을 읽지 못하면 `index.html`에 적힌 마지막 확인 내용을 표시합니다. 원본 형식이 바뀌면 `updates.mjs`의 파서를 수정하고 `node scripts/check-updates.mjs`로 확인합니다.
- 의견 폼은 FormSubmit의 인증된 비공개 주소 별칭으로 전송합니다. 실제 수신 이메일 주소는 공개 저장소와 페이지 소스에 넣지 않습니다. 수신처를 바꾸려면 새 주소를 FormSubmit에서 인증하고 `#feedback-form`의 `action` 별칭만 교체합니다. 전송 후에는 `?sent=1#feedback`으로 돌아와 완료 안내를 보여 줍니다.

다섯 프로젝트 모두 공개 주소로 연결합니다. 로키 워킷 주소는 <https://mcroky.github.io/workit/>입니다.

상단 메뉴에는 공개 X 계정 <https://x.com/loki60542>와 스레드 계정 <https://www.threads.com/@loki60542>을 연결합니다. 소개 영역의 스레드 버튼 자리에는 Cloudflare 방문 통계 대시보드 링크를 둡니다.

## 로키스튜디오 후원

공식 후원 페이지는 https://buymeacoffee.com/roky.studio 입니다. 유도 문구는 `더 좋은 앱을 위한 후원` / `후원하기`로 사용합니다. 홈페이지에는 후원 목적과 자율 선택 안내를 제공하고, 후원 버튼 옆에 국내 이용자를 위한 카카오뱅크 계좌 복사 버튼을 함께 둡니다. 예금주 이름은 표시하지 않습니다. 기존 `#bank-transfer` 주소도 같은 후원 안내로 이어집니다.

## 방문 통계

`index.html` 끝에 Cloudflare Web Analytics 스니펫을 설치했습니다. 이 파일에 삽입된 공개 사이트 토큰은 방문 측정용이며, 통계 조회 권한이나 계정 비밀번호가 아닙니다. 일일 방문 수는 Cloudflare 계정의 비공개 Web Analytics 대시보드에서 확인합니다. 스니펫은 Roky Studio 페이지에만 넣어 다른 `mcroky.github.io` 프로젝트 방문을 함께 세지 않습니다.

## 개인 작업소

공개 홈페이지에는 개인 작업 링크를 넣지 않습니다. 상단의 **내 작업소** 버튼은 `mcroky/roky-studio-workspaces` 비공개 GitHub 저장소로 이동하며, 작업소의 실제 URL은 그 저장소의 `README.md`에만 있습니다. 새 개인 링크를 추가할 때도 비공개 저장소만 수정합니다. GitHub 로그인과 저장소 접근 권한은 GitHub가 확인합니다.

## AI 활용 가이드

`ai-guide/`는 로키가 작성·편집한 **GPT·Codex: AI를 더 똑똑하게 쓰는 방법 10가지**를 담는 한국어 가이드 페이지입니다. 홈페이지의 `가이드` 분류, 최신 업데이트, 의견 폼 선택지에서 연결합니다. 카드 썸네일은 `assets/ai-guide.svg`이며, 가이드 내용과 예시 요청문은 해당 디렉터리에서 관리합니다.

가이드의 본문 이용 안내와 요청문 복사 기능은 가이드 페이지에만 적용합니다. 스튜디오 홈페이지와 기존 프로젝트에는 본문 선택·복사 제한을 추가하지 않습니다.

본문과 예시 요청문은 `ai-guide/content.mjs`, 페이지 구조는 `ai-guide/index.template.html`에서 수정한 뒤 `node scripts/build-ai-guide.mjs`로 정적 `ai-guide/index.html`을 갱신합니다. 생성된 HTML도 함께 커밋합니다. 기존 `main` 브랜치의 GitHub Pages 워크플로가 가이드와 홈페이지를 함께 배포합니다.

개별 요청문 10개와 전체 5회 검토 요청문에만 복사 버튼을 제공합니다. 일반 텍스트 선택·복사 제한은 브라우저의 보통 조작을 제한하는 편의 기능이며, 공개 소스나 화면 캡처까지 막는 보안 기능은 아닙니다.
