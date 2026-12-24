Ayda 500 sipariş alıyorsunuz. Her sipariş için takip numarasını mağazaya yazdırmak ve depo ekibine bir bildirim göndermek istiyorsunuz. Hangi otomasyon planı yeterli olur?

Bu örnekte n8n Cloud’da 500 çalıştırma, Make’te 1.500 kredi, Zapier’da 1.000 görev hesaplayabiliriz. Aradaki fark, üç aracın aynı işi farklı birimlerle ölçmesinden kaynaklanıyor. **En küçük sayı, en düşük faturayı göstermez.**

Önce mağazanızın ve kargo firmanızın ihtiyaç duyduğunuz işlemlere izin verdiğini doğrulayın. Ardından her araçta bu işi karşılayan planın ücretine bakın.

[[PAKSOFT_CTA:early]]
## Hangi aracı önce denemelisiniz?

| İşletmenizin ihtiyacı | İlk denenecek araç | Denemede yanıt arayın |
| --- | --- | --- |
| Hazır bir formdan CRM’e kayıt açıp satış ekibine haber vermek | Zapier | Bağlantı, size özel ürün ve bayi kodu alanlarını aktarabiliyor mu? |
| Bir siparişi ürünlerine ayırıp farklı depolara yönlendirmek | Make | Her ürün hangi adımlardan geçiyor ve toplam kaç kredi harcanıyor? |
| Kendi sunucunuzda çalışmak veya şirket içi bir uygulamaya özel kurallarla bağlanmak | n8n | Güncellemeleri, yedeklemeyi ve hata takibini kim üstlenecek? |

Üç araçta da benzer işler tasarlanabilir. Örneğin ekibiniz zaten Make kullanıyorsa yeni bir form bağlantısını önce orada denemek, ikinci bir platformu yönetmekten daha kolay olabilir.

## 500 siparişin kullanım hesabı

Örnek mağazada her sipariş tek paketten oluşuyor. Kargo firması takip numarasını hazır olduğunda otomatik olarak iletiyor. Gelen bildirimde mağazanın sipariş numarası da var. Böylece siparişi bulmak için ayrıca arama yapmaya gerek kalmıyor.

![Kargo bildirimi mağazadaki takip numarası güncellemesini ve depo mesajını başlatıyor.](/images/blog/workflow-automation/otomasyon-is-akisi.webp)

Her bildirim iki işlem başlatıyor.

1. Takip numarasını mağazadaki siparişe yaz.
2. Depo ekibinin kullandığı mesajlaşma uygulamasına bir bildirim gönder.

Hesapta her bildirimin bir kez geldiğini, her işlemin ilk denemede tamamlandığını ve standart bağlantılar kullanıldığını varsayıyoruz.

| Araç | Bir siparişte sayılan kullanım | Aylık örnek hesap |
| --- | --- | --- |
| n8n Cloud | Tek iş akışı bir kez çalışıyor. İki işlem de bu akışın içinde. | 500 × 1 = 500 çalıştırma |
| Make | Bildirimi alan modül ve iki işlem modülü birer kredi tüketiyor. | 500 × 3 = 1.500 kredi |
| Zapier | Tetikleyici görev sayısına girmiyor. İki başarılı uygulama işlemi birer görev tüketiyor. | 500 × 2 = 1.000 görev |

Bu örnekte Make için her modülün tek kayıt işlediğini, Zapier için iki işlemin de standart ücretli görev sayıldığını varsaydık. Seçtiğiniz modül veya işlem farklı bir tüketim kuralına tabi olabilir. Gerçek hesabı deneme sonrasında kullanım ekranından doğrulayın.

### Siparişlerin bir kısmı iki pakete bölünürse

500 siparişin 100’ü iki ayrı paketle, 400’ü tek paketle gönderilsin. Kargo firması her paket için ayrı bildirim gönderiyorsa ayda 600 bildirim alırsınız.

![Örnek hesapta paket sayısı 500’den 600’e çıkınca kullanım her araçta yüzde 20 artıyor.](/images/blog/workflow-automation/otomasyon-kullanim-hesabi.webp)

Aynı kurallarla n8n Cloud’da 600 çalıştırma, Make’te 1.800 kredi ve Zapier’da 1.200 görev gerekir. Sipariş sayınız aynı kaldığı hâlde üç araçta da kullanım yüzde 20 artar.

Bu yüzden kargo otomasyonu için teklif isterken son ayın sipariş sayısının yanına **gönderilen paket sayısını** da yazın.

