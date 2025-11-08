/**
 * 더미 데이터 생성 스크립트
 * 
 * 실행 방법:
 * npm run seed
 * 또는
 * npx tsx scripts/seed.ts
 */

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// MongoDB URI (환경 변수에서 가져오거나 기본값 사용)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rangking-category'

// Mongoose Schemas (간단한 버전)
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    displayName: String,
    bio: String,
    avatar: String,
  },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  scoringCriteria: [{
    name: { type: String, required: true },
    description: String,
    maxScore: { type: Number, required: true },
    weight: { type: Number, default: 1 },
  }],
  postCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  metadata: {
    icon: String,
    color: String,
    coverImage: String,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

const PostSchema = new mongoose.Schema({
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  images: [{
    url: String,
    alt: String,
    order: { type: Number, default: 0 },
  }],
  scores: { type: Map, of: Number, default: {} },
  calculatedScore: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published' },
  tags: [String],
}, { timestamps: true })

// Models
const User = mongoose.models.User || mongoose.model('User', UserSchema)
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema)
const Post = mongoose.models.Post || mongoose.model('Post', PostSchema)

// 더미 데이터
const categories = [
  {
    name: '맛집',
    slug: 'restaurants',
    description: '맛있는 음식점을 추천하고 평가해보세요',
    scoringCriteria: [
      { name: '맛', description: '음식의 맛', maxScore: 10, weight: 2 },
      { name: '가격', description: '가성비', maxScore: 10, weight: 1.5 },
      { name: '서비스', description: '서비스 품질', maxScore: 10, weight: 1 },
      { name: '분위기', description: '인테리어와 분위기', maxScore: 10, weight: 1 },
    ],
    metadata: { icon: '🍽️', color: '#EF4444' },
    isActive: true,
  },
  {
    name: '영화',
    slug: 'movies',
    description: '영화를 보고 평가를 남겨보세요',
    scoringCriteria: [
      { name: '스토리', description: '시나리오와 줄거리', maxScore: 10, weight: 2 },
      { name: '연기', description: '배우들의 연기력', maxScore: 10, weight: 1.5 },
      { name: '영상미', description: '촬영과 편집', maxScore: 10, weight: 1 },
      { name: '음악', description: 'OST와 배경음악', maxScore: 10, weight: 0.5 },
    ],
    metadata: { icon: '🎬', color: '#3B82F6' },
    isActive: true,
  },
  {
    name: '여행지',
    slug: 'travel',
    description: '방문한 여행지를 추천해주세요',
    scoringCriteria: [
      { name: '경치', description: '자연 경관과 아름다움', maxScore: 10, weight: 2 },
      { name: '접근성', description: '교통 편의성', maxScore: 10, weight: 1.5 },
      { name: '가격', description: '여행 비용', maxScore: 10, weight: 1 },
      { name: '즐길거리', description: '관광 명소와 액티비티', maxScore: 10, weight: 1.5 },
    ],
    metadata: { icon: '✈️', color: '#10B981' },
    isActive: true,
  },
  {
    name: '책',
    slug: 'books',
    description: '읽은 책을 추천하고 리뷰해보세요',
    scoringCriteria: [
      { name: '내용', description: '책의 내용과 메시지', maxScore: 10, weight: 2 },
      { name: '가독성', description: '읽기 편한 정도', maxScore: 10, weight: 1 },
      { name: '독창성', description: '참신함과 독창성', maxScore: 10, weight: 1.5 },
      { name: '추천도', description: '다른 사람에게 추천 정도', maxScore: 10, weight: 1.5 },
    ],
    metadata: { icon: '📚', color: '#8B5CF6' },
    isActive: true,
  },
]

const users = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    profile: {
      displayName: '관리자',
      bio: '플랫폼 관리자입니다.',
    },
    role: 'admin',
  },
  {
    username: 'user1',
    email: 'user1@example.com',
    password: 'user1234',
    profile: {
      displayName: '김철수',
      bio: '맛집 탐방을 좋아합니다.',
    },
    role: 'user',
  },
  {
    username: 'user2',
    email: 'user2@example.com',
    password: 'user1234',
    profile: {
      displayName: '이영희',
      bio: '영화 마니아입니다.',
    },
    role: 'user',
  },
  {
    username: 'user3',
    email: 'user3@example.com',
    password: 'user1234',
    profile: {
      displayName: '박민수',
      bio: '여행을 사랑하는 백패커입니다.',
    },
    role: 'user',
  },
]

