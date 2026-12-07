# Mission 7 FE Advance 1 - VideoBelajar + API (ReactJS)

Ahmad Darussalam | No. Absen 20005

Lanjutan Mission 6: data kelas yang sebelumnya array statis sekarang diambil dan disimpan ke **MockAPI**.

- Live: https://mission-7-fe-advance-1.vercel.app
- Halaman CRUD: Beranda (`/home`), setelah klik **Masuk** di halaman Login

## Teknologi

- React 19 + Vite, React Router DOM
- Axios (instance + interceptor)
- Zustand (state management)
- MockAPI sebagai fake REST API

## Struktur API

```
src/
  services/api/
    client.js         # axios instance, baseURL dari .env, interceptor request & response
    courseService.js  # getCourses, getCourse, createCourse, updateCourse, deleteCourse
  store/
    courseStore.js    # state global kelas (Zustand)
  hooks/
    useCourses.js     # custom hook: fetch sekali + aksi CRUD
  components/
    apiState.jsx      # tampilan loading / error + tombol coba lagi
```

| Operasi | Method | Endpoint |
|---|---|---|
| Ambil semua kelas | GET | `/courses` |
| Tambah kelas | POST | `/courses` |
| Ubah kelas | PUT | `/courses/:id` |
| Hapus kelas | DELETE | `/courses/:id` |

## Menjalankan

```bash
npm install
cp .env.example .env   # isi VITE_API_BASE_URL
npm run dev
```

`npm run seed` mengisi 9 kelas awal kalau resource MockAPI masih kosong.
