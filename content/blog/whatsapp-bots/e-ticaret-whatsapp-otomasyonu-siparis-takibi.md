“Kargom teslim edildi görünüyor ama kutuda yalnızca fincanlar vardı. Kahve makinem nerede?”

Bu mesajı alan bir mağaza çalışanı önce siparişin kaç pakete ayrıldığına bakar. Ardından kahve makinesinin hangi pakette olduğunu ve kargo firmasının o paket için kaydettiği son hareketi kontrol eder. WhatsApp üzerinden sipariş takibi sunmak isteyen bir mağazanın da bu üç bilgiyi bir araya getirmesi gerekir.

WhatsApp otomasyonu, müşterinin mesajını veya mağazada gerçekleşen bir işlemi başlangıç noktası alarak belirli adımları yürüten bir sistemdir. Sipariş takibinde bu adımlar müşteriyi doğrulamayı, ilgili gönderiyi bulmayı ve kargo kaydını anlaşılır bir cümleye çevirmeyi içerir. Bu rehberde iki paketli bir sipariş üzerinden her adımı inceleyelim.

[[PAKSOFT_CTA:early]]
## Müşteri mi soracak, mağaza mı haber verecek?

Önce hangi durumda konuşmayı kimin başlatacağını seçin. Müşteri “Kargom nerede?” yazdığında bot o anki durumu sorgulayabilir. Mağaza ise paket taşıyıcıya geçtiğinde müşteriye kendiliğinden haber vermek isteyebilir. İkinci akışta bildirimi hangi kaydın başlatacağı, kime gönderileceği ve aynı bildirimin nasıl tekrar önleneceği de önem kazanır.

İlk denemede müşterinin başlattığı sorguyla ilerleyebilirsiniz. Böylece gönderi kayıtlarını ve yanıtları küçük bir örnek grubunda kontrol edersiniz. Kayıtların güvenilirliğinden emin olduğunuzda hangi gelişmelerin ayrıca bildirim gerektirdiğine karar verebilirsiniz.

