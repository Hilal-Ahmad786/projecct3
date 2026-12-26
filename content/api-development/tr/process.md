## 1. Erişim ve örnek kayıtlarla başlıyoruz

İlk görüşmede kullandığınız programların adlarını, yaklaşık günlük işlem sayısını ve en sık karşılaştığınız aksaklığı paylaşmanız yeterli. Örneğin “Öğleden önce ödenen siparişlerin aynı günkü sevkiyat listesine yetişmesini istiyoruz” demeniz, aktarımın ne kadar gecikebileceğini konuşmamıza yardımcı olur.

Teknik inceleme için varsa sağlayıcının API belgelerini ve kişisel bilgilerden arındırılmış bir örnek kaydı inceliyoruz. Test hesabıyla hangi alanları okuyabildiğimizi ve hangi işlemleri yapabildiğimizi doğruluyoruz. Gerekli bir izin eksikse sağlayıcınızdan ne talep etmeniz gerektiğini belirtiyoruz.

**Bu aşamada elinizde** ilk sürüme girecek işlemlerin listesi, erişim ihtiyaçları ve sağlayıcıdan yanıt bekleyen konular olur.

[Hangi verilerin aktarılabileceğini inceleyin](/tr/hizmetler/api-development/ozellikler)

## 2. İki sistemdeki alanları eşleştiriyoruz

Bir mağazada sipariş numarası tek başına yeterli olabilir. Aynı ERP sistemine iki mağaza bağlandığında ise ikisi de 10482 numaralı bir sipariş gönderebilir. Bu durumda mağaza kodunu ve sipariş numarasını birlikte kullanırız.

**Temsili alan eşleştirme tablosu**

| Mağazadaki bilgi | ERP’deki karşılığı | Birlikte kararlaştıracağımız kural |
|---|---|---|
| Mağaza kodu ve sipariş numarası | Dış sipariş referansı | Aynı mağazadaki aynı sipariş için tek kayıt açılır. |
| Ürün seçeneğinin kodu | Stok kartı | Kod bulunamazsa sipariş kontrol için bekletilir. |
| Satış miktarı ve birimi | Sevk miktarı | Kutu ile adet arasındaki dönüşüm ürün kartından doğrulanır. |
| Satır indirimi | İndirim tutarı | Sipariş toplamı iki sistemde karşılaştırılır. |

Kısmi sevkiyat, iptal ve iade gibi durumları ayrıca ele alıyoruz. Örneğin ekip eksik ürün kodunu düzeltene kadar siparişin tamamını bekletmekle, hazır kalemleri hemen sevk etmek farklı kurallar gerektirir.

## 3. Kabul testlerini ekibinizle yürütüyoruz

Kabul testinde, günlük işi yapan kişi kendi ekranında beklediği sonucu kontrol eder. Sağlayıcı test ortamı sunmuyorsa hangi işlemleri örnek verilerle canlandırabileceğimizi ve hangilerinin kontrollü canlı doğrulama gerektirdiğini önceden bildiriyoruz.

Aşağıdaki örnekte depo, yalnızca tüm ürün kodları eşleşen siparişleri hazırlıyor.

| Test | Beklenen sonuç | Onay sorumlusu |
|---|---|---|
| 10482 numaralı sipariş iki kez bildirilir. | ERP’de tek sipariş ve tek hazırlama fişi bulunur. | Depo sorumlusu |
| İkinci ürünün kodu ERP’de bulunamaz. | Eksik kod inceleme listesinde görünür. Hazırlama fişi açılmaz. | Ürün yöneticisi |
| Kod düzeltilip işlem yeniden başlatılır. | İki ürün de doğru miktarla aynı siparişte görünür. | Depo sorumlusu |
| ERP yanıtı zamanında ulaşmaz. | Yeniden göndermeden önce hedef kayıt sorgulanır. Sonuç belirsizse işlem bekletilir. | Teknik sorumlu |
| İki paketten biri teslim edilir. | Yalnızca ilgili paket teslim edildi görünür. | Müşteri hizmetleri sorumlusu |

Her denemede gerçekleşen sonucu ve ilgili kayıt numarasını test raporuna ekliyoruz. Beklenen sonuçla uyuşmayan işlemleri düzelttikten sonra aynı testi tekrarlıyoruz.

[10482 numaralı siparişin paketlere nasıl ayrıldığını görün](/tr/hizmetler/api-development/portfoy)

## 4. Canlıya geçişi ve geri dönüşü planlıyoruz

Önce eski yöntemle işlenen son siparişi ve yeni bağlantının devralacağı ilk kaydı belirliyoruz. Böylece geçiş sırasında hangi siparişleri ekibinizin elle girmeye devam edeceği açık oluyor.

İlk aktarımı mümkünse tek mağaza veya sınırlı bir sipariş grubuyla başlatıyoruz. Ekibinizle sipariş numaralarını, kalemleri ve tutarları karşılaştırıyoruz. Çift kayıt ya da yanlış stok hareketi görürsek kapsamı genişletmeden yeni aktarımları durduruyoruz.

Bağlantıyı durdurmak, ERP’de açılmış fişleri geri almaz. Bu yüzden önce tamamlanan ve bekleyen işlemleri ayırıyoruz. Düzeltme gerektiren kayıtları ilgili birimin onayıyla ele alıyor, geçici olarak elle işlenen siparişleri yeniden aktarımın dışında tutuyoruz.

## 5. Takip ve bakım sorumluluklarını devrediyoruz

Teslim sırasında ekibinizle bekleyen bir kaydı bulma, hata nedenini okuma ve düzeltme sonrasında sonucu doğrulama adımlarını uyguluyoruz. Alan eşleştirme tablosunu, kabul testi sonuçlarını ve sorun hâlinde başvurulacak kişileri ekibinizle paylaşıyoruz.

Sağlayıcı bir API sürümünü değiştirdiğinde uyarlamayı kimin yapacağını, uyarıları kimin izleyeceğini ve hangi destek işlerinin ayrıca ücretlendirileceğini teklif kapsamında belirliyoruz.

[Bakım kapsamını ve maliyet kalemlerini inceleyin](/tr/hizmetler/api-development/fiyatlandirma)

**İlk görüşmede hangi işlemi ele alalım?** Kullandığınız iki sistemi ve işlemin hangi aşamada aksadığını yazın. Teklif formunda parola, API anahtarı veya gerçek müşteri kaydı paylaşmayın.

[Entegrasyon Teklifi Al](/tr/start-project?service=api-development)
