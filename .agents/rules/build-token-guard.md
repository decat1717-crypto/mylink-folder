---
description: >-
  my-link-de 프로젝트의 AI 컨텍스트 토큰 과다 소모를 방지하기 위한 규칙.
  빌드 명령 실행 시 전체 로그 대신 핵심 에러만 읽고, 재시도 루프를 방지한다.
trigger: always_on
---

# 빌드 명령 토큰 절약 규칙 (my-link-de)

## 터미널 명령 출력 처리 원칙

### 1. 빌드/설치 명령은 반드시 에러 필터 래퍼를 사용한다

`npm run build`, `npm install`, `next build` 같은 명령을 실행할 때는
**전체 출력을 컨텍스트에 포함하지 않는다.**
대신 아래 필터 래퍼 명령을 사용하거나, 결과를 파일로 저장 후 에러 부분만 읽는다:

```powershell
# 빌드: 에러/경고만 추출 (마지막 30줄 + error 패턴)
npm run build 2>&1 | Tee-Object -FilePath build.log | Where-Object { $_ -match "error|Error|failed|Failed|warn|WARN" -or $_ -match "^>" } | Select-Object -Last 30

# npm install: 주요 메시지만
npm install 2>&1 | Tee-Object -FilePath install.log | Where-Object { $_ -match "added|removed|changed|warn|error|vulnerabilit" }
```

### 2. 빌드 실패 시 동일 명령 2회 이상 자동 재시도 금지

- 빌드가 **1회 실패**하면 → 에러 원인을 분석하고 코드를 수정한 뒤 재시도한다.
- **동일 에러로 2회 연속 실패** 시 → 자동 재시도를 중단하고 사용자에게 상황을 보고한다.
- 절대로 에러를 무시한 채 `npm install && npm run build`를 반복 루프로 실행하지 않는다.

### 3. 읽지 않아야 할 대용량 파일

다음 파일/경로는 AI 컨텍스트에 **절대 포함하지 않는다**:

- `node_modules/` 내부 모든 파일
- `.next/` 내부의 캐시·청크 파일 (`.next/cache/`, `.next/static/chunks/`)
- `package-lock.json` (필요시 `package.json`의 의존성 부분만 참고)
- `*.map` 소스맵 파일
- `build.log`, `install.log` 등 로그 파일 전체 (에러 부분만 읽기)

### 4. webpack/tailwind 스택 트레이스 처리

webpack 에러 스택 트레이스가 출력될 경우:
- **에러 메시지 첫 줄과 `at` 이전의 원인 줄만** 읽는다.
- `at Object.<anonymous>` 등 `at ...` 체인은 읽지 않는다.
- tailwind `Cannot apply unknown utility class` 에러 → 해당 클래스명과 파일명만 파악하면 충분하다.

### 5. 로그 파일 저장 경로

빌드/설치 로그는 항상 프로젝트 루트의 `build.log` / `install.log`에 저장하되,
해당 파일들은 `.gitignore`에 의해 git 및 AI 인덱싱에서 제외되어 있다.
