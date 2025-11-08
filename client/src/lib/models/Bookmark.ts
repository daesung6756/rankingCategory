import mongoose, { Schema, Model, Document } from 'mongoose'

// Bookmark document interface
export interface IBookmarkDocument extends Document {
  user: mongoose.Types.ObjectId
  post: mongoose.Types.ObjectId
  createdAt: Date
}

const BookmarkSchema = new Schema<IBookmarkDocument>(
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

// Compound index to ensure one bookmark per user per post
BookmarkSchema.index({ user: 1, post: 1 }, { unique: true })
BookmarkSchema.index({ post: 1 })

const Bookmark: Model<IBookmarkDocument> = mongoose.models.Bookmark || mongoose.model<IBookmarkDocument>('Bookmark', BookmarkSchema)

export default Bookmark
