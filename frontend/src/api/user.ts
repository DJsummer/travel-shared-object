import apiClient from './client'
import { TravelPlan } from './travelPlan'

export interface UserInfo {
  _id: string
  username: string
  email: string
  role: 'user' | 'admin'
  favorites: string[]
  createdAt: string
  updatedAt: string
}

export const userApi = {
  // 获取用户信息
  getUserInfo: () =>
    apiClient.get<{ success: boolean; data: UserInfo }>('/users/info'),

  // 修改密码
  changePassword: (oldPassword: string, newPassword: string) =>
    apiClient.put<{ success: boolean; message: string }>('/users/change-password', {
      oldPassword,
      newPassword,
    }),

  // 添加收藏
  addFavorite: (planId: string) =>
    apiClient.post<{ success: boolean; message: string }>('/users/favorites', { planId }),

  // 取消收藏
  removeFavorite: (planId: string) =>
    apiClient.delete<{ success: boolean; message: string }>(`/users/favorites/${planId}`),

  // 获取收藏列表
  getFavorites: () =>
    apiClient.get<{ success: boolean; data: TravelPlan[] }>('/users/favorites'),

  // 检查是否已收藏
  checkFavorite: (planId: string) =>
    apiClient.get<{ success: boolean; isFavorite: boolean }>(`/users/favorites/check/${planId}`),

  // 获取我的计划
  getMyPlans: () =>
    apiClient.get<{ success: boolean; count: number; data: TravelPlan[] }>('/users/my-plans'),
}
