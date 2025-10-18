<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h1 class="text-3xl font-bold text-teks-utama">Penerimaan Barang</h1>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div class="lg:col-span-2 space-y-6">
        
        <div class="glass-effect rounded-2xl p-6">
          <h2 class="text-xl font-semibold text-teks-utama mb-4">Informasi Dokumen</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Lokasi Tujuan (Wajib)</label>
              <select v-model="formHeader.idLokasi" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen bg-dasar/10">
                <option value="" disabled>Pilih lokasi penerima...</option>
                <option v-for="lok in daftarLokasi" :key="lok.id" :value="lok.id">{{ lok.nama }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Tanggal Terima (Wajib)</label>
              <input v-model="formHeader.tanggal" type="date" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">Supplier (Opsional)</label>
              <select v-model="formHeader.idSupplier" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen bg-dasar/10">
                <option value="">Pilih supplier...</option>
                <option v-for="sup in daftarSupplier" :key="sup.id" :value="sup.id">{{ sup.nama }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-teks-utama mb-1">No. Referensi (Opsional)</label>
              <input v-model="formHeader.noRef" type="text" placeholder="No. PO atau Surat Jalan" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
          </div>
        </div>

        <div class="glass-effect rounded-2xl p-6">
          <h2 class="text-xl font-semibold text-teks-utama mb-4">Tambah Item</h2>
          <div class="flex flex-col md:flex-row gap-4">
            <div class="flex-1">
              <label class="block text-sm font-medium text-teks-utama mb-1">Produk</label>
              <select v-model="itemTerpilih.idProduk" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen bg-dasar/10">
                <option value="" disabled>Pilih produk...</option>
                <option v-for="prod in daftarProduk" :key="prod.id" :value="prod.id">
                  {{ prod.nama }} ({{ prod.satuan }})
                </option>
              </select>
            </div>
            <div class="w-full md:w-32">
              <label class="block text-sm font-medium text-teks-utama mb-1">Jumlah</label>
              <input v-model.number="itemTerpilih.jumlah" type="number" min="1" class="w-full px-4 py-2 border border-dasar/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-aksen" />
            </div>
            <div class="w-full md:w-auto">
              <label class="block text-sm font-medium text-transparent mb-1">Aksi</label>
              <button @click="tambahItemKeList" class="w-full flex items-center justify-center gap-2 px-4 py-2 bg-aksen text-white rounded-lg shadow-md hover:bg-aksen-hover">
                <Plus class="w-5 h-5" />
                <span>Tambah</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <div class="lg:col-span-1 space-y-6">
        <div class="glass-effect rounded-2xl p-6">
          <h2 class="text-xl font-semibold text-teks-utama mb-4">Item Diterima</h2>
          <div v-if="listItems.length === 0" class="text-center text-teks-sekunder py-6">
            Belum ada item ditambahkan.
          </div>
          <div v-else class="space-y-3 max-h-96 overflow-y-auto">
            <div v-for="(item, index) in listItems" :key="item.idProduk" class="flex items-center gap-4">
              <div class="flex-1">
                <div class="font-semibold text-teks-utama">{{ getNamaProduk(item.idProduk) }}</div>
                <div class="text-sm text-teks-sekunder">SKU: {{ getSKUProduk(item.idProduk) || '-' }}</div>
              </div>
              <div class="font-medium text-teks-utama">{{ item.jumlah }} {{ getSatuanProduk(item.idProduk) }}</div>
              <button @click="hapusItemDariList(index)" class="p-1 text-teks-sekunder hover:text-aksen">
                <Trash2 class="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div class="border-t border-dasar/50 mt-4 pt-4">
            <button
              @click="handleSimpan"
              class="w-full flex items-center justify-center gap-2 px-6 py-3 bg-sukses text-white rounded-lg shadow-lg hover:bg-green-700 disabled:opacity-50"
              :disabled="isLoading"
            >
              <Save class="w-5 h-5" />
              <span>{{ isLoading ? 'Menyimpan...' : 'Simpan Penerimaan' }}</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { db } from '../firebase/config'
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy,
  writeBatch, 
  doc,        
  increment,  
  serverTimestamp 
} from 'firebase/firestore'
import { Plus, Trash2, Save } from 'lucide-vue-next'
import { showNotif } from '../utils/notifikasi'
import { showKonfirmasi } from '../utils/konfirmasi'

// --- (State, Refs, onMounted, Helpers, dan fungsi form... ) ---
// --- (Semua kode dari atas sampai 'resetForm' tidak berubah) ---

const daftarLokasi = ref([])
const daftarSupplier = ref([])
const daftarProduk = ref([])
const isLoading = ref(false) 
const formHeader = ref({
  idLokasi: '',
  idSupplier: '',
  tanggal: new Date().toISOString().split('T')[0], 
  noRef: ''
})
const itemTerpilih = ref({ idProduk: '', jumlah: 1 })
const listItems = ref([])
const koleksiLokasi = collection(db, 'lokasi')
const koleksiSupplier = collection(db, 'supplier')
const koleksiProduk = collection(db, 'produk')

onMounted(() => {
  onSnapshot(query(koleksiLokasi, orderBy("nama")), (snap) => {
    daftarLokasi.value = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
  onSnapshot(query(koleksiSupplier, orderBy("nama")), (snap) => {
    daftarSupplier.value = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
  onSnapshot(query(koleksiProduk, orderBy("nama")), (snap) => {
    daftarProduk.value = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const getProdukById = (id) => daftarProduk.value.find(p => p.id === id)
const getNamaLokasi = (id) => daftarLokasi.value.find(l => l.id === id)?.nama || 'Lokasi Dihapus'
const getNamaProduk = (id) => getProdukById(id)?.nama || 'Produk Dihapus'
const getSKUProduk = (id) => getProdukById(id)?.sku
const getSatuanProduk = (id) => getProdukById(id)?.satuan

const tambahItemKeList = () => {
  const { idProduk, jumlah } = itemTerpilih.value
  if (!idProduk || !jumlah || jumlah < 1) {
    showNotif('Silakan pilih produk dan pastikan jumlah valid.', 'error')
    return
  }
  const adaDuplikat = listItems.value.find(item => item.idProduk === idProduk)
  if (adaDuplikat) {
    showNotif('Produk ini sudah ada di daftar. Hapus dulu jika ingin ubah jumlah.', 'error')
    return
  }
  listItems.value.push({ 
    idProduk, 
    jumlah,
    nama: getNamaProduk(idProduk),
    satuan: getSatuanProduk(idProduk),
    sku: getSKUProduk(idProduk)
  })
  itemTerpilih.value = { idProduk: '', jumlah: 1 }
}

const hapusItemDariList = (index) => {
  listItems.value.splice(index, 1)
}

const dataValid = computed(() => {
  return formHeader.value.idLokasi && listItems.value.length > 0
})

const resetForm = () => {
  listItems.value = []
  formHeader.value.idSupplier = ''
  formHeader.value.noRef = ''
}


// --- LOGIKA SIMPAN DENGAN DEBUG NOTIFIKASI ---
const handleSimpan = async () => {
  
  if (!dataValid.value) {
    showNotif('GAGAL: Pastikan Lokasi Tujuan dan Item diisi.', 'error')
    return
  }
  
  // DEBUG 1
  showNotif('STEP 1: Validasi data OK.', 'success')

  if (isLoading.value) return

  const konfirmasi = await showKonfirmasi(
    `Anda akan menambahkan ${listItems.value.length} item ke stok ${getNamaLokasi(formHeader.value.idLokasi)}. Pastikan data sudah benar.`,
    "Konfirmasi Penerimaan Barang"
  )

  if (!konfirmasi) {
    showNotif('Simpan dibatalkan oleh pengguna.', 'error')
    return
  }

  // DEBUG 2
  showNotif('STEP 2: Konfirmasi pengguna OK.', 'success')
  isLoading.value = true

  try {
    const batch = writeBatch(db)
    
    const penerimaanDocRef = doc(collection(db, 'penerimaanBarang'))
    batch.set(penerimaanDocRef, {
      ...formHeader.value,
      items: listItems.value, 
      createdAt: serverTimestamp(),
      namaLokasi: getNamaLokasi(formHeader.value.idLokasi) 
    })

    for (const item of listItems.value) {
      const stokDocId = `${formHeader.value.idLokasi}_${item.idProduk}`
      const stokDocRef = doc(db, 'stokLokasi', stokDocId)
      
      const produkInfo = getProdukById(item.idProduk)

      const dataStok = {
        idLokasi: formHeader.value.idLokasi,
        namaLokasi: getNamaLokasi(formHeader.value.idLokasi),
        idProduk: item.idProduk,
        namaProduk: produkInfo.nama,
        sku: produkInfo.sku || '',
        satuan: produkInfo.satuan,
        stok: increment(item.jumlah) 
      }
      batch.set(stokDocRef, dataStok, { merge: true })
    }

    // DEBUG 3
    showNotif('STEP 3: Batch siap di-commit. Menunggu server...', 'success')

    await batch.commit()

    // DEBUG 4 (Sukses)
    showNotif('STEP 4: SUKSES! Stok telah diperbarui.', 'success')
    resetForm()

  } catch (error) {
    // DEBUG 5 (Error)
    console.error("Error saat menyimpan penerimaan barang: ", error)
    // Tampilkan notifikasi error dengan durasi 10 detik agar terbaca
    showNotif(`STEP 4: GAGAL! Pesan: ${error.message}. Cek FIRESTORE RULES Anda!`, 'error', 10000)
  } finally {
    isLoading.value = false
  }
}
</script>