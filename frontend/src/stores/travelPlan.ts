import { defineStore } from 'pinia'
import { ref } from 'vue'
import { travelPlanApi, type TravelPlan, type TravelPlanQuery } from '@/api/travelPlan'

export const useTravelPlanStore = defineStore('travelPlan', () => {
  const plans = ref<TravelPlan[]>([]) // 当前筛选后的计划
  const allPlans = ref<TravelPlan[]>([]) // 所有计划（未筛选）
  const currentPlan = ref<TravelPlan | null>(null)
  const cities = ref<string[]>([])
  const daysOptions = ref<number[]>([])
  const monthOptions = ref<number[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 获取所有旅游计划
  const fetchPlans = async (query?: TravelPlanQuery) => {
    loading.value = true
    error.value = null
    try {
      const response = await travelPlanApi.getAll(query)
      if (response.data.success) {
        plans.value = response.data.data
        // 如果没有筛选条件，更新 allPlans
        if (!query || (!query.city && !query.days && !query.month && !query.search)) {
          allPlans.value = response.data.data
        }
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || '获取旅游计划失败'
    } finally {
      loading.value = false
    }
  }

  // 获取所有计划（不带筛选，用于初始化 allPlans）
  const fetchAllPlans = async () => {
    try {
      const response = await travelPlanApi.getAll()
      if (response.data.success) {
        allPlans.value = response.data.data
      }
    } catch (err: any) {
      console.error('获取所有计划失败:', err)
    }
  }

  // 获取单个旅游计划详情
  const fetchPlanById = async (id: string) => {
    loading.value = true
    error.value = null
    try {
      const response = await travelPlanApi.getById(id)
      if (response.data.success) {
        currentPlan.value = response.data.data
        return response.data.data
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || '获取旅游计划详情失败'
      return null
    } finally {
      loading.value = false
    }
  }

  // 获取城市列表
  const fetchCities = async () => {
    try {
      const response = await travelPlanApi.getCities()
      if (response.data.success) {
        cities.value = response.data.data
      }
    } catch (err: any) {
      console.error('获取城市列表失败:', err)
    }
  }

  // 获取天数选项
  const fetchDaysOptions = async () => {
    try {
      const response = await travelPlanApi.getDaysOptions()
      if (response.data.success) {
        daysOptions.value = response.data.data
      }
    } catch (err: any) {
      console.error('获取天数选项失败:', err)
    }
  }

  // 获取月份选项
  const fetchMonthOptions = async () => {
    try {
      const response = await travelPlanApi.getMonthOptions()
      if (response.data.success) {
        monthOptions.value = response.data.data
      }
    } catch (err: any) {
      console.error('获取月份选项失败:', err)
    }
  }

  // 创建旅游计划
  const createPlan = async (data: Partial<TravelPlan>) => {
    loading.value = true
    error.value = null
    try {
      const response = await travelPlanApi.create(data)
      if (response.data.success) {
        await fetchPlans()
        return { success: true, data: response.data.data }
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || '创建旅游计划失败'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  return {
    plans,
    allPlans,
    currentPlan,
    cities,
    daysOptions,
    monthOptions,
    loading,
    error,
    fetchPlans,
    fetchAllPlans,
    fetchPlanById,
    fetchCities,
    fetchDaysOptions,
    fetchMonthOptions,
    createPlan,
  }
})
