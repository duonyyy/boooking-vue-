import CryptoJS from 'crypto-js';

import { ENCRYPTION_KEY } from './config.js';

export class CryptoUtils {
  static ENCRYPTION_KEY = ENCRYPTION_KEY;

  // Mã hóa token bằng CryptoJS
  static encrypt(token) {
    if (!ENCRYPTION_KEY) {
      return token;
    }
    return CryptoJS.AES.encrypt(token, ENCRYPTION_KEY.toString()).toString();
  }

  // Giải mã token bằng CryptoJS
  static decrypt(token) {
    if (!ENCRYPTION_KEY) {
      return token;
    }
    try {
      const bytes = CryptoJS.AES.decrypt(token, ENCRYPTION_KEY.toString());
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (e) {
      return null;
    }
  }

  // Lưu token
  static saveToken(token) {
    const encryptedToken = this.encrypt(token);
    localStorage.setItem('token', encryptedToken);
  }
  // Lấy token
  static getToken() {
    const encryptedToken = localStorage.getItem('token');
    if (!encryptedToken) return null;
    return this.decrypt(encryptedToken);
  }
  //save role
  static saveRole(role) {
    const encryptedRole = this.encrypt(role);
    localStorage.setItem('role', encryptedRole);
  }

  //get role
  static getRole() {
    const encryptedRole = localStorage.getItem('role');
    if (!encryptedRole) return null;
    return this.decrypt(encryptedRole);
  }
  // Xóa thông tin xác thực
  static clearAuth() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
  
}
