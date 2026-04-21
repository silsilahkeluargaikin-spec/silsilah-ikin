# 🎨 Panduan Diagram Silsilah Interaktif

## ✨ Fitur yang Sudah Diimplementasi

### 1. **Diagram Custom Visualization**
- ✅ Layout per generasi (Generasi 1, 2, 3, dst)
- ✅ Expandable/collapsible sections
- ✅ Responsive grid layout (2-4 kolom tergantung ukuran layar)
- ✅ Member cards dengan foto, nama, gender
- ✅ Hover effects dan interaktif selection

### 2. **Perkawinan Ganda Support**
Fitur lengkap untuk mencatat perkawinan ganda:

```
┌─────────────────────────────────────────────────┐
│ Anggota: Ahmad (Gen 1)                          │
├─────────────────────────────────────────────────┤
│                                                 │
│ 💍 Perkawinan 1                                  │
│  └─ Pasangan: Siti                              │
│  └─ Tanggal: 1990-05-15                         │
│  └─ Status: Masih Menikah ✅                     │
│  └─ Anak: Hasan, Laila, Fatima                  │
│                                                 │
│ 💍 Perkawinan 2                                  │
│  └─ Pasangan: Nurhaliza                         │
│  └─ Tanggal: 2005-10-20                         │
│  └─ Status: Cerai Hidup ❌ (2015-03-10)         │
│  └─ Anak: Zainab                                │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Fitur:**
- Setiap anggota bisa punya multiple spouses
- Tracking tanggal perkawinan
- Jenis perceraian: Cerai Hidup (divorce) atau Cerai Mati (death)
- Anak-anak ditampilkan per perkawinan
- Visual berbeda untuk status perkawinan

### 3. **WhatsApp Integration**
Tombol WhatsApp yang terintegrasi:

```
Nomor WhatsApp: +62812345678
[💬 Hubungi]  ← Click untuk open WhatsApp Web
```

**Fitur:**
- Display nomor WhatsApp di member card
- Button "📱 WhatsApp" di mini card
- Link "💬 Hubungi" di detail panel
- Otomatis membuka WhatsApp Web dengan nomor yang sudah terisi

### 4. **CRUD Operations**
Full Create, Read, Update, Delete:

```
┌─────────────────────────────────────────────────┐
│ Member Card                                     │
│ ┌─────────────────┐                             │
│ │   [👨 Foto]     │                             │
│ │    Nama Orang    │                             │
│ │  ♂️ Laki-laki     │                             │
│ │  📅 1990-05-15   │                             │
│ │ 📱 WhatsApp      │ ← Click untuk link        │
│ ├─────────────────┤                             │
│ │ [Edit] [+Anak]  │                             │
│ │ [Hapus]         │                             │
│ └─────────────────┘                             │
└─────────────────────────────────────────────────┘
```

**Buttons:**
- **Edit** - Buka form edit member
- **+Anak** - Tambah anak baru dengan parent assignment otomatis
- **Hapus** - Hapus anggota dengan konfirmasi

---

## 🎯 Cara Menggunakan Diagram

### 1. **Melihat Diagram**
1. Masuk ke Dashboard
2. Klik "Buka" silsilah yang ingin dilihat
3. Halaman Family Tree Editor terbuka dengan diagram

### 2. **Tambah Anggota**
**Cara 1: Top Button**
```
Halaman Family Tree → [+ Anggota] button → Isi form → Simpan
```

**Cara 2: Direct dari Diagram**
```
Klik member → [+Anak] button → Isi form → Simpan
```

**Cara 3: Sebagai Parent**
- Sistem otomatis assign parent
- Generasi berubah dari Gen N menjadi Gen N+1
- Contoh: Ahmad Gen 1 tambah anak Hasan → Hasan Gen 2

### 3. **Edit Anggota**
```
Klik member → [Edit] button → Ubah data → Simpan
```

**Data yang bisa diubah:**
- Nama
- Jenis kelamin
- Tanggal lahir/meninggal
- Foto profil
- Nomor WhatsApp
- Catatan

### 4. **Hapus Anggota**
```
Klik member → [Hapus] button → Konfirmasi → Terhapus
```

⚠️ **Warning:** Hapus akan menghilangkan semua data anggota selamanya!

### 5. **Catat Perkawinan**
```
Halaman Family Tree → [+ Perkawinan] button → 
├─ Pilih Pasangan 1
├─ Pilih Pasangan 2
├─ Input tanggal perkawinan
├─ Pilih status (Masih Menikah / Cerai Hidup / Cerai Mati)
├─ Centang anak-anak dari perkawinan
└─ Simpan
```

### 6. **Edit/Hapus Perkawinan**
```
Klik member → Lihat detail perkawinan → [Edit]/[Hapus] → Proses
```

### 7. **Hubungi via WhatsApp**
```
Klik member → Lihat section WhatsApp → [💬 Hubungi]
→ Membuka WhatsApp Web dengan nomor sudah terisi
```

---

## 🔄 Data Flow

### Generasi Tracking

**Contoh: Keluarga Ahmad**

```
Generasi 1 (Pendiri):
├─ Ahmad (Gen 0 → Gen 1 karena punya anak)
│  └─ Perkawinan dengan Siti
│     └─ Anak-anak:
│        ├─ Hasan (Gen 1)
│        ├─ Laila (Gen 1)
│        └─ Fatima (Gen 1)
│
Generasi 2:
├─ Hasan (Gen 1)
│  └─ Perkawinan dengan Ayu
│     └─ Anak-anak:
│        ├─ Ridho (Gen 2)
│        └─ Susi (Gen 2)
│
├─ Laila (Gen 1)
│  └─ Perkawinan dengan Budi
│     └─ Anak-anak:
│        └─ Nisa (Gen 2)
│
Generasi 3:
├─ Ridho (Gen 2)
├─ Susi (Gen 2)
└─ Nisa (Gen 2)
```

### Storage Data

Data tersimpan di **localStorage** browser:

```javascript
// Struktur localStorage
{
  silsilahku_user: { id, email, displayName, photoURL },
  silsilahku_trees: [
    { id, userId, name, description, founderId, memberCount }
  ],
  silsilahku_members: {
    'treeId-123': [
      {
        id, name, gender, birthDate, deathDate,
        generation, parentId, spouseIds, photoURL,
        whatsappNumber, notes
      }
    ]
  },
  photo_[memberId]: 'base64-image-data',
}
```

---

## 📊 Contoh Kasus Penggunaan

### Skenario: Keluarga dengan Perkawinan Ganda

**Kasus:**
- Ahmad menikah dengan Siti (1990), punya 3 anak
- Ahmad cerai hidup dengan Siti (2000)
- Ahmad menikah lagi dengan Nurhaliza (2005), punya 1 anak

**Implementasi:**

1. **Buat Silsilah**
   - Nama: Keluarga Besar Ahmad
   - Pendiri: Ahmad

2. **Tambah Anggota**
   - Ahmad (Gen 0)
   - Siti (Gen 1)
   - Nurhaliza (Gen 1)
   - Hasan (Gen 1) - anak Ahmad & Siti
   - Laila (Gen 1) - anak Ahmad & Siti
   - Fatima (Gen 1) - anak Ahmad & Siti
   - Zainab (Gen 1) - anak Ahmad & Nurhaliza

3. **Catat Perkawinan**
   - **Perkawinan 1**: Ahmad + Siti
     - Tanggal: 1990-05-15
     - Status: Cerai Hidup (2000-06-10)
     - Anak: Hasan, Laila, Fatima
   
   - **Perkawinan 2**: Ahmad + Nurhaliza
     - Tanggal: 2005-10-20
     - Status: Masih Menikah
     - Anak: Zainab

4. **Hasil Diagram:**
```
Generasi 1 (Pendiri):
┌──────────┐
│  Ahmad   │
└────┬─────┘
     │
  ┌──┴──────────────────┐
  │                     │
  │                     │
