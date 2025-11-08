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

**API Testing: Supertest**
```bash
npm install -D supertest @types/supertest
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
├── client/                   # 사용자 사이트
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
├── shared/                   # 공유 코드
│   ├── types/                # 공통 타입
│   ├── constants/            # 상수
│   ├── utils/                # 공통 유틸리티
│   └── middleware/           # 공통 미들웨어
│
├── docs/                      # 문서
│   ├── README.md
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_SCHEMA.md
│
└── scripts/                  # 유틸리티 스크립트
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

## 9. 테스트 전략

### 테스트 피라미드

```
       /\
      /  \     E2E Tests (적음)
     /    \    - Playwright
    /------\   
   /        \  Integration Tests (보통)
  /          \ - API Tests
 /------------\
/              \ Unit Tests (많음)
\              / - Jest + RTL
 \------------/
```

### 단위 테스트 (Unit Tests)

#### Jest 설정
```javascript
// jest.config.js
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.tsx',
    '!src/**/__tests__/**',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
}

module.exports = createJestConfig(customJestConfig)
```

```javascript
// jest.setup.js
import '@testing-library/jest-dom'

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return []
  }
  unobserve() {}
}
```

#### 컴포넌트 테스트
```typescript
// components/ui/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button Component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies primary variant styles', () => {
    render(<Button variant="primary">Primary</Button>)
    const button = screen.getByText('Primary')
    expect(button).toHaveClass('border-primary-500')
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByText('Disabled')).toBeDisabled()
  })

  it('has dev-tools-id attribute', () => {
    const { container } = render(<Button>Test</Button>)
    const button = container.querySelector('[dev-tools-id="Button"]')
    expect(button).toBeInTheDocument()
  })
})
```

#### Hook 테스트
```typescript
// hooks/useAuth.test.ts
import { renderHook, act } from '@testing-library/react'
import { useAuth } from './useAuth'

describe('useAuth Hook', () => {
  it('should initialize with null user', () => {
    const { result } = renderHook(() => useAuth())
    expect(result.current.user).toBeNull()
  })

  it('should login user', async () => {
    const { result } = renderHook(() => useAuth())
    
    await act(async () => {
      await result.current.login('test@example.com', 'password')
    })

    expect(result.current.user).not.toBeNull()
    expect(result.current.user?.email).toBe('test@example.com')
  })

  it('should logout user', async () => {
    const { result } = renderHook(() => useAuth())
    
    await act(async () => {
      await result.current.login('test@example.com', 'password')
    })
    
    expect(result.current.user).not.toBeNull()

    await act(async () => {
      await result.current.logout()
    })

    expect(result.current.user).toBeNull()
  })
})
```

#### 유틸리티 함수 테스트
```typescript
// lib/utils/calculateScore.test.ts
import { calculateScore } from './calculateScore'

describe('calculateScore', () => {
  const scoringCriteria = [
    { criteriaId: 'taste', weight: 10 },
    { criteriaId: 'service', weight: 7 },
    { criteriaId: 'atmosphere', weight: 5 },
  ]

  it('calculates weighted average correctly', () => {
    const scores = { taste: 10, service: 8, atmosphere: 6 }
    const result = calculateScore(scores, scoringCriteria)
    
    // (10*10 + 8*7 + 6*5) / (10+7+5) = 186 / 22 = 8.45
    expect(result).toBeCloseTo(8.45, 2)
  })

  it('handles missing scores', () => {
    const scores = { taste: 10, service: 8 }
    const result = calculateScore(scores, scoringCriteria)
    
    expect(result).toBeGreaterThan(0)
  })

  it('returns 0 for empty scores', () => {
    const scores = {}
    const result = calculateScore(scores, scoringCriteria)
    
    expect(result).toBe(0)
  })
})
```

### 통합 테스트 (Integration Tests)

#### API 통합 테스트
```typescript
// app/api/posts/route.test.ts
import { POST, GET } from './route'
import { NextRequest } from 'next/server'
import { connectDB, disconnectDB } from '@/lib/db/mongodb'

