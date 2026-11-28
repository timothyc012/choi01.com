# 공개 Oxide 캔버스 운영 안내

`/canvas/`은 Oxide 화이트보드의 공개 호스트다. 편집기는 같은 출처 iframe
`/oxide-editor/index.html`에서 실행하지만, 로그인·파일 I/O·저장은 호스트만
수행한다. iframe은 네트워크 보드 저장을 하지 않는다.

## 사용자 경로

- **게스트**: 작업은 현재 탭에만 있다. JSON **파일로 저장** 전에는 로그인,
  계정 전환, 페이지 이탈을 막거나 경고한다. 게스트 작업을 계정으로 자동 전송하지
  않는다.
- **로그인 사용자**: `/api/oxide-board`의 본인 전용 native Oxide 스냅샷을 CAS
  revision으로 저장한다. native 행은 기존 `boards` 테이블에만 저장되며, 서버가
  이메일을 해시한 예약 `oxide-canvas-v1:` owner namespace를 사용한다. legacy
  이메일 owner row와 충돌하거나 그 row를 수정하지 않는다. 다른 기기 충돌은
  불러오기/덮어쓰기 선택으로만 해결하며 자동 덮어쓰기는 없다.
- **이전 canvas-v1 보드**: native 보드가 없을 때만 `/api/board`를 읽는다.
  지원되는 보드는 사용자 승인 뒤 별도 Oxide 보드로 복사한다. 원본 legacy row는
  절대 수정하지 않는다. 지원 불가 요소는 원본 다운로드와 `/canvas-classic/` 복구
  경로를 보여 주고 변환하지 않는다.

`/canvas-next/`는 같은 호스트의 파일럿 주소이며, `/canvas-classic/`은 기존
렌더러와 이전 JSON 파일을 여는 롤백 주소다. 두 화면 모두 Ctrl/⌘+S로 현재
JSON을 내려받고 Ctrl/⌘+O로 JSON 파일을 연다. Oxide의 로딩·충돌·오류·마이그레이션
복구 화면에서는 이 단축키를 막고 화면의 명시적 복구 버튼만 사용한다.

## Access 설정

Cloudflare Zero Trust에서 Google 로그인과 `/api/login`용 Self-hosted Access
애플리케이션을 설정한다. Allow 정책은 도메인 전체가 아니라 **Emails** 선택자로
허용한 정확한 이메일만 포함해야 한다. Pages Production에는 다음을 설정한다.

- `ACCESS_TEAM_DOMAIN`: `<team>.cloudflareaccess.com`
- `ACCESS_AUD`: Access 앱의 Audience (AUD) Tag
- `ALLOWED_EMAILS`: 같은 허용 이메일의 쉼표 구분 목록

API는 Access JWT의 서명·issuer·audience를 검증한 뒤 `ALLOWED_EMAILS`와 정확히
일치한 이메일만 허용한다. Gmail 점/`+` 별칭은 합치지 않으며, 빈 allowlist는
Access 환경에서 fail closed 한다.

## 배포 순서

1. `DB`가 운영 D1 데이터베이스를 가리키는지 확인한다. Oxide 공개 전환에는 새
   D1 마이그레이션이 필요 없다. 기존 `boards` 테이블을 namespace로 분리해 쓴다.
2. 정적 자산에 `public/oxide-editor/`가 포함되고 `/canvas/`, `/canvas-next/`,
   `/canvas-classic/`가 모두 200을 반환하는지 확인한다.
3. 허용 계정과 비허용 계정으로 아래 확인을 수행한다.

## 릴리스 확인

1. 게스트에서 도형을 그리고 새로고침을 시도한다. 이탈 경고가 나와야 한다.
   JSON을 내려받은 뒤에는 경고 없이 이동할 수 있어야 한다.
2. 게스트 작업이 남은 상태에서 **Google로 로그인**을 누른다. 로그인 이동 대신
   파일 저장 안내가 나와야 한다.
3. 허용 계정에서 빈 native 보드를 만들고, 도형 편집 뒤 약 1.5초 후 저장 상태를
   확인한다. 새로고침 뒤 같은 보드가 보여야 한다.
4. 두 브라우저에서 같은 native 보드를 수정한다. 첫 충돌에서 어느 쪽도 자동으로
   덮어쓰지 않아야 하며, 현재 작업은 JSON으로 내보낼 수 있어야 한다.
5. legacy 보드가 있는 계정에서 migration 승인을 누른 직후 legacy revision을
   바꿔 본다. native 보드는 생성되지 않고 현재 작업 다운로드/기존 캔버스 경로가
   제공되어야 한다.
6. 느린 PDF 첨부 중 파일 열기·충돌 불러오기·계정 이동을 시도한다. 이전 작업의
   첨부가 새 보드에 추가되면 안 된다.
7. `/api/me` 또는 보드 GET을 실패시킨다. 이전 계정의 보드가 보이지 않아야 하며,
   **다시 시도**, 홈, 기존 캔버스 경로가 남아 있어야 한다.

## 보안·용량 경계

native 요청은 서버에서 스냅샷 allowlist와 **정확히 1,990,000 bytes**의 persisted
snapshot 상한을 검증한다. PDF는 브라우저에서 이미지로 변환되며, 큰 첨부는 이
상한을 넘어 저장에 실패할 수 있다. 그 경우 화면의 오류를 숨기거나 자동 재시도하지
않는다. 오류·충돌 화면과 상단의 **파일로 저장**으로 현재 JSON을 바로 내려받을 수
있다. 사용자는 내보낸 뒤 첨부 크기를 줄여야 한다.
