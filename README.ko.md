# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · **한국어** · [中文](README.zh.md)

버전: 0.2.1 · 마지막 업데이트: 2026-11-22

🌐 https://regula.chiuta.ro

> 전통적인 보드 게임이나 카드 게임을 JSON 파일로 기술하고 플레이해 보세요 — 모든 게임을 위한 하나의 규칙 엔진이에요.

Trade-free: 추적도, 광고도, 계정도 없고 오프라인으로 작동해요.

## 상태

알파 단계이지만 쓸 수 있어요. 2인용 고전 게임 다섯 가지를 하나의 `index.html`(오프라인에서, 서버 없이 열 수 있어요)로 컴퓨터나 다른 사람과 플레이할 수 있어요. 각 게임의 규칙은 엔진이 플레이하는 것과 같은 데이터로 8개 언어로 작성되어 있고, 자신만의 게임 파일을 붙여 넣을 수도 있어요. 제한 사항은 아래에 나열되어 있어요.

## 기능

- 데이터 파일로 고전 게임 다섯 가지를 플레이해요: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl(코펜하겐 11 × 11, 단순화). 각 게임에는 기원, 규칙이 얼마나 확실한지에 대한 설명, 선택한 사항에 대한 메모, 출처가 있어요.
- 각 진영은 사람, 무작위 플레이어, 또는 두 단계의 컴퓨터가 될 수 있어요. 마우스, 터치, 키보드로 둘 수 있고, 실행 취소, 다시 실행, 힌트, 복사할 수 있는 수 기록이 있어요.
- 선택한 게임의 규칙을 8개 언어로 써 줘요. 엔진이 플레이하는 것과 같은 데이터에서 생성하므로 글과 게임이 서로 어긋날 수 없어요.
- 나만의 게임: 게임을 JSON으로 붙여 넣고, 잘못된 필드를 알려 주는 메시지로 검증하고, 플레이하고, 내려받을 수 있어요. 아무것도 업로드되지 않아요.
- 8개 언어 인터페이스, 어두운 테마와 밝은 테마, 모든 지점에 레이블이 있는 버튼(화면 낭독기, 키보드), 너비 360 px부터 작동해요. 네트워크 없음, 추적 없음.
- 앱으로 설치할 수 있고, HTTPS로 제공되면 첫 방문 뒤에는 오프라인으로 쓸 수 있어요(service worker가 페이지를 보관하고, 그 밖에는 아무것도 저장하거나 전송하지 않아요). 내려받은 파일에서 열어도 설치 없이 똑같이 작동해요.

## 작동 방식

- 게임마다 JSON 파일 하나가 `data/games/`에 있고 `schema.json`으로 검사해요. 형식은 `docs/moves.md`에 설명되어 있고, 튜토리얼은 `docs/tutorial.md`예요(영어와 루마니아어).
- `src/engine.mjs`는 규칙 엔진이에요(화면 없음, 네트워크 없음). 게임을 컴파일하고, 합법적인 수를 나열하고, 적용하고, 컴퓨터 상대를 위해 미니맥스와 알파–베타 가지치기로 탐색해요.
- `src/ui.js`, `src/i18n.mjs`, `src/app.css`는 인터페이스예요. `node scripts/build.mjs`가 하나의 `index.html`을 빌드해요(`--check`는 일치하는지 검증해요).
- `npm test`는 엔진(손으로 계산한 수의 개수), 데이터 파일, 문서의 테스트를 실행하고, `python scripts/validate.py`는 JSON 파일을 검사해요. 개발에는 Node.js 24 이상이 필요하고, 페이지 자체에는 ES2017을 지원하는 브라우저만 있으면 돼요.
- `manifest.webmanifest`, `sw.js`, 아이콘은 공용 키트(`src/app.json`의 `pwa`)를 통해 `node scripts/build.mjs`가 만들어요. `--check`는 이것들도 검증하고, `npm test`는 매니페스트, service worker 버전, CSP가 페이지와 일치하는지 확인해요.

## 제한 사항, 솔직하게

- 역사적인 게임은 복원한 것이에요. 자료가 불완전하고, 현대적인 선택은 게임마다 표시되어 있어요. 대회용 규칙이 아니에요.
- Hnefatafl은 단순화되어 있어요. 방패 벽으로 잡기, 가장자리 요새로 이기기, 모든 수비 말을 포위해서 이기기는 빠져 있어요.
- 컴퓨터 상대는 짧은 미니맥스 탐색이에요(쉬움: 깊이 2, 보통: 깊이 5에 노드 수 제한). 합리적으로 두지만 완벽하지는 않아요. 무작위 단계는 아무 수나 둬요.
- 반복이나 잡기 없는 수로 인한 무승부는 앱의 규칙이며, 게임마다 표시되어 있어요. 카드 게임은 아직 플레이할 수 없어요.
- 엔진은 격자 또는 그래프 보드에서 하는 2인용 게임만 다뤄요. 주사위, 숨겨진 카드, 3인 이상을 위한 규칙은 아직 없어요.
- Moara (Țintar)를 제외한 루마니아 전통 게임은 없어요. 규칙을 출처로 확인하지 못했기 때문이에요. 열린 작업을 참고하세요.

## 5분 만에 기여하기

1. 이 저장소를 포크하세요.
2. `data/games/example.json`을 `data/games/`로 복사해서 편집하세요.
3. `python scripts/validate.py`를 실행하세요.
4. 풀 리퀘스트를 여세요 — 데이터 기여에는 코딩이 필요 없어요.
5. 엔진이나 인터페이스를 바꾸려면 `src/`를 편집한 다음 `npm test`와 `node scripts/build.mjs`를 실행하세요(`CONTRIBUTING.md` 참고).

## 처음 하기 좋은 이슈

바로 시작할 수 있는 작업은 `ISSUES_GOOD_FIRST.md`를 참고하세요.

## 라이선스

코드: Apache-2.0. 기여된 데이터: 출처를 밝혀 주세요. 파일에 달리 명시되어 있지 않으면 같은 라이선스로 공개돼요.

## 후원

이 프로젝트가 유용하다면 [커피 한 잔을 사 주실](https://buymeacoffee.com/echo.of.the.strings) 수 있어요.

## 기여자

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

풀 리퀘스트에 `@all-contributors please add @you for data`라고 써서 자신을 추가하세요.
