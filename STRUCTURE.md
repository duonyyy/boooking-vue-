# Cấu trúc dự án Hotel Booking Vue.js

## Tổng quan
Dự án đã được tái cấu trúc theo best practices của Vue.js 3 với Composition API, Pinia state management, và Vue Router.

## Cấu trúc thư mục

```
src/
├── api/                    # API services và configuration
│   ├── config.js          # Cấu hình API
│   ├── CryptoUtils.js     # Utilities cho mã hóa
│   └── services/          # API services
│       ├── AuthService.js
│       ├── BookingService.js
│       ├── PaymentService.js
│       └── RoomService.js
├── assets/                # Static assets
│   ├── css/              # Global styles
│   ├── fonts/            # Font files
│   └── images/           # Image assets
├── components/           # Reusable components
│   ├── ui/              # Basic UI components
│   │   ├── BaseButton.vue
│   │   └── BaseInput.vue
│   ├── layout/          # Layout components
│   │   ├── AppHeader.vue
│   │   └── AppFooter.vue
│   └── features/        # Feature-specific components
├── composables/         # Vue 3 composables
├── constants/          # App constants
├── plugins/            # Vue plugins
├── router/             # Vue Router configuration
│   ├── index.js        # Main router config
│   └── routes/         # Route definitions
│       ├── auth.js     # Authentication routes
│       ├── dashboard.js # Dashboard routes
│       └── index.js    # Combined routes
├── stores/             # Pinia stores
│   ├── index.js        # Pinia instance
│   └── modules/        # Store modules
│       ├── auth.js     # Authentication store
│       ├── booking.js  # Booking store
│       └── room.js     # Room store
├── utils/              # Utility functions
├── views/              # Page components
│   ├── auth/           # Authentication pages
│   │   ├── Login.vue
│   │   └── Register.vue
│   ├── dashboard/      # Dashboard pages
│   │   └── index.vue
│   └── errors/         # Error pages
│       └── NotFound.vue
├── App.vue             # Root component
└── main.js             # Application entry point
```

## Các thay đổi chính

### 1. Router Structure
- **Tách routes**: Routes được chia thành các file riêng biệt theo chức năng
- **Navigation guards**: Cải thiện logic bảo vệ routes với authentication
- **Meta fields**: Thêm title và permissions cho mỗi route

### 2. State Management (Pinia)
- **Modular stores**: Chia stores thành các modules riêng biệt
- **Composition API**: Sử dụng Composition API trong stores
- **Type safety**: Cải thiện type safety với computed properties

### 3. Components Organization
- **UI Components**: Tách riêng các component cơ bản (BaseButton, BaseInput)
- **Layout Components**: Header và Footer được tách riêng
- **Feature Components**: Chuẩn bị cho các component theo tính năng

### 4. Error Handling
- **404 Page**: Tạo trang lỗi 404 chuyên nghiệp
- **Error States**: Cải thiện xử lý lỗi trong stores

## Cách sử dụng

### 1. Stores
```javascript
// Sử dụng auth store
import { useAuthStore } from '@/stores/modules/auth.js'

const authStore = useAuthStore()
await authStore.login(credentials)
```

### 2. Routes
```javascript
// Thêm route mới
export const newRoutes = [
  {
    path: '/new-page',
    name: 'NewPage',
    component: () => import('@/views/NewPage.vue'),
    meta: {
      requiresAuth: true,
      title: 'Trang mới'
    }
  }
]
```

### 3. Components
```vue
<!-- Sử dụng UI components -->
<BaseButton 
  variant="primary" 
  size="large" 
  :loading="isLoading"
  @click="handleClick"
>
  Click me
</BaseButton>
```

## Best Practices được áp dụng

1. **Separation of Concerns**: Tách biệt rõ ràng giữa UI, logic, và data
2. **Modular Architecture**: Cấu trúc module dễ mở rộng
3. **Reusable Components**: Components có thể tái sử dụng
4. **Type Safety**: Sử dụng TypeScript-like patterns
5. **Performance**: Lazy loading cho routes và components
6. **Accessibility**: Cải thiện accessibility với ARIA labels
7. **Responsive Design**: Mobile-first approach

## Các tính năng mới

- ✅ Modular routing system
- ✅ Pinia state management
- ✅ Reusable UI components
- ✅ Professional layout
- ✅ Error handling
- ✅ Navigation guards
- ✅ Responsive design
- ✅ Loading states
- ✅ Form validation ready

## Hướng dẫn phát triển

1. **Thêm route mới**: Tạo file trong `src/router/routes/`
2. **Thêm store mới**: Tạo file trong `src/stores/modules/`
3. **Thêm component**: Đặt trong thư mục phù hợp trong `src/components/`
4. **Thêm view**: Đặt trong `src/views/` theo chức năng

Cấu trúc này giúp dự án dễ bảo trì, mở rộng và làm việc theo nhóm hiệu quả hơn.
