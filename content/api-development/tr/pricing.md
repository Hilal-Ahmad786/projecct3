## İlk kurulum ve geliştirme bedeline neler girer?

Önce mevcut bağlantının ihtiyacınızı ne ölçüde karşıladığını inceleriz. Örneğin kullandığınız hazır bağlantı siparişleri ERP’ye aktarıyor ancak iadeleri işlemiyorsa, çalışan bölümü koruyup yalnızca iade aktarımını geliştirme seçeneğini değerlendiririz.

| Fiyatı etkileyen konu | Teklif öncesinde soracağımız soru | Geliştirmeye etkisi |
|---|---|---|
| Mağaza ve depo sayısı | Her mağazada aynı ürün kodları mı kullanılıyor? | Farklı kodlar için ayrı eşleştirme kuralları gerekebilir. |
| Veri yönü | Stok bilgisi hangi sistemde değiştirilebilir? | İki tarafta değişiklik yapılabiliyorsa hangi kaydın geçerli olacağı belirlenir. |
| İşlem sıklığı | Gün sonunda toplu aktarım yeterli mi? | Sipariş anında güncelleme gerekiyorsa bildirim ve gecikme kontrolleri eklenebilir. |
| Geçmiş kayıtlar | Yalnızca yeni siparişler mi aktarılacak? | Eski kayıtlar için veri temizliği ve aktarım sonrası karşılaştırma gerekebilir. |
| İstisnalar | Siparişin yalnızca bir ürünü iade edilebilir mi? | Kısmi iade için ürün, adet ve tutar ayrı ayrı kontrol edilir. |

Özel API geliştirme gerekiyorsa bağlantıyı kullanacak ekipleri ve bu ekiplerin yapabileceği işlemleri de belirleriz. Örneğin bayilerin kendi siparişlerini görmesiyle sipariş değiştirebilmesi ayrı yetkiler ve testler gerektirir.

[Teslim öncesinde hangi testleri yaptığımızı görün](/tr/hizmetler/api-development/surec)

## Üçüncü taraf ücretlerini kime ödersiniz?

Mağaza, ERP veya kargo sağlayıcınız API erişimini mevcut aboneliğinize dahil etmiş olabilir. Bazı projelerde ek modül, daha yüksek kullanım limiti veya farklı bir abonelik gerekir. Geçerli bedeli sağlayıcınızın kullandığınız hesaba ait teklifinden doğrulayabilirsiniz.

Bağlantının ayrı bir sunucuda çalışması gerekiyorsa barındırma giderini de hesaba katarız. Teklifte hangi hizmetin bedelini PakSoft’a, hangisini doğrudan sağlayıcıya ödeyeceğinizi belirtiriz. Henüz doğrulanmamış bir gider varsa bütçeyi kesinleştirmeden önce hangi bilgiyi beklediğimizi açıklarız.

## Bakım ve izleme için aylık ödeme gerekir mi?

Bu, canlıya geçişten sonra hangi sorumlulukları üstlenmemizi istediğinize bağlıdır. Kendi teknik ekibiniz bekleyen işlemleri takip edecekse gerekli kontrol adımlarını teslim planına ekleriz. Düzenli izlemeyi PakSoft’un yürütmesini isterseniz kontrol sıklığını, uyarı alacak kişileri ve müdahale saatlerini ayrıca fiyatlandırırız.

Teklifleri karşılaştırırken üç durumu ayrı ayrı sorun.

- **Teslim edilen işte hata** — Onaylanmış bir test senaryosu artık çalışmıyorsa düzeltme hangi koşullarda yapılacak?
- **Sağlayıcı değişikliği** — ERP firması yeni bir API sürümüne geçtiğinde uyarlama ve yeniden test bakım bedeline dahil mi?
- **Yeni talep** — İkinci bir mağaza veya farklı bir kargo firması eklendiğinde hangi işler yeniden fiyatlandırılacak?

## İki örnek proje kapsamını karşılaştırın

Aşağıdaki temsili örneklerde mağaza ve ERP aynı kalıyor. İkinci projede mağazadan ERP’ye de veri gönderildiği için iki ekibin birlikte doğrulaması gereken işlem sayısı artıyor.

| Kapsam | A · Takip numarası aktarımı | B · Sipariş, stok ve iade bağlantısı |
|---|---|---|
| Veri akışı | ERP’den mağazaya takip numarası | Mağazadan ERP’ye sipariş ve iade talebi, ERP’den mağazaya stok ve gönderi bilgisi |
| Başlangıç | Geçişten sonraki yeni gönderiler | Açık siparişler ve geçişten sonraki işlemler |
| Kontrol | Takip numarası doğru pakete yazıldı mı? | İade edilen ürün depo onayından sonra satışa açıldı mı? |
| Teslim ölçütü | İki paketin takip numaraları ayrı görünür. | Kısmi iade yalnızca ilgili ürünün stok miktarını değiştirir. |

Önceliğiniz müşterilerin kargo takip numarasını görebilmesiyse ilk aşamayı bununla sınırlayabiliriz. İade kuralları henüz kesinleşmediyse bu kısmı ayrı bir teklif kalemi olarak değerlendirebilirsiniz.

[İki paketli sipariş örneğini inceleyin](/tr/hizmetler/api-development/portfoy)

## Teklif almak için ne yazmalısınız?

Aşağıdaki örneği kendi işinize göre uyarlayabilirsiniz.

> Bir mağazamız ve iki depomuz var. Günde yaklaşık 80 sipariş alıyoruz. Siparişler ERP’ye zaten aktarılıyor. Şu anda takip numaralarını mağazaya elle giriyoruz. İlk aşamada yalnızca yeni gönderilerin takip numaraları aktarılsın. İade işlemlerini ekibimiz yönetmeye devam edecek.

Kullandığınız yazılımların adlarını ve aktarımın ne kadar gecikebileceğini de eklerseniz ilk görüşmede seçenekleri daha kolay karşılaştırabiliriz. Formda parola, API anahtarı veya müşteri bilgisi paylaşmayın.

[Projem İçin Teklif Al](/tr/start-project?service=api-development) · [Teklif öncesi sık sorulan sorular](/tr/hizmetler/api-development/sss)
