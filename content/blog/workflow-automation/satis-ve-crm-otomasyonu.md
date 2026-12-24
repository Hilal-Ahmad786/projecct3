Pazartesi sabahı web sitenize bir teklif talebi geliyor. Ankara’daki bir firma 500 adet karton kutu için fiyat istiyor. On dakika sonra satın alma sorumlusu WhatsApp’tan yazıyor.

> Az önce formu doldurdum. Adedi 750 olarak güncelleyebilir miyiz?

Formu gören satış temsilcisi 500 adet için fiyat hazırlarken WhatsApp’a bakan kişi 750 adet için ikinci bir teklif açıyor. Öğleden sonra müşteri aynı firmadan farklı tutarlarda iki teklif alıyor.

Bu örnekte satış otomasyonunun ilk işi, yeni mesajın hangi teklifle ilgili olduğunu belirlemek. Bunun için müşteri kaydını, teklif talebini ve yazışmaları ayrı ayrı takip etmek gerekiyor.

[[PAKSOFT_CTA:early]]
## CRM’de müşteri ile teklif arasındaki fark

CRM, ekibinizin müşteri bilgilerini ve satış görüşmelerini takip ettiği sistemdir. Bir müşteri aynı hafta iki farklı ürün için teklif isteyebilir. Aynı teklifle ilgili olarak da birkaç kanaldan yazabilir.

Bu ayrımı korumak için kayıtları şöyle düzenleyebilirsiniz.

| Kayıt | Örnekteki bilgi | Ne zaman değişir? |
| --- | --- | --- |
| Müşteri kartı | Ankara’daki alıcı firma | Firma veya yetkili bilgileri güncellendiğinde |
| Teklif talebi | T-2048 · Karton kutu · 750 adet | Aynı alımın miktarı veya teslim koşulları değiştiğinde |
| Görüşme geçmişi | Web formu ve ardından gelen WhatsApp mesajı | Her yeni görüşmede |
| Takip görevi | Güncel miktarla fiyatı doğrula | Sorumlu kişi işi tamamladığında veya sonraki adımı belirlediğinde |

İlk talepteki 500 adet bilgisi görüşme geçmişinde kalır. Satış temsilcisi teklif hazırlarken güncel miktar olan 750 adedi görür. Müşteri daha sonra başka bir teslimat için aynı üründen 300 adet isterse aynı müşteri kartına ayrı bir teklif talebi açılabilir.

## Web formundan satış temsilcisine kadar beş adım

### 1. Her talebe bir takip numarası verin

Form kaydedildiğinde sistem bir talep numarası oluştursun. Müşteriye gösterilen onay ekranında bu numaraya yer verin.

> Teklif talebinizi aldık. Talep numaranız T-2048. Değişiklik yapmak isterseniz mesajınıza bu numarayı ekleyebilirsiniz.

Formun teknik bir nedenle ikinci kez iletilmesiyle müşterinin yeni bir talep göndermesini ayırt etmek için formun özgün gönderim kimliğini de saklayın. Aynı gönderim yeniden işlenirse mevcut kaydı bulun.

### 2. WhatsApp mesajını doğru teklifle eşleştirin

WhatsApp ile CRM arasındaki bağlantı mesajları ekibinize aktarabiliyorsa önce talep numarasını ve gönderenin ilgili kişiyle eşleşip eşleşmediğini kontrol edin. Bağlantı yoksa temsilci mesajı doğruladıktan sonra ilgili teklif kartına kısa bir görüşme notu ekleyebilir.

![Ortak hattan gelen mesaj için iki tekliften biri seçilmeden talep numarası isteniyor.](/images/blog/workflow-automation/whatsapp-crm-eslestirme.webp)

Açılıştaki müşteri talep numarası vermedi. Telefon numarası bir şirketin ortak hattıysa veya aynı firmaya ait birden fazla açık teklif varsa otomatik güncellemeyi durdurun. Temsilci şu kısa soruyla doğru kaydı bulabilir.

> Formu gönderdikten sonra ekranda gördüğünüz talep numarasını paylaşabilir misiniz?

Eşleşme doğrulanana kadar mevcut teklifin miktarını değiştirmeyin.

### 3. Talebe bir sorumlu ve bir sonraki işlem atayın

Ürün grubu veya satış bölgesi üzerinden bir görev dağılımı yapabilirsiniz. Mevcut müşterinin temsilcisi izinliyse yedek kişiyi belirleyin. Uygun kişi bulunamazsa talebi ekip liderinin kontrol listesine alın.

Görev açıklamasını müşterinin beklediği sonuca göre yazın. “Müşteriyi ara” yerine “750 kutu için ölçüleri doğrula ve Ankara teslim tarihini sor” yazmak, görevi devralacak kişiye kaldığı yerden devam etme imkânı verir.

