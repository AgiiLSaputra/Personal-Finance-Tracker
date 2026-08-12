# 💰 FinTrack - Personal Finance Tracker

Aplikasi manajemen keuangan pribadi modern dengan UI/UX yang indah dan animasi yang smooth. Dibangun dengan React, Vite, Tailwind CSS, dan Framer Motion.

## ✨ Fitur Utama

### 📊 Dashboard Interaktif
- **Total Saldo** - Lihat saldo Anda secara real-time dengan animasi yang menarik
- **Ringkasan Pemasukan & Pengeluaran** - Card summary dengan visual yang jelas
- **Riwayat Transaksi** - 5 transaksi terakhir dengan kategori dan tanggal
- **Quick Add Form** (Desktop) - Tambah transaksi cepat dari sidebar

### 📈 Analitik
- **Visualisasi Chart** - Donut chart untuk breakdown pengeluaran per kategori
- **Filter Bulanan** - Navigasi mudah antar bulan
- **Persentase per Kategori** - Lihat komposisi pengeluaran Anda
- **Top 5 Kategori** - Fokus pada kategori terbesar

### 💳 Manajemen Transaksi
- **Form Lengkap** - Input nominal, kategori, dan tanggal
- **Kategori Dinamis** - Grid kategori dengan icon yang intuitif
- **Tipe Transaksi** - Toggle antara pemasukan dan pengeluaran
- **Validasi Form** - Input validation untuk data yang akurat

### 👤 Profil & Pengaturan
- **Mode Gelap** - Toggle dark mode dengan smooth transition
- **Preferensi** - Simpan pengaturan di localStorage
- **Info Pengguna** - Profile section yang clean

## 🎨 Desain & Animasi

### UI/UX Modern
- ✅ Material Design 3 inspired
- ✅ Consistent color palette
- ✅ Typography hierarchy
- ✅ Responsive layout (Mobile-first)
- ✅ Glassmorphism effects
- ✅ Rounded corners & shadows

### Smooth Animations
- ✅ Page transitions dengan Framer Motion
- ✅ Staggered list animations
- ✅ Hover & tap interactions
- ✅ Modal spring animations
- ✅ Floating Action Button pulse
- ✅ Bottom navigation slide-up
- ✅ Card entrance animations

Lihat [DESIGN_FEATURES.md](./DESIGN_FEATURES.md) untuk detail lengkap.

## 🚀 Teknologi

- **React 19** - UI library terbaru
- **Vite 8** - Lightning fast build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion 12** - Animation library
- **Chart.js 4** - Chart visualization
- **LocalStorage** - Data persistence

## 📦 Instalasi

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:5173
```

## 🛠️ Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎯 Kategori Transaksi

### Pengeluaran
- 🍽️ Makan
- 🚌 Transport
- 🎬 Hiburan
- 📚 Pendidikan
- 📱 Pulsa/Kuota
- 🏠 Kos/Tempat Tinggal
- 🛍️ Belanja/Jajan
- 🏥 Kesehatan
- ➕ Lainnya

### Pemasukan
- 💰 Uang Saku/Kiriman
- 💵 Gaji/Freelance
- 🎓 Beasiswa
- ➕ Lainnya

## 💾 Data Storage

Data disimpan di **LocalStorage** browser:
- `fintrack_transactions` - Semua transaksi
- `fintrack_darkMode` - Preferensi dark mode

Data akan persist bahkan setelah browser ditutup.

## 📊 Project Structure

```
fintrack-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Analytics.jsx        # Chart & statistik
│   │   ├── Dashboard.jsx        # Dashboard utama
│   │   ├── DeleteModal.jsx      # Konfirmasi hapus
│   │   ├── Sidebar.jsx          # Desktop sidebar
│   │   ├── TransactionForm.jsx  # Form tambah transaksi
│   │   └── TransactionHistory.jsx # List transaksi
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── README.md
└── DESIGN_FEATURES.md
```

## 🔜 Roadmap

- [ ] Export data ke CSV/Excel
- [ ] Import transaksi dari file
- [ ] Recurring transactions
- [ ] Budget planning & alerts
- [ ] Multi-currency support
- [ ] Cloud sync (Firebase/Supabase)
- [ ] PWA support (offline mode)

## 📄 License

MIT License

## 👨‍💻 Author

Dibuat dengan ❤️ untuk membantu mengelola keuangan pribadi dengan lebih baik.

---

**Happy Tracking! 💰✨**
