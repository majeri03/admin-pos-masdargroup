// src/main.js

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // <-- 1. PASTIKAN ROUTER DI-IMPORT
import './style.css' // Import Tailwind/CSS kita

const app = createApp(App)

app.use(router) // <-- 2. PASTIKAN BARIS INI ADA

app.mount('#app')