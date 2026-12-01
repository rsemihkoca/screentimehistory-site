---
title: Ekran Süresi CSV olarak dışa aktarılabilir mi?
description: Ekran Süresi'nde CSV dışa aktarma yok. Mac'te knowledgeC.db'den sqlite3 ile CSV oluşturabilirsiniz; iPhone'da ekran görüntüsü ve elle kayıt gerekir.
question: Ekran Süresi verilerini CSV dosyasına nasıl aktarırım?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Apple'ın Ekran Süresi'nden olmaz; ne CSV ne de başka bir dışa aktarma seçeneği var.** Mac'te, Terminal'e Tam Disk Erişimi verdikten sonra yerleşik `sqlite3` aracıyla `knowledgeC.db` sistem veritabanını sorgulayarak CSV'yi kendiniz oluşturabilirsiniz. Bu yalnızca son dört hafta kadarını kapsar ve rakamlar Apple'ın raporuyla birebir tutmayabilir. Mac yoksa tek yol, ekran görüntülerindeki rakamları bir tabloya elle girmektir.

## Mac'te knowledgeC.db'den CSV oluşturma

1. **Apple menüsü > Sistem Ayarları > Gizlilik ve Güvenlik > Tam Disk Erişimi**'ni açın, **Terminal** için açın (listede yoksa **+** düğmesiyle ekleyin), sonra Terminal'den çıkıp yeniden açın.
2. Bir çalışma klasörü oluşturun: `mkdir -p ~/Desktop/screentime-copy`
3. Canlı veritabanına hiç dokunmamak için veritabanını ve yanındaki dosyaları kopyalayın: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Kopyanın açıldığını kontrol edin: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` komutu `ZOBJECT` ve `ZSOURCE` dahil tabloları listelemeli.
5. Aşağıdaki sorguyu CSV çıktısıyla çalıştırıp sonucu Masaüstü'nüzde bir dosyaya yazdırın.
6. `screen-time.csv` dosyasını Numbers'da veya Excel'de açın.
7. Artık gerekmiyorsa Terminal'in Tam Disk Erişimi'ni tekrar kapatın.

Sorgu, uygulama kullanımını gün ve uygulama bazında toplar. Bu veritabanındaki zaman damgaları Mac mutlak zamanıdır, yani 1 Ocak 2001'den bu yana geçen saniyelerdir; 978307200 eklemek onları normal Unix zamanına çevirir:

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

`app`, `com.apple.Safari` gibi paket kimliğidir. Başka aygıtların verisi de varsa `device` sütunu farklı aygıtlardan gelen satırları ayırır. Web sitesi süresi ayrı bir akışta, `/app/webUsage` içinde durur; onu da aynı şekilde sorgulayabilirsiniz.

## Sonucu dikkatli okuyun

- **Pencere kısa.** Veritabanı, raporla hemen hemen aynı takvimde temizlenir; yani elinize yaklaşık dört hafta geçer. Daha uzun bir geçmiş istiyorsanız sorguyu düzenli olarak tekrar çalıştırın ve her CSV'yi saklayın.
- **Ekran Süresi'yle tutmayabilir.** macOS 13'ten bu yana Apple, kullanım verilerinin büyük kısmını Biome (`~/Library/Biome`) adlı, biçimi belgelenmemiş daha yeni bir depoya da kaydediyor. macOS sürümünüze göre `knowledgeC.db` bazı kullanımları içermeyebilir; çakışan veya çok kısa oturumlar da Apple'ın raporundakinden farklı sayılır.
- **Çalışmayı bırakabilir.** Apple bu tabloları belgelemiyor ve bir güncelleme onları yeniden adlandırabilir ya da boşaltabilir. Sorgu hiçbir şey döndürmezse sürümünüzün hangi akışları sakladığını görmek için `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` komutunu çalıştırın.
- **"Operation not permitted"** hatası, Terminal'in henüz Tam Disk Erişimi olmadığı ya da izni verdikten sonra Terminal'i yeniden başlatmadığınız anlamına gelir.

Dosya hakkında daha fazla bilgi [knowledgeC.db ve Ekran Süresi](/knowledgec-db-screen-time/) sayfasında.

## Mac yoksa: ekran görüntüleri ve elle kayıt

iPhone'da sorgulanacak bir dosya yok. Onun yerine:

- **Ayarlar > Ekran Süresi > Günlük Ortalama**'yı (iOS 26 ve öncesinde: **Tüm Etkinlikleri Gör**) açın, her **Hafta** veya **Gün** görünümünün ve **En Sık Kullanılanlar** listesinin ekran görüntüsünü alın.
- Tarih, uygulama ve dakika sütunları olan bir tablo oluşturup değerleri girin. Canlı Metin ile rakamları doğrudan ekran görüntüsünden kopyalayabilirsiniz.
- Dosyayı Numbers'dan (**Dosya > Şuraya Aktar > CSV**) veya Google E-Tablolar'dan CSV olarak kaydedin.

Günlük, uygulama bazında veri için zahmetli ama haftalık toplamlar için gayet yapılabilir. Ayrıca **Tüm Aygıtlarla Paylaş**'ı açarak iPhone kullanımınızın bir Mac'e ulaşmasını sağlayıp yukarıdaki yöntemi kullanabilirsiniz. [iPhone'dan dışa aktarma](/export-screen-time-data-iphone/) sayfasına bakın.

## Screen Time History nerede işe yarar?

[Screen Time History](/), aynı Ekran Süresi verisini Tam Disk Erişimi ile okuyan bir Mac uygulamasıdır; Terminal'e veya SQL'e ihtiyacınız olmaz. Yüklediğiniz günden itibaren her günü saklar, Tüm Aygıtlarla Paylaş açıksa iPhone'unuzu da içerir ve tüm geçmiş için günlük, uygulama bazında süreyi dışa aktarır. Apple'ın yüklemeden önce sildiği günleri dışa aktaramaz.
