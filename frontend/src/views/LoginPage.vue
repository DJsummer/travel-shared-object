<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
    <div class="card max-w-md w-full p-8" style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(25px) saturate(180%); -webkit-backdrop-filter: blur(25px) saturate(180%); border: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="text-center mb-8">
        <i class="fas fa-plane-departure text-5xl text-blue-600 mb-4"></i>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">欢迎回来</h2>
        <p class="text-gray-600">登录开始你的旅程</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
          <input
            v-model="formData.email"
            type="email"
            required
            class="input-field"
            placeholder="请输入邮箱"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">密码</label>
          <input
            v-model="formData.password"
            type="password"
            required
            class="input-field"
            placeholder="请输入密码"
          />
        </div>

        <div v-if="error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg">
          <i class="fas fa-exclamation-circle mr-2"></i>{{ error }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading"><i class="fas fa-spinner fa-spin mr-2"></i>登录中...</span>
          <span v-else><i class="fas fa-sign-in-alt mr-2"></i>登录</span>
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-gray-600">
          还没有账号？
          <router-link to="/register" class="text-blue-600 hover:text-blue-700 font-medium">
            立即注册
          </router-link>
        </p>
        <router-link to="/" class="text-gray-500 hover:text-gray-700 mt-4 inline-block">
          <i class="fas fa-arrow-left mr-2"></i>返回首页
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  email: '',
  password: '',
})

const loading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  loading.value = true
  error.value = ''

  const result = await authStore.login(formData.value)

  if (result?.success) {
    router.push('/plans')
  } else {
    error.value = result?.message || '登录失败，请重试'
  }

  loading.value = false
}
</script>
