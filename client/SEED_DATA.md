# 더미 데이터 관리

이 프로젝트는 개발 및 테스트를 위한 더미 데이터를 생성하고 삭제할 수 있는 스크립트를 제공합니다.

## 📝 더미 데이터 생성

더미 데이터를 생성하려면 다음 명령어를 실행하세요:

```bash
npm run seed
# 또는
npx tsx scripts/seed.ts
```

### 생성되는 데이터

- **사용자 4명**
  - admin@example.com (관리자)
  - user1@example.com
  - user2@example.com
  - user3@example.com
  - 비밀번호: 모두 동일 (ACCOUNTS.md 참조)

- **카테고리 4개**
  - 맛집 (restaurants)
  - 영화 (movies)
  - 여행지 (travel)
  - 책 (books)

- **게시글 약 50개**
  - 각 카테고리마다 12-14개의 게시글
  - 실제 평점 데이터 포함
  - 랜덤한 조회수, 좋아요, 댓글 수

## 🗑️ 더미 데이터 삭제

### 대화형 삭제 (권장)

확인 절차를 거쳐 데이터를 삭제합니다:

```bash
npm run clear-seed
# 또는
npx tsx scripts/clear-seed.ts
```

실행 후 `yes`를 입력하면 모든 데이터가 삭제됩니다.

### 강제 삭제

확인 절차 없이 즉시 삭제합니다:

```bash
npx tsx scripts/clear-seed.ts --force
# 또는
npx tsx scripts/clear-seed.ts -f
```

⚠️ **경고**: `--force` 플래그는 확인 절차 없이 즉시 모든 데이터를 삭제합니다!

## 🔄 데이터 재생성

기존 데이터를 삭제하고 새로 생성하려면:

```bash
npm run clear-seed -- --force && npm run seed
```

또는 PowerShell에서:

```powershell
npx tsx scripts/clear-seed.ts --force; npx tsx scripts/seed.ts
```

## 📋 삭제되는 컬렉션

`clear-seed` 스크립트는 다음 컬렉션의 모든 데이터를 삭제합니다:

- ✅ Users (사용자)
- ✅ Categories (카테고리)
- ✅ Posts (게시글)
- ✅ Comments (댓글)
- ✅ Likes (좋아요)
- ✅ Bookmarks (북마크)
- ✅ Notifications (알림)

## 🎯 사용 시나리오

### 개발 환경 초기화

```bash
# 1. 모든 데이터 삭제
npm run clear-seed -- --force

# 2. 새로운 더미 데이터 생성
npm run seed
```

### 테스트 데이터 재생성

```bash
# 한 번에 삭제하고 재생성
npm run clear-seed -- --force && npm run seed
```

### 프로덕션 배포 전

프로덕션 환경에서는 **절대** 이 스크립트를 실행하지 마세요!

```bash
# .env 파일에서 프로덕션 DB 사용 여부 확인
echo $MONGODB_URI
```

## ⚙️ 스크립트 파일 위치

- 생성 스크립트: `scripts/seed.ts`
- 삭제 스크립트: `scripts/clear-seed.ts`

## 🔧 문제 해결

### "Connection refused" 오류

MongoDB 서버가 실행 중인지 확인하세요:

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 스키마 불일치 오류

시드 스크립트의 스키마가 실제 모델과 일치하는지 확인하세요:

- `scripts/seed.ts`의 스키마
- `src/lib/models/*.ts`의 실제 모델

## 📚 관련 문서

- [ACCOUNTS.md](./ACCOUNTS.md) - 테스트 계정 정보
- [README.md](./README.md) - 프로젝트 전체 문서
