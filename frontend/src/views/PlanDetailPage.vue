<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 导航栏 -->
    <nav class="shadow-lg sticky top-0 z-50" style="background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); border-bottom: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <router-link to="/" class="flex items-center space-x-2">
            <i class="fas fa-plane-departure text-2xl text-blue-600"></i>
            <span class="text-xl font-bold text-gray-800">旅游打卡</span>
          </router-link>
          <div class="flex items-center space-x-4">
            <router-link to="/plans" class="text-gray-700 hover:text-blue-600">
              <i class="fas fa-arrow-left mr-2"></i>返回列表
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- 加载状态 -->
    <div v-if="loading" class="text-center py-20">
      <i class="fas fa-spinner fa-spin text-5xl text-blue-600"></i>
      <p class="text-gray-600 mt-4">加载中...</p>
    </div>

    <!-- 计划详情 -->
    <div v-else-if="plan" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 标题卡片 -->
      <div class="card p-8 mb-6">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center space-x-3 mb-4">
              <span class="bg-blue-100 text-blue-800 text-lg font-semibold px-4 py-2 rounded-full">
                {{ plan.country }} · {{ plan.city }}
              </span>
              <span class="bg-purple-100 text-purple-800 text-lg font-semibold px-4 py-2 rounded-full">
                <i class="far fa-calendar mr-2"></i>{{ plan.days }}天
              </span>
              <span v-if="plan.month" class="bg-green-100 text-green-800 text-lg font-semibold px-4 py-2 rounded-full">
                <i class="far fa-calendar-alt mr-2"></i>{{ plan.month }}月
              </span>
            </div>
            <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ plan.title }}</h1>
            <p class="text-gray-600 text-lg">{{ plan.description }}</p>
          </div>
          <div v-if="authStore.isAuthenticated" class="ml-4 flex gap-3">
            <button
              @click="toggleLike"
              :disabled="likeLoading"
              :class="[
                'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110',
                hasLiked
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-red-500'
              ]"
            >
              <i :class="['mr-2', hasLiked ? 'fas fa-heart' : 'far fa-heart']"></i>
              {{ hasLiked ? '已点赞' : '点赞' }} ({{ likeCount }})
            </button>
            <button
              v-if="!hasJoinedCheckIn"
              @click="handleJoinCheckIn"
              :disabled="checkInLoading"
              class="px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110 bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg"
            >
              <i class="fas fa-check-circle mr-2"></i>
              {{ checkInLoading ? '加入中...' : '加入打卡清单' }}
            </button>
            <button
              v-else
              @click="goToCheckIn"
              class="px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110 bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg"
            >
              <i class="fas fa-tasks mr-2"></i>
              查看打卡清单
            </button>
            <button
              @click="handleCopyPlan"
              class="px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-110 bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg"
            >
              <i class="fas fa-copy mr-2"></i>
              复制到我的
            </button>
          </div>
          <div v-else class="ml-4">
            <div class="flex items-center text-red-500 text-lg">
              <i class="fas fa-heart mr-2"></i>
              {{ likeCount }}
            </div>
          </div>
        </div>
      </div>

      <!-- 概览信息 -->
      <div v-if="plan.weather || plan.budget" class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div v-if="plan.weather" class="card p-6">
          <h3 class="text-lg font-bold text-gray-800 mb-4">
            <i class="fas fa-temperature-low text-red-500 mr-2"></i>天气概况
          </h3>
          <div class="flex justify-between items-end">
            <div class="text-center">
              <p class="text-gray-500 text-sm">最低</p>
              <p class="text-3xl font-bold text-red-500">{{ plan.weather.minTemp }}℃</p>
            </div>
            <div class="text-center">
              <p class="text-gray-500 text-sm">最高</p>
              <p class="text-3xl font-bold text-red-500">{{ plan.weather.maxTemp }}℃</p>
            </div>
          </div>
        </div>

        <div v-if="plan.budget" class="card p-6">
          <h3 class="text-lg font-bold text-gray-800 mb-4">
            <i class="fas fa-coins text-yellow-500 mr-2"></i>预算范围
          </h3>
          <div class="flex justify-center items-center">
            <p class="text-3xl font-bold text-blue-600">
              ¥{{ plan.budget.min }} - {{ plan.budget.max }}
            </p>
          </div>
        </div>
      </div>

      <!-- 行程亮点 -->
      <div v-if="plan.highlights && plan.highlights.length > 0" class="card p-6 mb-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          <i class="fas fa-star text-yellow-500 mr-3"></i>行程亮点
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div
            v-for="(highlight, index) in plan.highlights"
            :key="index"
            class="bg-yellow-50 p-4 rounded-lg"
          >
            <i class="fas fa-check-circle text-yellow-600 mr-2"></i>
            <span class="text-gray-800">{{ highlight }}</span>
          </div>
        </div>
      </div>

      <!-- 打卡分享区域 -->
      <div v-if="publicCheckInLists.length > 0" class="mb-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          <i class="fas fa-users text-purple-600 mr-3"></i>打卡分享 ({{ publicCheckInLists.length }})
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="checkInList in publicCheckInLists"
            :key="checkInList._id"
            class="card p-5 hover:shadow-lg transition-shadow cursor-pointer"
            @click="goToCheckInDetail(checkInList._id)"
          >
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center gap-2">
                <i class="fas fa-user-circle text-2xl text-gray-400"></i>
                <div>
                  <p class="font-semibold text-gray-900">
                    {{ typeof checkInList.userId === 'object' ? checkInList.userId.username : '用户' }}
                  </p>
                  <p class="text-xs text-gray-500">
                    {{ new Date(checkInList.updatedAt).toLocaleDateString() }}
                  </p>
                </div>
              </div>
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                <i class="fas fa-check-circle mr-1"></i>已完成
              </span>
            </div>

            <div class="mb-3">
              <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  class="bg-gradient-to-r from-green-500 to-teal-600 h-2 rounded-full"
                  :style="{ width: checkInList.progress + '%' }"
                ></div>
              </div>
              <p class="text-sm text-gray-600">
                {{ checkInList.checkedActivities }} / {{ checkInList.totalActivities }} 项已打卡
              </p>
            </div>

            <div class="flex items-center justify-between">
              <button
                @click.stop="handleLikeCheckInList(checkInList._id)"
                :class="[
                  'px-3 py-1 rounded-lg text-sm font-medium transition-colors flex items-center gap-1',
                  checkInList.likes.includes(authStore.user?.id || '') 
                    ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                ]"
              >
                <i :class="['fas', checkInList.likes.includes(authStore.user?.id || '') ? 'fa-heart' : 'fa-heart']"></i>
                <span>{{ checkInList.likeCount }}</span>
              </button>
              <span class="text-sm text-blue-600 font-medium">
                查看详情 <i class="fas fa-arrow-right ml-1"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 每日行程 -->
      <div v-if="plan.dayPlans && plan.dayPlans.length > 0" class="mb-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          <i class="fas fa-route text-blue-600 mr-3"></i>详细行程
        </h2>

        <div v-for="dayPlan in plan.dayPlans" :key="dayPlan.day" class="card p-6 mb-6">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">
            第{{ dayPlan.day }}天：{{ dayPlan.title }}
          </h3>
          <p v-if="dayPlan.description" class="text-gray-600 mb-4">{{ dayPlan.description }}</p>

          <!-- 上午 -->
          <div v-if="dayPlan.morning && dayPlan.morning.length > 0" class="mb-4">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-sun text-yellow-500 mr-2"></i>上午行程
            </h4>
            <div v-for="(activity, index) in dayPlan.morning" :key="index" class="bg-yellow-50 p-4 rounded-lg mb-2">
              <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
              <p v-if="activity.location" class="text-sm text-gray-600"><i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}</p>
              <p v-if="activity.tips" class="text-sm text-blue-600 mt-1"><i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}</p>
            </div>
          </div>

          <!-- 下午 -->
          <div v-if="dayPlan.afternoon && dayPlan.afternoon.length > 0" class="mb-4">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-cloud-sun text-orange-500 mr-2"></i>下午行程
            </h4>
            <div v-for="(activity, index) in dayPlan.afternoon" :key="index" class="bg-orange-50 p-4 rounded-lg mb-2">
              <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
              <p v-if="activity.location" class="text-sm text-gray-600"><i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}</p>
              <p v-if="activity.tips" class="text-sm text-blue-600 mt-1"><i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}</p>
            </div>
          </div>

          <!-- 晚上 -->
          <div v-if="dayPlan.evening && dayPlan.evening.length > 0">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-moon text-indigo-500 mr-2"></i>晚上行程
            </h4>
            <div v-for="(activity, index) in dayPlan.evening" :key="index" class="bg-indigo-50 p-4 rounded-lg mb-2">
              <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
              <p v-if="activity.location" class="text-sm text-gray-600"><i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}</p>
              <p v-if="activity.tips" class="text-sm text-blue-600 mt-1"><i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 旅行贴士 -->
      <div v-if="plan.tips && plan.tips.length > 0" class="card p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          <i class="fas fa-lightbulb text-blue-600 mr-3"></i>旅行贴士
        </h2>
        <ul class="space-y-2">
          <li v-for="(tip, index) in plan.tips" :key="index" class="flex items-start">
            <i class="fas fa-check-circle text-blue-600 mr-3 mt-1"></i>
            <span class="text-gray-700">{{ tip }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else class="text-center py-20">
      <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
      <p class="text-xl text-gray-700 mb-4">未找到该旅游计划</p>
      <router-link to="/plans" class="btn-primary">
        <i class="fas fa-arrow-left mr-2"></i>返回列表
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTravelPlanStore } from '@/stores/travelPlan'
import { useAuthStore } from '@/stores/auth'
import { travelPlanApi } from '@/api/travelPlan'
import { checkInListApi } from '@/api/checkInList'
import type { TravelPlan } from '@/api/travelPlan'
import type { CheckInList } from '@/api/checkInList'

