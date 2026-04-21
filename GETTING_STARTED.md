# 🚀 Silsilahku - Getting Started Guide

## Selamat Datang! 👋

Anda sekarang memiliki proyek **Silsilahku** - Website untuk membuat dan mengelola silsilah keluarga Anda. Berikut panduan untuk memulai.

---

## 📋 Daftar Isi
1. [Instalasi](#instalasi)
2. [Konfigurasi Firebase](#konfigurasi-firebase)
3. [Menjalankan Project](#menjalankan-project)
4. [Struktur Proyek](#struktur-proyek)
5. [Fitur yang Tersedia](#fitur-yang-tersedia)
6. [Testing](#testing)
7. [Next Steps](#next-steps)

---

## 🔧 Instalasi

### Prerequisites
- **Node.js** 16 atau lebih tinggi
- **npm** atau **yarn**
- **Git** (optional)

### Langkah-langkah

1. **Buka Terminal di folder project**
   ```bash
   cd c:\Users\Raden\Desktop\Silsilahku
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verifikasi instalasi**
   ```bash
   npm --version
   node --version
   ```

---

## 🔐 Konfigurasi Firebase

### Opsi 1: Setup Firebase Project Baru (Recommended)

1. **Buat Firebase Project**
   - Kunjungi [Firebase Console](https://console.firebase.google.com)
   - Klik "Create Project"
   - Beri nama: "silsilahku" atau nama lainnya
   - Pilih lokasi negara

2. **Dapatkan Firebase Credentials**
   - Di Firebase Console, klik ⚙️ Settings
   - Pilih tab "Project Settings"
   - Scroll ke "Your apps"
   - Klik "</>" untuk Web app
   - Copy config object

3. **Setup .env.local**
   - File `.env.local` sudah ada di project
   - Edit file tersebut:
   ```env
   VITE_FIREBASE_API_KEY=YOUR_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
   VITE_FIREBASE_APP_ID=YOUR_APP_ID
   ```

### Opsi 2: Gunakan Demo Mode (Untuk Testing)

Jika Anda belum siap setup Firebase, gunakan demo credentials yang sudah ada di `.env.local`:
- Data akan disimpan di **localStorage** browser
- Bersifat **temporary** (hilang jika cache browser dihapus)
- Cocok untuk testing dan development

---

## ▶️ Menjalankan Project

### Development Mode

1. **Start development server**
   ```bash
   npm run dev
   ```

2. **Browser akan otomatis membuka**
   - Biasanya di: http://localhost:3000
   - Jika tidak, buka manual: http://localhost:3000

3. **Aplikasi siap digunakan!**

### Build untuk Production

```bash
npm run build
```

Hasil build ada di folder `dist/`

### Preview Build

```bash
npm run preview
```

---

## 📁 Struktur Proyek

```
silsilahku/
│
├── 📄 README.md                 # Dokumentasi lengkap
├── 📄 MOCKUP.md                # Visual mockup & UI preview
├── 📄 GETTING_STARTED.md       # File ini
│
├── 📁 public/                   # Static assets
│
├── 📁 src/
│   ├── 📄 main.tsx             # Entry point
│   ├── 📄 App.tsx              # Root component & routing
│   ├── 📄 index.css            # Global styles
│   │
│   ├── 📁 pages/               # Halaman-halaman utama
│   │   ├── LoginPage.tsx       # Halaman login
│   │   ├── RegisterPage.tsx    # Halaman daftar
│   │   ├── DashboardPage.tsx   # Dashboard (list silsilah)
│   │   ├── CreateTreePage.tsx  # Buat silsilah baru
│   │   ├── FamilyTreePage.tsx  # Editor silsilah (diagram)
│   │   └── ProfilePage.tsx     # Profile user
│   │
│   ├── 📁 components/          # Komponen reusable
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── FamilyTreeDiagram.tsx # Diagram silsilah
│   │   ├── MemberForm.tsx      # Form anggota keluarga
│   │   └── MarriageForm.tsx    # Form perkawinan
│   │
│   ├── 📁 store/               # State management (Zustand)
│   │   └── index.ts            # Auth, Tree, UI stores
│   │
│   ├── 📁 config/              # Konfigurasi
│   │   └── firebase.ts         # Firebase setup
│   │
│   ├── 📁 types/               # TypeScript types
│   │   └── index.ts            # User, FamilyMember, Marriage, etc
│   │
│   ├── 📁 utils/               # Utility functions
│   │   ├── storage.ts          # localStorage operations
│   │   └── id.ts               # ID generation
│   │
│   └── 📁 hooks/               # Custom hooks
│       └── useAuthRedirect.ts  # Auth protection hook
│
├── 📁 .github/
│   └── copilot-instructions.md # AI assistant instructions
│
├── 🔧 Configuration Files
│   ├── package.json            # Dependencies & scripts
│   ├── tsconfig.json           # TypeScript config
│   ├── tsconfig.node.json      # TypeScript Node config
│   ├── vite.config.ts          # Vite build config
│   ├── tailwind.config.js      # Tailwind CSS config
│   ├── postcss.config.js       # PostCSS config
│   ├── .eslintrc.cjs           # ESLint rules
│   ├── .gitignore              # Git ignore rules
│   ├── .env.example            # Environment template
│   └── .env.local              # Local environment (gitignored)
│
└── 📄 index.html               # Main HTML file
```

---

## ✨ Fitur yang Tersedia

### ✅ Sudah Implemented

- **User Authentication**
  - Registrasi dengan email & password
  - Login/Logout
  - Protected routes

- **Dashboard**
  - Tampilkan semua silsilah milik user
  - Search & filter silsilah
  - Create new silsilah

- **Silsilah Management**
  - Buat silsilah baru dengan founder/pendiri
  - Edit data silsilah
  - Delete silsilah

- **Family Members**
  - Tambah anggota keluarga
  - Upload foto profil
  - Simpan nomor WhatsApp
  - Tanggal lahir & meninggal
  - Gender tracking
  - Notes/catatan

- **Marriages**
  - Catat perkawinan antara anggota
  - Dukungan cerai hidup (divorce)
  - Dukungan cerai mati (death)
  - Multiple spouses support
  - Tracking anak-anak dari setiap perkawinan

- **Storage**
  - localStorage untuk data persistence
  - Photo storage as Base64
  - Automatic sync ke browser storage

- **UI/UX**
  - Responsive design (mobile, tablet, desktop)
  - Tailwind CSS styling
  - Smooth animations & transitions
  - User-friendly forms

### ⏳ Dalam Pengembangan

- **Diagram Visualization**
  - Interactive tree diagram dengan D3.js
  - Zoom & pan controls
  - Better generational view
  - Export to image

- **Advanced Features**
  - Export ke PDF
  - Share silsilah dengan keluarga
  - Timeline view
  - Search by family name
  - Data import/export

---

## 🧪 Testing

### Demo Credentials

Jika menggunakan demo mode (localStorage), Anda bisa langsung mencoba tanpa Firebase:

```
Email: demo@example.com
Password: demo123
```

### Manual Testing Checklist

- [ ] Buka http://localhost:3000
- [ ] Register akun baru atau login
- [ ] Lihat dashboard kosong
- [ ] Klik "Buat Silsilah Baru"
- [ ] Isi form & submit
- [ ] Lihat silsilah di dashboard
- [ ] Klik buka silsilah
- [ ] Lihat diagram (sedang dikembangkan)
- [ ] Edit profile dan upload foto
- [ ] Logout

---

## 🎯 Next Steps

### Phase 2: Diagram & Visualization
1. **Implement Family Tree Diagram**
   - Gunakan D3.js atau react-d3-tree
   - Tampilkan generasi secara visual
   - Interactive member selection

2. **Improve FamilyTreePage**
   - Add member button
   - Edit member form
   - Marriage management
   - Delete operations

### Phase 3: Firebase Integration
1. **Migrate to Cloud Storage**
   - Sync localStorage ke Firestore
   - Real-time updates
   - Multi-device sync

2. **Setup Security Rules**
   - User data privacy
   - Permission management
   - Public/private sharing

### Phase 4: Advanced Features
1. **Export Functionality**
   - PDF export
   - Image export
   - CSV export

2. **Sharing & Collaboration**
   - Share silsilah dengan keluarga
   - Permissions management
   - Comments & notes

3. **Mobile App**
   - React Native version
   - Offline capabilities
   - Push notifications

---

## 📝 Development Tips

### Useful Commands
```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Quick Debug
1. **Check Console Errors**
   - F12 > Console tab
   - Lihat red errors

2. **Check Network**
   - F12 > Network tab
   - Verify API calls

3. **Check Application/Storage**
   - F12 > Application > localStorage
   - Lihat data yang disimpan

4. **React DevTools**
   - Install: React Developer Tools extension
   - Debug component state
   - Inspect component tree

---

## 🆘 Troubleshooting

### Issue: Port 3000 sudah terpakai
```bash
# Ganti port di vite.config.ts
# Atau force close aplikasi yang menggunakan port 3000
```

### Issue: npm install error
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Install ulang
npm install
```

### Issue: Firebase credentials tidak bekerja
```bash
# Verifikasi .env.local
# Pastikan keys tidak ada typo
# Restart dev server setelah ubah .env.local
```

### Issue: Foto tidak tersimpan
```bash
# Check browser storage limit
# localStorage memiliki limit ~5-10MB per domain
# Untuk foto banyak, gunakan Firebase Storage
```

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Zustand Documentation](https://zustand-demo.vercel.app/)

---

## 💬 Questions?

Jika ada pertanyaan atau ingin menambah fitur:
1. Baca README.md untuk dokumentasi lengkap
2. Lihat MOCKUP.md untuk visual UI
3. Check komponen di src/components/
4. Lihat types di src/types/index.ts

---

**Happy Coding! 🚀**

Selamat mengembangkan Silsilahku. Jika ada feedback atau masalah, silakan hubungi tim development.

