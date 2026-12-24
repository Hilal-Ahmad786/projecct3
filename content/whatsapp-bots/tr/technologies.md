## Mesajlaşma bağlantısı ve konuşma mantığı

Mesajın alınması ve yanıtın gönderilmesi bağlantı katmanının işidir. Müşteriden ne isteneceği, hangi kaynağın sorgulanacağı ve ne zaman destek ekibine geçileceği ise konuşma mantığında belirlenir. Bu iki parçayı ayrı planlamak, bağlantı kurulsa bile tamamlanmamış müşteri adımlarının görünür olmasını sağlar.

Mevcut işletme hesabınızı, kullanılan mesajlaşma hizmetini ve ekip araçlarını inceleriz. Uygulanabilir kurulum yöntemi, erişimler ve devam eden giderler bu incelemeden sonra netleşir. Hesap ve sistem bağlantısının ayrıntıları için [WhatsApp Business API Entegrasyonu](/tr/hizmetler/whatsapp-business-api) hizmetini inceleyebilirsiniz.

## Kurallı akış mı, yapay zekâ destekli yanıt mı?

Belirli bir konu seçtirmek veya eksik bir alanı tamamlatmak için açık adımlı bir akış planlanabilir. Müşterilerin aynı soruyu farklı biçimlerde yazdığı durumlarda ise model destekli anlama ve yanıt üretimi değerlendirilebilir. Bir projede her iki yaklaşım birlikte kullanılabilir.

Seçimi örnek mesajlar üzerinden yaparız. Modelin hangi kaynaklardan yararlanacağı, hangi işlemleri çağırabileceği ve hangi durumda yanıtı ekibe bırakacağı belirlenir. Sipariş iptali gibi bir işlem, yalnızca konuşmada istendiği için otomatik olarak yetkilendirilmez; uygulamanın kontrol adımları ayrıca tasarlanır.

## Ürün bilgisi için düzenli ve güncel kaynaklar

Ürün açıklamaları, kullanım bilgileri ve destek yanıtları farklı yerlerde tutuluyor olabilir. Önce hangi kaynağın esas alınacağını ve içeriği kimin güncelleyeceğini belirleriz. Aynı ürün için çelişen açıklamalar varsa bunlar botun yanıtlarına taşınmadan düzenlenmelidir.

İhtiyaca göre doğrudan içerik sorgulama veya ilgili metinleri bulup yanıta bağlayan bir yapı değerlendirilebilir. Her proje için ayrı bir arama altyapısı kurmak gerekmez. Kaynak miktarı, güncelleme sıklığı ve soruların çeşitliliği seçimde birlikte ele alınır.

Stok ve sipariş durumu gibi değişken bilgiler için eski bir açıklama yeterli değildir. Bu görevlerde kullanılacak güncel veri bağlantısı ve bağlantı çalışmadığında gösterilecek mesaj ayrıca tanımlanır.

## Mağaza bağlantılarında okuma ve işlem yetkileri

ikas, Shopify veya WooCommerce mağazanızdaki bağlantıları incelerken önce hangi verilere erişilmesi gerektiğini belirleriz. Ürün bilgisini okumak, müşteriye ait bir siparişi göstermek ve mağazada kayıt değiştirmek ayrı görevlerdir. Her görev için gerekli erişim ve kontrol farklı olabilir.

Başlangıç kapsamı yalnızca bilgi gösteriyorsa kayıt değiştirme yetkisi eklemek gerekmez. İşlem yapan bir akış isteniyorsa müşteri doğrulaması, açık işlem onayı ve sonuç kontrolü tasarlanır. Mağaza adı tek başına hazır bağlantı ya da bütün özelliklere erişim garantisi vermez.

## Destek aracıyla botun görev paylaşımı

