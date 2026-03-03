<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <!-- 导航栏 -->
    <nav class="shadow-lg sticky top-0 z-50" style="background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(30px) saturate(180%); -webkit-backdrop-filter: blur(30px) saturate(180%); border-bottom: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <router-link to="/" class="flex items-center space-x-2 group">
              <i class="fas fa-plane-departure text-3xl text-blue-600 group-hover:text-purple-600 transition-colors"></i>
              <span class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">旅游打卡</span>
            </router-link>
          </div>
          <div class="flex items-center space-x-4">
            <router-link to="/plans" class="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <i class="fas fa-map-marked-alt mr-1"></i>探索计划
            </router-link>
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
              <router-link to="/register" class="btn-primary">注册</router-link>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- 英雄区域 -->
    <div class="relative overflow-hidden py-24">
      <!-- 背景装饰 -->
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div class="absolute top-40 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style="animation-delay: 1s;"></div>
        <div class="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style="animation-delay: 2s;"></div>
      </div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div class="text-center">
          <h1 class="text-6xl md:text-7xl font-bold mb-6">
            <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              🌍 发现你的下一个旅行目的地 ✨
            </span>
          </h1>
          <p class="text-xl text-gray-700 mb-8 max-w-2xl mx-auto font-medium">
            精心策划的旅游打卡计划，让你的每一次出行都充满惊喜和回忆 🎒
          </p>
          <div class="flex justify-center space-x-4">
            <router-link to="/plans" class="btn-primary text-lg px-8 py-4 transform hover:scale-110">
              <i class="fas fa-search mr-2"></i>开始探索
            </router-link>
            <button class="btn-secondary text-lg px-8 py-4 transform hover:scale-110">
              <i class="fas fa-info-circle mr-2"></i>了解更多
            </button>
          </div>
        </div>
      </div>

      <!-- 装饰性元素 -->
      <div class="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div class="absolute top-20 left-10 text-blue-200 opacity-20">
          <i class="fas fa-map-marked-alt text-6xl"></i>
        </div>
        <div class="absolute bottom-20 right-10 text-purple-200 opacity-20">
          <i class="fas fa-suitcase-rolling text-6xl"></i>
        </div>
      </div>
    </div>

    <!-- 特色介绍 -->
    <div class="py-20 bg-white/50 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-4xl font-bold text-center mb-4">
          <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            为什么选择我们 ⭐
          </span>
        </h2>
        <p class="text-center text-gray-600 mb-12">专业、智能、真实的旅游体验</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-8 text-center transform hover:scale-105 transition-all bg-white/90 backdrop-blur-sm border border-blue-100 overflow-hidden">
            <div class="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop" 
                alt="精心规划" 
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-blue-600/30 to-transparent"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <i class="fas fa-route text-white text-6xl drop-shadow-lg"></i>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">🗺️ 精心规划</h3>
            <p class="text-gray-600">
              每个旅游计划都经过专业团队精心设计，确保行程合理、体验完整
            </p>
          </div>

          <div class="card p-8 text-center transform hover:scale-105 transition-all bg-white/90 backdrop-blur-sm border border-purple-100 overflow-hidden">
            <div class="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop" 
                alt="智能筛选" 
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-purple-600/30 to-transparent"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <i class="fas fa-filter text-white text-6xl drop-shadow-lg"></i>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">🔍 智能筛选</h3>
            <p class="text-gray-600">
              根据城市、天数等条件快速找到最适合你的旅游计划
            </p>
          </div>

          <div class="card p-8 text-center transform hover:scale-105 transition-all bg-white/90 backdrop-blur-sm border border-pink-100 overflow-hidden">
            <div class="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=400&fit=crop" 
                alt="真实体验" 
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-pink-600/30 to-transparent"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <i class="fas fa-heart text-white text-6xl drop-shadow-lg"></i>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">💖 真实体验</h3>
            <p class="text-gray-600">
              所有计划都基于真实的旅游体验，包含详细的景点介绍和实用建议
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 受欢迎的旅游计划 -->
    <div class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            <i class="fas fa-fire text-red-500 mr-3"></i>受欢迎的旅游计划
          </h2>
          <p class="text-gray-600">这些计划最受旅行者喜爱和点赞</p>
        </div>

        <!-- 加载状态 -->
        <div v-if="loadingPopular" class="text-center py-12">
          <i class="fas fa-spinner fa-spin text-4xl text-blue-600"></i>
          <p class="text-gray-600 mt-4">加载中...</p>
        </div>

        <!-- 热门计划列表 -->
        <div v-else-if="popularPlans.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="plan in popularPlans"
            :key="plan._id"
            class="card overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white/90 backdrop-blur-sm border border-gray-100"
            @click="goToPlan(plan._id)"
          >
            <!-- 封面图 -->
            <div class="h-48 relative overflow-hidden">
              <img 
                :src="plan.coverImage || getCityImage(plan.city)" 
                :alt="plan.title"
                class="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                @error="(e) => (e.target as HTMLImageElement).src = getCityImage(plan.city)"
              />
              <div class="absolute top-3 left-3 flex gap-2">
                <span class="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                  {{ plan.city }}
                </span>
                <span class="bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                  {{ plan.days }}天
                </span>
              </div>
              <!-- 点赞数标签 -->
              <div class="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full shadow-lg flex items-center">
                <i class="fas fa-heart mr-1"></i>
                <span class="font-bold">{{ plan.likeCount || 0 }}</span>
              </div>
            </div>

            <!-- 内容 -->
            <div class="p-5">
              <h3 class="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-purple-600">
                {{ plan.title }}
              </h3>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">
                {{ plan.description }}
              </p>
              
              <!-- 底部信息 -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <div v-if="plan.weather" class="flex items-center">
                  <i class="fas fa-temperature-low mr-1"></i>
                  {{ plan.weather.minTemp }}℃-{{ plan.weather.maxTemp }}℃
                </div>
                <div v-if="plan.budget" class="flex items-center">
                  <i class="fas fa-coins mr-1"></i>
                  ¥{{ plan.budget.min }}-{{ plan.budget.max }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 查看更多按钮 -->
        <div class="text-center mt-8">
          <button @click="router.push('/plans')" class="btn-primary">
            <i class="fas fa-th-large mr-2"></i>查看所有计划
          </button>
        </div>
      </div>
    </div>

    <!-- 热门目的地 -->
    <div class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">热门目的地</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div
            v-for="city in popularCities"
            :key="city.name"
            class="card overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
            @click="goToCity(city.name)"
          >
            <div class="relative h-48 overflow-hidden">
              <img 
                :src="getCityImage(city.name)" 
                :alt="city.name" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 class="text-lg font-bold mb-1">{{ city.name }}</h3>
                <p class="text-sm text-gray-200">{{ city.count }} 个计划</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 页脚 -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-lg font-bold mb-4">关于我们</h3>
            <p class="text-gray-400">
              专注于为旅行者提供优质的旅游打卡计划，让每一次旅行都成为美好的回忆。
            </p>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-4">快速链接</h3>
            <ul class="space-y-2">
              <li>
                <router-link to="/plans" class="text-gray-400 hover:text-white">探索计划</router-link>
              </li>
              <li>
                <a href="#" class="text-gray-400 hover:text-white">关于我们</a>
              </li>
              <li>
                <a href="#" class="text-gray-400 hover:text-white">联系我们</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-bold mb-4">联系方式</h3>
            <ul class="space-y-2 text-gray-400">
              <li><i class="fas fa-envelope mr-2"></i>admin@travel-clock-in.com</li>
              <li><i class="fas fa-phone mr-2"></i>+86 123 4567 8900</li>
              <li><i class="fas fa-map-marker-alt mr-2"></i>中国 杭州</li>
            </ul>
          </div>
        </div>
        <div class="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2024 旅游打卡. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useTravelPlanStore } from '@/stores/travelPlan'
import { travelPlanApi } from '@/api/travelPlan'
import type { TravelPlan } from '@/api/travelPlan'

const router = useRouter()
const authStore = useAuthStore()
const travelPlanStore = useTravelPlanStore()

const popularCities = ref<{ name: string; count: number }[]>([])
const popularPlans = ref<TravelPlan[]>([])
const loadingPopular = ref(true)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const goToCity = (city: string) => {
  router.push({ path: '/plans', query: { city } })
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
  '苏州': 'https://picsum.photos/seed/suzhou/600/400',
  '南京': 'https://picsum.photos/seed/nanjing/600/400',
  '青岛': 'https://picsum.photos/seed/qingdao/600/400',
  '厦门': 'https://picsum.photos/seed/xiamen/600/400',
  '武汉': 'https://picsum.photos/seed/wuhan/600/400',
  '大连': 'https://picsum.photos/seed/dalian/600/400',
  '三亚': 'https://picsum.photos/seed/sanya/600/400',
  '丽江': 'https://picsum.photos/seed/lijiang/600/400',
  '桂林': 'https://picsum.photos/seed/guilin/600/400',
  '张家界': 'https://picsum.photos/seed/zhangjiajie/600/400',
  // 国外城市
  '东京': 'https://picsum.photos/seed/tokyo/600/400',
  '巴黎': 'https://picsum.photos/seed/paris/600/400',
  '纽约': 'https://picsum.photos/seed/newyork/600/400',
  '伦敦': 'https://picsum.photos/seed/london/600/400',
  '首尔': 'https://picsum.photos/seed/seoul/600/400',
  '曼谷': 'https://picsum.photos/seed/bangkok/600/400',
  '新加坡': 'https://picsum.photos/seed/singapore/600/400',
  '悉尼': 'https://picsum.photos/seed/sydney/600/400',
  '罗马': 'https://picsum.photos/seed/rome/600/400',
  '迪拜': 'https://picsum.photos/seed/dubai/600/400',
}

const getCityImage = (cityName: string): string => {
  return cityImageMap[cityName] || 'https://picsum.photos/seed/default/600/400'
}

// 加载实际存在的城市数据
onMounted(async () => {
  // 加载受欢迎的计划（按点赞数排序，取前6个）
  try {
    const response = await travelPlanApi.getAll()
    if (response.data.success) {
      popularPlans.value = response.data.data
        .sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0))
        .slice(0, 6)
    }
  } catch (error) {
    console.error('加载热门计划失败:', error)
  } finally {
    loadingPopular.value = false
  }

  await travelPlanStore.fetchCities()
  await travelPlanStore.fetchPlans()
  
  // 根据实际数据生成城市列表
  const cityCounts: Record<string, number> = {}
  travelPlanStore.plans.forEach(plan => {
    cityCounts[plan.city] = (cityCounts[plan.city] || 0) + 1
  })
  
  popularCities.value = Object.entries(cityCounts).map(([name, count]) => ({
    name,
    count
  }))
})
</script>
