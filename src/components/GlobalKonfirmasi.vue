<template>
  <div v-if="konfirmasiState.show" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center p-4 z-[99]">
    <div class="glass-effect rounded-2xl p-8 w-full max-w-md">
      
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0 w-12 h-12 rounded-full bg-aksen/20 flex items-center justify-center">
          <AlertTriangle class="w-6 h-6 text-aksen" />
        </div>
        
        <div class="flex-1">
          <h2 class="text-2xl font-bold text-teks-utama mb-2">
            {{ konfirmasiState.title }}
          </h2>
          <p class="text-teks-sekunder">
            {{ konfirmasiState.message }}
          </p>
        </div>
      </div>

      <div class="flex justify-end gap-4 mt-8">
        <button
          @click="jawab(false)"
          class="px-6 py-2 rounded-lg text-teks-sekunder hover:bg-dasar/50"
        >
          Batal
        </button>
        <button
          @click="jawab(true)"
          class="px-6 py-2 bg-aksen text-white rounded-lg hover:bg-aksen-hover"
        >
          Ya, Lanjutkan
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { AlertTriangle } from 'lucide-vue-next'
// Import state dan fungsi 'handleJawab'
import konfirmasiState, { handleJawab } from '../utils/konfirmasi'

// Wrapper agar lebih rapi di template
const jawab = (jawaban) => {
  handleJawab(jawaban)
}
</script>