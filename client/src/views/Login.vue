<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser } from '@/api/userApi'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref(null)

const login = async () => {
  try {
    loading.value = true
    error.value = null

    const response = await loginUser({
      email: email.value,
      password: password.value
    });
    authStore.setAuth(res.data.user, res.data.token)
    router.push('/Home')

  } catch (err) {
    error.value =
      err.response?.data?.message || 'Invalid email or password'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <h2>Login</h2>

    <form @submit.prevent="login">
      <input
        v-model="email"
        type="email"
        placeholder="Enter Email"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Enter Password"
        required
      />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>

    <p v-if="error" style="color: red;">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.login-container {
  width: 300px;
  margin: 100px auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
input {
  padding: 8px;
}
button {
  padding: 8px;
  cursor: pointer;
}
</style>