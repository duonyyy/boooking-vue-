<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="app">
    <AppHeader />
    
    <main class="app-main">
      <router-view />
    </main>
    
    <AppFooter />
  </div>
</template>

<style scoped>
.app {
  @apply min-h-screen flex flex-col;
}

.app-main {
  @apply flex-1 container-custom py-6;
}
</style>
