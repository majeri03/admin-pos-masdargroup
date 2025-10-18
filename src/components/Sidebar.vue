<template>
  <div class="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
    <div class="h-16 flex items-center justify-center border-b border-gray-200">
      <h2 class="text-2xl font-bold text-gray-900">Admin POS</h2>
    </div>

    <nav class="flex-1 px-4 py-6 space-y-2">
      <router-link
        to="/"
        class="flex items-center px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900"
        active-class="bg-gray-200 text-gray-900 font-semibold"
      >
        <span class="mr-3">🏠</span> 
        <span>Dashboard</span>
      </router-link>
      
      </nav>
  </div>
</template>

<script setup>
// Script tidak dibutuhkan untuk menu statis
</script>

<style scoped>
/* Styling khusus untuk router-link yang aktif.
  Kita sudah pakai 'active-class' dari Tailwind, tapi ini cara lain jika diperlukan.
*/
.router-link-exact-active {
  /* @apply bg-gray-200 text-gray-900 font-semibold; */
}
</style>