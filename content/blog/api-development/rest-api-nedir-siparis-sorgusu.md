Müşteriniz mobil uygulamada “Siparişlerim” ekranını açıyor. İki kutu hurma eline ulaşmış ama aynı siparişteki hediye kutusu hâlâ ortada yok. Uygulama yalnızca “Teslim edildi” yazarsa müşteri haklı olarak eksik ürün bildirimi açabilir. Peki ekranda her paketin durumu ayrı ayrı nasıl gösterilir?

**REST API, uygulamaların sipariş, ürün veya paket gibi kaynaklara belirli adresler üzerinden erişmesini sağlayan, REST mimari ilkelerine göre tasarlanmış bir arayüzdür.** Örneğin mobil uygulama sunucudan bir siparişin bilgilerini ister. Sunucu erişimi kontrol eder ve paylaşabileceği bilgileri yanıt olarak gönderir. Uygulama bu verileri müşterinin okuyacağı metne dönüştürür.

Bu yazıda 10482 numaralı temsili siparişi sorgulayacağız. Örnek adres, ürünler ve takip numaraları eğitim amacıyla hazırlanmıştır. Adres canlı bir mağazaya bağlı değildir.

[[PAKSOFT_CTA:early]]

## REST, API ve JSON ne anlama gelir?

**API**, bir yazılımın başka bir yazılıma hangi işlemleri sunduğunu ve bu işlemler için hangi bilgileri beklediğini tanımlar. Örneğin mağazanız siparişleri okumaya izin verirken teslimat adresini değiştirmeye izin vermeyebilir.

**REST**, İngilizce “Representational State Transfer” ifadesinin kısaltmasıdır. Temel fikirlerinden biri, uygulamanın bir kaynağa adresi üzerinden erişmesi ve o kaynağın belirli bir gösterimini almasıdır. Örneğin sipariş, mağazanın sisteminde durur. Telefonunuza o siparişin müşteri ekranında kullanılacak bilgileri gelir.

**JSON**, bu bilgileri taşımak için kullanılan bir veri biçimidir. Bir siparişin numarasını, ürünlerini ve paketlerini aynı yanıt içinde düzenlemeye yarar. REST tabanlı bir servis XML gibi başka biçimler de kullanabilir. Bir servisin JSON döndürmesi tek başına REST ilkelerine uyduğunu göstermez.

REST’in bir diğer ilkesi, her isteğin işlenmesi için gereken bağlamı kendi içinde taşımasıdır. Uygulamanın önce sipariş listesini açmış olması, ayrıntı sorgusunda hangi siparişi istediğini belirtme gereğini ortadan kaldırmaz. Sunucu sipariş kayıtlarını saklamaya devam eder.

## Bir REST API isteği nasıl okunur?

Müşteri 10482 numaralı siparişi seçtiğinde uygulamanın HTTPS üzerinden gönderdiği örnek isteği inceleyelim. Okumayı kolaylaştırmak için yalnızca ilgili başlıkları gösteriyoruz.

```http
GET /v1/orders/10482 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer ORNEK_ERISIM_BELIRTECI
```

| İstekteki bölüm | Anlamı |
|---|---|
| GET | Seçilen kaynağın bilgilerini getir. |
| api.example.com | İsteğin gönderildiği örnek sunucu. |
| /v1 | Bu örnekte API’nin birinci sürümü. |
| /orders/10482 | Siparişler arasından 10482 kimlikli kaydı seç. |
| Accept | Uygulamanın JSON biçiminde yanıt tercih ettiğini bildirir. |
| Authorization | Bu örnekte uygulamanın erişim belirtecini taşıyan başlık. |

Teknik ekiplerin kullandığı **endpoint** veya **uç nokta** ifadesini belgelerde genellikle yöntem ve adresle birlikte görürsünüz. Buradaki işlem `GET /v1/orders/10482` şeklinde gösterilebilir.

Gerçek bir bağlantıda dikkat etmeniz gereken ilk ayrıntı sipariş kimliğidir. Mağaza ekranındaki 10482, müşteriye gösterilen sipariş numarası olabilir. Sağlayıcı ise sorguda kendi oluşturduğu farklı bir kayıt kimliğini bekleyebilir. Bu ayrımı gözden kaçırırsanız ekranda gördüğünüz sipariş için “Bulunamadı” yanıtı alabilirsiniz.

![GET yönteminin, v1 sürümünün, orders kaynağının ve 10482 sipariş kimliğinin örnek istek içindeki yerleri.](/images/blog/api-development/rest-api-get-istegi.webp)

## JSON yanıtından müşterinin ekranına

