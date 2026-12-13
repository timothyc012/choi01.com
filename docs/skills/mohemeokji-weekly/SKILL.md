---
name: mohemeokji-weekly
description: "토요일이나 일요일에 ‘모해먹지 업데이트해줘’, ‘모해먹찌 갱신’, ‘다음 주 식단 업데이트’라고 하거나 Aside 전단 CSV를 주면 사용한다. choi01.com 도르트문트 44369 주간 할인 식단을 02Ontology 원문과 대조하고 21끼, 장보기, 영양, PDF를 검증해 비공개 후보를 준비한다."
---

# 모해먹지 업데이트

“모해먹지 업데이트해줘” 한 문장으로 다음 주 후보까지 진행한다. 기본 지역은 44369 Dortmund, 기본 인원은 2명이다. 토요일과 일요일 모두 베를린 시간으로 다음 월요일부터 일요일까지 같은 주차를 사용한다. 날짜나 입력을 지정하면 그 요청을 우선한다.

## 실행

1. 이 스킬 폴더의 [update.py](scripts/update.py)를 사용한다. 첫 실행이나 작업 폴더가 달라졌을 때 아래 첫 명령으로 대상 저장소, 주차, 의존성, USDA 파일을 확인한다. 저장소 원본에서는 `SKILL`을 `docs/skills/mohemeokji-weekly`로 설정한다.
2. 실제 실행은 두 번째 명령 한 번이다. 기존 일요일 예약에서 실행할 때도 동일하다. 중복 예약을 만들지 않는다.

```sh
SKILL="$HOME/.agents/skills/mohemeokji-weekly"
python3 "$SKILL/scripts/update.py" --check
python3 "$SKILL/scripts/update.py"
```

- 실행기는 현재 폴더와 등록된 choi01.com 작업 트리에서 이 스킬과 일치하는 버전을 찾는다. 위치가 다르면 `--repo PATH` 또는 `MOHEMEOKJI_CHECKOUT`을 사용한다. Python 3.11 이상과 Node, npm 의존성이 필요하다.
- 기본 실행은 [수집 지침](references/aside-prompt.md)을 Aside에 전달한다. 사용자가 CSV를 주면 `--input DIRECTORY --week-start YYYY-MM-DD`로 `supermarket_food_offers_YYYY-MM-DD.csv`와 `coverage.csv`를 직접 읽는다. 대상 월요일과 파일명, 기간이 불일치하면 원본부터 확인한다.
- 같은 날 코드 0으로 끝난 실행은 결과 해시를 확인하고 경로를 재사용한다. 코드 2이거나 DB가 끊겼다면 입력 해시를 다시 대조하고 원문 조회부터 재시도한다. 전날 받은 별도 수집본이 있다면 사용자에게 다시 요청하기 전에 파일과 근거를 찾아 --input으로 실행한다. 토요일 일부 수집 후 일요일 재요청, 또는 당일 명시적 재수집 요청(`--refresh`)은 새 폴더에서 처리한다. 프로그램이 오류로 멈췄다면 기존 입력을 보존하고 해당 run의 input 경로로 재시도한다.
- 결과 폴더는 원본 저장소의 Git 제외 경로 `.omo/mohemeokji/주차/update-*/candidate/`다. 사용자에게는 실제 출력된 경로로 연결한다. 비공개 미리보기는 후보의 public 폴더만 정적 서버에 연결한다. 수집 전단, 원문 후보, 검토 메모가 들어 있는 상위 폴더를 노출하지 않는다.

## 근거와 메뉴

- Netto, Lidl, ALDI Nord, REWE, EDEKA를 각각 조사한다. 실제 점포의 적용 근거, 행사 기간, 일반가·앱가, 판매 단위를 확인한다. 같은 체인에서 주재료를 가장 많이 연결하는 지점을 선택한다. 서로 다른 지점의 가격은 합치지 않는다. 미확인·앱 전용·다중 규격 상품은 검토 목록으로 돌린다.
- [개인 원문 연결 절차](references/ontology.md)를 따른다. 개인 `onto_personal`의 `recipe-full`을 읽고, 등록된 편집본의 해시와 현재 원문·후기를 대조한다. 원문 추천을 먼저 배치한다. 일반 재료와 양념은 사용자가 따로 준비할 수 있도록 표시한다. 주재료가 없으면 그 메뉴를 할인 메뉴로 사용하지 않는다.
- 한식·양식을 포함해 아침·점심·저녁 선택지를 제공한다. 부족한 상품명은 `data/mohemeokji/dortmund-products.json`, 검토한 요리와 변경 내용은 `data/mohemeokji/dortmund-recipes.json`, 공통 화면은 `scripts/data/dortmund-week.html`에서 관리한다. 날짜별 페이지를 손으로 복사하지 않는다. ‘다시 먹고 싶어요’와 ‘자동 추천에서 빼기’는 레시피 내용이 같은 경우 이 브라우저의 다음 자동 채우기에 반영한다. 목표 개수를 맞추기 위해 없는 가격·분량·후기를 만들지 않는다.

