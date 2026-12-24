WhatsApp bot, işletmenize WhatsApp üzerinden gelen mesajları belirlediğiniz kurallara göre yanıtlayan, gerektiğinde ek soru soran ve bağlı olduğu sistemlerden bilgi alabilen bir yazılımdır. Örneğin bir mağazanın çalışma saatlerini paylaşabilir, belirli bir şubedeki stok durumunu kontrol edebilir veya görüşmeyi satış ekibine aktarabilir.

Botun nasıl çalıştığını anlamak için bir müşterinin şu mesajını düşünün.

> Bugün alabilir miyim?

Müşteri ürünü bugün sipariş etmek mi istiyor, mağazadan teslim almayı mı düşünüyor, yoksa daha önce verdiği siparişi mi soruyor? Bu aşamada “Evet, bugün alabilirsiniz” demek yanlış bir teslimat sözüne dönüşebilir. İyi tasarlanmış bir bot önce hangi soruyu yanıtlayacağını netleştirir.

[[PAKSOFT_CTA:early]]
## Otomatik yanıt ile WhatsApp chatbot arasındaki fark nedir?

Bir işletmenin mesai dışında gelen her mesaja “Mesajınızı aldık, sabah size döneceğiz” diye yanıt verdiğini düşünün. Amaç müşteriye ne zaman dönüş yapılacağını bildirmekse bu basit otomatik yanıt yeterli olabilir.

Bir sohbet botu ise müşterinin verdiği cevaba göre bir sonraki adımı seçebilir. “Mağazadan teslim” diyen müşteriye şube sorarken “Kargoyla gelsin” diyen kişiye gönderim seçeneklerini gösterebilir. İki durumda da konuşma aynı mesajla başlar, farklı bilgilerle devam eder.

| Müşterinin ihtiyacı | Uygun başlangıç | Önceden hazırlanacak bilgi |
| --- | --- | --- |
| Mesai dışında ne zaman dönüş yapılacağını öğrenmek | Otomatik yanıt | Çalışma saatleri |
| Doğru şubeye ulaşmak | Seçenekli konuşma | Şubeler ve iletişim bilgileri |
| Bir ürünün belirli şubede olup olmadığını öğrenmek | Stok sorgusu | Ürün kodu, şube ve güncel stok kaydı |
| Ürünü kendi adına ayırtmak | Onaylı rezervasyon işlemi veya ekip desteği | Ayırma yetkisi ve kayıt sonucu |

Hangi yaklaşımın uygun olduğunu anlamak için ekibinizin yanıt vermeden önce yaptığı işe bakın. Çalışanınız her defasında aynı metni gönderiyorsa hazır yanıtla başlayabilirsiniz. İki farklı ekranı kontrol ediyorsa botun da o bilgilere nasıl ulaşacağını planlamanız gerekir.

## WhatsApp bot nasıl çalışır? Bir mağaza konuşmasını izleyelim

Aşağıdaki temsili örnekte bir müşteri, internette gördüğü kahve değirmenini aynı gün mağazadan almak istiyor.

**Müşteri** — Bugün alabilir miyim?

**Bot** — Mağazadan teslim almak mı istiyorsunuz, yoksa adresinize teslimatı mı soruyorsunuz?

**Müşteri** — Mağazadan alacağım. Kadıköy’e gelebilirim.

**Bot** — Hangi ürüne bakıyorsunuz? Ürün bağlantısını gönderebilirsiniz.

**Müşteri** — Siyah el değirmeni. İki boyu vardı, küçük olanı istiyorum.

**Bot** — Küçük boy siyah el değirmeni Kadıköy şubesinde stokta görünüyor. Ürünü ayırtmak için mağaza ekibiyle görüşmek ister misiniz?

Bu kısa konuşmanın arkasında dört ayrı adım var.

1. **Talebi anlama.** Bot, müşterinin adrese teslimat ile mağazadan teslim seçeneklerinden hangisini sorduğunu öğrenir.
2. **Eksik bilgiyi tamamlama.** Müşteri şubeyi zaten söylediği için bot doğrudan ürünü sorar.
3. **Kaydı kontrol etme.** Ürün, renk ve boy bilgisi tek bir ürün koduyla eşleşirse o şubenin stok kaydı sorgulanır. Birden fazla eşleşme varsa müşteriye seçenek sunulur.
4. **Yetki sınırında durma.** Bu örnekte bot stok bilgisini okuyabiliyor. Ürün ayırma işlemini mağaza çalışanı yapıyor.

Son adım müşterinin mağazaya boşuna gitmesini önlemek açısından önemlidir. Stok ekranında bir ürün görünse bile başka bir müşteri o ürünü satın alabilir. “Sizin için ayırdık” mesajı ancak rezervasyon kaydı doğrulandıktan sonra gönderilmelidir.

## Yapay zekâ hangi aşamada işe yarar?

“Küçük siyah değirmen”, “siyahın ufak boyu” ve “şu mini olan” aynı ürünü ifade edebilir. Bir yapay zekâ modeli, konuşmanın önceki mesajlarından yararlanarak bu ifadeleri ürün kataloğundaki seçeneklerle eşleştirmeye yardımcı olabilir.

