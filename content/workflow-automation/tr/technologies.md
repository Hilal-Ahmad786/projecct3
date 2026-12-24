## n8n ile bir iade süreci nasıl yönetilir?

Diyelim ki müşteriniz üç ürün aldığı siparişten yalnızca birini iade etti. Siparişin tamamını kapatmadan iade edilen ürünü depoya, ilgili tutarı da muhasebeye iletmek istiyorsunuz.

1. **İade talebi gelir.** Mağaza bu olayı bildirebiliyorsa n8n iş akışını başlatır. Talep, sipariş numarası ve iade edilen ürünün koduyla eşleştirilir.
2. **Depo ürünü kontrol eder.** Ekip ürünü yeniden satışa uygun bulursa ilgili stok kaydı güncellenir. Hasarlı ürün için ayrı bir inceleme görevi açılır.
3. **Muhasebe tutarı inceler.** Siparişte birden fazla ürüne uygulanan indirim varsa iade edilecek kaleme düşen tutar kontrol edilir. Gerektiğinde yetkili kişiden onay istenir.
4. **Müşteri hizmetleri sonucu görür.** Ödeme sağlayıcısı iadeyi doğruladığında müşteri kaydı güncellenir. Yanıt gecikirse işlem beklemede görünür.

Bu örnekte mağazanın her ürün için ayrı iade bilgisi sunması gerekir. Yalnızca sipariş toplamına erişilebiliyorsa tutar kontrolünü muhasebe ekibine bırakırız.

## Hangi araç işletmenize uygun?

| Seçenek | Ne zaman değerlendiririz? | İlk kontrolümüz |
| --- | --- | --- |
| n8n | Sipariş durumuna göre farklı ekipler devreye giriyorsa | Gerekli kayıtları okuyup her aşamanın sonucunu ilgili sisteme yazabiliyor muyuz? |
| Make | Bir siparişteki ürünleri ayrı ayrı işleyip tek raporda toplamak istiyorsanız | Birden fazla ürün ve kısmi iade olduğunda rapor toplamı doğru mu? |
| Zapier | Teklif formundan CRM’de görev açmak gibi belirli bir işi bağlamak istiyorsanız | Hazır bağlantı, kullandığınız özel form alanlarını aktarabiliyor mu? |
| Python ile özel geliştirme | Depo dosyalarındaki ürün kodlarını size özgü kurallarla eşleştirmeniz gerekiyorsa | Eşleşmeyen kodları stok güncellemeden ayırabiliyor muyuz? |

Aynı işi birden fazla araçla yapmak mümkün olabilir. Seçim yaparken yoğun bir gündeki işlem sayınızı, abonelik giderlerini ve akışı daha sonra kimin güncelleyeceğini birlikte değerlendiririz.

[Fiyatı etkileyen unsurları inceleyin](/tr/hizmetler/workflow-automation/fiyatlandirma)

## API ve webhook ne işe yarar?

**Webhook**, mağazanızda bir olay gerçekleştiğinde diğer sisteme haber verir. Örneğin “Yeni iade talebi açıldı” bildirimi akışı başlatabilir.

**API**, uygulamaların izin verilen bilgileri okumasını veya güncellemesini sağlar. Bildirimin içinde yalnızca iade numarası varsa iş akışı bu numarayla ürünleri ve tutarları mağazadan sorgulayabilir.

Mağazanız bildirim göndermiyorsa yeni kayıtları belirli aralıklarla sorgulama seçeneğini inceleriz. Yalnızca dosya aktarımına izin veren sistemlerde ise güncellemelerin ne sıklıkta yapılabileceğini dosyanın hazırlanma zamanı belirler.

## n8n kurulumu ve bakımını kim üstlenir?

Bulut hizmetini veya kendi sunucunuzda kurulumu değerlendirirken bağlantı ayarlarını kimin yöneteceğini, güncellemeleri kimin yapacağını ve bir hata durumunda kime haber verileceğini belirleriz. Mevcut bir n8n kurulumunuz varsa önce çalışan akışları ve yeni bağlantı için gereken izinleri inceleriz.

Kurulumu önce kendi bilgisayarınızda denemek isterseniz [n8n kurulumu ve ilk sipariş otomasyonu rehberine](/tr/hizmetler/workflow-automation/blog/n8n-kurulumu-siparis-otomasyonu) bakabilirsiniz.

[Kurulum ve test sürecini görün](/tr/hizmetler/workflow-automation/surec)

## Otomasyonun doğru çalıştığını nasıl anlarız?

İade örneğinde mağazadaki onaylı iadeleri muhasebenin doğruladığı kayıtlarla karşılaştırırız. Eksik kayıtları, aynı iade için birden fazla açılan işlemleri ve onay bekleme süresini ayrı ayrı izleriz. Böylece ekibiniz hangi iadeyi kontrol etmesi gerektiğini görebilir.

[Diğer otomasyon özelliklerini inceleyin](/tr/hizmetler/workflow-automation/ozellikler)

## Kullandığınız uygulamalarla başlayalım

Mağazanızın adını, bilgiyi aktarmak istediğiniz uygulamayı ve bugün elle yaptığınız adımı paylaşın. Örneğin “ikas mağazamızdaki iadeleri her akşam muhasebe programına tek tek giriyoruz” yazmanız yeterli. İlk görüşme için şifre, API anahtarı veya müşteri bilgisi göndermenize gerek yok.
