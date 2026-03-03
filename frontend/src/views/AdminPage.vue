<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <!-- 导航栏 -->
    <nav class="shadow-lg sticky top-0 z-50" style="background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); border-bottom: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <router-link to="/" class="flex items-center space-x-2 group">
            <i class="fas fa-plane-departure text-2xl text-indigo-600 group-hover:text-purple-600 transition-colors"></i>
            <span class="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">旅游打卡管理</span>
          </router-link>
          <div class="flex items-center space-x-4">
            <router-link to="/" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              首页
            </router-link>
            <router-link to="/plans" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              所有计划
            </router-link>
            <router-link to="/my" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              我的
            </router-link>
            <span class="text-indigo-600 font-bold">
              <i class="fas fa-user-shield mr-1"></i>管理员
            </span>
            <button @click="handleLogout" class="btn-secondary">
              <i class="fas fa-sign-out-alt mr-2"></i>退出
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- 主内容 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 页面标题 -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          <i class="fas fa-tasks mr-3"></i>计划审核管理
        </h1>
        <p class="text-gray-600">审核用户提交的旅游计划，通过后将展示在公共列表中</p>
      </div>

      <!-- 统计卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="card p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-l-4 border-yellow-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-yellow-600 text-sm font-medium mb-1">待审核</p>
              <p class="text-3xl font-bold text-yellow-700">{{ pendingPlans.length }}</p>
            </div>
            <i class="fas fa-clock text-4xl text-yellow-500 opacity-50"></i>
          </div>
        </div>
        <div class="card p-6 bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-green-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-600 text-sm font-medium mb-1">已通过</p>
              <p class="text-3xl font-bold text-green-700">{{ approvedCount }}</p>
            </div>
            <i class="fas fa-check-circle text-4xl text-green-500 opacity-50"></i>
          </div>
        </div>
        <div class="card p-6 bg-gradient-to-br from-red-50 to-red-100 border-l-4 border-red-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-red-600 text-sm font-medium mb-1">已拒绝</p>
              <p class="text-3xl font-bold text-red-700">{{ rejectedCount }}</p>
            </div>
            <i class="fas fa-times-circle text-4xl text-red-500 opacity-50"></i>
          </div>
        </div>
      </div>

      <!-- 标签切换 -->
      <div class="flex space-x-4 mb-6">
        <button
          @click="activeTab = 'pending'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105',
            activeTab === 'pending'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          ]"
        >
          <i class="fas fa-clock mr-2"></i>待审核计划 ({{ pendingPlans.length }})
        </button>
        <button
          @click="activeTab = 'reviewed'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105',
            activeTab === 'reviewed'
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          ]"
        >
          <i class="fas fa-history mr-2"></i>审核记录 ({{ reviewedPlans.length }})
        </button>
        <button
          @click="activeTab = 'checkInLists'"
          :class="[
            'px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105',
            activeTab === 'checkInLists'
              ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 hover:bg-white'
          ]"
        >
          <i class="fas fa-clipboard-check mr-2"></i>打卡清单审核 ({{ pendingCheckInLists.length }})
        </button>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="text-center py-12">
        <i class="fas fa-spinner fa-spin text-4xl text-indigo-600"></i>
        <p class="text-gray-600 mt-4">加载中...</p>
      </div>

      <!-- 待审核列表 -->
      <div v-else-if="activeTab === 'pending'">
        <div v-if="pendingPlans.length === 0" class="text-center py-12">
          <i class="fas fa-clipboard-check text-6xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">暂无待审核的计划</p>
        </div>
        <div v-else class="space-y-6">
          <div
            v-for="plan in pendingPlans"
            :key="plan._id"
            class="card p-6 bg-white/90 backdrop-blur-sm border-l-4 border-yellow-500 hover:shadow-xl transition-shadow"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-3 mb-3">
                  <span class="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    {{ plan.country }} · {{ plan.city }}
                  </span>
                  <span class="text-gray-600 text-sm">
                    <i class="far fa-calendar mr-1"></i>{{ plan.days }}天
                  </span>
                  <span class="text-yellow-600 text-sm font-semibold bg-yellow-100 px-3 py-1 rounded-full">
                    <i class="fas fa-clock mr-1"></i>待审核
                  </span>
                </div>

                <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ plan.title }}</h3>
                <p class="text-gray-600 mb-4 line-clamp-3">{{ plan.description }}</p>

                <div class="flex items-center text-sm text-gray-500 space-x-4">
                  <span>
                    <i class="fas fa-user mr-1"></i>创建者：{{ (plan as any).createdBy?.username || '未知' }}
                  </span>
                  <span>
                    <i class="fas fa-clock mr-1"></i>提交时间：{{ formatDate(plan.submittedAt) }}
                  </span>
                </div>
              </div>

              <div class="flex flex-col space-y-3 ml-6">
                <button
                  @click="goToPlanDetail(plan._id)"
                  class="btn-secondary text-sm whitespace-nowrap"
                >
                  <i class="fas fa-eye mr-2"></i>查看详情
                </button>
                <button
                  @click="handleApprove(plan._id)"
                  class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap"
                >
                  <i class="fas fa-check mr-2"></i>通过
                </button>
                <button
                  @click="showRejectModal(plan._id)"
                  class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap"
                >
                  <i class="fas fa-times mr-2"></i>拒绝
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 审核记录 -->
      <div v-else-if="activeTab === 'reviewed'">
        <div v-if="reviewedPlans.length === 0" class="text-center py-12">
          <i class="fas fa-history text-6xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">暂无审核记录</p>
        </div>
        <div v-else class="space-y-6">
          <div
            v-for="plan in reviewedPlans"
            :key="plan._id"
            :class="[
              'card p-6 bg-white/90 backdrop-blur-sm border-l-4 hover:shadow-xl transition-shadow',
              plan.submissionStatus === 'approved' ? 'border-green-500' : 'border-red-500'
            ]"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-3 mb-3">
                  <span class="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    {{ plan.country }} · {{ plan.city }}
                  </span>
                  <span class="text-gray-600 text-sm">
                    <i class="far fa-calendar mr-1"></i>{{ plan.days }}天
                  </span>
                  <span
                    v-if="plan.submissionStatus === 'approved'"
                    class="text-green-600 text-sm font-semibold bg-green-100 px-3 py-1 rounded-full"
                  >
                    <i class="fas fa-check-circle mr-1"></i>已通过
                  </span>
                  <span
                    v-else
                    class="text-red-600 text-sm font-semibold bg-red-100 px-3 py-1 rounded-full"
                  >
                    <i class="fas fa-times-circle mr-1"></i>已拒绝
                  </span>
                </div>

                <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ plan.title }}</h3>
                <p class="text-gray-600 mb-4 line-clamp-2">{{ plan.description }}</p>

                <div v-if="plan.submissionStatus === 'rejected' && plan.rejectionReason" class="mb-3 p-3 bg-red-50 border-l-4 border-red-400 text-sm text-red-700">
                  <strong>拒绝理由：</strong>{{ plan.rejectionReason }}
                </div>

                <div class="flex items-center text-sm text-gray-500 space-x-4">
                  <span>
                    <i class="fas fa-user mr-1"></i>创建者：{{ (plan as any).createdBy?.username || '未知' }}
                  </span>
                  <span>
                    <i class="fas fa-clock mr-1"></i>审核时间：{{ formatDate(plan.reviewedAt) }}
                  </span>
                </div>
              </div>

              <div class="flex flex-col space-y-3 ml-6">
                <button
                  @click="goToPlanDetail(plan._id)"
                  class="btn-secondary text-sm whitespace-nowrap"
                >
                  <i class="fas fa-eye mr-2"></i>查看详情
                </button>
                <button
                  v-if="plan.submissionStatus === 'approved'"
                  @click="handleEditImage(plan)"
                  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap"
                >
                  <i class="fas fa-image mr-2"></i>编辑图片
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 打卡清单审核 -->
      <div v-else-if="activeTab === 'checkInLists'">
        <div v-if="pendingCheckInLists.length === 0" class="text-center py-12">
          <i class="fas fa-clipboard-check text-6xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">暂无待审核打卡清单</p>
        </div>
        <div v-else class="space-y-6">
          <div
            v-for="checkInList in pendingCheckInLists"
            :key="checkInList._id"
            class="card p-6 bg-white/90 backdrop-blur-sm border-l-4 border-purple-500 hover:shadow-xl transition-shadow"
          >
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-3 mb-3">
                  <span class="bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    打卡清单
                  </span>
                  <span class="text-yellow-600 text-sm font-semibold bg-yellow-100 px-3 py-1 rounded-full">
                    <i class="fas fa-clock mr-1"></i>待审核
                  </span>
                </div>

                <h3 class="text-xl font-bold text-gray-900 mb-2">
                  计划：{{ typeof checkInList.planId === 'string' ? '未知' : (checkInList.planId as any)?.title }}
                </h3>

                <div class="grid grid-cols-2 gap-4 mb-4">
                  <div class="bg-blue-50 p-3 rounded-lg">
                    <p class="text-xs text-gray-600 mb-1">创建者</p>
                    <p class="text-sm font-semibold text-gray-900">
                      <i class="fas fa-user mr-1"></i>
                      {{ typeof checkInList.userId === 'string' ? '未知' : checkInList.userId?.username }}
                    </p>
                  </div>
                  <div class="bg-green-50 p-3 rounded-lg">
                    <p class="text-xs text-gray-600 mb-1">完成进度</p>
                    <p class="text-sm font-semibold text-gray-900">
                      <i class="fas fa-check-circle mr-1"></i>
                      {{ checkInList.checkedActivities }} / {{ checkInList.totalActivities }} 活动 ({{ Math.round(checkInList.progress) }}%)
                    </p>
                  </div>
                </div>

                <div class="flex items-center text-sm text-gray-500 space-x-4 mb-3">
                  <span>
                    <i class="fas fa-calendar mr-1"></i>
                    行程天数：{{ checkInList.days }} 天
                  </span>
                  <span>
                    <i class="fas fa-clock mr-1"></i>
                    最后更新：{{ formatDate(checkInList.updatedAt) }}
                  </span>
                </div>

                <div v-if="checkInList.coverImage" class="mt-3">
                  <img 
                    :src="checkInList.coverImage" 
                    alt="封面" 
                    class="w-32 h-20 object-cover rounded-lg"
                    @error="handleImageError"
                  />
                </div>
              </div>

              <div class="flex flex-col space-y-3 ml-6">
                <button
                  @click="goToCheckInDetail(checkInList._id)"
                  class="btn-secondary text-sm whitespace-nowrap"
                >
                  <i class="fas fa-eye mr-2"></i>查看详情
                </button>
                <button
                  @click="handleApproveCheckInList(checkInList._id)"
                  :disabled="actionLoading"
                  class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap disabled:opacity-50"
                >
                  <i class="fas fa-check mr-2"></i>审核通过
                </button>
                <button
                  @click="handleRejectCheckInList(checkInList._id)"
                  :disabled="actionLoading"
                  class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap disabled:opacity-50"
                >
                  <i class="fas fa-times mr-2"></i>拒绝
                </button>
              </div>
            </div>
          </div>
        </div>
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
              @error="handleImageError"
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

    <!-- 拒绝理由弹窗 -->
    <div
      v-if="rejectModalVisible"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      @click.self="rejectModalVisible = false"
    >
      <div class="card p-8 max-w-md w-full mx-4 bg-white">
        <h2 class="text-2xl font-bold mb-6 text-red-600">
          <i class="fas fa-times-circle mr-2"></i>拒绝计划
        </h2>
        
        <form @submit.prevent="handleReject">
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              拒绝理由 <span class="text-red-500">*</span>
            </label>
            <textarea
              v-model="rejectionReason"
              required
              rows="4"
              placeholder="请说明拒绝的理由，帮助用户改进..."
              class="input-field resize-none"
            ></textarea>
          </div>

          <div class="flex justify-end gap-4">
            <button
              type="button"
              @click="rejectModalVisible = false"
              class="btn-secondary"
            >
              取消
            </button>
            <button
              type="submit"
              :disabled="actionLoading"
              class="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
            >
              <i class="fas fa-times mr-2"></i>
              {{ actionLoading ? '处理中...' : '确认拒绝' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { adminApi } from '@/api/admin'
import { travelPlanApi } from '@/api/travelPlan'
import type { TravelPlan } from '@/api/travelPlan'
import type { CheckInList } from '@/api/checkInList'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const activeTab = ref<'pending' | 'reviewed' | 'checkInLists'>('pending')
const pendingPlans = ref<TravelPlan[]>([])
const reviewedPlans = ref<TravelPlan[]>([])
const pendingCheckInLists = ref<CheckInList[]>([])
const actionLoading = ref(false)

// 拒绝弹窗
const rejectModalVisible = ref(false)
const rejectPlanId = ref('')
const rejectionReason = ref('')

// 编辑图片弹窗
const showEditImageModal = ref(false)
const imageLoading = ref(false)
const editingPlan = reactive({
  id: '',
  coverImage: ''
})

const approvedCount = computed(() => 
  reviewedPlans.value.filter(p => p.submissionStatus === 'approved').length
)

const rejectedCount = computed(() => 
  reviewedPlans.value.filter(p => p.submissionStatus === 'rejected').length
)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const goToPlanDetail = (id: string) => {
  router.push(`/plans/${id}`)
}

const formatDate = (dateStr?: string) => {
  if (!dateStr) return '未知'
  return new Date(dateStr).toLocaleString('zh-CN')
}

const loadData = async () => {
  try {
    loading.value = true

    // 加载待审核计划
    const pendingRes = await adminApi.getPendingPlans()
    if (pendingRes.data.success) {
      pendingPlans.value = pendingRes.data.data
    }

    // 加载已审核计划
    const reviewedRes = await adminApi.getReviewedPlans()
    if (reviewedRes.data.success) {
      reviewedPlans.value = reviewedRes.data.data
    }

    // 加载待审核打卡清单
    const pendingCheckInRes = await adminApi.getPendingCheckInLists()
    if (pendingCheckInRes.data.success) {
      pendingCheckInLists.value = pendingCheckInRes.data.data
    }
  } catch (error: any) {
    console.error('加载数据失败:', error)
    if (error.response?.status === 403) {
      alert('您没有管理员权限')
      router.push('/')
    }
  } finally {
    loading.value = false
  }
}

const handleApprove = async (planId: string) => {
  if (!confirm('确定通过此计划吗？通过后将展示在公共列表中。')) {
    return
  }

  try {
    actionLoading.value = true
    const response = await adminApi.approvePlan(planId)
    
    if (response.data.success) {
      alert('✅ ' + response.data.message)
      await loadData()
    }
  } catch (error: any) {
    console.error('审核失败:', error)
    alert(error.response?.data?.message || '审核操作失败，请重试')
  } finally {
    actionLoading.value = false
  }
}

const showRejectModal = (planId: string) => {
  rejectPlanId.value = planId
  rejectionReason.value = ''
  rejectModalVisible.value = true
}

const handleReject = async () => {
  if (!rejectionReason.value.trim()) {
    alert('请输入拒绝理由')
    return
  }

  try {
    actionLoading.value = true
    const response = await adminApi.rejectPlan(rejectPlanId.value, rejectionReason.value)
    
    if (response.data.success) {
      alert('✅ ' + response.data.message)
      rejectModalVisible.value = false
      await loadData()
    }
  } catch (error: any) {
    console.error('审核失败:', error)
    alert(error.response?.data?.message || '审核操作失败，请重试')
  } finally {
    actionLoading.value = false
  }
}

const handleEditImage = (plan: TravelPlan) => {
  editingPlan.id = plan._id
  editingPlan.coverImage = plan.coverImage || ''
  showEditImageModal.value = true
}

const handleSaveImage = async () => {
  if (!editingPlan.coverImage.trim()) {
    alert('请输入图片链接')
    return
  }

  try {
    imageLoading.value = true
    const response = await travelPlanApi.update(editingPlan.id, {
      coverImage: editingPlan.coverImage
    })

    if (response.data.success) {
      alert('✅ 图片更新成功！')
      showEditImageModal.value = false
      await loadData() // 重新加载数据以显示更新后的图片
    }
  } catch (error: any) {
    console.error('更新图片失败:', error)
    alert(error.response?.data?.message || '更新失败，请重试')
  } finally {
    imageLoading.value = false
  }
}

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80'
}

// 打卡清单审核相关函数
const handleApproveCheckInList = async (checkInListId: string) => {
  if (!confirm('确定通过此打卡清单吗？通过后将在计划详情页公开展示。')) {
    return
  }

  try {
    actionLoading.value = true
    const response = await adminApi.approveCheckInList(checkInListId)
    
    if (response.data.success) {
      alert('✅ ' + response.data.message)
      // 从待审核列表中移除
      pendingCheckInLists.value = pendingCheckInLists.value.filter(
        list => list._id !== checkInListId
      )
    }
  } catch (error: any) {
    console.error('审核失败:', error)
    alert(error.response?.data?.message || '审核操作失败，请重试')
  } finally {
    actionLoading.value = false
  }
}

const handleRejectCheckInList = async (checkInListId: string) => {
  const reason = prompt('请输入拒绝理由：')
  if (!reason || !reason.trim()) {
    alert('请输入拒绝理由')
    return
  }

  try {
    actionLoading.value = true
    const response = await adminApi.rejectCheckInList(checkInListId, reason)
    
    if (response.data.success) {
      alert('✅ ' + response.data.message)
      // 从待审核列表中移除
      pendingCheckInLists.value = pendingCheckInLists.value.filter(
        list => list._id !== checkInListId
      )
    }
  } catch (error: any) {
    console.error('审核失败:', error)
    alert(error.response?.data?.message || '审核操作失败，请重试')
  } finally {
    actionLoading.value = false
  }
}

const goToCheckInDetail = (checkInListId: string) => {
  router.push(`/checkin-list/${checkInListId}`)
}

onMounted(() => {
  loadData()
})
</script>
