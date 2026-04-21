# Silsilahku - Visual Mockup & UI Overview

## 🎨 Design System

### Color Palette
- Primary: Blue (#3b82f6)
- Secondary: Purple (#8b5cf6)
- Accent: Pink (#ec4899)
- Success: Green (#10b981)
- Danger: Red (#ef4444)
- Background: Light Gray (#f3f4f6)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 📱 Halaman-Halaman

### 1. Login Page
```
┌─────────────────────────────────────┐
│  Silsilahku                         │
│  Dokumentasi keluarga Anda          │
│                                     │
│  Email: [input field]               │
│  Password: [input field]            │
│                                     │
│  [Masuk Button]                     │
│                                     │
│  Belum punya akun? [Daftar di sini] │
│                                     │
│  💡 Demo: demo@example.com /       │
│     demo123                         │
└─────────────────────────────────────┘
```

**Fitur:**
- Form validasi email & password
- Link ke halaman register
- Demo credentials untuk testing
- Error message jika login gagal
- Loading state saat proses

---

### 2. Register Page
```
┌─────────────────────────────────────┐
│  Silsilahku                         │
│  Buat akun baru                     │
│                                     │
│  Nama Lengkap: [input]              │
│  Email: [input]                     │
│  Password: [input]                  │
│  Konfirmasi: [input]                │
│                                     │
│  [Daftar Button]                    │
│                                     │
│  Sudah punya akun? [Login di sini]  │
└─────────────────────────────────────┘
```

**Fitur:**
- Validasi nama, email, password
- Password confirmation check
- Minimum 6 karakter password
- Error handling
- Redirect ke login setelah sukses

---

### 3. Dashboard Page
```
┌────────────────────────────────────────────┐
│ Navbar: Silsilahku | Beranda | Buat Baru   │
│                        [👤 User ▼]         │
├────────────────────────────────────────────┤
│                                            │
│ Selamat Datang, [Nama User]!               │
│ Kelola silsilah keluarga Anda              │
│                  [+ Buat Silsilah Baru]    │
│                                            │
│ [Search Bar: Cari silsilah...]             │
│                                            │
│ ┌─────────────┐  ┌─────────────┐           │
│ │ [Foto]      │  │ [Foto]      │           │
│ │ Silsilah 1  │  │ Silsilah 2  │           │
│ │ Deskripsi.. │  │ Deskripsi.. │           │
│ │ 👥 5        │  │ 👥 3        │           │
│ │ [Buka]      │  │ [Buka]      │           │
│ └─────────────┘  └─────────────┘           │
│                                            │
└────────────────────────────────────────────┘
```

**Fitur:**
- Greeting dengan nama user
- Search/filter silsilah
- Grid layout responsif
- Card untuk setiap silsilah
- Info: jumlah anggota, status public/private
- Button untuk buka/edit silsilah

---

### 4. Create Tree Page
```
┌────────────────────────────────────────────┐
│ Navbar [...]                               │
├────────────────────────────────────────────┤
│                                            │
│ Buat Silsilah Baru                         │
│                                            │
│ Nama Silsilah: [input field]               │
│                                            │
│ Deskripsi: [textarea]                      │
│                                            │
│ Nama Nenek Moyang/Pendiri: [input]         │
│ (Ini adalah titik awal silsilah Anda)      │
│                                            │
│ ☐ Jadikan silsilah ini publik              │
│   (orang lain dapat melihat)               │
│                                            │
│ [Batal]  [Buat Silsilah]                   │
│                                            │
└────────────────────────────────────────────┘
```

**Fitur:**
- Form untuk membuat silsilah baru
- Input nama keluarga & deskripsi
- Input nama pendiri/founder
- Toggle public/private
- Validasi form
- Success/error handling

---

### 5. Family Tree Page (Diagram View)
```
┌────────────────────────────────────────────┐
│ Navbar [Filter] [Add Member] [Settings]    │
├────────────────────────────────────────────┤
│                                            │
│ Generasi Pertama (Pendiri)                 │
│ ┌──────────┐                               │
│ │  [Foto]  │                               │
│ │  Nama    │                               │
│ │  Laki-laki                               │
│ │  📱 +62... │                              │
│ └──────────┘                               │
│       │                                    │
│  ┌────┴────┐                               │
│  │          │                              │
│ Generasi 1 (Anak-anak)                     │
│ ┌─────┐ ┌─────┐ ┌─────┐                    │
│ │[F]  │ │[F]  │ │[L]  │                    │
│ │Anak1│ │Anak2│ │Anak3│                    │
│ └─────┘ └─────┘ └─────┘                    │
│                                            │
│ [Detail Panel yang muncul saat klik]       │
│ Nama: Anak 1                               │
│ Jenis Kelamin: Perempuan                   │
│ WhatsApp: +628123...                       │
│ Pasangan Hidup: [Nama Pasangan]            │
│ Anak-anak: [Cucu 1] [Cucu 2]               │
│                                            │
└────────────────────────────────────────────┘
```

**Fitur:**
- Diagram interaktif dengan generasi
- Foto & info anggota
- Click untuk detail
- Add/edit/delete anggota
- Tampilkan perkawinan & anak-anak
- Responsive horizontal scroll

---

### 6. Member Form
```
┌─────────────────────────────────────────┐
│ Tambah Anggota Keluarga                 │
│                                         │
│     [👨 Foto]                            │
│  [📷 Kamera]                             │
│  Klik untuk upload foto                 │
│                                         │
│ Nama Lengkap: [input]  *                │
│                                         │
│ Jenis Kelamin: ● Laki-laki ○ Perempuan │
│                                         │
│ Tanggal Lahir: [date picker]            │
│                                         │
│ Tanggal Meninggal: [date picker]        │
│                                         │
│ Nomor WhatsApp: [input]                 │
│ Contoh: +62812345678                    │
│                                         │
│ Catatan: [textarea]                     │
│                                         │
│ [Batal]  [Tambah Anggota]               │
│                                         │
└─────────────────────────────────────────┘
```

**Fitur:**
- Upload foto dengan preview
- Input nama, gender, tanggal lahir/mati
- Input WhatsApp dengan format
- Text area untuk catatan
- Validasi form
- Save/cancel buttons

---

### 7. Marriage Form
```
┌─────────────────────────────────────────┐
│ Catatan Perkawinan                      │
│                                         │
│ Pasangan 1: [Dropdown - Pilih]  *       │
│                                         │
│ Pasangan 2: [Dropdown - Pilih]  *       │
│                                         │
│ Tanggal Perkawinan: [date picker]       │
│                                         │
│ Status Perkawinan:                      │
│ ✅ Masih Menikah (selected)              │
│ ❌ Telah Berakhir                        │
│                                         │
│ [If Berakhir]:                          │
│  Tanggal Berakhir: [date picker]        │
│  Jenis Perceraian: [Dropdown]           │
│   - Cerai Hidup (Divorce)               │
│   - Cerai Mati (Death)                  │
│                                         │
│ Anak-anak dari Perkawinan Ini:          │
│ ☐ Anak 1                                │
│ ☐ Anak 2                                │
│ ☐ Anak 3                                │
│ ☐ Anak 4                                │
│                                         │
│ Catatan: [textarea]                     │
│                                         │
│ [Batal]  [Catat Perkawinan]             │
│                                         │
└─────────────────────────────────────────┘
```

**Fitur:**
- Dropdown untuk pilih pasangan
- Date picker untuk tanggal
- Toggle status perkawinan
- Jenis perceraian (cerai hidup/mati)
- Checkbox untuk pilih anak-anak
- Text area untuk catatan

---

### 8. Profile Page
```
┌────────────────────────────────────────┐
│ Navbar [...]                            │
├────────────────────────────────────────┤
│                                        │
│ Profil Saya                            │
│                                        │
│         [👤 Foto Profil]                │
│          [📷 Kamera]                    │
│     Klik untuk ubah foto               │
│                                        │
│ Nama Lengkap: [Input disabled]          │
│ Raden Wijaya                           │
│                                        │
│ Email: [Input disabled]                 │
│ raden@example.com                      │
│                                        │
│ ID Pengguna: [Input disabled]           │
│ uuid-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx   │
│                                        │
│ 💡 Fitur Edit Profil akan tersedia     │
│    segera. Saat ini Anda dapat         │
│    mengubah foto profil.               │
│                                        │
└────────────────────────────────────────┘
```

**Fitur:**
- Display foto profil dengan upload
- Tampilkan data user (read-only)
- Upload photo option
- Info message tentang fitur mendatang

---

## 🎯 User Interactions

### Flow Diagram
```
┌─────────────┐
│  Start      │
└──────┬──────┘
       │
       v
┌────────────────┐     ┌──────────────┐
│ Login/Register │────>│ Dashboard    │
└────────────────┘     └──────┬───────┘
                              │
                 ┌────────────┼────────────┐
                 │            │            │
                 v            v            v
         ┌────────────┐ ┌──────────┐ ┌──────────┐
         │Create Tree │ │Open Tree │ │ Profile  │
         └──────┬─────┘ └────┬─────┘ └──────────┘
                │            │
                v            v
        ┌──────────────────────────┐
        │ Family Tree Editor       │
        │ - View Diagram          │
        │ - Add Member            │
        │ - Add Marriage          │
        │ - Edit/Delete           │
        └──────────────────────────┘
```

---

## 📊 Data Flow

### localStorage Hierarchy
```
silsilahku_user
  - id, email, displayName, photoURL

silsilahku_trees
  - [
      { id, userId, name, description, founderId, memberCount, isPublic }
    ]

silsilahku_members
  - treeId: [
      { id, name, gender, birthDate, generation, spouseIds, parentId... }
    ]

silsilahku_marriages
  - treeId: [
      { id, spouse1Id, spouse2Id, marriageDate, divorceType, children... }
    ]

photo_[memberId]
  - base64 encoded image data
```

---

## 🎨 UI Components Library

### Buttons
- Primary Button (Blue gradient)
- Secondary Button (Gray border)
- Danger Button (Red)
- Loading Button (disabled with spinner)

### Forms
- Text Input
- Email Input
- Password Input
- Number Input (WhatsApp)
- Date Picker
- Dropdown/Select
- Checkbox
- Radio Button
- Textarea

### Cards
- Silsilah Card (dengan foto, member count)
- Member Card (dengan foto, gender, whatsapp)
- Detail Panel

### Navigation
- Top Navbar dengan logo, menu, user dropdown
- Breadcrumb untuk navigasi
- Active state indicator

---

## 📱 Responsive Behavior

### Mobile (<640px)
- Single column layout
- Full-width forms
- Navbar hamburger menu (future)
- Stacked cards

### Tablet (640-1024px)
- 2 column grid
- Sidebar (collapsible)
- Normal forms

### Desktop (>1024px)
- 3+ column grid
- Full sidebar
- Optimized spacing
- Horizontal scroll untuk diagram

---

## 🎯 Next Phase Features

### Diagram Enhancements
- Interactive D3.js tree visualization
- Zoom & pan controls
- Connection lines between parents/children
- Export to image

### Additional Pages
- Search family names
- Timeline view
- Export to PDF
- Share options
- Settings page

### Data Management
- Cloud sync dengan Firebase
- Backup & restore
- Import from CSV
- Version history

