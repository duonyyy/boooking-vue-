import axios from 'axios';
import { CryptoUtils } from '../CryptoUtils.js';
import { BASE_URL } from '../config.js';

const SERVICE_BASE_URL = BASE_URL;

class BookingService {
    static BASE_URL = SERVICE_BASE_URL;

    // Lấy tiêu đề HTTP
    static getHeader() {
        const token = CryptoUtils.getToken();
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        };
    }

    // Lấy thông tin đặt phòng theo mã
    static async getBookingByReference(bookingCode) {
        const resp = await axios.get(`${this.BASE_URL}/bookings/${bookingCode}`);
        return resp.data;
    }

    // Đặt phòng
    static async bookRoom(booking) {
        const resp = await axios.post(`${this.BASE_URL}/bookings`, booking, {
            headers: this.getHeader(),
        });
        return resp.data;
    }

    // Lấy tất cả đặt phòng
    static async getAllBookings() {
        const resp = await axios.get(`${this.BASE_URL}/bookings/all`, {
            headers: this.getHeader(),
        });
        return resp.data;
    }

    // Cập nhật đặt phòng
    static async updateBooking(booking) {
        const resp = await axios.put(`${this.BASE_URL}/bookings/update`, booking, {
            headers: this.getHeader(),
        });
        return resp.data;
    }
}

export default BookingService;