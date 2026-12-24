Günün sonunda mağaza panelinde “Kargoya verildi” görünen bir sipariş buldunuz. Müşteri takip bağlantısını istiyor ama takip numarası alanı boş. Bu tutarsızlığı müşteri size yazmadan önce nasıl fark edebilirsiniz?

Bu rehberde n8n’i bilgisayarınızda çalıştıracak ve bir siparişin kontrol listesine girip girmeyeceğini belirleyen bir kural kuracaksınız. Örnek verilerle çalışacağınız için mağaza şifresine, kargo hesabına veya müşteri bilgilerine ihtiyacınız yok.

[[PAKSOFT_CTA:early]]
## Önce hangi siparişleri aradığınızı belirleyin

Hazırlık aşamasındaki bir siparişin takip numarası henüz oluşmamış olabilir. Tüm boş alanları hata sayarsanız depo ekibine gereksiz iş çıkarırsınız.

Bu örnekte bir siparişi yalnızca iki koşul birlikte sağlandığında incelemeye alacağız. Mağazada siparişin durumu “Kargoya verildi” olacak ve takip numarası boş kalacak.

## n8n’i nerede çalıştırmalısınız?

n8n, bir işlemin çıktısını sonraki adıma aktararak farklı uygulamalar arasında iş akışları kurmanızı sağlayan bir araçtır. Bu örnekte önce sipariş bilgilerini oluşturacak, ardından iki koşulu kontrol edeceğiz.

Hazır bir n8n Cloud hesabınız varsa doğrudan iş akışı bölümüne geçebilirsiniz. Bilgisayarınızda denemek istiyorsanız aşağıdaki Docker kurulumunu kullanın. Bilgisayar kapandığında yerel deneme ortamı da durur. Sürekli çalışacak bir mağaza bağlantısı için barındırma ve bakım seçeneklerini ayrıca değerlendirin.

[İş akışı araçlarını ve kurulum seçeneklerini karşılaştırın](/tr/hizmetler/workflow-automation/teknoloji)

## Docker ile yerel n8n kurulumu

Docker’ın kurulu ve çalışır durumda olduğu bir bilgisayarda terminali açın. Önce deneme verileriniz için ayrı bir depolama alanı oluşturun.

![Yerel n8n adresi, Docker veri alanı ve saat dilimi](/images/blog/workflow-automation/n8n-docker-yerel-kurulum.webp)

```sh
docker volume create paksoft_n8n_demo
```

Ardından şu komutu tek satır olarak çalıştırın.

```sh
docker run --rm -it --name paksoft-n8n-demo -p 127.0.0.1:5678:5678 -e GENERIC_TIMEZONE=Europe/Istanbul -e TZ=Europe/Istanbul -e N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true -v paksoft_n8n_demo:/home/node/.n8n n8nio/n8n
```

