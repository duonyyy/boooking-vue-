<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { AuthService } from '@/api/services/AuthService.js';

const router = useRouter();
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  password: '',
});
const loading = ref(false);
const errorMsg = ref('');

async function onSubmit() {
  errorMsg.value = '';
  loading.value = true;
  try {
    await AuthService.registerUser(form.value);
    router.push({ name: 'login' });
  } catch (e) {
    errorMsg.value = e?.response?.data?.message || 'Đăng ký thất bại';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section>
    <h1>Đăng ký</h1>
    <form @submit.prevent="onSubmit">
      <div class="grid">
        <label>
          Họ
          <input v-model="form.lastName" required />
        </label>
        <label>
          Tên
          <input v-model="form.firstName" required />
        </label>
      </div>
      <label>
        Email
        <input v-model="form.email" type="email" required />
      </label>
      <label>
        Số điện thoại
        <input v-model="form.phoneNumber" required />
      </label>
      <label>
        Mật khẩu
        <input v-model="form.password" type="password" required />
      </label>
      <button :disabled="loading" type="submit">{{ loading ? 'Đang đăng ký...' : 'Đăng ký' }}</button>
      <p v-if="errorMsg" style="color:#d00">{{ errorMsg }}</p>
    </form>
    <p>
      Đã có tài khoản?
      <router-link :to="{ name: 'login' }">Đăng nhập</router-link>
    </p>
  </section>
</template>

<style scoped>
section { max-width: 520px; margin: 48px auto; }
form { display: grid; gap: 12px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
label { display: grid; gap: 6px; }
input { padding: 10px 12px; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 10px 14px; border: none; border-radius: 6px; background: #16a34a; color: #fff; cursor: pointer; }
button[disabled] { opacity: 0.6; cursor: default; }
a { color: #3b82f6; }
</style>


