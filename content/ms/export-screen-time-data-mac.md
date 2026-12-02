---
title: Cara eksport data Masa Skrin pada Mac
description: Masa Skrin Mac tiada butang eksport. Salin laporan sendiri, baca pangkalan data dengan sqlite3 selepas memberi Akses Cakera Penuh, atau gunakan app.
question: Bagaimanakah saya mengeksport data Masa Skrin pada Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Seting Sistem tidak boleh mengeksport Masa Skrin.** Tiada pilihan eksport, kongsi atau simpan dalam anak tetingkap Masa Skrin pada Mac. Untuk mendapatkan datanya, anda boleh menyalin laporan sendiri, membaca pangkalan data asas dengan Terminal, atau menggunakan app yang membaca data Masa Skrin. Semua cara ini hanya mencapai data yang masih disimpan Apple, iaitu kira-kira empat minggu terakhir.

## Pilihan 1: salin laporan daripada Seting Sistem

1. Pilih **menu Apple > Seting Sistem** dan klik **Masa Skrin** dalam bar sisi.
2. Klik **Aktiviti App & Tapak Web**.
3. Pilih peranti atau **Semua Peranti** daripada menu timbul **Peranti**.
4. Gunakan menu timbul tarikh untuk bertukar antara hari dan minggu, serta butang anak panah untuk bergerak ke belakang.
5. Gunakan menu timbul **Tunjukkan** di bawah carta untuk menyenaraikan app atau kategori.
6. Ambil tangkap layar (**Shift-Command-4**, kemudian seret merentasi tetingkap) atau taip angka ke dalam hamparan.

Anak tetingkap **Pemberitahuan** dan **Skrin Aktif** dalam Masa Skrin boleh disalin dengan cara yang sama. Halaman Apple [Lihat Aktiviti App & Tapak Web dalam Masa Skrin pada Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) menerangkan setiap kawalan.

Cara ini sesuai untuk beberapa jumlah mingguan. Untuk angka setiap app merentasi banyak hari, ia mengambil masa.

## Pilihan 2: baca sendiri pangkalan data (lanjutan)

macOS merekodkan penggunaan app dalam pangkalan data sistem, antaranya yang paling dikenali ialah `knowledgeC.db` di `~/Library/Application Support/Knowledge/knowledgeC.db`. Ia ialah fail SQLite, dan macOS menyertakan alat baris perintah `sqlite3`, jadi anda boleh menjalankan pertanyaan dan menyimpan hasilnya.

Ringkasan langkah:

- Beri Terminal Akses Cakera Penuh dalam **Seting Sistem > Privasi & Keselamatan > Akses Cakera Penuh**. Tanpanya, macOS menyekat Terminal daripada membaca fail itu.
- Salin pangkalan data (serta fail bersebelahan yang namanya berakhir dengan `-wal` dan `-shm`) ke folder sendiri. Gunakan salinan sahaja.
- Jalankan pertanyaan yang menjumlahkan penggunaan setiap app bagi setiap hari dan menukar cap masa, yang mengira saat sejak 1 Januari 2001.

Perintah penuh berserta contoh pertanyaan ada dalam [eksport CSV Masa Skrin](/screen-time-csv-export/). Maksud jadual diterangkan dalam [knowledgeC.db dan Masa Skrin](/knowledgec-db-screen-time/).

Fahami hadnya sebelum bermula. Apple tidak mendokumentasikan pangkalan data ini. Sejak macOS 13, banyak data penggunaan turut direkodkan dalam stor baharu bernama Biome (di `~/Library/Biome`), jadi `knowledgeC.db` mungkin tidak mengandungi semua yang dipaparkan dalam laporan Masa Skrin, dan jumlah anda mungkin tidak sepadan tepat dengan Apple. Formatnya boleh berubah dengan mana-mana kemas kini macOS, dan rekodnya meliputi tempoh pendek yang sama seperti laporan.

## Pilihan 3: app yang membaca data Masa Skrin

App dengan Akses Cakera Penuh boleh membaca data untuk anda, menyimpan setiap hari dan mengeksportnya kemudian. Akses Cakera Penuh diperlukan kerana itulah satu-satunya cara macOS membenarkan mana-mana app membaca data Masa Skrin.

## Menyertakan iPhone anda

Mac hanya mempunyai penggunaan iPhone jika **Kongsi Merentas Peranti** diaktifkan pada kedua-dua iPhone (**Seting > Masa Skrin**) dan Mac (**Seting Sistem > Masa Skrin**), dengan Akaun Apple yang sama. Selepas itu, iPhone muncul dalam menu timbul **Peranti** dan penggunaannya tersedia pada Mac. Lihat [mengeksport daripada iPhone](/export-screen-time-data-iphone/).

## Soalan lazim

### Adakah selamat untuk memberi Terminal Akses Cakera Penuh?

Ia membolehkan apa-apa yang anda jalankan dalam Terminal membaca fail terlindung. Jadi, berikannya hanya apabila diperlukan dan nyahaktifkan selepas selesai dalam **Privasi & Keselamatan > Akses Cakera Penuh**. Menjalankan pertanyaan pada salinan pangkalan data tidak mengubah data Masa Skrin anda.

### Mengapa saya tidak boleh mengeksport data yang lebih lama?

Kerana data itu sudah tiada. Apple membuang data Masa Skrin selepas kira-kira empat minggu, daripada laporan dan juga rekod asasnya.

### Bolehkah saya mengeksport Masa Skrin untuk satu app sahaja?

Ya. Jika menggunakan pangkalan data, anda boleh menapis pertanyaan mengikut pengecam berkas app. Dalam Seting Sistem, pilih app dalam menu timbul **Tunjukkan** dan salin angkanya.

## Bagaimana Screen Time History membantu

[Screen Time History](/) ialah app Mac untuk macOS 14 atau lebih baharu yang membaca data Masa Skrin dengan Akses Cakera Penuh, menyimpan setiap hari sejak pemasangan (termasuk iPhone apabila Kongsi Merentas Peranti diaktifkan), dan mengeksport masa harian setiap app untuk seluruh sejarah. Ia tidak boleh mengeksport hari yang Apple padamkan sebelum anda memasangnya.