Mevcut destek ekranınız veya müşteri takip sisteminiz kullanılabiliyorsa yeni bir panel ihtiyacı azalabilir. Ancak konuşmayı görüntülemek, talep açmak ve canlı temsilciye geçmek aynı özellik değildir. Kullanılacak aracın hangi adımları desteklediğini inceleyerek görev dağılımını belirleriz.

Temsilci konuşmayı devraldığında botun ne yapacağı da planlanır. Aynı görüşmeye hem botun hem ekibin çelişkili yanıtlar vermemesi için devralma ve geri bırakma koşulları tanımlanır. Canlı aktarım mümkün değilse doğrulanmış bir geri dönüş kaydı veya alternatif iletişim yolu değerlendirilir.

## Bağlantı kesintileri ve tekrar gelen istekler

Bir dış sistemden yanıt alınamadığında botun başarılı işlem mesajı vermemesi gerekir. Zaman aşımı, başarısız sorgu ve bulunamayan kayıt için ayrı davranışlar tasarlarız. Müşteriye teknik hata ayrıntıları yerine yapabileceği sonraki adım gösterilir.

Talep oluşturma gibi kayıt üreten görevlerde aynı isteğin tekrar işlenmesini kontrol edecek bir yöntem planlanır. Yeniden deneme sayısı ve işlemin önceki sonucunu kontrol etme adımları belirlenir. Bu ihtiyaç için kullanılacak araçlar, işlem hacmine ve mevcut altyapıya göre seçilir.

## Hesap sahipliği, erişimler ve bakım

Hangi hesabın işletmenize ait olacağı, erişimleri kimin yöneteceği ve kullanım giderlerinin nereden izleneceği teslim kapsamına yazılır. Bağlantı bilgilerinin müşteri arayüzüne taşınmaması ve yalnızca gerekli görevlerde kullanılması tasarımın parçasıdır.

İnceleme kayıtlarında hangi bilgilerin bulunacağı ve bunlara kimlerin erişeceği de belirlenir. Her konuşmanın tamamını kaydetmek varsayılan bir gereklilik değildir. Kaynak güncellemeleri, bağlantı değişiklikleri ve hata takibi için sorumlu kişi veya bakım kapsamı netleştirilir.

## Teknoloji seçiminde birlikte netleştireceğimiz kararlar

| Karar alanı | İncelenecek ihtiyaç | Proje çıktısı |
| --- | --- | --- |
| Mesajlaşma bağlantısı | Mevcut hesap ve kullanılabilir erişimler | Bağlantı yöntemi ve sorumluluklar |
| Konuşma mantığı | Soru çeşitleri ve işlem adımları | Kurallı akış / model kullanım sınırı |
| Bilgi kaynağı | İçeriğin yeri ve güncellenme düzeni | Esas kaynak ve güncelleme planı |
| Mağaza erişimi | Okunacak veri ve yapılacak işlemler | İzin ve doğrulama listesi |
| Destek bağlantısı | Ekibin çalışma düzeni ve kullandığı araç | Devralma veya talep kaydı akışı |
| İşletim | Hata takibi ve bakım ihtiyacı | İzleme, erişim ve bakım sorumlulukları |

Seçilen yapı teklif ve teslim planında açıklanır. Ek bir yönetim paneli, özel raporlama veya yeni sistem bağlantısı gerekiyorsa ayrı kapsam olarak belirtilir.

## Mevcut araçlarınızdan başlayalım

Mağaza altyapınızı, kullandığınız destek aracını ve otomatikleştirmek istediğiniz ilk görevi paylaşın. Gerekli bağlantıları ve bilgi eksiklerini belirleyip uygulanabilir bir başlangıç kapsamı oluşturalım.

Hizmetin tamamı için [WhatsApp Bot Geliştirme](/tr/hizmetler/whatsapp-bots) sayfasını inceleyebilirsiniz. Web siteniz için de destek planlıyorsanız [Chatbot Geliştirme](/tr/hizmetler/chatbot-development) kapsamında ortak bilgi kaynaklarını değerlendirebiliriz.
