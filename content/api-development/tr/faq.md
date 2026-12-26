## Erişim ve uyumluluk

### API erişimim yoksa ne yapılabilir?

Önce yazılım sağlayıcınızın hesabınıza API erişimi açıp açamadığını kontrol ederiz. Bu seçenek yoksa sağlayıcının desteklediği hazır bağlantıları veya dosya aktarımını inceleriz. Günlük ürün listesi için dosya aktarımı yeterli olabilir. Sipariş anında stok ayırmanız gerekiyorsa aynı yöntem ihtiyacınızı karşılamayabilir.

::demo api-faq-access

### Programımın API sunması bağlantı için yeterli mi?

Yapmak istediğiniz işlem için gerekli alanlar ve izinler de bulunmalı. Örneğin siparişleri görüntüleyebildiğiniz bir hesapta kargo takip numarası ekleme yetkiniz olmayabilir. Bu nedenle teknik belgelerde ilgili işlemi bulduktan sonra hesabınızın izinlerini de kontrol ederiz.

[Veri aktarım yöntemlerini karşılaştırın](/tr/hizmetler/api-development/teknoloji)

### Mevcut mağazamı veya muhasebe programımı değiştirmem gerekir mi?

Kullandığınız sistemler gerekli verileri okuyup yazabiliyorsa mevcut düzeninizi koruyabiliriz. Bir işlev eksikse önce hangi adımın etkilendiğini belirleriz. Örneğin sipariş aktarımı otomatik çalışırken iade onayı muhasebe ekibinde kalabilir.

### Hazır bir bağlantım var. Sadece eksik kalan kısmı yaptırabilir miyim?

Evet, mevcut bağlantı ile yeni geliştirme aynı kayıtları çakışmadan işleyebiliyorsa yalnızca eksik bölümü ele alabiliriz. Örneğin mevcut uygulama siparişi oluştururken yeni bağlantı yalnızca paket hareketlerini güncelleyebilir. Her alanı hangi uygulamanın değiştireceğini önceden belirleriz.

## Test ve canlıya geçiş

### Test için gerçek müşteri verisi gerekir mi?

Çoğu senaryoyu örnek siparişlerle sınayabiliriz. Gerçek bir hatayı yeniden oluşturmak için kayıt yapısını görmemiz gerekirse ad, adres ve telefon gibi kişisel bilgileri çıkarılmış bir örnek üzerinden ilerleriz. Teklif formuna gerçek sipariş dosyası yüklemeniz gerekmez.

### Mağazam açıkken geçiş yapılabilir mi?

Eski ve yeni bağlantının işleyeceği kayıtları ayırabildiğimiz projelerde mağaza satışa devam ederken geçiş planlayabiliriz. Gerekirse yalnızca aktarımı kısa süreliğine durdururuz. Bu sırada gelen siparişleri nasıl işleyeceğimizi ve kesinti gerektiren adımları geçişten önce paylaşırız.

::demo api-faq-cutover

### Aynı sipariş iki kez gelirse iki sevkiyat açılır mı?

Bağlantıyı, mağaza kimliği ve sipariş numarası üzerinden önceki kaydı tanıyacak şekilde tasarlarız. ERP’den yanıt gelmediğinde kayıt oluşup oluşmadığını kontrol ederiz. Sonucu doğrulayamıyorsak siparişi yeniden göndermek yerine incelemeye alırız.

::demo api-faq-duplicate

### Eski siparişler ve açık iadeler ne olacak?

Geçişten önce hangi kayıtların devralınacağını birlikte seçeriz. Örneğin tamamlanmış siparişler eski sistemde kalabilir. İadesi devam eden bir ürün içinse yeni sistemde ilgili sipariş satırına erişmek gerekebilir. Bu nedenle yalnızca tarih aralığını değil, açık işlemleri de kontrol ederiz.

[Geçiş planını ve kabul testlerini inceleyin](/tr/hizmetler/api-development/surec)

## Teslim, maliyet ve destek

### Hatalı kayıtları kim düzeltir?

Sorumluluğu hatanın kaynağına göre belirleriz. Ürün kartında barkod eksikse doğru barkodu işletmenizin ürün sorumlusu doğrular. Bağlantı doğru barkodu yanlış alana yazıyorsa teknik ekip eşleştirmeyi düzeltir. Bekleyen kaydı kimin yeniden işleme alacağını teslim sırasında gösteririz.

### Sağlayıcı API sürümünü değiştirirse ne olur?

Önce değişikliğin kullandığınız işlemleri etkileyip etkilemediğini inceleriz. Etkilenen alanlar varsa uyarlama ve test planı hazırlarız. Sürüm duyurularını kimin takip edeceğini ve güncellemenin bakım kapsamına girip girmediğini teklif aşamasında belirleriz.

### Kaynak kodu ve belgeler kime teslim edilir?

Teslim alacak kişiyi ve paylaşılacak dosyaları sözleşmede belirtiriz. Özel geliştirmede kaynak kodu teslimi, kod deposuna erişim ve kullanım hakları ayrı ayrı ele alınır. Alan eşleştirme tablosunu ve işlem kontrol adımlarını hangi ekiplerin kullanacağını da birlikte belirleriz.

### Entegrasyon ne kadar sürer?

Süreyi netleştirmek için erişim izinlerini, örnek kayıtları ve test ortamını kontrol ederiz. Sağlayıcıdan erişim onayı bekleniyorsa bu süreyi geliştirme takviminden ayrı gösteririz. Birden fazla bağlantı varsa önce hangi işlemi kullanmaya başlayabileceğinizi planlarız.

### Teklifte hangi giderleri kontrol etmeliyim?

İlk kurulumun hangi işlemleri kapsadığını, üçüncü taraf aboneliklerini ve yayın sonrası destek koşullarını kontrol edin. Geçmiş verilerin taşınması veya yeni bir depo eklenmesi gerekiyorsa bu işlerin teklife dahil olup olmadığını ayrıca sorun.

[Örnek proje kapsamlarını ve maliyet kalemlerini karşılaştırın](/tr/hizmetler/api-development/fiyatlandirma)

## Kendi sisteminizle ilgili bir sorunuz mu var?

Hangi programdan hangi bilgiyi almak istediğinizi ve bu bilgiyi nerede kullanacağınızı yazın. İlk değerlendirme için parola veya API anahtarı paylaşmayın.

[Entegrasyon Teklifi Al](/tr/start-project?service=api-development)
