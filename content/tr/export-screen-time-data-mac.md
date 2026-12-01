---
title: Mac'te Ekran Süresi verileri nasıl dışa aktarılır?
description: Mac'te Ekran Süresi'nin dışa aktarma düğmesi yok. Raporu elle kopyalayın, Tam Disk Erişimi verip veritabanını sqlite3 ile sorgulayın veya bir uygulama kullanın.
question: Mac'teki Ekran Süresi verilerini nasıl dışa aktarırım?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Sistem Ayarları Ekran Süresi'ni dışa aktaramıyor.** Mac'teki Ekran Süresi bölmesinde dışa aktarma, paylaşma ya da kaydetme seçeneği yok. Verileri almak için raporu elle kopyalayabilir, altta yatan veritabanını Terminal ile kendiniz okuyabilir ya da Ekran Süresi verilerini okuyan bir uygulama kullanabilirsiniz. Bunların hepsi yalnızca Apple'ın hâlâ sakladığı veriye, yani kabaca son dört haftaya ulaşır.

## 1. seçenek: raporu Sistem Ayarları'ndan kopyalayın

1. **Apple menüsü > Sistem Ayarları**'nı seçin ve kenar çubuğunda **Ekran Süresi**'ni tıklayın.
2. **Uygulama ve Web Sitesi Etkinliği**'ni tıklayın.
3. **Aygıt** açılır menüsünden bir aygıt ya da **Tüm Aygıtlar**'ı seçin.
4. Gün ile hafta arasında geçiş için tarih açılır menüsünü, geriye gitmek için ok düğmelerini kullanın.
5. Uygulamaları ya da kategorileri listelemek için grafiğin altındaki **Göster** açılır menüsünü kullanın.
6. Ekran görüntüsü alın (**Shift-Command-4**, sonra pencerenin üzerinde sürükleyin) ya da rakamları bir tabloya yazın.

Ekran Süresi'ndeki **Bildirimler** ve **Uyandırmalar** bölmeleri de aynı şekilde kopyalanabilir. Apple'ın [View App & Website Activity in Screen Time on Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) sayfası her denetimi açıklıyor.

Birkaç haftalık toplam için bu yeterli. Ancak birçok gün boyunca uygulama bazında rakam istiyorsanız yavaşlar.

## 2. seçenek: veritabanını kendiniz okuyun (ileri düzey)

macOS uygulama kullanımını sistem veritabanlarına kaydeder; en bilineni `~/Library/Application Support/Knowledge/knowledgeC.db` konumundaki `knowledgeC.db` dosyasıdır. Bu bir SQLite dosyası ve macOS'ta `sqlite3` komut satırı aracı hazır geliyor; yani dosyayı sorgulayıp çıktıyı kaydedebilirsiniz.

Ana hatlarıyla:

- **Sistem Ayarları > Gizlilik ve Güvenlik > Tam Disk Erişimi**'nde Terminal'e Tam Disk Erişimi verin. Bu olmadan macOS, Terminal'in dosyayı okumasını engeller.
- Veritabanını (ve yanındaki adı `-wal` ve `-shm` ile biten dosyaları) kendi oluşturduğunuz bir klasöre kopyalayın. Yalnızca kopya üzerinde çalışın.
- Uygulama başına günlük kullanımı toplayan bir sorgu çalıştırın ve 1 Ocak 2001'den itibaren saniye sayan zaman damgalarını dönüştürün.

Örnek sorguyla birlikte tüm komutlar [Ekran Süresi CSV dışa aktarma](/screen-time-csv-export/) sayfasında. Tabloların ne anlama geldiği [knowledgeC.db ve Ekran Süresi](/knowledgec-db-screen-time/) sayfasında.

Başlamadan önce sınırları bilin. Apple bu veritabanlarını belgelemiyor. macOS 13'ten bu yana kullanım verilerinin önemli bir kısmı Biome adlı daha yeni bir depoya da (`~/Library/Biome` altında) kaydediliyor; bu yüzden `knowledgeC.db` Ekran Süresi raporunun gösterdiği her şeyi içermeyebilir ve toplamlarınız Apple'ınkiyle tam olarak örtüşmeyebilir. Biçim her macOS güncellemesiyle değişebilir ve kayıtlar raporla aynı kısa pencereyi kapsar.

## 3. seçenek: Ekran Süresi verilerini okuyan bir uygulama

Tam Disk Erişimi olan bir uygulama okuma işini sizin yerinize yapabilir, her günü saklayıp daha sonra dışa aktarabilir. Tam Disk Erişimi gereklidir, çünkü macOS'ta herhangi bir uygulamanın Ekran Süresi verilerini okuyabilmesinin tek yolu budur.

## iPhone'unuzu da dahil etmek

Mac'te iPhone kullanımınız yalnızca **Tüm Aygıtlarla Paylaş** hem iPhone'da (**Ayarlar > Ekran Süresi**) hem de Mac'te (**Sistem Ayarları > Ekran Süresi**) aynı Apple Hesabı ile açıksa bulunur. O zaman iPhone **Aygıt** açılır menüsünde görünür ve kullanım verileri Mac'te erişilebilir olur. Bkz. [iPhone'dan dışa aktarma](/export-screen-time-data-iphone/).

## Sık sorulan sorular

### Terminal'e Tam Disk Erişimi vermek güvenli mi?

Terminal'de çalıştırdığınız her şeyin korumalı dosyaları okumasına izin verir; bu yüzden yalnızca ihtiyaç duyduğunuz süre boyunca verin ve sonra **Gizlilik ve Güvenlik > Tam Disk Erişimi**'nden kapatın. Veritabanının bir kopyasını sorgulamak Ekran Süresi verilerinizi değiştirmez.

### Eski verileri neden dışa aktaramıyorum?

Çünkü artık yoklar. Apple, Ekran Süresi verilerini yaklaşık dört hafta sonra hem rapordan hem de altta yatan kayıtlardan siler.

### Ekran Süresi'ni yalnızca tek bir uygulama için dışa aktarabilir miyim?

Evet; veritabanı yönteminde sorguyu uygulamanın paket kimliğine (bundle identifier) göre filtreleyebilirsiniz. Sistem Ayarları'nda ise **Göster** açılır menüsünden uygulamayı seçip rakamlarını kopyalayın.

## Screen Time History nerede işe yarar?

[Screen Time History](/), macOS 14 veya daha yenisi için bir Mac uygulamasıdır. Ekran Süresi verilerini Tam Disk Erişimi ile okur, yüklendiği günden itibaren her günü saklar (Tüm Aygıtlarla Paylaş açıksa iPhone dahil) ve tüm geçmiş için günlük, uygulama başına süreyi dışa aktarır. Siz yüklemeden önce Apple'ın sildiği günleri dışa aktaramaz.
