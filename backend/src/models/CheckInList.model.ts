import mongoose, { Document, Schema } from 'mongoose';

// 打卡活动接口
export interface ICheckInActivity {
  time: string;
  description: string;
  location?: string;
  price?: string;
  tips?: string;
  checked: boolean;          // 是否已打卡
  checkedAt?: Date;          // 打卡时间
  photos: string[];          // 打卡照片
  note?: string;             // 打卡笔记
}

// 打卡日计划接口
export interface ICheckInDay {
  day: number;
  date?: string;
  title: string;
  description?: string;
  morning: ICheckInActivity[];
  afternoon: ICheckInActivity[];
  evening: ICheckInActivity[];
  meals?: {
    breakfast?: string;
    lunch?: string;
    dinner?: string;
  };
  accommodation?: string;
  transportation?: string;
  budget?: number;
}

// 打卡清单接口
export interface ICheckInList extends Document {
  userId: mongoose.Types.ObjectId;     // 用户ID
  planId: mongoose.Types.ObjectId;     // 来源计划ID
  
  // 复制自原计划的基本信息
  country: string;
  city: string;
  days: number;
  month?: number;
  title: string;
  description: string;
  coverImage?: string;
  
  // 打卡行程（带打卡状态的副本）
  checkInDays: ICheckInDay[];
  
  // 统计信息
  totalActivities: number;       // 总活动数
  checkedActivities: number;     // 已打卡活动数
  progress: number;              // 完成进度(%)
  
  // 状态
  status: 'ongoing' | 'completed';  // ongoing: 进行中, completed: 已完成
  
  // 公开和审核
  isPublic: boolean;                 // 是否设置为公开
  submissionStatus: 'private' | 'pending' | 'approved' | 'rejected';  // private: 私有, pending: 待审核, approved: 已通过, rejected: 已拒绝
  rejectionReason?: string;          // 拒绝原因
  
  // 点赞
  likes: mongoose.Types.ObjectId[];  // 点赞用户ID列表
  likeCount: number;                 // 点赞数量
  
  createdAt: Date;
  updatedAt: Date;
}

const checkInActivitySchema = new Schema<ICheckInActivity>({
  time: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  price: String,
  tips: String,
  checked: { type: Boolean, default: false },
  checkedAt: Date,
  photos: { type: [String], default: [] },
  note: String,
});

const checkInDaySchema = new Schema<ICheckInDay>({
  day: { type: Number, required: true },
  date: String,
  title: { type: String, required: true },
  description: String,
  morning: { type: [checkInActivitySchema], default: [] },
  afternoon: { type: [checkInActivitySchema], default: [] },
  evening: { type: [checkInActivitySchema], default: [] },
  meals: {
    breakfast: String,
    lunch: String,
    dinner: String,
  },
  accommodation: String,
  transportation: String,
  budget: Number,
});

const checkInListSchema = new Schema<ICheckInList>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    planId: {
      type: Schema.Types.ObjectId,
      ref: 'TravelPlan',
      required: true,
      index: true,
    },
    country: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
      index: true,
    },
    days: {
      type: Number,
      required: true,
    },
    month: Number,
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    coverImage: String,
    checkInDays: {
      type: [checkInDaySchema],
      required: true,
    },
    totalActivities: {
      type: Number,
      required: true,
      default: 0,
    },
    checkedActivities: {
      type: Number,
      default: 0,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: ['ongoing', 'completed'],
      default: 'ongoing',
      index: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    submissionStatus: {
      type: String,
      enum: ['private', 'pending', 'approved', 'rejected'],
      default: 'private',
      index: true,
    },
    rejectionReason: String,
    likes: {
      type: [Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
    likeCount: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// 创建复合索引：用户ID + 状态
checkInListSchema.index({ userId: 1, status: 1 });

// 创建唯一索引：防止同一用户对同一计划创建多个打卡清单
checkInListSchema.index({ userId: 1, planId: 1 }, { unique: true });

export const CheckInList = mongoose.model<ICheckInList>('CheckInList', checkInListSchema);