// 게시물 템플릿
const postTemplates = {
  restaurants: [
    {
      title: '홍대 맛집 - 수제버거 전문점',
      content: '홍대에 위치한 수제버거 전문점입니다. 패티가 두툼하고 육즙이 풍부해서 정말 맛있었어요. 가격은 조금 있지만 그만한 가치가 있습니다.',
      scores: { '맛': 9, '가격': 7, '서비스': 8, '분위기': 9 },
      tags: ['홍대', '버거', '수제버거', '맛집'],
    },
    {
      title: '강남 일식당 추천',
      content: '강남역 근처 일식당인데 신선한 회와 정갈한 음식이 일품입니다. 가격대가 있지만 특별한 날 가기 좋은 곳입니다.',
      scores: { '맛': 10, '가격': 6, '서비스': 9, '분위기': 10 },
      tags: ['강남', '일식', '회', '고급'],
    },
    {
      title: '이태원 타코 맛집',
      content: '정통 멕시칸 타코를 맛볼 수 있는 곳. 매콤하고 풍미가 좋아서 자주 찾게 됩니다.',
      scores: { '맛': 8, '가격': 8, '서비스': 7, '분위기': 8 },
      tags: ['이태원', '타코', '멕시칸', '이색음식'],
    },
    {
      title: '성수동 브런치 카페',
      content: '감성적인 인테리어와 맛있는 브런치 메뉴가 있는 카페입니다. SNS 감성 제대로! 에그베네딕트가 특히 맛있어요.',
      scores: { '맛': 8, '가격': 7, '서비스': 9, '분위기': 10 },
      tags: ['성수동', '브런치', '카페', '감성'],
    },
    {
      title: '망원동 파스타 맛집',
      content: '수제 생면으로 만든 파스타가 일품입니다. 가성비도 좋고 양도 푸짐해요. 크림 파스타 추천!',
      scores: { '맛': 9, '가격': 8, '서비스': 8, '분위기': 7 },
      tags: ['망원동', '파스타', '이탈리안', '가성비'],
    },
  ],
  movies: [
    {
      title: '인터스텔라 - 우주를 배경으로 한 감동 SF',
      content: '크리스토퍼 놀란 감독의 걸작. 우주를 배경으로 한 인간애와 사랑을 그린 영화입니다. 영상미와 스토리 모두 완벽했어요.',
      scores: { '스토리': 10, '연기': 9, '영상미': 10, '음악': 10 },
      tags: ['SF', '놀란', '우주', '감동'],
    },
    {
      title: '기생충 - 한국 영화의 자존심',
      content: '봉준호 감독의 작품으로 계급 갈등을 다룬 영화입니다. 아카데미를 수상한 만큼 완성도가 높습니다.',
      scores: { '스토리': 10, '연기': 10, '영상미': 9, '음악': 8 },
      tags: ['한국영화', '봉준호', '아카데미', '사회'],
    },
    {
      title: '어벤져스: 엔드게임',
      content: 'MCU의 대미를 장식한 작품. 액션과 감동이 조화롭게 어우러진 블록버스터입니다.',
      scores: { '스토리': 8, '연기': 8, '영상미': 10, '음악': 9 },
      tags: ['마블', '액션', '히어로', '블록버스터'],
    },
    {
      title: '쇼생크 탈출 - 희망의 메시지',
      content: '역대 최고의 영화로 꼽히는 작품. 희망과 우정을 다룬 감동적인 스토리입니다. 마지막 장면이 인상적이에요.',
      scores: { '스토리': 10, '연기': 10, '영상미': 8, '음악': 9 },
      tags: ['드라마', '희망', '우정', '감동'],
    },
    {
      title: '라라랜드 - 꿈과 사랑의 뮤지컬',
      content: '아름다운 음악과 영상이 어우러진 뮤지컬 영화. 꿈을 향한 열정과 사랑을 그립니다.',
      scores: { '스토리': 8, '연기': 9, '영상미': 10, '음악': 10 },
      tags: ['뮤지컬', '로맨스', '음악', '감성'],
    },
  ],
  travel: [
    {
      title: '제주도 성산일출봉',
      content: '제주도에서 꼭 가봐야 할 명소. 일출이 정말 아름답고 등반도 어렵지 않아요.',
      scores: { '경치': 10, '접근성': 8, '가격': 9, '즐길거리': 8 },
      tags: ['제주도', '일출', '등산', '자연'],
    },
    {
      title: '부산 해운대 해수욕장',
      content: '여름 휴가로 최고인 곳. 백사장이 넓고 주변에 먹거리도 많아요.',
      scores: { '경치': 9, '접근성': 9, '가격': 7, '즐길거리': 9 },
      tags: ['부산', '해수욕장', '여름', '바다'],
    },
    {
      title: '경주 불국사',
      content: '역사와 문화를 느낄 수 있는 곳. 한국의 아름다운 전통 건축을 볼 수 있습니다.',
      scores: { '경치': 9, '접근성': 8, '가격': 8, '즐길거리': 7 },
      tags: ['경주', '문화재', '역사', '사찰'],
    },
    {
      title: '강릉 정동진 해변',
      content: '해돋이 명소로 유명한 강릉 정동진. 기차역에서 바로 바다가 보이는 특별한 곳입니다.',
      scores: { '경치': 10, '접근성': 7, '가격': 8, '즐길거리': 8 },
      tags: ['강릉', '해변', '일출', '기차여행'],
    },
    {
      title: '전주 한옥마을',
      content: '전통 한옥과 맛집이 가득한 전주 한옥마을. 한복 입고 사진찍기 좋고 먹거리 천국이에요.',
      scores: { '경치': 8, '접근성': 9, '가격': 8, '즐길거리': 10 },
      tags: ['전주', '한옥', '전통', '음식'],
    },
  ],
  books: [
    {
      title: '데미안 - 헤르만 헤세',
      content: '성장 소설의 고전. 자아를 찾아가는 과정을 섬세하게 그린 작품입니다.',
      scores: { '내용': 10, '가독성': 8, '독창성': 9, '추천도': 9 },
      tags: ['고전', '성장소설', '철학', '헤세'],
    },
    {
      title: '미움받을 용기',
      content: '아들러 심리학을 대화 형식으로 풀어낸 책. 인생을 바라보는 새로운 관점을 제시합니다.',
      scores: { '내용': 9, '가독성': 10, '독창성': 8, '추천도': 10 },
      tags: ['심리학', '자기계발', '아들러', '대화'],
    },
    {
      title: '1984 - 조지 오웰',
      content: '디스토피아 소설의 걸작. 전체주의의 위험성을 경고하는 예언적인 작품입니다.',
      scores: { '내용': 10, '가독성': 7, '독창성': 10, '추천도': 9 },
      tags: ['SF', '디스토피아', '고전', '사회'],
    },
    {
      title: '해리포터와 마법사의 돌',
      content: '전 세계를 사로잡은 판타지 소설의 시작. 마법 세계로의 초대장이며 모든 연령대가 즐길 수 있는 작품입니다.',
      scores: { '내용': 10, '가독성': 10, '독창성': 9, '추천도': 10 },
      tags: ['판타지', '마법', '성장', '우정'],
    },
    {
      title: '어린 왕자',
      content: '어른들을 위한 동화. 삶의 본질과 사랑에 대한 깊은 메시지를 담고 있습니다. 짧지만 강렬한 여운을 남깁니다.',
      scores: { '내용': 10, '가독성': 10, '독창성': 10, '추천도': 10 },
      tags: ['동화', '철학', '사랑', '고전'],
    },
  ],
}