## 공개 스냅샷 화면 확인

CUA 연결에 실패하면 [게시 절차](references/snapshot-release.md)에 따라 [자동 브라우저 검사](scripts/browser-qa.mjs)를 실행한다. 개인 브라우저와 분리된 Chromium에서 실제 정적 후보와 스냅샷 ID를 대조하고 지점별 데스크톱·모바일 화면, 오류, 요청을 기록한다. 실패한 검사를 건너뛰지 않는다. 공개 MCP 스냅샷과 21끼 HTML은 별도 게시 대상이다. 공개 스냅샷은 확인하지 못한 지점의 상태와 누락 사유를 표시하고 해당 상품을 추천에서 제외한다.

## 판정과 보고

[주간 검사](references/weekly-qa.md)의 자동 검사와 실제 브라우저 검사를 구분해 보고한다. 자동 검사는 5개 마트별 21끼와 사용자 선택 보존, 보유품·카트 제외, PDF, USDA 계산을 포함한다. 인분과 잔여량, 요리 모드, 사진 일치, 실제 인쇄 화면은 별도 확인한다. 영양 수치가 부족하면 재료·조리법 필터만 설명한다.

- 종료 코드 0은 자동 검사 후 검토 대기다. DB 접속 오류는 후보 수 미확인으로 보고하고, 보존본 사용 시 원본 날짜와 새로 확인한 원문 수를 별도 표시한다. 코드 2는 일부 결과다. `incomplete`는 끼니 부족, `source-review-required`는 원문 확인 또는 실시간 연결 보류, `verification-required`는 검사 입력 부족이다. 코드 1은 실행 오류다. 각 경우에도 `ontology.json`, `preflight.json`, `report.json`, `qa/report.json` 중 실제 생성된 파일과 원인을 확인한다.
- 대상 주간, 지점별 수집과 누락, 주재료 후보·원문 대조·AI 작성·실제 조리 기록 수, 21끼 충족 여부, 가격·영양 미확인 범위와 다음 조치를 한국어로 간단히 알린다. 후보와 공개 사이트, MCP에서 확인한 주차를 각각 밝힌다.
- 업데이트 요청은 비공개 후보 준비까지다. 승인된 범위에서만 Git과 공개 배포를 진행한다. 별도 HTML과 불변 스냅샷의 승인은 구분한다. 스냅샷 발행은 [게시 절차](references/snapshot-release.md)를 따르고, 웹과 개인 MCP의 게시 주차 및 실제 추천까지 일치해야 통합 완료로 보고한다. DB 변경, 원문 폐기, 별도 예약 생성은 주간 갱신에 포함되지 않는다.

## 일요일 복구와 음식 사진

- 09:05 베를린 예약에서 위 실행기를 사용한다. 소유자가 허용한 Mac 복구 작업은 설치된 스킬의 `python3 scripts/install_watchdog.py`로 한 번 등록한다. 로그인한 Mac의 현지 시각이 베를린인 경우 일요일 10:05, 14:05, 18:05에 확인한다. 주차 잠금과 성공 기록으로 중복 실행을 막는다. 불완전한 결과는 14:05에 전단을 한 번 더 수집하고 18:05에 DB나 사진 실패를 재시도한다. 로그는 ~/Library/Logs/com.choi01.mohemeokji.watchdog.log에 있다.
- 예약 누락 시 실행기가 수집과 검증을 재개한다. 복구 실행이나 일부 결과에는 OpenCode Go의 `deepseek-v4.1-flash`가 마트별 개수만 받아 누락을 검토한다. Aside 수집이 실패하면 같은 모델로 공식 웹 전단을 읽어 별도 CSV를 만든다. `backup-review-required`는 원문 확인 전 게시할 수 없다. 로컬 계정 로그인과 네트워크가 필요하다. 모델 응답을 명령으로 실행하지 않는다.
- 자동 실행은 Codex 내장 imagegen으로 모든 미등록 메뉴를 4개씩 묶어 처리하고 남은 1~3개는 개별 생성한다. 수동 CSV는 기본 2개다. `--photo-limit 0`은 재사용만, 1~10은 개별 생성 상한이다. 원본 폴더가 남아 있으면 같은 주차의 `--archive /절대경로/aside-original`로 다시 검증할 수 있다. 원문 연결 메뉴 우선이며 다음 실행에서 대기열을 다시 계산한다. 메뉴명, 재료와 순서가 같은 레시피 해시만 재사용한다. 사진 오류는 photo-queue.json에 남기며 임의 대체하지 않는다. 검토 시 비공개 미리보기에서 재료, 모양, 조리법, AI 표기를 확인한다. 틀린 사진은 photo-cache의 해당 JSON review를 rejected로 표시해 제외한다. 승인한 사진만 approved로 바꾸고 다시 컴파일한다. pending 사진이 있으면 게시하지 않는다. 다른 검증이 모두 통과해도 사진 검토가 남으면 photo-review-required로 보류한다.
- recipe-images.jsonld는 비공개 연결 자료다. 원문 ID, URL, 레시피 해시, 생성 프롬프트, 시각, 이미지 해시, 검토 상태를 기록한다. 개인 02Ontology에 쓴 것으로 보고하지 않는다. 주간 HTML, 원문 검증, 실제 게시 스냅샷을 별도로 확인한다.
- 수집이 끝난 뒤 복사가 실패했다면 해당 실행의 세션 ID로 `--aside-session ID --week-start YYYY-MM-DD`를 사용한다. 원문과 CSV는 aside-original에 보존한다. 기간 없는 상품은 missing-period.csv로 보류하며 지점별 행수를 원본과 재검산한다. Lidl Huckarder Allee 27은 공식 지점 URL과 연결된 전단 URL을 모두 대조한 경우에만 local- 접두사의 내부 키를 사용할 수 있다.
- 일부 수집 주간에도 21끼를 갖춘 개별 마트는 인쇄·보유품·장바구니 검사를 실행한다. qa/report.json의 partial이 true이면 전체 통과로 보고하거나 게시하지 않는다.

