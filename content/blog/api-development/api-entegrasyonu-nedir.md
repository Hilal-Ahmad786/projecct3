**API entegrasyonu, iki yazılımın belirli kurallara göre veri alışverişi yapmasını ve birbirinde işlem başlatmasını sağlayan bağlantıdır.** Örneğin mağazanızda ödeme onaylandığında, sipariş bilgileri kurumsal kaynak planlama (ERP) sisteminize aktarılabilir. Depo ekibi de aynı bilgileri tekrar girmeden hazırlık fişini açabilir.

Peki müşteri ödemeyi tamamladığı hâlde sipariş depoda görünmüyorsa ne yapmalısınız? Siparişi elle girmek ilk bakışta en hızlı çözüm gibi gelebilir. Ancak aktarım birkaç dakika sonra tamamlanırsa aynı müşteriye iki paket hazırlayabilirsiniz.

Bu riski anlamak için **10482 numaralı temsili siparişi** mağazadan depoya kadar izleyelim. Ürünler, kodlar ve tutarlar örnek amaçlıdır.

[[PAKSOFT_CTA:early]]

## API ile entegrasyon arasındaki fark nedir?

API, bir uygulamanın başka bir uygulamaya hangi bilgileri sunabileceğini ve hangi işlemlere izin verdiğini tanımlar. Örneğin mağazanızın API’si bir siparişin ürünlerini, miktarlarını ve ödeme durumunu sorgulamanıza izin verebilir.

Entegrasyon ise bu bilgilerin ne zaman alınacağını, hangi kayda yazılacağını ve bir sorun çıkarsa ne yapılacağını belirler. Mağazadaki “hediye kutusu” ürününü ERP’de hangi stok kartına bağlayacağınız, bu bağlantıyı kurarken vereceğiniz kararlardan biridir.

Bu yüzden yazılım sağlayıcınıza “API var mı?” sorusunun ardından şunu da sorun.

> Ödemesi onaylanmış bir siparişin bütün ürünlerini okuyabilir ve bu siparişin ERP’de daha önce açılıp açılmadığını mağaza referansıyla sorgulayabilir miyiz?

Yanıt, ekibinizin işlemi baştan sona otomatikleştirip otomatikleştiremeyeceğini anlamanıza yardımcı olur.

## Bir sipariş ERP’ye nasıl aktarılır?

### 1. Aktarımın başlayacağı an seçilir

Örneğimizde müşteri, iki kutu hurma ile bir hediye kutusu satın alıyor. Mağaza önce siparişi oluşturuyor, ardından kart ödemesinin onayını alıyor. Depo yalnızca ödemesi tamamlanan siparişleri hazırladığı için bağlantı ikinci olayı bekliyor.

Kapıda ödeme kabul eden bir mağazada aynı kuralı bütün siparişlere uygularsanız bazı siparişler depoya hiç ulaşmayabilir. Her ödeme yöntemi için hazırlığı başlatan durumu ayrı belirleyin.

### 2. Mağaza alanları ERP kayıtlarıyla eşleştirilir

Sipariş ekranında iki ürün satırı, toplam üç kutu var. Depo ekibinin hangi üründen kaç kutu hazırlayacağını anlayabilmesi için ürün kodu, miktar ve satış biriminin birlikte aktarılması gerekiyor.

| Mağazadaki bilgi | Örnek değer | ERP’de yapılacak kontrol |
|---|---|---|
| Mağaza ve sipariş numarası | TR01 / 10482 | Bu mağazaya ait aynı sipariş daha önce açılmış mı? |
| Birinci ürün | HRM-500 · 2 kutu | Stok kartı 500 gramlık kutuya mı ait? |
| İkinci ürün | HED-01 · 1 adet | Hediye kutusunun ERP karşılığı tanımlı mı? |
| Ödeme durumu | Onaylandı | Bu ödeme yöntemi için hazırlık başlayabilir mi? |
| Sipariş indirimi | 50 TL | İndirim ürün fiyatlarına zaten yansımış mı? |
| Teslimat bedeli | 40 TL | Kargo bedeli toplama yalnızca bir kez eklenmiş mi? |

