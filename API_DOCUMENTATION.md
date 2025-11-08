# API Documentation

## Base URL

- Development: `http://localhost:3000/api`
- Production: `https://your-domain.vercel.app/api`

## Authentication

대부분의 API는 JWT 토큰 기반 인증을 사용합니다.

```
Authorization: Bearer <your_jwt_token>
```

---

## 1. Authentication APIs

### 1.1 회원가입

**POST** `/api/auth/register`

**Request Body:**
```json
{
  "username": "user123",
  "email": "user@example.com",
  "password": "securePassword123!",
  "displayName": "홍길동"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "username": "user123",
      "email": "user@example.com",
      "role": "user",
      "profile": {
        "displayName": "홍길동"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### 1.2 로그인

**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123!"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": { /* user object */ },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### 1.3 로그아웃

**POST** `/api/auth/logout`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "로그아웃 되었습니다"
}
```

---

### 1.4 현재 사용자 정보

**GET** `/api/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "user123",
    "email": "user@example.com",
    "role": "user",
    "profile": { /* profile object */ },
    "stats": { /* stats object */ }
  }
}
```

---

## 2. Category APIs

### 2.1 카테고리 목록 조회

**GET** `/api/categories`

**Query Parameters:**
- `isActive` (boolean): 활성화된 카테고리만 조회
- `sort` (string): 정렬 기준 (`order`, `name`, `postCount`)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "맛집 순위",
      "slug": "restaurant",
      "description": "...",
      "scoringCriteria": [ /* ... */ ],
      "metadata": { /* ... */ },
      "order": 1,
      "postCount": 42
    }
  ]
}
```

---

### 2.2 카테고리 상세 조회

**GET** `/api/categories/:slug`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "맛집 순위",
    "slug": "restaurant",
    "scoringCriteria": [
      {
        "criteriaId": "taste",
        "name": "맛",
        "weight": 10,
        "maxScore": 10
      }
    ],
    /* ... */
  }
}
```

---

### 2.3 카테고리 생성 (관리자)

**POST** `/api/categories`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "name": "영화 순위",
  "slug": "movies",
  "description": "최고의 영화를 평가합니다",
  "scoringCriteria": [
    {
      "criteriaId": "story",
      "name": "스토리",
      "description": "스토리 완성도",
      "weight": 10,
      "maxScore": 10,
      "minScore": 1
    }
  ],
  "metadata": {
    "icon": "movie",
    "color": "#4ECDC4"
  }
}
```

**Response:** `201 Created`

---

### 2.4 카테고리 수정 (관리자)

**PUT** `/api/categories/:id`

**Headers:** `Authorization: Bearer <admin_token>`

---

### 2.5 카테고리 삭제 (관리자)

**DELETE** `/api/categories/:id`

**Headers:** `Authorization: Bearer <admin_token>`

---

## 3. Post APIs

### 3.1 게시물 목록 조회

**GET** `/api/posts`

**Query Parameters:**
- `categoryId` (string): 카테고리 ID 또는 slug
- `page` (number): 페이지 번호 (기본: 1)
- `limit` (number): 페이지당 개수 (기본: 20)
- `sort` (string): 정렬 (`rank`, `recent`, `likes`, `views`)
- `period` (string): 기간 필터 (`all`, `month`, `week`, `day`)
- `search` (string): 검색어

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "_id": "...",
        "title": "서울 최고의 맛집",
        "excerpt": "강남에 위치한...",
        "author": {
          "_id": "...",
          "username": "user123",
          "profile": { "displayName": "홍길동" }
        },
        "category": {
          "_id": "...",
          "name": "맛집 순위",
          "slug": "restaurant"
        },
        "calculatedScore": {
          "totalScore": 9.2,
          "rank": 1
        },
        "stats": {
          "views": 1523,
          "likes": 87,
          "commentCount": 23
        },
        "images": [ /* ... */ ],
        "publishedAt": "2025-11-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

---

### 3.2 게시물 상세 조회

**GET** `/api/posts/:id`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "서울 최고의 맛집",
    "content": "# 상세 내용\n\n...",
    "author": { /* ... */ },
    "category": { /* ... */ },
    "scores": {
      "taste": 10,
      "service": 9,
      "atmosphere": 8
    },
    "calculatedScore": {
      "totalScore": 9.2,
      "rank": 1
    },
    "images": [ /* ... */ ],
    "tags": ["강남", "한식", "고급"],
    "stats": { /* ... */ },
    "publishedAt": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

### 3.3 게시물 작성

**POST** `/api/posts`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "categoryId": "...",
  "title": "새로운 맛집 발견",
  "content": "# 내용\n\n상세 설명...",
  "scores": {
    "taste": 9,
    "service": 8,
    "atmosphere": 7
  },
  "images": [
    {
      "url": "/uploads/image1.jpg",
      "alt": "메인 이미지",
      "order": 1
    }
  ],
  "tags": ["강남", "한식"],
  "status": "published"
}
```

