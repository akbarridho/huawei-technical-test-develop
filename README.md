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
  http://localhost:3000

- Cara Pengujian:
  Endpoint API di bawah ini dapat diuji dan dicoba langsung menggunakan aplikasi **Postman**, **Insomnia**, atau alat pengujian API sejenisnya.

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

- Informasi Penyimpanan:
  File CSV hasil dari proses *collect* (pengumpulan data) akan otomatis disimpan ke dalam folder `cron`.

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
  node home/cron/app.js
  ```

  #### Pilihan 2: Eksekusi Langsung (Manual / Tanpa Menunggu Jadwal)
  Menjalankan skrip secara instan saat itu juga untuk kebutuhan *testing* atau eksekusi manual:
  
  * **Menjalankan Pengumpul Data:**
    ```bash
    node home/cron/collect.js
    ```
  * **Menjalankan Pembersih Data:**
    ```bash
    node home/cron/cleaning.js
    ```

### 3. Database Query (Soal No. 3)

- Prasyarat:
  * Gunakan database **PostgreSQL**.
  * Anda bisa menggunakan *database client* seperti **pgAdmin**, **DBeaver**, atau melalui terminal via **psql**.

- Aturan Eksekusi:
  ⚠️ **PENTING:** Jangan jalankan seluruh isi file sekaligus. Jalankan blok query di bawah ini satu per satu secara berurutan agar data terproses dengan benar dan hasil setiap tugas terlihat jelas.

- Urutan Langkah:

  #### 1. Jalankan File `init.sql` (Pembuatan Tabel & Seeding)
  Buka file `init.sql`, lalu eksekusi query dengan urutan berikut:
  
  * **Langkah A: Buat Tabel** (Blok kueri pertama)
    ```sql
    CREATE TABLE employees (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50),
        position VARCHAR(50),
        join_date DATE,
        release_date DATE,
        year_of_experience NUMERIC,
        salary INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    ```
  * **Langkah B: Masukkan Data Awal** (Blok kueri kedua setelah tabel berhasil dibuat)
    ```sql
    INSERT INTO employees (name, position, join_date, release_date, year_of_experience, salary) VALUES 
    ('Jacky', 'Solution Architect', '2018-07-25', '2022-07-25', 8, 150),
    ('John', 'Assistan Manager', '2016-02-02', '2021-02-02', 12, 155),
    ('Alano', 'Manager', '2010-11-09', NULL, 14, 175),
    ('Aaron', 'Engineer', '2021-08-16', '2022-08-16', 1, 80),
    ('Allen', 'Engineer', '2024-06-06', NULL, 4, 75),
    ('Peter', 'Team Leader', '2020-01-09', NULL, 3, 85);
    ```

  #### 2. Jalankan File `queries.sql` (Solusi Tugas 1 - 5)
  Buka file `queries.sql`. Blok (sorot) dan eksekusi **satu per satu** query di bawah ini secara bergantian:

  * **Tugas 1: Tambah karyawan baru (Albert)**
    ```sql
    INSERT INTO employees (name, position, join_date, release_date, year_of_experience, salary)
    VALUES ('Albert', 'Engineer', '2024-01-24', NULL, 2.5, 50);
    ```
  * **Tugas 2: Update gaji posisi Engineer menjadi $85**
    ```sql
    UPDATE employees
    SET salary = 85
    WHERE position = 'Engineer';
    ```
  * **Tugas 3: Hitung total pengeluaran gaji pada tahun 2021**
    ```sql
    SELECT SUM(salary) AS total_salary_2021
    FROM employees
    WHERE join_date <= '2021-12-31' AND (release_date IS NULL OR release_date >= '2021-01-01');
    ```
  * **Tugas 4: Tampilkan 3 karyawan dengan pengalaman kerja terbanyak**
    ```sql
    SELECT name, year_of_experience
    FROM employees
    ORDER BY year_of_experience DESC
    LIMIT 3;
    ```
  * **Tugas 5: Subquery untuk karyawan posisi Engineer dengan pengalaman ≤ 3 tahun**
    ```sql
    SELECT *
    FROM (
        SELECT *
        FROM employees
        WHERE position = 'Engineer'
    ) AS subquery
    WHERE year_of_experience <= 3;
    ```
