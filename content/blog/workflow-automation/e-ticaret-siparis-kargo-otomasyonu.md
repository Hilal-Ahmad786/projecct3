“Paketi teslim aldım ama siparişimdeki ikinci ürün yok. Bir hata mı oldu?”

Müşterinizin aldığı mesajda “Siparişiniz teslim edildi” yazıyorsa bu soruyu sorması çok doğal. Oysa ikinci ürün başka bir depodan yarın çıkacak olabilir. Bu durumda sorun, ilk paketin teslim bilgisinin siparişin tamamına uygulanmasıdır.

Sipariş otomasyonu hangi ürünün hangi pakete gireceğini, kargo otomasyonu ise o paketin taşıyıcıya ne zaman teslim edildiğini ve müşteriye ne zaman ulaştığını izleyebilir. İki kaydı birbirine bağlamak için önce **sipariş numarasıyla paket numarasını ayrı tutun**.

[[PAKSOFT_CTA:early]]
## Bir sipariş, iki depo, iki teslimat

Örnek bir mağazada müşteri iki kutu hurma ve bir hediye kutusu satın alıyor. Hurmalar İstanbul’dan, hediye kutusu Ankara’dan çıkacak. Mağaza panelindeki sipariş numarası her iki depo için de aynı.

| Sipariş | Paket | İçerik | Son doğrulanan durum |
| --- | --- | --- | --- |
| 10482 | P1 | 2 kutu hurma | Müşteriye teslim edildi |
| 10482 | P2 | 1 hediye kutusu | Etiket oluşturuldu |

Bu anda mağazanın göstereceği en açıklayıcı bilgi **“2 paketten 1’i teslim edildi”** olur. İkinci paketin takip numarası hazır olsa bile taşıyıcının paketi aldığı henüz doğrulanmadı.

Müşteri hizmetleri de aynı ekrandan hangi ürünün hangi pakette olduğunu görebilirse müşteriye şu yanıtı verebilir.

> İki kutu hurmanız teslim edildi. Hediye kutunuz Ankara depomuzdan ayrı bir paketle gönderilecek. Kargo firması paketi teslim aldığında takip bağlantısını paylaşacağız.

## Siparişten teslimata kadar beş karar

### 1. Hangi siparişler depoya gidecek?

Önce ödeme yöntemine göre hazırlık koşulunu belirleyin. Örneğin kartla ödenen siparişlerde ödeme onayı beklenebilir. Kapıda ödemeli siparişlerde ise mağazanızın sipariş doğrulama kuralı geçerli olabilir.

Depoya iletilecek kayıtta sipariş numarası, ürün kodu, adet ve sevk noktası bulunsun. Aynı ürün iki depodan çıkacaksa her deponun hazırlayacağı miktarı ayrı kaydedin.

### 2. Siparişin tüm ürünleri bir pakete atandı mı?

Örneğimizde P1 teslim edildiği sırada Ankara deposu henüz P2 kaydını açmamış olabilir. Sistem yalnızca mevcut paketlere bakarsa tek paketin teslim edildiğini görür ve siparişi yanlışlıkla kapatabilir.

![Bir hediye kutusu henüz pakete atanmadığı için sipariş açık kalıyor.](/images/blog/workflow-automation/bolunmus-siparis-depo.webp)

Bu yüzden her sipariş kalemi için şu hesabı yapın.

**Pakete atanmamış adet = Sipariş edilen adet − Onaylanmış iptal adedi − Geçerli paketlere atanmış adet**

Hediye kutusu için hesap 1 − 0 − 0 = 1 çıkar. Henüz bir paket kaydı olmasa da bekleyen ürünü görebilirsiniz. Sonuç sıfırın altındaysa aynı ürün birden fazla pakete yanlışlıkla atanmış olabilir. Bu kaydı depo sorumlusuna yönlendirin.

### 3. Etiket oluşturulduktan sonra hangi olay beklenecek?

Kargo firmasıyla kullandığınız bağlantıda hangi durumun fiziksel teslim almayı doğruladığını belirleyin. Müşteriye “Paketiniz yola çıktı” mesajını bu bilgi geldiğinde gönderin.

![Müşteri bildirimi, taşıyıcının teslim alma kaydından sonra gönderiliyor.](/images/blog/workflow-automation/kargo-takip-bildirim.webp)

Taşıyıcının veri akışında teslim alma bilgisi yoksa depo çıkış kaydını veya teslim tutanağını kontrol edecek bir sorumlu belirleyin. Takip ekranında hareket görünmediğinde paketin nerede olduğunu kesinmiş gibi bildirmeyin.

### 4. Aynı bilgi tekrar gelirse ne olacak?

Taşıyıcı P1 için aynı teslimat bilgisini iki kez ilettiğinde müşteri ikinci bir mesaj alırsa P2’nin de geldiğini düşünebilir. Gönderilen bildirimleri sipariş, paket ve bildirim türüyle birlikte kaydedin. Aynı paketin aynı teslimatına ait bildirimi tekrar göndermeyin.

