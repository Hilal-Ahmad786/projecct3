## Üç örnek iş akışı

Bu senaryolar olası uygulamaları gösterir. Her birinin kapsamı, kullandığınız sistemlerin sunduğu verilere ve işlem izinlerine bağlıdır.

### 1. Sipariş otomasyonu • Paket hazırlandıktan sonra gelen iptal

**Örnek senaryo** · E-ticaret ve depo

Müşteri iki ürün sipariş etti. Depo paketi hazırladıktan sonra müşteri yalnızca bir ürünü iptal etmek istedi.

1. Mağazadan gelen talep ilgili sipariş kalemiyle eşleştirilir. Paket hâlâ depodaysa sevkiyat beklemeye alınır.
2. Depo görevlisi iptal edilen ürünü paketten çıkarır ve kalan ürünü doğrular.
3. Paket bilgileri değiştiyse ekip kargo etiketini kontrol eder. Muhasebeye yalnızca iptal edilen kalem için iade talebi iletilir.

**Paket yola çıktıysa** sistem depo görevini kapatıp talebi müşteri hizmetlerine yönlendirir. Ekip, taşıyıcının sunduğu seçeneklere göre teslimatı durdurmayı veya iade sürecini değerlendirir.

**Kontrol noktası** · Kalan ürünün sipariş kaydı açık kalmalı ve aynı kalem için ikinci bir iade talebi oluşmamalı.

### 2. Kargo otomasyonu • Etiketi basılan ama teslim alınmayan gönderiler

**Örnek senaryo** · Lojistik ve müşteri hizmetleri

Mağazada takip numarası görünüyor. Ancak taşıyıcının kayıtlarında paketi teslim aldığına dair ilk hareket henüz yok.

Gün sonunda sistem, oluşturulan etiketlerle taşıyıcının teslim alma kayıtlarını karşılaştırır. Belirlenen süreyi aşan gönderileri depo ekibine listeler. Görevli önce paketin çıkış alanında olup olmadığını kontrol eder.

| Kontrol sonucu | Sonraki adım |
| --- | --- |
| Paket depoda bulundu. | Depo görevlisi yeni teslim alma zamanını kaydeder. |
| Paket taşıyıcıya verildi, ilk hareket görünmüyor. | Operasyon ekibi teslim tutanağıyla taşıyıcıya başvurur. |
| Taşıyıcının sistemine ulaşılamıyor. | Kayıt “Doğrulama bekliyor” durumunda kalır. Bağlantı kurulunca yeniden sorgulanır. |

**Kontrol noktası** · Yalnızca etiket oluşturulduğu için müşteriye “Kargonuz yola çıktı” mesajı gönderilmemeli.

### 3. Satış otomasyonu • Yanıtsız kalan teklif talepleri

**Örnek senaryo** · Kurumsal satış

Bir bayi web formundan toplu alım için teklif istedi. Müşteri kartındaki satış temsilcisi o gün izinli.

Sistem, ekipteki görev dağılımına göre talebi yedek temsilciye atar. İzin bilgisine erişilemiyorsa talep ortak satış listesine düşer. Bir temsilci görevi üstlendiğinde ekip bu bilgiyi aynı kayıtta görür.

Belirlenen süre içinde CRM’e bir görüşme veya yanıt kaydedilmezse ekip liderine hatırlatma gider. Bayi aynı taleple ilgili yeni bir mesaj gönderirse temsilci önceki yazışmaları da görebilir.

**Kontrol noktası** · Müşteriye otomatik gönderilen “Talebinizi aldık” mesajı, satış temsilcisinin ilk yanıtı olarak sayılmamalı.

[Otomasyon özelliklerini inceleyin](/tr/hizmetler/workflow-automation/ozellikler) · [Kurulum ve test sürecini görün](/tr/hizmetler/workflow-automation/surec)

Sipariş ve kargo adımlarını daha ayrıntılı görmek için [e-ticarette sipariş ve kargo otomasyonu rehberine](/tr/hizmetler/workflow-automation/blog/e-ticaret-siparis-kargo-otomasyonu) bakabilirsiniz.

## E-ticaret deneyimimiz

### Canceviz Hurma • ikas mağazası

PakSoft’un e-ticaret portföyünde yer alan Canceviz Hurma, hurma, çikolatalı hurma ve kuruyemiş satışı yapan bir ikas mağazasıdır. Proje kapsamında mağaza çalışmasının yanı sıra reklam ve SEO hizmetleri de yer alıyor.

[PakSoft projelerinde Canceviz Hurma’yı inceleyin](/tr/projeler)

## Sizin ekibiniz hangi aşamada zaman kaybediyor?

Son yaşadığınız aksaklığı bir cümleyle anlatın. Örneğin “Depo paketi hazırladıktan sonra gelen iptalleri telefonla bildiriyoruz” yazabilirsiniz. Hangi sistemin hangi ekibe haber verebileceğini birlikte değerlendirelim.
