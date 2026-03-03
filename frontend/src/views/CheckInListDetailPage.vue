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
            <router-link to="/my-checkin-lists" class="text-gray-700 hover:text-purple-600">
              <i class="fas fa-list mr-2"></i>我的打卡清单
            </router-link>
            <router-link to="/plans" class="text-gray-700 hover:text-blue-600">
              <i class="fas fa-arrow-left mr-2"></i>返回计划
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

    <!-- 打卡清单详情 -->
    <div v-else-if="checkInList" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 封面图片卡片 -->
      <div class="card p-0 mb-6 overflow-hidden relative group">
        <img 
          :src="checkInList.coverImage || `https://picsum.photos/seed/${checkInList.city}/1200/400`" 
          :alt="checkInList.title"
          class="w-full h-64 object-cover"
        />
        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
          <label class="cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
            <input 
              type="file" 
              accept="image/*" 
              class="hidden" 
              @change="handleCoverUpload"
            />
            <div class="bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-colors">
              <i class="fas fa-camera mr-2"></i>更换封面
            </div>
          </label>
        </div>
        <div v-if="uploadingCover" class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div class="bg-white px-6 py-4 rounded-lg shadow-xl">
            <i class="fas fa-spinner fa-spin text-2xl text-blue-600 mr-3"></i>
            <span class="text-gray-800 font-medium">上传中...</span>
          </div>
        </div>
      </div>

      <!-- 标题卡片 -->
      <div class="card p-8 mb-6">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center space-x-3 mb-4">
              <span class="bg-blue-100 text-blue-800 text-lg font-semibold px-4 py-2 rounded-full">
                {{ checkInList.country }} · {{ checkInList.city }}
              </span>
              <span class="bg-purple-100 text-purple-800 text-lg font-semibold px-4 py-2 rounded-full">
                <i class="far fa-calendar mr-2"></i>{{ checkInList.days }}天
              </span>
              <span :class="[
                'text-lg font-semibold px-4 py-2 rounded-full',
                checkInList.status === 'completed' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              ]">
                <i :class="['mr-2', checkInList.status === 'completed' ? 'fas fa-check-circle' : 'fas fa-clock']"></i>
                {{ checkInList.status === 'completed' ? '已完成' : '进行中' }}
              </span>
            </div>
            <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ checkInList.title }}</h1>
            <p class="text-gray-600 text-lg mb-4">{{ checkInList.description }}</p>
            
            <!-- 查看原计划按钮 -->
            <div class="flex gap-3">
              <router-link 
                :to="`/plans/${checkInList.planId}`" 
                class="inline-flex items-center px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors font-medium"
              >
                <i class="fas fa-map-marked-alt mr-2"></i>查看原计划
              </router-link>
              <router-link 
                to="/my-checkin-lists" 
                class="inline-flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
              >
                <i class="fas fa-list mr-2"></i>我的打卡清单
              </router-link>
            </div>
          </div>
        </div>

        <!-- 进度条 -->
        <div class="mt-6">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">打卡进度</span>
            <span class="text-sm font-bold text-purple-600">
              {{ checkInList.checkedActivities }} / {{ checkInList.totalActivities }} 项 ({{ checkInList.progress }}%)
            </span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-4">
            <div 
              :class="[
                'h-4 rounded-full transition-all duration-500',
                checkInList.status === 'completed' 
                  ? 'bg-gradient-to-r from-green-500 to-teal-600' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-600'
              ]"
              :style="{ width: checkInList.progress + '%' }"
            ></div>
          </div>
        </div>

        <!-- 公开状态和操作 -->
        <div v-if="checkInList.status === 'completed'" class="mt-6 pt-6 border-t">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="text-sm font-medium text-gray-700">公开状态:</span>
              <span v-if="checkInList.submissionStatus === 'private'" class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                <i class="fas fa-lock mr-1"></i>私有
              </span>
              <span v-else-if="checkInList.submissionStatus === 'pending'" class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                <i class="fas fa-clock mr-1"></i>审核中
              </span>
              <span v-else-if="checkInList.submissionStatus === 'approved'" class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                <i class="fas fa-check-circle mr-1"></i>已公开
              </span>
              <span v-else-if="checkInList.submissionStatus === 'rejected'" class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                <i class="fas fa-times-circle mr-1"></i>已拒绝
              </span>
            </div>
            <div class="flex gap-2">
              <button 
                v-if="checkInList.submissionStatus === 'private' || checkInList.submissionStatus === 'rejected'"
                @click="handleSubmitForReview"
                class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                <i class="fas fa-globe mr-2"></i>申请公开
              </button>
              <button 
                v-if="checkInList.submissionStatus === 'pending' || checkInList.submissionStatus === 'approved'"
                @click="handleCancelPublic"
                class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
              >
                <i class="fas fa-lock mr-2"></i>取消公开
              </button>
            </div>
          </div>
          <div v-if="checkInList.submissionStatus === 'rejected' && checkInList.rejectionReason" class="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p class="text-sm text-red-700">
              <i class="fas fa-info-circle mr-2"></i>
              <strong>拒绝原因：</strong>{{ checkInList.rejectionReason }}
            </p>
          </div>
        </div>
      </div>

      <!-- 每日行程 -->
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">
          <i class="fas fa-tasks text-purple-600 mr-3"></i>打卡行程
        </h2>

        <div v-for="dayPlan in checkInList.checkInDays" :key="dayPlan.day" class="card p-6 mb-6">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">
            第{{ dayPlan.day }}天：{{ dayPlan.title }}
          </h3>
          <p v-if="dayPlan.description" class="text-gray-600 mb-4">{{ dayPlan.description }}</p>

          <!-- 上午 -->
          <div v-if="dayPlan.morning && dayPlan.morning.length > 0" class="mb-4">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-sun text-yellow-500 mr-2"></i>上午行程
            </h4>
            <div v-for="(activity, index) in dayPlan.morning" :key="index" class="bg-yellow-50 p-4 rounded-lg mb-3 border-2" :class="activity.checked ? 'border-green-500' : 'border-transparent'">
              <div class="flex items-start justify-between mb-2">
                <div class="flex-1">
                  <div class="flex items-center mb-2">
                    <input 
                      type="checkbox" 
                      :checked="activity.checked"
                      @change="handleCheckActivity(dayPlan.day, 'morning', index)"
                      class="w-5 h-5 text-green-600 rounded mr-3 cursor-pointer"
                    />
                    <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
                  </div>
                  <p v-if="activity.location" class="text-sm text-gray-600 ml-8">
                    <i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}
                  </p>
                  <p v-if="activity.tips" class="text-sm text-blue-600 mt-1 ml-8">
                    <i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}
                  </p>
                </div>
                <button 
                  @click="openPhotoUpload(dayPlan.day, 'morning', index)"
                  class="ml-4 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
                >
                  <i class="fas fa-camera mr-1"></i>添加照片
                </button>
              </div>

              <!-- 照片展示 -->
              <div v-if="activity.photos && activity.photos.length > 0" class="ml-8 mt-3 grid grid-cols-4 gap-2">
                <div v-for="(photo, pi) in activity.photos" :key="pi" class="relative group">
                  <img :src="photo" class="w-full h-24 object-cover rounded-lg" />
                  <button 
                    @click="removePhoto(dayPlan.day, 'morning', index, pi)"
                    class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <i class="fas fa-times text-xs"></i>
                  </button>
                </div>
              </div>

              <!-- 笔记 -->
              <div class="ml-8 mt-3">
                <textarea 
                  v-model="activity.note"
                  @blur="updateNote(dayPlan.day, 'morning', index)"
                  placeholder="添加打卡笔记..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="2"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- 下午 -->
          <div v-if="dayPlan.afternoon && dayPlan.afternoon.length > 0" class="mb-4">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-cloud-sun text-orange-500 mr-2"></i>下午行程
            </h4>
            <div v-for="(activity, index) in dayPlan.afternoon" :key="index" class="bg-orange-50 p-4 rounded-lg mb-3 border-2" :class="activity.checked ? 'border-green-500' : 'border-transparent'">
              <div class="flex items-start justify-between mb-2">
                <div class="flex-1">
                  <div class="flex items-center mb-2">
                    <input 
                      type="checkbox" 
                      :checked="activity.checked"
                      @change="handleCheckActivity(dayPlan.day, 'afternoon', index)"
                      class="w-5 h-5 text-green-600 rounded mr-3 cursor-pointer"
                    />
                    <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
                  </div>
                  <p v-if="activity.location" class="text-sm text-gray-600 ml-8">
                    <i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}
                  </p>
                  <p v-if="activity.tips" class="text-sm text-blue-600 mt-1 ml-8">
                    <i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}
                  </p>
                </div>
                <button 
                  @click="openPhotoUpload(dayPlan.day, 'afternoon', index)"
                  class="ml-4 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
                >
                  <i class="fas fa-camera mr-1"></i>添加照片
                </button>
              </div>

              <!-- 照片展示 -->
              <div v-if="activity.photos && activity.photos.length > 0" class="ml-8 mt-3 grid grid-cols-4 gap-2">
                <div v-for="(photo, pi) in activity.photos" :key="pi" class="relative group">
                  <img :src="photo" class="w-full h-24 object-cover rounded-lg" />
                  <button 
                    @click="removePhoto(dayPlan.day, 'afternoon', index, pi)"
                    class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <i class="fas fa-times text-xs"></i>
                  </button>
                </div>
              </div>

              <!-- 笔记 -->
              <div class="ml-8 mt-3">
                <textarea 
                  v-model="activity.note"
                  @blur="updateNote(dayPlan.day, 'afternoon', index)"
                  placeholder="添加打卡笔记..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="2"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- 晚上 -->
          <div v-if="dayPlan.evening && dayPlan.evening.length > 0">
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              <i class="fas fa-moon text-indigo-500 mr-2"></i>晚上行程
            </h4>
            <div v-for="(activity, index) in dayPlan.evening" :key="index" class="bg-indigo-50 p-4 rounded-lg mb-3 border-2" :class="activity.checked ? 'border-green-500' : 'border-transparent'">
              <div class="flex items-start justify-between mb-2">
                <div class="flex-1">
                  <div class="flex items-center mb-2">
                    <input 
                      type="checkbox" 
                      :checked="activity.checked"
                      @change="handleCheckActivity(dayPlan.day, 'evening', index)"
                      class="w-5 h-5 text-green-600 rounded mr-3 cursor-pointer"
                    />
                    <p class="font-semibold text-gray-900">{{ activity.time }} - {{ activity.description }}</p>
                  </div>
                  <p v-if="activity.location" class="text-sm text-gray-600 ml-8">
                    <i class="fas fa-map-marker-alt mr-1"></i>{{ activity.location }}
                  </p>
                  <p v-if="activity.tips" class="text-sm text-blue-600 mt-1 ml-8">
                    <i class="fas fa-lightbulb mr-1"></i>{{ activity.tips }}
                  </p>
                </div>
                <button 
                  @click="openPhotoUpload(dayPlan.day, 'evening', index)"
                  class="ml-4 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
                >
                  <i class="fas fa-camera mr-1"></i>添加照片
                </button>
              </div>

              <!-- 照片展示 -->
              <div v-if="activity.photos && activity.photos.length > 0" class="ml-8 mt-3 grid grid-cols-4 gap-2">
                <div v-for="(photo, pi) in activity.photos" :key="pi" class="relative group">
                  <img :src="photo" class="w-full h-24 object-cover rounded-lg" />
                  <button 
                    @click="removePhoto(dayPlan.day, 'evening', index, pi)"
                    class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <i class="fas fa-times text-xs"></i>
                  </button>
                </div>
              </div>

              <!-- 笔记 -->
              <div class="ml-8 mt-3">
                <textarea 
                  v-model="activity.note"
                  @blur="updateNote(dayPlan.day, 'evening', index)"
                  placeholder="添加打卡笔记..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="2"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else class="text-center py-20">
      <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
      <p class="text-xl text-gray-700 mb-4">未找到该打卡清单</p>
      <router-link to="/my-checkin-lists" class="btn-primary">
        <i class="fas fa-arrow-left mr-2"></i>返回列表
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { checkInListApi } from '@/api/checkInList'
import type { CheckInList } from '@/api/checkInList'