Gecikmeli kayıtları da sınayın. Teslim edilmiş bir paket için daha eski bir “Dağıtıma çıktı” kaydı gelirse olayın gerçekleştiği saati kontrol edin. Çelişkiyi çözemiyorsanız müşteriye yeni bir durum iletmeden önce taşıyıcıdan doğrulama isteyin.

### 5. Sipariş ne zaman tamamlanacak?

Örnekte iki koşulun birlikte sağlanmasını bekleyin. Gönderilmesi gereken her ürün doğru miktarda bir pakete atanmış olmalı ve ilgili paketlerin tamamı teslim edilmiş olmalı. Tüm ürünler iptal edildiyse siparişi “İptal edildi” olarak kapatın. İade sürecini ayrıca izleyin.

[PakSoft’un örnek sipariş ve kargo iş akışlarını inceleyin](/tr/hizmetler/workflow-automation/portfoy).

## Gün sonunda hangi kayıtlar ekibin önüne gelmeli?

Depo kapanışında her siparişi tek tek açmak yerine aşağıdaki durumlara göre bir kontrol listesi oluşturabilirsiniz.

| Durum | İlk kontrol | Sorumlu |
| --- | --- | --- |
| Hazırlık süresi geçti, ürün pakete atanmadı | Stok ve depo ataması | Depo sorumlusu |
| Planlanan alım saati geçti, taşıyıcı kaydı yok | Çıkış alanı ve teslim tutanağı | Sevkiyat ekibi |
| Taşıyıcı paketi aldı, mağazada takip bağlantısı yok | Paket numarası ve aktarım kaydı | Entegrasyon sorumlusu |
| Mağazada sipariş tamamlandı, bir paket hâlâ yolda | Paket içerikleri ve teslim kayıtları | Operasyon ekibi |

Bekleme süresini belirlerken taşıyıcının alım takvimini kullanın. Cuma günü son araç çıktıktan sonra hazırlanan bir paketin ilk kontrol saati, bir sonraki planlı alıma göre belirlenebilir.

[[PAKSOFT_CTA:middle]]
## Kurulumu canlı siparişlerle kullanmadan önce sınayın

Örnek kayıtlarla aşağıdaki dört denemeyi yapın. İlk denemelerde bildirimleri ekibinizin kontrol ettiği bir adrese yönlendirin.

1. **P2 henüz oluşturulmadı.** P1 teslim edildiğinde hediye kutusu bekleyen ürünler arasında kalıyor mu?
2. **P1 için teslimat bilgisi iki kez geldi.** Müşteriye yalnızca bir teslimat bildirimi gidiyor mu?
3. **Müşteri hediye kutusunu iptal etti.** İptal onaylandığında depo hazırlığı duruyor ve kalan ürünlerin teslim durumu korunuyor mu?
4. **P2 önce teslim edildi.** Sistem paketlerin geliş sırası değiştiğinde de siparişi açık tutuyor mu?

Mağazanız paket içeriğini dışarı aktaramıyorsa ilk aşamada eksik kayıtları listeleyip son kararı depo ekibine bırakabilirsiniz. [Bağlantı seçeneklerini karşılaştırın](/tr/hizmetler/workflow-automation/teknoloji).

## Otomasyonun işe yaradığını nasıl ölçersiniz?

Bir hafta boyunca birden fazla pakete bölünen siparişleri ayrı izleyin. Son paket ulaşmadan tamamlandı görünen siparişleri sayın. Bu sayıyı aynı dönemde bölünen toplam sipariş sayısına bölün.

Örneğin 40 bölünmüş siparişin 3’ü erken kapandıysa oran %7,5’tir. Bu temsili hesabı kurulumdan sonra benzer bir dönem için tekrarlayın. Ayrıca ekibin yanlış uyarıları incelemek için harcadığı süreyi de kaydedin.

## İlk adım için bir sipariş yeterli

Yakın zamanda iki paketle gönderdiğiniz bir siparişi açın. Her ürünü kendi takip numarasıyla eşleştirebiliyor musunuz? İlk paket teslim edildiğinde müşterinin hangi mesajı aldığını görebiliyor musunuz?

Örnek takip numarası kontrolünü kendi bilgisayarınızda denemek için [n8n kurulumu rehberini](/tr/hizmetler/workflow-automation/blog/n8n-kurulumu-siparis-otomasyonu) kullanabilirsiniz.

Bu iki sorudan birini yanıtlamak için birkaç panel arasında dolaşıyorsanız ilk otomasyonunuzu o bilgileri bir araya getirmek için kurabilirsiniz. PakSoft ile görüşürken mağaza altyapınızı, taşıyıcılarınızı ve kontrol etmekte zorlandığınız adımı paylaşmanız yeterli.

[Mağazanız için iş akışı otomasyonu seçeneklerini inceleyin](/tr/hizmetler/workflow-automation).

[[PAKSOFT_CTA:closing]]
