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
      // Nanti kita akan tambahkan route lain di sini
      // {
      //   path: '/lokasi',
      //   name: 'Manajemen Lokasi',
      //   component: () => import('../views/LokasiView.vue') 
      // },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router