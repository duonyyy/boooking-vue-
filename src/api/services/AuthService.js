import axios from 'axios';
import { CryptoUtils } from '../CryptoUtils.js';
import { BASE_URL } from '../config.js';

const SERVICE_BASE_URL = BASE_URL;

class AuthService {
  static BASE_URL = SERVICE_BASE_URL;
  // Lấy tiêu đề HTTP
  static getHeader() {
    const token = CryptoUtils.getToken();
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
  /** AUTH AND USERS API METHODS */
  // Đăng ký người dùng
  static async registerUser(registrationData) {
    const res = await axios.post(
      `${this.BASE_URL}/auth/register`,
      registrationData
    );
    return res.data;
  }
  // Đăng nhập người dùng
  static async loginUser(loginData) {
    const resp = await axios.post(`${this.BASE_URL}/auth/login`, loginData);
    return resp.data;
  }
  // Lấy hồ sơ người dùng
  static async myProfile() {
    const res = await axios.get(`${this.BASE_URL}/users/account`, {
      headers: this.getHeader(),
    });
    return res.data;
  }
  // Lấy danh sách đặt phòng của người dùng
  static async myBookings() {
    const resp = await axios.get(`${this.BASE_URL}/users/bookings`, {
      headers: this.getHeader(),
    });
    return resp.data;
  }

  // Xóa tài khoản người dùng
  static async deleteAccount() {
    const resp = await axios.delete(`${this.BASE_URL}/users/delete`, {
      headers: this.getHeader(),
    });
    return resp.data;
  }

  // Đăng xuất
  static logout() {
    CryptoUtils.clearAuth();
  }

  // Kiểm tra xác thực
  static isAuthenticated() {
    const token = CryptoUtils.getToken();
    return !!token;
  }

  // Kiểm tra vai trò quản trị viên
  static isAdmin() {
    const role = CryptoUtils.getRole();
    return role === 'ADMIN';
  }

  // Kiểm tra vai trò khách hàng
  static isCustomer() {
    const role = CryptoUtils.getRole();
    return role === 'CUSTOMER';
  }
}

export default AuthService;
