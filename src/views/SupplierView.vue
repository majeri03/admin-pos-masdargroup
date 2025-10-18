<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-teks-utama">Data Supplier</h1>
      <button
        @click="bukaModalTambah"
        class="flex items-center gap-2 px-4 py-2 bg-aksen text-white rounded-lg shadow-md hover:bg-aksen-hover"
      >
        <Plus class="w-5 h-5" />
        Tambah Supplier
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="supplier in daftarSupplier"
        :key="supplier.id"
        class="glass-effect p-6 rounded-2xl flex flex-col justify-between"
      >
        <div>
          <h3 class="text-xl font-semibold text-teks-utama mb-2">{{ supplier.nama }}</h3>
          <p class="text-teks-sekunder text-sm mb-1">{{ supplier.alamat || 'Tidak ada alamat' }}</p>
          <p class="text-teks-sekunder text-sm font-medium">{{ supplier.telp || 'Tidak ada telp' }}</p>
          <p class="text-teks-sekunder text-sm">{{ supplier.email || 'Tidak ada email' }}</p>
        </div>
        <div class="flex justify-end gap-2 mt-4">
          <button @click="bukaModalEdit(supplier)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Pencil class="w-4 h-4" />
          </button>
          <button @click="handleHapus(supplier.id)" class="p-2 text-teks-sekunder hover:text-aksen">
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center p-4 overflow-y-auto">
      <div class="glass-effect rounded-2xl p-8 w-full max-w-lg my-12">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-teks-utama">
            {{ modeEdit ? 'Edit Supplier' : 'Tambah Supplier Baru' }}
          </h2>
          <button @click="tutupModal" class="p-1 text-teks-sekunder hover:text-aksen">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <form @submit.prevent="handleSimpan">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Nama Supplier</label>
              <input v-model="formData.nama" type="text" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Telepon</label>
              <input v-model="formData.telp" type="text" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Email</label>
              <input v-model="formData.email" type="email" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Alamat</label>
              <textarea v-model="formData.alamat" rows="3" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen"></textarea>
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
  doc,
  query,
  orderBy
} from 'firebase/firestore'
import { Plus, Pencil, Trash2, X } from 'lucide-vue-next'
import { showNotif } from '../utils/notifikasi'
import { showKonfirmasi } from '../utils/konfirmasi'

// --- State Management ---
const daftarSupplier = ref([]) 
const showModal = ref(false)   
const modeEdit = ref(false)    
const editId = ref(null)       

const formData = ref({
  nama: '',
  telp: '',
  email: '',
  alamat: ''
})

const koleksiSupplier = collection(db, 'supplier')

// --- Lifecycle Hooks ---
onMounted(() => {
  const q = query(koleksiSupplier, orderBy("nama", "asc"));
  onSnapshot(q, (querySnapshot) => {
    daftarSupplier.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  })
})

// --- Modal & Form Functions ---
const resetForm = () => {
  formData.value = { nama: '', telp: '', email: '', alamat: '' }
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

const bukaModalEdit = (supplier) => {
  formData.value = { 
    nama: supplier.nama,
    telp: supplier.telp,
    email: supplier.email,
    alamat: supplier.alamat
  }
  editId.value = supplier.id
  modeEdit.value = true
  showModal.value = true
}

// --- CRUD Functions ---
const handleSimpan = async () => {
  if (!formData.value.nama) {
    showNotif('Nama supplier wajib diisi.', 'error');
    return;
  }

  try {
    const dataToSave = { ...formData.value };
    
    if (modeEdit.value) {
      const docRef = doc(db, 'supplier', editId.value)
      await updateDoc(docRef, dataToSave)
      showNotif('Data supplier berhasil diperbarui!', 'success')
    } else {
      await addDoc(koleksiSupplier, dataToSave)
      showNotif('Supplier baru berhasil ditambahkan!', 'success')
    }
    tutupModal() 
  } catch (error) {
    console.error("Error saving document: ", error);
    showNotif('Terjadi kesalahan saat menyimpan data.', 'error')
  }
}

const handleHapus = async (id) => {
  // 2. GANTI 'confirm()' DENGAN 'showKonfirmasi()'
  const konfirmasi = await showKonfirmasi(
    "Data supplier ini akan dihapus secara permanen. Anda yakin?",
    "Konfirmasi Hapus"
  )

  // 3. Cek hasilnya
  if (konfirmasi) {
    try {
      await deleteDoc(doc(db, 'supplier', id))
      showNotif('Supplier berhasil dihapus.', 'success')
    } catch (error) {
      console.error("Error deleting document: ", error);
      showNotif('Gagal menghapus supplier.', 'error')
    }
  }
}
</script>