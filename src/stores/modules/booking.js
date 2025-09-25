import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import BookingService from '@/api/services/BookingService.js'

export const useBookingStore = defineStore('booking', () => {
  // State
  const bookings = ref([])
  const currentBooking = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const activeBookings = computed(() => 
    bookings.value.filter(booking => booking.status === 'active')
  )
  
  const completedBookings = computed(() => 
    bookings.value.filter(booking => booking.status === 'completed')
  )
  
  const cancelledBookings = computed(() => 
    bookings.value.filter(booking => booking.status === 'cancelled')
  )

  // Actions
  const fetchBookings = async (userId = null) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await BookingService.getAllBookings()
      
      if (response.success) {
        bookings.value = response.data
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tải danh sách đặt phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const createBooking = async (bookingData) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await BookingService.bookRoom(bookingData)
      
      if (response.success) {
        bookings.value.push(response.data)
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tạo đặt phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const updateBooking = async (bookingId, updateData) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await BookingService.updateBooking(bookingId, updateData)
      
      if (response.success) {
        const index = bookings.value.findIndex(b => b.id === bookingId)
        if (index !== -1) {
          bookings.value[index] = response.data
        }
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi cập nhật đặt phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const cancelBooking = async (bookingId) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await BookingService.cancelBooking(bookingId)
      
      if (response.success) {
        const index = bookings.value.findIndex(b => b.id === bookingId)
        if (index !== -1) {
          bookings.value[index].status = 'cancelled'
        }
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi hủy đặt phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const getBookingById = async (bookingId) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await BookingService.getBookingByReference(bookingId)
      
      if (response.success) {
        currentBooking.value = response.data
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tải thông tin đặt phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const clearError = () => {
    error.value = null
  }

  const clearCurrentBooking = () => {
    currentBooking.value = null
  }

  return {
    // State
    bookings,
    currentBooking,
    isLoading,
    error,
    
    // Getters
    activeBookings,
    completedBookings,
    cancelledBookings,
    
    // Actions
    fetchBookings,
    createBooking,
    updateBooking,
    cancelBooking,
    getBookingById,
    clearError,
    clearCurrentBooking
  }
})
