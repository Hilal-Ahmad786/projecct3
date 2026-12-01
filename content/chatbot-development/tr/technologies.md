## Chatbot altyapısını hangi ölçütlerle seçiyoruz?

İlk değerlendirmede mevcut sitenizin yapısını, kullanılacak içerikleri, beklenen konuşma türlerini ve ekibinizin bakım olanaklarını inceleriz. Bir aracı yalnızca tanınmış olduğu için seçmek yerine, projenizin örnek sorularında nasıl çalıştığını değerlendirmeyi hedefleriz.

| Bileşen | Seçim sorusu | Değerlendirme yöntemi |
| --- | --- | --- |
| Konuşma motoru | Menü yeterli mi, serbest sorular mı bekleniyor? | Örnek konuşmaları karşılaştırma |
| Bilgi kaynağı | İçerikler nerede ve nasıl güncelleniyor? | Kaynak ve güncelleme incelemesi |
| Mağaza bağlantısı | Hangi verilere erişim gerekiyor? | Yetki ve veri alanı kontrolü |
| Barındırma | Sistemi kim işletecek? | Bakım ve erişim sorumlulukları |
| İzleme | Hangi sorunlar görünür olmalı? | Kayıt ve uyarı kapsamı |

## ChatGPT entegrasyonu talebini nasıl değerlendiriyoruz?

“Web siteme ChatGPT entegrasyonu istiyorum” talebi, farklı ihtiyaçları ifade edebilir. Bazı işletmeler ziyaretçi sorularına doğal bir yanıt isterken bazıları ürün arama veya destek kaydı oluşturma bekler. Önce istenen davranışı netleştirir, ardından model destekli bir yapının gerekli olup olmadığını değerlendiririz.

Seçenekleri Türkçe örnek sorular, yanıtın kaynağa uygunluğu, bekleme süresi ve kullanım giderleri üzerinden karşılaştırırız. Araç erişimi, hesap sahipliği ve kullanım koşulları seçilen çözüm için ayrıca kontrol edilir. Belirli bir marka adının kullanılması, mağaza verilerinize bağlantının veya bütün destek işlevlerinin hazır olduğu anlamına gelmez.

## Bilgi tabanı ile güncel mağaza verisini ayırmak

Teslimat açıklaması gibi onaylı içerikler ile anlık sipariş durumu farklı kaynaklardan gelebilir. Dokümanlardan ilgili bilgiyi bulup yanıt hazırlamakla, mağaza sisteminden müşteriye özel bir kayıt sorgulamak ayrı işlemler olarak tasarlanır.

Proje gerektiriyorsa RAG olarak adlandırılan, yanıt hazırlanırken ilgili kaynak içeriğinin getirilmesine dayalı yaklaşımı değerlendirebiliriz. Burada kontrol ettiğimiz nokta yalnızca bir belgeye bağlantı kurulması değildir: doğru bölümün bulunması, güncel sürümün kullanılması ve yanıtın bu içerikle tutarlı olması gerekir. Kaynak kullanımı hatalı yanıt olasılığını tamamen ortadan kaldırmaz.

Temsili bir mağazada eski teslimat belgesiyle yeni politika aynı anda bulunuyorsa önce geçerli kaynağı belirleriz. Sık değişen stok bilgisini ise eski bir belge üzerinden güncelmiş gibi sunacak şekilde tasarlamayız.

## Web sitesi ile veri kaynakları arasında nasıl bir bağlantı kurulur?

Ziyaretçinin kullandığı sohbet ekranı, bilgi kaynakları ve gerekli işletme sistemleri arasındaki veri akışını planlarız. Hangi sorunun hangi kaynağa yönlendirileceği ve yanıt için hangi alanların gerekli olduğu belirlenir. İşlem yetkileri, yalnızca modelin ürettiği metne dayanarak verilmez.

Örneğin ürün açıklamasını isteyen ziyaretçiyle kendi siparişini sorgulayan müşteri için erişim kontrolü aynı değildir. Projeye uygun doğrulama ve sunucu tarafı yetkilendirme adımları tasarlanır. Gizli erişim bilgileri ziyaretçinin tarayıcısına veya herkese açık sayfa koduna yerleştirilmez.

Bağlantı yanıt vermediğinde sistemin hangi mesajı göstereceği de bu yapının parçasıdır. Sonucu doğrulanamayan bir talep için “İşleminiz tamamlandı” yanıtı üretmek yerine belirsizliği açıklayan ve uygun destek yolunu gösteren davranış planlanır.

