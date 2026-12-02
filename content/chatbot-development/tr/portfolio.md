## Senaryo 1: Ürün ölçülerini karşılaştıran mağaza ziyaretçisi

**Temsili senaryo — ev dekorasyonu mağazası.** Bir ziyaretçi iki raf modelini karşılaştırıyor ve dar bir alana hangisinin uygun olacağını soruyor. Mağazanın ürün sayfalarında ölçüler var; ancak müşteri bütün açıklamaları tek tek incelemek istemiyor.

Önce ölçülerin, ürün kodlarının ve varyant bilgilerinin tutarlı olup olmadığına bakarız. Önerilecek akışta chatbot müşteriden ilgili alanın ölçüsünü ister, ardından onaylı ürün bilgisinden seçenekleri açıklar. Montaj koşulları bilinmiyorsa kesin uygunluk sözü vermez; eksik bilginin nereden alınabileceğini belirtir.

### Örnek konuşmada neyi kontrol ederiz?

Müşteri yalnızca “Küçük olan sığar mı?” dediğinde hangi ürünü kastettiğinin anlaşılması gerekir. Akışın ürün bağlantısı veya model adı istemesini; farklı ölçü birimleri kullanıldığında bilgiyi netleştirmesini kontrol ederiz. Ürün açıklamasında bulunmayan taşıma kapasitesi gibi bir özelliğin uydurulmaması da değerlendirmeye dahildir.

**Değerlendirme:** Doğru ürünün bulunması, karşılaştırmanın kaynağa uygunluğu ve eksik bilgi durumunda verilen yanıt incelenir. Ürün bağlantısına tıklanması ilgi göstergesi olabilir; tek başına satın alma veya doğru seçim kanıtı değildir.

## Senaryo 2: Kendi siparişinin durumunu öğrenmek isteyen müşteri

**Temsili senaryo — çevrimiçi kırtasiye mağazası.** Müşteri defter ve kalem siparişinin gönderilip gönderilmediğini soruyor. Bu sorunun yanıtı genel teslimat açıklamasında değil, müşteriye ait sipariş kaydındadır.

Yaklaşımımızda önce sipariş verisine erişim olanağını ve müşterinin kendi kaydını sorguladığını doğrulama yöntemini değerlendiririz. Uygun bağlantı varsa yalnızca gerekli bilgilerin gösterileceği bir akış planlanabilir. Kargo verisi eksikse mağazanın hazırlık durumuyla kargo şirketinin teslimat bilgisi birbirine karıştırılmaz.

### Bağlantı çalışmazsa müşteri ne görür?

Sipariş sistemine ulaşılamadığında chatbot'un teslimat tarihi üretmesini istemeyiz. Bunun yerine sorgunun tamamlanamadığını açıklayan ve mevcut takip veya destek kanalına yönlendiren bir yanıt tasarlarız. Müşterinin başka bir sipariş numarası denemesi ve kaydın bulunamaması gibi durumları ayrıca kontrol ederiz.

**Değerlendirme:** Yetkili müşteriye doğru kaydın gösterilmesi, veri kaynağının güncelliği ve başarısız sorgunun açık biçimde açıklanması incelenir. Sorgulama işlevi sipariş iptali veya para iadesi yetkisi içermez; bu işlemler ayrı kapsam gerektirir.

## Senaryo 3: Eksik parçayı destek ekibine bildirmek

**Temsili senaryo — bisiklet aksesuarı mağazası.** Müşteri teslim aldığı üründe bir bağlantı parçasının eksik olduğunu belirtiyor. Genel ürün bilgisi bu talebi çözmek için yeterli değil; mağazanın destek ekibinin durumu değerlendirmesi gerekiyor.

Önerilecek akışta ürünün ve sorunun anlaşılması için gerekli bilgiler alınır, ardından talep ilgili ekibe yönlendirilir. Fotoğraf gönderimi düşünülüyorsa kullanılacak kanalın bunu destekleyip desteklemediği ve dosyaların nasıl yönetileceği ayrıca değerlendirilir. Chatbot'un inceleme yapılmadan yeni ürün gönderileceğini veya ücret iadesi yapılacağını söylemesi kapsamın dışında tutulur.

### Temsilciye aktarım nasıl görünür olmalı?

