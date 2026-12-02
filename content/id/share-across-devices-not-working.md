---
title: Bagikan di Semua Perangkat Durasi Layar tidak berfungsi?
description: Bagikan di Semua Perangkat memerlukan Akun Apple yang sama dan opsi aktif di setiap perangkat. Periksa keduanya sebelum menangani sinkronisasi lambat.
question: Mengapa Bagikan di Semua Perangkat untuk Durasi Layar tidak berfungsi?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Periksa dua hal dahulu: Akun Apple yang sama dan opsi aktif di setiap perangkat.** Bagikan di Semua Perangkat hanya menggabungkan perangkat yang masuk dengan Akun Apple yang sama. Menurut Apple, opsi ini harus diaktifkan terpisah pada setiap perangkat yang ingin disertakan. Jika keduanya benar, masalahnya biasanya waktu: penggunaan disinkronkan melalui iCloud dan bisa terlambat berjam-jam, terutama jika perangkat tidur, tidak terhubung internet, atau dalam Mode Daya Rendah.

## Menyiapkan Bagikan di Semua Perangkat dengan benar

1. Di iPhone, buka **Pengaturan**, lalu ketuk nama Anda di atas. Catat email Akun Apple.
2. Di Mac, buka **Pengaturan Sistem**, lalu klik nama Anda di atas bar samping. Pastikan Akun Apple sama.
3. Di iPhone, buka **Pengaturan** > **Durasi Layar** > **Kelola Durasi Layar**, lalu aktifkan **Bagikan di Semua Perangkat** (di iOS 26 dan versi sebelumnya: gulir ke bawah di **Pengaturan** > **Durasi Layar**).
4. Di Mac, buka **Pengaturan Sistem** > **Durasi Layar**, gulir ke bawah, lalu aktifkan **Bagikan di Semua Perangkat**.
5. Pastikan **Aktivitas App & Situs Web** aktif pada kedua perangkat.
6. Hubungkan keduanya ke Wi-Fi, buka kuncinya, lalu biarkan beberapa saat.
7. Di Mac, buka **Aktivitas App & Situs Web** dan periksa apakah iPhone muncul di menu pop-up **Perangkat**.

Ulangi langkah 3 dan 5 di setiap iPad yang ingin disertakan.

## Masalah yang sering terjadi

### Akun Apple berbeda

Ketidaksesuaian paling umum: Mac masuk dengan satu akun, misalnya akun lama, kantor, atau anggota keluarga, sedangkan iPhone memakai akun lain. Durasi Layar tidak bisa menggabungkannya. Perangkat anak berbeda kasusnya: perangkat itu muncul untuk orang tua melalui Keluarga Berbagi, bukan Bagikan di Semua Perangkat.

### Opsi hanya aktif di satu perangkat

Mengaktifkannya di iPhone tidak otomatis mengaktifkannya di Mac. Panduan Apple jelas menyebutkan bahwa setiap perangkat memerlukannya.

### Sinkronisasi terlambat

Tidak ada jadwal sinkronisasi tetap. Mac mungkin menampilkan penggunaan iPhone dari beberapa jam sebelumnya, atau total kemarin baru muncul hari ini. Jika iPhone ada di menu pop-up **Perangkat** tetapi angkanya lama, tunggu sebelum mengubah apa pun. Perangkat yang terkunci, tidur, atau dalam Mode Daya Rendah cenderung tersinkron lebih lambat; poin terakhir berasal dari laporan komunitas, bukan dokumentasi Apple.

### Versi perangkat lunak terpaut jauh

Versi iOS dan macOS yang sangat berbeda bisa berperilaku tidak konsisten. Memperbarui keduanya ke versi terkini adalah perbaikan paling sederhana.

### Masalah iCloud

Jika iCloud bermasalah di perangkat, misalnya ada permintaan masuk yang tertunda atau pembaruan syarat yang harus disetujui di Pengaturan, sinkronisasi Durasi Layar juga bisa terhenti. Periksa peringatan di bawah nama Anda dalam Pengaturan dan Pengaturan Sistem.

## Jika tetap tidak tersinkron

Langkah-langkah berikut sering disarankan di forum komunitas Apple, bukan petunjuk resmi Apple:

- Matikan **Bagikan di Semua Perangkat** di keduanya, mulai ulang, lalu aktifkan kembali.
- Keluar dari Akun Apple di Mac, lalu masuk lagi. Ini bisa mereset Durasi Layar di Mac.
- Sebagai langkah terakhir, matikan lalu aktifkan Aktivitas App & Situs Web. Ini menghapus riwayat perangkat itu, jadi simpan tangkapan layar dahulu.

Ingat bahwa data tersinkron mengikuti rentang sekitar empat minggu Apple. Bagikan di Semua Perangkat bukan arsip jangka panjang; lihat [riwayat Durasi Layar Mac](/mac-screen-time-history/).

## Kapan Screen Time History membantu?

[Screen Time History](/) mengandalkan Bagikan di Semua Perangkat untuk menyertakan iPhone: app membaca penggunaan iPhone yang sudah tersinkron ke Mac, jadi sinkronisasi harus berfungsi dahulu. Setelah itu, app menyimpan setiap hari yang tersinkron sejak dipasang, dengan iPhone dan Mac berdampingan, alih-alih kehilangan data setelah sekitar empat minggu.
