Müşteriniz bir dakika arayla iki kez “Paketiniz yola çıktı” mesajı alıyor. Ardından destek ekibinize “Siparişim iki kere mi gönderildi?” diye soruyor. Yanıtı bulmak için önce iki mesajdaki takip numaralarını karşılaştırın. Aynı sipariş iki ayrı paketle yola çıkmış olabilir. Tek bir paket için aynı mesaj iki kez de gönderilmiş olabilir.

**Webhook, bir sistemin belirli bir olay gerçekleştiğinde başka bir sistemin önceden belirlenmiş adresine otomatik olarak bilgi göndermesidir.** Örneğin kargo firması paketi depodan teslim aldığında mağazanıza bir webhook gönderebilir. Mağazanız bu bilgiyi kullanarak sipariş ekranını günceller ve müşteriye haber verir.

Burada iki ayrı iletişim var. Kargo firması mağazaya bir olay bildiriyor. Mağaza da müşteriye bir mesaj gönderiyor. **İki müşteri mesajı, tek başına iki webhook geldiğini kanıtlamaz.** Sorunu çözmek için bu iki adımı ayrı ayrı incelemek gerekir.

[[PAKSOFT_CTA:early]]

## Webhook nasıl çalışır?

Bir kargo entegrasyonu kurduğunuzda taşıyıcının desteklediği hareketler arasından hangilerini takip edeceğinizi seçersiniz. Mağazanızın bu bildirimleri alacağı adresi de sağlayıcıya tanımlarsınız. Teknik ekip bu adrese webhook uç noktası diyebilir.

Örnek olarak bir paketin depodan çıkışını ele alalım.

1. Kargo görevlisi paketi teslim alır ve barkodu okutur.
2. Taşıyıcının sistemi teslim alma hareketini kaydeder. Ardından mağazanın belirlediği adrese genellikle bir HTTP POST isteği gönderir.
3. Mağaza, bildirimin kaynağını sağlayıcının desteklediği yöntemle doğrular. Olayı güvenle sakladıktan sonra alındı yanıtı verir.
4. Entegrasyon, bildirimi ilgili paketle eşleştirir. Hareket yeniyse paketin durumunu günceller.
5. Mağazanın bildirim kuralları bu hareket için mesaj gönderilmesini öngörüyorsa müşteriye gönderilecek mesaj hazırlanır.

Taşıyıcının aldığı başarılı yanıt, mağazanın bildirimi kabul ettiğini gösterebilir. Müşterinin mesajı aldığını öğrenmek için mesaj sağlayıcısındaki gönderim ve teslim kayıtlarını ayrıca kontrol etmeniz gerekir.

## Aynı kargo bildirimi neden iki kez gelir?

Mağazanız bir bildirimi kaydetmiş ama taşıyıcıya verdiği yanıt gecikmiş olabilir. Sağlayıcı ilk isteğin sonucunu doğrulayamadığında aynı olayı yeniden gönderebilir. Yeniden deneme koşulları ve süreleri sağlayıcıya göre değişir.

### Sipariş 10482 için iki bildirim, bir kargo hareketi

Aşağıdaki temsili siparişte İstanbul’dan çıkan P1 paketi müşteriye ulaştı. Ankara’daki P2 paketinin ise etiketi hazırlandı. Şimdi kargo görevlisi ikinci paketi teslim alıyor.

| Saat | Olay | Mağazanın yapacağı işlem |
|---|---|---|
| 14.10 | TEST-102 için etiket oluşturuldu. | P2 için “Kargoya teslim edilmesi bekleniyor” bilgisini göster. |
| 17.15 | Taşıyıcı P2’yi teslim aldı. Olay kodu K-781. | P2’yi “Yolda” olarak güncelle ve bir mesaj kaydı aç. |
| 17.16 | K-781 aynı paket için tekrar geldi. | İlk işlemin durumunu kontrol et. Yeni mesaj kaydı açma. |

Saatler ve olay kodları yalnızca örneği açıklamak için seçildi. Bu senaryoda taşıyıcı iki istek gönderdi, ancak paketi depodan bir kez teslim aldı. Mağazanın müşteriye göndermesi gereken mesaj da bir tane.

![TEST-102 için K-781 olayı 17.15 ve 17.16’da iki kez ulaşıyor, mağazada tek mesaj kaydı oluşuyor.](/images/blog/api-development/webhook-tekrar-kargo-bildirimi.webp)

