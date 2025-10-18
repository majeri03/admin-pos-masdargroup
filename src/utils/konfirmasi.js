// src/utils/konfirmasi.js
import { reactive } from 'vue'

const state = reactive({
  show: false,
  title: 'Konfirmasi',
  message: 'Apakah Anda yakin?',
  resolve: null, // Ini akan menyimpan fungsi 'resolve' dari Promise
})

/**
 * Menampilkan modal konfirmasi dan mengembalikan Promise
 * @param {string} message Pesan yang akan ditampilkan
 * @param {string} [title='Konfirmasi'] Judul modal
 * @returns {Promise<boolean>} Resolve true jika "Ya", false jika "Batal"
 */
export const showKonfirmasi = (message, title = 'Konfirmasi') => {
  state.show = true
  state.message = message
  state.title = title
  
  // Buat Promise baru yang akan "ditahan"
  // sampai pengguna mengklik tombol
  return new Promise((resolve) => {
    state.resolve = resolve // Simpan fungsi resolve
  })
}

// Fungsi internal untuk menutup modal dan mengirim jawaban
export const handleJawab = (jawaban) => {
  if (state.resolve) {
    state.resolve(jawaban)
  }
  state.show = false
}

export default state // Ekspor state agar bisa dibaca komponen