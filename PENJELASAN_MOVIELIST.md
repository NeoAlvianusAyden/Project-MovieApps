# Penjelasan Kode Aplikasi MovieList

Dokumen ini menjelaskan cara aplikasi **MovieList** dibangun, mulai dari struktur folder, alur navigasi, sampai penjelasan tiap halaman dan komponen.

---

## 1. Gambaran Umum

MovieList adalah aplikasi mobile sederhana untuk menampilkan informasi film. Pada tahap ini aplikasi hanya berisi **desain UI dan navigasi antarhalaman**. Belum ada database, API, autentikasi sungguhan, maupun data film. Semua data yang ditampilkan adalah placeholder atau data contoh.

Aplikasi terdiri dari **tiga halaman**:

| Halaman   | Path        | Fungsi                                                    |
|-----------|-------------|-----------------------------------------------------------|
| Login     | `/login`    | Form masuk dengan validasi input kosong                   |
| Dashboard | `/home`     | Halaman utama setelah login, berisi pencarian dan daftar film (placeholder) |
| Profile   | `/profile`  | Informasi akun pengguna dan tombol Logout                 |

---

## 2. Teknologi yang Digunakan

| Teknologi        | Versi       | Kegunaan                                             |
|------------------|-------------|------------------------------------------------------|
| React            | 19.0.0      | Membangun antarmuka berbasis komponen                |
| Ionic React      | 9.0.x       | Komponen UI mobile (IonPage, IonButton, IonInput, dll.) |
| React Router     | 6.30.x      | Navigasi antarhalaman (`Route`, `useNavigate`)       |
| Vite             | 8.x         | Development server dan proses build                  |
| Ionicons         | 8.x         | Kumpulan ikon (home, film, profil, dll.)             |
| CSS terpisah     | -           | Styling tiap halaman dan komponen                    |

Konfigurasi proyek memakai file `ionic.config.json` dengan tipe `react-vite`, sehingga perintah `ionic serve` menjalankan Vite.

---

## 3. Struktur Folder

```
myApp/
├── index.html                 ← Titik masuk HTML, memuat src/main.jsx
├── src/
│   ├── main.jsx               ← Memasang aplikasi React ke elemen #root
│   ├── App.jsx                ← Daftar route dan pengaturan Ionic
│   ├── pages/
│   │   ├── Login.jsx          ← Halaman login
│   │   ├── Login.css
│   │   ├── Home.jsx           ← Halaman dashboard
│   │   ├── Home.css
│   │   ├── Profile.jsx        ← Halaman profil
│   │   └── Profile.css
│   ├── components/
│   │   ├── TopBar.jsx         ← Komponen header yang dipakai ulang
│   │   ├── TopBar.css
│   │   ├── BottomButtonBar.jsx← Navigasi bawah yang dipakai ulang
│   │   └── BottomButtonBar.css
│   └── theme/
│       └── variables.css      ← Warna tema (hitam dan merah)
└── _old_jsx/                  ← Berkas template lama, tidak dipakai lagi
```

Pembagian ini memisahkan **halaman** (`pages/`) dan **komponen yang dipakai ulang** (`components/`). Setiap halaman punya file CSS sendiri agar gaya tidak saling bercampur.

---

## 4. Alur Saat Aplikasi Dibuka

1. Browser membuka `index.html`. File ini memuat `src/main.jsx`.
2. `main.jsx` mengambil elemen `<div id="root">` dan merender komponen `<App />` di dalamnya.
3. `App.jsx` memasang `IonApp` dan `IonReactRouter`, lalu menentukan route.
4. Karena URL awal adalah `/`, aplikasi langsung dialihkan ke `/login`.

```jsx
<Route path="/" element={<Navigate to="/login" replace />} />
<Route path="/*" element={<Navigate to="/login" replace />} />
```

`Navigate` dengan `replace` mengganti riwayat, sehingga tombol Back tidak kembali ke URL kosong. Route `/*` juga mengalihkan semua URL yang tidak dikenal ke Login. Dengan begitu aplikasi tetap hanya memiliki tiga halaman.

---

## 5. Penjelasan `App.jsx`

`App.jsx` memiliki tiga bagian penting:

**a. Import CSS Ionic.** Berkas CSS inti seperti `core.css` dan `structure.css` wajib ada agar komponen Ionic tampil benar. Tema gelap diambil dari `dark.always.css`, sehingga aplikasi selalu gelap tanpa bergantung pada pengaturan perangkat.

**b. `setupIonicReact()`.** Fungsi ini menyiapkan Ionic sebelum komponen dipakai.

