<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-teks-utama">Kategori Produk</h1>
      <button
        @click="bukaModalTambah"
        class="flex items-center gap-2 px-4 py-2 bg-aksen text-white rounded-lg shadow-md hover:bg-aksen-hover"
      >
        <Plus class="w-5 h-5" />
        Tambah Kategori
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="kategori in daftarKategori"
        :key="kategori.id"
        class="glass-effect p-6 rounded-2xl flex items-center justify-between"
      >
        <h3 class="text-xl font-semibold text-teks-utama">{{ kategori.nama }}</h3>
        <div class="flex gap-2">
          <button @click="bukaModalEdit(kategori)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Pencil class="w-4 h-4" />
          </button>
          <button @click="handleHapus(kategori.id)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center p-4">
      <div class="glass-effect rounded-2xl p-8 w-full max-w-lg">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-teks-utama">
            {{ modeEdit ? 'Edit Kategori' : 'Tambah Kategori Baru' }}
          </h2>
          <button @click="tutupModal" class="p-1 text-teks-sekunder hover:text-aksen">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <form @submit.prevent="handleSimpan">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Nama Kategori</label>
              <input v-model="formData.nama" type="text" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
          </div>
          <div class="flex justify-end mt-6">
            <button type="submit" class="px-6 py-2 bg-aksen text-white rounded-lg hover:bg-aksen-hover">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../firebase/config' // Import koneksi db
import { 
  collection, 
  onSnapshot, 
  addDoc,    
  updateDoc, 
  deleteDoc, 
  doc        
} from 'firebase/firestore'
import { Plus, Pencil, Trash2, X } from 'lucide-vue-next'
import { showNotif } from '../utils/notifikasi' // Import notifikasi kita
import { showKonfirmasi } from '../utils/konfirmasi'
// --- State Management ---
const daftarKategori = ref([]) 
const showModal = ref(false)   
const modeEdit = ref(false)    
const editId = ref(null)       

const formData = ref({
  nama: ''
})

// Referensi ke koleksi 'kategori' di Firestore
const koleksiKategori = collection(db, 'kategori')

// --- Lifecycle Hooks ---
onMounted(() => {
  onSnapshot(koleksiKategori, (querySnapshot) => {
    const list = []
    querySnapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() })
    })
    daftarKategori.value = list 
  })
})

// --- Modal & Form Functions ---
const resetForm = () => {
  formData.value = { nama: '' }
  editId.value = null
  modeEdit.value = false
}

const tutupModal = () => {
  showModal.value = false
  resetForm()
}

const bukaModalTambah = () => {
  resetForm()
  modeEdit.value = false
  showModal.value = true
}

const bukaModalEdit = (kategori) => {
  formData.value = { 
    nama: kategori.nama
  }
  editId.value = kategori.id
  modeEdit.value = true
  showModal.value = true
}

// --- CRUD Functions ---
const handleSimpan = async () => {
  if (!formData.value.nama) return 

  try {
    if (modeEdit.value) {
      const docRef = doc(db, 'kategori', editId.value)
      await updateDoc(docRef, formData.value)
      showNotif('Kategori berhasil diperbarui!', 'success')
    } else {
      await addDoc(koleksiKategori, formData.value)
      showNotif('Kategori baru berhasil ditambahkan!', 'success')
    }
    tutupModal() 
  } catch (error) {
    console.error("Error saving document: ", error);
    showNotif('Terjadi kesalahan saat menyimpan data.', 'error')
  }
}

const handleHapus = async (id) => {
  const konfirmasi = await showKonfirmasi(
    "Data kategori ini akan dihapus secara permanen. Anda yakin?",
    "Konfirmasi Hapus"
  )
  if (konfirmasi) {
    try {
      await deleteDoc(doc(db, 'kategori', id))
      showNotif('Kategori berhasil dihapus.', 'success')
    } catch (error) {
      console.error("Error deleting document: ", error);
      showNotif('Gagal menghapus kategori.', 'error')
    }
  }
}
</script>