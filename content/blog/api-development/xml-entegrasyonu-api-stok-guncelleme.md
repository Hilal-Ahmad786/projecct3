Tedarikçinizin XML dosyasında sabah saat 08.00’de bir üründen beş adet görünüyor. Mağazanız dosyayı on dakikada bir kontrol ediyor. Saat 11.00’de gelen siparişi tedarikçiye ilettiğinizde son ürünün yarım saat önce başka bir mağazaya satıldığını öğreniyorsunuz. Dosya aktarımı hiç hata vermediğine göre sorun nerede?

İlk bakmanız gereken bilgi, **tedarikçinin stok miktarını en son ne zaman yenilediği**. Dosya günde bir kez hazırlanıyorsa mağazanız gün boyunca aynı sabah verisini okuyabilir.

Ürün bilgilerini topluca almak istiyorsanız ve güncellemeler arasındaki bekleme süresi işiniz için uygunsa XML dosyası yeterli olabilir. Sipariş sırasında güncel miktarı sorgulamanız veya müşteriniz için ürün ayırmanız gerekiyorsa tedarikçinin API üzerinden hangi işlemlere izin verdiğini inceleyin. Bazı mağazalar için en uygun çözüm iki yöntemi birlikte kullanmaktır.

[[PAKSOFT_CTA:early]]

## XML entegrasyonu nedir?

XML entegrasyonu, tedarikçinin belirli bir düzende sunduğu ürün bilgilerini mağazanızdaki ilgili alanlara aktarma işlemidir. Örneğin dosyadaki ürün kodu mağazanızın stok koduyla eşleşir. Ürün adı, görsel adresi, fiyat ve miktar da belirlediğiniz kurallara göre güncellenir.

**XML bir veri biçimidir. API ise bir yazılımın hangi bilgileri sunacağını ve hangi işlemlere izin vereceğini tanımlayan arayüzdür.** Bir API de XML biçiminde yanıt verebilir. Burada karşılaştırdığımız iki yöntem, belirli aralıklarla hazırlanan bir dosyayı içeri aktarmak ve ihtiyaç anında tedarikçinin sistemine istek göndermektir.

Bu ayrım özellikle teklif alırken önemlidir. İki sağlayıcı da “API bağlantımız var” diyebilir. Biri yalnızca her gece hazırladığı kataloğu indirmenize izin verirken diğeri tek bir ürünün güncel miktarını sorgulamanıza ve sipariş için ayırmanıza imkân tanıyabilir.

## Mağazanız için hangi yöntemi seçmelisiniz?

| Yapmak istediğiniz işlem | Önce değerlendirin | Tedarikçiye sorun |
|---|---|---|
| Yeni ürünleri görselleriyle birlikte mağazaya almak | Toplu XML dosyası | Her ürün seçeneğinin kalıcı bir kodu var mı? |
| Her sabah yenilenen fiyat listesini uygulamak | Zamanlanmış dosya aktarımı | Fiyatların geçerli olduğu saat ve para birimi belirtiliyor mu? |
| Hızlı satılan ürünlerin miktarını gün içinde yenilemek | Değişen stokları döndüren API veya sık güncellenen dosya | Kaynak stok bilgisi ne kadar gecikmeyle yenileniyor? |
| Sepetteki son ürünü müşteri için ayırmak | Rezervasyon işlemini destekleyen API | Ayırma işlemi ne kadar süre geçerli ve nasıl iptal ediliyor? |
| Ürünleri topluca yükleyip ödeme öncesi stok kontrolü yapmak | XML ve API birlikte | Dosya ve API aynı ürün seçeneği için aynı kodu kullanıyor mu? |

Mağazanızda ürünleri yalnızca kendi deponuzdan gönderiyorsanız tedarikçinin elindeki miktar, sizin hemen sevk edebileceğiniz miktardan farklı olabilir. Bu durumda kataloğu tedarikçiden alıp satışa açık miktarı kendi depo yazılımınızdan güncellemek daha uygun olabilir.

[Mağaza ve ERP arasında hangi verilerin aktarılabileceğini inceleyin](/tr/hizmetler/api-development/ozellikler).

## Stok güncellemesinde üç ayrı saati kontrol edin

Sabah beş adet görünen ürüne geri dönelim. Aşağıdaki saatler temsili bir aktarım kaydına ait.