![HRM-500 kodu stok kartıyla eşleşirken HED-01 kodu için ERP karşılığı bekleniyor.](/images/blog/api-development/magaza-erp-alan-eslestirme.webp)

Aynı ERP’ye birden fazla mağaza bağlıysa her mağaza 10482 numarasını kullanabilir. Bu örnekte mağaza kodunu sipariş numarasıyla birlikte kullanmamızın nedeni bu. Kendi sisteminizde sağlayıcının değişmeyen sipariş kimliğini esas almanız daha uygun olabilir.

### 3. Eksik ürün kodu için karar verilir

Mağaza HED-01 kodunu gönderiyor. ERP’de hediye kutusu var, ancak stok kartının kodu KUTU-07. İki kodun aynı ürüne ait olduğu henüz doğrulanmamış.

Ürün kodu için kullanılan **SKU**, bir işletmenin stoktaki ürünü veya ürün seçeneğini ayırt etmek için verdiği koddur. İki programın aynı ürün için aynı SKU’yu kullanması şart değildir. Aradaki eşleştirmenin doğru olması gerekir.

Bu mağazada siparişin tüm kalemleri doğrulanmadan hazırlık başlamıyor. Entegrasyon 10482’yi inceleme listesine alıyor. Ürün sorumlusu kutunun boyutunu ve satış birimini kontrol edip HED-01 ile KUTU-07 arasındaki eşleştirmeyi onaylıyor. Ardından ekip aynı siparişi yeniden işleme alıyor.

Hediye kutusu olmadan hurmaların gönderilmesine izin veriyorsanız farklı bir kural gerekir. Bu durumda eksik kalemin açık kaldığını depo ekranında görebilmeniz önemlidir.

### 4. Mağaza ve ERP toplamları karşılaştırılır

İki sistemde de aynı ürünlerin görünmesi, tutarların eşit olduğunu göstermez. Örneğimizde bütün fiyatları aynı vergi esasıyla ele alalım.

| Kalem | Hesap | Tutar |
|---|---|---:|
| Hurma | 2 × 250 TL | 500 TL |
| Hediye kutusu | 1 × 60 TL | 60 TL |
| Sipariş indirimi | Bir kez düşülür | −50 TL |
| Kargo | Bir kez eklenir | 40 TL |
| **Müşterinin ödediği toplam** | **500 + 60 − 50 + 40** | **550 TL** |

ERP’de 500 TL görünüyorsa aradaki fark tam olarak indirim tutarı kadardır. İlk kontrol edeceğiniz yer, mağazanın ürün fiyatlarını indirimli gönderip göndermediğidir. Ürün satırlarının toplamı zaten 510 TL ise 50 TL indirimi yeniden düşüp 40 TL kargo eklemek sonucu 500 TL’ye indirir.

Bu hesap, farkın nedenini araştırmak için bir ipucudur. Düzeltme yapmadan önce iki sistemdeki satırları karşılaştırın.

### 5. Oluşan kayıt doğrulanır

ERP siparişi kaydettiğinde kendi kayıt numarasını üretir. Bağlantı bu numarayı mağazadaki TR01 / 10482 referansıyla ilişkilendirir. Böylece müşteri hizmetleri mağaza numarasını kullanarak depodaki karşılığı bulabilir.

Depo iki farklı noktadan sevkiyat yapıyorsa bir ERP siparişinin birden fazla takip numarası olabilir. [İki depodan çıkan sipariş örneğinde](/tr/hizmetler/api-development/portfoy) teslim edilen ürünle henüz kargoya verilmeyen ürünü nasıl ayırabileceğinizi görebilirsiniz.

[[PAKSOFT_CTA:middle]]

## ERP yanıt vermezse siparişi yeniden göndermeli misiniz?

**Önce kaydın oluşup oluşmadığını kontrol edin.** ERP siparişi kaydetmiş ancak yanıt bağlantıya zamanında ulaşmamış olabilir. Bu durumda ekranda “Zaman aşımı” yazması, işlemin sonucunun henüz bilinmediğini gösterir.

