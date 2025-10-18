<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-teks-utama">Manajemen Lokasi</h1>
      <button
        @click="bukaModalTambah"
        class="flex items-center gap-2 px-4 py-2 bg-aksen text-white rounded-lg shadow-md hover:bg-aksen-hover"
      >
        <Plus class="w-5 h-5" />
        Tambah Lokasi
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="lokasi in daftarLokasi"
        :key="lokasi.id"
        class="glass-effect p-6 rounded-2xl flex flex-col justify-between"
      >
        <div>
          <h3 class="text-xl font-semibold text-teks-utama mb-2">{{ lokasi.nama }}</h3>
          <p class="text-teks-sekunder text-sm mb-1">{{ lokasi.alamat }}</p>
          <p class="text-teks-sekunder text-sm font-medium">{{ lokasi.telp }}</p>
        </div>
        <div class="flex justify-end gap-2 mt-4">
          <button @click="bukaModalEdit(lokasi)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Pencil class="w-4 h-4" />
          </button>
          <button @click="handleHapus(lokasi.id)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center p-4">
      <div class="glass-effect rounded-2xl p-8 w-full max-w-lg">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-teks-utama">
            {{ modeEdit ? 'Edit Lokasi' : 'Tambah Lokasi Baru' }}
          </h2>
          <button @click="tutupModal" class="p-1 text-teks-sekunder hover:text-aksen">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <form @submit.prevent="handleSimpan">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Nama Lokasi</label>
              <input v-model="formData.nama" type="text" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Alamat</label>
              <textarea v-model="formData.alamat" rows="3" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Telepon</label>
              <input v-model="formData.telp" type="text" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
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
import { db } from '../firebase/config' 
import { 
  collection, 
  onSnapshot, 
  addDoc,    
  updateDoc, 
  deleteDoc, 
  doc        
} from 'firebase/firestore'
import { Plus, Pencil, Trash2, X } from 'lucide-vue-next'
// 1. IMPORT FUNGSI NOTIFIKASI
import { showNotif } from '../utils/notifikasi'
import { showKonfirmasi } from '../utils/konfirmasi'
// --- State Management (Tidak berubah) ---
const daftarLokasi = ref([]) 
const showModal = ref(false)   
const modeEdit = ref(false)    
const editId = ref(null)       

const formData = ref({
  nama: '',
  alamat: '',
  telp: ''
})

const koleksiLokasi = collection(db, 'lokasi')

// --- Lifecycle (Tidak berubah) ---
onMounted(() => {
  onSnapshot(koleksiLokasi, (querySnapshot) => {
    const list = []
    querySnapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() })
    })
    daftarLokasi.value = list 
  })
})

// --- Modal & Form Functions (Tidak berubah) ---
const resetForm = () => {
  formData.value = { nama: '', alamat: '', telp: '' }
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

const bukaModalEdit = (lokasi) => {
  formData.value = { 
    nama: lokasi.nama, 
    alamat: lokasi.alamat, 
    telp: lokasi.telp 
  }
  editId.value = lokasi.id 
  modeEdit.value = true
  showModal.value = true
}

// --- CRUD Functions (KITA UPDATE DI SINI) ---
const handleSimpan = async () => {
  if (!formData.value.nama) return 

  try {
    if (modeEdit.value) {
      const docRef = doc(db, 'lokasi', editId.value)
      await updateDoc(docRef, formData.value)
      // 2. PANGGIL NOTIFIKASI SUKSES
      showNotif('Lokasi berhasil diperbarui!', 'success')
    } else {
      await addDoc(koleksiLokasi, formData.value)
      // 2. PANGGIL NOTIFIKASI SUKSES
      showNotif('Lokasi baru berhasil ditambahkan!', 'success')
    }
    tutupModal() 
  } catch (error) {
    console.error("Error saving document: ", error);
    // 3. PANGGIL NOTIFIKASI ERROR
    showNotif('Terjadi kesalahan saat menyimpan data.', 'error')
  }
}

const handleHapus = async (id) => {
  const konfirmasi = await showKonfirmasi(
    "Data lokasi ini akan dihapus secara permanen. Anda yakin?",
    "Konfirmasi Hapus"
  )
  if (konfirmasi) {
    try {
      await deleteDoc(doc(db, 'lokasi', id))
      showNotif('lokasi berhasil dihapus.', 'success')
    } catch (error) {
      console.error("Error deleting document: ", error);
      showNotif('Gagal menghapus lokasi.', 'error')
    }
  }
}
</script>