Talebin sisteme kaydedilmesiyle bir temsilcinin görüşmeye katılması farklı durumlardır. Kayıt oluşturulduysa müşteriye bunun bilgisi verilir; ekip çevrimdışıyken canlı görüşme başlamış gibi mesaj gösterilmez. Destek kaydı oluşturulamıyorsa alternatif iletişim yolu sunulur.

**Değerlendirme:** Kaydın doğru ekibe ulaşması, gerekli bilgilerin aktarılması ve müşteriye gösterilen durumun gerçek kayıtla uyuşması kontrol edilir. Botun konuşmayı sonlandırması, destek talebinin çözüldüğü anlamına gelmez.

## Bu senaryolar sizin mağazanıza nasıl uyarlanır?

ikas, Shopify veya WooCommerce kullanmanız başlangıç değerlendirmesinin bir parçasıdır. Ancak aynı altyapıdaki iki mağazanın ürün verisi, destek işleyişi ve uygulamaları farklı olabilir. Bu nedenle örnek bir akışın bütün mağazalarda aynı şekilde çalışacağını varsaymayız.

Ürün danışmanı için açıklamaların yeterliliğini, sipariş sorgusu için erişimi, destek aktarımı için ekibinizin kullandığı kanalı inceleriz. Gerekli bağlantı henüz yoksa ilk kapsam bilgi sunma ve yönlendirmeyle sınırlanabilir. Ayrıntıları [chatbot entegrasyon kapsamı sayfasında](/tr/hizmetler/chatbot-development/ozellikler) inceleyebilirsiniz.

Mağaza mesajlarını görevlere ayırmak ve yayın öncesi kontrolleri planlamak için [e-ticaret chatbot hazırlık rehberine](/tr/hizmetler/chatbot-development/blog/e-ticaret-chatbot-siparis-destek) göz atabilirsiniz.

## Bir demo incelerken hangi durumları denemelisiniz?

Yalnızca önceden hazırlanmış sorularla yapılan gösterim, uygulamanın sınırlarını ortaya çıkarmayabilir. Kendi müşterilerinizin sorduğu bir soruyu, eksik yazılmış bir talebi ve kaynakta bulunmayan bir bilgiyi denemek daha açıklayıcı olur. Beklenen yanıtı değerlendirirken işletmenizde geçerli olan bilgiyle karşılaştırın.

| Denenecek durum | Bakılacak davranış | Sorulacak soru |
| --- | --- | --- |
| Belirsiz ürün adı | Açıklayıcı soru sorması | Doğru ürünü nasıl seçiyor? |
| Kaynakta olmayan bilgi | Eksikliği belirtmesi | Yanıt hangi içeriğe dayanıyor? |
| Başkasına ait sipariş | Erişimi engellemesi | Yetki nasıl kontrol ediliyor? |
| Bağlantı kesintisi | Durumu açıklaması | Müşteri hangi yoldan devam ediyor? |
| Temsilci talebi | Gerçek aktarım veya kayıt | Talep ekibin ekranına ulaşıyor mu? |

## Sonuçları değerlendirirken hangi kayıtları birlikte okuruz?

Bir değerlendirmede soru örnekleri, kullanılan içerik sürümü ve test koşulları birlikte görülmelidir. Sadece başarılı yanıtları seçmek, uygulamanın nerede zorlandığını gizler. Bu nedenle eksik yanıtları ve başarısız bağlantıları da inceleme kapsamına alırız.

Gerçek bir projede sonuç paylaşılacaksa dönem, örnek sayısı ve başarılı kabul edilen davranış açıkça tanımlanmalıdır. Destek yoğunluğu, ürün değişiklikleri veya kampanyalar gibi başka etkenler de yorumlanır. Öncesi ve sonrası arasında görülen her farkı otomatik olarak chatbot'a bağlamayız; ölçüm yaklaşımını [Teknolojiler sayfasında](/tr/hizmetler/chatbot-development/teknoloji) açıklıyoruz.

## Sizin için hangi senaryodan başlamalıyız?

Müşterilerinizin tekrar eden bir sorusunu ve ekibinizin bugün bu soruyu nasıl yanıtladığını paylaşın. [Chatbot geliştirme projeniz](/tr/hizmetler/chatbot-development) için gerekli kaynağı, bağlantıyı ve ilk değerlendirme ölçütünü birlikte belirleyelim.