### İki farklı paketi yanlışlıkla tek bildirim saymayın

Yalnızca sipariş numarasını kontrol eden bir sistem, ilk paketin ardından gelen bütün hareketleri tekrar sayabilir. Bu durumda ikinci pakete ait geçerli mesaj da engellenir.

10482 numaralı siparişte P1’in takip numarası TEST-101, P2’ninki TEST-102. İki paketin de ayrı teslim alma hareketi olabilir. Müşterinin hangi paketi beklediğini anlayabilmesi için mesajı da buna göre yazabilirsiniz.

> 10482 numaralı siparişinizin ikinci paketi yola çıktı. Bu pakette hediye kutunuz bulunuyor. Takip numarası TEST-102.

[Paketleri sipariş kalemleriyle eşleştirme örneğini inceleyin](/tr/hizmetler/api-development/portfoy).

## Çift mesajın kaynağını nasıl bulabilirsiniz?

Destek talebini incelerken aynı saat aralığı için taşıyıcının bildirim geçmişini, mağazanın işlem kayıtlarını ve mesaj sağlayıcısının gönderim geçmişini yan yana açın. Her kayıtta hangi paketin yer aldığını ve saatlerin aynı zaman diliminde gösterildiğini doğrulayın.

| Gördüğünüz kayıt | İlk kontrol edeceğiniz yer |
|---|---|
| Aynı olay iki kez gelmiş, iki mesaj kaydı açılmış. | Mağaza tekrar gelen olayı nasıl tanıyor? |
| Tek olay gelmiş, biri mağazadan diğeri kargo firmasından iki mesaj gitmiş. | İki sistemde de aynı aşama için müşteri bildirimi açık mı? |
| Mağazada tek mesaj kaydı var, mesaj sağlayıcısında iki gönderim görünüyor. | İlk gönderimin sonucu belli olmadan ikinci istek yapılmış mı? |
| Aynı siparişte iki farklı takip numarası var. | İki ayrı paket gerçekten yola çıkmış mı? Mesajlarda paket ayrımı anlaşılabiliyor mu? |

Teknik ekibin ilk sorusu, **“İlk kez hangi adımda bir kayıt ikiye dönüşüyor?”** olmalı. Örneğin hem mağaza hem taşıyıcı müşteriye mesaj gönderiyorsa mağazadaki tekrar kontrolünü değiştirmek sorunu çözmez. Hangi aşamada hangi tarafın müşteriyi bilgilendireceğini belirlemek gerekir.

[[PAKSOFT_CTA:middle]]

## Tekrarlanan webhook nasıl yönetilir?

Bir olayın tekrar işlenmesiyle ikinci bir sipariş, stok hareketi veya mesaj oluşmasını engelleyen tasarıma teknik ekipler *idempotent işlem* der. Bunu iki ayrı kontrolle değerlendirebilirsiniz.

**Gelen olayın kimliği.** Sağlayıcının yeniden denemelerde sabit tuttuğu bir kimlik varsa entegrasyon bunu sağlayıcı ve hesap bilgisiyle birlikte saklayabilir. İki istek aynı anda geldiğinde yalnızca birinin yeni kayıt oluşturabilmesi için veritabanında benzersizlik kuralı kullanılabilir. Her gönderim denemesine ayrı numara veren sağlayıcılarda bu numara tek başına yeterli olmaz.

**Müşteriye gidecek mesajın durumu.** İlk bildirim kaydedildikten sonra mesaj gönderimi yarıda kalabilir. Bu durumda tekrar gelen olayı görmezden gelmek müşteriyi habersiz bırakabilir. İlk mesajın beklemede mi, gönderilmiş mi, yoksa sonucu belirsiz mi olduğunu kontrol edin. Gönderim sonucu belirsizse sağlayıcının sunduğu sorgulama imkânıyla ilk denemeyi doğrulayın.

Aynı paketin iki farklı günde yeniden dağıtıma çıkabileceğini de hesaba katın. “Bu pakete daha önce dağıtım mesajı gitti” kuralı ikinci günün geçerli bildirimini engelleyebilir. Ayrı dağıtım girişimlerini nasıl tanıyacağınızı taşıyıcının sunduğu alanlara göre belirleyin.

## Bildirimler yanlış sırada gelirse ne olur?

Bir paketin saat 15.40’ta teslim edildiğini düşünün. Teslimat bilgisi mağazaya 15.41’de ulaşıyor. Saat 09.00’da oluşan “Dağıtıma çıktı” hareketi ise gecikerek 15.45’te geliyor.

