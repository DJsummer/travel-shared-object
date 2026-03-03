import apiClient from './client'

export interface CheckInActivity {
  time: string
  description: string
  location?: string
  price?: string
  tips?: string
  checked: boolean
  checkedAt?: string
  photos: string[]
  note?: string
}

export interface CheckInDay {
  day: number
  date?: string
  title: string
  description?: string
  morning: CheckInActivity[]
  afternoon: CheckInActivity[]
  evening: CheckInActivity[]
  meals?: {
    breakfast?: string
    lunch?: string
    dinner?: string
  }
  accommodation?: string
  transportation?: string
  budget?: number
}

export interface CheckInList {
  _id: string
  userId: string | { _id: string; username: string }
  planId: string | { _id: string; title: string; city: string }
  country: string
  city: string
  days: number
  month?: number
  title: string
  description: string
  coverImage?: string
  checkInDays: CheckInDay[]
  totalActivities: number
  checkedActivities: number
  progress: number
  status: 'ongoing' | 'completed'
  isPublic: boolean
  submissionStatus: 'private' | 'pending' | 'approved' | 'rejected'
  rejectionReason?: string
  likes: string[]
  likeCount: number
  createdAt: string
  updatedAt: string
}

export const checkInListApi = {
  // 从计划创建打卡清单
  createFromPlan: (planId: string) =>
    apiClient.post<{ success: boolean; message: string; data: CheckInList }>(
      `/checkin-lists/plan/${planId}`
    ),

  // 获取我的打卡清单
  getMyLists: (status?: 'ongoing' | 'completed') =>
    apiClient.get<{ success: boolean; data: CheckInList[] }>('/checkin-lists/my', {
      params: status ? { status } : undefined,
    }),

  // 获取打卡清单详情
  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: CheckInList }>(`/checkin-lists/${id}`),

  // 更新打卡活动
  updateActivity: (
    id: string,
    data: {
      day: number
      period: 'morning' | 'afternoon' | 'evening'
      activityIndex: number
      checked?: boolean
      photos?: string[]
      note?: string
    }
  ) =>
    apiClient.put<{ success: boolean; message: string; data: CheckInList }>(
      `/checkin-lists/${id}/activity`,
      data
    ),

  // 更新封面图片
  updateCover: (id: string, coverImage: string) =>
    apiClient.put<{ success: boolean; message: string; data: CheckInList }>(
      `/checkin-lists/${id}/cover`,
      { coverImage }
    ),

  // 提交审核
  submitForReview: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: CheckInList }>(
      `/checkin-lists/${id}/submit`
    ),

  // 取消公开
  cancelPublic: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: CheckInList }>(
      `/checkin-lists/${id}/cancel-public`
    ),

  // 获取计划的公开打卡清单
  getPublicListsByPlan: (planId: string) =>
    apiClient.get<{ success: boolean; data: CheckInList[] }>(
      `/checkin-lists/plan/${planId}/public`
    ),

  // 点赞
  like: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: { likeCount: number } }>(
      `/checkin-lists/${id}/like`
    ),

  // 取消点赞
  unlike: (id: string) =>
    apiClient.delete<{ success: boolean; message: string; data: { likeCount: number } }>(
      `/checkin-lists/${id}/like`
    ),

  // 检查点赞状态
  checkLikeStatus: (id: string) =>
    apiClient.get<{ success: boolean; data: { hasLiked: boolean } }>(
      `/checkin-lists/${id}/like-status`
    ),

  // 删除打卡清单
  delete: (id: string) =>
    apiClient.delete<{ success: boolean; message: string }>(`/checkin-lists/${id}`),

  // 检查是否已加入
  checkIfJoined: (planId: string) =>
    apiClient.get<{ success: boolean; joined: boolean; checkInListId?: string }>(
      `/checkin-lists/plan/${planId}/check`
    ),
}
