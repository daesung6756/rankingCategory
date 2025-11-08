# UI/UX 디자인 가이드

## 1. 디자인 시스템

### 색상 팔레트

#### 기본 배경색
```css
/* 모든 기본 UI 요소는 흰색 배경 사용 */
--bg-base: #ffffff;
--bg-card: #ffffff;
--bg-input: #ffffff;
--bg-button: #ffffff;
```

#### Primary Colors (메인 색상)
```css
--primary-50: #f0f9ff;
--primary-100: #e0f2fe;
--primary-200: #bae6fd;
--primary-300: #7dd3fc;
--primary-400: #38bdf8;
--primary-500: #0ea5e9;  /* 메인 */
--primary-600: #0284c7;
--primary-700: #0369a1;
--primary-800: #075985;
--primary-900: #0c4a6e;
```

#### Secondary Colors (보조 색상)
```css
--secondary-500: #8b5cf6;  /* 보라 */
--accent-500: #f59e0b;      /* 주황 */
--success-500: #10b981;     /* 초록 */
--warning-500: #f59e0b;     /* 노랑 */
--error-500: #ef4444;       /* 빨강 */
```

#### Neutral Colors (중립 색상)
```css
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
```

### 타이포그래피

```css
/* Font Family */
--font-sans: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
--font-mono: 'JetBrains Mono', Menlo, Monaco, Consolas, monospace;

/* Font Sizes */
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */
--text-5xl: 3rem;       /* 48px */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### 간격 (Spacing)
```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
```

### 그림자 (Shadows)
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
```

### 테두리 (Border Radius)
```css
--radius-sm: 0.25rem;   /* 4px */
--radius: 0.5rem;       /* 8px */
--radius-md: 0.75rem;   /* 12px */
--radius-lg: 1rem;      /* 16px */
--radius-full: 9999px;
```

---

## 2. 레이아웃 구조

### 사용자 사이트 (Client)

#### Header (헤더)
```
┌─────────────────────────────────────────────────┐
│ [Logo] Category1 Category2 ... [Search] [User] │
└─────────────────────────────────────────────────┘
```

**구성 요소:**
- 로고 (홈으로 이동)
- 카테고리 네비게이션 (드롭다운)
- 검색 바
- 사용자 메뉴 (로그인/프로필)

#### 홈페이지 레이아웃
```
┌───────────────────────────────────────┐
│            Hero Section               │
│      "Ranking Category 소개"          │
└───────────────────────────────────────┘
┌───────────────────────────────────────┐
│          카테고리 그리드              │
│  [카테고리1] [카테고리2] [카테고리3]  │
│  [카테고리4] [카테고리5] [카테고리6]  │
└───────────────────────────────────────┘
┌───────────────────────────────────────┐
│          인기 게시물 TOP 10           │
│  1. [게시물 카드]                     │
│  2. [게시물 카드]                     │
│  ...                                  │
└───────────────────────────────────────┘
┌───────────────────────────────────────┐
│          최근 게시물                  │
│  [게시물 카드] [게시물 카드]          │
└───────────────────────────────────────┘
```

#### 카테고리 페이지 레이아웃
```
┌─────────────────────────────────────────────┐
│ [카테고리 헤더: 아이콘 + 이름 + 설명]      │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│ [필터] 기간: 전체/월간/주간 | 정렬: 순위순  │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│ Sidebar    │    게시물 목록                 │
│ (필터)     │  ┌─────────────────────────┐  │
│            │  │ 1위 [게시물 카드]       │  │
│ □ 기간     │  │ 점수: 9.8 ⭐️           │  │
│ □ 태그     │  └─────────────────────────┘  │
│ □ 점수     │  ┌─────────────────────────┐  │
│            │  │ 2위 [게시물 카드]       │  │
│            │  │ 점수: 9.5 ⭐️           │  │
│            │  └─────────────────────────┘  │
│            │  ...                           │
└────────────┴────────────────────────────────┘
```

#### 게시물 상세 페이지
```
┌─────────────────────────────────────────────┐
│ [순위 배지] 1위 | 점수: 9.8 ⭐️             │
│ [제목]                                      │
│ [작성자] [작성일] [조회수] [좋아요]         │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│          점수 상세 (레이더 차트)            │
│  맛: 10/10   서비스: 9/10   분위기: 8/10   │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│          게시물 내용                        │
│  [이미지 갤러리]                            │
│  본문 내용...                               │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│ [좋아요 버튼] [북마크 버튼] [공유 버튼]    │
└─────────────────────────────────────────────┘
┌─────────────────────────────────────────────┐
│          댓글 (15개)                        │
│  [댓글 1]                                   │
│    └─ [대댓글]                              │
│  [댓글 2]                                   │
└─────────────────────────────────────────────┘
```