**c. Struktur router:**
- `IonReactRouter` menyediakan routing yang kompatibel dengan Ionic.
- `IonRouterOutlet` adalah tempat halaman ditampilkan. Ionic memberi animasi perpindahan halaman di sini.
- Tiga `Route` menghubungkan path ke komponen halaman.

---

## 6. Halaman Login (`pages/Login.jsx`)

Halaman ini berisi logo, judul "Welcome Back", dua input, tombol Login, dan teks bantuan.

### Konsep utama: membaca input dengan `useRef`

```jsx
const usernameRef = useRef(null);
const passwordRef = useRef(null);
...
<IonInput ref={usernameRef} label="Username atau Email" ... />
```

Nilai input tidak disimpan di `useState` setiap kali pengguna mengetik. Nilai dibaca langsung dari elemen `IonInput` saat tombol Login ditekan. Cara ini dipilih karena event `onIonInput` tidak berjalan dengan baik pada React 19 di proyek ini. Lihat bagian kendala di akhir dokumen.

### Validasi sederhana

```jsx
const handleLogin = () => {
  const username = String(usernameRef.current?.value ?? "");
  const password = String(passwordRef.current?.value ?? "");

  if (username.trim() === "" || password.trim() === "") {
    setErrorMessage("Username/email dan password wajib diisi.");
    return;
  }

  setErrorMessage("");
  navigate("/home", { replace: true });
};
```

Penjelasan langkah-langkahnya:
1. Mengambil nilai dari kedua input. `?.` dan `??` mencegah error jika elemen belum siap.
2. `trim()` membuang spasi, sehingga input berisi spasi saja tetap dianggap kosong.
3. Jika kosong, pesan error disimpan di state `errorMessage` dan halaman tetap di Login.
4. Jika terisi, `navigate("/home")` memindahkan pengguna ke Dashboard. Tidak ada pengecekan ke server.

Teks "Don't have an account? Sign up" hanya elemen visual dan belum berfungsi.

---

## 7. Halaman Dashboard (`pages/Home.jsx`)

Dashboard menampilkan:
- **TopBar** dengan judul "MovieList" dan ikon profil di kanan. Ikon ini membuka `/profile`.
- **Sapaan** "Welcome to MovieList".
- **Kolom pencarian** berupa input biasa. Belum memiliki fungsi pencarian.
- **Featured Movie** berupa kartu placeholder dengan ikon film.
- **Kategori** yang dibuat dengan `map` dari array `categories` (Action, Drama, Comedy, Horror). Kategori pertama diberi kelas `active`.
- **Recommended Movies** berupa empat kartu poster kosong, dibuat dengan `map` dari array `[1, 2, 3, 4]`.
- **BottomButtonBar** dengan `active="dashboard"`.

### Contoh penggunaan `map`

```jsx
{categories.map((category, index) => (
  <button
    key={category}
    className={`category-item ${index === 0 ? "active" : ""}`}
  >
    {category}
  </button>
))}
```

Konsep yang dipakai di sini:
- `map` untuk membuat elemen dari sebuah array, sehingga kode tidak perlu diulang.
- `key` wajib agar React bisa mengenali setiap elemen.
- Template string dengan operator kondisi untuk menentukan kelas `active`.

---

## 8. Halaman Profile (`pages/Profile.jsx`)

Profile menampilkan:
- **TopBar** dengan judul "My Profile" dan tombol kembali ke `/home`.
- **Avatar** berbentuk lingkaran berisi ikon.
- **Nama, email**, dan **informasi akun** (Username, Email, Member Since). Semua data disimpan di objek `account` sebagai data contoh.
- Tombol **Edit Profile** yang hanya tampilan.
- Tombol **Logout** yang memanggil `navigate("/login", { replace: true })`.
- **BottomButtonBar** dengan `active="profile"`.

Logout memakai `replace: true`, sehingga setelah keluar pengguna tidak bisa kembali ke Profile dengan tombol Back.

---

## 9. Komponen yang Dipakai Ulang

### a. `TopBar.jsx`

Komponen ini dipakai di Dashboard dan Profile. Props-nya:

| Prop          | Tipe     | Keterangan                                   |
|---------------|----------|----------------------------------------------|
| `title`       | string   | Judul halaman                                |
| `backTo`      | string   | (opsional) path tujuan tombol kembali        |
| `rightIcon`   | string   | (opsional) nama ikon di sebelah kanan        |
| `onRightClick`| function | (opsional) fungsi saat ikon kanan ditekan    |

Tombol kiri dan kanan hanya muncul jika propsnya diisi. Pola ini disebut **konten bersyarat** dengan operator `&&`.

```jsx
{backTo && (
  <IonButtons slot="start">
    ...
  </IonButtons>
)}
```