const route = useRoute()

const checkInList = ref<CheckInList | null>(null)
const loading = ref(true)
const uploadingCover = ref(false)

const loadCheckInList = async () => {
  try {
    const id = route.params.id as string
    const response = await checkInListApi.getById(id)
    if (response.data.success) {
      checkInList.value = response.data.data
    }
  } catch (error) {
    console.error('加载打卡清单失败:', error)
  } finally {
    loading.value = false
  }
}

const handleCheckActivity = async (day: number, period: 'morning' | 'afternoon' | 'evening', activityIndex: number) => {
  if (!checkInList.value) return

  const dayPlan = checkInList.value.checkInDays.find(d => d.day === day)
  if (!dayPlan) return

  const activities = period === 'morning' ? dayPlan.morning : 
                     period === 'afternoon' ? dayPlan.afternoon : 
                     dayPlan.evening
  const activity = activities[activityIndex]

  try {
    const response = await checkInListApi.updateActivity(checkInList.value._id, {
      day,
      period,
      activityIndex,
      checked: !activity.checked,
    })

    if (response.data.success) {
      checkInList.value = response.data.data
    }
  } catch (error: any) {
    console.error('更新打卡状态失败:', error)
    alert('操作失败：' + (error.response?.data?.message || '请重试'))
  }
}