const route = useRoute()
const router = useRouter()
const travelPlanStore = useTravelPlanStore()
const authStore = useAuthStore()

const plan = ref<TravelPlan | null>(null)
const loading = ref(true)
const hasLiked = ref(false)
const likeCount = ref(0)
const likeLoading = ref(false)
const hasJoinedCheckIn = ref(false)
const checkInListId = ref('')
const checkInLoading = ref(false)
const publicCheckInLists = ref<CheckInList[]>([])

const loadPlan = async () => {
  const id = route.params.id as string
  const fetchedPlan = await travelPlanStore.fetchPlanById(id)
  plan.value = fetchedPlan || null
  
  if (plan.value) {
    likeCount.value = plan.value.likeCount || 0
    
    // 加载公开的打卡清单
    try {
      const checkInResponse = await checkInListApi.getPublicListsByPlan(id)
      if (checkInResponse.data.success) {
        publicCheckInLists.value = checkInResponse.data.data
      }
    } catch (error) {
      console.error('加载公开打卡清单失败:', error)
    }
    
    // 检查点赞状态
    if (authStore.isAuthenticated) {
      try {
        const response = await travelPlanApi.checkLikeStatus(id)
        if (response.data.success) {
          hasLiked.value = response.data.hasLiked
          likeCount.value = response.data.likeCount
        }
      } catch (error) {
        console.error('检查点赞状态失败:', error)
      }

      // 检查是否已加入打卡清单
      try {
        const checkInResponse = await checkInListApi.checkIfJoined(id)
        if (checkInResponse.data.success) {
          hasJoinedCheckIn.value = checkInResponse.data.joined
          if (checkInResponse.data.checkInListId) {
            checkInListId.value = checkInResponse.data.checkInListId
          }
        }
      } catch (error) {
        console.error('检查打卡清单状态失败:', error)
      }
    }
  }
  
  loading.value = false
}