describe('Posts API', () => {
  beforeAll(async () => {
    await connectDB()
  })

  afterAll(async () => {
    await disconnectDB()
  })

  describe('POST /api/posts', () => {
    it('creates a new post', async () => {
      const mockRequest = new NextRequest('http://localhost:3000/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Test Post',
          content: 'Test Content',
          categoryId: '507f1f77bcf86cd799439011',
          scores: { taste: 9, service: 8, atmosphere: 7 }
        })
      })

      const response = await POST(mockRequest)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.title).toBe('Test Post')
      expect(data.calculatedScore.totalScore).toBeGreaterThan(0)
    })

    it('returns 400 for invalid data', async () => {
      const mockRequest = new NextRequest('http://localhost:3000/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: '', // Invalid empty title
        })
      })

      const response = await POST(mockRequest)
      expect(response.status).toBe(400)
    })

    it('returns 401 for unauthenticated user', async () => {
      const mockRequest = new NextRequest('http://localhost:3000/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Test Post',
          content: 'Test Content',
        })
      })

      const response = await POST(mockRequest)
      expect(response.status).toBe(401)
    })
  })

  describe('GET /api/posts', () => {
    it('returns posts list', async () => {
      const mockRequest = new NextRequest('http://localhost:3000/api/posts')
      const response = await GET(mockRequest)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(Array.isArray(data.posts)).toBe(true)
      expect(data.pagination).toBeDefined()
    })

    it('filters posts by category', async () => {
      const mockRequest = new NextRequest(
        'http://localhost:3000/api/posts?categoryId=507f1f77bcf86cd799439011'
      )
      const response = await GET(mockRequest)
      const data = await response.json()

      expect(response.status).toBe(200)
      data.posts.forEach((post: any) => {
        expect(post.categoryId).toBe('507f1f77bcf86cd799439011')
      })
    })
  })
})
```

#### Supertest를 사용한 API 테스트
```typescript
// __tests__/api/posts.integration.test.ts
import request from 'supertest'
import { createServer } from 'http'
import { parse } from 'url'
import next from 'next'

const app = next({ dev: true, dir: '.' })
const handle = app.getRequestHandler()

describe('Posts API Integration', () => {
  let server: any

  beforeAll(async () => {
    await app.prepare()
    server = createServer((req, res) => {
      const parsedUrl = parse(req.url!, true)
      handle(req, res, parsedUrl)
    })
  })

  afterAll(() => {
    server.close()
  })

  it('GET /api/posts returns posts', async () => {
    const response = await request(server)
      .get('/api/posts')
      .expect(200)

    expect(response.body.posts).toBeDefined()
    expect(Array.isArray(response.body.posts)).toBe(true)
  })

  it('POST /api/posts creates a post', async () => {
    const newPost = {
      title: 'Integration Test Post',
      content: 'Content',
      categoryId: '507f1f77bcf86cd799439011',
      scores: { taste: 9 }
    }

    const response = await request(server)
      .post('/api/posts')
      .set('Authorization', 'Bearer valid-token')
      .send(newPost)
      .expect(201)

    expect(response.body.title).toBe(newPost.title)
  })
})
```

#### 데이터베이스 통합 테스트
```typescript
// lib/db/repositories/post.test.ts
import { PostRepository } from './post'
import { connectDB, disconnectDB, clearDB } from '@/lib/db/test-utils'

