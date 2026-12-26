## Hangi verileri elle taşıyorsunuz?

Sistem entegrasyonuna başlarken önce ekibinizin aynı bilgiyi hangi ekranlara girdiğini belirliyoruz. Ardından her bilgi için hangi sistemin esas alınacağını seçiyoruz. Örneğin siparişin kaynağı mağazanız, satışa açık stok miktarının kaynağı ise depo yazılımınız olabilir.

### Sipariş ve muhasebe

Ödemesi onaylanan siparişin ürün kodlarını, adetlerini, indirimlerini ve teslimat bedelini muhasebe programınızdaki alanlarla eşleştiriyoruz. Sipariş sonradan kısmen iptal edilirse hangi kalemlerin nasıl düzeltileceğini de baştan belirliyoruz.

### Stok ve ürün bilgileri

Depoda aynı ürünün farklı renkleri ayrı kodlarla tutuluyorsa her kodu mağazadaki doğru seçenekle eşleştiriyoruz. Böylece mavi ürünün stok bilgisi değiştiğinde yalnızca ilgili seçeneğin miktarı güncelleniyor.

### Kargo takibi

Bir sipariş iki paket hâlinde çıkabilir. Her takip numarasını ait olduğu paketle ilişkilendiriyoruz. İlk paket teslim edildiğinde müşteri, ikinci paketin hâlâ yolda olduğunu sipariş ekranında görebiliyor.

### Satış ve müşteri takibi

Web sitenizdeki teklif taleplerini müşteri ilişkileri yönetimi (CRM) yazılımınıza aktarıyoruz. Aynı şirketin birden fazla açık teklifi varsa yeni mesajı doğru kayda bağlamak için teklif numarasını kullanıyoruz. Eşleşme belirsizse kaydı satış ekibinin kontrolüne bırakıyoruz.

[Entegrasyon kapsamını ve veri akışlarını inceleyin](/tr/hizmetler/api-development/ozellikler)

## Mevcut API yeterli mi, yeni bir API mi gerekiyor?

API, bir yazılımın başka bir yazılımdan bilgi almasını veya o yazılımda işlem yapmasını sağlar. Örneğin bir mağaza, depodaki stok miktarını sorgulayabilir. Ancak aynı bağlantı üzerinden stok değiştirme yetkisi olmayabilir.

**Mevcut sistemleri bağlamak istiyorsanız** kullandığınız yazılımların hangi işlemlere izin verdiğini kontrol ediyoruz. Hazır bağlantı ihtiyacınızı karşılıyorsa kurulum ve test kapsamını buna göre belirliyoruz. Eksik kalan işlemler için iki sistem arasında veri dönüştüren bir bağlantı geliştirebiliyoruz.

**Kendi yazılımınızı bayilerinize veya mobil uygulamanıza açmak istiyorsanız** özel API geliştiriyoruz. Örneğin her bayinin yalnızca kendi siparişlerini sorgulayabilmesi için erişim kurallarını tanımlıyoruz. Uygulamayı geliştiren ekibe örnek istekleri, yanıtları ve hata açıklamalarını içeren bir kullanım kılavuzu hazırlıyoruz.

**Yazılımınız API sunmuyorsa** sağlayıcının desteklediği dosya aktarım seçeneklerini inceliyoruz. Günlük ürün güncellemesi için XML dosyası yeterli olabilir. Sipariş anında stok ayırmanız gerekiyorsa bu yöntemin uygunluğunu ayrıca değerlendiriyoruz.

[REST API, webhook ve dosya aktarım yöntemlerini karşılaştırın](/tr/hizmetler/api-development/teknoloji)

## Bir sipariş ERP’ye nasıl aktarılır?

**Temsili örnek · Sipariş 10482**

Mağazanızda iki ürün içeren bir siparişin ödemesi onaylandı. Kurumsal kaynak planlama (ERP) sisteminiz ilk ürünün kodunu tanıyor, ikinci ürünün kodunu bulamıyor. Bu örnekte depo yalnızca eksiksiz siparişleri hazırlayabiliyor.

