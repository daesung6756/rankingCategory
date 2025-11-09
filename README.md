# Ranking Category

커뮤니티 게시판 사이트 - 카테고리별 조건 기반 순위 시스템

## 프로젝트 개요

각 카테고리에서 특정 조건의 점수로 순위를 매겨 보여주는 커뮤니티 게시판 사이트입니다.

## 기술 스택

### Frontend
- **Framework**: Next.js 16 (React 기반)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query v5

### Backend
- **Framework**: Next.js API Routes
- **Database**: MongoDB
- **ORM/ODM**: Mongoose
- **Authentication**: NextAuth v5

### DevOps
- **Version Control**: Git
- **Development**: localhost
- **Database**: MongoDB (Local)

## 프로젝트 구조

```
rangking-category/
├── client/              # 클라이언트 앱 (포트 3000)
│   ├── src/
│   │   ├── app/         # Next.js App Router
│   │   ├── components/  # React 컴포넌트
│   │   ├── lib/         # 유틸리티 및 모델
│   │   └── types/       # TypeScript 타입 정의
│   └── package.json
│
├── admin/               # 관리자 앱 (포트 3001)
│   ├── src/
│   │   ├── app/         # Admin 페이지 및 API
│   │   └── lib/         # DB 연결 및 모델
│   └── package.json
│
├── shared/              # 공유 코드
│   ├── types/           # 공통 TypeScript 타입
│   └── lib/             # 공통 유틸리티
│
└── scripts/             # 유틸리티 스크립트
    ├── seed.ts          # 데이터베이스 시드
    └── clear-seed.ts    # 데이터베이스 초기화
```

## 시작하기

### 사전 요구사항
- Node.js 18+
- MongoDB (로컬 또는 MongoDB Atlas)

### 1. Client 앱 실행

```bash
cd client
npm install
npm run dev
```

Client 앱이 http://localhost:3000 에서 실행됩니다.

### 2. Admin 앱 실행

```bash
cd admin
npm install
npm run dev
```

Admin 앱이 http://localhost:3001 에서 실행됩니다.

### 3. 데이터베이스 시드

```bash
cd client
npm run seed
```

테스트 데이터가 MongoDB에 추가됩니다.

### 4. 데이터베이스 초기화 (선택사항)

```bash
cd client
npm run clear-seed          # 인터랙티브 모드
npm run clear-seed -- --force  # 강제 모드
```

## 주요 기능

### 사용자 사이트 (Client - Port 3000)
- ✅ 카테고리별 게시물 조회
- ✅ 순위 시스템 (점수 기반)
- ✅ 무한 스크롤 게시물 목록
- ✅ 게시물 작성/수정/삭제
- ✅ 댓글 시스템
- ✅ 좋아요 및 북마크
- ✅ 사용자 프로필
- ✅ NextAuth 인증

### 관리자 사이트 (Admin - Port 3001)
- ✅ 대시보드 통계
- ✅ 사용자 관리 (활성화/비활성화)
- ⏳ 카테고리 관리 (예정)
- ⏳ 게시물 관리 (예정)
- ⏳ 댓글 모더레이션 (예정)

## 시작하기

상세한 설정 방법은 각 폴더의 README.md를 참조하세요.

- [클라이언트 설정](./client/README.md)
- [어드민 설정](./admin/README.md)
- [백엔드 설정](./backend/README.md)

## 개발 로드맵

개발 계획 및 진행 상황은 [PROJECT_PLAN.md](./PROJECT_PLAN.md)를 참조하세요.

## 라이선스

MIT
