<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

console.log(authStore.user)

console.log(authStore.isLoggedIn)

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
  <div>
    <h2>Dashboard</h2>

    <p v-if="authStore.isLoggedIn">
      Welcome {{ authStore.user?.name }}
    </p>

    <button @click="handleLogout">
      Logout
    </button>
  </div>
</template>