Örneğimizde sunucu müşterinin siparişi görmeye yetkili olduğunu doğruluyor ve `200 OK` yanıtını veriyor. Yanıtın gövdesi şöyle olabilir.

```json
{
  "orderId": "10482",
  "packages": [
    {
      "id": "P1",
      "trackingNumber": "TEST-101",
      "status": "delivered",
      "items": [{"name": "Hurma", "quantity": 2, "unit": "kutu"}]
    },
    {
      "id": "P2",
      "trackingNumber": "TEST-102",
      "status": "label_created",
      "items": [{"name": "Hediye kutusu", "quantity": 1, "unit": "adet"}]
    }
  ]
}
```

Yanıtı okumak için önce `packages` alanına bakın. Köşeli parantezler bir listeyi gösteriyor. Burada iki paket var. Her paketin kendi takip numarası, durumu ve ürün listesi bulunuyor.

| Paket | API’den gelen durum | Müşterinin göreceği bilgi |
|---|---|---|
| P1 · TEST-101 | `delivered` | 2 kutu hurma teslim edildi. |
| P2 · TEST-102 | `label_created` | Hediye kutusu kargo firmasına teslim edilmeyi bekliyor. |

Uygulama bu bilgilerle **“2 paketten 1’i teslim edildi”** yazabilir. İkinci paket için takip numarası oluşturulmuş olması, kargo firmasının paketi depodan aldığı anlamına gelmez.

Burada iki farklı başarı ölçütü var. **200 OK, sipariş sorgusunun başarılı olduğunu gösterir.** Siparişin teslimat durumunu öğrenmek için yanıtın içindeki paket bilgilerini okumak gerekir.

![Başarılı 200 OK yanıtında P1 teslim edildi, P2 için yalnızca etiket oluşturuldu. İki paketten biri teslim edildi.](/images/blog/api-development/rest-api-json-paket-durumlari.webp)

### Yanıtta yalnızca ilk paket olsaydı ne değişirdi?

Ankara deposunun hediye kutusu için henüz paket kaydı açmadığını düşünün. O sırada aynı sorgu yalnızca teslim edilmiş P1 paketini döndürse uygulama “1 paketten 1’i teslim edildi” diyebilir. Ancak hediye kutusunun nerede olduğunu bu yanıttan öğrenemezsiniz.

Yukarıdaki örnek yanıtın bir sınırı var. Paketlere henüz atanmamış ürünleri göstermiyor. Siparişin tamamlanıp tamamlanmadığına karar verebilmek için sunucudan siparişin tüm kalemlerini veya henüz paketlenmemiş ürünleri de hesaba katan bir sipariş durumu istemelisiniz.

Bu ayrımı [iki depodan çıkan sipariş örneğinde](/tr/hizmetler/api-development/portfoy) depo ve müşteri ekranları üzerinden inceleyebilirsiniz.

[[PAKSOFT_CTA:middle]]

## GET, POST, PUT, PATCH ve DELETE arasındaki fark nedir?

HTTP yöntemi, uygulamanın kaynak üzerinde hangi işlemi yapmak istediğini belirtir. Aşağıdaki adresler aynı örnek mağaza için tasarlanmıştır. Gerçek sağlayıcınızın desteklediği işlemler farklı olabilir.

| Yöntem | Örnek adres | İşlem |
|---|---|---|
| GET | /v1/orders/10482 | Sipariş bilgilerini oku. |
| POST | /v1/returns | Yeni bir iade talebi oluştur. |
| PUT | /v1/drafts/7 | Taslağın içeriğini gönderilen tam içerikle değiştir. |
| PATCH | /v1/drafts/7 | Taslağın yalnızca belirtilen alanlarını güncelle. |
| DELETE | /v1/drafts/7 | Taslağı kaldır. |

Sipariş iptali için hangi işlemin kullanılacağını sağlayıcının belgelerinden kontrol edin. Bir siparişi iptal ederken ödeme iadesi, stok düzeltmesi ve işlem geçmişi gibi kayıtlar gerekebilir. Örnekteki taslak silme işlemini doğrudan sipariş iptaline uyarlamak bu adımları karşılamayabilir.

## 401, 403 ve 404 hataları nasıl ayırt edilir?

Müşteri destek ekibi “Siparişim görünmüyor” talebi aldığında teknik ekipten önce sorgunun sonucunu isteyebilir. Aynı ekran sorunu farklı nedenlerden kaynaklanabilir.

