## 1. İlk görüşmede hangi müşteri sorusunu ele alıyoruz?

Ekibinizin sık yanıtladığı üç mesajı seçin. İsim, telefon ve sipariş numarası gibi kişisel bilgileri çıkarın. Her mesajın yanına ekibin yanıtı nereden bulduğunu ve müşteriyle kaç kez yazıştığını ekleyin.

Örneğin “Kaç günde gönderiyorsunuz?” sorusunu mağazanızın teslimat koşullarıyla yanıtlayabilirsiniz. “Dünkü siparişim çıktı mı?” sorusunda ise belirli bir kayda bakmanız gerekir. Bu iki soruyu ayrı ele aldığımızda ilk sürüm için hangi hazırlıkların gerektiği ortaya çıkar.

**İlk görüşmenin çıktısı** birlikte seçtiğimiz bir müşteri sorusu, beklenen yanıt ve bu yanıtı sağlayacak bilgi kaynağıdır.

## 2. Botun nerede duracağını birlikte belirliyoruz

Sipariş takibi örneğinde müşteri kendi siparişinin güncel durumunu öğrenebildiğinde görev tamamlanır. Müşteri aynı konuşmada teslimat adresini değiştirmek de isteyebilir. Bu işlem için ekibinizin onayı gerekiyorsa botun konuşmayı kime ve hangi bilgilerle devredeceğini belirleriz.

Birden fazla açık sipariş, başarısız doğrulama ve mesai dışında gelen temsilci isteği için ayrı yanıtlar yazarız. Ekibiniz bu kısa konuşma örneklerini inceleyerek mağazanızın diline uymayan ifadeleri geliştirme başlamadan düzeltebilir.

Bu aşamada ilk sürümün kapsamını, sonraya bırakılan işleri ve her senaryonun hangi koşulda tamamlanmış sayılacağını yazılı hale getiririz.

## 3. Hesabı ve mağaza bağlantılarını hazırlıyoruz

Kullanmak istediğiniz WhatsApp numarasını, mevcut hesapları ve destek ekibinizin çalıştığı ekranı inceleriz. Hangi erişimi kimin sağlayacağını ve varsa dış onayları takvime ekleriz. Teknik kurulumun ayrıntılarını [WhatsApp Business API entegrasyonu](/tr/hizmetler/whatsapp-business-api) kapsamında değerlendirebiliriz.

Sipariş takibinde özellikle iki kaydı karşılaştırırız. Mağaza panelinde kargo etiketi oluşmuş olabilir. Taşıyıcının paketi teslim aldığını gösteren ilk hareket ise henüz görünmeyebilir. Böyle bir durumda müşteriye hangi bilginin aktarılacağını mağazanızın kullandığı durum kodlarına göre belirleriz.

**Örnek yanıt** “Kargo etiketiniz hazır. Paketin taşıyıcıya teslim edildiğine dair henüz bir kayıt görünmüyor.”

Bu yanıtı ancak ilgili kayıtları kontrol edebildiğimizde kullanırız. Taşıyıcı sistemine erişilemiyorsa sorgunun tamamlanamadığını açıkça belirtiriz.

## 4. Konuşmayı ekibinizle birlikte test ediyoruz

Deneme siparişleriyle botun verdiği yanıtı mağaza panelindeki kayıtla karşılaştırırız. Destek ekibiniz de kendisine yönlendirilen görüşmeyi kendi ekranında açarak hangi bilgilerin ulaştığını kontrol eder.

| Test durumu | Beklenen sonuç |
| --- | --- |
| Müşterinin iki açık siparişi var | Doğrulamadan sonra müşteri ilgili siparişi seçebilir. |
| Müşteri doğrulaması tamamlanmadı | Sipariş bilgisi gösterilmez. Müşteriye güvenli bir devam yolu sunulur. |
| Yalnızca kargo etiketi hazır | Bot, paketin taşıyıcıya teslim edildiğini söylemez. |
| Mağaza bağlantısı yanıt vermiyor | Müşteriye yeniden deneme veya destek seçeneği sunulur. |
| Temsilci görüşmeyi devraldı | Temsilci talep özetini görür. Bot otomatik yanıtları durdurur. |

Her denemede beklenen yanıtı ve gerçekleşen sonucu kaydederiz. Yanlış müşteriye bilgi gösterilmesi gibi kritik bir hata çıkarsa ilgili akışı kapalı tutar, düzeltmeden sonra aynı testi tekrarlarız.

## 5. Sınırlı kullanımla yayına başlıyoruz

İlk aşamada hangi talepleri botun karşılayacağını ve görüşmeleri kimin izleyeceğini kararlaştırırız. Örneğin sipariş durumu sorgularını açarken adres değişikliği ve iptal taleplerini mevcut destek ekibinde bırakabiliriz.

Yayına geçmeden önce ekibinizle bir kesinti denemesi de yaparız. Mağaza bağlantısı kullanılamadığında otomatik sorguyu kimin durduracağını ve gelen mesajların hangi ekrana düşeceğini kontrol ederiz. Böylece ilk gün sorun yaşandığında ekip hangi adımı atacağını bilir.

## İlk değerlendirmede hangi sonuçlara bakıyoruz?

Önce müşterinin nerede takıldığını buluruz. Örneğin doğrulamayı başlatan müşteriler sipariş seçimine ulaşamıyorsa ilk inceleyeceğimiz yer doğrulama adımıdır. Sorgu tamamlandığı hâlde müşteriler aynı soruyu tekrar soruyorsa yanıtın açıklığını gözden geçiririz.

| İncelenen konu | Karşılaştırdığımız kayıtlar | Olası iyileştirme |
| --- | --- | --- |
| Sorgunun tamamlanması | Başlatılan sorgular ve güncel durum gösterilen görüşmeler | Gereksiz soruyu kaldırmak |
| Ekibe ulaşma | Aktarım istekleri ve temsilcinin devraldığı görüşmeler | Yanlış kuyruğa giden talepleri düzeltmek |
| Yanıtın anlaşılması | Durum gösterildikten sonra aynı konuda gelen ek sorular | Kargo durumunu daha açık anlatmak |

İlk değerlendirme sonunda hangi değişikliğin önce yapılacağını ve sonucu nasıl kontrol edeceğimizi paylaşırız. Yeni bir işlem eklemek isterseniz gerekli erişimleri ve takvime etkisini ayrıca ele alırız.

## İlk görüşme için neler hazırlayabilirsiniz?

Mağaza adresinizi, kullandığınız sipariş sistemini, kişisel bilgileri çıkarılmış üç örnek soruyu ve görüşmeleri devralacak ekibi paylaşmanız yeterli. İlk görüşmede hangi soruyla başlayabileceğimizi ve teklif için hangi bilgilerin eksik kaldığını birlikte belirleyelim.

Diğer kullanım alanlarını [WhatsApp Bot Geliştirme](/tr/hizmetler/whatsapp-bots) sayfasında inceleyebilirsiniz.
