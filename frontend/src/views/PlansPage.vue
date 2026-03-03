<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <!-- 导航栏 -->
    <nav class="shadow-lg sticky top-0 z-50" style="background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); border-bottom: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <router-link to="/" class="flex items-center space-x-2 group">
            <i class="fas fa-plane-departure text-2xl text-blue-600 group-hover:text-purple-600 transition-colors"></i>
            <span class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">旅游打卡</span>
          </router-link>
          <div class="flex items-center space-x-4">
            <template v-if="authStore.isAuthenticated">
              <router-link to="/my-checkin-lists" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                <i class="fas fa-clipboard-check mr-1"></i>我的打卡清单
              </router-link>
              <router-link to="/my" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                <i class="fas fa-user-circle mr-1"></i>我的
              </router-link>
              <router-link v-if="authStore.isAdmin" to="/admin" class="text-indigo-600 hover:text-purple-600 font-bold transition-colors">
                <i class="fas fa-user-shield mr-1"></i>管理
              </router-link>
              <span class="text-gray-600">{{ authStore.user?.username }}</span>
              <button @click="handleLogout" class="btn-secondary">
                <i class="fas fa-sign-out-alt mr-2"></i>退出
              </button>
            </template>
            <template v-else>
              <router-link to="/login" class="btn-secondary">登录</router-link>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主内容 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 标题和搜索 -->
      <div class="mb-8">
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-5xl font-bold">
            <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              <i class="fas fa-map-marked-alt mr-3"></i>探索旅游计划
            </span>
          </h1>
          <router-link
            v-if="authStore.isAuthenticated"
            to="/plans/create"
            class="btn-primary transform hover:scale-110"
          >
            <i class="fas fa-plus-circle mr-2"></i>创建计划
          </router-link>
        </div>
        <p class="text-gray-700 text-xl font-medium text-center">🌍 找到最适合你的旅行目的地 ✈️</p>
      </div>

      <!-- 筛选器 -->
      <div class="card p-6 mb-8 bg-white/90 backdrop-blur-sm border border-purple-100">
        <h3 class="text-lg font-bold mb-4 flex items-center">
          <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            <i class="fas fa-filter mr-2"></i>筛选条件
          </span>
        </h3>

        <!-- 国家选择 -->
        <div class="mb-6">
          <h4 class="text-sm font-medium text-gray-700 mb-3">选择国家</h4>
          <select
            v-model="filters.country"
            @change="filters.city = ''; handleFilter()"
            class="input-field"
          >
            <option value="">全部国家</option>
            <option 
              v-for="country in countriesData" 
              :key="country.value" 
              :value="country.value"
              :disabled="!hasCountryData(country.value)"
              :class="{ 'text-gray-400': !hasCountryData(country.value), 'text-gray-900': hasCountryData(country.value) }"
            >
              {{ country.label }} {{ hasCountryData(country.value) ? `(${countryPlansCount.get(country.value)})` : '(暂无数据)' }}
            </option>
          </select>
        </div>

        <!-- 按省份分组的城市选择 -->
        <div class="mb-6">
          <h4 class="text-sm font-medium text-gray-700 mb-3">选择城市</h4>
          <CityTreeSelect
            v-model="filters.city"
            :available-cities="availableCities"
            :city-plans="cityPlansWithCount"
            @change="handleFilter"
          />
        </div>

        <!-- 天数选择 -->
        <div class="mb-6">
          <h4 class="text-sm font-medium text-gray-700 mb-3">选择天数</h4>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="day in allDays"
              :key="day"
              @click="selectDays(day)"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105',
                filters.days === day.toString()
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : availableDays.includes(day)
                  ? 'bg-white text-gray-700 hover:bg-purple-50 border border-purple-200 shadow-sm'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
              ]"
              :disabled="!availableDays.includes(day)"
            >
              {{ day }}天
            </button>
          </div>
          <button
            v-if="filters.days"
            @click="filters.days = ''; handleFilter()"
            class="mt-3 text-sm text-purple-600 hover:text-purple-700"
          >
            <i class="fas fa-times mr-1"></i>清除天数筛选
          </button>
        </div>

        <!-- 月份选择 -->
        <div class="mb-6">
          <h4 class="text-sm font-medium text-gray-700 mb-3">选择月份</h4>
          <div class="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
            <button
              v-for="month in allMonths"
              :key="month"
              @click="selectMonth(month)"
              :class="[
                'px-3 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105',
                filters.month === month.toString()
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                  : availableMonths.includes(month)
                  ? 'bg-white text-gray-700 hover:bg-green-50 border border-green-200 shadow-sm'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-50'
              ]"
              :disabled="!availableMonths.includes(month)"
            >
              {{ month }}月
            </button>
          </div>
          <button
            v-if="filters.month"
            @click="filters.month = ''; handleFilter()"
            class="mt-3 text-sm text-green-600 hover:text-green-700"
          >
            <i class="fas fa-times mr-1"></i>清除月份筛选
          </button>
        </div>

        <!-- 搜索框 -->
        <div>
          <h4 class="text-sm font-medium text-gray-700 mb-3">关键词搜索</h4>
          <div class="relative">
            <input
              v-model="filters.search"
              @input="handleFilter"
              type="text"
              placeholder="搜索城市、标题或描述..."
              class="input-field pl-10"
            />
            <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
        </div>

        <!-- 重置按钮 -->
        <div class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-600">
            <i class="fas fa-info-circle mr-1"></i>
            找到 <span class="font-bold text-blue-600">{{ plans.length }}</span> 个旅游计划
          </div>
          <button
            v-if="filters.country || filters.city || filters.days || filters.month || filters.search"
            @click="resetFilters"
            class="btn-secondary"
          >
            <i class="fas fa-redo mr-2"></i>重置所有筛选
          </button>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="text-center py-12">
        <i class="fas fa-spinner fa-spin text-4xl text-blue-600"></i>
        <p class="text-gray-600 mt-4">加载中...</p>
      </div>

      <!-- 旅游计划列表 -->
      <div v-else-if="plans.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="plan in plans"
          :key="plan._id"
          class="card overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm border border-gray-100"
        >
          <!-- 封面图 -->
          <div class="h-48 relative overflow-hidden cursor-pointer" @click="goToPlan(plan._id)">
            <img 
              :src="plan.coverImage || getCityImage(plan.city)" 
              :alt="plan.city" 
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <!-- 打卡人数提示 -->
            <div v-if="(plan as any).publicCheckInCount > 0" class="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
              <span class="text-purple-600 font-semibold text-sm">
                <i class="fas fa-users mr-1"></i>已有 {{ (plan as any).publicCheckInCount }} 人打卡
              </span>
            </div>
          </div>

          <!-- 内容 -->
          <div class="p-6">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-2">
                <span class="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-md">
                  {{ plan.country }} · {{ plan.city }}
                </span>
              </div>
              <span class="text-gray-600 text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
                <i class="far fa-calendar mr-1"></i>{{ plan.days }}天
              </span>
            </div>

            <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-purple-600" @click="goToPlan(plan._id)">
              {{ plan.title }}
            </h3>

            <p class="text-gray-600 text-sm mb-4 line-clamp-3">
              {{ plan.description }}
            </p>

            <!-- 标签 -->
            <div v-if="plan.tags && plan.tags.length > 0" class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tag in plan.tags.slice(0, 3)"
                :key="tag"
                class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
              >
                {{ tag }}
              </span>
            </div>

            <!-- 底部信息 -->
            <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
              <div v-if="plan.weather">
                <i class="fas fa-temperature-low mr-1"></i>
                {{ plan.weather.minTemp }}℃ - {{ plan.weather.maxTemp }}℃
              </div>
              <div v-if="plan.budget">
                <i class="fas fa-coins mr-1"></i>
                ¥{{ plan.budget.min }} - {{ plan.budget.max }}
              </div>
              <div class="flex items-center text-red-500">
                <i class="fas fa-heart mr-1"></i>
                {{ plan.likeCount || 0 }}
              </div>
            </div>

            <!-- 操作按钮 -->
            <div class="flex gap-2">
              <button 
                @click="goToPlan(plan._id)"
                class="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <i class="fas fa-eye mr-1"></i>查看详情
              </button>
              <button 
                v-if="authStore.isAuthenticated"
                @click="handleCopyPlan(plan._id)"
                class="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <i class="fas fa-copy mr-1"></i>复制到我的
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else class="text-center py-12">
        <i class="fas fa-search text-6xl text-gray-300 mb-4"></i>
        <p class="text-xl text-gray-500">没有找到符合条件的旅游计划</p>
        <button @click="resetFilters" class="btn-primary mt-4">
          <i class="fas fa-redo mr-2"></i>重置筛选
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, unref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useTravelPlanStore } from '@/stores/travelPlan'
import CityTreeSelect from '@/components/CityTreeSelect.vue'
import { countriesData } from '@/data/countries'
import { travelPlanApi } from '@/api/travelPlan'
import type { TravelPlan } from '@/api/travelPlan'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const travelPlanStore = useTravelPlanStore()