| HTTP kodu | Ne anlama gelir? | İlk kontrol |
|---|---|---|
| 200 OK | Sorgu başarıyla tamamlandı. | İstenen paket yanıtta var mı? Uygulama tüm listeyi gösteriyor mu? |
| 401 Unauthorized | İstek için geçerli kimlik doğrulama bilgisi yok. | Oturum sona ermiş mi? Uygulamanın yeniden giriş istemesi gerekiyor mu? |
| 403 Forbidden | Sunucu isteği anladı ancak yerine getirmeyi reddetti. | Hesabın bu işlem için yetkisi var mı? |
| 404 Not Found | Sunucu kaynağı bulamadı veya varlığını açıklamıyor. | Doğru mağaza, adres ve kayıt kimliği mi kullanılıyor? |
| 503 Service Unavailable | Hizmet geçici olarak isteği karşılayamıyor. | Sağlayıcının durumunu ve varsa önerdiği tekrar deneme süresini kontrol edin. |

Özellikle 404 yanıtını gördüğünüzde siparişi hemen yeniden oluşturmayın. Önce yönetim panelindeki kayıtla API’nin beklediği kimliği karşılaştırın. Bağlantı zaman aşımına uğradıysa hiç HTTP yanıtı alınmamış da olabilir. Bu durumda ekranda “Sipariş bulunamadı” demek yerine “Sipariş bilgileri şu anda alınamıyor” demek daha açıklayıcıdır.

## REST API ile webhook birlikte nasıl kullanılır?

Kargo firması ikinci paketi teslim aldığında mağazaya bir webhook gönderebilir. Mağaza bu hareketi P2 kaydına işler. Müşteri bir sonraki kez sipariş ekranını açtığında mobil uygulama REST API üzerinden güncel bilgileri ister.

Bildirim mağazaya ulaşmadıysa müşterinin ekranı yenilemesi tek başına sorunu çözmeyebilir. Mağaza kendi kayıtlarında hâlâ eski durumu tutuyor olabilir. Bu durumda taşıyıcı sorgulamayı destekliyorsa entegrasyonun taşıyıcıdan son hareketi alması ve mağazadaki kaydı güncellemesi gerekir.

[REST API, webhook ve dosya aktarım seçeneklerini karşılaştırın](/tr/hizmetler/api-development/teknoloji).

## Bir API demosunda hangi beş sonucu görmek istersiniz?

Yazılım ekibinizden örnek verilerle şu kontrolleri göstermesini isteyin.

1. **İki paketli sipariş.** Yanıtta iki takip numarası varken uygulama da ikisini ayrı ayrı gösteriyor mu?
2. **Henüz paketlenmemiş ürün.** Tek paket teslim edildiğinde açıkta kalan ürün hâlâ görünür mü?
3. **Bulunamayan kayıt.** Test ortamında bulunmayan sipariş ile geçici hizmet kesintisi kullanıcıya farklı mesajlarla açıklanıyor mu?
4. **Süresi dolan oturum.** Müşteri yeniden giriş yaptığında seçtiği siparişe dönebiliyor mu?
5. **Geciken güncelleme.** Taşıyıcıdaki bilgi mağazadan daha yeniyse kayıtların hangi işlemle eşitleneceği belli mi?

Bu kontrolleri yaparken aynı siparişin üç görünümünü yan yana açın. Taşıyıcının ekranı, mağazanın API yanıtı ve müşterinin telefonundaki bilgi. Hediye kutusu API yanıtında görünüyor ama telefonda görünmüyorsa incelemeye mobil uygulamadan başlayın. Paketi yalnızca taşıyıcının ekranında görüyorsanız önce mağazaya veri aktaran bağlantıyı kontrol edin.

## Kendi sipariş ekranınızda hangi bilgi eksik?

PakSoft ile görüşürken kullandığınız mağaza altyapısını ve müşterinin göremediği bilgiyi bir cümleyle tarif edebilirsiniz.

> Sipariş iki depodan çıkıyor. Yönetim panelinde iki takip numarası var ama mobil uygulamada yalnızca ilk paket görünüyor. Müşterinin her pakette hangi ürünün olduğunu görmesini istiyoruz.

İlk değerlendirme için gerçek müşteri bilgisi veya erişim belirteci paylaşmanız gerekmez.

[Sipariş sorgulama ve API entegrasyonu için teklif alın](/tr/start-project?service=api-development)

[[PAKSOFT_CTA:closing]]

## Teknik kaynaklar

- [Roy Fielding — REST mimarisinin ilkeleri](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
- [RFC 9110 — HTTP yöntemleri ve durum kodları](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 5789 — HTTP PATCH yöntemi](https://www.rfc-editor.org/rfc/rfc5789.html)
