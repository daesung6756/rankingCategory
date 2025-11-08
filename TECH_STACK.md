# 기술 스택 상세 설명

## 1. Frontend Stack

### Next.js 14+ (App Router)
- **선택 이유**:
  - React 기반 풀스택 프레임워크
  - Server-Side Rendering (SSR) 및 Static Site Generation (SSG) 지원
  - App Router를 통한 향상된 라우팅 및 레이아웃 시스템
  - Built-in API Routes
  - 이미지 최적화 (next/image)
  - SEO 최적화
  - Vercel과 완벽한 통합

### TypeScript
- **선택 이유**:
  - 타입 안정성
  - 개발 생산성 향상 (자동완성, 리팩토링)
  - 런타임 에러 사전 방지
  - 협업 시 코드 가독성 향상

### Styling
**옵션 1: Tailwind CSS (추천)**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
- Utility-first CSS
- 빠른 개발 속도
- 작은 번들 사이즈
- 커스터마이징 용이

**옵션 2: Styled-Components**
```bash
npm install styled-components
npm install -D @types/styled-components
```
- CSS-in-JS
- 동적 스타일링
- 컴포넌트 기반

**옵션 3: CSS Modules**
- Next.js 기본 지원
- 스코프 CSS
- 전통적인 CSS 문법

### UI Component Library
**추천: shadcn/ui + Radix UI**
```bash
npx shadcn-ui@latest init
```
- 커스터마이징 가능한 컴포넌트
- 접근성 우수
- Tailwind CSS 기반
- 복사해서 사용하는 방식 (의존성 낮음)

**대안: Material-UI (MUI)**
```bash
npm install @mui/material @emotion/react @emotion/styled
```

### State Management
**옵션 1: Zustand (추천)**
```bash
npm install zustand
```
- 간단한 API
- 작은 번들 사이즈
- TypeScript 지원 우수
- React 18 지원

**옵션 2: Redux Toolkit**
```bash
npm install @reduxjs/toolkit react-redux
```
- 복잡한 상태 관리
- DevTools 지원
- 미들웨어 생태계

**옵션 3: React Context + Hooks**
- 추가 라이브러리 불필요
- 간단한 전역 상태에 적합

### Form Management
**React Hook Form + Zod**
```bash
npm install react-hook-form zod @hookform/resolvers
```
- 성능 최적화
- TypeScript 지원
- 스키마 기반 유효성 검사

### Data Fetching
**옵션 1: TanStack Query (React Query)**
```bash
npm install @tanstack/react-query
```
- 서버 상태 관리
- 캐싱, 재시도, 무효화
- Optimistic Updates

**옵션 2: SWR**
```bash
npm install swr
```
- Vercel 제작
- 간단한 API
- 실시간 데이터 동기화

### Rich Text Editor
**옵션 1: Tiptap**
```bash
npm install @tiptap/react @tiptap/starter-kit
```
- 확장 가능
- Markdown 지원
- 현대적인 UI

**옵션 2: React Quill**
```bash
npm install react-quill
```
- 사용 간편
- WYSIWYG

---

## 2. Backend Stack

### Next.js API Routes
- **선택 이유**:
  - 프론트엔드와 백엔드 통합
  - Serverless Functions (Vercel)
  - 간단한 API 구축
  - Edge Runtime 지원

### Database: MongoDB
```bash
npm install mongodb mongoose
```
- **선택 이유**:
  - NoSQL 유연성
  - JSON 구조와 자연스러운 통합
  - 스키마 변경 용이
  - 수평 확장 가능
  - MongoDB Atlas (무료 티어)

### ODM: Mongoose
- 스키마 정의
- 유효성 검사
- 미들웨어 (pre/post hooks)
- 쿼리 빌더

### Authentication
**NextAuth.js**
```bash
npm install next-auth
```
- Next.js 최적화
- 소셜 로그인 지원
- JWT/Session 지원
- 타입스크립트 지원

