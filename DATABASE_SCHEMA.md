# Database Schema - MongoDB

## Collections 개요

1. **users** - 사용자 정보
2. **categories** - 카테고리 정보
3. **posts** - 게시물
4. **comments** - 댓글
5. **likes** - 좋아요 기록
6. **bookmarks** - 북마크 기록
7. **logs** - 활동 로그 (관리자용)

---

## 1. Users Collection

사용자 계정 정보를 저장합니다.

```javascript
{
  _id: ObjectId,
  username: String,           // 고유 사용자명
  email: String,              // 이메일 (고유)
  password: String,           // bcrypt 해시된 비밀번호
  role: String,               // 'user', 'admin', 'moderator'
  
  profile: {
    displayName: String,      // 표시될 이름
    avatar: String,           // 프로필 이미지 URL
    bio: String,              // 자기소개
    website: String           // 웹사이트 URL (선택)
  },
  
  stats: {
    postCount: Number,        // 작성한 게시물 수
    commentCount: Number,     // 작성한 댓글 수
    totalLikes: Number        // 받은 좋아요 총합
  },
  
  settings: {
    emailNotifications: Boolean,
    theme: String             // 'light', 'dark', 'auto'
  },
  
  isActive: Boolean,          // 계정 활성화 상태
  isBanned: Boolean,          // 차단 여부
  lastLoginAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
```javascript
db.users.createIndex({ username: 1 }, { unique: true })
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ role: 1 })
```

---

## 2. Categories Collection

게시물 카테고리 정보를 저장합니다.

```javascript
{
  _id: ObjectId,
  name: String,               // 카테고리 이름
  slug: String,               // URL용 슬러그 (고유)
  description: String,        // 카테고리 설명
  
  scoringCriteria: [          // 점수 기준 배열
    {
      criteriaId: String,     // 고유 ID (예: 'quality')
      name: String,           // 기준 이름 (예: '품질')
      description: String,    // 설명
      weight: Number,         // 가중치 (1-10)
      maxScore: Number,       // 최대 점수 (예: 10)
      minScore: Number        // 최소 점수 (예: 1)
    }
  ],
  
  metadata: {
    icon: String,             // 아이콘 이름 또는 URL
    color: String,            // 대표 색상 (HEX)
    coverImage: String        // 커버 이미지 URL
  },
  
  order: Number,              // 정렬 순서
  isActive: Boolean,          // 활성화 여부
  postCount: Number,          // 게시물 수
  
  createdBy: ObjectId,        // 생성한 관리자 ID
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
```javascript
db.categories.createIndex({ slug: 1 }, { unique: true })
db.categories.createIndex({ isActive: 1, order: 1 })
```

### Example Document
```javascript
{
  _id: ObjectId("..."),
  name: "맛집 순위",
  slug: "restaurant",
  description: "전국 맛집을 평가하고 순위를 매깁니다",
  scoringCriteria: [
    {
      criteriaId: "taste",
      name: "맛",
      description: "음식의 맛을 평가합니다",
      weight: 10,
      maxScore: 10,
      minScore: 1
    },
    {
      criteriaId: "service",
      name: "서비스",
      description: "직원의 친절도와 서비스 품질",
      weight: 7,
      maxScore: 10,
      minScore: 1
    },
    {
      criteriaId: "atmosphere",
      name: "분위기",
      description: "매장의 분위기와 청결도",
      weight: 5,
      maxScore: 10,
      minScore: 1
    }
  ],
  metadata: {
    icon: "restaurant",
    color: "#FF6B6B",
    coverImage: "/images/categories/restaurant.jpg"
  },
  order: 1,
  isActive: true,
  postCount: 0,
  createdAt: new Date(),
  updatedAt: new Date()
}
```

---

## 3. Posts Collection

게시물 정보를 저장합니다.

```javascript
{
  _id: ObjectId,
  categoryId: ObjectId,       // 카테고리 참조
  authorId: ObjectId,         // 작성자 참조
  
  title: String,              // 제목
  content: String,            // 내용 (Markdown 또는 HTML)
  excerpt: String,            // 요약 (선택, 리스트용)
  
  images: [                   // 이미지 배열
    {
      url: String,
      alt: String,
      order: Number
    }
  ],
  
  scores: {                   // 점수 (카테고리의 criteriaId를 키로 사용)
    taste: Number,            // 예시
    service: Number,
    atmosphere: Number
  },
  
  calculatedScore: {
    totalScore: Number,       // 가중 평균 점수
    rank: Number,             // 현재 순위 (카테고리 내)
    lastCalculated: Date      // 마지막 계산 시간
  },
  
  stats: {
    views: Number,            // 조회수
    likes: Number,            // 좋아요 수
    commentCount: Number,     // 댓글 수
    bookmarkCount: Number     // 북마크 수
  },
  
  status: String,             // 'draft', 'published', 'hidden', 'deleted'
  tags: [String],             // 태그 배열
  
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  
  publishedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
```javascript
db.posts.createIndex({ categoryId: 1, status: 1, "calculatedScore.rank": 1 })
db.posts.createIndex({ authorId: 1, status: 1 })
db.posts.createIndex({ status: 1, publishedAt: -1 })
db.posts.createIndex({ "calculatedScore.totalScore": -1 })
db.posts.createIndex({ tags: 1 })
```

---

## 4. Comments Collection

댓글 정보를 저장합니다.

```javascript
{
  _id: ObjectId,
  postId: ObjectId,           // 게시물 참조
  authorId: ObjectId,         // 작성자 참조
  
  content: String,            // 댓글 내용
  
  parentCommentId: ObjectId,  // 대댓글인 경우 부모 댓글 ID
  depth: Number,              // 댓글 깊이 (0: 댓글, 1: 대댓글, ...)
  
  likes: Number,              // 좋아요 수
  
  isDeleted: Boolean,         // 삭제 여부 (삭제시 내용만 지우고 구조 유지)
  deletedAt: Date,
  
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
```javascript
db.comments.createIndex({ postId: 1, createdAt: 1 })
db.comments.createIndex({ authorId: 1 })
db.comments.createIndex({ parentCommentId: 1 })
```

---

## 5. Likes Collection

좋아요 기록을 저장합니다. (중복 방지 및 취소 기능)

```javascript
{
  _id: ObjectId,
  userId: ObjectId,           // 사용자 참조
  targetType: String,         // 'post' 또는 'comment'
  targetId: ObjectId,         // 게시물 또는 댓글 ID
  
  createdAt: Date
}
```

### Indexes
```javascript
db.likes.createIndex({ userId: 1, targetType: 1, targetId: 1 }, { unique: true })
db.likes.createIndex({ targetType: 1, targetId: 1 })
```

---

## 6. Bookmarks Collection

북마크 기록을 저장합니다.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,           // 사용자 참조
  postId: ObjectId,           // 게시물 참조
  
  note: String,               // 개인 메모 (선택)
  
  createdAt: Date
}
```

### Indexes
```javascript
db.bookmarks.createIndex({ userId: 1, postId: 1 }, { unique: true })
db.bookmarks.createIndex({ userId: 1, createdAt: -1 })
```

---

## 7. Logs Collection

시스템 활동 로그를 저장합니다. (관리자용)

```javascript
{
  _id: ObjectId,
  userId: ObjectId,           // 작업 수행 사용자
  action: String,             // 작업 유형 (예: 'create', 'update', 'delete')
  targetType: String,         // 대상 타입 (예: 'post', 'category', 'user')
  targetId: ObjectId,         // 대상 ID
  
  details: {                  // 상세 정보
    before: Object,           // 변경 전 데이터 (선택)
    after: Object,            // 변경 후 데이터 (선택)
    reason: String            // 사유 (선택)
  },
  
  ipAddress: String,
  userAgent: String,
  
  createdAt: Date
}
```

### Indexes
```javascript
db.logs.createIndex({ userId: 1, createdAt: -1 })
db.logs.createIndex({ targetType: 1, targetId: 1 })
db.logs.createIndex({ action: 1, createdAt: -1 })
db.logs.createIndex({ createdAt: -1 })
```

---

## 관계도

```
Users (1) ──────< (N) Posts
  │                    │
  │                    ├───< (N) Comments
  │                    │
  │                    └───< (N) Likes
  │
  └─────< (N) Bookmarks ───> (1) Posts

Categories (1) ──────< (N) Posts

Comments (1) ──────< (N) Comments (대댓글)
```

---

## 순위 계산 예시 쿼리

### 카테고리별 순위 업데이트
```javascript
// 1. 모든 게시물의 점수 계산
const posts = await db.posts.find({ 
  categoryId: categoryId, 
  status: 'published' 
})

// 2. 카테고리의 점수 기준 가져오기
const category = await db.categories.findOne({ _id: categoryId })

// 3. 각 게시물의 가중 평균 계산
posts.forEach(post => {
  let totalScore = 0
  let totalWeight = 0
  
  category.scoringCriteria.forEach(criteria => {
    const score = post.scores[criteria.criteriaId] || 0
    totalScore += score * criteria.weight
    totalWeight += criteria.weight
  })
  
  post.calculatedScore.totalScore = totalWeight > 0 ? totalScore / totalWeight : 0
})

// 4. 점수순으로 정렬하고 순위 부여
posts.sort((a, b) => b.calculatedScore.totalScore - a.calculatedScore.totalScore)

posts.forEach((post, index) => {
  db.posts.updateOne(
    { _id: post._id },
    { 
      $set: { 
        'calculatedScore.rank': index + 1,
        'calculatedScore.lastCalculated': new Date()
      }
    }
  )
})
```

---

## 데이터 마이그레이션 고려사항

### 순위 재계산이 필요한 경우
1. 새 게시물 작성
2. 게시물 점수 수정
3. 카테고리의 점수 기준 변경
4. 게시물 삭제/복원

### 성능 최적화
- 순위는 실시간이 아닌 배치로 주기적 업데이트 고려
- 자주 조회되는 순위 데이터는 캐싱 (Redis)
- 인덱스 최적화로 쿼리 성능 개선
