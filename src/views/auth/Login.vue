<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { AuthService } from '@/api/services/AuthService.js';
import { CryptoUtils } from '@/api/CryptoUtils.js';

const router = useRouter();
const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMsg = ref('');

async function onSubmit() {
  errorMsg.value = '';
  loading.value = true;
  try {
    const data = await AuthService.loginUser({ email: email.value, password: password.value });
    // Expecting backend returns token and role
    if (data?.token) {
      CryptoUtils.saveToken(data.token);
    }
    if (data?.role) {
      CryptoUtils.saveRole(data.role);
    }
    router.push({ name: 'dashboard' });
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'Đăng nhập thất bại';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section>
    <h1>Đăng nhập</h1>
    <form @submit.prevent="onSubmit">
      <label>
        Email
        <input v-model="email" type="email" required placeholder="you@example.com" />
      </label>
      <label>
        Mật khẩu
        <input v-model="password" type="password" required placeholder="••••••••" />
      </label>
      <button :disabled="loading" type="submit">{{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}</button>
      <p v-if="errorMsg" style="color:#d00">{{ errorMsg }}</p>
    </form>
    <p>
      Chưa có tài khoản?
      <router-link :to="{ name: 'register' }">Đăng ký</router-link>
    </p>
  </section>
</template>

<style scoped>
section { max-width: 420px; margin: 48px auto; }
form { display: grid; gap: 12px; }
label { display: grid; gap: 6px; }
input { padding: 10px 12px; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 10px 14px; border: none; border-radius: 6px; background: #3b82f6; color: #fff; cursor: pointer; }
button[disabled] { opacity: 0.6; cursor: default; }
a { color: #3b82f6; }
</style>