**JWT 직접 구현**
```bash
npm install jsonwebtoken bcryptjs
npm install -D @types/jsonwebtoken @types/bcryptjs
```

### Validation
**Zod**
```bash
npm install zod
```
- TypeScript-first 스키마 선언
- 런타임 타입 체크
- 자동 타입 추론

### Image Upload
**옵션 1: Cloudinary**
```bash
npm install cloudinary next-cloudinary
```
- 무료 티어
- 자동 최적화
- 변환 API

**옵션 2: AWS S3**
```bash
npm install @aws-sdk/client-s3
```
- 안정적
- 저렴한 비용

**옵션 3: Vercel Blob**
```bash
npm install @vercel/blob
```
- Vercel 통합
- Edge Network

---

## 3. DevOps & Tools

### Version Control
**Git + GitHub**
- 브랜치 전략: Git Flow
  - `main`: 프로덕션
  - `develop`: 개발
  - `feature/*`: 기능 개발
  - `hotfix/*`: 긴급 수정

### Package Manager
**옵션 1: pnpm (추천)**
```bash
npm install -g pnpm
```
- 빠른 설치 속도
- 디스크 공간 효율
- Strict 모드

**옵션 2: npm**
- 기본 패키지 매니저

**옵션 3: yarn**
```bash
npm install -g yarn
```

### Code Quality
**ESLint + Prettier**
```bash
npm install -D eslint prettier eslint-config-prettier
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

**.eslintrc.json**
```json
{
  "extends": [
    "next/core-web-vitals",
    "prettier"
  ]
}
```

**.prettierrc**
```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

### Git Hooks
**Husky + lint-staged**
```bash
npm install -D husky lint-staged
npx husky install
```

**package.json**
```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md}": ["prettier --write"]
  }
}
```

### Testing
**Jest + React Testing Library**
```bash
npm install -D jest @testing-library/react @testing-library/jest-dom
npm install -D @testing-library/user-event jest-environment-jsdom
```

**E2E Testing: Playwright**
```bash
npm install -D @playwright/test
```

### Monitoring & Analytics
**Vercel Analytics**
```bash
npm install @vercel/analytics
```

**Sentry (Error Tracking)**
```bash
npm install @sentry/nextjs
```

---

## 4. Development Environment

### VS Code Extensions (추천)
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code
- GitLens
- Thunder Client (API 테스트)

### Environment Variables
```bash
# .env.local (로컬 개발)
MONGODB_URI=mongodb://localhost:27017/rangking-category
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
CLOUDINARY_URL=...
```

```bash
# .env.production (프로덕션)
MONGODB_URI=mongodb+srv://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=https://your-domain.vercel.app
```

---

## 5. 배포 전략

### Vercel 배포
```bash
# Vercel CLI 설치
npm install -g vercel

# 프로젝트 배포
vercel
```

**vercel.json**
```json
{
  "github": {
    "silent": true
  },
  "regions": ["icn1"],
  "buildCommand": "pnpm build",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install"
}
```

### 환경 분리
- **Preview**: feature 브랜치 push 시 자동 배포
- **Production**: main 브랜치 merge 시 자동 배포

### 도메인 설정
- Vercel 대시보드에서 커스텀 도메인 연결
- SSL 자동 설정

---

## 6. 프로젝트 구조

