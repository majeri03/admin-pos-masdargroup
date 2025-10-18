// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/',
    component: AdminLayout, // Ini adalah layout utama kita (dengan sidebar)
    // children adalah halaman-halaman yang akan tampil DI DALAM layout utama
    children: [
      {
        path: '', // Kosongkan path untuk jadi halaman default (http://.../)
        name: 'Dashboard',
        component: DashboardView
      },
      {
        path: '/lokasi',
        name: 'Manajemen Lokasi',
        // Gunakan dynamic import (lazy loading)
        component: () => import('../views/LokasiView.vue') 
      },
      {
        path: '/kategori',
        name: 'Kategori Produk',
        component: () => import('../views/KategoriView.vue') 
      },
      {
        path: '/produk',
        name: 'Manajemen Produk',
        component: () => import('../views/ProdukView.vue') 
      },
      {
        path: '/supplier',
        name: 'Data Supplier',
        component: () => import('../views/SupplierView.vue') 
      },
      {
        path: '/penerimaan-barang',
        name: 'Penerimaan Barang',
        component: () => import('../views/PenerimaanBarangView.vue') 
      },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router