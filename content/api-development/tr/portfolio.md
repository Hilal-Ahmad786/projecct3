## Örnek 1 — Bir sipariş, iki depo, iki takip kaydı

10482 numaralı siparişte iki kutu hurma ve bir hediye kutusu var. Depo ekibi hediye kutusunun eksik ürün kodunu düzelttikten sonra siparişin iki kalemi de ERP’ye aktarılıyor. Hurmaları İstanbul deposu, hediye kutusunu Ankara deposu hazırlıyor.

### Hangi ürün hangi pakette?

| Paket | İçerik | Çıkış deposu | Takip numarası | Son durum |
|---|---|---|---|---|
| P1 | 2 kutu hurma | İstanbul | TEST-101 | Teslim edildi |
| P2 | 1 hediye kutusu | Ankara | TEST-102 | Etiket oluşturuldu |

Bu aşamada sipariş ekranında **“2 paketten 1’i teslim edildi”** yazıyor. Müşteri temsilcisi ikinci paketin etiketini görebiliyor. Taşıyıcının paketi teslim aldığına dair henüz bir kayıt yok.

### Tek takip alanı neden yetersiz kalır?

Sipariş kartında yalnızca bir takip numarası tutulursa Ankara deposunun girdiği numara İstanbul paketinin numarasının üzerine yazılabilir. Müşteri de ilk paketin hareketlerini artık göremeyebilir.

Bu örnekte her pakete ayrı bir kimlik veriyoruz. Ürünleri ve miktarlarını paketle, paketi de 10482 numaralı siparişle ilişkilendiriyoruz. Taşıyıcıdan gelen hareketi ilgili taşıyıcı ve takip numarası üzerinden doğru pakete bağlıyoruz.

### Paket sayısı tek başına yeterli mi?

Ankara deposunun P2 kaydını henüz açmadığını düşünün. Sistemde bir paket var ve o paket teslim edilmiş. Yalnızca paketleri sayarsak sipariş yanlışlıkla tamamlanmış görünebilir.

Bunu kontrol etmek için siparişteki her ürünün iptal edilmeyen miktarını paketlere ayrılan miktarla karşılaştırıyoruz. Hediye kutusu hiçbir pakete atanmadığı sürece sipariş açık kalıyor. Depo ekibi hangi ürünün eksik olduğunu görüyor.

**Bu örneğin kabul ölçütü** her ürünün doğru miktarla bir pakete bağlanması ve teslimat durumunun yalnızca ilgili pakette değişmesidir. Tüm ürünler teslim edildiğinde sipariş tamamlanır.

[Bu senaryonun kabul testlerini inceleyin](/tr/hizmetler/api-development/surec)

## Örnek 2 — Mobil uygulamada sipariş takibi

Aynı müşteri telefonundan “Siparişlerim” ekranını açıyor. İlk bakışta hangi ürünün geldiğini, hangisinin hâlâ depoda olduğunu öğrenmek istiyor. Mobil uygulama için geliştirdiğimiz örnek API bu bilgileri tek bir sipariş görünümünde topluyor.

### Müşterinin göreceği örnek ekran

> **Sipariş 10482**  
> 2 paketten 1’i teslim edildi
>
> **1. paket · Teslim edildi**  
> 2 kutu hurma  
> Teslimat ayrıntılarını görüntüle
>
> **2. paket · Kargoya teslim edilmesi bekleniyor**  
> 1 hediye kutusu  
> Kargo firması paketi teslim aldığında hareketleri burada görebilirsiniz.

Depo ekranındaki “Etiket oluşturuldu” ifadesi, müşteriye paketin hangi aşamada olduğunu açıklayan bir cümleyle gösteriliyor. İkinci paket taşıyıcıya geçtiğinde mobil uygulama bu paketin durumunu güncelliyor. İlk paketin teslimat bilgisi korunuyor.

### Mobil uygulama hangi bilgileri alır?

Uygulama, oturum açan müşterinin seçtiği siparişi sunucudan ister. Sunucu, siparişin o hesaba ait olduğunu doğruladıktan sonra ürün adlarını, miktarları, paket durumlarını ve varsa takip bağlantılarını döndürür. Depo içi notları ve çalışan bilgilerini bu yanıta eklemeyiz.

| Test durumu | Mobil ekranda beklenen davranış |
|---|---|
| Taşıyıcı aynı teslimat hareketini iki kez gönderir. | Teslim edilen paket sayısı bir olarak kalır. |
| P1 için teslimattan önceki bir hareket geç ulaşır. | Eski hareket, paketin güncel durumunu “Yolda” olarak değiştirmez. |
| Kargo servisi geçici olarak yanıt vermez. | Son doğrulanan bilgi, güncelleme zamanı ve yenileme uyarısıyla gösterilir. |
| Başka bir müşteri aynı sipariş numarasını sorgular. | Sipariş içeriği ve takip bağlantıları paylaşılmaz. |

[API ve webhook seçeneklerini karşılaştırın](/tr/hizmetler/api-development/teknoloji)

## Teslim sırasında hangi kayıtları birlikte kontrol ederiz?

Bu tür bir projede ekibinizle aynı test siparişini mağazada, ERP’de ve mobil uygulamada açarız. Ürün miktarlarını ve paket durumlarını karşılaştırırız. Bir fark varsa hangi sistemde ortaya çıktığını kayıtlar üzerinden izleriz.

Teslim raporunda testin başlangıç verisini, beklenen davranışı, gözlenen sonucu ve varsa yeniden test edilmesi gereken adımları ayrı ayrı gösteririz. Böylece ekibiniz sonraki bir yazılım güncellemesinde aynı senaryoyu tekrar sınayabilir.

**Sizin müşterileriniz hangi aşamada destek istiyor?** Sipariş ekranında eksik kalan bilgiyi ve bu bilginin bugün hangi programda tutulduğunu anlatın. Bağlantının kapsamını birlikte değerlendirelim.

[Projem İçin Teklif Al](/tr/start-project?service=api-development) · [API entegrasyonu hizmetine dön](/tr/hizmetler/api-development)