const filters = ref({
  country: (route.query.country as string) || '',
  city: (route.query.city as string) || '',
  days: '',
  month: '',
  search: '',
})

// 使用 storeToRefs 保持响应性
const { plans, allPlans, cities, daysOptions, monthOptions, loading } = storeToRefs(travelPlanStore)

// 所有天数选项 (1-10天)
const allDays = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

// 所有月份选项 (1-12月)
const allMonths = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])

// 可用的城市（有数据的城市 - 基于全部数据）
const availableCities = computed(() => unref(cities))

// 可用的天数（有数据的天数 - 基于全部数据）
const availableDays = computed(() => unref(daysOptions))

// 可用的月份（有数据的月份 - 基于全部数据）
const availableMonths = computed(() => unref(monthOptions))

// 国家计划数量统计
const countryPlansCount = computed(() => {
  const countryCountMap = new Map<string, number>()
  allPlans.value.forEach((plan: TravelPlan) => {
    const count = countryCountMap.get(plan.country) || 0
    countryCountMap.set(plan.country, count + 1)
  })
  return countryCountMap
})

// 检查国家是否有数据
const hasCountryData = (countryValue: string) => {
  return (countryPlansCount.value.get(countryValue) || 0) > 0
}

// 城市计划数量（供树形选择组件使用 - 基于全部数据）
const cityPlansWithCount = computed(() => {
  const cityCountMap = new Map<string, number>()
  // 使用 allPlans 而不是 plans，确保显示全部数据的统计
  allPlans.value.forEach((plan: TravelPlan) => {
    const count = cityCountMap.get(plan.city) || 0
    cityCountMap.set(plan.city, count + 1)
  })
  return Array.from(cityCountMap.entries()).map(([city, count]) => ({
    city,
    count,
  }))
})

