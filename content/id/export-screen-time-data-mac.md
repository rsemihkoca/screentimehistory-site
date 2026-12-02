---
title: Cara ekspor data Screen Time di Mac
description: Durasi Layar Mac tidak punya tombol ekspor. Salin laporan manual, baca database dengan sqlite3 dan Akses Disk Penuh, atau gunakan app khusus.
question: Bagaimana cara mengekspor data Durasi Layar di Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Pengaturan Sistem tidak bisa mengekspor Durasi Layar.** Tidak ada opsi ekspor, bagikan, atau simpan dalam panel Durasi Layar Mac. Untuk mengambil datanya, Anda bisa menyalin laporan manual, membaca database sumbernya melalui Terminal, atau menggunakan app yang membaca data Durasi Layar. Semuanya hanya bisa menjangkau data yang masih disimpan Apple, kira-kira empat minggu terakhir.

## Opsi 1: salin laporan dari Pengaturan Sistem

1. Pilih **menu Apple > Pengaturan Sistem**, lalu klik **Durasi Layar** di bar samping.
2. Klik **Aktivitas App & Situs Web**.
3. Pilih perangkat, atau **Semua Perangkat**, dari menu pop-up **Perangkat**.
4. Gunakan menu pop-up tanggal untuk beralih antara hari dan minggu, serta tombol panah untuk mundur.
5. Gunakan menu pop-up **Tampilkan** di bawah grafik untuk menampilkan app atau kategori.
6. Ambil tangkapan layar (**Shift-Command-4**, lalu seret melintasi jendela) atau ketikkan angkanya ke lembar kerja.

Panel **Notifikasi** dan **Layar Bangun** dalam Durasi Layar bisa disalin dengan cara yang sama. Halaman Apple [Melihat Aktivitas App & Situs Web di Durasi Layar di Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) menjelaskan setiap kontrolnya.

Cara ini cukup untuk beberapa total mingguan. Untuk angka per app selama banyak hari, prosesnya menjadi lambat.

## Opsi 2: baca database sendiri (tingkat lanjut)

macOS mencatat penggunaan app dalam database sistem, yang paling dikenal adalah `knowledgeC.db` di `~/Library/Application Support/Knowledge/knowledgeC.db`. Formatnya SQLite, dan macOS menyertakan alat baris perintah `sqlite3`, sehingga Anda bisa menjalankan kueri dan menyimpan hasilnya.

Garis besarnya:

- Berikan Akses Disk Penuh kepada Terminal di **Pengaturan Sistem > Privasi & Keamanan > Akses Disk Penuh**. Tanpanya, macOS memblokir pembacaan berkas tersebut oleh Terminal.
- Salin database beserta berkas di sebelahnya yang berakhiran `-wal` dan `-shm` ke folder sendiri. Gunakan salinannya saja.
- Jalankan kueri untuk menjumlahkan penggunaan per app per hari dan konversikan cap waktunya, yang menghitung detik sejak 1 Januari 2001.

Perintah lengkap beserta contoh kueri tersedia di [ekspor Durasi Layar ke CSV](/screen-time-csv-export/). Arti tabel dijelaskan di [knowledgeC.db dan Durasi Layar](/knowledgec-db-screen-time/).

Pahami batasannya sebelum mulai. Apple tidak mendokumentasikan database ini. Sejak macOS 13, banyak data penggunaan juga dicatat di penyimpanan baru bernama Biome, di `~/Library/Biome`. Jadi, `knowledgeC.db` mungkin tidak memuat semua data dalam laporan Durasi Layar, dan total Anda bisa berbeda dari laporan Apple. Formatnya bisa berubah saat macOS diperbarui, dan catatannya hanya mencakup rentang singkat yang sama dengan laporan.

## Opsi 3: app yang membaca data Durasi Layar

App dengan Akses Disk Penuh dapat membaca data untuk Anda, menyimpan setiap hari, dan mengekspornya nanti. Akses Disk Penuh diperlukan karena itulah satu-satunya cara yang diizinkan macOS agar app bisa membaca data Durasi Layar.

## Menyertakan iPhone

Data penggunaan iPhone hanya tersedia di Mac jika **Bagikan di Semua Perangkat** aktif di iPhone (**Pengaturan > Durasi Layar**) dan Mac (**Pengaturan Sistem > Durasi Layar**), dengan Akun Apple yang sama. iPhone lalu muncul di menu pop-up **Perangkat** dan datanya tersedia di Mac. Lihat [ekspor dari iPhone](/export-screen-time-data-iphone/).

## Pertanyaan umum

### Amankah memberi Terminal Akses Disk Penuh?

Izin ini memungkinkan apa pun yang Anda jalankan di Terminal membaca berkas terlindungi. Berikan hanya saat diperlukan, lalu matikan di **Privasi & Keamanan > Akses Disk Penuh**. Menjalankan kueri pada salinan database tidak mengubah data Durasi Layar Anda.

### Mengapa data yang lebih lama tidak bisa diekspor?

Karena datanya sudah tidak ada. Apple menghapus data Durasi Layar setelah sekitar empat minggu, baik dari laporan maupun dari catatan sumbernya.

### Bisakah saya mengekspor Durasi Layar untuk satu app saja?

Bisa. Jika menggunakan database, Anda dapat memfilter kueri berdasarkan pengenal bundel app. Di Pengaturan Sistem, pilih app pada menu pop-up **Tampilkan**, lalu salin angkanya.

## Kapan Screen Time History membantu?

[Screen Time History](/) adalah app Mac untuk macOS 14 atau lebih baru yang membaca data Durasi Layar dengan Akses Disk Penuh, menyimpan setiap hari sejak dipasang (termasuk iPhone saat Bagikan di Semua Perangkat aktif), dan mengekspor durasi harian per app untuk seluruh riwayat. App ini tidak bisa mengekspor hari yang sudah dihapus Apple sebelum pemasangan.
