# Technical Test Development

## Struktur Proyek

Proyek ini dibagi menjadi tiga bagian utama sesuai dengan instruksi soal:

- 1_backend_development (Express.js).
- 2_automation_testing (System Monitoring & Cron).
- 3_data_processing (SQL Scripts berdasarkan data tabel).

## Panduan Menjalankan Aplikasi

### 1. Backend Development (Soal No. 1)

- Cara Jalankan:
  ```bash
  cd 1_backend_development
  npm i
  npx nodemon app.js
  ```

- Akses Server:
  Buka browser dan kunjungi http://localhost:3000

- Dokumentasi API Endpoint:
  
  #### A. GET /formulir
  * **Deskripsi:** Mengambil semua data formulir yang tersedia.
  * **URL:** `http://localhost:3000/formulir`
  * **Contoh Response (Success - 200 OK):**
    ```json
    [
      {
        "id": 1,
        "nama": "John Doe",
        "email": "john_doe@gmail.com",
        "created_at": "2023-01-01T10:00:00Z"
      }
    ]
    ```
  
  #### B. POST /formulir
  * **Deskripsi:** Mengirimkan data formulir baru.
  * **URL:** `http://localhost:3000/formulir`
  * **Headers:** `Content-Type: application/json`
  * **Request Body (JSON Payload):**
    ```json
    {
      "nama": "String",
      "email": "String"
    }
    ```
  * **Contoh Response (Success - 201 Created):**
    ```json
    {
      "success": true,
      "message": "Successfully saved data!",
      "data": {
        "id": 2,
        "nama": "John Doe",
        "email": "john_doe@gmail.com",
        "created_at": "2026-07-02T16:48:00Z"
      }
    }
    ```

### 2. Automation Testing (Soal No. 2)

- Jadwal Cron:
  - Collector (Pengumpul Data): Berjalan pukul 08:00, 12:00, dan 15:00 WIB.
  - Cleanser (Pembersih Data): Berjalan pukul 00:00 WIB (Menghapus file > 30 hari).

- Cara Jalankan:
  Pastikan Anda sudah masuk ke folder proyek dan menginstal dependensi terlebih dahulu:
  ```bash
  cd 2_automation_testing
  npm i
  ```

  Anda dapat memilih **salah satu dari 2 metode** di bawah ini untuk mengeksekusi skrip:

  #### Pilihan 1: Berdasarkan Scheduler (Otomatis sesuai Jadwal Cron)
  Menjalankan aplikasi utama yang mengontrol seluruh jadwal *automation* otomatis.
  ```bash
  node home/app.js
  ```

  #### Pilihan 2: Eksekusi Langsung (Manual / Tanpa Menunggu Jadwal)
  Menjalankan skrip secara instan saat itu juga untuk kebutuhan *testing* atau eksekusi manual:
  
  * **Menjalankan Pengumpul Data:**
    ```bash
    node home/collect.js
    ```
  * **Menjalankan Pembersih Data:**
    ```bash
    node home/cleaning.js
    ```

### 3. Database Query (Soal No. 3)

- Urutan Eksekusi:
  1. Jalankan "init.sql" untuk create tabel dan seeding data.
  2. Jalankan "queries.sql" untuk melihat solusi tugas 1 sampai 5.