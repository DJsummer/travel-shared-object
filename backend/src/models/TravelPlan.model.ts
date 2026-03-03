import mongoose, { Document, Schema } from 'mongoose';

// 行程接口
export interface IActivity {
  time: string;
  description: string;
  location?: string;
  price?: string;
  tips?: string;
}

// 完成版活动（带打卡数据）
export interface ICompletedActivity extends IActivity {
  photos?: string[];      // 打卡照片
  actualNote?: string;    // 实际体验笔记
  completed?: boolean;    // 是否完成
  completedAt?: Date;     // 完成时间
}

// 每日行程接口
export interface IDayPlan {
  day: number;
  date?: string;
  title: string;
  description?: string;
  morning?: IActivity[];
  afternoon?: IActivity[];
  evening?: IActivity[];
  meals?: {
    breakfast?: string;
    lunch?: string;
    dinner?: string;
  };
  accommodation?: string;
  transportation?: string;
  budget?: number;
}

// 完成版每日行程（带打卡数据）
export interface ICompletedDayPlan extends IDayPlan {
  morning?: ICompletedActivity[];
  afternoon?: ICompletedActivity[];
  evening?: ICompletedActivity[];
  dayNote?: string;           // 当天总结
  dayPhotos?: string[];       // 当天精选照片
}

// 旅游计划接口
export interface ITravelPlan extends Document {
  country: string; // 国家
  city: string;
  days: number;
  month?: number; // 月份 (1-12)
  title: string;
  description: string;
  coverImage?: string;
  season?: string;
  bestTime?: string;
  weather?: {
    minTemp: number;
    maxTemp: number;
    description: string;
  };
  budget?: {
    min: number;
    max: number;
    currency: string;
  };
  transportation?: string[];
  tags?: string[];
  dayPlans: IDayPlan[];
  highlights?: string[];
  tips?: string[];
  createdBy?: mongoose.Types.ObjectId;
  submissionStatus: 'draft' | 'pending' | 'approved' | 'rejected';
  isPublic: boolean;
  submittedAt?: Date;
  reviewedAt?: Date;
  rejectionReason?: string;
  // 点赞相关
  likes: mongoose.Types.ObjectId[];  // 点赞用户ID数组
  likeCount: number;                 // 点赞数（冗余字段，提高查询效率）
  // 完成版相关字段
  hasCompletedVersion?: boolean;           // 是否有完成版
  completedVersion?: {
    completedBy: mongoose.Types.ObjectId;  // 完成者ID
    completedDayPlans: ICompletedDayPlan[]; // 完成版行程（带打卡数据）
    overallReview?: string;                // 总体评价
    overallPhotos?: string[];              // 精选照片
    completedAt: Date;                     // 完成时间
    isPublic: boolean;                     // 完成版是否公开
    publicStatus: 'private' | 'pending' | 'approved' | 'rejected'; // 完成版审核状态
    rejectionReason?: string;              // 完成版拒绝原因
  };
  createdAt: Date;
  updatedAt: Date;
}

const activitySchema = new Schema<IActivity>({
  time: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  price: String,
  tips: String,
});

const completedActivitySchema = new Schema<ICompletedActivity>({
  time: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  price: String,
  tips: String,
  photos: [String],
  actualNote: String,
  completed: Boolean,
  completedAt: Date,
});

const dayPlanSchema = new Schema<IDayPlan>({
  day: { type: Number, required: true },
  date: String,
  title: { type: String, required: true },
  description: String,
  morning: [activitySchema],
  afternoon: [activitySchema],
  evening: [activitySchema],
  meals: {
    breakfast: String,
    lunch: String,
    dinner: String,
  },
  accommodation: String,
  transportation: String,
  budget: Number,
});

const completedDayPlanSchema = new Schema<ICompletedDayPlan>({
  day: { type: Number, required: true },
  date: String,
  title: { type: String, required: true },
  description: String,
  morning: [completedActivitySchema],
  afternoon: [completedActivitySchema],
  evening: [completedActivitySchema],
  meals: {
    breakfast: String,
    lunch: String,
    dinner: String,
  },
  accommodation: String,
  transportation: String,
  budget: Number,
  dayNote: String,
  dayPhotos: [String],
});

const travelPlanSchema = new Schema<ITravelPlan>(
  {
    country: {
      type: String,
      required: [true, '国家不能为空'],
      trim: true,
      index: true,
      default: '中国',
    },
    city: {
      type: String,
      required: [true, '城市名称不能为空'],
      trim: true,
      index: true,
    },
    days: {
      type: Number,
      required: [true, '天数不能为空'],
      min: [1, '天数至少为1天'],
      max: [30, '天数最多为30天'],
      index: true,
    },
    month: {
      type: Number,
      min: [1, '月份至少为1'],
      max: [12, '月份最多为12'],
      index: true,
    },
    title: {
      type: String,
      required: [true, '标题不能为空'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, '描述不能为空'],
    },
    coverImage: String,
    season: String,
    bestTime: String,
    weather: {
      minTemp: Number,
      maxTemp: Number,
      description: String,
    },
    budget: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'CNY' },
    },
    transportation: [String],
    tags: [String],
    dayPlans: {
      type: [dayPlanSchema],
      required: true,
      validate: {
        validator: function (plans: IDayPlan[]) {
          return plans.length > 0;
        },
        message: '至少需要一天的行程安排',
      },
    },
    highlights: [String],
    tips: [String],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    submissionStatus: {
      type: String,
      enum: ['draft', 'pending', 'approved', 'rejected'],
      default: 'draft',
      index: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
      index: true,
    },
    submittedAt: Date,
    reviewedAt: Date,
    rejectionReason: String,
    // 点赞相关
    likes: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    likeCount: {
      type: Number,
      default: 0,
      index: true,  // 支持按热度排序
    },
    // 完成版相关字段
    hasCompletedVersion: {
      type: Boolean,
      default: false,
      index: true,
    },
    completedVersion: {
      completedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
      completedDayPlans: [completedDayPlanSchema],
      overallReview: String,
      overallPhotos: [String],
      completedAt: Date,
      isPublic: {
        type: Boolean,
        default: false,
      },
      publicStatus: {
        type: String,
        enum: ['private', 'pending', 'approved', 'rejected'],
        default: 'private',
      },
      rejectionReason: String,
    },
  },
  {
    timestamps: true,
  }
);

// 复合索引
travelPlanSchema.index({ country: 1, city: 1 });
travelPlanSchema.index({ city: 1, days: 1 });
travelPlanSchema.index({ city: 1, days: 1, month: 1 });
travelPlanSchema.index({ 'completedVersion.isPublic': 1, 'completedVersion.publicStatus': 1 });
travelPlanSchema.index({ hasCompletedVersion: 1, 'completedVersion.publicStatus': 1 });

export const TravelPlan = mongoose.model<ITravelPlan>('TravelPlan', travelPlanSchema);