| Saat | Ne oldu? | Mağazanın bildiği miktar |
|---|---|---:|
| 08.00 | Tedarikçi stok listesini oluşturdu. | 5 |
| 10.30 | Tedarikçinin diğer satış kanallarında son ürün satıldı. | 5 |
| 10.50 | Mağaza, 08.00’de hazırlanan dosyayı yeniden okudu. | 5 |
| 11.00 | Müşteri sipariş verdi. Tedarikçide ürün kalmamıştı. | 5 |

Saat 11.00’de mağaza panelinde “Son kontrol 10 dakika önce” yazabilir. Oysa sipariş kararında kullanılan stok bilgisi üç saat önce hazırlanmıştı. Mağaza ile tedarikçinin miktarları da en az yarım saattir farklıydı.

![Saat 10.50’de okunan dosya 08.00’de hazırlandığı için 10.30’da tükenen ürün mağazada hâlâ beş adet görünüyor.](/images/blog/api-development/xml-stok-guncelleme-zamanlari.webp)

Ekibinizin kontrol ekranında şu üç zamanı ayrı tutun.

1. **Kaynak zamanı** — Tedarikçi stok miktarını ne zaman hesapladı?
2. **Okuma zamanı** — Mağazanız dosyayı veya API yanıtını ne zaman aldı?
3. **Uygulama zamanı** — Müşterinin gördüğü miktar ne zaman güncellendi?

Kaynak zamanı dosyada bulunmuyorsa tedarikçiden yenileme takvimini ve gecikmeleri nasıl bildirdiğini öğrenin. Aynı kontrolü API için de yapın. API belirli aralıklarla yenilenen bir kopyayı okuyorsa sorgu anındaki depo miktarını göstermeyebilir.

[[PAKSOFT_CTA:middle]]

## XML dosyasında ürün görünmüyorsa stok sıfırlanmalı mı?

Kararı dosyanın kapsamına göre verin. Bir önceki aktarımda HED-01 kodlu hediye kutusundan dokuz adet olduğunu düşünün. Yeni dosyada bu ürüne ait satır yok.

### Dosya yalnızca değişen kayıtları içeriyorsa

Tedarikçi değişmeyen ürünleri dosyaya eklemiyorsa HED-01 satırının bulunmaması beklenen bir durumdur. Son geçerli miktarı koruyun. Ancak önceki aktarımın atlanmadığından emin olun. Bir dosya işlenmediyse aradaki stok değişikliğini kaçırmış olabilirsiniz.

### Dosya tam kataloğu içeriyorsa

Önce aktarımın eksiksiz tamamlandığını kontrol edin. Örneğin normalde 2.400 ürün içeren bir dosya bugün 180 ürünle geldiyse kalan 2.220 ürünün tamamını bir anda satıştan kaldırmadan önce dosyanın kapsamını doğrulayın. Tedarikçi ürün gruplarını ayırmış veya dosyanın oluşturulması yarıda kalmış olabilir.

Tam listeden çıkarılan ürünlerin ne anlama geldiğini de netleştirin. Tedarikçi, satıştan kaldırdığı ürünlerle geçici olarak temin edemediği ürünleri farklı işaretliyor olabilir.

### Ürün satırında açıkça sıfır yazıyorsa

HED-01 satırı mevcutsa ve satışa açık miktar sıfır olarak verilmişse, tedarikçi deposundan satılabilecek miktarı sıfıra çekin. Kendi deponuzdaki stok ayrı tutuluyorsa onu koruyun. Boş alan, eksik satır ve açıkça belirtilen sıfır için ayrı kurallar tanımlayın.

![HED-01 için değişiklik dosyasındaki eksik satır, tam katalogdaki eksik satır ve açık sıfır değeri üç ayrı karara yol açıyor.](/images/blog/api-development/xml-eksik-urun-sifir-stok.webp)

## XML ve API birlikte kullanıldığında eski veri nasıl önlenir?

Mağazanız ürün adlarını ve görsellerini her gece XML dosyasından alıyor. Gün içinde stokları API üzerinden yeniliyorsunuz. Saat 14.00’te API son bir adet kaldığını bildiriyor. Saat 14.10’da ekip eksik bir görseli düzeltmek için sabahki XML dosyasını yeniden yüklüyor. Dosyada stok hâlâ beş adet.

İçe aktarma işlemi bütün alanları güncellerse eski miktar mağazaya geri döner. Bu örnekte görseli düzeltirken stok miktarını korumak için her alanın hangi kaynaktan güncellenebileceğini belirleyin.