┌─────────┐         ┌──────────┐
│  Siti   │         │Nurhaliza │
└─────────┘         └──────────┘
  │                     │
  └─────────────────────┘
    ├─┬─┬─┐
    │ │ │ │
┌──┐│├│┌┐│ ┌────┐
│Hasan││Laila│├─Fatima│ Zainab│
└──┘│├│┌┐│ └────┘
    │ │ │ │
  Perkawinan 1     Perkawinan 2
```

---

## 🎨 UI Components

### Member Card (Mini)
```
┌──────────────┐
│   [👨 Foto]  │
│  Ahmad       │
│  ♂️ Laki-laki  │
│  📅 1960-01-01│
│ [📱 WhatsApp] │
├──────────────┤
│[Edit][+Anak] │
│    [Hapus]   │
└──────────────┘
```

### Member Card (Detail)
```
┌─────────────────────────────────────┐
│ [👨 Foto Besar]   │ Nama: Ahmad     │
│                   │ Gender: ♂️       │
│                   │ Gen: 1          │
│                   │ Lahir: 1960... │
│                   │ WhatsApp:...   │
│ [✏️ Edit]         │ [👶 +Anak]      │
└─────────────────────────────────────┘

💍 Riwayat Perkawinan:
├─ Perkawinan 1: Siti (2000 - Cerai Hidup)
│  └─ Anak: Hasan, Laila, Fatima
└─ Perkawinan 2: Nurhaliza (Masih Menikah)
   └─ Anak: Zainab