İlk çalıştırmada Docker gerekli dosyaları indirir. Terminal açıkken tarayıcınızda [yerel n8n ekranını](http://localhost:5678) açın. İlk kullanıcı hesabınızı oluşturup yeni bir iş akışı başlatın.

- **Sayfa açılmıyorsa** terminalde başlatma işleminin tamamlandığını kontrol edin.
- **5678 numaralı bağlantı noktası kullanımda ise** komuttaki `127.0.0.1:5678:5678` bölümünü `127.0.0.1:5679:5678` olarak değiştirin. Tarayıcıda `http://localhost:5679` adresini açın.
- **Denemeyi bitirdiğinizde** akışı kaydedin ve terminalde Ctrl+C tuşlarına basın. Tekrar başlatmak için aynı docker run komutunu kullanın. Kayıtlarınız adlandırılmış depolama alanında kalır.

## İlk n8n otomasyonunu üç adımda kurun

### 1. Akışı elle başlatın

İlk adım olarak **Manual Trigger** ekleyin. Bu sayede her denemeyi siz başlatırsınız. Akışa “Takip numarası eksik siparişler” adını verin.

### 2. Örnek siparişi oluşturun

**Edit Fields (Set)** adımını ekleyip **Manual Mapping** seçin. Aşağıdaki üç alanı da metin türünde oluşturun.

| Alan adı | Değer |
| --- | --- |
| siparisNo | TEST-10482 |
| durum | Kargoya verildi |
| takipNo | Değeri boş bırakın |

Son satırdaki açıklamayı kutuya yazmayın. Adımı çalıştırıp çıktıdaki sipariş numarasını ve durumu kontrol edin.

### 3. İki koşulu birlikte kontrol edin

Edit Fields adımının arkasına **If** ekleyin. Koşulları **AND** ile birleştirin. Her koşulun sol tarafında ifade modunu (Expression) seçin.

| Sol taraftaki ifade | Metin karşılaştırması | Sağ taraf |
| --- | --- | --- |
| `{{ $json.durum }}` | is equal to | Kargoya verildi |
| `{{ String($json.takipNo ?? '').trim() }}` | is empty | Değer girilmez |

İkinci ifade baştaki ve sondaki boşlukları temizler. Böylece yanlışlıkla yalnızca boşluk girilmiş bir takip numarası da kontrole takılır.

Akışı çalıştırın. TEST-10482 numaralı siparişi **true** çıkışında görmelisiniz. Bu çıkış inceleme gerektiren siparişleri gösterir. **false** çıkışı ise siparişin bu özel kurala takılmadığını belirtir.

[[PAKSOFT_CTA:middle]]
## Dört siparişle sonucu sınayın

Her satır için Edit Fields değerlerini değiştirip akışı yeniden çalıştırın. Tablodaki “boş” ifadesi alanı boş bırakmanız gerektiğini gösterir.

![Üç test kaydından yalnızca TEST-10482 incelemeye ayrılıyor.](/images/blog/workflow-automation/n8n-takip-numarasi-filtresi.webp)

| Sipariş | Durum | Takip numarası | Beklenen çıkış |
| --- | --- | --- | --- |
| TEST-10482 | Kargoya verildi | boş | true |
| TEST-10483 | Hazırlanıyor | boş | false |
| TEST-10484 | Kargoya verildi | TR12345 | false |
| TEST-10485 | İptal edildi | boş | false |

İkinci sipariş de incelemeye düşüyorsa koşulların AND ile birleştiğini kontrol edin. İlk sipariş gözden kaçıyorsa durum metninin yazımını ve alan adlarını karşılaştırın.

## Gerçek mağazaya bağlamadan önce

Şu ana kadar tek bir örnek kaydı sınıflandırdınız. Akış henüz mağazanızı taramıyor, rapor oluşturmuyor veya mesaj göndermiyor.

Canlı kullanım için önce mağazadan gelen örnek bir kaydı inceleyin. Panelde Türkçe gördüğünüz durum, bağlantı üzerinden bir kod olarak gelebilir. Takip numarası da siparişin içinde ayrı bir paket listesinde tutulabilir. Bir sipariş iki pakete bölünmüşse her paketi kendi numarasıyla kontrol edin.

İlk denemede yalnızca kayıtları okuyun. Bir günlük sonuçları depo ekibinin listesiyle karşılaştırın. Eksik görünen numaraların bir kısmı kısa süre sonra kendiliğinden tamamlanıyorsa ekip bildiriminden önce ikinci bir kontrol ekleyin.

Son olarak bildirimin kime gideceğini belirleyin. Depo sorumlusuna sipariş numarası, paket numarası ve kontrol nedeni yeterli olabilir. Aynı paket sonraki taramada hâlâ eksikse mevcut görevi güncelleyin.

[Kargo ve sipariş otomasyonu örneklerini inceleyin](/tr/hizmetler/workflow-automation/portfoy)

## Kendi mağazanızda nereden başlamalısınız?

Son hafta takip numarası için müşterinin size yazdığı bir siparişi seçin. Numara kargo panelinde var mıydı? Mağazaya geç mi ulaştı? Yoksa ikinci paketin bilgisi mi eksikti? Bu cevap, ilk otomasyonun hangi kaydı karşılaştırması gerektiğini gösterir.

PakSoft ile bu kontrolü kurmak için kullandığınız mağaza altyapısını, kargo firmasını ve eksik bilgiyi bugün nasıl fark ettiğinizi paylaşın. [İş akışı otomasyonu hizmetini inceleyin](/tr/hizmetler/workflow-automation).

[[PAKSOFT_CTA:closing]]
## Teknik kaynaklar

- [n8n ile Docker kurulumu](https://docs.n8n.io/hosting/installation/docker/)
- [Edit Fields ile veri hazırlama](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/)
- [If ile koşul tanımlama](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/)
