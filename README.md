# Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress

Dokumentasi repositori pengujian perangkat lunak (*Software Quality Assurance* / SQA) oleh **Kelompok 2**.

---

## Informasi Proyek & Studi Kasus

- **Kelompok**: Kelompok 2
- **Judul Proyek**: Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress
- **Target Objek**: ParaBank Sandbox ([https://parasoft.com](https://parasoft.com) — Aplikasi Demo: [https://parabank.parasoft.com/parabank/index.htm](https://parabank.parasoft.com/parabank/index.htm))
- **Framework Pengujian**: [Cypress](https://www.cypress.io/) (`^15.21.2`) berbasis JavaScript (End-to-End Testing)

---

## Struktur Folder Proyek

```text
sqa-perbankan/
├── cypress/
│   ├── e2e/
│   │   └── registration.cy.js   # Skrip utama pengujian otomatis (TC01 – TC13)
│   ├── fixtures/                # Data dummy/fixture Cypress
│   └── support/                 # Konfigurasi global & custom commands Cypress
├── hasil uji/                   # Kumpulan screenshot bukti uji (.png) per Test Case & anggota
├── cypress.config.js            # Konfigurasi utama Cypress
├── package.json                 # Daftar dependensi proyek
└── README.md                    # Dokumentasi panduan kelompok
```

---

## Alur Test Case Lengkap & Pembagian Tugas (TC01 – TC13)

Pengujian dirancang secara berurutan dari proses **Registrasi** (positif & validasi negatif), **Autentikasi/Login**, **Manajemen Rekening**, **Transaksi Transfer Dana**, hingga **Logout** sebagai penutup alur.

| Kode | Skenario Pengujian | Jenis | Hasil yang Diharapkan (*Expected Result*) | Pembagian |
| :--- | :--- | :---: | :--- | :---: |
| **TC01** | Registrasi akun dengan data valid | Positif | Akun berhasil dibuat, muncul pesan *"Your account was created successfully"* | **Orang 1** |
| **TC02** | Registrasi dengan formulir kosong | Negatif | Gagal registrasi, muncul pesan validasi wajib isi (*"... is required."*) pada seluruh field wajib | **Orang 1** |
| **TC03** | Registrasi dengan nama depan kosong | Negatif | Gagal registrasi, muncul pesan error *"First name is required."* | **Orang 2** |
| **TC04** | Registrasi dengan username yang sudah terdaftar | Negatif | Gagal registrasi, muncul pesan error *"This username already exists."* | **Orang 2** |
| **TC05** | Password dan konfirmasi password berbeda | Negatif | Gagal registrasi, muncul pesan error *"Passwords did not match."* | **Orang 3** |
| **TC06** | Registrasi dengan password kosong | Negatif | Gagal registrasi, muncul pesan error *"Password is required."* | **Orang 3** |
| **TC07** | Login menggunakan akun valid | Positif | Berhasil masuk dan diarahkan ke halaman *"Accounts Overview"* | **Orang 4** |
| **TC08** | Login menggunakan password salah | Negatif | Gagal login, muncul pesan error *"The username and password could not be verified."* | **Orang 4** |
| **TC09** | Membuka rekening baru (*Open New Account*) | Positif | Rekening baru tipe `CHECKING` berhasil dibuat, muncul *"Account Opened!"* & nomor rekening baru | **Orang 5** |
| **TC10** | Melihat detail rekening | Positif | Menampilkan halaman *"Account Details"* beserta informasi nomor rekening, tipe, dan *"Balance:"* | **Orang 5** |
| **TC11** | Transfer dana antar rekening | Positif | Dana (`$10.00`) berhasil ditransfer antar rekening, muncul pesan *"Transfer Complete!"* | **Orang 6** |
| **TC12** | Transfer dana dengan nominal kosong | Negatif | Transaksi ditolak dan sistem menampilkan pesan error (`#showError`) | **Orang 6** |
| **TC13** | Logout dari akun (penutup alur) | Positif | Sesi berakhir dan pengguna dikembalikan ke halaman awal *Customer Login* | **Bersama** |

---

## Poin Penting Cara Kerja Skrip (Panduan Presentasi Kelompok)

1. **Username Dinamis Otomatis (`kel2_${Date.now()}`)**  
   Server publik ParaBank menyimpan akun yang sudah didaftarkan. Skrip membuat *username* unik berbasis *timestamp* pada awal eksekusi agar pengujian selalu berhasil dijalankan kapan saja tanpa bentrok dengan data lama, sekaligus tetap menggunakan *username* tersebut untuk menguji duplikasi akun (**TC04**) dan alur login/transaksi (**TC07 – TC13**).
2. **Fungsi *Helper* (`fillRegistration` & `login`)**  
   Digunakan untuk menghindari penulisan kode berulang (*clean code*). Fungsi `fillRegistration()` mendukung pengosongan kolom tertentu (seperti nama depan kosong di **TC03** atau password kosong di **TC06**).
3. **Sinkronisasi Jaringan dengan `cy.intercept()`**  
   Setiap aksi pengiriman formulir (*submit*) dipantau menggunakan `cy.intercept()` dan `cy.wait('@alias')` untuk memverifikasi *HTTP Status Code* dari server ParaBank serta memastikan elemen halaman sudah selesai dimuat sebelum melakukan *assertion*.

---

## Cara Menjalankan Pengujian di Komputer Masing-Masing

### 1. Prasyarat
- Sudah menginstal [Node.js](https://nodejs.org/) (disarankan versi LTS) beserta `npm`.
- Koneksi internet aktif (karena pengujian mengakses *sandbox* publik ParaBank).

### 2. Instalasi Dependensi
Buka terminal pada folder proyek `sqa-perbankan`, lalu jalankan:

```bash
npm install
```

### 3. Menjalankan Cypress dengan Tampilan Visual (Mode Interaktif / GUI)
Gunakan perintah ini jika ingin melihat jalannya browser secara langsung atau mengambil *screenshot* per langkah:

```bash
npx cypress open
```

Langkah selanjutnya pada jendela Cypress yang terbuka:
1. Pilih **E2E Testing**.
2. Pilih browser (misalnya **Chrome** atau **Edge**), lalu klik **Start E2E Testing**.
3. Klik file **`registration.cy.js`** untuk menjalankan seluruh **TC01 – TC13** secara otomatis.

### 4. Menjalankan Cypress via Terminal (*Headless Mode*)
Untuk menjalankan seluruh pengujian langsung di terminal tanpa membuka tampilan GUI:

```bash
npx cypress run
```

---

## Panduan Folder `hasil uji/`

Seluruh bukti *screenshot* pengujian disimpan di dalam folder **`hasil uji/`** dalam format **`.png`** dengan pola penamaan terurut agar setiap anggota kelompok mudah mengecek bagiannya untuk laporan maupun PPT:

```text
TC<Nomor> - <Nama Skenario> (1 - Input) [Orang X].png
TC<Nomor> - <Nama Skenario> (2 - Hasil) [Orang X].png
```

- **`(1 - Input)`**: Bukti tampilan data yang dimasukkan atau aksi klik sebelum/saat form dikirim.
- **`(2 - Hasil)`**: Bukti respons sistem (*assertion* berhasil / pesan validasi error sesuai skenario).
- **`[Orang 1]` – `[Orang 6]` / `[Bersama]`**: Penanda pembagian tugas anggota Kelompok 2.
