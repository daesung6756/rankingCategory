# 테스트 가이드

## 🚀 시작하기

### 1. MongoDB 연결 확인
`.env.local` 파일에 MongoDB URI가 설정되어 있는지 확인하세요:
```bash
MONGODB_URI=mongodb://localhost:27017/ranking-category
```

### 2. 더미 데이터 생성
```bash
npm run seed
```

이 명령어는 다음을 생성합니다:
- ✅ 사용자 4명
- ✅ 카테고리 4개 (맛집, 영화, 여행지, 책)
- ✅ 게시물 29개

### 3. 개발 서버 실행
```bash
npm run dev
```

서버가 `http://localhost:3000`에서 실행됩니다.

---

## 👤 테스트 계정

### 관리자 계정
- **사용자명**: `admin`
- **이메일**: `admin@example.com`
- **비밀번호**: `admin123`

### 일반 사용자 계정

#### 사용자 1
- **사용자명**: `user1`
- **이메일**: `user1@example.com`
- **비밀번호**: `user1234`
- **프로필**: 김철수 (맛집 탐방을 좋아합니다)

#### 사용자 2
- **사용자명**: `user2`
- **이메일**: `user2@example.com`
- **비밀번호**: `user1234`
- **프로필**: 이영희 (영화 마니아입니다)

#### 사용자 3
- **사용자명**: `user3`
- **이메일**: `user3@example.com`
- **비밀번호**: `user1234`
- **프로필**: 박민수 (여행을 사랑하는 백패커입니다)

---

## 📝 테스트 시나리오

### 1. 홈페이지 확인
- [ ] 인기 카테고리 6개 표시
- [ ] 최신 게시물 5개 표시
- [ ] TOP 랭킹 3개 표시
- [ ] 로딩 상태 표시
- [ ] React Query DevTools 확인

### 2. 회원가입 및 로그인
- [ ] `/auth/signup` - 새 계정 생성
- [ ] `/auth/signin` - 테스트 계정으로 로그인
- [ ] 세션 유지 확인
- [ ] 로그아웃 기능

### 3. 카테고리 페이지
- [ ] `/categories` - 모든 카테고리 목록
- [ ] 카테고리 클릭 → 상세 페이지 이동
- [ ] 게시물 수 표시
- [ ] 빈 상태 처리

### 4. 카테고리 상세 페이지
- [ ] `/categories/[id]` - 카테고리 정보 표시
- [ ] 평가 기준 표시
- [ ] 게시물 목록 (그리드)
- [ ] 정렬 (점수순/최신순)
- [ ] 페이지네이션

### 5. 게시물 작성
- [ ] `/posts/new` - 로그인 필요 (리다이렉트)
- [ ] 카테고리 선택
- [ ] 평가 점수 입력 (동적 폼)
- [ ] 제목, 내용, 태그 입력
- [ ] 게시물 생성 성공 → 상세 페이지 이동

### 6. 게시물 상세 페이지
- [ ] `/posts/[id]` - 게시물 내용 표시
- [ ] 점수 카드 (각 평가 기준별)
- [ ] 총점 및 순위 표시
- [ ] 작성자 정보
- [ ] 조회수, 좋아요 통계
- [ ] 본인 게시물일 경우 수정/삭제 버튼

### 7. 랭킹 페이지
- [ ] `/ranking` - TOP 3 스포트라이트
- [ ] 카테고리 필터
- [ ] 전체 랭킹 리스트
- [ ] 순위별 뱃지 (🥇🥈🥉)
- [ ] 페이지네이션

### 8. 마이페이지
- [ ] `/profile` - 로그인 필요
- [ ] 프로필 정보 표시
- [ ] 통계 (게시물, 조회수, 좋아요)
- [ ] 내 게시물 목록
- [ ] 프로필 편집 기능

---

## 🔍 API 엔드포인트 테스트

### Categories API
```bash
# 카테고리 목록
GET http://localhost:3000/api/categories?limit=10&isActive=true

# 카테고리 상세
GET http://localhost:3000/api/categories/[id]
```

### Posts API
```bash
# 게시물 목록
GET http://localhost:3000/api/posts?limit=10&status=published

# 카테고리별 게시물
GET http://localhost:3000/api/posts?category=[categoryId]

# 게시물 상세
GET http://localhost:3000/api/posts/[id]

# 게시물 생성 (인증 필요)
POST http://localhost:3000/api/posts
```

### Ranking API
```bash
# 랭킹 목록
GET http://localhost:3000/api/ranking?page=1&limit=50

# 카테고리별 랭킹
GET http://localhost:3000/api/ranking?category=[categoryId]
```

### Auth API
```bash
# 회원가입
POST http://localhost:3000/api/auth/signup

# 현재 사용자
GET http://localhost:3000/api/auth/me
```

---

## 🐛 알려진 이슈

### MongoDB 연결
- MongoDB가 로컬에서 실행 중이어야 합니다
- 포트: 27017
- 데이터베이스: ranking-category

### 환경 변수
- `.env.local` 파일이 필요합니다
- `NEXTAUTH_SECRET`과 `MONGODB_URI`는 필수입니다

---

## 📊 데이터 구조

### 생성된 카테고리
1. **맛집** 🍽️ - 맛, 가격, 서비스, 분위기
2. **영화** 🎬 - 스토리, 연기, 영상미, 음악
3. **여행지** ✈️ - 경치, 접근성, 가격, 즐길거리
4. **책** 📚 - 내용, 가독성, 독창성, 추천도

### 게시물 예시
- 각 카테고리당 6-9개의 게시물
- 다양한 사용자가 작성
- 랜덤 조회수, 좋아요 수
- 계산된 점수와 순위

---

## 🎯 다음 단계

### 추가 기능
- [ ] 댓글 시스템
- [ ] 좋아요/북마크 기능 구현
- [ ] 이미지 업로드 (Cloudinary)
- [ ] 검색 기능
- [ ] 게시물 수정 페이지
- [ ] 알림 시스템

### 개선 사항
- [ ] 에러 핸들링 개선
- [ ] 로딩 상태 최적화
- [ ] SEO 최적화
- [ ] 반응형 디자인 개선
- [ ] 접근성 향상

---

## 💡 팁

### React Query DevTools
개발 모드에서 화면 하단에 React Query 아이콘이 표시됩니다. 클릭하면:
- 캐시된 쿼리 확인
- 네트워크 요청 상태
- 리페치 테스트

### 데이터 초기화
```bash
# 더미 데이터 재생성 (기존 데이터 삭제)
npm run seed
```

### 디버깅
```bash
# 타입 체크
npm run type-check

# 린트 체크
npm run lint

# 린트 자동 수정
npm run lint:fix
```