const openPhotoUpload = async (day: number, period: 'morning' | 'afternoon' | 'evening', activityIndex: number) => {
  if (!checkInList.value) return

  const dayPlan = checkInList.value.checkInDays.find(d => d.day === day)
  if (!dayPlan) return

  const activities = period === 'morning' ? dayPlan.morning : 
                     period === 'afternoon' ? dayPlan.afternoon : 
                     dayPlan.evening
  const activity = activities[activityIndex]

  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.multiple = false

  input.onchange = async (e: Event) => {
    const target = e.target as HTMLInputElement
    const file = target.files?.[0]
    if (!file || !checkInList.value) return

    if (file.size > 5 * 1024 * 1024) {
      alert('图片大小不能超过5MB')
      return
    }

    try {
      const formData = new FormData()
      formData.append('photo', file)

      const uploadResponse = await fetch('http://localhost:3000/api/upload/single', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      })

      if (!uploadResponse.ok) {
        throw new Error('上传失败')
      }

      const uploadData = await uploadResponse.json()
      const photoUrl = `http://localhost:3000${uploadData.data.url}`

      const newPhotos = [...activity.photos, photoUrl]
      const response = await checkInListApi.updateActivity(checkInList.value._id, {
        day,
        period,
        activityIndex,
        photos: newPhotos,
      })

      if (response.data.success) {
        checkInList.value = response.data.data
        alert('照片上传成功！')
      }
    } catch (error: any) {
      console.error('上传照片失败:', error)
      alert('上传失败：' + (error.message || '请重试'))
    }
  }

  input.click()
}

