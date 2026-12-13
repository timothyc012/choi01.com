# 02Ontology 원문 대조

1. 개인 연결로 `meal_locations(postcode="44369",date=목표 월요일)`를 확인한다. `meal_recommend`와 `meal_recipe_detail`은 게시된 주차를 읽는다. 이 도구에서 0건이 나와도 전체 DB 검색 결과로 해석하지 않는다. 과거 확인 사례는 스냅샷 `1f5dc1de844487352a3847b389f75bbceb2e43bf79adb89f918a092aef306892`의 원문 ID 6881286이다.
2. 새 주차는 저장소의 `docs/mohemeokji-recipe-source.md`와 [연결 검사](verification.md)에 따라 개인 DB·권한·테넌트를 확인한다. 이 세션에 허용된 `MOHEMEOKJI_RECIPE_SOURCE_CONFIG` 또는 로컬 psql만 사용한다. 비밀번호와 호스트 설정을 커밋하거나 출력하지 않는다. 검증된 읽기 전용 SQL과 `recipe-full`만 사용한다.
3. `scripts/lib/dortmund-ontology.mjs`가 이번 전단의 상품 ID, 지점, 부위·가공 상태를 다시 대조한다. `recipe-30k-v2`는 메타데이터 집합이다. 동일 ID의 평점은 조사 순서에 참고할 수 있지만 현재 연결의 읽기 허용 범위에 없으면 조회를 생략한다. 최종 순위에는 현재 원문의 요리 후기와 평점만 사용한다.
4. DB 연결이 실패하면 실행기는 같은 DEVProject 아래 02ontology/.omc/artifacts/mohemeokji-weekly-*/discovery-summary.json에서 읽기 전용 개인 후보 보고서의 SHA-256을 확인한다. 일치한 최근 보존본은 미리보기용으로만 재대조한다. `--source-export PRIVATE_REPORT.json`은 소유자가 보유한 날짜가 있는 `onto_personal/recipe-full` 후보 보고서로 복구할 때만 사용한다. 원본 주차의 offerId·가격·평점은 버리고, 현재 전단과 재연결한 뒤 출처 URL과 원문을 다시 검사한다. 별도 DB 실시간 성공으로 보고하지 않는다. 조회 실패 시 원문 후보 수를 미확인으로 보고하고 AI 후보 미리보기만 준비한다.
5. 등록 원문 ID와 해시·승인 버전이 일치해야 한다. 만개의레시피의 같은 상세 페이지에서 제목·저자·인분·재료·순서와 요리 후기 수를 다시 확인한다. 댓글, 조회수, 인접 카드 평점은 제외한다. 원문 대조를 통과해도 인분·단위가 모호하면 검토 보류다. 화면에는 원작자, 원문 링크, 후기 수, 평점, 확인일과 편집 범위만 표시한다. 승인된 요약만 사용한다.
6. 신규 후보는 `ontology.json`의 원문 ID와 해시, 보류 사유로 검토한다. 재료량이나 부위를 바꿔 현지화할 때는 기존 승인과 직접 조리 기록을 승계하지 않는다. 원문 연결이 확인되지 않은 AI 메뉴에 비슷한 원문의 평점을 옮기지 않는다. `recipeAudit`의 digest는 재료와 조리 순서에 결합된다. 사용자가 실제 조리 결과를 제공한 경우에만 `cookTest`에 digest, date, reference, notes, result를 기록하고 날짜·기록과 내용을 대조한다. 피드백의 외부 저장은 별도 권한이 필요하다.
7. 영양값은 [계산 근거](calculation-and-disposal.md)를 따른다. 소스별 인분과 미계량 재료를 명시한다. 원문 DB·검토용 대기열·원시 증거의 공개 노출을 검사한다.
