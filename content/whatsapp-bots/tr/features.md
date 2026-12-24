## Ürün sorularını onaylı bilgilerle karşılayın

Ürün açıklamaları, kullanım bilgileri ve sık sorulan sorular botun yanıt kaynakları olarak hazırlanabilir. Müşteri bir ürünü tam adıyla belirtmediğinde konuşma önce ürünü netleştirmeye yönlendirilir. Birden fazla seçenek varsa renk, ölçü veya model gibi ayırt edici bilgi istenir.

Ürünün malzemesiyle güncel stok durumu aynı kaynaktan gelmeyebilir. Sabit açıklamadan yanıtlanabilecek konularla canlı veri gerektiren soruları ayrı ele alırız. Kaynakta bulunmayan bilgi için kesin cevap üretmek yerine açıklama isteme veya ekibe yönlendirme davranışı tanımlarız.

## Sipariş sorgulamasını müşteri doğrulamasıyla tasarlayın

Sipariş bilgisi göstermek için mağaza bağlantısının yanında, sorgulayan kişinin ilgili kayda erişimini doğrulayacak bir yöntem gerekir. Sipariş numarasını bilmek tek başına yeterli kabul edilmez; kullanılacak doğrulama adımları proje kapsamında belirlenir.

Başarılı sorguda yalnızca bu görev için gerekli bilgi sunulur. Kayıt bulunamadığında, doğrulama tamamlanamadığında veya bağlantı çalışmadığında ayrı yanıtlar hazırlanır. Teknik bir kesinti “Siparişiniz yok” şeklinde gösterilmez; müşteriye yeniden deneme veya destek yolu sunulur.

## Destek taleplerini doğru ekibe yönlendirin

Ürünle ilgili bir soru, teslimat sorunu ve değişim talebi farklı ekiplerin sorumluluğunda olabilir. Konu seçimi ve kısa açıklama adımlarıyla talebin doğru yere ulaşmasını sağlayacak bir akış tasarlanabilir.

Botun yapacağı iş kayıt açmaksa, müşteriye yalnızca doğrulanmış kayıt sonucu bildirilir. İade talebi oluşturulması paranın iade edildiği anlamına gelmez. İşlem yapma yetkisi gerektiren görevler ayrıca değerlendirilir; talep toplama özelliğine otomatik olarak dahil edilmez.

## Temsilciye aktarımda konuşmanın bağlamını koruyun

Müşteri bir temsilci istediğinde ya da otomatik akış soruyu çözemediğinde aktarım seçeneği sunulabilir. Konuşma özeti, seçilen konu ve daha önce tamamlanan adımların ekibe iletilmesi, aynı soruların tekrar sorulmasını azaltmayı amaçlar.

Kullanılacak destek aracının imkanlarına göre canlı aktarım veya geri dönüş kaydı planlanır. Ekibin çevrimdışı olması ayrı bir durumdur. Temsilci görüşmeye katılmadan “Bağlandınız” mesajı verilmez; kaydın başarıyla oluştuğu da sistem sonucu alınmadan söylenmez.

## Belirsiz sorular ve başarısız bağlantılar için çıkış yolu sağlayın

Bir mesajın ne anlama geldiği her zaman açık olmayabilir. “Diğeri olur mu?” gibi bir soruda botun ürün ya da işlem tahmin etmesi yerine kısa bir netleştirme sorusu sorması planlanır. Netleştirme sayısı ve destek seçeneğinin ne zaman gösterileceği önceden belirlenir.

Sistem bağlantısı başarısız olduğunda müşteriyi aynı adımı tekrar etmeye zorlayan sonsuz bir döngü kurulmaz. Uygun bir yeniden deneme sınırı ve alternatif iletişim yolu tanımlanır. Başarılı yanıt kadar bu hata durumları da test edilir.

## Yapay zekâ destekli yanıtları görev sınırlarıyla kullanın