describe('PostRepository', () => {
  let postRepo: PostRepository

  beforeAll(async () => {
    await connectDB()
    postRepo = new PostRepository()
  })

  afterAll(async () => {
    await disconnectDB()
  })

  beforeEach(async () => {
    await clearDB()
  })

  it('creates and retrieves a post', async () => {
    const postData = {
      title: 'Test Post',
      content: 'Content',
      categoryId: '507f1f77bcf86cd799439011',
      authorId: '507f1f77bcf86cd799439012',
      scores: { taste: 9 }
    }

    const createdPost = await postRepo.create(postData)
    expect(createdPost._id).toBeDefined()

    const retrievedPost = await postRepo.findById(createdPost._id)
    expect(retrievedPost?.title).toBe(postData.title)
  })

  it('updates post scores and recalculates ranking', async () => {
    const post = await postRepo.create({
      title: 'Test',
      categoryId: '507f1f77bcf86cd799439011',
      scores: { taste: 5 }
    })

    await postRepo.updateScores(post._id, { taste: 10 })
    
    const updated = await postRepo.findById(post._id)
    expect(updated?.scores.taste).toBe(10)
    expect(updated?.calculatedScore.totalScore).toBeGreaterThan(5)
  })
})
```

### E2E 테스트 (End-to-End Tests)

#### Playwright 설정
```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
})
```

#### E2E 테스트 예시
```typescript
// e2e/auth.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Authentication Flow', () => {
  test('user can sign up', async ({ page }) => {
    await page.goto('/register')
    
    await page.fill('input[name="username"]', 'testuser')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    
    await page.click('button[type="submit"]')
    
    await expect(page).toHaveURL('/dashboard')
    await expect(page.locator('text=Welcome')).toBeVisible()
  })

  test('user can login', async ({ page }) => {
    await page.goto('/login')
    
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    
    await page.click('button[type="submit"]')
    
    await expect(page).toHaveURL('/dashboard')
  })

  test('shows error for invalid credentials', async ({ page }) => {
    await page.goto('/login')
    
    await page.fill('input[name="email"]', 'wrong@example.com')
    await page.fill('input[name="password"]', 'wrongpassword')
    
    await page.click('button[type="submit"]')
    
    await expect(page.locator('text=Invalid credentials')).toBeVisible()
  })
})
```

```typescript
// e2e/post-creation.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Post Creation', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/login')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    await page.click('button[type="submit"]')
    await page.waitForURL('/dashboard')
  })

  test('creates a new post', async ({ page }) => {
    await page.goto('/posts/new')
    
    // Fill form
    await page.fill('input[name="title"]', 'Test Post Title')
    await page.fill('textarea[name="content"]', 'Test post content')
    await page.selectOption('select[name="categoryId"]', 'restaurant')
    
    // Fill scores
    await page.fill('input[name="scores.taste"]', '9')
    await page.fill('input[name="scores.service"]', '8')
    await page.fill('input[name="scores.atmosphere"]', '7')
    
    // Submit
    await page.click('button[type="submit"]')
    
    // Verify redirect and content
    await expect(page).toHaveURL(/\/posts\/[a-z0-9]+/)
    await expect(page.locator('h1')).toContainText('Test Post Title')
    await expect(page.locator('text=9.0')).toBeVisible() // Score display
  })

  test('validates required fields', async ({ page }) => {
    await page.goto('/posts/new')
    
    await page.click('button[type="submit"]')
    
    await expect(page.locator('text=Title is required')).toBeVisible()
    await expect(page.locator('text=Content is required')).toBeVisible()
  })
})
```

```typescript
// e2e/ranking.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Ranking System', () => {
  test('displays posts in ranking order', async ({ page }) => {
    await page.goto('/categories/restaurant')
    
    // Get all rank badges
    const ranks = await page.locator('[data-rank]').allTextContents()
    
    // Verify they are in ascending order
    for (let i = 0; i < ranks.length - 1; i++) {
      const current = parseInt(ranks[i])
      const next = parseInt(ranks[i + 1])
      expect(current).toBeLessThan(next)
    }
  })

  test('filters by time period', async ({ page }) => {
    await page.goto('/categories/restaurant')
    
    // Click weekly filter
    await page.click('button:has-text("주간")')
    await page.waitForLoadState('networkidle')
    
    // Verify URL updated
    expect(page.url()).toContain('period=week')
    
    // Verify content loaded
    await expect(page.locator('[dev-tools-id="PostCard"]').first()).toBeVisible()
  })

  test('shows post details with scores', async ({ page }) => {
    await page.goto('/categories/restaurant')
    
    // Click first post
    await page.locator('[dev-tools-id="PostCard"]').first().click()
    
    // Verify score details are visible
    await expect(page.locator('text=맛:')).toBeVisible()
    await expect(page.locator('text=서비스:')).toBeVisible()
    await expect(page.locator('text=분위기:')).toBeVisible()
  })
})
```

### 테스트 헬퍼 유틸리티

```typescript
// lib/test-utils/db.ts
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'

let mongoServer: MongoMemoryServer

export async function connectDB() {
  mongoServer = await MongoMemoryServer.create()
  const uri = mongoServer.getUri()
  await mongoose.connect(uri)
}

export async function disconnectDB() {
  await mongoose.disconnect()
  await mongoServer.stop()
}