[Satış ekibi için otomasyon kurallarını inceleyin](/tr/hizmetler/workflow-automation/ozellikler)

### 4. Miktar değiştiğinde teklif sürümünü kontrol edin

Satış temsilcisi 500 kutuluk teklifi hazırlamışsa miktar değişikliği birim fiyatı, nakliye giderini veya teslim tarihini etkileyebilir. Önceki belgeyi geçmişte saklayın ve yeni hesap tamamlanana kadar gönderimi durdurun.

![Miktar değiştiğinde eski teklif kapanıyor ve yalnızca yeniden onaylanan sürüm gönderilebiliyor.](/images/blog/workflow-automation/teklif-onay-sureci.webp)

Örneğin şirketinizde belirli bir indirimin üzerindeki teklifler yönetici onayı gerektiriyorsa yeni sürüm için bu kuralı tekrar çalıştırın. Eski onay bağlantısını açan kişi hangi sürümün güncel olduğunu görebilmeli.

[Teklif değişiklikleri için örnek kabul testlerine bakın](/tr/hizmetler/workflow-automation/surec#onay-testi)

### 5. Yanıt geldiğinde eski hatırlatmayı kapatın

Müşteri “Cuma günü satın alma ekibiyle görüşüp döneceğim” dediğinde salı günü için planlanan takip mesajı artık gereksiz olabilir. Temsilci yeni tarihi kaydettiğinde önceki hatırlatmayı kapatın. Müşteri daha erken dönerse bekleyen görevi yeniden değerlendirin.

İlk kurulumda hatırlatmaları satış ekibine yönlendirin. Böylece temsilci görüşmenin son durumunu kontrol edip müşteriye hangi kanaldan, ne zaman döneceğine karar verebilir.

[[PAKSOFT_CTA:middle]]
## CRM entegrasyonunu nasıl test edersiniz?

Gerçek müşterilere mesaj göndermeden önce örnek kayıtlarla şu durumları deneyin.

| Deneme | Beklenen sonuç |
| --- | --- |
| Aynı form gönderimi iki kez iletiliyor. | Tek talep ve tek takip görevi açılıyor. |
| Mevcut müşteri ayrı bir alım için fiyat istiyor. | Aynı müşteri kartına yeni bir teklif talebi ekleniyor. |
| Ortak şirket hattından numarasız bir mesaj geliyor. | Mesaj incelemeye alınıyor. Açık teklifler değişmiyor. |
| Miktar onaydan sonra değişiyor. | Eski teklifin gönderimi duruyor. Yeni sürüm kontrol bekliyor. |
| Müşteri hatırlatma saatinden önce yanıt veriyor. | Temsilci yeni mesajı görüyor ve eski hatırlatma iptal ediliyor. |

## Müşteri takibinde hangi sonuçları ölçmelisiniz?

İlk hafta üç ölçüyle başlayabilirsiniz.

- **İlk yanıt süresi** formun kaydedilmesiyle satış temsilcisinin müşteriye ilk kez dönüş yapması arasında geçen süredir. Otomatik alındı mesajını bu hesaba katmayın.
- **Sorumlusu olmayan talepler** seçtiğiniz kontrol saatinde henüz bir temsilciye atanmamış açık taleplerdir.
- **Geciken takip oranı** belirlenen zamanda tamamlanmayan görevlerin o dönemde süresi dolan tüm geçerli takip görevlerine oranıdır.

Örneğin pazartesi günü tamamlanması gereken 20 geçerli görevin 3’ü geciktiyse oran %15’tir. Bu temsili hesapta müşterinin daha erken yanıt vermesi nedeniyle önceden iptal edilen görevler sayılmaz.

İlk yanıt süreniz kısa olduğu hâlde takip görevleri gecikiyorsa teklif gönderildikten sonraki aşamayı inceleyin. Satış temsilcisi teklifi gönderdiğinde bir sonraki görüşme tarihini kimin belirlediği açık mı?

## İlk otomasyon için son on teklifinizi inceleyin

Son on teklifin her biri için güncel miktarı, sorumlu kişiyi ve bir sonraki görüşme tarihini bulmaya çalışın. Bu bilgilerden hangisini öğrenmek için eski mesajları açmanız gerekiyorsa ilk düzenlemeyi oradan başlatın.

PakSoft ile görüşürken kullandığınız formu, CRM uygulamasını ve taleplerin hangi kanallardan geldiğini belirtmeniz yeterli. Gerçek müşteri yazışmaları yerine yukarıdaki gibi örnek bir talep paylaşabilirsiniz.

[İşletmeniz için iş akışı otomasyonu seçeneklerini inceleyin](/tr/hizmetler/workflow-automation)

[[PAKSOFT_CTA:closing]]
