## İlk iş akışını seçme

### İş akışı otomasyonu nedir?

Bir işlem gerçekleştiğinde, belirlediğiniz kurallara göre sonraki adımların otomatik başlamasıdır. Örneğin web sitenize bir teklif talebi geldiğinde sistem müşteri kaydını bulur, talebi kaydeder ve satış temsilcisine görev açar. Teklif fiyatını yine temsilciniz belirleyebilir.

[İş akışı otomasyonu hizmetini inceleyin](/tr/hizmetler/workflow-automation)

### Hangi işi önce otomatikleştirmeliyim?

Ekibinizin sık tekrarladığı, kuralları belli ve sonucu kolayca kontrol edilebilen bir iş seçin. Örneğin her sabah iki paneli açıp kargo numarası eksik siparişleri arıyorsanız ilk adım bu siparişlerin listesini otomatik hazırlamak olabilir.

### Hangi kararları ekibimde tutabilirim?

İndirim onayı, para iadesi veya stok uyuşmazlığı gibi durumlarda sistemin durmasını isteyebilirsiniz. İlgili kişi kaydı ve bekleme nedenini görür. Onay gelmezse işlemin beklemesi ya da başka bir yetkiliye yönlendirilmesi için kural tanımlanabilir.

[Örnek karar kurallarını görün](/tr/hizmetler/workflow-automation/ozellikler#karar-kurallari)

### Yapay zekâ kullanmam gerekiyor mu?

Hayır. Sipariş durumuna göre bildirim göndermek için belirli kurallar yeterlidir. Gelen e-postaları konularına göre ayırmak gibi serbest metin içeren işlerde yapay zekâ yardımcı olabilir. Örneğin sistem bir mesajı iade talebi olarak sınıflandırabilir, iade kararını ise ekibiniz verir.

## Mağaza, CRM ve kargo bağlantıları

### ikas, Shopify veya WooCommerce mağazamı kargo sistemime bağlayabilir miyim?

Bunu belirlemek için mağazanızın ve kargo firmanızın hangi işlemlere izin verdiğine bakarız. Örneğin takip numarasını okumak ve yeni bir gönderi oluşturmak ayrı yetkiler gerektirebilir. Önce ihtiyacınız olan işlemi örnek bir siparişte doğrularız.

### Otomasyon için n8n, Make veya Zapier aboneliği şart mı?

Hayır. Önce mevcut uygulamalarınızın işi kendi başına yapıp yapamadığını kontrol ederiz. Birden fazla sistem arasında bilgi aktarılması gerekiyorsa hazır bağlantıları, n8n gibi araçları ve özel yazılım seçeneklerini karşılaştırırız.

[Otomasyon araçlarını karşılaştırın](/tr/hizmetler/workflow-automation/teknoloji)

### Kullandığım programın API bağlantısı yoksa ne yapılabilir?

Program düzenli olarak Excel veya CSV dosyası üretebiliyorsa verileri bu dosyadan aktarabiliriz. Örneğin stok dosyası her akşam hazırlanıyorsa mağazadaki güncelleme de o dosya geldikten sonra yapılabilir. Gün içinde anlık stok takibi gerekiyorsa başka bir bağlantı yöntemi araştırırız.

### Aynı sipariş iki kez bildirilirse iki kargo etiketi çıkar mı?

Bu riski azaltmak için yeni etiket açmadan önce sipariş ve paket numarasıyla mevcut gönderiyi kontrol ederiz. Kargo firması ilk isteğe yanıt vermediyse gönderinin oluşup oluşmadığını doğrulamadan isteği tekrarlamayız. Sonuç belirsizse işlem ekip kontrolüne ayrılır.

[Örnek sipariş ve kargo senaryolarını inceleyin](/tr/hizmetler/workflow-automation/portfoy)

## Erişim ve hata yönetimi

### İlk görüşmede şifre veya müşteri bilgisi paylaşmam gerekir mi?

Hayır. Uygulama adları ve örnek bir işlem yeterlidir. Ekran görüntüsü paylaşacaksanız müşteri bilgilerini gizleyin. Kurulum aşamasında hangi işlem için hangi iznin gerektiğini belirleyip uygulamanın desteklediği yetkilendirme yöntemini seçeriz.

### Müşteri verileri üçüncü taraflara aktarılır mı?

Bu, seçilen araçlara ve gönderilen alanlara bağlıdır. Örneğin bir kargo kaydı için teslimat adresi gerekebilir. Geciken siparişleri ekibinize bildirmek içinse yalnızca sipariş numarası ve durum bilgisi yeterli olabilir. Kurulumdan önce her adımda hangi bilginin nereye gideceğini birlikte belirleriz.

### Bağlantı kesilirse bekleyen işlemler ne olur?

Önce hangi adımın tamamlandığını kontrol ederiz. Örneğin CRM kaydı oluşmuş ancak görev atanmamışsa mevcut kayda görev ekleriz. İşlemin sonucu doğrulanamıyorsa kaydı incelemeye ayırırız. Bekleyen işleri kimin izleyeceğini kurulum sırasında belirleriz.

::demo wf-retry

## Kurulum, maliyet ve teslim

### Kurulum sırasında günlük işlerimize devam edebilir miyiz?

İlk denemeleri örnek kayıtlarla yaparız. Geçişte hangi işlemlerin eski yöntemle tamamlanacağını ve otomasyonun hangi kayıttan itibaren devreye gireceğini belirleriz. Kısa bir kesinti gerekirse zamanını ekibinizle planlarız.

[Kurulum ve kabul testlerini inceleyin](/tr/hizmetler/workflow-automation/surec)

### Teklif almak için ne göndermeliyim?

Kullandığınız uygulamaları, yaklaşık aylık işlem sayısını ve ekibinizin elle yaptığı adımı yazın. Örneğin “Ayda yaklaşık 200 teklif talebi alıyoruz. Formdaki bilgileri CRM’e aktarmak ve yanıtsız talepleri görmek istiyoruz” diyebilirsiniz.

[Kurulum ve devam eden giderleri karşılaştırın](/tr/hizmetler/workflow-automation/fiyatlandirma)

### Ne kadar zaman kazandığımızı nasıl ölçeriz?

Kurulumdan önce ve sonra benzer sayıda işlem için ekibin harcadığı süreyi karşılaştırın. Örneğin 100 siparişin takibi önce 90 dakika sürerken otomasyon sonrası kontrol ve düzeltmelerle birlikte 30 dakika sürüyorsa o 100 siparişte bir saat kazanmış olursunuz. Bu örnek hesapta olduğu gibi hata düzeltme süresini de ölçüme katın.

### İş akışını teslimden sonra kendimiz değiştirebilir miyiz?

Bu, kullanılan araca ve ekibinizin yetkilerine bağlıdır. Bildirim alıcısını değiştirmek gibi ayarları ekibinize devredebiliriz. Yeni bir depo eklemek gibi birden fazla kuralı etkileyen değişikliklerde önce örnek siparişlerle test yapılmasını öneririz.

### PakSoft ile çalışmamız sona ererse otomasyon çalışmaya devam eder mi?

Akışın devamı, gerekli hesapların, sunucunun ve aboneliklerin aktif kalmasına bağlıdır. Teslimden önce hangi hesapları kimin yöneteceğini, hangi dosyaları devredeceğimizi ve hata bildirimlerinin kime gideceğini belirleriz. PakSoft’un erişimi kaldırıldığında bağlantıların çalıştığını kontrol etmek de devir planının bir parçasıdır.

## Kendi iş akışınızla ilgili bir sorunuz mu var?

Bize işlemin nerede başladığını ve hangi adımda beklediğinizi anlatın. Kullandığınız uygulamalara göre ilk olarak hangi bağlantıyı kontrol etmeniz gerektiğini birlikte belirleyelim.