export async function clearDB() {
  const collections = mongoose.connection.collections
  for (const key in collections) {
    await collections[key].deleteMany({})
  }
}
```

```typescript
// lib/test-utils/fixtures.ts
export const mockUser = {
  _id: '507f1f77bcf86cd799439011',
  username: 'testuser',
  email: 'test@example.com',
  role: 'user',
  profile: {
    displayName: 'Test User',
    avatar: '/avatar.jpg',
  },
}

export const mockCategory = {
  _id: '507f1f77bcf86cd799439012',
  name: '맛집 순위',
  slug: 'restaurant',
  scoringCriteria: [
    { criteriaId: 'taste', name: '맛', weight: 10, maxScore: 10 },
    { criteriaId: 'service', name: '서비스', weight: 7, maxScore: 10 },
  ],
}

export const mockPost = {
  _id: '507f1f77bcf86cd799439013',
  title: 'Test Post',
  content: 'Test Content',
  categoryId: mockCategory._id,
  authorId: mockUser._id,
  scores: { taste: 9, service: 8 },
  calculatedScore: { totalScore: 8.5, rank: 1 },
}
```

### 테스트 구조

```
__tests__/
├── unit/                        # 단위 테스트
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.test.tsx
│   │   │   ├── Card.test.tsx
│   │   │   └── Input.test.tsx
│   │   ├── post/
│   │   └── category/
│   ├── hooks/
│   │   ├── useAuth.test.ts
│   │   └── usePosts.test.ts
│   └── lib/
│       ├── utils/
│       └── validations/
│
├── integration/                 # 통합 테스트
│   ├── api/
│   │   ├── auth.test.ts
│   │   ├── posts.test.ts
│   │   └── categories.test.ts
│   └── db/
│       ├── repositories/
│       └── models/
│
└── e2e/                         # E2E 테스트
    ├── auth.spec.ts
    ├── post-creation.spec.ts
    ├── ranking.spec.ts
    └── admin.spec.ts

lib/
└── test-utils/
    ├── db.ts                    # DB 테스트 헬퍼
    ├── fixtures.ts              # Mock 데이터
    ├── render.tsx               # 커스텀 render
    └── setup.ts                 # 테스트 설정
```

## 10. 미들웨어 (Middleware)

### Next.js Middleware
미들웨어는 요청이 완료되기 전에 실행되는 코드로, 인증, 리다이렉트, 로깅 등에 사용됩니다.

#### 기본 설정
```typescript
// middleware.ts (프로젝트 루트)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // 미들웨어 로직
  return NextResponse.next()
}

// 미들웨어가 실행될 경로 설정
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ]
}
```

#### 인증 미들웨어
```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET 
  })

  const { pathname } = request.nextUrl

  // 인증이 필요한 페이지
  const protectedPaths = ['/dashboard', '/profile', '/posts/new']
  const isProtectedPath = protectedPaths.some(path => pathname.startsWith(path))

  // 로그인하지 않은 사용자가 보호된 페이지 접근 시 리다이렉트
  if (isProtectedPath && !token) {
    const url = new URL('/login', request.url)
    url.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(url)
  }

  // 관리자 페이지 접근 제어
  if (pathname.startsWith('/admin')) {
    if (!token || token.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/posts/new',
    '/admin/:path*'
  ]
}
```

#### Rate Limiting 미들웨어
```typescript
// lib/middleware/rateLimit.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const rateLimit = new Map<string, { count: number; resetTime: number }>()

export function rateLimitMiddleware(request: NextRequest) {
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
  const now = Date.now()
  const limit = 100 // 분당 요청 수
  const windowMs = 60 * 1000 // 1분

  const record = rateLimit.get(ip)

  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + windowMs })
    return null
  }

  if (record.count >= limit) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    )
  }

  record.count++
  return null
}
```

#### 로깅 미들웨어
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const start = Date.now()
  
  console.log({
    method: request.method,
    url: request.url,
    userAgent: request.headers.get('user-agent'),
    timestamp: new Date().toISOString()
  })

  const response = NextResponse.next()

  // 응답 헤더에 처리 시간 추가
  const duration = Date.now() - start
  response.headers.set('x-response-time', `${duration}ms`)

  return response
}
```

