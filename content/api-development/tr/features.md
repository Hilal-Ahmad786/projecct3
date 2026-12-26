## Sipariş ve stok aktarımında hangi sistem esas alınır?

Yukarıdaki örnekte depo programı toplam miktarı gönderiyorsa ayrılan üç ürünü düşer, mağazaya dokuz adet aktarırız. Program satışa açık miktarı zaten dokuz olarak bildiriyorsa aynı üç ürünü tekrar düşmek mağazada altı adet görünmesine yol açar. Bu farkı canlıya geçmeden önce örnek ürünlerle test ederiz.

ERP entegrasyonunda sipariş ve stok bilgileri çoğu zaman ters yönde ilerler. Aşağıdaki tablo, bir mağaza için hazırlayabileceğimiz örnek kapsamı gösteriyor. Görev dağılımını ekibinizle birlikte netleştiriyoruz.

| Veri | Kaynak → Hedef | Aktarımı başlatan olay | Sorun çıkarsa kim kontrol eder? |
|---|---|---|---|
| Sipariş kalemleri | Mağaza → ERP | Ödeme onaylanır | Ürün kodunu e-ticaret ekibi kontrol eder. |
| Satışa açık stok | ERP → Mağaza | Depodaki kullanılabilir miktar değişir | Depo sorumlusu ayrılan miktarı doğrular. |
| Teklif talebi | Web formu → CRM | Müşteri formu gönderir | Satış ekibi olası mükerrer kaydı inceler. |
| Paket hareketi | Kargo firması → Mağaza | Taşıyıcı paketi teslim alır | Sevkiyat ekibi takip numarasını kontrol eder. |
| Fatura durumu | E-fatura sağlayıcısı → ERP | Belgenin durumu değişir | Muhasebe ekibi sağlayıcının yanıtını inceler. |

### İptal ve iadelerde stok ne zaman artmalı?

Müşteri ürünü kargoya verilmeden iptal ederse depoda ayrılan miktar serbest bırakılabilir. Kargoya verilmiş bir üründe ise iade talebinin açılması, ürünün tekrar satılabileceği anlamına gelmez. Deponuzun ürünü teslim alıp kontrol ettiği aşamayı esas alabiliriz.

İlk kurulumda iptal ve iadeleri ekibiniz yönetmeye devam edecekse bu işlemleri otomatik aktarımın dışında bırakırız. Hangi adımın kimde kaldığını teslim belgesinde gösteririz.

## CRM entegrasyonunda müşteri ve teklif nasıl eşleştirilir?

Aynı şirketin satın alma ekibi ortak bir e-posta adresi kullanabilir. Bu adresten “Miktarı 750 adede çıkarabilir miyiz?” mesajı geldiğinde hangi teklifin değişeceğini yalnızca gönderene bakarak belirlemek güçtür.

CRM kaydında şirket kimliğini ve teklif numarasını ayrı ayrı kontrol edecek bir bağlantı kurabiliriz. İki açık teklif varsa ve mesajda teklif numarası yoksa mevcut miktarları korur, talebi satış ekibinin incelemesine aktarırız. Ekip doğru teklifi seçtiğinde değişiklik ilgili kayda işlenir.

## Kargo ve fatura durumları mağazaya nasıl yansır?

**Kargo entegrasyonu** sırasında etiket oluşturma, taşıyıcının paketi teslim alması ve müşteriye teslimat aşamalarını ayrı ayrı eşleştiririz. Böylece depoda etiketi basılmış bir paket için müşteriye erken bir “Yola çıktı” bildirimi gitmesini önleyecek kuralı tanımlayabiliriz.

Sipariş iki pakete bölünmüşse her paketin takip numarasını ve içindeki ürünleri ayrı tutarız. Müşteri hizmetleri, ikinci paketi araştırırken hangi ürünün hangi gönderide olduğunu görebilir.

[Sipariş ve kargo entegrasyonu örneklerini inceleyin](/tr/hizmetler/api-development/portfoy)

**E-fatura entegrasyonu** için kullandığınız sağlayıcının sunduğu alanları inceleriz. Belge numarasını ve işlem durumunu ilgili siparişle ilişkilendirebiliriz. Sağlayıcı bir belgeyi reddederse, ilettiği açıklamayı muhasebe ekibinin inceleyebileceği şekilde kayda ekleyebiliriz.

## Proje sonunda ekibinize ne teslim edilir?

Teklifte belirlediğimiz bağlantılar için alan eşleştirme tablosu, örnek test sonuçları ve bekleyen işlemleri kontrol etme adımlarını hazırlarız. Özel bir API geliştiriyorsak teknik ekibiniz için örnek istekleri, yanıtları ve hata açıklamalarını da belgeleriz.

[Veri aktarım yöntemlerini karşılaştırın](/tr/hizmetler/api-development/teknoloji) · [Test ve devreye alma adımlarını görün](/tr/hizmetler/api-development/surec)

## Hangi işler ayrıca planlanır?

Geçmiş yıllara ait kayıtların taşınması, eksik ürün kodlarının tek tek düzeltilmesi, yeni mağaza kurulumu ve sürekli izleme ihtiyacını ayrıca değerlendiririz. Sağlayıcınız API erişimi için ek bir paket istiyorsa bu gideri geliştirme teklifinden ayrı gösteririz.

[Maliyeti etkileyen kalemleri inceleyin](/tr/hizmetler/api-development/fiyatlandirma)

**İlk olarak hangi işlemi otomatikleştirmek istiyorsunuz?** Kullandığınız programları ve ekibinizin bugün elle yaptığı bir işlemi yazın. İlk bağlantının nerede başlayıp nerede biteceğini birlikte belirleyelim.

[Entegrasyon Teklifi Al](/tr/start-project?service=api-development)
