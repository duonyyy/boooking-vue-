import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes/index.js'
import { useAuthStore } from '@/stores/modules/auth.js'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  // Set page title
  if (to.meta.title) {
    document.title = `${to.meta.title} - Hotel Booking`
  }

  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Login' })
  }

  // Check if route requires guest (not authenticated)
  if (to.meta.requiresGuest && isAuthenticated) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router

