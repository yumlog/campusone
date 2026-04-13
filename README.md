# React + Vite + TailwindCSS + shadcn/ui

React 19, Vite 8, TailwindCSS v4, shadcn/ui 기반 프론트엔드 개발 환경입니다.

## 기술 스택

| 패키지 | 버전 | 설명 |
|--------|------|------|
| React | ^19 | UI 라이브러리 |
| Vite | ^8 | 빌드 도구 |
| TypeScript | ~6 | 정적 타입 언어 |
| TailwindCSS | ^4 | 유틸리티 CSS 프레임워크 |
| shadcn/ui | latest | 재사용 가능한 UI 컴포넌트 |
| lucide-react | ^1 | 아이콘 라이브러리 |

## 시작하기

### 패키지 설치

```bash
yarn install
```

### 개발 서버 실행

```bash
yarn dev
```

### 프로덕션 빌드

```bash
yarn build
```

### 빌드 결과 미리보기

```bash
yarn preview
```

## 프로젝트 구조

```
src/
├── components/
│   └── ui/           # shadcn/ui 컴포넌트
│       └── button.tsx
├── hooks/            # 커스텀 훅
├── lib/
│   └── utils.ts      # 유틸리티 함수 (cn 등)
├── App.tsx           # 루트 컴포넌트
├── index.css         # 전역 스타일 + Tailwind + CSS 변수
├── main.tsx          # 엔트리 포인트
└── vite-env.d.ts     # Vite 타입 선언
```

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add <컴포넌트명>
```

예시:

```bash
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add input
```

추가된 컴포넌트는 `src/components/ui/` 디렉토리에 생성됩니다.

## 경로 별칭

`@/`는 `src/` 디렉토리를 가리킵니다.

```tsx
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

## 테마 커스터마이징

`src/index.css`의 CSS 변수를 수정하여 색상, 반경 등을 변경할 수 있습니다.

```css
:root {
  --background: oklch(1 0 0);
  --primary: oklch(0.21 0.006 285.885);
  --radius: 0.625rem;
  /* ... */
}
```

다크 모드는 `.dark` 클래스를 `<html>` 태그에 적용하면 활성화됩니다.