## Hesabı en çok hangi ayrıntılar değiştirir?

### Kargo firması sipariş numarasını göndermiyorsa

Takip numarasıyla birlikte yalnızca gönderi kodu geliyorsa önce bu kodun hangi siparişe ait olduğunu bulmanız gerekir. Ek bir sorgu kullandığınızda Make ve Zapier’da tüketim değişebilir. n8n Cloud’da sorgu aynı çalıştırma içinde kalırsa adım sayısının artması tek başına ikinci bir çalıştırma oluşturmaz.

### Her paket için bildirim gerekmiyorsa

Depo ekibinin her başarılı aktarım için mesaj aldığını düşünün. Gün sonunda ekip bu mesajları okumadan kapatıyorsa yalnızca sorunlu kayıtlar için görev açmayı deneyin.

Örneğin Zapier’da 500 başarılı mağaza güncellemesi yapıldığını ve yalnızca 20 kayıt için ek bildirim gönderildiğini varsayalım. Başka ücretli işlem yoksa toplam 520 görev kullanılır. Tasarrufun kaynağı, ekibin ihtiyaç duymadığı 480 mesajı kaldırmanızdır.

### Kendi sunucunuzda n8n çalıştıracaksanız

Yukarıdaki n8n Cloud hesabını doğrudan kendi sunucunuza uygulamayın. Seçtiğiniz sürümün koşullarını, sunucu giderlerini ve teknik ekibin ayıracağı zamanı ayrıca değerlendirin. Sunucu güncellemesinden sonra akışı kimin test edeceğini ve yedekten geri dönüşü kimin yöneteceğini önceden belirleyin.

[Kurulum ve bakım giderlerini nasıl karşılaştırabileceğinizi inceleyin](/tr/hizmetler/workflow-automation/fiyatlandirma).

[[PAKSOFT_CTA:middle]]
## Abonelik almadan önce küçük bir deneme yapın

Kısa listenizdeki araçlarda aynı örnek kayıtları kullanın. Bildirimleri test kanalına yönlendirin ve her denemeden önce kullanım sayacını kaydedin.

| Deneme | Beklenen sonuç |
| --- | --- |
| Tek paketli sipariş | Takip numarası doğru siparişe yazılır. |
| İki paketli sipariş | İkinci takip numarası ilkinin üzerine yazılmaz. |
| Aynı bildirim tekrar gelir | Aynı paket için ikinci mesaj gönderilmez. |
| Sipariş numarası eksiktir | Sistem başka bir siparişi değiştirmeden kaydı incelemeye ayırır. |
| Mağaza güncellenir ancak ekip mesajı gönderilemez | Yalnızca mesaj adımı yeniden denenebilir. |

Deneme sonunda kullanılan birimleri, elle düzeltilen kayıtları ve sorunu çözmek için geçen süreyi yan yana yazın. Örneğin iki araç da siparişleri doğru güncelliyorsa depo sorumlusundan hatalı kaydı bulmasını isteyin. Hangi ekranda ne yapacağını anlayabilmesi, günlük kullanım açısından önemli bir seçim ölçütüdür.

[PakSoft’un otomasyon kurulum ve kabul testlerini inceleyin](/tr/hizmetler/workflow-automation/surec).

## Son kararı nasıl verirsiniz?

Önce zorunlu bağlantıyı kuramayan seçenekleri eleyin. Kalan araçlarda normal bir ay ve kampanya ayı için ayrı kullanım hesabı çıkarın. İhtiyaç duyduğunuz özellikleri içeren planın ücretine kurulum, bakım ve varsa harici servis giderlerini ekleyin.

PakSoft ile değerlendirmek isterseniz mağazanızın adını, kullandığınız kargo firmasını, aylık paket sayısını ve bugün elle yaptığınız işlemi paylaşın. İlk görüşmede hangi bağlantının denenmesi gerektiğini birlikte belirleyebiliriz.

[İş akışı otomasyonu hizmetini inceleyin](/tr/hizmetler/workflow-automation).

[[PAKSOFT_CTA:closing]]
## Resmî kaynaklar

- [n8n planları ve iş akışı çalıştırmaları](https://n8n.io/pricing/)
- [Make planları ve kredi kullanımı](https://www.make.com/en/pricing)
- [Zapier planları ve görev hesabı](https://zapier.com/pricing)
- [n8n sunucu kurulumu](https://docs.n8n.io/hosting/)
