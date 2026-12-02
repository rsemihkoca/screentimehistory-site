---
title: Cara eksport data Masa Skrin daripada iPhone
description: iPhone tiada pilihan eksport Masa Skrin. Ambil tangkap layar, catat sendiri atau segerakkan ke Mac melalui Kongsi Merentas Peranti untuk dieksport.
question: Bagaimanakah saya mengeksport data Masa Skrin daripada iPhone?
updated: 2026-12-01
related: export-screen-time-data-mac, screen-time-csv-export, share-across-devices-not-working, keep-screen-time-history-forever, knowledgec-db-screen-time
faq: true
---
**Tiada pilihan eksport pada iPhone.** Masa Skrin Apple pada iOS tidak mempunyai butang eksport, kongsi atau muat turun, dan app tidak boleh membaca data mentahnya pada telefon. Ada dua cara yang praktikal: salin laporan sendiri (tangkap layar atau catatan), atau aktifkan **Kongsi Merentas Peranti** supaya penggunaan iPhone disegerakkan ke Mac, kemudian keluarkan datanya pada Mac. Kedua-dua cara hanya memberi data kira-kira empat minggu terakhir kerana itu sahaja yang Apple simpan.

## Cara 1: salin laporan sendiri

1. Buka **Seting > Masa Skrin** dan ketik **Purata Harian** (pada iOS 26 dan lebih lama: **Lihat Aktiviti App & Tapak Web**).
2. Ketik **Minggu** (atau **Hari** untuk hari tertentu).
3. Ambil tangkap layar carta bersama jumlah dan purata harian.
4. Tatal dan ambil tangkap layar **Paling Kerap Digunakan**, **Skrin Aktif**, **First Used after Pickup** dan **Pemberitahuan** mengikut keperluan. Ketik **Show More** di bawah Paling Kerap Digunakan terlebih dahulu untuk melihat senarai app penuh.
5. Leret ke minggu-minggu terdahulu dan ulang untuk setiap minggu yang anda mahu.
6. Jika anda memerlukan angka dalam hamparan, taipkannya berdasarkan tangkap layar. Teks Langsung membolehkan anda memilih dan menyalin teks dalam tangkap layar, jadi proses ini lebih cepat.

Cara ini berfungsi pada mana-mana iPhone, tidak memerlukan komputer, dan tangkap layar boleh dikongsi terus daripada Foto. Namun, ia mengambil masa jika anda mahukan butiran setiap app untuk banyak hari.

## Cara 2: segerakkan ke Mac dan eksport di situ

Jika anda mempunyai Mac yang didaftar masuk dengan Akaun Apple yang sama, Masa Skrin iPhone boleh muncul padanya:

1. Pada iPhone, buka **Seting > Masa Skrin > Urus Masa Skrin** dan aktifkan **Kongsi Merentas Peranti** (pada iOS 26 dan lebih lama, pilihan ini terus berada dalam **Seting > Masa Skrin**).
2. Pada Mac, buka **menu Apple > Seting Sistem > Masa Skrin** dan aktifkan **Kongsi Merentas Peranti** di bahagian bawah anak tetingkap.
3. Beri masa untuk penyegerakan, kemudian pada Mac buka **Aktiviti App & Tapak Web** dan pilih iPhone anda daripada menu timbul **Peranti**.

Apabila data iPhone sudah ada pada Mac, anda mempunyai lebih banyak pilihan: baca pangkalan data sistem dengan `sqlite3`, atau gunakan app Mac yang membaca data Masa Skrin. Lihat [eksport data Masa Skrin pada Mac](/export-screen-time-data-mac/) dan panduan langkah demi langkah [eksport CSV Masa Skrin](/screen-time-csv-export/).

Jika iPhone tidak pernah muncul dalam menu Peranti, lihat [Kongsi Merentas Peranti tidak berfungsi](/share-across-devices-not-working/).

## Cara yang tidak berkesan

- **Sandaran iPhone.** Sandaran Finder atau iCloud bukan eksport Masa Skrin yang boleh dibaca, dan memulihkannya tidak mengembalikan laporan lama.
- **App daripada App Store.** API Masa Skrin Apple membolehkan app menetapkan had dan menunjukkan sebahagian penggunaan pada skrinnya sendiri, tetapi tidak memberikan sejarah penggunaan mentah kepada app untuk dieksport.

## Soalan lazim

### Bolehkah saya mengeksport Masa Skrin ke fail CSV daripada iPhone?

Tidak. Masa Skrin iOS tidak menyediakan eksport CSV atau sebarang fail lain. Cara paling hampir pada telefon ialah menaip angka daripada tangkap layar ke dalam hamparan.

### Sejauh mana data lama boleh dieksport?

Hanya sejauh yang masih dipaparkan oleh Masa Skrin, iaitu kira-kira empat minggu. Hari yang lebih lama sudah dipadamkan dan tiada cara untuk mengeksportnya.

### Adakah saya memerlukan Mac?

Hanya untuk cara kedua. Tangkap layar dan catatan manual boleh dibuat dengan iPhone sahaja.

### Adakah data iPhone anak saya akan disegerakkan ke Mac saya?

Ia tidak boleh diharapkan. Kongsi Merentas Peranti menyegerakkan peranti yang didaftar masuk dengan Akaun Apple yang sama, sedangkan anak menggunakan akaun sendiri. Perkongsian Keluarga membolehkan anda melihat laporan anak, tetapi untuk menyimpan angkanya, tangkap layar laporan itu ialah cara yang boleh diharapkan.

## Bagaimana Screen Time History membantu

[Screen Time History](/) ialah app Mac, jadi ia menggunakan cara kedua: dengan Kongsi Merentas Peranti diaktifkan, ia membaca data Masa Skrin iPhone yang disegerakkan ke Mac, menyimpan setiap hari sejak pemasangan dan boleh mengeksport masa harian setiap app untuk seluruh sejarah. App iPhone akan hadir tidak lama lagi di App Store. Ia tidak boleh mengeksport hari yang Apple padamkan sebelum app dipasang.
