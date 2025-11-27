# 📦 Stock Management Web App

Aplikasi manajemen stok barang berbasis web yang modern dan responsif. Aplikasi ini memudahkan pemilik toko atau gudang untuk memantau jumlah stok, menambah produk baru dengan gambar, dan menghapus produk yang tidak diperlukan.

## 📸 Preview Dashboard


## 🛠️ Tech Stack

Project ini dibangun menggunakan teknologi Full Stack berikut:

* **Frontend:** React.js + Vite ⚡
* **Styling:** CSS3 Custom & Lucide React Icons
* **Backend:** PHP Native (REST API)
* **Database:** MySQL
* **Version Control:** Git & GitHub

## ✨ Fitur Utama

* **Real-time Stock Monitoring:** Melihat total produk, stok menipis (Low Stock), dan stok habis (Out of Stock).
* **CRUD Produk:**
    * **Create:** Tambah produk baru lengkap dengan Upload Gambar, Kategori, Harga (Format Rupiah), dan Deskripsi.
    * **Read:** Menampilkan daftar produk dengan kartu (card) yang interaktif.
    * **Delete:** Hapus produk dari database secara permanen.
* **Search Filter:** Pencarian produk instan berdasarkan nama.
* **Visual Indicators:** Badge warna untuk status stok (Hijau = Aman, Merah = Habis).

---

## 🚀 Cara Menjalankan (Installation Guide)

Karena project ini memisahkan Frontend (React) dan Backend (PHP), ikuti langkah berikut agar aplikasi berjalan lancar.

### Langkah 1: Setup Backend & Database

1.  Pastikan kamu sudah menginstall **XAMPP** dan menyalakan **Apache** & **MySQL**.
2.  Buka repository ini di file explorer, masuk ke folder `backend`.
3.  Kamu akan melihat folder bernama **`api-stock`**.
4.  **Copy** folder `api-stock` tersebut.
5.  **Paste** ke dalam folder `htdocs` di instalasi XAMPP kamu (Biasanya: `C:/xampp/htdocs/`).
    * *Hasil akhir harusnya: `C:/xampp/htdocs/api-stock`*.
6.  Buka browser, akses `http://localhost/phpmyadmin`.
7.  Buat database baru dengan nama: **`stock_management_db`**.
8.  Klik tab **Import**, lalu pilih file `stock_management_db.sql` yang ada di dalam folder `backend` repository ini.

### Langkah 2: Setup Frontend

1.  Buka terminal (Command Prompt / VS Code) di folder utama project ini.
2.  Install semua dependency (library) yang dibutuhkan:
    ```bash
    npm install
    ```
3.  Jalankan aplikasi React:
    ```bash
    npm run dev
    ```
4.  Buka link localhost yang muncul di terminal (biasanya `http://localhost:5173`).
