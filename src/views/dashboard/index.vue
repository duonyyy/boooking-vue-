<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <div class="page-header">
      <h1 class="page-title">Bảng điều khiển</h1>
      <p class="page-subtitle">Chào mừng bạn đến với hệ thống đặt phòng khách sạn</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Tổng phòng</p>
              <p class="text-2xl font-semibold text-gray-900">150</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Đặt phòng hôm nay</p>
              <p class="text-2xl font-semibold text-gray-900">24</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-warning-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-warning-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Doanh thu</p>
              <p class="text-2xl font-semibold text-gray-900">$12,450</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-body">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-danger-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-danger-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Khách hàng</p>
              <p class="text-2xl font-semibold text-gray-900">1,234</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="card">
      <div class="card-header">
        <h3 class="text-lg font-semibold text-gray-900">Thao tác nhanh</h3>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <router-link to="/rooms" class="btn btn-primary btn-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
            </svg>
            Quản lý phòng
          </router-link>
          
          <router-link to="/bookings" class="btn btn-success btn-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            Đặt phòng mới
          </router-link>
          
          <router-link to="/customers" class="btn btn-warning btn-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
            Quản lý khách hàng
          </router-link>
        </div>
      </div>
    </div>

    <!-- Recent Bookings -->
    <div class="card">
      <div class="card-header">
        <h3 class="text-lg font-semibold text-gray-900">Đặt phòng gần đây</h3>
      </div>
      <div class="card-body">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khách hàng</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phòng</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày nhận</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tổng tiền</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="booking in recentBookings" :key="booking.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span class="text-sm font-medium text-primary-600">{{ booking.customer.charAt(0) }}</span>
                    </div>
                    <div class="ml-3">
                      <div class="text-sm font-medium text-gray-900">{{ booking.customer }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ booking.room }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ booking.checkIn }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="badge" :class="getStatusBadgeClass(booking.status)">{{ booking.status }}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ booking.total }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tailwind CSS Demo -->
    <div class="card">
      <div class="card-header">
        <h3 class="text-lg font-semibold text-gray-900">Tailwind CSS Demo</h3>
      </div>
      <div class="card-body">
        <div class="space-y-6">
          <!-- Colors Demo -->
          <div>
            <h4 class="text-md font-medium text-gray-900 mb-3">Color Palette</h4>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div class="text-center">
                <div class="w-16 h-16 bg-primary-500 rounded-lg mx-auto mb-2"></div>
                <p class="text-xs text-gray-600">Primary</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-success-500 rounded-lg mx-auto mb-2"></div>
                <p class="text-xs text-gray-600">Success</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-warning-500 rounded-lg mx-auto mb-2"></div>
                <p class="text-xs text-gray-600">Warning</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-danger-500 rounded-lg mx-auto mb-2"></div>
                <p class="text-xs text-gray-600">Danger</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-gray-500 rounded-lg mx-auto mb-2"></div>
                <p class="text-xs text-gray-600">Gray</p>
              </div>
            </div>
          </div>

          <!-- Buttons Demo -->
          <div>
            <h4 class="text-md font-medium text-gray-900 mb-3">Button Variants</h4>
            <div class="flex flex-wrap gap-3">
              <button class="btn btn-primary">Primary</button>
              <button class="btn btn-secondary">Secondary</button>
              <button class="btn btn-success">Success</button>
              <button class="btn btn-warning">Warning</button>
              <button class="btn btn-danger">Danger</button>
              <button class="btn btn-outline">Outline</button>
            </div>
          </div>

          <!-- Form Demo -->
          <div>
            <h4 class="text-md font-medium text-gray-900 mb-3">Form Elements</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BaseInput
                v-model="demoForm.email"
                label="Email"
                type="email"
                placeholder="Nhập email của bạn"
                help-text="Chúng tôi sẽ không chia sẻ email của bạn"
              />
              <BaseInput
                v-model="demoForm.password"
                label="Mật khẩu"
                type="password"
                placeholder="Nhập mật khẩu"
                required
              />
            </div>
          </div>

          <!-- Animations Demo -->
          <div>
            <h4 class="text-md font-medium text-gray-900 mb-3">Animations</h4>
            <div class="flex space-x-4">
              <div class="w-16 h-16 bg-primary-500 rounded-lg animate-bounce"></div>
              <div class="w-16 h-16 bg-success-500 rounded-lg animate-pulse"></div>
              <div class="w-16 h-16 bg-warning-500 rounded-lg animate-ping"></div>
              <div class="w-16 h-16 bg-danger-500 rounded-lg animate-spin"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'

// Demo data
const recentBookings = ref([
  {
    id: 1,
    customer: 'Nguyễn Văn A',
    room: 'Phòng 101 - Deluxe',
    checkIn: '2024-01-15',
    status: 'Đã xác nhận',
    total: '$150'
  },
  {
    id: 2,
    customer: 'Trần Thị B',
    room: 'Phòng 205 - Standard',
    checkIn: '2024-01-16',
    status: 'Đang chờ',
    total: '$100'
  },
  {
    id: 3,
    customer: 'Lê Văn C',
    room: 'Phòng 301 - Suite',
    checkIn: '2024-01-17',
    status: 'Đã hủy',
    total: '$200'
  }
])

const demoForm = ref({
  email: '',
  password: ''
})

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Đã xác nhận':
      return 'badge-success'
    case 'Đang chờ':
      return 'badge-warning'
    case 'Đã hủy':
      return 'badge-danger'
    default:
      return 'badge-gray'
  }
}
</script>