#### CORS 미들웨어
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // CORS 헤더 추가
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  // Preflight 요청 처리
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 200, headers: response.headers })
  }

  return response
}
```

### API 미들웨어

API 라우트에서 사용하는 미들웨어 패턴입니다.

#### 인증 미들웨어
```typescript
// lib/middleware/auth.ts
import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function withAuth(
  handler: Function,
  options?: { requiredRole?: string }
) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    const session = await getServerSession(req, res, authOptions)

    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    if (options?.requiredRole && session.user.role !== options.requiredRole) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    // session을 req에 추가
    (req as any).session = session

    return handler(req, res)
  }
}

// 사용 예시
// app/api/posts/route.ts
import { withAuth } from '@/lib/middleware/auth'

export const POST = withAuth(async (req: NextApiRequest, res: NextApiResponse) => {
  const session = (req as any).session
  // 게시물 생성 로직...
})
```

#### 검증 미들웨어
```typescript
// lib/middleware/validation.ts
import { z } from 'zod'
import { NextRequest, NextResponse } from 'next/server'

export function withValidation<T extends z.ZodType>(schema: T) {
  return async (
    handler: (req: NextRequest, validatedData: z.infer<T>) => Promise<NextResponse>
  ) => {
    return async (req: NextRequest) => {
      try {
        const body = await req.json()
        const validatedData = schema.parse(body)
        return handler(req, validatedData)
      } catch (error) {
        if (error instanceof z.ZodError) {
          return NextResponse.json(
            { error: 'Validation failed', details: error.errors },
            { status: 400 }
          )
        }
        return NextResponse.json(
          { error: 'Invalid request' },
          { status: 400 }
        )
      }
    }
  }
}

// 사용 예시
import { withValidation } from '@/lib/middleware/validation'
import { postSchema } from '@/lib/validations/post'

export const POST = withValidation(postSchema)(async (req, validatedData) => {
  // validatedData는 타입 안전
  const post = await createPost(validatedData)
  return NextResponse.json(post)
})
```

#### 에러 핸들링 미들웨어
```typescript
// lib/middleware/errorHandler.ts
import { NextResponse } from 'next/server'

export function withErrorHandler(handler: Function) {
  return async (...args: any[]) => {
    try {
      return await handler(...args)
    } catch (error: any) {
      console.error('API Error:', error)

      // 커스텀 에러 처리
      if (error.name === 'ValidationError') {
        return NextResponse.json(
          { error: error.message },
          { status: 400 }
        )
      }

      if (error.name === 'UnauthorizedError') {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        )
      }

      // 기본 에러
      return NextResponse.json(
        { error: 'Internal Server Error' },
        { status: 500 }
      )
    }
  }
}
```

#### 미들웨어 체이닝
```typescript
// lib/middleware/compose.ts
export function compose(...middlewares: Function[]) {
  return (handler: Function) => {
    return middlewares.reduceRight(
      (next, middleware) => middleware(next),
      handler
    )
  }
}

// 사용 예시
import { compose } from '@/lib/middleware/compose'
import { withAuth } from '@/lib/middleware/auth'
import { withValidation } from '@/lib/middleware/validation'
import { withErrorHandler } from '@/lib/middleware/errorHandler'
import { postSchema } from '@/lib/validations/post'

export const POST = compose(
  withErrorHandler,
  withAuth,
  withValidation(postSchema)
)(async (req, validatedData) => {
  // 모든 미들웨어를 통과한 후 실행
  const post = await createPost(validatedData)
  return NextResponse.json(post)
})
```

### 미들웨어 구조 예시

```
shared/
└── middleware/
    ├── auth.ts              # 인증 미들웨어
    ├── validation.ts        # 검증 미들웨어
    ├── rateLimit.ts         # Rate limiting
    ├── errorHandler.ts      # 에러 핸들링
    ├── logger.ts            # 로깅
    ├── cors.ts              # CORS 설정
    └── compose.ts           # 미들웨어 조합

client/
└── middleware.ts            # Next.js 미들웨어 (라우트 레벨)
```

## 11. 코드 작성 규칙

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

## 12. 개발 워크플로우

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

## 13. 유용한 npm Scripts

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
    "test:coverage": "jest --coverage",
    "test:unit": "jest __tests__/unit",
    "test:integration": "jest __tests__/integration",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed",
    "test:all": "npm run test && npm run test:e2e",
    
    "db:seed": "ts-node scripts/seed-db.ts",
    "db:migrate": "ts-node scripts/migrate-db.ts",
    "check-dev-tools": "grep -r 'dev-tools-id' src/components --include='*.tsx'"
  }
}
```
