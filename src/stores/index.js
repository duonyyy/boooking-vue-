import { createPinia } from 'pinia'

// Create pinia instance
const pinia = createPinia()

export default pinia

// Export all stores for easy access
export { useAuthStore } from './modules/auth.js'
export { useBookingStore } from './modules/booking.js'
export { useRoomStore } from './modules/room.js'