| Alan | Esas kaynak | XML yeniden yüklendiğinde |
|---|---|---|
| Ürün görseli | Tedarikçi XML dosyası | Yeni görsel adresi geçerliyse güncelle. |
| Mağazaya özel ürün açıklaması | Mağaza editörü | Mevcut metni koru. |
| Satışa açık stok | Stok API’si | Dosyadaki eski miktarı atla. |
| Satış fiyatı | Mağazanın fiyatlandırma kuralı | Tedarikçinin alış fiyatını doğrudan satış fiyatına yazma. |

Bir ürün için geçerli stok bilgisi alınamıyorsa son değerin ne kadar süre kullanılabileceğini önceden belirleyin. Özellikle az kalan ürünlerde yeni siparişleri geçici olarak durdurmak veya ekibin kontrolüne bırakmak seçenekler arasındadır.

## API ile stok sorgulamak son ürünü garanti eder mi?

Hayır. İki mağaza aynı anda son bir adedi görebilir. Tedarikçinin sistemi ürünü sizin siparişiniz için ayırmadığı sürece diğer mağaza satışı önce tamamlayabilir.

Rezervasyon desteği varsa örnek bir siparişle üç noktayı sınayın. Ürün ayrıldığında başka bir siparişin kullanabileceği miktar azalıyor mu? Ödeme başarısız olursa ayrılan ürün ne zaman serbest kalıyor? Aynı sipariş tekrar bildirildiğinde ikinci kez stok ayrılıyor mu?

Bu işlemleri desteklemeyen bir bağlantıda ödeme öncesi sorgu yine yararlı olabilir. Ancak müşteriye vereceğiniz teslimat sözünü, tedarikçinin siparişi hangi aşamada kesinleştirdiğine göre belirleyin.

## Bağlantıyı açmadan önce uygulayabileceğiniz beş test

Denemeleri gerçek sipariş veya sevkiyat oluşturmayan bir test ortamında yapın.

1. **Ürün seçeneği** — Aynı ürünün yalnızca mavi seçeneğini güncelleyin. Diğer renklerin stokları aynı kalmalı.
2. **Eksik satır** — Değişiklik dosyasına HED-01’i eklemeyin. Önceki aktarımlar eksiksizse son geçerli miktar korunmalı.
3. **Sıfır miktar** — HED-01 için açıkça sıfır gönderin. İlgili depodan satılabilecek miktar sıfıra inmeli.
4. **Eski dosya** — API miktarı bire indirdikten sonra beş adet gösteren eski kataloğu yükleyin. Mağazada bir adet görünmeli.
5. **Geciken kaynak** — Yenileme saatini geçmiş bir dosyayı okutun. Ekip kaynak verisinin eski olduğunu görebilmeli ve belirlenen satış kuralı uygulanmalı.

Test sonuçlarını ürün kodu, kaynak miktarı, mağazada görünen miktar ve kontrol saatiyle birlikte kaydedin. Bu kayıtlar, bir sonraki stok farkının hangi aşamada oluştuğunu araştırırken işinize yarar.

## Tedarikçinizden hangi bilgileri istemelisiniz?

Teknik görüşmeden önce aşağıdaki mesajı tedarikçinize gönderebilirsiniz.

> Ürün listesini mağazamıza aktarmak istiyoruz. XML dosyanız tam kataloğu mu, yalnızca değişen ürünleri mi içeriyor? Stok miktarı ne zaman hesaplanıyor? Dosyada görünmeyen ürünleri nasıl yorumlamalıyız? Tek ürün için güncel miktarı sorgulayabileceğimiz veya sipariş sırasında stok ayırabileceğimiz bir API var mı? Varsa örnek ürün kaydını ve kullanım sınırlarını paylaşabilir misiniz?

Yanıtları aldıktan sonra en sık stok farkı yaşadığınız bir ürünü seçin. Tedarikçi kaydıyla mağazanızdaki miktarı aynı saatte karşılaştırın. Farkın yenileme sıklığından mı, ürün kodundan mı, yoksa eski dosyanın güncel bilgiyi değiştirmesinden mi kaynaklandığını inceleyin.

PakSoft ile [XML ve API bağlantı seçeneklerini değerlendirmek](/tr/hizmetler/api-development/teknoloji) için mağaza altyapınızı, tedarikçinizin sunduğu veri biçimini ve stokların ne kadar gecikmeyle güncellenebileceğini paylaşabilirsiniz. Teklif formuna özel dosya bağlantısı, parola veya API anahtarı eklemeyin.

[Stok entegrasyonu için teklif alın](/tr/start-project?service=api-development)

[[PAKSOFT_CTA:closing]]