## 연결과 알림 점검

- 개인 DB 접속은 명시한 MOHEMEOKJI_RECIPE_SOURCE_CONFIG 또는 소유자 전용 ~/.config/mohemeokji/meal-source.json과 같은 폴더의 known_hosts를 쓴다. 호스트 검증을 해제하지 않는다. 라이브 여부는 ontology.json의 mode와 status, 후보 수로 확인한다. DB 직접 읽기와 공개 사이트의 MCP 스냅샷 발행을 구분한다.
- 자동 실행은 시작·오류·부분 결과·승인 대기를 ~/Library/Application Support/mohemeokji/events.jsonl에 남긴다. 실패·일부 결과·승인 대기는 Mac 알림을 요청한다. 로그인 및 매시간 별도 작업이 일요일 11시 이후 완료 기록 누락과 3시간 이상 중단을 한 번 알린다. 알림 권한과 집중 모드에 따라 표시되지 않을 수 있다. 전원이 꺼져 있으면 다음 로그인 때 확인한다.
- 앱 조건만 미확인인 경우 전단에서 일반 가격·단위·적용 기간을 직접 확인하고 references/verified-prices.json에 확인한 주차·원본 이미지 해시·쪽·가격·단위를 기록한다. 다른 주에 이 가격을 복사하지 않는다. 원문 이미지가 바뀌면 재검토한다.

공개 MCP 후보를 준비할 때는 `python3 scripts/snapshot_input.py CANDIDATE NEW_PRIVATE_FOLDER`로 식단에 선택한 지점과 같은 지점만 체인별로 남긴다. 이때 두 CSV의 해시와 지점별 개수를 확인하고 게시 규격의 지점 키를 적용한다. 이후 [게시 절차](references/snapshot-release.md)를 따른다. 개인 영역에 직접 저장하는 사진과 레시피는 별도 요청이 있는 경우에만 처리하며, 원문 테넌트의 레시피나 평점을 바꾸지 않는다.

## 전단 누락 검사

- Aside가 보존한 Netto PDF마다 pdfinfo의 전체 쪽수와 지점 보고를 대조한다. pdftoppm과 pdftotext, 독일어 Tesseract가 필요하다. 첫 번째 추출 실패 시 실패한 쪽만 더 크게 변환해 다시 읽는다. 원본 SHA-256과 페이지 번호별로 결과가 남으며 이미지가 바뀌면 재검사한다.
- 지면의 재료명과 CSV의 같은 쪽 상품을 비교해 누락 의심 쪽을 Codex 이미지 판독으로 다시 대조한다. flyer-pages.json에 처리 수·실패 쪽·추가 검토 쪽과 제안 상품을 별도로 남긴다. 이미지 판독이 실패하면 해당 쪽만 재시도한다. 후보는 지점·날짜·가격 기준을 대조하기 전에는 할인표에 직접 넣지 않는다. 처리한 쪽수를 완전 검증 수로 광고하지 않는다.
- 수동 재시도 명령은 `python3 scripts/flyer_pages.py PDF INPUT.csv PRIVATE_CACHE REPORT.json`이다. 검토가 끝나면 전단·상품표와 차이가 없는지 확인한다. 가격 기준과 인쇄 단가가 충돌하는 행은 unit-conflicts.csv, 기간이 없는 행은 missing-period.csv로 보류한다. 앱 할인은 주간 구매 예상액에 자동으로 넣지 않는다.
