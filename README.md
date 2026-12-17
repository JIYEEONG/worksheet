# 케어포 놀이마당 · STEP 10

[배포된 학습지 열기](https://jiyeeong.github.io/worksheet/)

생활 속 인지활동 검사와 12주 맞춤 학습지를 체험하는 React 앱입니다. 첫 화면에서 **가상 사례로 전 과정 보기**를 누르면 검사 결과, 인지 영역별 근거, 주차별 학습지, 학습 추이를 확인할 수 있습니다.

## 실행

Node.js 22.12 이상과 npm을 사용합니다. 개발 서버가 출력하는 주소를 브라우저에서 여세요.

```sh
npm ci
npm run dev
```

## 수정할 파일

| 경로 | 내용 |
| --- | --- |
| `src/App.jsx`, `src/session.jsx` | 화면 전환, 가상 사례, 브라우저 저장 |
| `src/Home.jsx`, `src/Test.jsx` | 필수 76문항과 전체 108문항, 회차 준비와 진행 |
| `src/assessment.jsx`, `src/allocation.jsx`, `src/planning.jsx` | 응답 판정, 영역별 배정, 학습지 구성 |
| `src/Results.jsx`, `src/ResultOverview.jsx`, `src/Worksheets.jsx` | 결과와 세부 근거, 12주 학습지와 참고 이미지 |
| `src/Journal.jsx`, `src/progress.jsx` | 활동 기록과 학습 추이 |
| `src/LegacyCases.jsx` | 기존 사례 화면 |
| `src/data/` | 문항, 활동 원고, 가상 응답, 참고 이미지 경로 |
| `src/styles.css`, `public/` | 반응형 스타일, 이미지, 글꼴, 외부 라이선스 |

제공된 단일 HTML의 배포 코드를 React JSX와 데이터 파일로 분리했습니다. 원래 개발 프로젝트의 일부 지역 변수 이름은 압축된 상태로 남아 있습니다. 신규 계획은 영역별 필수 기능 중 중점 기능이 차지하는 비율이 높은 순서로 1주차 두 장을 배정합니다. 시작하지 않은 초안도 새 순서로 열립니다. 학습지 제공 이력이나 활동 기록이 있으면 기존 일정을 유지합니다.

## 검사와 배포

```sh
npx playwright install chromium
npm test
npm run preview
```

테스트는 Vite 빌드를 실행하고 Chromium에서 390px와 1440px 화면을 검사합니다. 6개 인지 영역, 12주 24장 전환, 가상 사례 종료, 검사 기록 유지 여부를 확인합니다. 시스템 Chromium을 사용하려면 환경 변수 `CHROMIUM_PATH`에 실행 파일 경로를 지정합니다.

개발 소스는 `main`, GitHub Pages 게시 파일은 `gh-pages` 브랜치 루트에서 관리합니다. 소스 변경을 커밋하고 푸시한 뒤 저장소 쓰기 권한이 있는 환경에서 다음 명령으로 재배포합니다.

```sh
npm run deploy
```

빌드와 테스트가 통과하면 `dist/`의 파일을 게시합니다. Pages 배포 완료 후 실제 주소를 확인할 수 있습니다.

```sh
TEST_URL=https://jiyeeong.github.io/worksheet/ npx playwright test
```

## 데이터와 이용 범위

학습 지원용 체험판입니다. 실제 개인정보를 입력하지 마세요. 일반 검사 기록은 현재 브라우저의 localStorage에 저장되며 사이트 데이터를 삭제하면 사라집니다. 가상 사례에서 변경한 내용은 사례 종료 시 사라집니다. GitHub Pages 배포에는 계정, 중앙 데이터베이스, 기기 간 동기화가 포함되지 않습니다.

외부 글꼴과 라이브러리 고지는 [THIRD_PARTY_NOTICES.txt](public/THIRD_PARTY_NOTICES.txt)에 있습니다.