### 관리자 사이트 (Admin)

#### Dashboard 레이아웃
```
┌─────────┬───────────────────────────────────┐
│  Sidebar│        대시보드                   │
│         │  ┌────────┬────────┬────────┐    │
│ 📊 대시보드 │  사용자  │ 게시물 │카테고리│    │
│ 📁 카테고리 │  1,523   │  456   │   8    │    │
│ 📝 게시물  │  └────────┴────────┴────────┘    │
│ 👥 사용자  │  [통계 차트]                    │
│ ⚙️ 설정   │                                 │
│         │  [최근 활동]                     │
│         │  [인기 게시물]                   │
└─────────┴───────────────────────────────────┘
```

---

## 3. 컴포넌트 개발 규칙

### dev-tools-id 속성 규칙

모든 컴포넌트의 **최상위 태그**에 `dev-tools-id` 속성을 추가합니다.

#### 목적
- 개발자 도구를 통해 페이지별 사용 컴포넌트 현황 파악
- 컴포넌트 디버깅 및 추적 용이
- 성능 분석 시 컴포넌트 식별

#### 작성 예시

```tsx
// ✅ 올바른 예시
export default function PostCard({ post }: PostCardProps) {
  return (
    <article dev-tools-id="PostCard" className="post-card">
      {/* 컨텐츠 */}
    </article>
  )
}

// ✅ 레이아웃 컴포넌트
export default function MainLayout({ children }: LayoutProps) {
  return (
    <div dev-tools-id="MainLayout" className="main-layout">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

// ❌ 잘못된 예시 - dev-tools-id 누락
export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      {/* 컨텐츠 */}
    </article>
  )
}
```

#### 개발자 도구 활용
```javascript
// 브라우저 콘솔에서 현재 페이지의 모든 컴포넌트 확인
document.querySelectorAll('[dev-tools-id]').forEach(el => {
  console.log(el.getAttribute('dev-tools-id'))
})
```

### 레이아웃 컴포넌트 사용 규칙

페이지 제작 시 `components/layout/` 폴더의 레이아웃 컴포넌트를 **반드시** 사용합니다.

```tsx
// components/layout/ 구조
layout/
├── MainLayout.tsx       # 사용자 사이트 메인 레이아웃
├── AdminLayout.tsx      # 관리자 사이트 레이아웃
├── Header.tsx           # 공통 헤더
├── Footer.tsx           # 공통 푸터
└── Sidebar.tsx          # 사이드바
```

```tsx
// 페이지에서 레이아웃 사용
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

### 기본 UI 요소 스타일 규칙

**모든 기본 UI 컴포넌트는 흰색 배경(`#ffffff`)을 사용합니다.**

```tsx
// components/ui/Card.tsx
export default function Card({ children, className }: CardProps) {
  return (
    <div 
      dev-tools-id="Card"
      className={cn(
        "bg-white rounded-lg shadow-md p-4",  // 흰색 배경
        className
      )}
    >
      {children}
    </div>
  )
}

// components/ui/Button.tsx
export default function Button({ children, variant }: ButtonProps) {
  return (
    <button
      dev-tools-id="Button"
      className={cn(
        "bg-white border rounded-lg px-4 py-2",  // 흰색 배경
        variant === 'primary' && "border-primary-500 text-primary-500",
        variant === 'secondary' && "border-gray-300 text-gray-700"
      )}
    >
      {children}
    </button>
  )
}

// components/ui/Input.tsx
export default function Input(props: InputProps) {
  return (
    <input
      dev-tools-id="Input"
      className="bg-white border border-gray-300 rounded-lg px-3 py-2"  // 흰색 배경
      {...props}
    />
  )
}
```

## 4. 주요 컴포넌트 디자인

### 게시물 카드 (Post Card)

#### 리스트 뷰
```tsx
// components/post/PostCard.tsx
export default function PostCard({ post }: PostCardProps) {
  return (
    <article dev-tools-id="PostCard" className="bg-white rounded-lg shadow-md p-4">
      {/* 컨텐츠 */}
    </article>
  )
}
```

