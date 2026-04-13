# CLAUDE.md — 프로젝트 작업 가이드

이 파일은 Claude Code가 이 저장소에서 작업할 때 따르는 규칙과 절차를 정의합니다.

---

## 기술 스택

```
패키지 매니저 : yarn (npm 사용 금지)
프레임워크    : React + Vite + TypeScript (strict)
스타일       : TailwindCSS v4 (@tailwindcss/vite, tailwind.config.js 없음)
UI 컴포넌트  : shadcn/ui (new-york style, CSS variable 기반)
폼           : react-hook-form + zod + @hookform/resolvers
토스트       : sonner
라우팅       : react-router-dom v7
```

### TailwindCSS v4 핵심 규칙

- 커스텀 토큰은 `src/index.css`의 `@theme inline { }` 블록에서 CSS 변수로 정의
- `tailwind.config.js` 파일을 생성하지 않는다
- 임의값(`text-[#1C1917]`, `w-[342px]`) 대신 반드시 토큰 클래스를 사용한다
- Tailwind가 canonical class를 제안하면 즉시 교체한다 (`min-h-[120px]` → `min-h-30` 등)

### TypeScript

- `tsc --noEmit` 에러 0개를 각 작업 단계 완료 조건으로 삼는다
- `baseUrl` 사용 금지 (TS6 deprecated) — path alias는 `paths`만 사용
- `tsconfig.json`에 `references` 불필요 시 추가하지 않는다

---

## 디자인 시스템 적용 절차

프로젝트마다 디자인 시스템 파일(보통 `DESIGN.md` 또는 유사 파일)이 제공된다.
파일을 읽기 전에 아래 순서를 따른다.

### 1단계 — 토큰 추출 및 `index.css` 작성

DESIGN.md를 읽은 즉시 다음을 `src/index.css`에 반영한다.

```
@theme inline {
  /* shadcn 기본 토큰 */
  /* 프로젝트 확장 토큰 (색상, 폰트, 간격 등) */
}

:root {
  /* 실제 값 (hex, px 등) */
}
```

**반드시 포함해야 하는 확장 토큰 범주:**
- 텍스트 위계 (`--prose` 등 secondary text)
- 인터랙션 상태 (`--primary-hover`, `--primary-active`)
- 시맨틱 상태 색상: `success`, `warning`, `error`, `info` — 각각 기본·muted·border 3종
- 그림자 (`--shadow-*: none` — 플랫 디자인 시스템인 경우)
- 폰트 스택 (`--font-display`, `--font-sans`, `--font-mono`, 필요시 `--font-heading`)

**폰트 규칙:**
- 웹폰트는 `src/index.css` `@import`가 아닌 `index.html` `<link>`로 로드한다 (Tailwind `@import` 순서 경고 방지)
- 디스플레이 서체에 bold weight가 없을 경우 `--font-heading`(Pretendard 등 가변 폰트)을 별도 정의하고 주석으로 명시한다

### 2단계 — 기존 shadcn 컴포넌트에 토큰 적용

`src/components/ui/` 내 컴포넌트들을 수정할 때:

- `rounded-*`는 `--radius` CSS 변수가 0px인 경우 명시적으로 제거하거나 `rounded-none`으로 대체
- `shadow-*`는 플랫 시스템이면 제거
- `focus-visible` 링 스타일은 전역 CSS에서 한 번만 정의하고 컴포넌트별 포커스 클래스는 제거
- 색상 직접 입력(`text-[#hex]`, `bg-[#hex]`) 전면 금지 — 토큰 클래스만 사용
- 인라인 `style={{ fontFamily: ... }}` 사용 금지 — `@theme inline`에 폰트 변수 등록 후 클래스로 적용

**컴포넌트 수정 체크리스트:**
```
□ button.tsx   — hover/active 상태, variant별 토큰
□ input.tsx    — border, focus, disabled, read-only 상태
□ textarea.tsx — input과 동일 스타일 기준
□ select.tsx   — trigger 높이를 input과 동일하게 맞춤
□ badge.tsx    — border 제거 또는 최소화, status variant 추가
□ alert.tsx    — success / warning / error / info variant 추가
□ card.tsx     — shadow 제거, border 토큰 적용
```

### 3단계 — 유틸리티 클래스 등록

반복되는 스타일 패턴은 `@layer utilities`에 등록한다:

```css
@layer utilities {
  .label-section  { @apply text-[13px] font-medium text-muted-foreground uppercase tracking-wider; }
  .label-eyebrow  { @apply text-xs text-muted-foreground uppercase tracking-wider; }
  .font-heading   { font-family: var(--font-heading); font-weight: 600; }
}
```

같은 클래스 조합이 3곳 이상 등장하면 즉시 유틸리티로 추출한다.

---

## 화면 구현 절차

화면정의서(OPENFLOOR 또는 유사 파일)가 제공될 때 따르는 순서.

### 0단계 — 문서 구조 파악 (구현 전)

모든 화면정의서 파일을 읽기 전에 다음 정보를 먼저 파악한다:

1. **총 화면 수** — Page / Overlay / Dialog 구분
2. **신규 컴포넌트 필요 여부** — 기존 `src/components/ui/`에 없는 것
3. **공통 레이아웃** — 헤더, 사이드바, 네비게이션 구조
4. **라우팅 구조** — 인증 분기, protected route 여부
5. **목업 데이터 필요 여부** — API 없는 경우 로컬 state로 처리

이 정보를 파악한 후 사용자에게 **구현 범위 요약을 먼저 확인**받고 진행한다.

### 1단계 — 공통 인프라 구현

화면 구현 전에 먼저:
- 라우터 설정 (`App.tsx`)
- 공통 레이아웃 컴포넌트
- 인증 컨텍스트 (있는 경우)
- 신규 UI 컴포넌트 (`stepper`, `file-upload` 등)

### 2단계 — 영역별 구현 및 확인

한 번에 전체를 구현하지 않는다. **기능 영역 단위**로 구현하고 사용자 확인 후 다음 영역으로 넘어간다.

```
예시 분할:
  영역 1: 인증 (로그인, 회원가입, 비밀번호 재설정)
  영역 2: 메인 목록/조회
  영역 3: 핵심 폼 (가장 복잡한 화면)
  영역 4: 상세/출력/다이얼로그
```

### 3단계 — 타입 검사 후 완료

```bash
npx tsc --noEmit
```

에러 0개 확인 후 완료로 간주한다.

---

## 코드 작성 규칙

### 색상 및 스타일

```
금지  text-[#1C1917]   →  사용  text-foreground
금지  bg-[#F5F5F4]     →  사용  bg-muted
금지  style={{ color: '#...' }}  →  사용  className="text-*"
금지  style={{ fontFamily: ... }} →  사용  className="font-display"
```

### 컴포넌트 구조

- 페이지 컴포넌트: `src/pages/` (도메인별 하위 폴더)
- 도메인 전용 컴포넌트: `src/components/{도메인}/`
- 공통 UI 컴포넌트: `src/components/ui/`
- 컨텍스트: `src/contexts/`
- 목업 데이터: 각 페이지 파일 상단에 인라인으로 정의 (별도 파일 불필요)

### 목업/데모 데이터

- API 없이 UI 구현 시 로컬 `useState` + 파일 상단 상수로 처리
- `setTimeout`으로 로딩 상태 시뮬레이션 (600~800ms)
- 실제처럼 보이는 데이터를 사용한다 (id: "1", name: "홍길동" 수준은 지양)

### 폼 유효성 검사

- react-hook-form + zod 조합 권장
- 단순 폼(필드 5개 이하)은 로컬 state + 수동 validate 함수도 허용
- 에러 메시지는 필드 바로 아래 `text-xs text-destructive`로 표시
- `aria-invalid={!!error}` 반드시 포함

### 인쇄 페이지

- 컨트롤 영역에 `print:hidden` 적용
- 문서 영역에 `border border-border print:border-none` 패턴 사용
- `window.print()` 호출 버튼 포함

---

## 지시 방법 권장 패턴

### 디자인 시스템 적용 요청 시

```
DESIGN.md를 읽고 다음 순서로 진행해줘:
1. src/index.css에 토큰 적용
2. src/components/ui/ 컴포넌트들 토큰 기반으로 수정
3. tsc 통과 확인
각 단계 완료 후 다음으로 넘어가줘.
```

### 화면 구현 요청 시

```
docs/OPENFLOOR_*.md 파일들을 읽고 구현 범위 요약을 먼저 알려줘.
(총 화면 수, 신규 컴포넌트, 라우팅 구조, 공통 레이아웃)
확인 후 영역별로 나눠서 진행할게.
디자인 시스템은 docs/DESIGN.md 참고.
```

### 디자인 시스템 파일에 있으면 좋은 것들

다음 섹션이 있으면 해석 없이 바로 코드로 옮길 수 있다:

```markdown
## 토큰 → Tailwind 클래스 대응표
| 용도 | CSS 변수 | Tailwind 클래스 |
|---|---|---|

## 컴포넌트 제약
- border-radius: 0 (rounded-none)
- shadow: none
- 색상 직접 입력 금지
- Song Myung에 font-bold 적용 금지 (400만 존재)

## 서체 사용 기준
- font-display: 장식용 대제목 (Song Myung)
- font-heading: 구조적 제목, bold 필요 시 (Pretendard semibold)
- font-sans: 본문, UI (Pretendard)
```

---

## 자주 발생하는 실수 방지

| 상황 | 잘못된 접근 | 올바른 접근 |
|---|---|---|
| 웹폰트 로드 | `@import` in index.css | `<link>` in index.html |
| 토큰 없는 색상 | `text-[#57534E]` | `--prose` 변수 등록 후 `text-prose` |
| 폰트 클래스 없음 | `style={{ fontFamily }}` | `@theme inline`에 `--font-*` 등록 |
| 테이블 열 정렬 불일치 | `grid-cols-[1fr_auto_auto]` | `grid-cols-[1fr_120px_96px]` 고정 너비 |
| 뱃지와 버튼 구분 안 됨 | badge에 border 사용 | border 제거, 배경색으로만 구분 |
| 대형 작업 컨텍스트 초과 | 전체를 한 번에 요청 | 영역별로 분리, 단계마다 확인 |
