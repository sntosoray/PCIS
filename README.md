# PCIS — PLN Customer Information System (Prototipe)

Prototipe statis PCIS untuk GitHub Pages.

## Fitur
- Membaca file Excel lokal pada browser (sheet `Monitoring_DIL_Detail`)
- Ringkasan jumlah pelanggan, status aktif, IDPEL valid, dan koordinat terbaca
- Pencarian IDPEL, nama, alamat, dan nomor kWh meter
- Filter tarif, daya, dan kecamatan
- Detail pelanggan dan tautan koordinat ke Google Maps
- Ekspor hasil pencarian ke CSV

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `pcis-prototype`.
2. Pilih **Public** jika menggunakan GitHub Pages gratis pada repository personal.
3. Upload `index.html` ke root repository (jangan di dalam subfolder).
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
7. Tunggu proses deployment selesai. URL situs akan muncul di halaman Pages.

## Keamanan dan batasan
- Ini adalah prototipe frontend statis. Tidak ada backend, autentikasi, database PostgreSQL, role management, atau sinkronisasi antarperangkat.
- File Excel yang dipilih dibaca di browser pengguna; aplikasi tidak mengunggah file Excel ke GitHub atau server aplikasi.
- Library SheetJS dimuat dari CDN `cdn.jsdelivr.net`, sehingga browser memerlukan koneksi internet.
- Jangan memasukkan file Excel pelanggan aktual ke repository GitHub. Jangan gunakan data pelanggan aktual pada perangkat atau layanan publik tanpa persetujuan dan pengamanan resmi.
- GitHub Pages pada paket gratis umumnya menyajikan situs dari repository publik. Anggap kode HTML dapat dilihat siapa pun. Data pelanggan tidak boleh ditanamkan ke dalam `index.html`.
- Untuk pemakaian operasional, lanjutkan ke backend terautentikasi, database terkelola, kontrol akses, audit log, dan kebijakan keamanan PLN.

## Menjalankan secara lokal
Buka `index.html` di browser modern. Pilih file Excel melalui kontrol impor pada halaman.
