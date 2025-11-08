import mongoose, { Schema, Model, Document } from 'mongoose'

// Post document interface
export interface IPostDocument extends Document {
  title: string
  content: string
  author: mongoose.Types.ObjectId
  category: mongoose.Types.ObjectId
  images: Array<{
    url: string
    alt?: string
    order: number
  }>
  scores: Map<string, number>
  calculatedScore: number
  viewsCount: number
  likesCount: number
  commentsCount: number
  status: 'draft' | 'published' | 'archived'
  tags: string[]
  createdAt: Date
  updatedAt: Date
  calculateScore(): Promise<void>
}

const PostSchema = new Schema<IPostDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      minlength: [10, 'Content must be at least 10 characters'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    images: [
      {
        url: {
          type: String,
          required: true,
        },
        alt: String,
        order: {
          type: Number,
          default: 0,
        },
      },
    ],
    scores: {
      type: Map,
      of: Number,
      default: {},
    },
    calculatedScore: {
      type: Number,
      default: 0,
      min: [0, 'Score cannot be negative'],
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    likesCount: {
      type: Number,
      default: 0,
    },
    commentsCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
)

// Indexes
PostSchema.index({ author: 1, createdAt: -1 })
PostSchema.index({ category: 1, createdAt: -1 })
PostSchema.index({ calculatedScore: -1 })
PostSchema.index({ status: 1, createdAt: -1 })
PostSchema.index({ tags: 1 })
PostSchema.index({ title: 'text', content: 'text' })

// Calculate score based on scoring criteria
PostSchema.methods.calculateScore = async function() {
  const category = await mongoose.model('Category').findById(this.category)
  
  if (!category || !category.scoringCriteria) {
    this.calculatedScore = 0
    return
  }

  let totalScore = 0
  
  for (const criterion of category.scoringCriteria) {
    const score = this.scores.get(criterion.name) || 0
    const normalizedScore = (score / criterion.maxScore) * criterion.weight
    totalScore += normalizedScore
  }
  
  this.calculatedScore = Math.round(totalScore * 100) / 100
}

// Recalculate score before saving
PostSchema.pre('save', async function(next) {
  if (this.isModified('scores')) {
    await this.calculateScore()
  }
  next()
})

const Post: Model<IPostDocument> = mongoose.models.Post || mongoose.model<IPostDocument>('Post', PostSchema)

export default Post