1. **Sipariş kontrol edilir.** Entegrasyon, mağaza kimliği ve sipariş numarasıyla ERP’de daha önce açılmış bir kayıt olup olmadığını sorgular.
2. **Eksik ürün belirlenir.** İkinci ürünün kodu eşleşmediği için sipariş depoya eksik gönderilmez. Ekibiniz hangi kodun kontrol edilmesi gerektiğini görür.
3. **Eşleştirme düzeltilir.** Yetkili kişi doğru ürün kartını seçer. Entegrasyon iki kalemi de yeniden kontrol ederek siparişi ERP’ye aktarır.
4. **Sonuç doğrulanır.** ERP’nin verdiği kayıt numarası mağazadaki siparişle ilişkilendirilir. Aynı bildirim tekrar gelirse ikinci bir sipariş açılmadan önce mevcut kaydın durumu kontrol edilir.

Bu kuralı deponuzun çalışma biçimine göre belirliyoruz. Kısmi sevkiyata izin veriyorsanız hazır ürünlerle bekleyen ürünleri ayrı takip edecek bir akış da kurabiliriz.

[Sipariş ve kargo entegrasyonu örneklerini görün](/tr/hizmetler/api-development/portfoy)

## Aktarım başarısız olursa ne olur?

Bir bağlantının yanıt vermemesi, siparişin karşı sisteme ulaşmadığı anlamına gelmez. ERP kaydı açmış, ancak yanıt mağazaya ulaşmamış olabilir. Böyle bir durumda siparişi hemen yeniden göndermek çift kayıt oluşturabilir.

Karşı sistem sorgulamaya izin veriyorsa önce kaydın oluşup oluşmadığını kontrol ediyoruz. Sonuç belirsiz kalırsa işlemi incelemeye ayırıyoruz. Geçici bir kesinti ile hatalı ürün kodunu da farklı ele alıyoruz. Bağlantı geri geldiğinde aktarım yeniden denenebilir, ancak yanlış kodun önce düzeltilmesi gerekir.

Canlıya geçmeden önce bu durumları örnek siparişlerle test ediyoruz. Hangi hatada kimin bilgilendirileceğini ve bekleyen işlemleri kimin takip edeceğini ekibinizle birlikte belirliyoruz.

[Test ve canlıya geçiş sürecini inceleyin](/tr/hizmetler/api-development/surec) · [Sık sorulan sorulara göz atın](/tr/hizmetler/api-development/sss)

## Teklif için hangi bilgiler gerekli?

İlk görüşme için teknik belge hazırlamanız gerekmez. Kullandığınız iki yazılımın adını, aktarmak istediğiniz bilgileri ve yaklaşık günlük işlem sayısını paylaşmanız yeterli. Bilginin ne kadar hızlı güncellenmesi gerektiğini de yazarsanız uygun yöntemi daha kolay belirleyebiliriz.

**Örnek teklif talebi**

> Shopify mağazamızdan günde yaklaşık 80 sipariş alıyoruz. Ödemesi tamamlanan siparişlerin ERP’ye aktarılmasını ve depoda değişen stokların mağazaya geri yansımasını istiyoruz. İptalleri şimdilik ekibimiz kontrol edecek.

Tek yönlü sipariş aktarımı ile stok, iade ve iptalleri iki sistemde güncel tutan bir bağlantının geliştirme maliyeti farklıdır. Teklifte ilk kurulum, varsa sağlayıcı ücretleri ve talep ettiğiniz bakım hizmetini ayrı ayrı ele alıyoruz.

[Maliyeti etkileyen kalemleri inceleyin](/tr/hizmetler/api-development/fiyatlandirma)

**Hangi iki sistemi birbirine bağlamak istiyorsunuz?** Bugün elle yaptığınız işlemi birkaç cümleyle anlatın. İlk olarak hangi adımı otomatikleştirebileceğinizi birlikte değerlendirelim.

[Entegrasyon Teklifi Al](/tr/start-project?service=api-development)

Formda parola, API anahtarı veya müşterilerinize ait kişisel bilgiler paylaşmayın.
