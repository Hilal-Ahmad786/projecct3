## Ödeme alındıktan sonra sipariş nasıl ilerler?

Örnek iş akışı

1. Mağazanız ödeme bilgisini iletir. Sistem siparişin hâlâ geçerli olduğunu ve daha önce kargo kaydı açılmadığını kontrol eder.
2. Teslimat bilgileri eksiksizse kargo kaydı oluşturulur. Adres eksikse sipariş beklemeye alınır ve sorumlu kişiye hangi alanı tamamlaması gerektiği bildirilir.
3. Kargo firması takip numarasını verdiğinde numara mağazadaki siparişe eklenir. Müşteriye, belirlediğiniz kanaldan takip bağlantısı gönderilir.
4. Kargo sistemi yanıt vermezse yeni bir gönderi açmadan önce mevcut kayıt araştırılır. Sonuç doğrulanamıyorsa sipariş, ekibinizin kontrol listesine alınır.

Bu adımlar mağazanızın ve kargo firmanızın sunduğu bağlantı seçeneklerine göre uyarlanır.

## Ekibiniz hangi adımlarda devreye girsin?

### Satış talepleri

Web formundan gelen talebi CRM’deki müşteri kaydıyla eşleştirip ilgili satış temsilcisine görev açabiliriz. Aynı müşteri yeniden yazdığında yeni talebi mevcut kayda ekleyebiliriz.

### Teklif onayları

Satış ekibi teklifi hazırladığında belirlediğiniz indirim sınırını aşan teklifler yöneticinin onayına gider. Yönetici düzeltme isterse teklif, açıklamasıyla birlikte hazırlayan kişiye döner.

[Hizmet kapsamını inceleyin](/tr/hizmetler/workflow-automation/ozellikler) · [Örnek iş akışlarını görün](/tr/hizmetler/workflow-automation/portfoy)

## n8n hangi durumlarda uygun?

Kullandığınız uygulamalar gerekli verileri paylaşabiliyorsa n8n üzerinden sipariş kontrolü, görev atama ve bildirim adımlarını bir araya getirebiliriz. Örneğin mağazanız yeni siparişi bildiriyor ancak kargo firması farklı bir adres biçimi istiyorsa araya bir veri dönüştürme adımı ekleriz. Hazır bağlantıların karşılamadığı kurallar için özel kod ihtiyacını ayrıca değerlendiririz.

[Araçları ve bağlantı seçeneklerini karşılaştırın](/tr/hizmetler/workflow-automation/teknoloji)

## İlk iş akışını nasıl seçiyoruz?

Birlikte son tamamladığınız işlemi adım adım inceleriz. Hangi bilgiyi iki kez girdiğinizi, nerede onay beklediğinizi ve hata olduğunda kimin müdahale ettiğini belirleriz. İlk denemede bir normal işlemle bir istisnayı test ederiz. Sipariş örneğinde bunlar eksiksiz bir adresle gelen sipariş ve aynı siparişin ikinci kez bildirilmesi olabilir.

[Uygulama sürecini inceleyin](/tr/hizmetler/workflow-automation/surec)

## Otomasyon maliyetini ne belirler?

Mevcut bir kargo bağlantısıyla takip numarasını mağazaya aktarmak ile birden fazla taşıyıcı arasından seçim yapan bir sistem kurmak farklı çalışmalar gerektirir. Teklifte bağlantıları, karar kurallarını ve test senaryolarını ayrı ayrı ele alırız. Varsa platform aboneliği ve bakım giderlerini de açıklarız.

[Fiyatlandırmayı inceleyin](/tr/hizmetler/workflow-automation/fiyatlandirma) · [Sık sorulan sorular](/tr/hizmetler/workflow-automation/sss)

## En çok tekrarladığınız işi bize anlatın

Hangi uygulamaları kullanıyorsunuz? İşlem nasıl başlıyor ve hangi adımda bekliyorsunuz? Bu üç bilgiyle başlayabiliriz. Gerçek müşteri verisi paylaşmanıza gerek yok.
