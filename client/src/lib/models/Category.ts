import mongoose, { Schema, Model, Document } from 'mongoose'

// Category document interfaces
export interface IScoringCriterion {
  name: string
  description?: string
  weight: number
  maxScore: number
}

export interface ICategoryDocument extends Document {
  name: string
  slug: string
  description?: string
  icon?: string
  scoringCriteria: IScoringCriterion[]
  postsCount: number
  isActive: boolean
  createdBy: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const ScoringCriterionSchema = new Schema<IScoringCriterion>(
  {
    name: {
      type: String,
      required: [true, 'Criterion name is required'],
      trim: true,
    },
    description: String,
    weight: {
      type: Number,
      required: true,
      min: [0, 'Weight must be non-negative'],
      max: [100, 'Weight cannot exceed 100'],
    },
    maxScore: {
      type: Number,
      required: true,
      min: [1, 'Max score must be at least 1'],
    },
  },
  { _id: false }
)

const CategorySchema = new Schema<ICategoryDocument>(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Category name must be at least 2 characters'],
      maxlength: [50, 'Category name cannot exceed 50 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    icon: String,
    scoringCriteria: {
      type: [ScoringCriterionSchema],
      validate: {
        validator: function(criteria: IScoringCriterion[]) {
          const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0)
          return totalWeight === 100
        },
        message: 'Total weight of scoring criteria must equal 100',
      },
    },
    postsCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes
CategorySchema.index({ slug: 1 })
CategorySchema.index({ name: 1 })
CategorySchema.index({ isActive: 1 })
CategorySchema.index({ createdAt: -1 })

// Generate slug from name before saving
CategorySchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9가-힣]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
  next()
})

const Category: Model<ICategoryDocument> = mongoose.models.Category || mongoose.model<ICategoryDocument>('Category', CategorySchema)

export default Category
