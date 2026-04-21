# Silsilahku - Family Tree Creator

Website responsive untuk membuat dan mengelola silsilah keluarga Anda dengan mudah. Setiap pengguna dapat mendaftar dan membuat silsilah keluarganya sendiri dengan dukungan diagram interaktif.

## 🌟 Fitur Utama

- ✅ **Registrasi & Login** - Sistem autentikasi dengan Firebase
- ✅ **Buat Silsilah** - Buat silsilah keluarga baru dengan pendiri/nenek moyang
- ✅ **Kelola Anggota** - Tambah, edit, hapus anggota keluarga
- ✅ **Perkawinan Ganda** - Dukung cerai hidup (divorce) dan cerai mati (death)
- ✅ **Generasi Otomatis** - Status berubah dari anak menjadi orang tua untuk generasi berikutnya
- ✅ **Foto Profil** - Upload dan simpan foto profil anggota
- ✅ **Nomor WhatsApp** - Simpan nomor WhatsApp anggota keluarga
- ✅ **localStorage** - Sinkronisasi data ke browser storage
- ✅ **Responsive Design** - Optimal di desktop, tablet, dan mobile
- ✅ **Diagram Interaktif** - Visualisasi silsilah dengan diagram pohon keluarga

## 🛠️ Teknologi yang Digunakan

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Zustand
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage + Browser localStorage
- **Diagram**: D3.js / react-d3-tree
- **Routing**: React Router v6

## 📋 Struktur Proyek

```
silsilahku/
├── src/
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── CreateTreePage.tsx
│   │   ├── FamilyTreePage.tsx
│   │   └── ProfilePage.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── FamilyTreeDiagram.tsx (coming soon)
│   │   ├── MemberForm.tsx (coming soon)
│   │   └── MarriageForm.tsx (coming soon)
│   ├── config/
│   │   └── firebase.ts
│   ├── store/
│   │   └── index.ts (Zustand stores)
│   ├── utils/
│   │   └── storage.ts (localStorage utilities)
│   ├── types/
│   │   └── index.ts
│   ├── hooks/
│   │   └── useAuthRedirect.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Memulai

### Prerequisites
- Node.js 16+ dan npm

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd silsilahku
```

2. Install dependencies
```bash
npm install
```

3. Setup Firebase
   - Buat project baru di [Firebase Console](https://console.firebase.google.com)
   - Salin konfigurasi Firebase
   - Buat `.env.local` berdasarkan `.env.example`
   - Isi dengan credentials Firebase Anda

4. Run development server
```bash
npm run dev
```

5. Build untuk production
```bash
npm run build
```

## 📱 Data Types

### User
```typescript
{
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### FamilyMember
```typescript
{
  id: string;
  userId: string;
  treeId: string;
  name: string;
  birthDate?: string;
  deathDate?: string;
  gender: 'male' | 'female';
  photoURL?: string;
  whatsappNumber?: string;
  notes?: string;
  parentId?: string;
  spouseIds?: string[];
  generation: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Marriage
```typescript
{
  id: string;
  treeId: string;
  spouse1Id: string;
  spouse2Id: string;
  marriageDate?: string;
  divorceDate?: string;
  divorceType?: 'cerai-hidup' | 'cerai-mati';
  children: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 💾 localStorage Keys

- `silsilahku_user` - Data pengguna
- `silsilahku_trees` - Daftar silsilah keluarga
- `silsilahku_members` - Anggota keluarga per silsilah
- `silsilahku_marriages` - Data perkawinan
- `silsilahku_draft_tree` - Draft sementara
- `photo_[memberId]` - Foto profil anggota (base64)

## 🎯 Fitur yang Akan Datang

- [ ] Diagram silsilah interaktif dengan D3.js
- [ ] Export silsilah ke PDF
- [ ] Sharing silsilah dengan keluarga lain
- [ ] Timeline keluarga
- [ ] Pencarian nama keluarga
- [ ] Backup & restore data
- [ ] Integrasi WhatsApp API

## 📝 Catatan Penting

### Perkawinan Ganda
Sistem mendukung perkawinan ganda ketika:
- Terjadi cerai hidup (divorce) - perkawinan berakhir, orang masih hidup
- Terjadi cerai mati (death) - perkawinan berakhir karena salah satu pasangan meninggal

Setiap anggota dapat memiliki beberapa `spouseIds` untuk mencatat setiap perkawinan.

### Generasi Otomatis
Ketika seorang anak memiliki keturunan:
- Generasi 0: Pendiri/nenek moyang
- Generasi 1: Anak dari pendiri
- Generasi 2: Cucu (anak dari generasi 1)
- Dan seterusnya...

Status tidak berubah; hanya "Generasi" yang berubah untuk tracking hierarki.

## 🔐 Security

- Password di-hash oleh Firebase Authentication
- Data sensitif disimpan di Firebase Firestore dengan rules keamanan
- localStorage hanya untuk caching lokal dan photo base64

## 📄 Lisensi

MIT License - Bebas digunakan untuk proyek personal maupun komersial.

## 👥 Kontributor

Dibuat dengan ❤️ untuk keluarga Indonesia.

---

**Versi**: 0.1.0  
**Last Updated**: April 2026
