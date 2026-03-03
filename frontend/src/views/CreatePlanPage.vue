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
              所有计划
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
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 标题 -->
      <div class="mb-8 text-center">
        <h1 class="text-4xl font-bold mb-4">
          <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            <i :class="isEditMode ? 'fas fa-edit' : 'fas fa-plus-circle'" class="mr-3"></i>{{ isEditMode ? '编辑旅游计划' : '创建旅游计划' }}
          </span>
        </h1>
        <p class="text-gray-700 text-lg">✨ 记录你的旅行足迹，分享精彩时刻</p>
      </div>

      <!-- 表单卡片 -->
      <div class="card p-8 bg-white/90 backdrop-blur-sm border border-purple-100">
        <form @submit.prevent="handleSubmit">
          <!-- 基本信息 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              📝 基本信息
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- 标题 -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  计划标题 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.title"
                  type="text"
                  required
                  placeholder="例如：西安7天游攻略 - 12月中旬浪漫之旅"
                  class="input-field"
                />
              </div>

              <!-- 国家 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  国家 <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.country"
                  required
                  class="input-field"
                  @change="form.city = ''"
                >
                  <option 
                    v-for="country in countriesData" 
                    :key="country.value" 
                    :value="country.value"
                  >
                    {{ country.label }}
                  </option>
                </select>
              </div>

              <!-- 城市 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  目的地城市 <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.city"
                  required
                  class="input-field"
                  :disabled="!form.country"
                >
                  <option value="">请选择城市</option>
                  <option v-for="city in cityOptions" :key="city.value" :value="city.value">
                    {{ city.label }}
                  </option>
                </select>
              </div>

              <!-- 天数 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  旅行天数 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="form.days"
                  type="number"
                  required
                  min="1"
                  max="30"
                  placeholder="例如：7"
                  class="input-field"
                />
              </div>

              <!-- 月份 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  推荐月份
                </label>
                <select v-model.number="form.month" class="input-field">
                  <option :value="undefined">请选择</option>
                  <option v-for="m in 12" :key="m" :value="m">{{ m }}月</option>
                </select>
              </div>

              <!-- 季节 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  季节
                </label>
                <select v-model="form.season" class="input-field">
                  <option value="">请选择</option>
                  <option value="春季">春季</option>
                  <option value="夏季">夏季</option>
                  <option value="秋季">秋季</option>
                  <option value="冬季">冬季</option>
                </select>
              </div>

              <!-- 最佳时间 -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  最佳出行时间
                </label>
                <input
                  v-model="form.bestTime"
                  type="text"
                  placeholder="例如：12月中旬"
                  class="input-field"
                />
              </div>

              <!-- 描述 -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  计划描述 <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="form.description"
                  required
                  rows="4"
                  placeholder="简要描述这次旅行的特色和亮点..."
                  class="input-field"
                ></textarea>
              </div>

              <!-- 封面图片 -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  封面图片链接
                </label>
                <input
                  v-model="form.coverImage"
                  type="url"
                  placeholder="输入图片URL，例如：https://images.unsplash.com/photo-xxx（留空则使用城市默认图片）"
                  class="input-field"
                />
                <p class="text-xs text-gray-500 mt-1">💡 推荐使用 Unsplash 等免费图片网站的图片链接</p>
                <div v-if="form.coverImage" class="mt-3">
                  <img :src="form.coverImage" alt="封面预览" class="w-full h-48 object-cover rounded-lg" @error="handleImageError" />
                </div>
              </div>
            </div>
          </div>

          <!-- 天气信息 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🌤️ 天气信息
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  最低温度 (℃)
                </label>
                <input
                  v-model.number="form.weather.minTemp"
                  type="number"
                  placeholder="-5"
                  class="input-field"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  最高温度 (℃)
                </label>
                <input
                  v-model.number="form.weather.maxTemp"
                  type="number"
                  placeholder="11"
                  class="input-field"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  天气描述
                </label>
                <input
                  v-model="form.weather.description"
                  type="text"
                  placeholder="干冷气候，昼夜温差大"
                  class="input-field"
                />
              </div>
            </div>
          </div>

          <!-- 预算信息 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              💰 预算范围
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  最低预算 (元)
                </label>
                <input
                  v-model.number="form.budget.min"
                  type="number"
                  placeholder="3000"
                  class="input-field"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  最高预算 (元)
                </label>
                <input
                  v-model.number="form.budget.max"
                  type="number"
                  placeholder="5000"
                  class="input-field"
                />
              </div>
            </div>
          </div>

          <!-- 交通方式 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🚇 交通方式
            </h2>
            
            <div class="flex flex-wrap gap-3">
              <label v-for="trans in transportOptions" :key="trans" class="flex items-center">
                <input
                  type="checkbox"
                  :value="trans"
                  v-model="form.transportation"
                  class="mr-2 w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="text-gray-700">{{ trans }}</span>
              </label>
            </div>
          </div>

          <!-- 标签 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🏷️ 标签
            </h2>
            
            <div class="flex flex-wrap gap-2 mb-3">
              <span
                v-for="tag in form.tags"
                :key="tag"
                class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2"
              >
                {{ tag }}
                <button type="button" @click="removeTag(tag)" class="hover:bg-white/20 rounded-full p-1">
                  <i class="fas fa-times text-xs"></i>
                </button>
              </span>
            </div>
            
            <div class="flex gap-2">
              <input
                v-model="newTag"
                @keyup.enter="addTag"
                type="text"
                placeholder="输入标签后按回车添加"
                class="input-field flex-1"
              />
              <button type="button" @click="addTag" class="btn-secondary">
                <i class="fas fa-plus mr-2"></i>添加
              </button>
            </div>
          </div>

          <!-- 亮点 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ⭐ 旅行亮点
            </h2>
            
            <div class="space-y-2 mb-3">
              <div v-for="(highlight, index) in form.highlights" :key="index" class="flex gap-2">
                <input
                  v-model="form.highlights[index]"
                  type="text"
                  placeholder="例如：世界第八大奇迹 - 兵马俑"
                  class="input-field flex-1"
                />
                <button type="button" @click="removeHighlight(index)" class="btn-secondary">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            
            <button type="button" @click="addHighlight" class="btn-secondary">
              <i class="fas fa-plus mr-2"></i>添加亮点
            </button>
          </div>

          <!-- 旅行建议 -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              💡 旅行建议
            </h2>
            
            <div class="space-y-2 mb-3">
              <div v-for="(tip, index) in form.tips" :key="index" class="flex gap-2">
                <input
                  v-model="form.tips[index]"
                  type="text"
                  placeholder="例如：12月西安较冷，需准备厚外套"
                  class="input-field flex-1"
                />
                <button type="button" @click="removeTip(index)" class="btn-secondary">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            
            <button type="button" @click="addTip" class="btn-secondary">
              <i class="fas fa-plus mr-2"></i>添加建议
            </button>
          </div>

          <!-- 每日行程 -->
          <div v-if="form.days && form.days >= 1" class="mb-8">
            <h2 class="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              📅 {{ form.days === 1 ? '行程安排' : '每日行程安排' }}
            </h2>
            
            <div class="space-y-6">
              <div
                v-for="day in form.days"
                :key="day"
                class="card p-6 bg-gradient-to-br from-white/90 to-purple-50/50 backdrop-blur-sm border border-purple-200"
              >
                <!-- 日期标题 -->
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-xl font-bold text-gray-900">
                    🗓️ {{ form.days === 1 ? '行程详情' : `第${day}天` }}
                  </h3>
                  <button
                    type="button"
                    @click="toggleDayPlan(day)"
                    class="text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    <i :class="isDayPlanExpanded(day) ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
                  </button>
                </div>

                <div v-if="isDayPlanExpanded(day)" class="space-y-4">
                  <!-- 日期和标题 -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        日期
                      </label>
                      <input
                        v-model="getDayPlan(day).date"
                        type="text"
                        placeholder="例如：12月15日"
                        class="input-field"
                      />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        标题 <span class="text-red-500">*</span>
                      </label>
                      <input
                        v-model="getDayPlan(day).title"
                        type="text"
                        required
                        placeholder="例如：探访古都历史"
                        class="input-field"
                      />
                    </div>
                  </div>

                  <!-- 描述 -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      行程概要
                    </label>
                    <textarea
                      v-model="getDayPlan(day).description"
                      rows="2"
                      placeholder="简要描述当天的行程安排..."
                      class="input-field"
                    ></textarea>
                  </div>

                  <!-- 上午活动 -->
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                      <span class="bg-gradient-to-r from-sky-400 to-orange-400 text-white px-3 py-1 rounded-full text-sm mr-2">
                        🌅 上午
                      </span>
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="(activity, idx) in getDayPlan(day).morning"
                        :key="`morning-${idx}`"
                        class="bg-white/80 p-3 rounded-lg border border-gray-200"
                      >
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                          <input
                            v-model="activity.time"
                            type="text"
                            placeholder="时间 (例如：09:00-11:00)"
                            class="input-field text-sm"
                          />
                          <input
                            v-model="activity.location"
                            type="text"
                            placeholder="地点"
                            class="input-field text-sm"
                          />
                        </div>
                        <textarea
                          v-model="activity.description"
                          rows="2"
                          placeholder="活动描述"
                          class="input-field text-sm mb-2"
                        ></textarea>
                        <div class="flex gap-2">
                          <input
                            v-model="activity.price"
                            type="text"
                            placeholder="费用"
                            class="input-field text-sm flex-1"
                          />
                          <input
                            v-model="activity.tips"
                            type="text"
                            placeholder="小贴士"
                            class="input-field text-sm flex-1"
                          />
                          <button
                            type="button"
                            @click="removeActivity(day, 'morning', idx)"
                            class="btn-secondary text-sm"
                          >
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        @click="addActivity(day, 'morning')"
                        class="btn-secondary text-sm w-full"
                      >
                        <i class="fas fa-plus mr-2"></i>添加上午活动
                      </button>
                    </div>
                  </div>

                  <!-- 下午活动 -->
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                      <span class="bg-gradient-to-r from-orange-400 to-red-400 text-white px-3 py-1 rounded-full text-sm mr-2">
                        ☀️ 下午
                      </span>
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="(activity, idx) in getDayPlan(day).afternoon"
                        :key="`afternoon-${idx}`"
                        class="bg-white/80 p-3 rounded-lg border border-gray-200"
                      >
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                          <input
                            v-model="activity.time"
                            type="text"
                            placeholder="时间 (例如：14:00-17:00)"
                            class="input-field text-sm"
                          />
                          <input
                            v-model="activity.location"
                            type="text"
                            placeholder="地点"
                            class="input-field text-sm"
                          />
                        </div>
                        <textarea
                          v-model="activity.description"
                          rows="2"
                          placeholder="活动描述"
                          class="input-field text-sm mb-2"
                        ></textarea>
                        <div class="flex gap-2">
                          <input
                            v-model="activity.price"
                            type="text"
                            placeholder="费用"
                            class="input-field text-sm flex-1"
                          />
                          <input
                            v-model="activity.tips"
                            type="text"
                            placeholder="小贴士"
                            class="input-field text-sm flex-1"
                          />
                          <button
                            type="button"
                            @click="removeActivity(day, 'afternoon', idx)"
                            class="btn-secondary text-sm"
                          >
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        @click="addActivity(day, 'afternoon')"
                        class="btn-secondary text-sm w-full"
                      >
                        <i class="fas fa-plus mr-2"></i>添加下午活动
                      </button>
                    </div>
                  </div>

                  <!-- 晚上活动 -->
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                      <span class="bg-gradient-to-r from-indigo-400 to-purple-500 text-white px-3 py-1 rounded-full text-sm mr-2">
                        🌙 晚上
                      </span>
                    </h4>
                    <div class="space-y-2">
                      <div
                        v-for="(activity, idx) in getDayPlan(day).evening"
                        :key="`evening-${idx}`"
                        class="bg-white/80 p-3 rounded-lg border border-gray-200"
                      >
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
                          <input
                            v-model="activity.time"
                            type="text"
                            placeholder="时间 (例如：19:00-21:00)"
                            class="input-field text-sm"
                          />
                          <input
                            v-model="activity.location"
                            type="text"
                            placeholder="地点"
                            class="input-field text-sm"
                          />
                        </div>
                        <textarea
                          v-model="activity.description"
                          rows="2"
                          placeholder="活动描述"
                          class="input-field text-sm mb-2"
                        ></textarea>
                        <div class="flex gap-2">
                          <input
                            v-model="activity.price"
                            type="text"
                            placeholder="费用"
                            class="input-field text-sm flex-1"
                          />
                          <input
                            v-model="activity.tips"
                            type="text"
                            placeholder="小贴士"
                            class="input-field text-sm flex-1"
                          />
                          <button
                            type="button"
                            @click="removeActivity(day, 'evening', idx)"
                            class="btn-secondary text-sm"
                          >
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        @click="addActivity(day, 'evening')"
                        class="btn-secondary text-sm w-full"
                      >
                        <i class="fas fa-plus mr-2"></i>添加晚上活动
                      </button>
                    </div>
                  </div>

                  <!-- 餐饮和住宿 -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        🍳 餐饮安排
                      </label>
                      <div class="space-y-2">
                        <input
                          v-model="getDayPlan(day).meals.breakfast"
                          type="text"
                          placeholder="早餐"
                          class="input-field text-sm"
                        />
                        <input
                          v-model="getDayPlan(day).meals.lunch"
                          type="text"
                          placeholder="午餐"
                          class="input-field text-sm"
                        />
                        <input
                          v-model="getDayPlan(day).meals.dinner"
                          type="text"
                          placeholder="晚餐"
                          class="input-field text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-2">
                        🏨 住宿信息
                      </label>
                      <input
                        v-model="getDayPlan(day).accommodation"
                        type="text"
                        placeholder="例如：XXX酒店"
                        class="input-field"
                      />
                      <label class="block text-sm font-medium text-gray-700 mb-2 mt-2">
                        🚌 交通方式
                      </label>
                      <input
                        v-model="getDayPlan(day).transportation"
                        type="text"
                        placeholder="例如：地铁、公交"
                        class="input-field"
                      />
                      <label class="block text-sm font-medium text-gray-700 mb-2 mt-2">
                        💵 当日预算
                      </label>
                      <input
                        v-model.number="getDayPlan(day).budget"
                        type="number"
                        placeholder="例如：500"
                        class="input-field"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 提交按钮 -->
          <div class="flex justify-end gap-4">
            <router-link to="/plans" class="btn-secondary">
              <i class="fas fa-times mr-2"></i>取消
            </router-link>
            <button type="submit" :disabled="loading" class="btn-primary">
              <i class="fas fa-check mr-2"></i>
              {{ loading ? '创建中...' : '创建计划' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { travelPlanApi } from '@/api/travelPlan'
import { countriesData, getCitiesByCountry } from '@/data/countries'
import type { TravelPlan } from '@/api/travelPlan'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const loading = ref(false)
const newTag = ref('')
const expandedDays = ref<Set<number>>(new Set())

// 编辑模式
const isEditMode = ref(false)
const editingPlanId = ref('')

// 获取所有计划用于统计
const allPlans = ref<TravelPlan[]>([])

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

const transportOptions = ['地铁', '公交', '出租车', '自驾', '步行', '共享单车']

interface Activity {
  time: string
  description: string
  location?: string
  price?: string
  tips?: string
}

interface DayPlan {
  day: number
  date?: string
  title: string
  description?: string
  morning: Activity[]
  afternoon: Activity[]
  evening: Activity[]
  meals: {
    breakfast?: string
    lunch?: string
    dinner?: string
  }
  accommodation?: string
  transportation?: string
  budget?: number
}

const form = reactive({
  title: '',
  country: '中国',
  city: '',
  days: undefined as number | undefined,
  month: undefined as number | undefined,
  season: '',
  bestTime: '',
  description: '',
  coverImage: '',
  weather: {
    minTemp: undefined as number | undefined,
    maxTemp: undefined as number | undefined,
    description: '',
  },
  budget: {
    min: undefined as number | undefined,
    max: undefined as number | undefined,
    currency: 'CNY',
  },
  transportation: [] as string[],
  tags: [] as string[],
  highlights: [''],
  tips: [''],
  dayPlans: [] as DayPlan[],
})

// 当选择国家时更新城市列表
const cityOptions = computed(() => {
  if (!form.country) return []
  return getCitiesByCountry(form.country)
})

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const handleImageError = () => {
  alert('图片加载失败，请检查图片链接是否有效')
}

const addTag = () => {
  if (newTag.value.trim() && !form.tags.includes(newTag.value.trim())) {
    form.tags.push(newTag.value.trim())
    newTag.value = ''
  }
}

const removeTag = (tag: string) => {
  form.tags = form.tags.filter(t => t !== tag)
}

const addHighlight = () => {
  form.highlights.push('')
}

const removeHighlight = (index: number) => {
  form.highlights.splice(index, 1)
}

const addTip = () => {
  form.tips.push('')
}

const removeTip = (index: number) => {
  form.tips.splice(index, 1)
}

// 每日行程管理
const getDayPlan = (day: number): DayPlan => {
  let dayPlan = form.dayPlans.find(d => d.day === day)
  if (!dayPlan) {
    dayPlan = {
      day,
      title: '',
      morning: [],
      afternoon: [],
      evening: [],
      meals: {},
    }
    form.dayPlans.push(dayPlan)
  }
  return dayPlan
}

const toggleDayPlan = (day: number) => {
  if (expandedDays.value.has(day)) {
    expandedDays.value.delete(day)
  } else {
    expandedDays.value.add(day)
  }
}

const isDayPlanExpanded = (day: number) => {
  return expandedDays.value.has(day)
}

const addActivity = (day: number, period: 'morning' | 'afternoon' | 'evening') => {
  const dayPlan = getDayPlan(day)
  dayPlan[period].push({
    time: '',
    description: '',
    location: '',
    price: '',
    tips: '',
  })
}

const removeActivity = (day: number, period: 'morning' | 'afternoon' | 'evening', index: number) => {
  const dayPlan = getDayPlan(day)
  dayPlan[period].splice(index, 1)
}

const handleSubmit = async () => {
  try {
    loading.value = true

    // 过滤空值
    const data: any = {
      title: form.title,
      country: form.country,
      city: form.city,
      days: form.days,
      description: form.description,
    }

    if (form.coverImage) data.coverImage = form.coverImage
    if (form.month) data.month = form.month
    if (form.season) data.season = form.season
    if (form.bestTime) data.bestTime = form.bestTime

    if (form.weather.minTemp !== undefined || form.weather.maxTemp !== undefined || form.weather.description) {
      data.weather = {}
      if (form.weather.minTemp !== undefined) data.weather.minTemp = form.weather.minTemp
      if (form.weather.maxTemp !== undefined) data.weather.maxTemp = form.weather.maxTemp
      if (form.weather.description) data.weather.description = form.weather.description
    }

    if (form.budget.min !== undefined || form.budget.max !== undefined) {
      data.budget = {
        currency: 'CNY',
      }
      if (form.budget.min !== undefined) data.budget.min = form.budget.min
      if (form.budget.max !== undefined) data.budget.max = form.budget.max
    }

    if (form.transportation.length > 0) {
      data.transportation = form.transportation
    }

    if (form.tags.length > 0) {
      data.tags = form.tags
    }

    const highlights = form.highlights.filter(h => h.trim())
    if (highlights.length > 0) {
      data.highlights = highlights
    }

    const tips = form.tips.filter(t => t.trim())
    if (tips.length > 0) {
      data.tips = tips
    }

    // 添加每日行程数据
    if (form.dayPlans.length > 0) {
      data.dayPlans = form.dayPlans
        .filter(dp => dp.title.trim()) // 只包含有标题的行程
        .map(dp => ({
          day: dp.day,
          date: dp.date,
          title: dp.title,
          description: dp.description,
          morning: dp.morning.filter(a => a.description.trim()),
          afternoon: dp.afternoon.filter(a => a.description.trim()),
          evening: dp.evening.filter(a => a.description.trim()),
          meals: dp.meals,
          accommodation: dp.accommodation,
          transportation: dp.transportation,
          budget: dp.budget,
        }))
    }

    // 根据是否是编辑模式调用不同的API
    let response
    if (isEditMode.value && editingPlanId.value) {
      response = await travelPlanApi.update(editingPlanId.value, data)
      if (response.data.success) {
        alert('✨ 旅游计划更新成功！')
        router.push('/my')
      }
    } else {
      response = await travelPlanApi.create(data)
      if (response.data.success) {
        alert('✨ 旅游计划创建成功！')
        router.push('/my')
      }
    }
  } catch (error: any) {
    console.error(isEditMode.value ? '更新失败:' : '创建失败:', error)
    alert(error.response?.data?.message || (isEditMode.value ? '更新失败，请重试' : '创建失败，请重试'))
  } finally {
    loading.value = false
  }
}

// 加载计划数据用于编辑
const loadPlanForEdit = async (planId: string) => {
  try {
    const response = await travelPlanApi.getById(planId)
    if (response.data.success) {
      const plan = response.data.data
      
      // 检查计划状态，只允许编辑 draft 和 rejected 状态的计划
      if (plan.submissionStatus === 'pending') {
        alert('⚠️ 该计划正在审核中，无法编辑。\n\n请等待管理员审核完成后再进行修改。')
        router.push('/my')
        return
      }
      
      if (plan.submissionStatus === 'approved') {
        alert('⚠️ 该计划已通过审核，无法编辑。\n\n如需修改，请联系管理员或创建新计划。')
        router.push('/my')
        return
      }
      
      // 填充表单数据
      form.country = plan.country
      form.city = plan.city
      form.days = plan.days
      form.month = plan.month || 0
      form.title = plan.title
      form.description = plan.description
      form.coverImage = plan.coverImage || ''
      form.season = plan.season || ''
      form.bestTime = plan.bestTime || ''
      
      if (plan.weather) {
        form.weather = { ...plan.weather }
      }
      
      if (plan.budget) {
        form.budget = { ...plan.budget }
      }
      
      if (plan.transportation && plan.transportation.length > 0) {
        form.transportation = [...plan.transportation]
      }
      
      if (plan.tags && plan.tags.length > 0) {
        form.tags = [...plan.tags]
      }
      
      if (plan.highlights && plan.highlights.length > 0) {
        form.highlights = [...plan.highlights, '', '', '']
      }
      
      if (plan.tips && plan.tips.length > 0) {
        form.tips = [...plan.tips, '', '', '']
      }
      
      if (plan.dayPlans && plan.dayPlans.length > 0) {
        form.dayPlans = plan.dayPlans.map((dp: any) => ({
          day: dp.day,
          date: dp.date || '',
          title: dp.title,
          description: dp.description || '',
          morning: dp.morning && dp.morning.length > 0 ? [...dp.morning] : [{ time: '', description: '', location: '', price: '', tips: '' }],
          afternoon: dp.afternoon && dp.afternoon.length > 0 ? [...dp.afternoon] : [{ time: '', description: '', location: '', price: '', tips: '' }],
          evening: dp.evening && dp.evening.length > 0 ? [...dp.evening] : [{ time: '', description: '', location: '', price: '', tips: '' }],
          meals: dp.meals || { breakfast: '', lunch: '', dinner: '' },
          accommodation: dp.accommodation || '',
          transportation: dp.transportation || '',
          budget: dp.budget || 0,
        }))
      }
    }
  } catch (error: any) {
    console.error('加载计划失败:', error)
    alert('加载计划失败，请重试')
    router.push('/my')
  }
}

// 加载所有计划用于统计
onMounted(async () => {
  try {
    // 检查是否是编辑模式
    const editId = route.query.edit as string
    if (editId) {
      isEditMode.value = true
      editingPlanId.value = editId
      await loadPlanForEdit(editId)
    }
    
    const response = await travelPlanApi.getAll({})
    if (response.data.success) {
      allPlans.value = response.data.data
    }
  } catch (error) {
    console.error('加载计划数据失败:', error)
  }
})
</script>
