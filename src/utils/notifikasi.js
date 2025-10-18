// src/utils/notifikasi.js

import { reactive } from 'vue'

// 1. Definisikan state (status)
const state = reactive({
  show: false,
  message: '',
  type: 'success' // 'success' atau 'error'
})

let timeoutId = null // Untuk menyimpan ID timeout

// 2. Buat fungsi untuk menampilkan notifikasi
export const showNotif = (message, type = 'success', duration = 3000) => {
  // Hapus timeout sebelumnya jika ada
  if (timeoutId) {
    clearTimeout(timeoutId)
  }

  state.message = message
  state.type = type
  state.show = true

  // Sembunyikan notifikasi setelah durasi tertentu
  timeoutId = setTimeout(() => {
    state.show = false
  }, duration)
}

// 3. Ekspor state agar bisa dibaca oleh komponen UI
export default state