import mongoose, { Schema, Model, Document } from 'mongoose'

export type NotificationType = 
  | 'comment' // 내 게시글에 댓글
  | 'reply' // 내 댓글에 답글
  | 'like' // 내 게시글에 좋아요
  | 'mention' // 댓글에서 멘션

// Notification document interface
export interface INotificationDocument extends Document {
  recipient: mongoose.Types.ObjectId // 알림 받을 사용자
  sender: mongoose.Types.ObjectId // 알림을 발생시킨 사용자
  type: NotificationType
  post?: mongoose.Types.ObjectId // 관련 게시글
  comment?: mongoose.Types.ObjectId // 관련 댓글
  isRead: boolean
  createdAt: Date
  updatedAt: Date
}

const NotificationSchema = new Schema<INotificationDocument>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['comment', 'reply', 'like', 'mention'],
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: 'Post',
    },
    comment: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes
NotificationSchema.index({ recipient: 1, createdAt: -1 })
NotificationSchema.index({ recipient: 1, isRead: 1 })

// Prevent model recompilation in development
const Notification: Model<INotificationDocument> = 
  mongoose.models.Notification || mongoose.model<INotificationDocument>('Notification', NotificationSchema)

export default Notification
