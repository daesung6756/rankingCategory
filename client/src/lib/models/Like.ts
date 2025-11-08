import mongoose, { Schema, Model, Document } from 'mongoose'

// Like document interface
export interface ILikeDocument extends Document {
  user: mongoose.Types.ObjectId
  post: mongoose.Types.ObjectId
  createdAt: Date
}

const LikeSchema = new Schema<ILikeDocument>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// Compound index to ensure one like per user per post
LikeSchema.index({ user: 1, post: 1 }, { unique: true })
LikeSchema.index({ post: 1 })

const Like: Model<ILikeDocument> = mongoose.models.Like || mongoose.model<ILikeDocument>('Like', LikeSchema)

export default Like
