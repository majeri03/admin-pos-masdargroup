<template>
  <div class="flex h-screen bg-abu-muda">
    <Sidebar />

    <div class="flex-1 flex flex-col overflow-hidden">
      <header class="bg-white shadow-md h-16 flex items-center px-6">
        <h1 class="text-xl font-semibold text-gray-800">
          {{ $route.name }} </h1>
      </header>

      <main class="flex-1 overflow-x-hidden overflow-y-auto bg-abu-muda p-6">
        <router-view /> </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
</script>