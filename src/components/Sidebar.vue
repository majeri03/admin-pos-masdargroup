<template>
  <div class="w-64 glass-effect rounded-2xl flex flex-col">
    <div class="h-16 flex items-center justify-center border-b border-dasar/20">
      <h2 class="text-2xl font-bold text-teks-utama">Admin POS</h2>
    </div>

    <nav class="flex-1 px-4 py-6 space-y-2">
      <router-link
        to="/"
        class="flex items-center px-4 py-2 rounded-lg text-teks-sekunder hover:bg-aksen/10"
        active-class="bg-aksen/20 text-aksen font-semibold"
      >
        <Home class="w-5 h-5 mr-3" />
        <span>Dashboard</span>
      </router-link>
      
      <router-link
        to="/lokasi"
        class="flex items-center px-4 py-2 rounded-lg text-teks-sekunder hover:bg-aksen/10"
        active-class="bg-aksen/20 text-aksen font-semibold"
      >
        <Store class="w-5 h-5 mr-3" />
        <span>Manajemen Lokasi</span>
      </router-link>

      <div>
        <button
          @click="toggleInventarisMenu"
          class="flex items-center justify-between w-full px-4 py-2 rounded-lg text-teks-sekunder hover:bg-aksen/10"
          :class="{ 'bg-aksen/20 text-aksen font-semibold': isInventarisMenuActive }"
        >
          <div class="flex items-center">
            <Boxes class="w-5 h-5 mr-3" />
            <span>Inventaris</span>
          </div>
          <ChevronDown
            class="w-4 h-4 transition-transform"
            :class="{ 'rotate-180': isInventarisOpen }"
          />
        </button>
        <div v-if="isInventarisOpen" class="mt-2 space-y-2 pl-6">
          <router-link
            to="/kategori"
            class="flex items-center px-4 py-2 rounded-lg text-sm text-teks-sekunder hover:bg-aksen/10"
            active-class="bg-aksen/20 text-aksen font-semibold"
          >
            <Package class="w-4 h-4 mr-3" />
            <span>Kategori Produk</span>
          </router-link>
          <router-link
            to="/produk"
            class="flex items-center px-4 py-2 rounded-lg text-sm text-teks-sekunder hover:bg-aksen/10"
            active-class="bg-aksen/20 text-aksen font-semibold"
          >
            <PackagePlus class="w-4 h-4 mr-3" />
            <span>Manajemen Produk</span>
          </router-link>
        </div>
      </div>
      
      <div>
        <button
          @click="togglePembelianMenu"
          class="flex items-center justify-between w-full px-4 py-2 rounded-lg text-teks-sekunder hover:bg-aksen/10"
          :class="{ 'bg-aksen/20 text-aksen font-semibold': isPembelianMenuActive }"
        >
          <div class="flex items-center">
            <Truck class="w-5 h-5 mr-3" />
            <span>Pembelian</span>
          </div>
          <ChevronDown
            class="w-4 h-4 transition-transform"
            :class="{ 'rotate-180': isPembelianOpen }"
          />
        </button>
        <div v-if="isPembelianOpen" class="mt-2 space-y-2 pl-6">
          <router-link
            to="/supplier"
            class="flex items-center px-4 py-2 rounded-lg text-sm text-teks-sekunder hover:bg-aksen/10"
            active-class="bg-aksen/20 text-aksen font-semibold"
          >
            <Contact class="w-4 h-4 mr-3" />
            <span>Data Supplier</span>
          </router-link>
          <router-link
              to="/penerimaan-barang"
              class="flex items-center px-4 py-2 rounded-lg text-sm text-teks-sekunder hover:bg-aksen/10"
              active-class="bg-aksen/20 text-aksen font-semibold"
            >
              <ShoppingCart class="w-4 h-4 mr-3" />
              <span>Penerimaan Barang</span>
          </router-link>
        </div>
      </div>
      </nav>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { 
  Home, 
  Store, 
  Boxes,
  Package,
  PackagePlus,
  ChevronDown,
  Truck,      // Ikon baru untuk Pembelian
  Contact,
  ShoppingCart
} from 'lucide-vue-next'

const route = useRoute()

// --- State Inventaris ---
const isInventarisMenuActive = computed(() => 
  route.path.startsWith('/kategori') || route.path.startsWith('/produk')
)
const isInventarisOpen = ref(isInventarisMenuActive.value)
const toggleInventarisMenu = () => {
  isInventarisOpen.value = !isInventarisOpen.value
}

// --- State Pembelian (BARU) ---
const isPembelianMenuActive = computed(() => 
  route.path.startsWith('/supplier') ||
  route.path.startsWith('/penerimaan-barang')
)
const isPembelianOpen = ref(isPembelianMenuActive.value)
const togglePembelianMenu = () => {
  isPembelianOpen.value = !isPembelianOpen.value
}
</script>