### b. `BottomButtonBar.jsx`

Komponen ini berisi dua tombol navigasi, yaitu Dashboard dan Profile. Props `active` menentukan tombol mana yang berwarna merah.

```jsx
className={`bottom-bar-item ${active === tab.key ? "active" : ""}`}
```

Tombol Movies sudah dihapus atas permintaan, sehingga navigasi hanya berisi dua menu.

Konsep yang digunakan:
- **Reusability**: satu komponen dipakai di dua halaman.
- **Props**: data dikirim dari induk ke anak, dalam hal ini `active`.
- **Konfigurasi dalam array**: label, ikon, dan path disimpan dalam satu array agar mudah diubah.

---

## 10. Tema dan Styling

### Tema warna (`theme/variables.css`)

Warna utama didefinisikan sebagai variabel CSS:

```css
:root {
  --ion-color-primary: #ef4444;   /* merah untuk tombol dan aksen */
  --ion-background-color: #0f0f0f; /* latar hitam */
  --ion-toolbar-background: #161616;
  ...
}
```

Dengan mengubah satu variabel, warna komponen Ionic di seluruh aplikasi ikut berubah.

### CSS per halaman

Setiap halaman dan komponen memiliki berkas CSS sendiri. Beberapa teknik yang dipakai:
- **Flexbox** untuk menata elemen dalam satu baris atau kolom, misalnya `.bottom-bar` dan `.movie-search`.
- **Grid** untuk kartu film, misalnya `.movie-grid` dengan `grid-template-columns: repeat(2, ...)`.
- **Bar bawah tetap** dengan `position: fixed` dan `env(safe-area-inset-bottom)` agar tidak tertutup area aman perangkat.
- **Media query** `@media (min-width: 600px)` untuk menyesuaikan tampilan di layar yang lebih lebar.

---

## 11. Konsep yang Dipelajari

| Konsep                 | Di mana terlihat                                 |
|------------------------|--------------------------------------------------|
| Komponen fungsional    | Semua file di `pages/` dan `components/`         |
| Props                  | `TopBar`, `BottomButtonBar`                      |
| State (`useState`)     | Pesan error di `Login.jsx`                       |
| Ref (`useRef`)         | Membaca nilai input di `Login.jsx`               |
| Event handler          | `onClick` pada tombol Login, Logout, dan navigasi |
| Routing                | `App.jsx`, `navigate`, `Navigate`                |
| Render daftar          | `map` di kategori dan kartu film                 |
| Render bersyarat       | `&&` dan `?:` di `TopBar`, `Login`, dan kelas `active` |
| Styling terpisah       | Berkas `.css` per halaman, `variables.css`       |
| Komponen Ionic         | IonPage, IonContent, IonHeader, IonToolbar, IonButton, IonInput, IonIcon |

---

## 12. Kendala dan Cara Mengatasinya

**a. Input login tidak terbaca (`onIonInput`).**
Pada percobaan pertama, nilai input tidak pernah masuk ke state React. Akibatnya pesan "wajib diisi" selalu muncul. Event `ionInput` sebenarnya terpancar, tetapi handler `onIonInput` tidak menerimanya di React 19 dengan `@ionic/react` 9. Solusinya adalah membaca nilai langsung dari `ref`, seperti dijelaskan di bagian 6.

**b. File `.jsx` dan `.tsx` tercampur.**
Ada berkas template lama dengan ekstensi `.jsx` dan berkas baru `.tsx`. Vite memprioritaskan `.jsx`, sehingga berkas lama bisa menggantikan berkas baru. Berkas lama dipindahkan ke folder `_old_jsx/` agar tidak ikut dibaca oleh Vite. Semua berkas aplikasi kemudian diubah ke `.jsx` sesuai materi kuliah.

**c. `ionic serve` gagal dari folder yang salah.**
Perintah `ionic serve` harus dijalankan dari folder `myApp`. Dari folder root `Mobile_Framework`, Ionic CLI membaca konfigurasi proyek Angular lama dan gagal.

---

## 13. Keterbatasan dan Pengembangan Selanjutnya

Karena tahap ini hanya membuat UI dan navigasi, beberapa bagian belum berfungsi:
- Pencarian film belum bisa mencari apa pun.
- Kategori belum bisa dipilih untuk menyaring film.
- Login belum terhubung ke server.
- Tombol Edit Profile belum memiliki fungsi.
- Halaman Movies belum dibuat.

Langkah berikutnya yang bisa dilakukan:
1. Mengambil data film dari API atau database.
2. Membuat halaman detail film.
3. Menghubungkan login dengan autentikasi sungguhan.
4. Membuat fungsi pencarian dan filter kategori.