```

### Perkawinan Card
```
┌────────────────────────────────┐
│ 💍 Perkawinan 1                │
│ Dengan: Siti                  │
│ Tanggal: 1990-05-15           │
│ Cerai Hidup: 2000-06-10       │
│                                │
│ 👶 Anak-anak: Hasan, Laila... │
│                                │
│ [Edit] [Hapus]                │
└────────────────────────────────┘
```

---

## 💾 Menyimpan Data

Data otomatis tersimpan setelah setiap operasi:
- Tambah member → Langsung disimpan
- Edit member → Langsung disimpan
- Hapus member → Langsung disimpan
- Tambah perkawinan → Langsung disimpan

**Tombol "💾 Simpan"** di sidebar hanya untuk update timestamp silsilah.

---

## 🔗 WhatsApp Integration

### Format Nomor
- Indonesia: +628123456789 ✅
- Tanpa +62: 8123456789 ✅
- Dengan hyphens: +62-812-345-6789 ✅ (auto-cleaned)

### Cara Kerja
1. User klik button WhatsApp
2. Sistem extract nomor (hapus non-digit)
3. Generate WhatsApp Web link: `https://wa.me/[NOMOR]`
4. Buka di tab baru

### Contoh
```
Nomor: +62 812 345 6789
↓
Cleaned: 62812345678
↓
Link: https://wa.me/62812345678
↓
Membuka WhatsApp Web
```

---

## 🚀 Next Phase Features

### Coming Soon:
- [ ] Export diagram ke image/PDF
- [ ] Search by family name
- [ ] Timeline view
- [ ] Share dengan keluarga lain
- [ ] Mobile app version
- [ ] Cloud sync dengan Firebase

---

## ❓ FAQ

**Q: Bagaimana jika salah menambah anak?**
A: Klik anggota → Edit → Ubah parentId → Simpan

**Q: Bisa lihat diagram orang tua dari anak?**
A: Klik anak → Lihat section "Orangtua" → Klik nama untuk lihat detail

**Q: Bagaimana cara cerai mati?**
A: Saat catat perkawinan → Pilih "Cerai Mati" → Isi tanggal meninggalnya

**Q: Foto disimpan di mana?**
A: Di localStorage browser sebagai Base64 (5-10MB limit)

**Q: Bisa share dengan keluarga?**
A: Coming soon! Untuk sekarang data hanya di localStorage Anda

---

**Selamat menggunakan Diagram Silsilahku! 🎉**
