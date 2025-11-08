/**
 * 더미 데이터 삭제 스크립트
 * 
 * 실행 방법:
 * npm run clear-seed
 * 또는
 * npx tsx scripts/clear-seed.ts
 * 
 * 주의: 이 스크립트는 데이터베이스의 모든 데이터를 삭제합니다!
 */

import mongoose from 'mongoose'
import * as readline from 'readline'

// MongoDB URI (환경 변수에서 가져오거나 기본값 사용)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rangking-category'

// Check for --force flag
const forceDelete = process.argv.includes('--force') || process.argv.includes('-f')

// Mongoose Schemas
const UserSchema = new mongoose.Schema({}, { strict: false })
const CategorySchema = new mongoose.Schema({}, { strict: false })
const PostSchema = new mongoose.Schema({}, { strict: false })
const CommentSchema = new mongoose.Schema({}, { strict: false })
const LikeSchema = new mongoose.Schema({}, { strict: false })
const BookmarkSchema = new mongoose.Schema({}, { strict: false })
const NotificationSchema = new mongoose.Schema({}, { strict: false })

// Models
const User = mongoose.models.User || mongoose.model('User', UserSchema)
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema)
const Post = mongoose.models.Post || mongoose.model('Post', PostSchema)
const Comment = mongoose.models.Comment || mongoose.model('Comment', CommentSchema)
const Like = mongoose.models.Like || mongoose.model('Like', LikeSchema)
const Bookmark = mongoose.models.Bookmark || mongoose.model('Bookmark', BookmarkSchema)
const Notification = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema)

// readline interface for confirmation
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function askQuestion(question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer)
    })
  })
}

async function clearDatabase() {
  try {
    console.log('🗑️  더미 데이터 삭제 스크립트')
    console.log('=' .repeat(50))
    console.log('⚠️  경고: 이 작업은 되돌릴 수 없습니다!')
    console.log(`📍 데이터베이스: ${MONGODB_URI}`)
    console.log('=' .repeat(50))
    console.log()

    // Connect to MongoDB
    console.log('🔌 MongoDB에 연결 중...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ MongoDB 연결 성공')
    console.log()

    // Show current data count
    const counts = {
      users: await User.countDocuments(),
      categories: await Category.countDocuments(),
      posts: await Post.countDocuments(),
      comments: await Comment.countDocuments(),
      likes: await Like.countDocuments(),
      bookmarks: await Bookmark.countDocuments(),
      notifications: await Notification.countDocuments(),
    }

    console.log('📊 현재 데이터 현황:')
    console.log(`   - 사용자: ${counts.users}개`)
    console.log(`   - 카테고리: ${counts.categories}개`)
    console.log(`   - 게시글: ${counts.posts}개`)
    console.log(`   - 댓글: ${counts.comments}개`)
    console.log(`   - 좋아요: ${counts.likes}개`)
    console.log(`   - 북마크: ${counts.bookmarks}개`)
    console.log(`   - 알림: ${counts.notifications}개`)
    console.log()

    const total = Object.values(counts).reduce((a, b) => a + b, 0)
    
    if (total === 0) {
      console.log('ℹ️  삭제할 데이터가 없습니다.')
      rl.close()
      await mongoose.disconnect()
      return
    }

    // Ask for confirmation (skip if --force flag is used)
    if (!forceDelete) {
      const answer = await askQuestion('정말로 모든 데이터를 삭제하시겠습니까? (yes/no): ')
      
      if (answer.toLowerCase() !== 'yes') {
        console.log('❌ 삭제가 취소되었습니다.')
        rl.close()
        await mongoose.disconnect()
        return
      }
    } else {
      console.log('⚡ --force 플래그가 감지되어 확인 절차를 건너뜁니다.')
    }

    console.log()
    console.log('🗑️  데이터 삭제 중...')

    // Delete all data
    await Promise.all([
      Notification.deleteMany({}),
      Bookmark.deleteMany({}),
      Like.deleteMany({}),
      Comment.deleteMany({}),
      Post.deleteMany({}),
      Category.deleteMany({}),
      User.deleteMany({}),
    ])

    console.log('✅ 알림 삭제 완료')
    console.log('✅ 북마크 삭제 완료')
    console.log('✅ 좋아요 삭제 완료')
    console.log('✅ 댓글 삭제 완료')
    console.log('✅ 게시글 삭제 완료')
    console.log('✅ 카테고리 삭제 완료')
    console.log('✅ 사용자 삭제 완료')

    console.log()
    console.log('🎉 모든 데이터가 성공적으로 삭제되었습니다!')
    
  } catch (error) {
    console.error('❌ 삭제 중 오류 발생:', error)
    throw error
  } finally {
    rl.close()
    await mongoose.disconnect()
    console.log('👋 MongoDB 연결 해제')
    console.log()
  }
}

// Run the script
clearDatabase()
  .then(() => {
    console.log('✅ 작업 완료')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ 작업 실패:', error)
    process.exit(1)
  })