const toggleLike = async () => {
  if (!plan.value || likeLoading.value) return
  
  try {
    likeLoading.value = true
    
    if (hasLiked.value) {
      const response = await travelPlanApi.unlike(plan.value._id)
      if (response.data.success) {
        hasLiked.value = false
        likeCount.value = response.data.data.likeCount
      }
    } else {
      const response = await travelPlanApi.like(plan.value._id)
      if (response.data.success) {
        hasLiked.value = true
        likeCount.value = response.data.data.likeCount
      }
    }
  } catch (error: any) {
    console.error('点赞操作失败:', error)
    alert(error.response?.data?.message || '操作失败，请重试')
  } finally {
    likeLoading.value = false
  }
}

const handleCopyPlan = async () => {
  if (!plan.value) return
  
  try {
    const response = await travelPlanApi.copy(plan.value._id)
    if (response.data.success) {
      alert(`✨ ${response.data.message}\n\n📝 您可以在"我的"页面中查看和编辑复制的计划。`)
      router.push('/my')
    }
  } catch (error: any) {
    console.error('复制计划失败:', error)
    const errorMsg = error.response?.data?.message || error.message || '复制计划失败，请稍后重试'
    alert(`❌ ${errorMsg}`)
  }
}

const handleJoinCheckIn = async () => {
  if (!plan.value || checkInLoading.value) return
  
  try {
    checkInLoading.value = true
    const response = await checkInListApi.createFromPlan(plan.value._id)
    if (response.data.success) {
      alert('🎉 成功加入打卡清单！\n\n现在可以开始打卡您的旅程了。')
      checkInListId.value = response.data.data._id
      hasJoinedCheckIn.value = true
    }
  } catch (error: any) {
    console.error('加入打卡清单失败:', error)
    const errorMsg = error.response?.data?.message || '加入打卡清单失败，请稍后重试'
    alert(`❌ ${errorMsg}`)
  } finally {
    checkInLoading.value = false
  }
}

const goToCheckIn = () => {
  if (checkInListId.value) {
    router.push(`/checkin-list/${checkInListId.value}`)
  }
}

const goToCheckInDetail = (id: string) => {
  router.push(`/checkin-list/${id}`)
}

const handleLikeCheckInList = async (id: string) => {
  if (!authStore.isAuthenticated) {
    alert('请先登录')
    return
  }

  const checkIn = publicCheckInLists.value.find(c => c._id === id)
  if (!checkIn) return

  try {
    const userId = authStore.user?.id || ''
    const hasLiked = checkIn.likes.includes(userId)

    if (hasLiked) {
      const response = await checkInListApi.unlike(id)
      if (response.data.success) {
        checkIn.likeCount = response.data.data.likeCount
        checkIn.likes = checkIn.likes.filter(uid => uid !== userId)
      }
    } else {
      const response = await checkInListApi.like(id)
      if (response.data.success) {
        checkIn.likeCount = response.data.data.likeCount
        checkIn.likes.push(userId)
      }
    }
  } catch (error: any) {
    console.error('点赞操作失败:', error)
    alert(error.response?.data?.message || '操作失败，请重试')
  }
}

onMounted(() => {
  loadPlan()
})
</script>
