# Rangking Admin Dashboard

랭킹 카테고리 관리자 대시보드

## 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env.local` 파일은 이미 설정되어 있습니다:
- MongoDB URI: `mongodb://localhost:27017/rangking-category`
- Port: `3001`

### 3. 개발 서버 실행
```bash
npm run dev
```

서버가 http://localhost:3001 에서 실행됩니다.

### 4. 빌드 및 프로덕션
```bash
npm run build
npm start
```

## 주요 기능

### 대시보드 개요
- 사용자, 게시글, 댓글, 카테고리 통계
- 최근 가입 사용자 목록

### 사용자 관리
- 전체 사용자 목록 조회
- 사용자 활성화/비활성화 기능

## API 엔드포인트

### GET /api/admin/stats
관리자 통계 정보 조회
- 총 사용자 수 및 활성 사용자 수
- 총 게시글 수 및 게시된 게시글 수
- 총 댓글 수
- 총 카테고리 수
- 최근 가입 사용자 (5명)

### GET /api/admin/users
사용자 목록 조회
- Query Parameters:
  - `page` (default: 1)
  - `limit` (default: 50)

### PATCH /api/admin/users
사용자 정보 수정
- Body:
  - `userId`: 사용자 ID (required)
  - `isActive`: 활성화 상태 (optional)

## 기술 스택

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose)
- **Styling**: Tailwind CSS
- **Date Formatting**: date-fns

## 폴더 구조

```
admin/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── admin/
│   │   │       ├── stats/route.ts
│   │   │       └── users/route.ts
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       ├── db/
│       │   └── mongoose.ts
│       └── models/
│           ├── User.ts
│           ├── Post.ts
│           ├── Comment.ts
│           ├── Category.ts
│           └── ...
├── .env.local
├── next.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 개발 노트

- Admin 앱은 Client 앱과 완전히 분리되어 있습니다.
- 동일한 MongoDB 데이터베이스를 사용합니다.
- Mongoose models는 Client에서 복사되었습니다.
- Port 3001에서 실행됩니다 (Client는 3000).

## 보안

⚠️ **중요**: 프로덕션 환경에서는 반드시 다음을 구현하세요:
1. NextAuth 또는 다른 인증 시스템 통합
2. 관리자 역할 권한 검증
3. HTTPS 사용
4. 환경 변수 보안
5. CORS 설정

## 향후 개선사항

- [ ] NextAuth 통합 (관리자 인증)
- [ ] 게시글 관리 기능
- [ ] 댓글 관리 및 모더레이션
- [ ] 카테고리 관리
- [ ] 대시보드 차트 및 그래프 추가
- [ ] 사용자 역할 관리 (admin, moderator)
- [ ] 로그 및 활동 기록
