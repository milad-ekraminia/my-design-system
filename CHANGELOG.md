# Changelog

All notable changes to this project will be documented in this file.

## [1.0.10] - 2025-07-10

- Kesinti Detay - statik adres bilgisi güncellendi.
- Kesinti listesi verileri ve filtreleri güncellendi.
- Bildirim listesi veriler ve filtreleri güncellendi.
- Çoklu seçimli ve tarih aralığı seçmek için filtreler eklendi. Saat seçimleri için saat dakika saniye filtrelemeleri aktif hale getirildi.
- Tablolardaki tüm tarih gösterimlerine saat dakika saniye bilgileri eklendi.
- Tüm filtreleri temizlemek için fonksiyon eklendi.
- Fitreler kayıt altına alındı. Kullanıcı filtrelediği parametrelerle görüntülemeye devam edebilecek.
- Kesintiyi ağaçta göster - istek gönderme problemi düzeltildi.
- Kesinti Detay - Log Detayı API bağlandı.
- Kesinti Detay - İzleyen Cihazlar API bağlandı.
- Kesinti Detay - Dokümanlar API bağlandı. Backend refactorunden dolayı pathler değişmiş o yüzden upload download geçici olarak çalışmıyor. Fixlenecek.
- Kesinti Arşivle - tablodaki keyler cause, reason, source olarak güncellendi.

## [1.0.9] - 2025-07-08

- Kesinti Arşivle aksiyonu eklendi. Toplu ve tekil işlemler iş birimiyle tekrar kararlaştırılıp güncellendi.
- Tablo filtreleri eklendi. Filtresi olan kolonların filtre icon rengi aktif olacak ve ayrıca tüm filtreleri temizle tarzı bir şeyimizin olması lazım. Filtreler sayfa yenilendiğinde veya sitede gezinirken kalmaya devam ediyor. Kolon sıralamalarının da kalıcı olması eklenecek.
- Datagrid boş veri görünümü güncellendi.
- Cadde/sokak kaldırıldı.
- Kesintiye Enerji Ver - Saat seçimi eklendi.

## [1.0.8] - 2025-06-30

- Bildirimler
  - Grid endpointi güncellendi.
  - Griddeki enum karşılıkları eklendi.
  - Tablosunda bir işlem yapıldığında üstteki kart bilgilerinin güncellenmesi sağlandı.
- Kesintiler
  - Grid endpointi güncellendi.
  - Griddeki enum karşılıkları eklendi.
  - Plansız Kesinti Oluştur drawer verileri bağlandı. İstasyon seçimi bir sonraki releasede eklenecek.
  - Kesinti Detayına Git - Detay, Birleştirilmiş Kesintiler, Bildirimler, İzleyen Cihazlar Tablerinin istekleri bağlandı.
  - Kesinti Enerji Ver istekleri bağlandı. Sadece açık olan kesintilerde işlem yapılabilmesi için koşul eklendi.
  - Kesintiye Ata istekleri bağlandı. Açık olmayan kesintilerde işlem yapılabilmesi için koşul eklendi.
