<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
    <div class="card max-w-md w-full p-8" style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(25px) saturate(180%); -webkit-backdrop-filter: blur(25px) saturate(180%); border: 1px solid rgba(255, 255, 255, 0.5);">
      <div class="text-center mb-8">
        <i class="fas fa-user-plus text-5xl text-purple-600 mb-4"></i>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">创建账号</h2>
        <p class="text-gray-600">加入我们，开启旅行之旅</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">用户名</label>
          <input
            v-model="formData.username"
            type="text"
            required
            minlength="3"
            maxlength="20"
            class="input-field"
            placeholder="请输入用户名（3-20个字符）"
          />
        </div>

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
            minlength="6"
            class="input-field"
            placeholder="请输入密码（至少6个字符）"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">确认密码</label>
          <input
            v-model="confirmPassword"
            type="password"
            required
            class="input-field"
            placeholder="请再次输入密码"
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
          <span v-if="loading"><i class="fas fa-spinner fa-spin mr-2"></i>注册中...</span>
          <span v-else><i class="fas fa-user-plus mr-2"></i>注册</span>
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-gray-600">
          已有账号？
          <router-link to="/login" class="text-purple-600 hover:text-purple-700 font-medium">
            立即登录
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
  username: '',
  email: '',
  password: '',
})

const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  if (formData.value.password !== confirmPassword.value) {
    error.value = '两次输入的密码不一致'
    return
  }

  loading.value = true
  error.value = ''

  const result = await authStore.register(formData.value)

  if (result?.success) {
    router.push('/plans')
  } else {
    error.value = result?.message || '注册失败，请重试'
  }

  loading.value = false
}
</script>