```
rangking-category/
├── client/                    # 사용자 사이트
│   ├── src/
│   │   ├── app/              # Next.js App Router
│   │   │   ├── (auth)/       # 인증 관련 페이지
│   │   │   ├── (main)/       # 메인 레이아웃
│   │   │   ├── api/          # API Routes
│   │   │   └── layout.tsx
│   │   ├── components/       # React 컴포넌트
│   │   │   ├── ui/           # 기본 UI 컴포넌트 (흰색 배경)
│   │   │   ├── layout/       # 레이아웃 컴포넌트 (페이지 레이아웃용)
│   │   │   ├── post/
│   │   │   └── category/
│   │   ├── lib/              # 유틸리티 함수
│   │   │   ├── db/           # 데이터베이스 연결
│   │   │   ├── api/          # API 클라이언트
│   │   │   └── utils/
│   │   ├── types/            # TypeScript 타입 정의 (중앙 관리)
│   │   │   ├── models/       # DB 모델 타입
│   │   │   ├── api/          # API 요청/응답 타입
│   │   │   └── common/       # 공통 타입
│   │   ├── hooks/            # Custom Hooks
│   │   ├── store/            # 상태 관리
│   │   └── styles/           # 전역 스타일
│   ├── public/               # 정적 파일
│   ├── .env.local
│   ├── package.json
│   └── tsconfig.json
│
├── admin/                     # 관리자 사이트
│   └── (client와 동일한 구조)
│
├── shared/                    # 공유 코드
│   ├── types/                # 공통 타입
│   ├── constants/            # 상수
│   └── utils/                # 공통 유틸리티
│
├── docs/                      # 문서
│   ├── README.md
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_SCHEMA.md
│
└── scripts/                   # 유틸리티 스크립트
    ├── seed-db.ts            # DB 시드 데이터
    └── migrate-db.ts         # 마이그레이션
```

---

## 7. 성능 최적화

### Next.js 최적화
- **Image Optimization**: `next/image` 사용
- **Font Optimization**: `next/font` 사용
- **Code Splitting**: 동적 import
- **ISR**: 순위 페이지 등에 활용

```typescript
// ISR 예시
export const revalidate = 60 // 60초마다 재생성

export default async function RankingPage() {
  const posts = await getPosts()
  return <PostList posts={posts} />
}
```

### 데이터베이스 최적화
- 적절한 인덱스 설정
- 쿼리 최적화 (projection, lean)
- Connection pooling
- 캐싱 전략

### CDN & Caching
- Vercel Edge Network
- Browser caching headers
- Redis 캐싱 (옵션)

---

## 8. 보안 고려사항

### 입력 검증
- Zod 스키마 검증
- XSS 방지 (sanitize-html)
- SQL/NoSQL Injection 방지

### 인증 & 권한
- JWT 토큰 (httpOnly cookies)
- CSRF 토큰
- Rate limiting
- Role-based access control

### 환경 변수
- `.env.local`은 절대 커밋하지 않기
- `.env.example` 제공

```bash
# .env.example
MONGODB_URI=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

---

## 9. 코드 작성 규칙

### TypeScript 타입 관리
모든 TypeScript 타입은 `types/` 폴더에서 중앙 관리합니다.

```typescript
// types/models/user.ts
export interface User {
  _id: string
  username: string
  email: string
  role: 'user' | 'admin' | 'moderator'
  profile: UserProfile
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  displayName: string
  avatar?: string
  bio?: string
}
```

```typescript
// types/api/auth.ts
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
}
```

### 컴포넌트 작성 규칙

#### 1. dev-tools-id 속성 필수
모든 컴포넌트의 최상위 태그에 `dev-tools-id` 속성을 추가하여 개발자 도구에서 컴포넌트를 추적할 수 있도록 합니다.

```tsx
// components/post/PostCard.tsx
import type { Post } from '@/types/models/post'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article dev-tools-id="PostCard" className="post-card">
      <h2>{post.title}</h2>
      {/* ... */}
    </article>
  )
}
```

```tsx
// components/category/CategoryGrid.tsx
export default function CategoryGrid() {
  return (
    <div dev-tools-id="CategoryGrid" className="category-grid">
      {/* ... */}
    </div>
  )
}
```

#### 2. 레이아웃 컴포넌트 사용
페이지 제작 시 `components/layout/` 폴더의 레이아웃 컴포넌트를 사용합니다.

```tsx
// components/layout/MainLayout.tsx
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div dev-tools-id="MainLayout" className="main-layout">
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  )
}
```

```tsx
// app/(main)/page.tsx
import MainLayout from '@/components/layout/MainLayout'

