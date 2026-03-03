import apiClient from './client'

export interface Activity {
  time: string
  description: string
  location?: string
  price?: string
  tips?: string
}

export interface DayPlan {
  day: number
  date?: string
  title: string
  description?: string
  morning?: Activity[]
  afternoon?: Activity[]
  evening?: Activity[]
  meals?: {
    breakfast?: string
    lunch?: string
    dinner?: string
  }
  accommodation?: string
  transportation?: string
  budget?: number
}

export interface TravelPlan {
  _id: string
  country: string
  city: string
  days: number
  month?: number // 月份 (1-12)
  title: string
  description: string
  coverImage?: string
  season?: string
  bestTime?: string
  weather?: {
    minTemp: number
    maxTemp: number
    description: string
  }
  budget?: {
    min: number
    max: number
    currency: string
  }
  transportation?: string[]
  tags?: string[]
  dayPlans?: DayPlan[]
  highlights?: string[]
  tips?: string[]
  submissionStatus: 'draft' | 'pending' | 'approved' | 'rejected'
  isPublic: boolean
  submittedAt?: string
  reviewedAt?: string
  rejectionReason?: string
  // 点赞相关
  likes?: string[]
  likeCount: number
  createdAt: string
  updatedAt: string
}

export interface TravelPlanQuery {
  country?: string
  city?: string
  days?: number
  month?: number
  minDays?: number
  maxDays?: number
  search?: string
}

export const travelPlanApi = {
  getAll: (params?: TravelPlanQuery) =>
    apiClient.get<{ success: boolean; count: number; data: TravelPlan[] }>('/travel-plans', {
      params,
    }),

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: TravelPlan }>(`/travel-plans/${id}`),

  getCountries: () =>
    apiClient.get<{ success: boolean; data: string[] }>('/travel-plans/countries'),

  getCities: (country?: string) =>
    apiClient.get<{ success: boolean; data: string[] }>('/travel-plans/cities', {
      params: country ? { country } : undefined,
    }),

  getDaysOptions: () => apiClient.get<{ success: boolean; data: number[] }>('/travel-plans/days'),

  getMonthOptions: () => apiClient.get<{ success: boolean; data: number[] }>('/travel-plans/months'),

  create: (data: Partial<TravelPlan>) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>('/travel-plans', data),

  update: (id: string, data: Partial<TravelPlan>) =>
    apiClient.put<{ success: boolean; message: string; data: TravelPlan }>(`/travel-plans/${id}`, data),

  submitForReview: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/travel-plans/${id}/submit`
    ),

  copy: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/travel-plans/${id}/copy`
    ),

  getMySubmissions: () =>
    apiClient.get<{ success: boolean; data: TravelPlan[] }>('/travel-plans/user/my-submissions'),

  setCompletedVersionPublic: (id: string, isPublic: boolean) =>
    apiClient.put<{ success: boolean; message: string; data: TravelPlan }>(
      `/travel-plans/${id}/completed-version/public`,
      { isPublic }
    ),

  // 点赞相关
  like: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: { likeCount: number; hasLiked: boolean } }>(
      `/travel-plans/${id}/like`
    ),

  unlike: (id: string) =>
    apiClient.delete<{ success: boolean; message: string; data: { likeCount: number; hasLiked: boolean } }>(
      `/travel-plans/${id}/like`
    ),

  checkLikeStatus: (id: string) =>
    apiClient.get<{ success: boolean; hasLiked: boolean; likeCount: number }>(
      `/travel-plans/${id}/like-status`
    ),
}
