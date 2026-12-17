# Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress

Dokumentasi repositori pengujian perangkat lunak (*Software Quality Assurance* / SQA) oleh **Kelompok 2**.

---

## Informasi Proyek & Studi Kasus

- **Kelompok**: Kelompok 2
- **Judul Proyek**: Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress
- **Target Objek**: ParaBank Sandbox ([https://parasoft.com](https://parasoft.com) — Aplikasi Demo: [https://parabank.parasoft.com/parabank/index.htm](https://parabank.parasoft.com/parabank/index.htm))
- **Framework Pengujian**: [Cypress](https://www.cypress.io/) (`^15.21.2`) berbasis JavaScript (End-to-End Testing)

---

## Anggota Kelompok 2

| No | NIM | Nama Lengkap | Pembagian Test Case |
| :-: | :---: | :--- | :--- |
| 1 | 20240801187 | Rizqi Bagas Wicaksono | Orang 1 (TC01, TC02, TC13) |
| 2 | 20240801119 | Fadhil Afiq Badruzzaman | Orang 2 (TC03, TC04, TC13) |
| 3 | 20240801001 | Salu Rahmawati | Orang 3 (TC05, TC06, TC13) |
| 4 | 20240801010 | Arum Syafitri Puspita Pratiwi | Orang 4 (TC07, TC08, TC13) |
| 5 | 20240801095 | Iis Sumarni | Orang 5 (TC09, TC10, TC13) |
| 6 | 20240801142 | Aidah Ruhiyah Ramadhani | Orang 6 (TC11, TC12, TC13) |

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
| :--- | :--- | :---: | :--- | :--- |
| **TC01** | Registrasi akun dengan data valid | Positif | Akun berhasil dibuat, muncul pesan *"Your account was created successfully"* | **Orang 1** — Rizqi Bagas Wicaksono |
| **TC02** | Registrasi dengan formulir kosong | Negatif | Gagal registrasi, muncul pesan validasi wajib isi (*"... is required."*) pada seluruh field wajib | **Orang 1** — Rizqi Bagas Wicaksono |
| **TC03** | Registrasi dengan nama depan kosong | Negatif | Gagal registrasi, muncul pesan error *"First name is required."* | **Orang 2** — Fadhil Afiq Badruzzaman |
| **TC04** | Registrasi dengan username yang sudah terdaftar | Negatif | Gagal registrasi, muncul pesan error *"This username already exists."* | **Orang 2** — Fadhil Afiq Badruzzaman |
| **TC05** | Password dan konfirmasi password berbeda | Negatif | Gagal registrasi, muncul pesan error *"Passwords did not match."* | **Orang 3** — Salu Rahmawati |
| **TC06** | Registrasi dengan password kosong | Negatif | Gagal registrasi, muncul pesan error *"Password is required."* | **Orang 3** — Salu Rahmawati |
| **TC07** | Login menggunakan akun valid | Positif | Berhasil masuk dan diarahkan ke halaman *"Accounts Overview"* | **Orang 4** — Arum Syafitri Puspita Pratiwi |
| **TC08** | Login menggunakan password salah | Negatif | Gagal login, muncul pesan error *"The username and password could not be verified."* | **Orang 4** — Arum Syafitri Puspita Pratiwi |
| **TC09** | Membuka rekening baru (*Open New Account*) | Positif | Rekening baru tipe `CHECKING` berhasil dibuat, muncul *"Account Opened!"* & nomor rekening baru | **Orang 5** — Iis Sumarni |
| **TC10** | Melihat detail rekening | Positif | Menampilkan halaman *"Account Details"* beserta informasi nomor rekening, tipe, dan *"Balance:"* | **Orang 5** — Iis Sumarni |
| **TC11** | Transfer dana antar rekening | Positif | Dana (`$10.00`) berhasil ditransfer antar rekening, muncul pesan *"Transfer Complete!"* | **Orang 6** — Aidah Ruhiyah Ramadhani |
| **TC12** | Transfer dana dengan nominal kosong | Negatif | Transaksi ditolak dan sistem menampilkan pesan error (`#showError`) | **Orang 6** — Aidah Ruhiyah Ramadhani |
| **TC13** | Logout dari akun (penutup alur) | Positif | Sesi berakhir dan pengguna dikembalikan ke halaman awal *Customer Login* | **Bersama** (Seluruh Anggota) |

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

---

## Hasil dan Pembahasan Pengujian

Berdasarkan eksekusi otomatis menggunakan **Cypress Test Runner** pada file `cypress/e2e/registration.cy.js` terhadap aplikasi **ParaBank Sandbox**, seluruh skenario pengujian berhasil dijalankan dari awal hingga akhir dengan ringkasan metrik sebagai berikut:

- **Total Test Case Dieksekusi**: **13 Test Case** (6 Skenario Positif & 7 Skenario Negatif)
- **Status Eksekusi**: **13 Passed (100% Berhasil)**, **0 Failed**, **0 Skipped**
- **Rata-rata Durasi Eksekusi End-to-End**: `~01:06` (66 detik untuk seluruh 13 skenario)

### 1. Rekapitulasi Hasil Aktual Pengujian (TC01 – TC13)

| Kode | PIC / Penguji | Skenario Uji | Respons Aktual Sistem (*Actual Result*) | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC01** | Orang 1 — Rizqi Bagas Wicaksono | Registrasi akun dengan data valid | `POST /register.htm` (`200 OK`), akun terbuat dan otomatis masuk ke halaman sambutan *"Your account was created successfully. You are now logged in."* | **PASS** |
| **TC02** | Orang 1 — Rizqi Bagas Wicaksono | Registrasi dengan formulir kosong | `POST /register.htm` (`200 OK`), sistem menolak pembuatan akun dan menampilkan pesan validasi merah (*"... is required."*) pada seluruh field wajib (kecuali *Phone #* yang bersifat opsional) | **PASS** |
| **TC03** | Orang 2 — Fadhil Afiq Badruzzaman | Registrasi dengan nama depan kosong | `POST /register.htm` (`200 OK`), pendaftaran ditolak dan muncul pesan *"First name is required."* di samping kolom *First Name* | **PASS** |
| **TC04** | Orang 2 — Fadhil Afiq Badruzzaman | Registrasi dengan username yang sudah terdaftar | `POST /register.htm` (`200 OK`), sistem mendeteksi duplikasi *username* dari TC01 dan menampilkan pesan *"This username already exists."* | **PASS** |
| **TC05** | Orang 3 — Salu Rahmawati | Password dan konfirmasi password berbeda | `POST /register.htm` (`200 OK`), sistem menolak input (`TestBank123` vs `Password999`) dan menampilkan pesan *"Passwords did not match."* | **PASS** |
| **TC06** | Orang 3 — Salu Rahmawati | Registrasi dengan password kosong | `POST /register.htm` (`200 OK`), sistem menolak pendaftaran dan menampilkan *"Password is required."* beserta *"Password confirmation is required."* | **PASS** |
| **TC07** | Orang 4 — Arum Syafitri Puspita Pratiwi | Login menggunakan akun valid | `POST /login.htm` (`302 Found` redirect ke `/overview.htm`), pengguna berhasil masuk ke dashboard *"Accounts Overview"* | **PASS** |
| **TC08** | Orang 4 — Arum Syafitri Puspita Pratiwi | Login menggunakan password salah | `POST /login.htm` (`200 OK`), akses ditolak dan sistem menampilkan pesan *"The username and password could not be verified."* | **PASS** |
| **TC09** | Orang 5 — Iis Sumarni | Membuka rekening baru (*Open New Account*) | `POST /createAccount` (`200 OK`), rekening baru bertipe `CHECKING` berhasil dibuka dengan pesan *"Account Opened!"* serta menghasilkan nomor rekening baru secara dinamis | **PASS** |
| **TC10** | Orang 5 — Iis Sumarni | Melihat detail rekening | `GET /accounts/{id}` (`200 OK`), halaman *"Account Details"* menampilkan rincian nomor rekening, tipe `CHECKING`, saldo (*Balance*), saldo tersedia (*Available*), dan tabel aktivitas | **PASS** |
| **TC11** | Orang 6 — Aidah Ruhiyah Ramadhani | Transfer dana antar rekening | `POST /transfer` (`200 OK`), dana sebesar `$10.00` berhasil dipindahkan dari rekening asal ke rekening baru dengan konfirmasi *"Transfer Complete!"* | **PASS** |
| **TC12** | Orang 6 — Aidah Ruhiyah Ramadhani | Transfer dana dengan nominal kosong | `POST /transfer` diproses tanpa nilai `amount`, transaksi gagal dan antarmuka menampilkan elemen `#showError` | **PASS** |
| **TC13** | Bersama — Seluruh Anggota | Logout dari akun (penutup alur) | `GET /logout.htm` (`200/302`), sesi pengguna dihapus dan halaman dikembalikan ke tampilan awal *Customer Login* | **PASS** |

### 2. Pembahasan Analisis per Modul Fungsional

1. **Modul Validasi Registrasi Akun Baru (`TC01 – TC06`)**  
   Pengujian membuktikan bahwa mekanisme validasi formulir pendaftaran ParaBank bekerja pada sisi server (*server-side validation*). Saat formulir dikirim dengan kondisi tidak valid (**TC02 – TC06**), server tetap mengembalikan halaman `register.htm` (`HTTP 200`) dengan menyertakan pesan kesalahan spesifik pada elemen `<span class="error">` masing-masing kolom. Selain itu, sebagai praktik keamanan yang baik, kolom *Password* dan *Confirm* selalu dikosongkan ulang oleh server setiap kali validasi gagal agar kredensial tidak tertinggal di DOM HTML. Pada **TC02**, terlihat pula bahwa kolom `Phone #` tidak memunculkan error wajib isi karena diperlakukan sebagai atribut opsional oleh sistem ParaBank.

2. **Modul Autentikasi & Keamanan Login (`TC07 – TC08`)**  
   Pada skenario positif (**TC07**), kredensial yang baru didaftarkan pada **TC01** langsung dapat digunakan untuk menginisiasi sesi nasabah menuju *Accounts Overview*. Pada skenario negatif (**TC08**), ketika kata sandi salah dimasukkan, sistem memberikan pesan generik *"The username and password could not be verified."* tanpa menyebutkan apakah *username* atau *password* yang salah. Dari sudut pandang *Software Quality Assurance* dan keamanan perbankan, perilaku ini sudah tepat karena mencegah serangan *username enumeration*.

3. **Modul Manajemen Rekening (`TC09 – TC10`)**  
   Pembukaan rekening baru (**TC09**) membutuhkan rekening sumber yang sudah memiliki saldo awal untuk transfer deposit minimum (`$100.00`). Melalui sinkronisasi `cy.intercept('POST', '**/createAccount*')` dan pengecekan opsi `#fromAccountId`, pengujian berhasil memverifikasi pembentukan nomor rekening kedua secara *real-time*. Selanjutnya pada **TC10**, integritas data terbukti konsisten: pemotongan deposit pembukaan rekening baru tercermin secara akurat pada halaman *Account Details* rekening utama (misalnya saldo awal `$515.50` berkurang `$100.00` menjadi `$415.50`, sedangkan rekening baru memiliki saldo `$100.00`).

4. **Modul Transaksi Transfer Dana & Temuan Kualitas Perangkat Lunak (`TC11 – TC12`)**  
   - Pada **TC11**, transfer nominal valid (`$10.00`) antar dua rekening milik nasabah berjalan mulus melalui endpoint REST `/services_proxy/bank/transfer` dan menampilkan ringkasan nomor rekening pengirim, penerima, serta nominal secara akurat.
   - Pada **TC12** (*transfer dengan nominal kosong*), ditemukan **temuan evaluasi SQA yang penting**: berbeda dengan modul Registrasi yang menampilkan pesan validasi ramah pengguna (*"Amount is required."*), modul *Transfer Funds* pada ParaBank **belum memiliki validasi *client-side* pada tombol Transfer**. Akibatnya, browser tetap mengirimkan request `POST /transfer` dengan parameter `amount=` kosong ke server, yang memicu kegagalan pemrosesan di backend dan menampilkan blok `#showError` (*"An internal error has occurred and has been logged."*). Meskipun sistem berhasil menolak transaksi tidak valid tersebut (tidak ada saldo yang berubah), penanganan pesan kesalahannya masih kurang spesifik bagi pengguna akhir.

5. **Modul Penutupan Sesi / Logout (`TC13`)**  
   Pengujian **TC13** memastikan alur siklus hidup sesi (*session lifecycle*) tertutup sempurna. Setelah tombol *Log Out* ditekan, sesi aktif diakhiri oleh server dan pengguna diarahkan kembali ke halaman publik *Customer Login* di mana input `username` dan `password` kembali ditampilkan.

---

## Kesimpulan

### 1. Apa yang Dicari dari Seluruh Uji Coba Ini (Tujuan Pengujian)
Seluruh rangkaian uji coba pada studi kasus ini bertujuan untuk **memverifikasi kebenaran fungsional (*functional correctness*), ketepatan validasi input, konsistensi data transaksi, serta ketahanan penanganan kesalahan (*error handling*)** pada aplikasi perbankan web **ParaBank Sandbox** secara terotomatisasi menggunakan **Cypress**. Secara spesifik, pengujian ini mencari jawaban atas empat aspek kualitas utama:
1. Apakah sistem mampu mencegah pembuatan akun baru yang cacat data (kosong, tidak lengkap, *username* ganda, atau *password* tidak cocok) sebelum masuk ke basis data?
2. Apakah proses autentikasi hanya mengizinkan kredensial yang sah dan menolak kredensial yang salah secara aman?
3. Apakah fitur inti perbankan setelah login—mulai dari pembukaan rekening baru, pengecekan rincian saldo rekening, hingga transfer dana antar rekening—berjalan terintegrasi secara berkesinambungan?
4. Bagaimana respons sistem ketika menghadapi aksi transaksi yang tidak valid (seperti transfer dengan nominal kosong) dan apakah sesi pengguna dapat diakhiri dengan bersih saat *logout*?

### 2. Apa yang Dihasilkan dari Studi Kasus yang Dikerjakan (Output & Temuan)
Dari pelaksanaan studi kasus oleh **Kelompok 2**, dihasilkan tiga luaran utama:
1. **Artefak Otomatisasi Pengujian E2E yang Andal (*Reusable Automated Test Suite*)**  
   Dihasilkan skrip pengujian otomatis Cypress (`registration.cy.js`) yang mencakup **13 skenario uji terstruktur (TC01 – TC13)** dengan tingkat keberhasilan eksekusi **100% (13/13 Passed)** dalam waktu sekitar **1 menit 6 detik**. Penggunaan *username* dinamis berbasis waktu (`kel2_${Date.now()}`) dan pemantauan jaringan (`cy.intercept`) membuat pengujian bersifat *repeatable* (dapat dijalankan berulang kali tanpa gagal akibat konflik data lama maupun keterlambatan jaringan).
2. **Verifikasi Kesiapan Fungsional Alur Perbankan End-to-End**  
   Terbukti bahwa alur utama nasabah pada ParaBank Sandbox—mulai dari **Registrasi Akun Baru → Login → Buka Rekening Baru → Lihat Detail & Saldo Rekening → Transfer Dana Antar Rekening → Logout**—telah berjalan sesuai spesifikasi fungsional dengan pembaruan saldo dan status transaksi yang akurat.
3. **Temuan Evaluasi Kualitas (*SQA Finding*) & Rekomendasi Perbaikan**  
   Melalui pengujian negatif, ditemukan ketidakkonsistenan kualitas validasi antarmuka antara modul **Registrasi** dan modul **Transfer Dana**:
   - Modul **Registrasi (`TC02 – TC06`)** dan **Login (`TC08`)** sudah memiliki validasi yang matang dengan pesan kesalahan yang jelas dan spesifik bagi pengguna.
   - Sebaliknya, modul **Transfer Dana (`TC12`)** belum memiliki validasi *input* kosong di sisi klien (*client-side validation*), sehingga pengiriman nominal kosong langsung membebani endpoint backend dan hanya memunculkan pesan *internal error* umum (`#showError`). Sebagai rekomendasi peningkatan kualitas perangkat lunak, formulir *Transfer Funds* sebaiknya ditambahkan validasi wajib isi (`required` / validasi angka positif `> 0`) sebelum request dikirim ke server.

