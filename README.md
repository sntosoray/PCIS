# PCIS — PLN Customer Information System (PWA Prototype)

Paket GitHub Pages ini menambahkan kemampuan PWA pada prototipe PCIS: web app manifest, ikon 192/512 px, service worker, cache app shell, dan tombol instalasi pada browser yang mendukung.

## Deploy / memperbarui repository GitHub
1. Ekstrak ZIP ini.
2. Unggah **seluruh isi folder** ke root repository GitHub Pages (bukan folder induknya). Pastikan `index.html`, `manifest.webmanifest`, `service-worker.js`, dan folder `icons/` berada sejajar di root.
3. Commit perubahan ke branch yang dipakai GitHub Pages (`main` biasanya).
4. Buka URL GitHub Pages melalui HTTPS. Tunggu deployment selesai, lalu muat ulang halaman.
5. Pada Android/Chrome: pilih tombol **Install** yang muncul, atau menu browser → **Install app / Add to Home screen**.
6. Pada iPhone/iPad: buka situs di Safari → tombol Share → **Add to Home Screen**.

## Fitur PWA
- Dapat dipasang sebagai aplikasi pada browser/perangkat yang mendukung.
- Dibuka dalam mode standalone.
- App shell dan aset inti dicache agar halaman dasar dapat dibuka kembali saat offline setelah kunjungan online pertama.
- File SheetJS dari CDN dicache setelah berhasil dimuat saat online; untuk pertama kali, buka PCIS dengan internet.

## Penting: batasan dan keamanan
- Ini tetap prototipe frontend statis, belum terhubung ke backend Google Drive PCIS, belum memiliki autentikasi, role, audit log, atau sinkronisasi data antarperangkat.
- PWA/offline cache **bukan** tempat penyimpanan master data pelanggan. File Excel yang dipilih tetap diproses di browser perangkat.
- Mode offline tidak menjamin semua fitur bekerja; khususnya pemuatan library dari CDN harus sudah berhasil dicache sebelumnya.
- Jangan unggah Excel pelanggan aktual, token, atau kredensial PLN ke repository GitHub. Gunakan hanya lingkungan dan data yang telah disetujui PLN.
- Setelah mengubah file yang dicache, naikkan versi `CACHE_NAME` di `service-worker.js` (misalnya `pcis-pwa-v2`) agar perangkat mengambil aset terbaru.

## Pemeriksaan
- Pastikan `https://<username>.github.io/<nama-repo>/manifest.webmanifest` dapat dibuka.
- Pastikan `https://<username>.github.io/<nama-repo>/service-worker.js` dapat dibuka.
- Di Chrome desktop: DevTools → Application → Manifest dan Service Workers.