WhatsApp Business Platform’da her yeni müşteri mesajıyla 24 saatlik müşteri hizmetleri süresi yeniden başlar. Bu süre dışında mesaj göndermek için onaylı bir şablon gerekir. İşletmenin başlattığı bildirimlerde alıcının iznini kontrol edin ve iletişimi durdurma taleplerini uygulayın. Sipariş takibi isteyen bir müşterinin kampanya da almak istediğini varsaymayın. Ayrıntıları [WhatsApp’ın işletme mesajlaşma politikasında](https://whatsappbusiness.com/policy/) bulabilirsiniz.

## Bir siparişin hangi kayıtlarına ihtiyacınız var?

Mağazanızdan biri tek paketli, diğeri iki paketli iki deneme siparişi oluşturun. Destek ekibinden her siparişi yalnızca kullandığı ekranlara bakarak açıklamasını isteyin. Çalışanınız ikinci paketi bulmak için depoyu arıyorsa otomasyondan önce çözmeniz gereken bir veri eksikliği olabilir.

| Kayıt | Yanıtladığı soru | Bilgi eksikse ne yapılır? |
| - | - | - |
| Müşteri ve sipariş eşleşmesi | Bu kişi siparişi görüntüleyebilir mi? | Sipariş ayrıntılarını göstermeden doğrulama yolu sunun. |
| Ürün ve paket eşleşmesi | Hangi ürün hangi kolide? | Ürünün hangi pakette olduğunu tahmin etmeyin. |
| Taşıyıcı ve takip kaydı | Kargo firması hangi paketi teslim aldı? | Etiket oluştuğunu teslim alma olarak yorumlamayın. |
| Son hareketin zamanı | Güncelleme ne zaman kaydedildi? | Eski hareketi güncel durum gibi sunmayın. |

ikas, Shopify veya WooCommerce kullanıyorsanız bu tabloyu mağazanızdaki gerçek sipariş ekranıyla karşılaştırın. Panelde gördüğünüz bir alanın bot bağlantısı üzerinden de okunabildiğini test edin. Kargo bilgisi ayrı bir uygulamadaysa hangi uygulamanın ürünleri paketlerle eşleştirdiğini ayrıca belirleyin.

## İki paketli bir sipariş WhatsApp’ta nasıl görünür?

Temsili mağazamızda fincanlar İstanbul’dan, kahve makinesi ise başka bir depodan gönderiliyor. Fincanları taşıyan paket salı sabahı teslim edilmiş. Makinenin son kaydı aynı gün saat 11.20’de aktarma merkezinde oluşturulmuş.

**Müşteri** — Fincanlar geldi ama makine yok. Eksik mi gönderdiniz?

**Bot** — Hangi ürünün hangi paketle gönderildiğini kontrol edebilmem için önce mağaza hesabınızdan siparişinizi doğrulayın.

Bu örnekte müşteri doğrulamayı mağazanın kendi ekranında tamamlıyor. Bot, müşterinin erişebildiği siparişler arasından ilgili kaydı buluyor. Birden fazla sipariş eşleşirse seçim istiyor.

**Bot** — Siparişiniz iki paket hâlinde gönderilmiş. Fincanlar teslim edilmiş. Kahve makineniz ikinci pakette. Kargo firmasının son kaydı bugün saat 11.20’de aktarma merkezinde görünüyor.

**Müşteri** — Bugün elime ulaşır mı?

**Bot** — Kargo firması henüz teslimat saati paylaşmamış. İsterseniz ikinci paketin hareketlerini takip edebilir veya destek ekibine ulaşabilirsiniz.

Burada müşterinin ilk sorusu yanıtlandı. Makinenin ayrı gönderildiği biliniyor. İkinci soru içinse elde yeterli bilgi yok. Bu iki sonucu ayrı kaydetmek, ekibin hangi noktada daha iyi kargo verisine ihtiyaç duyduğunu gösterir.

[[PAKSOFT_CTA:middle]]

## Kargo kayıtları çelişirse ne söylenmeli?

Mağaza panelinde “Gönderildi” yazarken kargo firmasının ekranında yalnızca etiket kaydı bulunabilir. Ekibinizin aynı durumda kullanacağı ifadeyi önceden belirleyin. Aşağıdaki örnekleri kendi kayıt adlarınıza göre uyarlayabilirsiniz.

- **Etiket hazır** — “Kargo etiketiniz oluşturuldu. Paketin taşıyıcıya teslim edildiğine dair henüz bir kayıt görünmüyor.”

- **Bağlantı kesildi** — “Kargo firmasından şu anda güncel bilgi alamıyorum. Biraz sonra tekrar deneyebilir veya ekibimize ulaşabilirsiniz.”

- **Teslim kaydına itiraz var** — “Kargo kaydında paket teslim edilmiş görünüyor. Paketi almadığınızı ekibimize iletmemi ister misiniz?”

Son durumda müşteriye aynı takip bağlantısını tekrar göndermek sorunu çözmez. Müşteri onay verirse hangi pakete itiraz ettiğini ve son taşıyıcı kaydını destek ekibine iletin. Talep numarasını ancak kayıt oluştuğunda paylaşın.

## Aynı bildirim iki kez gelirse ne yapmalı?

Kargo firmasından aynı paket için iki kez “Dağıtıma çıktı” bilgisi geldiğini düşünün. İki kaydın da aynı dağıtım hareketine ait olduğunu doğrulayabiliyorsanız müşteriye tek bildirim gönderin. İkinci kayıt ertesi gün yapılan yeni bir dağıtım denemesine aitse bu kez müşteriye iletilecek yeni bir gelişme olabilir.

Bu ayrımı yapabilmek için paket numarasıyla birlikte hareketin kimliğini veya gerçekleşme zamanını kontrol edin. Sisteme geç ulaşan eski bir kayıt, daha yeni bir teslim bilgisinin üzerine yazılmamalı. İlk denemelerde olayların gerçekleşme sırasını değiştirerek botun hangi mesajı hazırladığını gözlemleyin.

[[WHATSAPP:movements]]

## Yayına almadan önce altı deneme yapın

1. Başka bir test hesabının sipariş numarasını girin. Doğrulama olmadan ürün, adres veya takip bilgisi görünmemeli.

2. İki paketli siparişte yalnızca ilk paketi teslim edildi olarak işaretleyin. Diğer paket kendi durumunu korumalı.

3. Ürün ve paket eşleşmesini kaldırın. Bot hangi kolide hangi ürünün olduğunu tahmin etmemeli.

4. Aynı kargo hareketini iki kez işleyin. İkinci bildirim oluşmamalı.

5. Teslim kaydından sonra eski bir aktarma kaydı gönderin. Güncel durum geriye gitmemeli.

6. Temsilci görüşmeyi devraldığında müşterinin yeni mesajını deneyin. Otomatik yanıtlar temsilcinin konuşmasını kesmemeli.

Bu denemeleri ekibinizle planlamak için [WhatsApp bot geliştirme sürecini](/tr/hizmetler/whatsapp-bots/surec) inceleyebilirsiniz.

## Sipariş takibinin işe yaradığını nasıl ölçersiniz?

Örnek bir haftada 100 takip sorgusu başladığını düşünün. Bunların 80’inde doğrulama tamamlanıyor, 68’inde doğru paketin durumu müşteriye gösteriliyor. Doğrulamayı tamamlayanlar içindeki başarı oranı %85. Başlayan tüm sorgulara göre ise oran %68.

Bu temsili hesap iki ayrı inceleme alanı gösterir. İlk 20 sorguda müşterilerin doğrulamayı nerede bıraktığına bakın. Sonraki 12 sorguda paket eşleştirmesini, kargo bağlantısını ve destek taleplerini inceleyin. Ayrıca doğru durum gösterildikten sonra aynı paket için yeniden yazanları sayın. Bu sayı, müşterinin aldığı açıklamayı yeterli bulup bulmadığını araştırmanıza yardımcı olur.

## Mağazanızda ilk adımı nasıl atabilirsiniz?

Yakın zamanda ekibinizi en çok uğraştıran bir kargo sorusunu seçin. Müşteri bilgilerini kaldırıp soruyu, yanıtı bulduğunuz ekranı ve müşteriye verdiğiniz cevabı yan yana yazın. Yanıtı bulmak için hangi bilgilerin eksik kaldığına bakın.

Bu örneği [PakSoft WhatsApp Bot Geliştirme](/tr/hizmetler/whatsapp-bots) ekibiyle paylaşarak ilk sorgunun kapsamını belirleyebilirsiniz. Mağaza ve mesajlaşma sistemleri arasındaki bağlantı için [WhatsApp Business API entegrasyonu](/tr/hizmetler/whatsapp-business-api) sayfasını inceleyebilirsiniz.

[[PAKSOFT_CTA:closing]]