Farklı biçimlerde yazılan soruların anlaşılması için model destekli bir yapı değerlendirilebilir. Ancak her görev için yapay zekâ gerekmez. Belirli bir destek konusunu seçtirmek için basit bir akış, ürün soruları için onaylı bilgi kaynağı, sipariş durumu için yetkili sistem sorgusu tercih edilebilir.

WhatsApp yapay zekâ botu kapsamını belirlerken yanıt kaynaklarını, kullanılabilecek işlemleri ve temsilciye aktarım koşullarını birlikte tanımlarız. Modelin verdiği bir metin, sistemde işlemin yapıldığının kanıtı olarak kabul edilmez.

## Hangi özellik hangi hazırlığı gerektirir?

| Özellik | Başlamadan önce gereken | Birlikte test edilecek sonuç |
| --- | --- | --- |
| Ürün sorularını yanıtlama | Onaylı ürün bilgisi ve güncelleme sorumlusu | Eksik özellik için bilgi uydurulmaması |
| Varyant veya stok sorgulama | Uygun veri erişimi ve güncellik kontrolü | Bağlantı yokken stok var denmemesi |
| Sipariş durumunu gösterme | Mağaza bağlantısı ve müşteri doğrulaması | Yetkisiz kullanıcıya kayıt açılmaması |
| Destek talebi oluşturma | Talep sistemi ve gerekli alanlar | Kayıt sonucu alınmadan başarı gösterilmemesi |
| Temsilciye aktarım | Destek aracı ve ekip çalışma düzeni | Canlı aktarım ile geri dönüş kaydının ayrılması |
| Yanıtları gözden geçirme | İnceleme kapsamı ve sorumlu kişi | Hatalı yanıtın kaynağına kadar izlenebilmesi |

Bu tablo hazır paket garantisi değildir. Mağazanızın erişimleri ve kullanılan destek araçları incelendikten sonra uygulanabilir özellikler teklif kapsamında netleştirilir.

## Mağaza ve destek araçlarıyla bağlantıları birlikte değerlendirin

ikas, Shopify veya WooCommerce kullanmanız tek başına bütün görevlerin çalışacağı anlamına gelmez. Ürün okuma, sipariş sorgulama ve bir kaydı değiştirme farklı erişimler gerektirebilir. Mevcut uygulamalarınızı ve izin verilen işlemleri inceleyerek hangi bağlantıların kullanılabileceğini belirleriz.

Hesap ve mesajlaşma bağlantıları için [WhatsApp Business API Entegrasyonu](/tr/hizmetler/whatsapp-business-api) hizmetini inceleyebilirsiniz. Bu sayfadaki özelliklerin odağı, o bağlantıların üzerinde müşterinin izleyeceği konuşma ve destek adımlarıdır.

## Yayın sonrası iyileştirmeyi ölçülebilir görevlerle planlayın

İnceleme kapsamı belirlendikten sonra hangi soruların yanıtsız kaldığı, hangi sorguların tamamlanamadığı ve hangi taleplerin ekibe ulaştığı takip edilebilir. Yanıt verilmesiyle müşterinin işinin tamamlanması ayrı değerlendirilir. Bir aktarım düğmesine basılması da temsilcinin talebi devraldığını tek başına göstermez.

Hangi kayıtların tutulacağı, kimlerin erişeceği ve ne kadar süre kullanılacağı proje başında belirlenir. Takip ekranı, özel raporlama ve bakım sorumlulukları gerekiyorsa kapsamda ayrıca belirtilir. Her projede hazır bir yönetim paneli bulunduğu varsayılmaz.

## İlk sürümde hangi özelliğe ihtiyacınız var?

En sık gelen üç müşteri sorusunu ve bugün bu soruları nasıl çözdüğünüzü paylaşın. Önce bir görevi baştan sona tamamlayacak kapsamı belirleyelim; ek özellikleri veri ve bağlantı ihtiyaçlarıyla birlikte sıralayalım.

Hizmetin genel kapsamı için [WhatsApp Bot Geliştirme](/tr/hizmetler/whatsapp-bots) sayfasına, web sitesi desteği için [Chatbot Geliştirme](/tr/hizmetler/chatbot-development) hizmetine göz atabilirsiniz.