Son gelen bildirimi doğrudan ekrana yazarsanız müşteri teslim aldığı paketi yeniden yolda görür. Entegrasyonun olayın gerçekleştiği zamanı, varsa sağlayıcının sıra numarasını ve güncel paket durumunu birlikte değerlendirmesi gerekir.

![Sabah 09.00’daki dağıtım hareketi 15.45’te ulaşsa da 15.40’ta teslim edilen paketin güncel durumu korunuyor.](/images/blog/api-development/webhook-geciken-kargo-hareketi.webp)

Eski hareketi geçmişe ekleyebilir, güncel durumu “Teslim edildi” olarak koruyabilirsiniz. Taşıyıcı bir teslimat düzeltmesi veya iade bildiriyorsa bunu ayrı değerlendirin. Bilgiler çelişiyorsa müşteriye yeni mesaj göndermeden önce taşıyıcının güncel kaydını sorgulayın.

## Webhook ile API sorgusu arasındaki fark nedir?

Webhook kullanıldığında değişikliği taşıyıcı bildirir. API sorgusunda ise mağaza, belirli bir paketin güncel durumunu taşıyıcıdan ister. İki yöntem aynı bağlantıda birbirini tamamlayabilir.

Örneğin mağaza panelinde dün etiketi oluşturulmuş ancak hâlâ hareket görünmeyen gönderileri listeleyin. Taşıyıcının API’si izin veriyorsa bu paketlerin son durumunu sorgulayın. Paket teslim edilmişse mağaza kaydını güncelleyin. Arada kaçırılan tüm mesajları sırayla göndermek müşteriye teslimattan sonra “Kargonuz yola çıktı” mesajı ulaşmasına neden olabilir.

Kontrol sıklığını taşıyıcının sorgu sınırlarına ve müşteriye ne kadar güncel bilgi sunmanız gerektiğine göre belirleyin. [Webhook ve düzenli API sorgusu seçeneklerini karşılaştırın](/tr/hizmetler/api-development/teknoloji).

## Canlıya geçmeden önce beş senaryoyu deneyin

Gerçek müşterilere mesaj göndermeyen bir test ortamında aşağıdaki sonuçları kontrol edin.

1. **Aynı olay iki kez gelir.** İstekler aynı anda ulaşsa bile tek mesaj kaydı oluşur.
2. **İki paket aynı aşamaya gelir.** TEST-101 ve TEST-102 ayrı ayrı güncellenir.
3. **Eski hareket geç gelir.** Teslim edilmiş paket tekrar yolda görünmez.
4. **Webhook ulaşmaz.** Desteklenen bir API sorgusuyla eksik hareket bulunur ve mağaza kaydı düzeltilir.
5. **Mesaj gönderimi yarıda kalır.** Ekip ilk denemenin sonucunu inceleyebilir. Belirsiz durumdaki mesaj otomatik olarak ikinci kez gönderilmez.

Teknik ekibinizden her test için mağazadaki paket durumunu, oluşturulan mesaj kaydı sayısını ve mesaj sağlayıcısına giden istekleri birlikte göstermesini isteyin. Böylece müşterinin gördüğü sonuçla sistemin kaydettiği işlemi karşılaştırabilirsiniz.

## Kargo bildirimlerinizi birlikte inceleyelim

PakSoft’a ilk talebinizi iletirken mağaza altyapınızı, kullandığınız kargo firmasını ve bildirimin hangi aşamada tekrarlandığını belirtin. Örneğin “Tek paketli siparişlerde müşteriye iki kez yola çıktı mesajı gidiyor. Mağaza panelinde tek gönderi görünüyor.” açıklaması ilk inceleme için yeterlidir.

[PakSoft ile kargo entegrasyonunuzu görüşün](/tr/start-project?service=api-development)

[[PAKSOFT_CTA:closing]]

## Teknik kaynaklar

- [Shopify — Webhook bildirimleri, olay sırası ve eksik kayıtların kontrolü](https://shopify.dev/docs/apps/build/webhooks)
- [Stripe — Webhook teslimatı, yeniden denemeler ve tekrarlanan olaylar](https://docs.stripe.com/webhooks)

Bu belgeler farklı platformların webhook uygulamalarını açıklar. Kendi kargo firmanızın olay kodları, tekrar deneme süreleri ve sorgulama seçenekleri için firmanın teknik belgelerini esas alın.