## ikas, Shopify ve WooCommerce için bağlantı seçimi

Mağazanızın kullandığı planı, kurulumunu, uygulamalarını ve erişim olanaklarını inceleriz. Ürün verisi, sipariş kayıtları ve destek sistemi için gereken bağlantılar ayrı ayrı değerlendirilir. Bir platform adını desteklemek, o platformdaki her işleme erişilebildiği anlamına gelmez.

Bağlantı yöntemini seçerken güncellemenin nasıl alınacağını, veri alınamadığında ne olacağını ve erişim değişikliklerinden kimin sorumlu olacağını belirleriz. Mevcut bir uygulama ihtiyacı karşılıyorsa uyumluluğunu değerlendiririz; özel bağlantı gerekiyorsa geliştirme ve bakım kapsamını açıklarız. Sonuçta size yalnızca araç isimleri değil, her bağlantının görevini gösteren bir plan sunmayı amaçlarız.

## Test ortamında hangi değişiklikleri karşılaştırıyoruz?

Yeni bir bilgi kaynağı, model ayarı veya bağlantı eklenmesi daha önce çalışan yanıtları etkileyebilir. Bu nedenle aynı örnek soruları değişiklik öncesinde ve sonrasında çalıştıracağımız bir değerlendirme düzeni planlarız. Test sorularında eksik bilgi, yazım hatası, bulunamayan kayıt ve erişim reddi gibi durumlara da yer veririz.

Yalnızca başarılı yanıtları seçerek rapor oluşturmayız. Yanlış kaynak kullanımı, gereksiz aktarım ve işlem başarısızlığı gibi bulguları ayrı kaydederiz. Canlıya geçiş ölçütleri ve bir değişikliği geri alma yaklaşımı, işletmenizin destek ihtiyacına göre belirlenir.

## Yanıt kalitesi, hız ve kullanım giderleri nasıl izlenir?

Tek bir göstergeyle karar vermek yerine, kalite ve çalışma durumunu birlikte değerlendirecek ölçütler seçeriz. Örneğin daha hızlı yanıt veren bir yapı, müşterinin sorusunu yanlış anlıyorsa iyileştirme sayılmaz. Temsilciye aktarımın azalması da müşterinin sorununun çözüldüğünü tek başına kanıtlamaz.

| Ölçüt | Ne incelenir? | Yorum sınırı |
| --- | --- | --- |
| Yanıt doğruluğu | Değerlendirilen sorulardaki sonuçlar | Örnek setin kapsamına bağlıdır |
| Yanıt süresi | İlk yanıt ve tamamlanma beklemesi | Bağlantı gecikmeleri ayrıştırılır |
| Aktarım sonucu | Talebin ilgili ekibe ulaşması | Düşük aktarım tek başına başarı değildir |
| Bağlantı hataları | Başarısız veya sonuçsuz sorgular | Kullanıcıya etkisiyle birlikte okunur |
| Kullanım gideri | Kapsamdaki servis tüketimi | Geliştirme bedelinden ayrı değerlendirilir |

Raporlarda dönem, örnek sayısı ve olay tanımları belirtilir. Aynı görüşmenin farklı araçlarda nasıl sayıldığı anlaşılmadan sonuçlar toplanmaz. İzleme sıklığı, uyarılar ve müdahale sorumluluğu bakım kapsamınızda açıklanır.

## Hesap sahipliği ve teknik teslim

Kullanılacak hesapların kime ait olacağını, hangi erişimlerin gerektiğini ve çalışma sona erdiğinde nelerin devredileceğini başlangıçta belirleriz. Kurulum notları, bağlantı listesi ve güncelleme sorumlulukları teslim kapsamına göre hazırlanır.

Kayıtların tutulduğu yer, erişim sınırları ve harici sağlayıcılara gönderilecek veriler seçilen çözüme göre değerlendirilir. Kesin saklama süresi veya sağlayıcı politikası varsayımı yapmayız. Kurulum, bakım ve servis tüketimi ayrımı için [chatbot fiyatlandırma sayfasını](/tr/hizmetler/chatbot-development/fiyatlandirma) inceleyebilirsiniz.

## Mevcut altyapınızdan başlayalım

Site adresinizi, mağaza altyapınızı ve bağlamak istediğiniz destek aracını paylaşın. [Chatbot geliştirme projeniz](/tr/hizmetler/chatbot-development) için kullanılabilecek kaynakları ve ek bağlantı ihtiyacını birlikte belirleyelim.
