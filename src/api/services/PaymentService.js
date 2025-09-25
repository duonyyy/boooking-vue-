import axios from 'axios';
import { CryptoUtils } from '../CryptoUtils.js';
import { BASE_URL } from '../config.js';

const SERVICE_BASE_URL = BASE_URL;

export class PaymentService {
    static BASE_URL = SERVICE_BASE_URL;

    // Lấy tiêu đề HTTP
    static getHeader() {
        const token = CryptoUtils.getToken();
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        };
    }

    // Tạo ý định thanh toán
    static async proceedForPayment(body) {
        const resp = await axios.post(`${this.BASE_URL}/payments/pay`, body, {
            headers: this.getHeader(),
        });
        return resp.data; // Trả về ID giao dịch Stripe
    }

    // Cập nhật thanh toán đặt phòng
    static async updateBookingPayment(body) {
        const resp = await axios.put(`${this.BASE_URL}/payments/update`, body, {
            headers: this.getHeader(),
        });
        return resp.data;
    }
}