const removePhoto = async (day: number, period: 'morning' | 'afternoon' | 'evening', activityIndex: number, photoIndex: number) => {
  if (!checkInList.value || !confirm('确定要删除这张照片吗？')) return

  const dayPlan = checkInList.value.checkInDays.find(d => d.day === day)
  if (!dayPlan) return

  const activities = period === 'morning' ? dayPlan.morning : 
                     period === 'afternoon' ? dayPlan.afternoon : 
                     dayPlan.evening
  const activity = activities[activityIndex]

  try {
    const newPhotos = activity.photos.filter((_, index) => index !== photoIndex)
    const response = await checkInListApi.updateActivity(checkInList.value._id, {
      day,
      period,
      activityIndex,
      photos: newPhotos,
    })

    if (response.data.success) {
      checkInList.value = response.data.data
    }
  } catch (error: any) {
    console.error('删除照片失败:', error)
    alert('操作失败：' + (error.response?.data?.message || '请重试'))
  }
}

const updateNote = async (day: number, period: 'morning' | 'afternoon' | 'evening', activityIndex: number) => {
  if (!checkInList.value) return

  const dayPlan = checkInList.value.checkInDays.find(d => d.day === day)
  if (!dayPlan) return

  const activities = period === 'morning' ? dayPlan.morning : 
                     period === 'afternoon' ? dayPlan.afternoon : 
                     dayPlan.evening
  const activity = activities[activityIndex]

  try {
    await checkInListApi.updateActivity(checkInList.value._id, {
      day,
      period,
      activityIndex,
      note: activity.note,
    })
  } catch (error: any) {
    console.error('更新笔记失败:', error)
  }
}

const handleCoverUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file || !checkInList.value) return

  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过5MB')
    return
  }

  uploadingCover.value = true

  try {
    const formData = new FormData()
    formData.append('photo', file)

    const uploadResponse = await fetch('http://localhost:3000/api/upload/single', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: formData,
    })

    if (!uploadResponse.ok) {
      throw new Error('上传失败')
    }

    const uploadData = await uploadResponse.json()
    // 只保存相对路径，不包含域名
    const coverImageUrl = uploadData.data.url

    const response = await checkInListApi.updateCover(checkInList.value._id, coverImageUrl)

    if (response.data.success) {
      checkInList.value = response.data.data
      alert('封面更新成功！')
    }
  } catch (error: any) {
    console.error('上传封面失败:', error)
    alert('上传失败：' + (error.message || '请重试'))
  } finally {
    uploadingCover.value = false
  }
}

const handleSubmitForReview = async () => {
  if (!checkInList.value) return

  if (!confirm('确定要申请公开此打卡清单吗？管理员审核通过后，其他用户可以查看。')) {
    return
  }

  try {
    const response = await checkInListApi.submitForReview(checkInList.value._id)
    if (response.data.success) {
      checkInList.value = response.data.data
      alert('已提交审核，请等待管理员审核！')
    }
  } catch (error: any) {
    console.error('提交审核失败:', error)
    alert('提交失败：' + (error.response?.data?.message || '请重试'))
  }
}

const handleCancelPublic = async () => {
  if (!checkInList.value) return

  if (!confirm('确定要取消公开吗？取消后此打卡清单将变为私有。')) {
    return
  }

  try {
    const response = await checkInListApi.cancelPublic(checkInList.value._id)
    if (response.data.success) {
      checkInList.value = response.data.data
      alert('已取消公开')
    }
  } catch (error: any) {
    console.error('取消公开失败:', error)
    alert('操作失败：' + (error.response?.data?.message || '请重试'))
  }
}

onMounted(() => {
  loadCheckInList()
})
</script>
