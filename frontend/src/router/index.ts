import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginPage.vue'),
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterPage.vue'),
  },
  {
    path: '/plans',
    name: 'Plans',
    component: () => import('@/views/PlansPage.vue'),
  },
  {
    path: '/plans/create',
    name: 'CreatePlan',
    component: () => import('@/views/CreatePlanPage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/my',
    name: 'MyPage',
    component: () => import('@/views/MyPage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/AdminPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/plans/:id',
    name: 'PlanDetail',
    component: () => import('@/views/PlanDetailPage.vue'),
  },
  {
    path: '/my-checkin-lists',
    name: 'MyCheckInLists',
    component: () => import('@/views/MyCheckInListsPage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/checkin-list/:id',
    name: 'CheckInListDetail',
    component: () => import('@/views/CheckInListDetailPage.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth
  const requiresAdmin = to.meta.requiresAdmin

  if (requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (requiresAdmin && !authStore.isAdmin) {
    alert('您没有管理员权限')
    next('/')
  } else {
    next()
  }
})

export default router