```
┌────────────────────────────────────────────┐ ← 흰색 배경
│ [순위 배지] [썸네일]  [제목]               │
│    1위         🖼️      맛집 추천           │
│   점수: 9.8           [작성자] [날짜]      │
│                       [카테고리 태그]      │
│                       👁️ 152  ❤️ 45  💬 12 │
└────────────────────────────────────────────┘
```

#### 그리드 뷰
```
┌──────────────────┐ ← 흰색 배경
│   [썸네일 이미지]  │
│                  │
├──────────────────┤
│ [순위] 1위       │
│ [제목]           │
│ ⭐️ 9.8          │
│ 👁️ 152  ❤️ 45   │
└──────────────────┘
```

### 순위 배지

```
1위  ← 금색 배경
2위  ← 은색 배경
3위  ← 동색 배경
4-10위 ← 회색 배경
```

### 점수 표시

#### 레이더 차트
```
        맛 (10)
          /\
         /  \
        /    \
   서비스    분위기
    (9)      (8)
```

#### 바 차트
```
맛:       ██████████ 10
서비스:   █████████  9
분위기:   ████████   8
```

### 카테고리 카드

```tsx
// components/category/CategoryCard.tsx
export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div dev-tools-id="CategoryCard" className="bg-white rounded-lg shadow-md p-6">
      {/* 컨텐츠 */}
    </div>
  )
}
```

```
┌──────────────────┐ ← 흰색 배경
│      [아이콘]     │
│       🍽️         │
│                  │
│    맛집 순위      │
│                  │
│   게시물 42개     │
└──────────────────┘
```

### 버튼 스타일

```tsx
// components/ui/Button.tsx
export default function Button({ children, variant = 'primary' }: ButtonProps) {
  return (
    <button
      dev-tools-id="Button"
      className={cn(
        "bg-white rounded-lg px-4 py-2 transition-all duration-200",  // 흰색 배경
        variant === 'primary' && "border-2 border-primary-500 text-primary-500 hover:bg-primary-50",
        variant === 'secondary' && "border border-gray-300 text-gray-700 hover:bg-gray-50",
        variant === 'ghost' && "border-none text-gray-700 hover:bg-gray-50"
      )}
    >
      {children}
    </button>
  )
}
```

```css
/* Primary Button - 흰색 배경 + 색상 테두리 */
.btn-primary {
  background: #ffffff;  /* 흰색 배경 */
  color: var(--primary-500);
  border: 2px solid var(--primary-500);
  padding: 0.5rem 1rem;
  border-radius: var(--radius);
  transition: all 0.2s;
}

.btn-primary:hover {
  background: var(--primary-50);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

/* Secondary Button */
.btn-secondary {
  background: #ffffff;  /* 흰색 배경 */
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
}

/* Ghost Button */
.btn-ghost {
  background: #ffffff;  /* 흰색 배경 */
  color: var(--gray-700);
  border: none;
}
```

### 입력 필드

```tsx
// components/ui/Input.tsx
export default function Input({ className, ...props }: InputProps) {
  return (
    <input
      dev-tools-id="Input"
      className={cn(
        "bg-white border border-gray-300 rounded-lg px-3 py-2",  // 흰색 배경
        "focus:border-primary-500 focus:ring-2 focus:ring-primary-100",
        "transition-all duration-200",
        className
      )}
      {...props}
    />
  )
}
```

```css
.input {
  background: #ffffff;  /* 흰색 배경 */
  border: 1px solid var(--gray-300);
  border-radius: var(--radius);
  padding: 0.5rem 0.75rem;
  font-size: var(--text-base);
  transition: all 0.2s;
}

.input:focus {
  background: #ffffff;  /* 포커스 시에도 흰색 유지 */
  border-color: var(--primary-500);
  outline: none;
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
}
```

---

## 4. 반응형 디자인

### Breakpoints
```css
/* Mobile First */
--mobile: 640px;       /* 기본 */
--tablet: 768px;     /* md */
--desktop: 1024px;   /* lg */
--wide: 1280px;      /* xl */
```

### 레이아웃 변화

#### Desktop (1024px+)
- 사이드바 표시
- 3-4컬럼 그리드
- 넓은 컨텐츠 영역

