import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi, type User, type LoginData, type RegisterData } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isAuthenticated = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAdmin = computed(() => user.value?.role === 'admin')

  // 登录
  const login = async (data: LoginData) => {
    loading.value = true
    error.value = null
    try {
      const response = await authApi.login(data)
      if (response.data.success) {
        user.value = response.data.data.user
        token.value = response.data.data.token
        isAuthenticated.value = true
        
        // 保存到本地存储
        localStorage.setItem('token', response.data.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.data.user))
        
        return { success: true }
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || '登录失败'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  // 注册
  const register = async (data: RegisterData) => {
    loading.value = true
    error.value = null
    try {
      const response = await authApi.register(data)
      if (response.data.success) {
        user.value = response.data.data.user
        token.value = response.data.data.token
        isAuthenticated.value = true
        
        // 保存到本地存储
        localStorage.setItem('token', response.data.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.data.user))
        
        return { success: true }
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || '注册失败'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  // 登出
  const logout = () => {
    user.value = null
    token.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // 检查认证状态
  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = JSON.parse(storedUser)
      isAuthenticated.value = true
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    loading,
    error,
    login,
    register,
    logout,
    checkAuth,
  }
})
