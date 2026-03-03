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
              <i class="fas fa-map-marked-alt mr-1"></i>所有计划
            </router-link>
            <router-link to="/my-checkin-lists" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <i class="fas fa-clipboard-check mr-1"></i>我的打卡清单
            </router-link>
            <router-link v-if="authStore.isAdmin" to="/admin" class="text-indigo-600 hover:text-purple-600 font-bold transition-colors">
              <i class="fas fa-user-shield mr-1"></i>管理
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
      <!-- 用户信息 -->
      <div class="card p-8 mb-8 bg-white/90 backdrop-blur-sm border border-purple-100">
        <div class="flex items-start justify-between">
          <div class="flex items-center space-x-6">
            <div class="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
              {{ authStore.user?.username?.charAt(0).toUpperCase() }}
            </div>
            <div>
              <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {{ authStore.user?.username }}
              </h1>
              <p class="text-gray-600 mt-1">{{ authStore.user?.email }}</p>
              <p v-if="userInfo" class="text-sm text-gray-500 mt-2">
                注册时间：{{ new Date(userInfo.createdAt).toLocaleDateString('zh-CN') }}
              </p>
            </div>
          </div>
          <button
            @click="showPasswordModal = true"
            class="btn-secondary"
          >
            <i class="fas fa-key mr-2"></i>修改密码
          </button>
        </div>

        <!-- 统计信息 -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div class="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
            <div class="text-2xl font-bold text-blue-600">{{ myPlans.length }}</div>
            <div class="text-sm text-gray-600 mt-1">创建的计划</div>
          </div>
          <div class="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
            <div class="text-2xl font-bold text-purple-600">{{ favorites.length }}</div>
            <div class="text-sm text-gray-600 mt-1">收藏的计划</div>
          </div>
        </div>
      </div>

      <!-- 修改密码弹窗 -->
      <div
        v-if="showPasswordModal"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        @click.self="showPasswordModal = false"
      >
        <div class="card p-8 max-w-md w-full mx-4 bg-white">
          <h2 class="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            <i class="fas fa-key mr-2"></i>修改密码
          </h2>
          
          <form @submit.prevent="handleChangePassword">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                旧密码 <span class="text-red-500">*</span>
              </label>
              <input
                v-model="passwordForm.oldPassword"
                type="password"
                required
                placeholder="请输入旧密码"
                class="input-field"
              />
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                新密码 <span class="text-red-500">*</span>
              </label>
              <input
                v-model="passwordForm.newPassword"
                type="password"
                required
                minlength="6"
                placeholder="请输入新密码（至少6位）"
                class="input-field"
              />
            </div>

            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                确认新密码 <span class="text-red-500">*</span>
              </label>
              <input
                v-model="passwordForm.confirmPassword"
                type="password"
                required
                minlength="6"
                placeholder="请再次输入新密码"
                class="input-field"
              />
            </div>

            <div class="flex justify-end gap-4">
              <button
                type="button"
                @click="showPasswordModal = false"
                class="btn-secondary"
              >
                取消
              </button>
              <button
                type="submit"
                :disabled="passwordLoading"
                class="btn-primary"
              >
                <i class="fas fa-check mr-2"></i>
                {{ passwordLoading ? '修改中...' : '确认修改' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 编辑图片弹窗 -->
      <div
        v-if="showEditImageModal"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        @click.self="showEditImageModal = false"
      >
        <div class="card p-8 max-w-md w-full mx-4 bg-white">
          <h2 class="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            <i class="fas fa-image mr-2"></i>编辑封面图片
          </h2>
          
          <form @submit.prevent="handleSaveImage">
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                图片链接
              </label>
              <input
                v-model="editingPlan.coverImage"
                type="url"
                placeholder="输入图片URL（留空使用城市默认图片）"
                class="input-field"
              />
              <p class="text-xs text-gray-500 mt-1">💡 推荐使用 Unsplash 等免费图片网站</p>
            </div>

            <div v-if="editingPlan.coverImage" class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">预览</label>
              <img 
                :src="editingPlan.coverImage" 
                alt="预览" 
                class="w-full h-48 object-cover rounded-lg"
                @error="() => alert('图片加载失败，请检查链接')"
              />
            </div>

            <div class="flex justify-end gap-4">
              <button
                type="button"
                @click="showEditImageModal = false"
                class="btn-secondary"
              >
                取消
              </button>
              <button
                type="submit"
                :disabled="imageLoading"
                class="btn-primary"
              >
                <i class="fas fa-save mr-2"></i>
                {{ imageLoading ? '保存中...' : '保存' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 标签切换 -->
      <div class="flex space-x-4 mb-6">
        <button
          @click="activeTab = 'myPlans'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105',
            activeTab === 'myPlans'
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          ]"
        >
          <i class="fas fa-edit mr-2"></i>我创建的 ({{ myPlans.length }})
        </button>
        <button
          @click="activeTab = 'favorites'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105',
            activeTab === 'favorites'
              ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          ]"
        >
          <i class="fas fa-heart mr-2"></i>我的收藏 ({{ favorites.length }})
        </button>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="text-center py-12">
        <i class="fas fa-spinner fa-spin text-4xl text-blue-600"></i>
        <p class="text-gray-600 mt-4">加载中...</p>
      </div>

      <!-- 我创建的计划 -->
      <div v-else-if="activeTab === 'myPlans'">
        <div v-if="myPlans.length === 0" class="text-center py-12">
          <i class="fas fa-map-marked-alt text-6xl text-gray-300 mb-4"></i>
          <p class="text-gray-500 mb-4">还没有创建任何计划</p>
          <router-link to="/plans/create" class="btn-primary">
            <i class="fas fa-plus-circle mr-2"></i>创建第一个计划
          </router-link>
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="plan in myPlans"
            :key="plan._id"
            class="card overflow-hidden cursor-pointer transform hover:scale-105 hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm border border-gray-100"
            @click="goToPlan(plan._id)"
          >
            <!-- 封面图 -->
            <div class="h-48 relative overflow-hidden">
              <img 
                :src="plan.coverImage || getCityImage(plan.city)" 
                :alt="plan.city" 
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            <!-- 内容 -->
            <div class="p-6">
              <div class="flex items-center justify-between mb-3">
                <span class="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-md">
                  {{ plan.country }} · {{ plan.city }}
                </span>
                <span class="text-gray-600 text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
                  <i class="far fa-calendar mr-1"></i>{{ plan.days }}天
                </span>
              </div>

              <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                {{ plan.title }}
              </h3>

              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                {{ plan.description }}
              </p>

              <!-- 取消收藏按钮 -->
              <div class="mb-3">
                <span
                  v-if="plan.submissionStatus === 'draft'"
                  class="inline-flex items-center bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  <i class="fas fa-file-alt mr-1"></i>草稿
                </span>
                <span
                  v-else-if="plan.submissionStatus === 'pending'"
                  class="inline-flex items-center bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full animate-pulse"
                >
                  <i class="fas fa-clock mr-1"></i>审核中
                </span>
                <span
                  v-else-if="plan.submissionStatus === 'approved'"
                  class="inline-flex items-center bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  <i class="fas fa-check-circle mr-1"></i>已通过
                </span>
                <span
                  v-else-if="plan.submissionStatus === 'rejected'"
                  class="inline-flex items-center bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  <i class="fas fa-times-circle mr-1"></i>已拒绝
                </span>
              </div>

              <!-- 拒绝理由 -->
              <div v-if="plan.submissionStatus === 'rejected' && plan.rejectionReason" class="mb-3 p-2 bg-red-50 border-l-4 border-red-400 text-xs text-red-700">
                <strong>拒绝理由：</strong>{{ plan.rejectionReason }}
              </div>

              <!-- 操作按钮 -->
              <div class="flex gap-2">
                <button
                  v-if="plan.submissionStatus === 'draft' || plan.submissionStatus === 'rejected'"
                  @click.stop="handleEditPlan(plan._id)"
                  class="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded transition-colors"
                >
                  <i class="fas fa-edit mr-1"></i>编辑计划
                </button>
                <button
                  v-if="plan.submissionStatus === 'draft' || plan.submissionStatus === 'rejected'"
                  @click.stop="handleEditImage(plan)"
                  class="flex-1 btn-secondary text-sm py-2"
                >
                  <i class="fas fa-image mr-1"></i>编辑图片
                </button>
                
                <!-- 已提交审核或已通过的状态提示 -->
                <span
                  v-if="plan.submissionStatus === 'pending'"
                  class="flex-1 text-center text-xs text-blue-600 py-2 bg-blue-50 rounded border border-blue-200"
                >
                  <i class="fas fa-clock mr-1"></i>审核中，不可编辑
                </span>
                <span
                  v-if="plan.submissionStatus === 'approved'"
                  class="flex-1 text-center text-xs text-green-600 py-2 bg-green-50 rounded border border-green-200"
                >
                  <i class="fas fa-check-circle mr-1"></i>已通过审核，不可编辑
                </span>
              </div>
              
              <!-- 提交审核按钮 -->
              <div class="mt-2">
                <button
                  v-if="plan.submissionStatus === 'draft' || plan.submissionStatus === 'rejected'"
                  @click.stop="handleSubmitForReview(plan._id)"
                  class="w-full btn-primary text-sm py-2"
                >
                  <i class="fas fa-paper-plane mr-2"></i>提交审核
                </button>
              </div>

              <!-- 标签 -->
              <div v-if="plan.tags && plan.tags.length > 0" class="flex flex-wrap gap-2 mt-3">
                <span
                  v-for="tag in plan.tags.slice(0, 3)"
                  :key="tag"
                  class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 我的收藏 -->
      <div v-else-if="activeTab === 'favorites'">
        <div v-if="favorites.length === 0" class="text-center py-12">
          <i class="fas fa-heart text-6xl text-gray-300 mb-4"></i>
          <p class="text-gray-500 mb-4">还没有收藏任何计划</p>
          <router-link to="/plans" class="btn-primary">
            <i class="fas fa-search mr-2"></i>去探索
          </router-link>
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="plan in favorites"
            :key="plan._id"
            class="card overflow-hidden cursor-pointer transform hover:scale-105 hover:shadow-2xl transition-all duration-300 bg-white/90 backdrop-blur-sm border border-pink-100"
            @click="goToPlan(plan._id)"
          >
            <!-- 封面图 -->
            <div class="h-48 relative overflow-hidden">
              <img 
                :src="plan.coverImage || getCityImage(plan.city)" 
                :alt="plan.city" 
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            <!-- 内容 -->
            <div class="p-6">
              <div class="flex items-center justify-between mb-3">
                <span class="bg-gradient-to-r from-pink-500 to-red-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full shadow-md">
                  📍 {{ plan.city }}
                </span>
                <span class="text-gray-600 text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
                  <i class="far fa-calendar mr-1"></i>{{ plan.days }}天
                </span>
              </div>

              <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                {{ plan.title }}
              </h3>

              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                {{ plan.description }}
              </p>

              <!-- 标签 -->
              <div v-if="plan.tags && plan.tags.length > 0" class="flex flex-wrap gap-2">
                <span
                  v-for="tag in plan.tags.slice(0, 3)"
                  :key="tag"
                  class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { userApi, type UserInfo } from '@/api/user'
import { travelPlanApi, type TravelPlan } from '@/api/travelPlan'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const activeTab = ref<'myPlans' | 'favorites'>('myPlans')
const myPlans = ref<TravelPlan[]>([])
const favorites = ref<TravelPlan[]>([])
const userInfo = ref<UserInfo | null>(null)

// 修改密码相关
const showPasswordModal = ref(false)
const passwordLoading = ref(false)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

// 编辑图片相关
const showEditImageModal = ref(false)
const imageLoading = ref(false)
const editingPlan = reactive({
  id: '',
  coverImage: '',
})

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const goToPlan = (id: string) => {
  router.push(`/plans/${id}`)
}

// 城市图片映射
const cityImageMap: Record<string, string> = {
  '北京': 'https://picsum.photos/seed/beijing/800/600',
  '上海': 'https://picsum.photos/seed/shanghai/800/600',
  '成都': 'https://picsum.photos/seed/chengdu/800/600',
  '杭州': 'https://picsum.photos/seed/hangzhou/800/600',
  '重庆': 'https://picsum.photos/seed/chongqing/800/600',
  '西安': 'https://picsum.photos/seed/xian/800/600',
  '广州': 'https://picsum.photos/seed/guangzhou/800/600',
  '深圳': 'https://picsum.photos/seed/shenzhen/800/600',
  '东京': 'https://picsum.photos/seed/tokyo/600/400',
  '巴黎': 'https://picsum.photos/seed/paris/600/400',
}

const getCityImage = (cityName: string): string => {
  return cityImageMap[cityName] || 'https://picsum.photos/seed/default/600/400'
}

const handleEditImage = (plan: TravelPlan) => {
  editingPlan.id = plan._id
  editingPlan.coverImage = plan.coverImage || ''
  showEditImageModal.value = true
}

const handleSaveImage = async () => {
  // 获取当前计划的状态
  const currentPlan = myPlans.value.find(p => p._id === editingPlan.id)
  const isApproved = currentPlan?.submissionStatus === 'approved'
  
  // 如果是已审核通过的计划，提示用户修改后需要重新审核
  if (isApproved && !confirm('⚠️ 修改已审核通过的计划图片后，计划将变回草稿状态，需要重新提交审核。\n\n确定要继续吗？')) {
    return
  }

  try {
    imageLoading.value = true
    
    const response = await travelPlanApi.update(editingPlan.id, {
      coverImage: editingPlan.coverImage || undefined
    })

    if (response.data.success) {
      if (isApproved) {
        alert('✨ 封面图片更新成功！\n\n💡 计划已变回草稿状态，请重新提交审核。')
      } else {
        alert('✨ 封面图片更新成功！')
      }
      showEditImageModal.value = false
      // 重新加载数据
      await loadData()
    }
  } catch (error: any) {
    console.error('更新图片失败:', error)
    alert(error.response?.data?.message || '更新图片失败，请重试')
  } finally {
    imageLoading.value = false
  }
}

const handleSubmitForReview = async (planId: string) => {
  if (!confirm('确定要提交审核吗？提交后管理员将审核您的计划。')) {
    return
  }

  try {
    const response = await travelPlanApi.submitForReview(planId)
    
    if (response.data.success) {
      alert('✨ ' + response.data.message)
      // 重新加载数据
      await loadData()
    }
  } catch (error: any) {
    console.error('提交审核失败:', error)
    alert(error.response?.data?.message || '提交审核失败，请重试')
  }
}

const handleEditPlan = (planId: string) => {
  router.push(`/plans/create?edit=${planId}`)
}

const loadData = async () => {
  try {
    loading.value = true

    // 加载用户信息
    const userRes = await userApi.getUserInfo()
    if (userRes.data.success) {
      userInfo.value = userRes.data.data
    }

    // 加载我的计划
    const myPlansRes = await userApi.getMyPlans()
    if (myPlansRes.data.success) {
      myPlans.value = myPlansRes.data.data
    }

    // 加载收藏
    const favoritesRes = await userApi.getFavorites()
    if (favoritesRes.data.success) {
      favorites.value = favoritesRes.data.data
    }
  } catch (error) {
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

const handleChangePassword = async () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    alert('两次输入的新密码不一致')
    return
  }

  if (passwordForm.newPassword.length < 6) {
    alert('新密码至少需要6个字符')
    return
  }

  try {
    passwordLoading.value = true

    const response = await userApi.changePassword(
      passwordForm.oldPassword,
      passwordForm.newPassword
    )

    if (response.data.success) {
      alert('✨ 密码修改成功！请重新登录')
      authStore.logout()
      router.push('/login')
    }
  } catch (error: any) {
    console.error('修改密码失败:', error)
    alert(error.response?.data?.message || '修改密码失败，请重试')
  } finally {
    passwordLoading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>
