---
title: Bolehkah Masa Skrin dieksport ke CSV?
description: Masa Skrin Apple tiada eksport CSV. Pada Mac, gunakan sqlite3 untuk membaca knowledgeC.db; pada iPhone, salin angka daripada tangkap layar ke hamparan.
question: Bagaimanakah saya mengeksport data Masa Skrin ke fail CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Bukan daripada Masa Skrin Apple; ia tidak menyediakan eksport CSV atau format lain.** Pada Mac, anda boleh membuat CSV sendiri dengan menjalankan pertanyaan pada pangkalan data sistem `knowledgeC.db` menggunakan alat terbina dalam `sqlite3`, selepas memberi Terminal Akses Cakera Penuh. Datanya hanya meliputi kira-kira empat minggu terakhir, dan angkanya mungkin tidak sepadan tepat dengan laporan Apple. Tanpa Mac, satu-satunya cara ialah menaip angka daripada tangkap layar ke dalam hamparan.

## Membuat CSV daripada knowledgeC.db pada Mac

1. Buka **menu Apple > Seting Sistem > Privasi & Keselamatan > Akses Cakera Penuh**, aktifkannya untuk **Terminal** (gunakan butang **+** untuk menambahkannya jika tiada dalam senarai), kemudian keluar dan buka semula Terminal.
2. Sediakan folder kerja: `mkdir -p ~/Desktop/screentime-copy`
3. Salin pangkalan data dan fail iringannya supaya anda tidak menyentuh fail asal yang sedang digunakan: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Semak bahawa salinan boleh dibuka: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` sepatutnya menyenaraikan jadual termasuk `ZOBJECT` dan `ZSOURCE`.
5. Jalankan pertanyaan di bawah dengan output CSV dan hantarkan hasilnya ke fail pada Desktop.
6. Buka `screen-time.csv` dalam Numbers atau Excel.
7. Nyahaktifkan semula Akses Cakera Penuh untuk Terminal jika tidak diperlukan lagi.

Pertanyaan ini menjumlahkan penggunaan mengikut hari dan app. Cap masa dalam pangkalan data ini menggunakan masa mutlak Mac, iaitu saat sejak 1 Januari 2001, jadi menambah 978307200 menukarkannya kepada masa Unix biasa:

```
sqlite3 -header -csv ~/Desktop/screentime-copy/knowledgeC.db "
SELECT
  date(o.ZSTARTDATE + 978307200, 'unixepoch', 'localtime') AS day,
  o.ZVALUESTRING AS app,
  ROUND(SUM(o.ZENDDATE - o.ZSTARTDATE) / 60.0, 1) AS minutes,
  s.ZDEVICEID AS device
FROM ZOBJECT o
LEFT JOIN ZSOURCE s ON o.ZSOURCE = s.Z_PK
WHERE o.ZSTREAMNAME = '/app/usage'
GROUP BY day, app, device
ORDER BY day, minutes DESC;
" > ~/Desktop/screen-time.csv
```

`app` ialah pengecam berkas, seperti `com.apple.Safari`. `device` mengasingkan baris daripada peranti berlainan apabila data peranti lain turut disertakan. Masa tapak web berada dalam strim berasingan, `/app/webUsage`, yang boleh ditanya dengan cara yang sama.

## Fahami hasilnya dengan teliti

- **Tempohnya pendek.** Pangkalan data dibersihkan mengikut jadual yang hampir sama seperti laporan, jadi anda akan mendapat kira-kira empat minggu. Jalankan semula secara tetap dan simpan setiap CSV jika mahu sejarah yang lebih panjang.
- **Ia mungkin tidak sepadan dengan Masa Skrin.** Sejak macOS 13, Apple turut merekodkan banyak data penggunaan dalam stor baharu bernama Biome (`~/Library/Biome`), yang formatnya tidak didokumentasikan. Bergantung pada versi macOS, sesetengah penggunaan mungkin tiada dalam `knowledgeC.db`, dan sesi bertindih atau sangat singkat dikira secara berbeza daripada laporan Apple.
- **Ia boleh berhenti berfungsi.** Apple tidak mendokumentasikan jadual ini, dan kemas kini boleh menamakan semula atau mengosongkannya. Jika pertanyaan tidak menghasilkan apa-apa, semak `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` untuk melihat strim yang disimpan oleh versi anda.
- **“Operation not permitted”** bermakna Terminal belum mempunyai Akses Cakera Penuh, atau anda belum memulakan semula Terminal selepas memberikannya.

Maklumat lanjut tentang fail ini ada dalam [knowledgeC.db dan Masa Skrin](/knowledgec-db-screen-time/).

## Tanpa Mac: tangkap layar dan catatan manual

Pada iPhone, tiada fail yang boleh anda jalankan pertanyaan padanya. Sebaliknya:

- Buka **Seting > Masa Skrin > Purata Harian** (pada iOS 26 dan lebih lama: **Lihat Aktiviti App & Tapak Web**), kemudian ambil tangkap layar setiap paparan **Minggu** atau **Hari** serta senarai **Paling Kerap Digunakan**.
- Sediakan hamparan dengan lajur tarikh, app dan minit, kemudian taip nilainya. Teks Langsung membolehkan anda menyalin angka terus daripada tangkap layar.
- Simpan fail sebagai CSV daripada Numbers (**Fail > Eksport Ke > CSV**) atau Google Sheets.

Ini agak memenatkan untuk data harian setiap app, tetapi munasabah untuk jumlah mingguan. Anda juga boleh mengaktifkan **Kongsi Merentas Peranti** supaya penggunaan iPhone sampai ke Mac, kemudian menggunakan cara di atas. Lihat [mengeksport daripada iPhone](/export-screen-time-data-iphone/).

## Bagaimana Screen Time History membantu

[Screen Time History](/) ialah app Mac yang membaca data Masa Skrin yang sama dengan Akses Cakera Penuh, jadi anda tidak memerlukan Terminal atau SQL. Ia menyimpan setiap hari sejak dipasang, termasuk iPhone apabila Kongsi Merentas Peranti diaktifkan, dan mengeksport masa harian setiap app untuk seluruh sejarah. Ia tidak boleh mengeksport hari yang Apple buang sebelum pemasangan.
