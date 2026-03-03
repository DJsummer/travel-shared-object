import apiClient from './client'
import type { TravelPlan } from './travelPlan'
import type { CheckInList } from './checkInList'

export interface User {
  _id: string
  username: string
  email: string
  role: 'user' | 'admin'
}

export const adminApi = {
  // 获取待审核的计划
  getPendingPlans: () =>
    apiClient.get<{ success: boolean; data: TravelPlan[] }>('/admin/pending-plans'),

  // 获取已审核的计划
  getReviewedPlans: () =>
    apiClient.get<{ success: boolean; data: TravelPlan[] }>('/admin/reviewed-plans'),

  // 审核通过
  approvePlan: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/admin/plans/${id}/approve`
    ),

  // 审核拒绝
  rejectPlan: (id: string, reason: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/admin/plans/${id}/reject`,
      { reason }
    ),

  // 获取待审核的完成版
  getPendingCompletedVersions: () =>
    apiClient.get<{ success: boolean; data: TravelPlan[] }>('/admin/pending-completed-versions'),

  // 审核通过完成版
  approveCompletedVersion: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/admin/completed-versions/${id}/approve`
    ),

  // 审核拒绝完成版
  rejectCompletedVersion: (id: string, reason: string) =>
    apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
      `/admin/completed-versions/${id}/reject`,
      { reason }
    ),

  // 获取待审核的打卡清单
  getPendingCheckInLists: () =>
    apiClient.get<{ success: boolean; data: CheckInList[] }>('/admin/pending-checkin-lists'),

  // 审核通过打卡清单
  approveCheckInList: (id: string) =>
    apiClient.post<{ success: boolean; message: string; data: CheckInList }>(
      `/admin/checkin-lists/${id}/approve`
    ),

  // 审核拒绝打卡清单
  rejectCheckInList: (id: string, reason: string) =>
    apiClient.post<{ success: boolean; message: string; data: CheckInList }>(
      `/admin/checkin-lists/${id}/reject`,
      { reason }
    ),
}
