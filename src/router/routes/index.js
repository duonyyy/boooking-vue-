// Main routes configuration
import { authRoutes } from './auth.js'
import { dashboardRoutes } from './dashboard.js'

// Combine all routes
export const routes = [
  // Redirect root to dashboard
  {
    path: '/',
    redirect: '/dashboard'
  },
  // Authentication routes
  ...authRoutes,
  // Dashboard routes
  ...dashboardRoutes,
  // Catch all route - 404 page
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/errors/NotFound.vue'),
    meta: {
      title: 'Không tìm thấy trang'
    }
  }
]
