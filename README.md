# @eunnbeejjo/ui

A lightweight, accessible React component library built with Tailwind CSS.

[![npm version](https://img.shields.io/npm/v/@eunnbeejjo/ui)](https://www.npmjs.com/package/@eunnbeejjo/ui)
[![npm downloads](https://img.shields.io/npm/dm/@eunnbeejjo/ui)](https://www.npmjs.com/package/@eunnbeejjo/ui)
[![license](https://img.shields.io/npm/l/@eunnbeejjo/ui)](https://github.com/eunnbeejjo/my-ui/blob/main/LICENSE)

## Features

- 🎨 Tailwind CSS 기반 — 프로젝트 디자인 시스템과 쉽게 통합
- ♿ 접근성 우선 — WAI-ARIA 및 키보드 내비게이션 지원
- 🌳 Tree-shakeable — 사용하는 컴포넌트만 번들에 포함
- 📦 TypeScript — 완전한 타입 지원
- 📖 Storybook 문서 — [라이브 데모 보기](https://eunnbeejjo.github.io/my-ui)

## Installation

```bash
npm install @eunnbeejjo/ui
```

> **Peer Dependencies** — 프로젝트에 아래 패키지가 설치되어 있어야 합니다.

```bash
npm install react react-dom tailwindcss
```

## Setup

`tailwind.config.ts`에 라이브러리 경로를 추가해주세요.

```ts
export default {
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@eunnbeejjo/ui/dist/**/*.js", // ← 추가
  ],
};
```

## Usage

```tsx
import { Button } from "@eunnbeejjo/ui";

export default function App() {
  return (
    <Button variant="primary" size="md">
      Click me
    </Button>
  );
}
```

## Components

### Button

```tsx
import { Button } from "@eunnbeejjo/ui";

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Loading state
<Button isLoading>저장 중...</Button>

// With icons
<Button leftIcon={<SearchIcon />}>검색</Button>
<Button rightIcon={<ArrowRightIcon />}>다음</Button>
```

| Prop        | Type                                                              | Default   | Description                 |
| ----------- | ----------------------------------------------------------------- | --------- | --------------------------- |
| `variant`   | `primary` \| `secondary` \| `outline` \| `ghost` \| `destructive` | `primary` | 버튼 스타일                 |
| `size`      | `sm` \| `md` \| `lg`                                              | `md`      | 버튼 크기                   |
| `isLoading` | `boolean`                                                         | `false`   | 로딩 상태 표시              |
| `leftIcon`  | `ReactNode`                                                       | —         | 왼쪽 아이콘                 |
| `rightIcon` | `ReactNode`                                                       | —         | 오른쪽 아이콘               |
| `asChild`   | `boolean`                                                         | `false`   | 자식 엘리먼트에 스타일 위임 |

> 모든 컴포넌트는 기본 HTML 속성을 그대로 지원합니다 (`className`, `onClick`, `disabled` 등).

## Development

```bash
# 의존성 설치
npm install

# Storybook 실행
npm run storybook

# 빌드
npm run build

# 테스트
npm run test
```

## Contributing

이슈 및 PR 환영합니다. 기여 전 [Contributing Guide](https://github.com/eunnbeejjo/my-ui/blob/main/CONTRIBUTING.md)를 먼저 읽어주세요.

## License

MIT © [eunnbeejjo](https://github.com/eunnbeejjo)
