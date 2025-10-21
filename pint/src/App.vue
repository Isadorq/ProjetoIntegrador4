<template>
  <div id="app">
    <Navbar />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
</script>

<style>
body {
  margin: 0;
  font-family: 'Poppins', sans-serif;
}

.content {
  padding: 20px;
}
</style>