// 选择天数
const selectDays = (day: number) => {
  if (!availableDays.value.includes(day)) return
  filters.value.days = day.toString()
  handleFilter()
}

// 选择月份
const selectMonth = (month: number) => {
  if (!availableMonths.value.includes(month)) return
  filters.value.month = month.toString()
  handleFilter()
}

const handleFilter = () => {
  const query: any = {}
  if (filters.value.country) query.country = filters.value.country
  if (filters.value.city) query.city = filters.value.city
  if (filters.value.days) query.days = parseInt(filters.value.days)
  if (filters.value.month) query.month = parseInt(filters.value.month)
  if (filters.value.search) query.search = filters.value.search

  travelPlanStore.fetchPlans(query)
}

const resetFilters = () => {
  filters.value = { country: '', city: '', days: '', month: '', search: '' }
  // 重置后显示所有计划
  travelPlanStore.fetchPlans()
}

const goToPlan = (id: string) => {
  router.push(`/plans/${id}`)
}

const handleCopyPlan = async (id: string) => {
  try {
    const response = await travelPlanApi.copy(id)
    if (response.data.success) {
      alert(`✨ ${response.data.message}\n\n📝 您可以在"我的"页面中查看和编辑复制的计划。`)
      router.push('/my')
    }
  } catch (error: any) {
    console.error('复制计划失败:', error)
    console.error('错误响应:', error.response)
    const errorMsg = error.response?.data?.message || error.message || '复制计划失败，请稍后重试'
    alert(`❌ ${errorMsg}`)
  }
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

// 城市图片映射
const cityImageMap: Record<string, string> = {
  '北京': 'https://images.unsplash.com/photo-1591522811280-a8759970b03f?w=800&h=600&fit=crop',
  '上海': 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=800&h=600&fit=crop',
  '成都': 'https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=800&h=600&fit=crop',
  '杭州': 'https://images.unsplash.com/photo-1559564484-e48bf46f3b2e?w=800&h=600&fit=crop',
  '重庆': 'https://images.unsplash.com/photo-1537495329792-41ae41ad3bf0?w=800&h=600&fit=crop',
  '西安': 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop',
  '广州': 'https://images.unsplash.com/photo-1529415983277-97156a9fb6e3?w=800&h=600&fit=crop',
  '深圳': 'https://images.unsplash.com/photo-1508923567004-3a6b8004f3d7?w=800&h=600&fit=crop',
  '东京': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop',
  '巴黎': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
  '纽约': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
  '伦敦': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop',
}

const getCityImage = (cityName: string): string => {
  return cityImageMap[cityName] || 'https://picsum.photos/seed/default/600/400'
}

onMounted(async () => {
  // 首先加载所有计划（不带筛选条件）以填充 allPlans
  await travelPlanStore.fetchAllPlans()
  
  // 然后加载筛选选项
  await Promise.all([
    travelPlanStore.fetchCities(),
    travelPlanStore.fetchDaysOptions(),
    travelPlanStore.fetchMonthOptions(),
  ])
  
  // 如果URL中有筛选条件，应用筛选
  if (filters.value.city || filters.value.days || filters.value.month || filters.value.search) {
    handleFilter()
  } else {
    // 如果没有筛选条件，显示所有计划
    await travelPlanStore.fetchPlans()
  }
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
