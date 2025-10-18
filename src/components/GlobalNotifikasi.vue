<template>
  <div class="fixed top-6 right-6 z-50">
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-x-4"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-4"
    >
      <div
        v-if="notifState.show"
        class="glass-effect rounded-xl p-4 w-80 shadow-2xl"
      >
        <div class="flex items-start gap-3">
          <div v-if="notifState.type === 'success'" class="text-sukses mt-0.5">
            <CheckCircle class="w-6 h-6" />
          </div>
          <div v-if="notifState.type === 'error'" class="text-error mt-0.5">
            <AlertTriangle class="w-6 h-6" />
          </div>
          
          <div class="flex-1">
            <h3 
              class="font-semibold"
              :class="notifState.type === 'success' ? 'text-sukses' : 'text-error'"
            >
              {{ notifState.type === 'success' ? 'Sukses' : 'Error' }}
            </h3>
            <p class="text-sm text-teks-utama">{{ notifState.message }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { CheckCircle, AlertTriangle } from 'lucide-vue-next'
// Import state reaktif dari file utility kita
import notifState from '../utils/notifikasi'
</script>