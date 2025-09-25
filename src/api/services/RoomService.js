import axios from 'axios';
import { CryptoUtils } from '../CryptoUtils.js';
import { BASE_URL } from '../config.js';

const SERVICE_BASE_URL = BASE_URL;

class RoomService {
  static BASE_URL = SERVICE_BASE_URL;
  // Lấy tiêu đề HTTP
  static getHeader() {
    const token = CryptoUtils.getToken();
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
  // Thêm phòng mới
  static async addRoom(formData) {
    const resp = await axios.post(`${this.BASE_URL}/rooms/add`, formData, {
      headers: {
        ...this.getHeader(),
        'Content-Type': 'multipart/form-data',
      },
    });
    return resp.data;
  }

  // Lấy danh sách loại phòng
  static async getRoomTypes() {
    const resp = await axios.get(`${this.BASE_URL}/rooms/types`);
    return resp.data;
  }

  // Lấy tất cả phòng
  static async getAllRooms() {
    const resp = await axios.get(`${this.BASE_URL}/rooms/all`);
    return resp.data;
  }

  // Lấy chi tiết phòng theo ID
  static async getRoomById(roomId) {
    const resp = await axios.get(`${this.BASE_URL}/rooms/${roomId}`);
    return resp.data;
  }

  // Xóa phòng
  static async deleteRoom(roomId) {
    const resp = await axios.delete(`${this.BASE_URL}/rooms/delete/${roomId}`, {
      headers: this.getHeader(),
    });
    return resp.data;
  }

  // Cập nhật phòng
  static async updateRoom(formData) {
    const resp = await axios.put(`${this.BASE_URL}/rooms/update`, formData, {
      headers: {
        ...this.getHeader(),
        'Content-Type': 'multipart/form-data',
      },
    });
    return resp.data;
  }

  // Lấy danh sách phòng trống
  static async getAvailableRooms(checkInDate, checkOutDate, roomType) {
    console.log('checkInDate from api: ' + checkInDate);
    console.log('checkOutDate from api: ' + checkOutDate);
    const params = new URLSearchParams({ checkInDate, checkOutDate });
    if (roomType) params.append('roomType', roomType);
    const resp = await axios.get(`${this.BASE_URL}/rooms/available?${params.toString()}`);
    return resp.data;
  }
}

export default RoomService;
