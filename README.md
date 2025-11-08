# Ranking Category

커뮤니티 게시판 사이트 - 카테고리별 조건 기반 순위 시스템

## 프로젝트 개요

각 카테고리에서 특정 조건의 점수로 순위를 매겨 보여주는 커뮤니티 게시판 사이트입니다.

## 기술 스택

### Frontend
- **Framework**: Next.js (React 기반)
- **Language**: TypeScript
- **Deployment**: Vercel

### Backend
- **Framework**: Next.js API Routes
- **Database**: MongoDB
- **ORM/ODM**: Mongoose

### DevOps
- **Version Control**: Git
- **Hosting**: Vercel
- **Database Hosting**: MongoDB Atlas

## 프로젝트 구조

```
rangking-category/
├── client/              # 클라이언트 사이트 (사용자용)
├── admin/               # 어드민 사이트 (관리자용)
├── backend/             # 백엔드 API (공통)
└── shared/              # 공유 타입 및 유틸리티
```

## 주요 기능

### 사용자 사이트 (Client)
- 카테고리별 게시물 조회
- 순위 시스템 (점수 기반)
- 게시물 작성/수정/삭제
- 댓글 시스템
- 사용자 인증

### 관리자 사이트 (Admin)
- 카테고리 관리
- 게시물 관리
- 사용자 관리
- 점수 기준 설정
- 통계 대시보드

## 시작하기

상세한 설정 방법은 각 폴더의 README.md를 참조하세요.

- [클라이언트 설정](./client/README.md)
- [어드민 설정](./admin/README.md)
- [백엔드 설정](./backend/README.md)

## 개발 로드맵

개발 계획 및 진행 상황은 [PROJECT_PLAN.md](./PROJECT_PLAN.md)를 참조하세요.

## 라이선스

MIT
