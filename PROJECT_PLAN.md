# Ranking Category - 프로젝트 계획서

## 1. 프로젝트 목표

카테고리별로 특정 조건의 점수를 기반으로 순위를 매기는 커뮤니티 게시판 사이트 구축

## 2. 시스템 아키텍처

### 2.1 전체 구조
- **Client Site**: 사용자용 프론트엔드 (Next.js)
- **Admin Site**: 관리자용 프론트엔드 (Next.js)
- **Backend API**: 공통 백엔드 서버 (Next.js API Routes)
- **Database**: MongoDB Atlas

### 2.2 배포 전략
- Vercel을 통한 자동 배포
- Git 브랜치 전략: main (production), develop (staging), feature/* (개발)

## 3. 데이터베이스 설계

### 3.1 주요 컬렉션

#### Users (사용자)
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  role: String, // 'user', 'admin'
  profile: {
    displayName: String,
    avatar: String,
    bio: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Categories (카테고리)
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  description: String,
  scoringCriteria: [{
    name: String,
    weight: Number,
    description: String
  }],
  icon: String,
  order: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Posts (게시물)
```javascript
{
  _id: ObjectId,
  categoryId: ObjectId,
  authorId: ObjectId,
  title: String,
  content: String,
  images: [String],
  scores: {
    criteria1: Number,
    criteria2: Number,
    // 카테고리별 점수 기준에 따라 동적
  },
  totalScore: Number,
  rank: Number,
  views: Number,
  likes: Number,
  status: String, // 'draft', 'published', 'hidden'
  createdAt: Date,
  updatedAt: Date
}
```

#### Comments (댓글)
```javascript
{
  _id: ObjectId,
  postId: ObjectId,
  authorId: ObjectId,
  content: String,
  parentCommentId: ObjectId, // 대댓글용
  likes: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 4. 주요 기능 명세

### 4.1 사용자 사이트 (Client)

#### 홈페이지
- [ ] 전체 카테고리 목록 표시
- [ ] 각 카테고리별 TOP 게시물 미리보기
- [ ] 최근 게시물 리스트

#### 카테고리 페이지
- [ ] 카테고리별 게시물 목록 (순위순)
- [ ] 필터링 (기간별, 점수별)
- [ ] 정렬 (최신순, 인기순, 점수순)
- [ ] 페이지네이션

#### 게시물 상세 페이지
- [ ] 게시물 내용 표시
- [ ] 점수 상세 내역
- [ ] 현재 순위 표시
- [ ] 댓글 시스템
- [ ] 좋아요 기능

#### 게시물 작성/수정
- [ ] 제목, 내용 입력
- [ ] 이미지 업로드
- [ ] 카테고리 선택
- [ ] 점수 기준별 자가 평가

#### 사용자 기능
- [ ] 회원가입 / 로그인
- [ ] 프로필 관리
- [ ] 내가 쓴 게시물 관리
- [ ] 북마크 기능

### 4.2 관리자 사이트 (Admin)

#### 대시보드
- [ ] 전체 통계 (사용자 수, 게시물 수, 카테고리 수)
- [ ] 최근 활동 로그
- [ ] 인기 게시물 TOP 10
- [ ] 트래픽 차트

#### 카테고리 관리
- [ ] 카테고리 생성/수정/삭제
- [ ] 점수 기준 설정
- [ ] 카테고리 순서 변경
- [ ] 활성화/비활성화

#### 게시물 관리
- [ ] 전체 게시물 목록
- [ ] 게시물 검색/필터링
- [ ] 게시물 숨김/삭제
- [ ] 점수 수정 (관리자 권한)

#### 사용자 관리
- [ ] 사용자 목록
- [ ] 사용자 권한 변경
- [ ] 사용자 활동 내역
- [ ] 사용자 차단/해제

#### 시스템 설정
- [ ] 사이트 기본 설정
- [ ] 권한 설정
- [ ] 알림 설정

### 4.3 백엔드 API

#### 인증 API
- [ ] POST /api/auth/register - 회원가입
- [ ] POST /api/auth/login - 로그인
- [ ] POST /api/auth/logout - 로그아웃
- [ ] GET /api/auth/me - 현재 사용자 정보

#### 카테고리 API
- [ ] GET /api/categories - 카테고리 목록
- [ ] GET /api/categories/:id - 카테고리 상세
- [ ] POST /api/categories - 카테고리 생성 (관리자)
- [ ] PUT /api/categories/:id - 카테고리 수정 (관리자)
- [ ] DELETE /api/categories/:id - 카테고리 삭제 (관리자)

#### 게시물 API
- [ ] GET /api/posts - 게시물 목록
- [ ] GET /api/posts/:id - 게시물 상세
- [ ] POST /api/posts - 게시물 작성
- [ ] PUT /api/posts/:id - 게시물 수정
- [ ] DELETE /api/posts/:id - 게시물 삭제
- [ ] POST /api/posts/:id/like - 좋아요
- [ ] GET /api/posts/rankings - 순위별 게시물

#### 댓글 API
- [ ] GET /api/posts/:id/comments - 댓글 목록
- [ ] POST /api/posts/:id/comments - 댓글 작성
- [ ] PUT /api/comments/:id - 댓글 수정
- [ ] DELETE /api/comments/:id - 댓글 삭제

#### 관리자 API
- [ ] GET /api/admin/stats - 통계 데이터
- [ ] GET /api/admin/users - 사용자 관리
- [ ] PUT /api/admin/users/:id - 사용자 권한 변경
- [ ] GET /api/admin/logs - 활동 로그

## 5. 순위 계산 로직

### 5.1 점수 계산 방식
```javascript
totalScore = Σ(criteria_score × weight) / Σ(weight)
```

### 5.2 순위 갱신
- 새 게시물 작성 시
- 게시물 수정 시
- 관리자가 점수 기준 변경 시
- 배치 작업으로 주기적 재계산

### 5.3 순위 표시
- 카테고리별 독립적인 순위
- 기간별 필터 (전체, 월간, 주간)
- 동점자 처리: 최근 게시물 우선

## 6. 개발 단계

### Phase 1: 기본 구조 설정 (1주)
- [ ] 프로젝트 초기 설정 (Next.js, TypeScript)
- [ ] MongoDB 연결 설정
- [ ] Git 레포지토리 설정
- [ ] 기본 폴더 구조 생성

### Phase 2: 인증 시스템 (1주)
- [ ] 회원가입/로그인 기능
- [ ] JWT 토큰 기반 인증
- [ ] 사용자 프로필 관리

### Phase 3: 카테고리 & 게시물 (2주)
- [ ] 카테고리 CRUD
- [ ] 게시물 CRUD
- [ ] 이미지 업로드
- [ ] 점수 계산 로직

### Phase 4: 순위 시스템 (1주)
- [ ] 순위 계산 알고리즘
- [ ] 순위 표시 UI
- [ ] 필터링 & 정렬

### Phase 5: 댓글 & 상호작용 (1주)
- [ ] 댓글 시스템
- [ ] 좋아요 기능
- [ ] 알림 시스템 (선택)

### Phase 6: 관리자 사이트 (2주)
- [ ] 관리자 대시보드
- [ ] 카테고리 관리
- [ ] 게시물 관리
- [ ] 사용자 관리

### Phase 7: 최적화 & 배포 (1주)
- [ ] 성능 최적화
- [ ] SEO 최적화
- [ ] Vercel 배포 설정
- [ ] 모니터링 설정

## 7. 기술적 고려사항

### 7.1 성능 최적화
- Next.js ISR (Incremental Static Regeneration) 활용
- 순위 데이터 캐싱 (Redis 고려)
- 이미지 최적화 (next/image)
- 무한 스크롤 또는 페이지네이션

### 7.2 보안
- 입력 데이터 검증 (Joi, Zod)
- XSS 방지
- CSRF 토큰
- Rate limiting

### 7.3 확장성
- 마이크로서비스 구조 고려
- CDN 활용 (이미지, 정적 파일)
- 데이터베이스 인덱싱
- 로드 밸런싱 (필요시)

## 8. 테스트 계획

- [ ] 단위 테스트 (Jest)
- [ ] API 테스트 (Supertest)
- [ ] E2E 테스트 (Playwright 또는 Cypress)
- [ ] 성능 테스트

## 9. 문서화

- [ ] API 문서 (Swagger/OpenAPI)
- [ ] 사용자 가이드
- [ ] 관리자 매뉴얼
- [ ] 개발자 문서

## 10. 향후 확장 기능

- [ ] 모바일 앱 (React Native)
- [ ] 실시간 채팅
- [ ] 푸시 알림
- [ ] 소셜 로그인 (Google, Facebook, Kakao)
- [ ] 다국어 지원
- [ ] 테마 커스터마이징
- [ ] API 공개 (외부 개발자용)