**Response:** `201 Created`

---

### 3.4 게시물 수정

**PUT** `/api/posts/:id`

**Headers:** `Authorization: Bearer <token>`

**Note:** 작성자 본인만 수정 가능

---

### 3.5 게시물 삭제

**DELETE** `/api/posts/:id`

**Headers:** `Authorization: Bearer <token>`

**Note:** 작성자 본인 또는 관리자만 삭제 가능

---

### 3.6 게시물 좋아요

**POST** `/api/posts/:id/like`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "isLiked": true,
    "likesCount": 88
  }
}
```

---

### 3.7 순위별 게시물 (TOP 랭킹)

**GET** `/api/posts/rankings`

**Query Parameters:**
- `categoryId` (string): 카테고리 필터
- `limit` (number): 조회할 개수 (기본: 10)
- `period` (string): 기간 필터

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "1위 게시물",
      "calculatedScore": {
        "totalScore": 9.8,
        "rank": 1
      },
      /* ... */
    }
  ]
}
```

---

## 4. Comment APIs

### 4.1 댓글 목록 조회

**GET** `/api/posts/:postId/comments`

**Query Parameters:**
- `page` (number): 페이지 번호
- `limit` (number): 페이지당 개수

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "comments": [
      {
        "_id": "...",
        "author": {
          "username": "user123",
          "profile": { "displayName": "홍길동" }
        },
        "content": "정말 좋은 게시물이네요!",
        "likes": 5,
        "replies": [
          {
            "_id": "...",
            "author": { /* ... */ },
            "content": "감사합니다!",
            "depth": 1,
            "createdAt": "..."
          }
        ],
        "depth": 0,
        "createdAt": "..."
      }
    ],
    "pagination": { /* ... */ }
  }
}
```

---

### 4.2 댓글 작성

**POST** `/api/posts/:postId/comments`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "content": "좋은 정보 감사합니다!",
  "parentCommentId": null  // 대댓글인 경우 부모 댓글 ID
}
```

**Response:** `201 Created`

---

### 4.3 댓글 수정

**PUT** `/api/comments/:id`

**Headers:** `Authorization: Bearer <token>`

---

### 4.4 댓글 삭제

**DELETE** `/api/comments/:id`

**Headers:** `Authorization: Bearer <token>`

---

## 5. User APIs

### 5.1 사용자 프로필 조회

**GET** `/api/users/:username`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "username": "user123",
    "profile": {
      "displayName": "홍길동",
      "avatar": "/uploads/avatar.jpg",
      "bio": "안녕하세요!"
    },
    "stats": {
      "postCount": 15,
      "commentCount": 42,
      "totalLikes": 234
    },
    "createdAt": "..."
  }
}
```

---

### 5.2 사용자 게시물 목록

**GET** `/api/users/:username/posts`

---

### 5.3 프로필 수정

**PUT** `/api/users/me`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "profile": {
    "displayName": "새로운 이름",
    "bio": "새로운 소개",
    "website": "https://example.com"
  }
}
```

---

## 6. Bookmark APIs

### 6.1 북마크 목록

**GET** `/api/bookmarks`

**Headers:** `Authorization: Bearer <token>`

---

### 6.2 북마크 추가

**POST** `/api/bookmarks`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "postId": "...",
  "note": "나중에 다시 보기"
}
```

---

### 6.3 북마크 삭제

**DELETE** `/api/bookmarks/:postId`

---

## 7. Admin APIs

### 7.1 대시보드 통계

**GET** `/api/admin/stats`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "totalUsers": 1523,
    "totalPosts": 456,
    "totalCategories": 8,
    "todayNewUsers": 12,
    "todayNewPosts": 34,
    "popularPosts": [ /* ... */ ],
    "recentActivities": [ /* ... */ ]
  }
}
```

---

### 7.2 사용자 관리

**GET** `/api/admin/users`

**Query Parameters:**
- `page`, `limit`: 페이지네이션
- `role`: 역할 필터
- `search`: 검색어

---

### 7.3 사용자 권한 변경

**PUT** `/api/admin/users/:id`

**Request Body:**
```json
{
  "role": "moderator",
  "isBanned": false
}
```

---

### 7.4 활동 로그 조회

**GET** `/api/admin/logs`

---

## Error Responses

모든 에러는 다음 형식을 따릅니다:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": { /* 추가 정보 */ }
  }
}
```

### Common Error Codes

- `400` - Bad Request (잘못된 요청)
- `401` - Unauthorized (인증 필요)
- `403` - Forbidden (권한 없음)
- `404` - Not Found (리소스 없음)
- `409` - Conflict (중복 데이터)
- `422` - Validation Error (검증 실패)
- `500` - Internal Server Error (서버 오류)

---

## Rate Limiting

- 인증된 사용자: 분당 100 요청
- 비인증 사용자: 분당 30 요청

Rate limit 초과 시:
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.",
    "retryAfter": 60
  }
}
```
