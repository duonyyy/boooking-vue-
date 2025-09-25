import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import RoomService from '@/api/services/RoomService.js'

export const useRoomStore = defineStore('room', () => {
  // State
  const rooms = ref([])
  const currentRoom = ref(null)
  const availableRooms = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const roomTypes = computed(() => {
    const types = [...new Set(rooms.value.map(room => room.type))]
    return types
  })
  
  const roomsByType = computed(() => {
    return roomTypes.value.reduce((acc, type) => {
      acc[type] = rooms.value.filter(room => room.type === type)
      return acc
    }, {})
  })
  
  const availableRoomsByType = computed(() => {
    return roomTypes.value.reduce((acc, type) => {
      acc[type] = availableRooms.value.filter(room => room.type === type)
      return acc
    }, {})
  })

  // Actions
  const fetchRooms = async () => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await RoomService.getAllRooms()
      
      if (response.success) {
        rooms.value = response.data
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tải danh sách phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const fetchAvailableRooms = async (checkIn, checkOut, roomType = null) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await RoomService.getAvailableRooms(checkIn, checkOut, roomType)
      
      if (response.success) {
        availableRooms.value = response.data
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tải danh sách phòng trống'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const getRoomById = async (roomId) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await RoomService.getRoomById(roomId)
      
      if (response.success) {
        currentRoom.value = response.data
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tải thông tin phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const searchRooms = async (filters) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await RoomService.searchRooms(filters)
      
      if (response.success) {
        return { success: true, data: response.data }
      } else {
        error.value = response.message
        return { success: false, message: response.message }
      }
    } catch (err) {
      error.value = err.message || 'Lỗi khi tìm kiếm phòng'
      return { success: false, message: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const clearError = () => {
    error.value = null
  }

  const clearCurrentRoom = () => {
    currentRoom.value = null
  }

  const clearAvailableRooms = () => {
    availableRooms.value = []
  }

  return {
    // State
    rooms,
    currentRoom,
    availableRooms,
    isLoading,
    error,
    
    // Getters
    roomTypes,
    roomsByType,
    availableRoomsByType,
    
    // Actions
    fetchRooms,
    fetchAvailableRooms,
    getRoomById,
    searchRooms,
    clearError,
    clearCurrentRoom,
    clearAvailableRooms
  }
})
