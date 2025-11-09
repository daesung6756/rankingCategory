import mongoose, { Schema, Model, Document } from 'mongoose'

// Comment document interface
export interface ICommentDocument extends Document {
  content: string
  author: mongoose.Types.ObjectId
  post: mongoose.Types.ObjectId
  parent?: mongoose.Types.ObjectId // For nested comments (replies)
  isDeleted: boolean
  createdAt: Date
  updatedAt: Date
}

const CommentSchema = new Schema<ICommentDocument>(
  {
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
      minlength: [1, 'Content must be at least 1 character'],
      maxlength: [1000, 'Content cannot exceed 1000 characters'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    parent: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
      default: null,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes
CommentSchema.index({ post: 1, createdAt: -1 })
CommentSchema.index({ author: 1, createdAt: -1 })
CommentSchema.index({ parent: 1 })

// Update post's comments count when comment is created or deleted
CommentSchema.post('save', async function() {
  if (!this.isDeleted && !this.parent) {
    await mongoose.model('Post').findByIdAndUpdate(this.post, {
      $inc: { commentsCount: 1 },
    })
  }
})

CommentSchema.pre('deleteOne', { document: true, query: false }, async function() {
  if (!this.parent) {
    await mongoose.model('Post').findByIdAndUpdate(this.post, {
      $inc: { commentsCount: -1 },
    })
  }
})

const Comment: Model<ICommentDocument> =
  mongoose.models.Comment || mongoose.model<ICommentDocument>('Comment', CommentSchema)

export default Comment
