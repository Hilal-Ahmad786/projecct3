## Kullandığınız sistem hangi verilere erişim sağlıyor?

Bir yazılımın API sunması, ihtiyacınız olan her işlemi desteklediği anlamına gelmez. Örneğin siparişleri okuyabildiğiniz bir hesapta takip numarası yazma yetkisi olmayabilir. Teklif hazırlarken sağlayıcının teknik belgeleriyle birlikte hesabınızın izinlerini ve örnek bir kaydı inceliyoruz.

| İş ihtiyacı | Değerlendirdiğimiz yöntem | Önce neyi kontrol ediyoruz? |
|---|---|---|
| Tek siparişin güncel durumunu öğrenmek | REST API ile sipariş sorgusu | Sipariş numarasıyla doğru kayda ulaşılabiliyor mu? |
| Paket hareketinden haberdar olmak | Webhook ile olay bildirimi | Taşıyıcı hangi hareketleri bildiriyor? |
| Ürün kataloğunu topluca almak | Zamanlanmış XML dosyası aktarımı | Dosya tüm ürünleri mi, yalnızca değişenleri mi içeriyor? |
| Mobil ekranda siparişle birlikte paketleri göstermek | Sağlayıcı destekliyorsa GraphQL sorgusu | İlgili paket alanları aynı sorguda alınabiliyor mu? |

### REST API ve GraphQL hangi durumda işe yarar?

REST API üzerinden belirli bir siparişi sorgulayabilir, sistem izin veriyorsa aynı siparişe takip numarası ekleyebiliriz. GraphQL sunan bir sistemde ise teknik ekibiniz tek bir sorguda sipariş numarası, paketler ve son hareket tarihi gibi ihtiyaç duyduğu alanları seçebilir.

Yöntemi seçerken örnek bir ekranın hangi bilgilere ihtiyaç duyduğunu çıkarırız. Ardından gerçek bir test sorgusuyla dönen alanları, yanıt süresini ve sağlayıcının kullanım sınırlarını değerlendiririz.

### XML dosyasında bir ürün eksikse ne olur?

XML bir veri biçimidir. Tedarikçi XML içeriğini indirilebilir bir dosya olarak paylaşabilir veya API üzerinden sunabilir.

Dosyada yalnızca değişen ürünler bulunuyorsa listede görünmeyen bir ürünün önceki stok miktarını korumak gerekir. Tam katalog beklediğimiz hâlde dosyanın büyük bölümü eksikse toplu güncellemeyi durdurup kontrol isteyebiliriz. Bu iki durum için aynı kuralı uygulamak, satıştaki ürünlerin yanlışlıkla kapanmasına yol açabilir.

## Webhook mu, düzenli sorgu mu?

Webhook kullanıldığında kaynak sistem bir olay gerçekleştiğinde bağlantınıza bildirim gönderir. Düzenli sorguda ise entegrasyon belirli aralıklarla kaynak sisteme bağlanıp değişiklikleri sorar. Bir projede iki yöntemi birlikte kullanabiliriz.

**Temsili örnek · Kargo hareketleri**

1. Taşıyıcı, paketi teslim aldığını webhook ile bildirir. Entegrasyon takip numarasını ilgili paketle eşleştirir.
2. Aynı olay tekrar gelirse daha önce işlenip işlenmediği kontrol edilir. Böylece müşteriye ikinci kez mesaj gönderilmesi önlenebilir.
3. Uzun süre hareket almayan açık gönderiler için taşıyıcının API’sinden son durum sorgulanır. Arada kaçan bir teslimat kaydı varsa mağazadaki bilgi güncellenir.

Taşıyıcı yalnızca düzenli sorguyu destekliyorsa sorgu sıklığını açık gönderi sayısına, izin verilen istek sayısına ve kabul edebileceğiniz gecikmeye göre belirleriz. Sağlayıcının saatte bir yenilediği bilgiyi her dakika sorgulamak daha güncel bir sonuç sağlamaz.

## Erişim izinleri ve sürüm değişiklikleri nasıl yönetilir?

Siparişleri yalnızca okuyan bağlantıyla stok miktarını değiştiren bağlantının yetkilerini ayrı tanımlarız. Sağlayıcının desteklediği API anahtarı veya OAuth gibi yöntemlerle erişimi kurarız. Erişim bilgilerini yenilemek gerektiğinde işlemi kimin yapacağını ve bağlantının nasıl sınanacağını belgeleriz.

Sağlayıcı yeni bir API sürümü duyurduğunda değişen alanları mevcut eşleştirmelerle karşılaştırırız. Örneğin tek bir takip numarası yerine paket listesi dönmeye başlarsa hem tek paketli hem de çok paketli siparişlerle test yaparız. Yayın sonrasındaki sürüm takibini bakım kapsamına göre planlarız.

## Bağlantının çalıştığını nasıl anlarız?

Teknik ekibin isteğe yanıt aldığını bilmesi yeterli olmayabilir. Sevkiyat ekibi için asıl soru, takip numarasının doğru siparişe yazılıp yazılmadığıdır. Bu nedenle izlenecek sonuçları işlemin türüne göre seçeriz.

| İzlenen bilgi | Ekibinizin yanıtlayabileceği soru |
|---|---|
| Son başarılı stok güncellemesi | Mağazadaki miktar ne kadar güncel? |
| Eşleşmeyen ürün kodları | Hangi ürünler için depo kartı kontrol edilmeli? |
| Bekleyen en eski siparişin yaşı | Sevkiyat saatine yetişememe riski olan kayıt var mı? |
| Kaynak ve hedefteki kayıt farkı | Hangi sipariş mağazada görünüyor ama ERP’de bulunamıyor? |

Özel API geliştirme projelerinde teknik ekibinize alan açıklamalarını, örnek yanıtları ve hata durumlarında izlenecek adımları teslim ederiz. Düzenli izleme ve uyarı hizmeti isterseniz hangi durumda kime bildirim gideceğini teklifte belirtiriz.

[Kabul testlerini ve geçiş sürecini inceleyin](/tr/hizmetler/api-development/surec) · [API geliştirme hizmetine dönün](/tr/hizmetler/api-development)

**Hangi yöntemi kullanacağınızı bilmeniz gerekmiyor.** Bağlamak istediğiniz iki sistemin adını ve bir güncellemenin en fazla ne kadar gecikebileceğini paylaşın. Teknik seçenekleri birlikte değerlendirelim.

[Entegrasyon Teklifi Al](/tr/start-project?service=api-development)

Teklif formuna parola veya API anahtarı eklemeyin.
