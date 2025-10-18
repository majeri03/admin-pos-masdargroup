<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-teks-utama">Manajemen Produk</h1>
      <button
        @click="bukaModalTambah"
        class="flex items-center gap-2 px-4 py-2 bg-aksen text-white rounded-lg shadow-md hover:bg-aksen-hover"
      >
        <Plus class="w-5 h-5" />
        Tambah Produk
      </button>
    </div>

    <div class="glass-effect rounded-2xl overflow-hidden">
      <table class="w-full min-w-[600px]">
        <thead>
          <tr class="border-b border-dasar/50">
            <th class="p-4 text-left text-sm font-semibold text-teks-utama uppercase">Produk</th>
            <th class="p-4 text-left text-sm font-semibold text-teks-utama uppercase">Kategori</th>
            <th class="p-4 text-left text-sm font-semibold text-teks-utama uppercase">Hrg. Jual</th>
            <th class="p-4 text-left text-sm font-semibold text-teks-utama uppercase">Hrg. Beli</th>
            <th class="p-4 text-right text-sm font-semibold text-teks-utama uppercase">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="produk in daftarProduk" 
            :key="produk.id"
            class="border-b border-dasar/20 hover:bg-dasar/50"
          >
            <td class="p-4">
              <div class="font-semibold text-teks-utama">{{ produk.nama }}</div>
              <div class="text-xs text-teks-sekunder">SKU: {{ produk.sku || '-' }} / Satuan: {{ produk.satuan }}</div>
            </td>
            <td class="p-4 text-sm text-teks-sekunder">{{ getKategoriName(produk.idKategori) }}</td>
            <td class="p-4 text-sm font-medium text-teks-utama">{{ formatRupiah(produk.hargaJual) }}</td>
            <td class="p-4 text-sm text-teks-sekunder">{{ formatRupiah(produk.hargaBeli) }}</td>
            <td class="p-4 text-right">
              <button @click="bukaModalEdit(produk)" class="p-2 text-teks-sekunder hover:text-aksen">
                <Pencil class="w-4 h-4" />
              </button>
              <button @click="handleHapus(produk.id)" class="p-2 text-teks-sekunder hover:text-aksen">
                <Trash2 class="w-4 h-4" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-start p-4 overflow-y-auto">
      <div class="glass-effect rounded-2xl p-8 w-full max-w-2xl my-12">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-teks-utama">
            {{ modeEdit ? 'Edit Produk' : 'Tambah Produk Baru' }}
          </h2>
          <button @click="tutupModal" class="p-1 text-teks-sekunder hover:text-aksen">
            <X class="w-6 h-6" />
          </button>
        </div>
        
        <form @submit.prevent="handleSimpan">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">Nama Produk</label>
                <input v-model="formData.nama" type="text" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
              </div>
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">Kategori</label>
                <select v-model="formData.idKategori" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen bg-dasar/10">
                  <option value="" disabled>Pilih Kategori...</option>
                  <option v-for="kat in daftarKategori" :key="kat.id" :value="kat.id">
                    {{ kat.nama }}
                  </option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">Satuan</label>
                <input v-model="formData.satuan" type="text" required placeholder="Contoh: Pcs, Box, Kg" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
              </div>
            </div>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">SKU (Kode / Barcode)</label>
                <input v-model="formData.sku" type="text" placeholder="Opsional" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
              </div>
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">Harga Beli (Modal)</label>
                <input v-model.number="formData.hargaBeli" type="number" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
              </div>
              <div>
                <label class="block text-sm font-medium text-teks-utama mb-1">Harga Jual</label>
                <input v-model.number="formData.hargaJual" type="number" required class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
              </div>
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
  orderBy,
  query
} from 'firebase/firestore'
import { Plus, Pencil, Trash2, X } from 'lucide-vue-next'
import { showNotif } from '../utils/notifikasi'
import { showKonfirmasi } from '../utils/konfirmasi'
// --- State Management ---
const daftarProduk = ref([]) 
const daftarKategori = ref([]) // Untuk dropdown
const showModal = ref(false)   
const modeEdit = ref(false)    
const editId = ref(null)       

const formData = ref({
  nama: '',
  idKategori: '',
  satuan: 'Pcs',
  sku: '',
  hargaBeli: 0,
  hargaJual: 0
})

// Referensi Koleksi
const koleksiProduk = collection(db, 'produk')
const koleksiKategori = collection(db, 'kategori')

// --- Utility Functions ---
const formatRupiah = (number) => {
  if (number === null || number === undefined) number = 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
}

const getKategoriName = (kategoriId) => {
  const kategori = daftarKategori.value.find(kat => kat.id === kategoriId);
  return kategori ? kategori.nama : 'Tidak ada kategori';
}

// --- Lifecycle Hooks ---
onMounted(() => {
  // 1. Ambil data Kategori (untuk dropdown)
  onSnapshot(koleksiKategori, (snapshot) => {
    daftarKategori.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  });

  // 2. Ambil data Produk (diurutkan berdasarkan nama)
  const q = query(koleksiProduk, orderBy("nama", "asc"));
  onSnapshot(q, (snapshot) => {
    daftarProduk.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  });
});

// --- Modal & Form Functions ---
const resetForm = () => {
  formData.value = {
    nama: '',
    idKategori: '',
    satuan: 'Pcs',
    sku: '',
    hargaBeli: 0,
    hargaJual: 0
  }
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

const bukaModalEdit = (produk) => {
  formData.value = { 
    nama: produk.nama,
    idKategori: produk.idKategori,
    satuan: produk.satuan,
    sku: produk.sku,
    hargaBeli: produk.hargaBeli,
    hargaJual: produk.hargaJual
  }
  editId.value = produk.id
  modeEdit.value = true
  showModal.value = true
}

// --- CRUD Functions ---
const handleSimpan = async () => {
  if (!formData.value.nama || !formData.value.idKategori || !formData.value.satuan) {
    showNotif('Nama, Kategori, dan Satuan wajib diisi.', 'error');
    return;
  }

  try {
    const dataToSave = { ...formData.value };
    
    if (modeEdit.value) {
      const docRef = doc(db, 'produk', editId.value)
      await updateDoc(docRef, dataToSave)
      showNotif('Produk berhasil diperbarui!', 'success')
    } else {
      await addDoc(koleksiProduk, dataToSave)
      showNotif('Produk baru berhasil ditambahkan!', 'success')
    }
    tutupModal() 
  } catch (error) {
    console.error("Error saving document: ", error);
    showNotif('Terjadi kesalahan saat menyimpan data.', 'error')
  }
}

const handleHapus = async (id) => {
  const konfirmasi = await showKonfirmasi(
    "Data produk ini akan dihapus secara permanen. Anda yakin?",
    "Konfirmasi Hapus"
  )
  if (konfirmasi) {
    try {
      await deleteDoc(doc(db, 'produk', id))
      showNotif('Produk berhasil dihapus.', 'success')
    } catch (error) {
      console.error("Error deleting document: ", error);
      showNotif('Gagal menghapus produk.', 'error')
    }
  }
}
</script>