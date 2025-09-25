// Authentication routes
export const authRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: {
      requiresGuest: true,
      title: 'Đăng nhập'
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: {
      requiresGuest: true,
      title: 'Đăng ký'
    }
  }
]