#### Tablet (768px - 1023px)
- 접을 수 있는 사이드바
- 2-3컬럼 그리드
- 중간 크기 컨텐츠

#### Mobile (~767px)
- 햄버거 메뉴
- 1컬럼 리스트
- 풀 너비 컨텐츠
- 하단 네비게이션 바

---

## 5. 애니메이션 & 인터랙션

### 페이지 전환
```css
.page-transition {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 호버 효과
- 카드: 약간 위로 이동 + 그림자 강화
- 버튼: 색상 진하게 + 살짝 확대
- 링크: 밑줄 표시

### 로딩 상태
- Skeleton Screen (게시물 카드)
- Spinner (버튼, 페이지 전환)
- Progress Bar (파일 업로드)

---

## 6. 아이콘 시스템

### 추천: Lucide React
```bash
npm install lucide-react
```

#### 주요 아이콘
- 🏠 Home
- 📁 Category
- 📝 Post
- 💬 Comment
- ❤️ Like
- 🔖 Bookmark
- ⭐️ Star (점수)
- 🔍 Search
- 👤 User
- ⚙️ Settings
- 📊 Chart
- 🏆 Trophy (순위)

---

## 7. 다크 모드

### 색상 변수 (Dark Theme)
```css
[data-theme="dark"] {
  --bg-primary: #111827;
  --bg-secondary: #1f2937;
  --text-primary: #f9fafb;
  --text-secondary: #9ca3af;
  --border: #374151;
}
```

### 토글 구현
```tsx
const [theme, setTheme] = useState<'light' | 'dark'>('light')

const toggleTheme = () => {
  setTheme(prev => prev === 'light' ? 'dark' : 'light')
  document.documentElement.setAttribute('data-theme', theme)
}
```

---

## 8. 접근성 (Accessibility)

### WCAG 2.1 준수
- 색상 대비 비율: 최소 4.5:1
- 키보드 네비게이션 지원
- ARIA 레이블 사용
- 포커스 표시 명확히

### 예시
```tsx
<button
  aria-label="게시물 좋아요"
  aria-pressed={isLiked}
  onClick={handleLike}
>
  <Heart fill={isLiked ? 'red' : 'none'} />
</button>
```

---

## 9. 성능 최적화

### 이미지 최적화
```tsx
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="설명"
  width={400}
  height={300}
  loading="lazy"
  placeholder="blur"
/>
```

### Code Splitting
```tsx
import dynamic from 'next/dynamic'

const RichEditor = dynamic(() => import('./RichEditor'), {
  ssr: false,
  loading: () => <LoadingSkeleton />
})
```

---

## 10. 개발 체크리스트

### 컴포넌트 작성 시
- [ ] `dev-tools-id` 속성을 최상위 태그에 추가
- [ ] 컴포넌트 파일명과 `dev-tools-id` 값 일치
- [ ] 기본 UI 요소는 흰색 배경 사용
- [ ] 페이지는 레이아웃 컴포넌트 사용
- [ ] TypeScript 타입은 `types/` 폴더에서 import

### 타입 정의 시
- [ ] 타입은 `types/` 폴더에 정의
- [ ] 모델 타입은 `types/models/`에 위치
- [ ] API 타입은 `types/api/`에 위치
- [ ] export 키워드 사용

### 레이아웃 사용 시
- [ ] `components/layout/`의 컴포넌트 사용
- [ ] 중복 레이아웃 코드 제거
- [ ] 일관된 레이아웃 구조 유지

### 디자인 일관성
- [ ] 색상 팔레트 통일
- [ ] 타이포그래피 일관성
- [ ] 간격 시스템 적용
- [ ] 버튼 스타일 통일
- [ ] 모든 UI 요소 흰색 배경

### 사용성
- [ ] 명확한 네비게이션
- [ ] 직관적인 인터랙션
- [ ] 로딩 상태 표시
- [ ] 에러 메시지 명확

### 반응형
- [ ] 모바일 최적화
- [ ] 터치 타겟 크기 (최소 44x44px)
- [ ] 세로/가로 모드 대응

### 접근성
- [ ] 키보드 네비게이션
- [ ] 스크린 리더 지원
- [ ] 색상 대비 확인
- [ ] Alt 텍스트 추가

### 성능
- [ ] 이미지 최적화
- [ ] 코드 스플리팅
- [ ] 지연 로딩
- [ ] 캐싱 전략
