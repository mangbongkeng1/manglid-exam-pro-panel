# Manglid Exam - Pro Panel

**Computer Based Test (CBT) Management System** dengan React, Tailwind CSS, dan Firebase Firestore.

## 🎯 Fitur Utama

### 1. **Sistem Autentikasi Multi-Role**
- ✅ Login siswa & admin terpisah
- ✅ Validasi username & password dari Firestore
- ✅ Role-based dashboard routing
- ✅ LocalStorage untuk session persistence

### 2. **Admin Dashboard**
- **Dashboard Overview**: Statistik siswa, bank soal, dan hasil ujian
- **Data Siswa**: CRUD lengkap, bulk upload via CSV/text area
- **Bank Soal**: CRUD soal dengan filter by mata pelajaran & tipe
- **Live Monitor**: Realtime tracking progress siswa mengerjakan ujian
- **Nilai Siswa**: Tabel hasil ujian dengan filter & export CSV

### 3. **Frontend & Integrasi**
- ✅ Responsive design dengan Tailwind CSS
- ✅ Modular component structure
- ✅ Real-time database dengan Firestore listeners
- ✅ Dynamic filters dari data yang ada
- ✅ Error handling yang robust
- ✅ Empty state messaging

## 🗄️ Struktur Database Firestore

### Collection: `users`
```json
{
  "username": "siswa1",
  "nama": "Budi Santoso",
  "kelas": "XII-A",
  "password": "123456",
  "role": "siswa"
}
```

### Collection: `soal`
```json
{
  "id": "S1234567890",
  "pertanyaan": "Apa ibukota Indonesia?",
  "a": "Jakarta",
  "b": "Surabaya",
  "c": "Bandung",
  "d": "Medan",
  "kunci": "A",
  "tipe": "pilgan",
  "mapel": "IPS"
}
```

### Collection: `tracker`
```json
{
  "username": "siswa1",
  "nama": "Budi Santoso",
  "kelas": "XII-A",
  "nomorSoal": 5,
  "waktu": 120
}
```

### Collection: `hasil`
```json
{
  "nama": "Budi Santoso",
  "kelas": "XII-A",
  "mapel": "IPS",
  "skor": 85,
  "waktu": 1800
}
```

## 🚀 Setup & Installation

### 1. Clone Repository
```bash
git clone https://github.com/mangbongkeng1/manglid-exam-pro-panel.git
cd manglid-exam-pro-panel
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Firebase
- Buat project di [Firebase Console](https://console.firebase.google.com)
- Copy credentials Anda
- Buat file `.env.local` dan isi dengan:

```env
REACT_APP_FIREBASE_API_KEY=xxx
REACT_APP_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=xxx
REACT_APP_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=xxx
REACT_APP_FIREBASE_APP_ID=xxx
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

## 📋 Rute Aplikasi

| Route | Deskripsi |
|-------|----------|
| `/` | Redirect ke `/login` |
| `/login` | Login siswa |
| `/admin-login` | Login admin |
| `/exam` | Halaman ujian siswa |
| `/admin/dashboard` | Dashboard admin |

## 👥 Demo Account

### Siswa
- Username: `siswa1`
- Password: `123456`

### Admin
- Username: `admin`
- Password: `admin123`

*Sesuaikan dengan data di Firestore Anda*

## 🔧 Teknologi Stack

- **Frontend**: React 18 + React Router v6
- **Styling**: Tailwind CSS 3
- **Database**: Firebase Firestore
- **Icons**: Lucide React
- **Build Tool**: Vite
- **UI Components**: Custom React components

## 📁 Project Structure

```
src/
├── config/
│   └── firebase.js           # Firebase config
├── hooks/
│   └── useFirestore.js       # Custom Firestore hooks
├── components/
│   ├── Auth/
│   │   ├── Login.jsx         # Student login
│   │   └── AdminLogin.jsx    # Admin login
│   ├── Admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── Sidebar.jsx
│   │   ├── DashboardOverview.jsx
│   │   ├── DataSiswa.jsx
│   │   ├── BankSoal.jsx
│   │   ├── LiveMonitor.jsx
│   │   └── NilaiSiswa.jsx
│   └── Exam/
│       └── ExamPage.jsx      # Student exam page
├── App.jsx                   # Main app routing
├── main.jsx                  # React entry point
└── index.css                 # Global styles
```

## 🎓 Fitur Advanced

### Bulk Upload Siswa
```
Format CSV:
username,nama,kelas,password
siswa1,Budi Santoso,XII-A,123456
siswa2,Andi Wijaya,XII-A,123456
```

### Dynamic Filters
- Filter otomatis dari data yang ada menggunakan `Set()`
- Tidak ada duplikasi pilihan
- Realtime update saat data berubah

### Real-time Monitoring
- Listener Firestore `onSnapshot`
- Update otomatis saat siswa mengerjakan
- Live progress tracking

### Export Hasil
- Download CSV semua hasil ujian
- Filter by kelas & mata pelajaran
- Format: No, Nama, Kelas, Mapel, Skor, Waktu

## ⚠️ Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;  // Ubah sesuai kebutuhan
    }
  }
}
```

## 🐛 Troubleshooting

### Error: "auth/invalid-api-key"
- Periksa Firebase credentials di `.env.local`
- Pastikan API key aktif di Firebase Console

### Data tidak muncul di table
- Cek Firestore rules apakah allow read
- Pastikan collection dan field sesuai struktur
- Lihat browser console untuk error messages

### Bulk upload gagal
- Pastikan format CSV benar (4 field per baris)
- Jangan ada baris kosong di tengah data
- Gunakan comma sebagai separator

## 📞 Support

Jika ada pertanyaan atau bug, silakan buka issue di repository ini.

## 📄 License

MIT License - Bebas digunakan untuk keperluan personal & komersial

---

**Made with ❤️ by Manglid Exam Team**