export default function HomePage() {
  return (
    <MainLayout>
      <div dev-tools-id="HomePage">
        {/* 페이지 컨텐츠 */}
      </div>
    </MainLayout>
  )
}
```

#### 3. 기본 UI 요소 스타일
모든 기본 UI 컴포넌트는 **흰색 배경**을 기본으로 사용합니다.

```tsx
// components/ui/Card.tsx
export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div 
      dev-tools-id="Card" 
      className="bg-white rounded-lg shadow-md p-4"
    >
      {children}
    </div>
  )
}
```

```tsx
// components/ui/Button.tsx
export default function Button({ children, variant = 'primary' }: ButtonProps) {
  return (
    <button 
      dev-tools-id="Button"
      className={`
        bg-white border rounded-lg px-4 py-2
        ${variant === 'primary' ? 'border-primary-500 text-primary-500' : ''}
      `}
    >
      {children}
    </button>
  )
}
```

### 컴포넌트 구조 예시

```
components/
├── ui/                          # 기본 UI 요소 (흰색 배경)
│   ├── Button.tsx               # dev-tools-id="Button"
│   ├── Card.tsx                 # dev-tools-id="Card"
│   ├── Input.tsx                # dev-tools-id="Input"
│   ├── Modal.tsx                # dev-tools-id="Modal"
│   └── Badge.tsx                # dev-tools-id="Badge"
├── layout/                      # 레이아웃 컴포넌트
│   ├── MainLayout.tsx           # dev-tools-id="MainLayout"
│   ├── AdminLayout.tsx          # dev-tools-id="AdminLayout"
│   ├── Header.tsx               # dev-tools-id="Header"
│   ├── Footer.tsx               # dev-tools-id="Footer"
│   └── Sidebar.tsx              # dev-tools-id="Sidebar"
├── post/                        # 게시물 관련
│   ├── PostCard.tsx             # dev-tools-id="PostCard"
│   ├── PostList.tsx             # dev-tools-id="PostList"
│   └── PostDetail.tsx           # dev-tools-id="PostDetail"
└── category/                    # 카테고리 관련
    ├── CategoryCard.tsx         # dev-tools-id="CategoryCard"
    └── CategoryGrid.tsx         # dev-tools-id="CategoryGrid"
```

### 타입 임포트 예시

```tsx
// app/posts/[id]/page.tsx
import type { Post } from '@/types/models/post'
import type { User } from '@/types/models/user'
import PostDetail from '@/components/post/PostDetail'
import MainLayout from '@/components/layout/MainLayout'

export default function PostPage({ params }: { params: { id: string } }) {
  return (
    <MainLayout>
      <div dev-tools-id="PostPage">
        <PostDetail postId={params.id} />
      </div>
    </MainLayout>
  )
}
```

## 10. 개발 워크플로우

### 1. 로컬 개발 시작
```bash
# 저장소 클론
git clone <repository-url>
cd rangking-category/client

# 의존성 설치
pnpm install

# 환경 변수 설정
cp .env.example .env.local

# 개발 서버 실행
pnpm dev
```

### 2. 새 기능 개발
```bash
# 새 브랜치 생성
git checkout -b feature/new-feature

# 개발...

# 커밋
git add .
git commit -m "feat: add new feature"

# 푸시
git push origin feature/new-feature
```

### 3. Pull Request
- GitHub에서 PR 생성
- Vercel이 자동으로 Preview 배포
- 코드 리뷰 후 merge

### 4. 배포
- `main` 브랜치에 merge되면 자동으로 프로덕션 배포

---

### 11. 유용한 npm Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:e2e": "playwright test",
    "db:seed": "ts-node scripts/seed-db.ts",
    "db:migrate": "ts-node scripts/migrate-db.ts",
    "check-dev-tools": "grep -r 'dev-tools-id' src/components --include='*.tsx'"
  }
}
```
