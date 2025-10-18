<template>
  <div class="flex h-screen bg-latar p-4 gap-4">
    <GlobalNotifikasi />
    <GlobalKonfirmasi />
    <Sidebar />

    <div class="flex-1 flex flex-col overflow-hidden gap-4">
      
      <header class="glass-effect h-16 flex items-center px-6 rounded-2xl">
        <h1 class="text-xl font-semibold text-teks-utama">
          {{ $route.name }}
        </h1>
      </header>

      <main class="flex-1 overflow-x-hidden overflow-y-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
import GlobalNotifikasi from '../components/GlobalNotifikasi.vue'
import GlobalKonfirmasi from '../components/GlobalKonfirmasi.vue'
</script>