Ancak iki benzer model varsa yanlış ürünü seçme ihtimali vardır. Böyle bir durumda iki ürünün görselini veya ayırt edici özelliğini göstermek, müşteriden uzun bir açıklama istemekten daha kolay olabilir.

Yapay zekâya ihtiyacınız olup olmadığını sınamak için aynı sorunun farklı biçimlerde yazıldığı birkaç gerçek mesajı kişisel bilgilerden arındırın. Önce basit seçeneklerle deneyin. Müşteriler doğru seçeneği kolayca bulabiliyorsa bu akışı koruyun. Sık sık menünün dışına çıkıyorlarsa serbest metni anlamaya yönelik bir deneme yapın.

[[PAKSOFT_CTA:middle]]

## WhatsApp Business API ne işe yarar?

API, WhatsApp üzerinden gelen mesajlarla işletmenizin yazılımı arasında bağlantı kurmak için kullanılan bir arayüzdür. Örneğimizde mesajın bot yazılımına ulaşması bu bağlantının işidir. Kadıköy şubesindeki değirmen sayısını öğrenmek için ayrıca mağazanın stok sistemine erişmek gerekir.

Bu yüzden bir kurulum teklifi alırken “WhatsApp bağlantısı dâhil mi?” sorusunun yanına “Şube stoklarını hangi sistemden okuyacağız?” sorusunu da ekleyin. Hesap ve bağlantı hazırlıklarını [WhatsApp Business API entegrasyonu](/tr/hizmetler/whatsapp-business-api) sayfasında inceleyebilirsiniz.

## Müşteri ertesi gün tekrar yazarsa ne olur?

WhatsApp Business Platform’da müşterinin gönderdiği her yeni mesaj 24 saatlik müşteri hizmetleri süresini yeniden başlatır. Bu süre içinde işletme, müşteriye mesaj şablonu kullanmadan yanıt verebilir. Süre dolduğunda işletmenin yeniden mesaj göndermesi için onaylı bir şablon gerekir.

Örneğin müşteri pazartesi 14.00’te yazdıktan sonra 17.00’de ürünün rengini de belirtirse hesaplama son mesajdan başlar. Arada başka müşteri mesajı gelmezse salı 16.00’da süre hâlâ açıktır. Salı 18.00’de ise dolmuştur. Müşteri salı 18.05’te yeniden yazarsa yeni bir süre başlar.

[[WHATSAPP:window]]

İşletmenin sonradan kampanya göndermesi ayrı bir konudur. Müşterinin stok sormasını kampanya izni olarak değerlendirmeyin. İzin, iletişimden çıkma ve otomatik yanıttan bir kişiye ulaşma koşulları için [WhatsApp’ın resmî işletme mesajlaşma politikasını](https://whatsappbusiness.com/policy/) inceleyebilirsiniz.

## İlk botunuzu nasıl test edebilirsiniz?

Küçük bir ürün grubuyla başlayın. Aynı müşteri sorusunu farklı koşullarda deneyin ve beklenen sonucu önceden yazın.

| Deneme | Beklenen davranış |
| --- | --- |
| Müşteri şubeyi ilk mesajında söylüyor | Bot şubeyi tekrar sormadan eksik ürün bilgisine geçer. |
| Aynı tanıma iki ürün uyuyor | Müşteriden seçim ister. |
| Stok sistemi yanıt vermiyor | Stok bilgisini doğrulayamadığını açıklar ve şubeye ulaşma yolu sunar. |
| Müşteri “Biriyle görüşebilir miyim?” diyor | Menüye dönmeye zorlamadan temsilciye ulaşma seçeneği sunar. |
| Rezervasyon sonucu henüz gelmedi | Ürünün ayrıldığını söylemez. |

İlk değerlendirmede kaç mesaj gönderildiğine ek olarak müşterinin aradığı bilgiye ulaşıp ulaşmadığını inceleyin. Örneğin on görüşmenin sekizinde bot yanıt vermiş, ancak yalnızca beşinde doğru şubenin stok bilgisi gösterilmiş olabilir. Bu temsili örnekte önce kalan beş görüşmeye bakın. Ürün mü eşleşmedi, müşteri şube seçimini mi bıraktı, yoksa bağlantı mı kesildi? Her sorun farklı bir düzeltme gerektirir.

## İlk olarak hangi soruyu otomatikleştirmelisiniz?

Ekibinizin sık yanıtladığı, bilgi kaynağı belli ve sonucu kontrol edilebilir bir soru seçin. O soruya verdiğiniz yanıtın hangi durumda değiştiğini yazın. Ardından çalışanınızın devralması gereken ilk noktayı işaretleyin. Bu üç bilgiyle ilk denemenin kapsamını belirleyebilirsiniz.

Kendi mağazanız için benzer bir akış planlıyorsanız [PakSoft’un WhatsApp bot geliştirme hizmetini](/tr/hizmetler/whatsapp-bots) inceleyin. İlk görüşmeye kişisel bilgileri çıkarılmış bir örnek konuşma ve yanıtı kontrol ettiğiniz ekranın adını getirmeniz yeterli.

[[PAKSOFT_CTA:closing]]