// Main seed function
async function seed() {
  try {
    console.log('🌱 Starting seed...')
    
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    console.log('🗑️  Clearing existing data...')
    await User.deleteMany({})
    await Category.deleteMany({})
    await Post.deleteMany({})

    // Create users
    console.log('👤 Creating users...')
    const createdUsers = []
    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10)
      const user = await User.create({
        ...userData,
        password: hashedPassword,
      })
      createdUsers.push(user)
      console.log(`   ✓ Created user: ${user.username}`)
    }

    // Create categories
    console.log('📁 Creating categories...')
    const createdCategories = []
    for (const categoryData of categories) {
      const category = await Category.create(categoryData)
      createdCategories.push(category)
      console.log(`   ✓ Created category: ${category.name}`)
    }

    // Create posts
    console.log('📝 Creating posts...')
    let totalPosts = 0
    
    for (const category of createdCategories) {
      const templates = postTemplates[category.slug as keyof typeof postTemplates]
      if (!templates) continue

      for (const template of templates) {
        // Create 2-3 posts per template with different users
        const numPosts = Math.floor(Math.random() * 2) + 2
        
        for (let i = 0; i < numPosts; i++) {
          const randomUser = createdUsers[Math.floor(Math.random() * createdUsers.length)]
          
          // Calculate total score based on scoring criteria
          let totalScore = 0
          const criteriaMap = new Map()
          
          for (const [criterionName, score] of Object.entries(template.scores)) {
            const criterion = category.scoringCriteria.find((c: any) => c.name === criterionName)
            if (criterion) {
              criteriaMap.set(criterionName, score)
              // Normalize: (score / maxScore) * weight
              const normalizedScore = (score / criterion.maxScore) * criterion.weight
              totalScore += normalizedScore
            }
          }

          const post = await Post.create({
            category: category._id,
            author: randomUser._id,
            title: i === 0 ? template.title : `${template.title} (${i + 1})`,
            content: template.content,
            scores: criteriaMap,
            calculatedScore: Math.round(totalScore * 100) / 100,
            viewsCount: Math.floor(Math.random() * 500) + 50,
            likesCount: Math.floor(Math.random() * 100) + 10,
            commentsCount: Math.floor(Math.random() * 20),
            status: 'published',
            tags: template.tags,
          })
          
          totalPosts++
          console.log(`   ✓ Created post: ${post.title}`)
        }
      }

      // Update category post count
      const postCount = await Post.countDocuments({ category: category._id })
      await Category.findByIdAndUpdate(category._id, { postCount })
    }

    console.log('\n✅ Seed completed successfully!')
    console.log(`   📊 Created ${createdUsers.length} users`)
    console.log(`   📊 Created ${createdCategories.length} categories`)
    console.log(`   📊 Created ${totalPosts} posts`)
    
  } catch (error) {
    console.error('❌ Seed error:', error)
    throw error
  } finally {
    await mongoose.disconnect()
    console.log('👋 Disconnected from MongoDB')
  }
}

// Run seed
seed()
  .then(() => {
    console.log('🎉 Done!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('💥 Fatal error:', error)
    process.exit(1)
  })
