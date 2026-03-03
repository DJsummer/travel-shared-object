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
            <router-link to="/plans" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <i class="fas fa-map-marked-alt mr-1"></i>探索计划
            </router-link>
            <router-link to="/my" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <i class="fas fa-user-circle mr-1"></i>我的
            </router-link>
            <span class="text-gray-600">{{ authStore.user?.username }}</span>
            <button @click="handleLogout" class="btn-secondary">
              <i class="fas fa-sign-out-alt mr-2"></i>退出
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主内容 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 标题 -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          <i class="fas fa-clipboard-check mr-3"></i>我的打卡清单
        </h1>
        <p class="text-gray-600">开始您的旅行打卡之旅</p>
      </div>

      <!-- 筛选标签 -->
      <div class="flex gap-4 mb-6">
        <button
          @click="filterStatus = null"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all',
            filterStatus === null
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          ]"
        >
          <i class="fas fa-list mr-2"></i>全部 ({{ allLists.length }})
        </button>
        <button
          @click="filterStatus = 'ongoing'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all',
            filterStatus === 'ongoing'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          ]"
        >
          <i class="fas fa-clock mr-2"></i>进行中 ({{ ongoingCount }})
        </button>
        <button
          @click="filterStatus = 'completed'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all',
            filterStatus === 'completed'
              ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          ]"
        >
          <i class="fas fa-check-circle mr-2"></i>已完成 ({{ completedCount }})
        </button>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="text-center py-20">
        <i class="fas fa-spinner fa-spin text-5xl text-purple-600"></i>
        <p class="text-gray-600 mt-4">加载中...</p>
      </div>

      <!-- 打卡清单列表 -->
      <div v-else-if="filteredLists.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="list in filteredLists"
          :key="list._id"
          class="card overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm border border-gray-100"
        >
          <!-- 封面 -->
          <div class="h-48 relative overflow-hidden cursor-pointer" @click="goToDetail(list._id)">
            <img 
              :src="list.coverImage || `https://picsum.photos/seed/${list.city}/600/400`" 
              :alt="list.title"
              class="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
            <div class="absolute top-3 left-3 flex gap-2">
              <span class="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                {{ list.city }}
              </span>
              <span class="bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                {{ list.days }}天
              </span>
            </div>
            <div class="absolute top-3 right-3">
              <span :class="[
                'px-3 py-1 rounded-full shadow-lg text-xs font-semibold',
                list.status === 'completed' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-yellow-500 text-white'
              ]">
                <i :class="['mr-1', list.status === 'completed' ? 'fas fa-check-circle' : 'fas fa-clock']"></i>
                {{ list.status === 'completed' ? '已完成' : '进行中' }}
              </span>
            </div>
          </div>

          <!-- 内容 -->
          <div class="p-5">
            <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-purple-600" @click="goToDetail(list._id)">
              {{ list.title }}
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              {{ list.description }}
            </p>

            <!-- 进度条 -->
            <div class="mb-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-medium text-gray-600">完成进度</span>
                <span class="text-xs font-bold text-purple-600">
                  {{ list.progress }}%
                </span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div 
                  :class="[
                    'h-2 rounded-full transition-all duration-500',
                    list.status === 'completed' 
                      ? 'bg-gradient-to-r from-green-500 to-teal-600' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-600'
                  ]"
                  :style="{ width: list.progress + '%' }"
                ></div>
              </div>
              <p class="text-xs text-gray-500 mt-1">
                {{ list.checkedActivities }} / {{ list.totalActivities }} 项已打卡
              </p>
            </div>

            <!-- 操作按钮 -->
            <div class="flex gap-2">
              <button 
                @click="goToDetail(list._id)"
                class="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <i class="fas fa-tasks mr-1"></i>{{ list.status === 'completed' ? '查看详情' : '继续打卡' }}
              </button>
              <router-link 
                :to="`/plans/${list.planId}`"
                class="px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors text-sm flex items-center"
                title="查看原计划"
              >
                <i class="fas fa-map-marked-alt"></i>
              </router-link>
              <button 
                @click="handleDelete(list._id)"
                class="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors text-sm"
                title="删除"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else class="text-center py-20">
        <i class="fas fa-clipboard text-6xl text-gray-300 mb-4"></i>
        <p class="text-xl text-gray-500 mb-4">
          {{ filterStatus === null ? '还没有打卡清单' : filterStatus === 'ongoing' ? '没有进行中的打卡清单' : '没有已完成的打卡清单' }}
        </p>
        <router-link to="/plans" class="btn-primary">
          <i class="fas fa-plus mr-2"></i>去探索计划
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { checkInListApi } from '@/api/checkInList'
import type { CheckInList } from '@/api/checkInList'

const router = useRouter()
const authStore = useAuthStore()

const allLists = ref<CheckInList[]>([])
const loading = ref(true)
const filterStatus = ref<'ongoing' | 'completed' | null>(null)

const filteredLists = computed(() => {
  if (filterStatus.value === null) {
    return allLists.value
  }
  return allLists.value.filter(list => list.status === filterStatus.value)
})

const ongoingCount = computed(() => {
  return allLists.value.filter(list => list.status === 'ongoing').length
})

const completedCount = computed(() => {
  return allLists.value.filter(list => list.status === 'completed').length
})

const loadCheckInLists = async () => {
  try {
    const response = await checkInListApi.getMyLists()
    if (response.data.success) {
      allLists.value = response.data.data
    }
  } catch (error) {
    console.error('加载打卡清单失败:', error)
  } finally {
    loading.value = false
  }
}

const goToDetail = (id: string) => {
  router.push(`/checkin-list/${id}`)
}

const handleDelete = async (id: string) => {
  if (!confirm('确定要删除这个打卡清单吗？删除后无法恢复。')) {
    return
  }

  try {
    const response = await checkInListApi.delete(id)
    if (response.data.success) {
      allLists.value = allLists.value.filter(list => list._id !== id)
      alert('删除成功！')
    }
  } catch (error: any) {
    console.error('删除失败:', error)
    alert('删除失败：' + (error.response?.data?.message || '请重试'))
  }
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

onMounted(() => {
  loadCheckInLists()
})
</script>