| Kontrol sonucu | Sonraki adım |
|---|---|
| Sipariş bulundu ve kalemler eşleşiyor. | Mevcut ERP numarasını mağaza kaydına bağlayın. |
| Sipariş bulundu ancak tutar farklı. | Yeni kayıt açmadan farkı inceleyin. |
| ERP işlemin başarısız olduğunu ve kayıt açılmadığını doğruladı. | Sorunu giderip aynı işlem referansıyla kontrollü olarak yeniden deneyin. |
| ERP’ye hâlâ ulaşılamıyor. | Kaydı beklemeye alın ve sorumlu kişiye bildirin. |

![Zaman aşımından sonra ERP’de bulunan sipariş mevcut kayda bağlanıyor, sonucu bilinmeyen sipariş bekletiliyor.](/images/blog/api-development/erp-siparis-zaman-asimi.webp)

Aynı anda iki bildirim gelirse ikisi de henüz kayıt oluşmadan sorgu yapabilir. Teknik ekibinizden, mümkünse ERP tarafında benzersiz bir dış referans kullanılmasını veya aynı işlem anahtarıyla gelen tekrarların tek sonuç üretmesini isteyin. Bunu sınamak için iki bildirimi art arda göndermenin yanında aynı anda göndermeyi de deneyin.

## Hazır bağlantı mı, özel entegrasyon mu?

Hazır bağlantıyı kendi mağazanızdan seçtiğiniz üç örnekle değerlendirin. Normal bir satış, indirimli bir sipariş ve bir ürünü iptal edilmiş sipariş kullanın. Üçünde de stok, tutar ve işlem geçmişi doğru görünüyorsa mevcut çözüm işinizi görebilir.

Örneğin yalnızca kısmi iptallerde sorun çıkıyorsa sağlayıcıya bu işlemin ayarlarla desteklenip desteklenmediğini sorun. Eksik işlev ayrı geliştirilebiliyorsa çalışan sipariş aktarımını koruyabilirsiniz. [API entegrasyonu ve özel API geliştirme](/tr/hizmetler/api-development) sayfasında iki yaklaşımın hangi durumlarda kullanılabileceğini inceleyebilirsiniz.

## Canlıya geçmeden önce depo ekibiyle yapacağınız beş test

Denemeleri test ortamında, gerçek sevkiyat başlatmayan örnek kayıtlarla yapın.

1. **Normal satış.** 10482 için iki ürün satırı, üç kutu ve 550 TL toplam görüyor musunuz?
2. **Eksik eşleştirme.** HED-01 eşleştirmesini kaldırdığınızda ekip hangi ürünün beklediğini anlayabiliyor mu?
3. **Tekrar bildirim.** Aynı siparişi iki kez bildirdiğinizde ikinci bir hazırlık fişi açılıyor mu?
4. **Kısmi iptal.** Bir kutu hurmayı iptal ettiğinizde diğer kutu ve hediye kutusu siparişte kalıyor mu?
5. **Yanıt kaybı.** ERP kaydı oluşturduğu hâlde yanıt alınamadığında ekip mevcut kaydı bulabiliyor mu?

Her denemede mağaza referansını, ERP kayıt numarasını, beklenen sonucu ve gördüğünüz sonucu yan yana yazın. Böylece bir sonraki yazılım güncellemesinden sonra aynı işlemleri tekrar sınayabilirsiniz.

## Kendi mağazanızda nereden başlayabilirsiniz?

Son hafta elle düzelttiğiniz bir siparişi seçin. Hangi ekrana baktığınızı, hangi bilgiyi değiştirdiğinizi ve doğru sonuca nasıl karar verdiğinizi yazın. Bu kısa kayıt, ilk bağlantının kapsamını belirlemek için iyi bir başlangıçtır.

> Mağazamız siparişleri ERP’ye aktarıyor. Hediye kutusu eklenen siparişler depoda eksik görünüyor. Ürün kodu eşleşmediğinde hazırlık fişi açılmadan önce ekibimize haber verilmesini istiyoruz.

Benzer bir sorun yaşıyorsanız kullandığınız mağaza ve ERP yazılımının adını, ardından aksayan adımı paylaşın. İlk görüşme için gerçek müşteri kaydı veya erişim bilgisi göndermeniz gerekmez.

[PakSoft ile sipariş entegrasyonunuzu görüşün](/tr/start-project?service=api-development)

[[PAKSOFT_CTA:closing]]
