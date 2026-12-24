## İki paketli siparişte ikinci kargo nerede?

*Temsili e-ticaret senaryosu*

Bir ev tekstili mağazası, aynı siparişteki nevresim takımını ve yastıkları ayrı depolardan gönderiyor. Müşteri ilk paketi teslim alıyor. Sipariş ekranında “Teslim edildi” ifadesini görünce yastıkların kaybolduğunu düşünüyor.

**Müşteri** — Nevresim geldi ama yastıklar yok. Onlar da teslim edilmiş görünüyor mu?

**Bot** — Paketleri ayrı ayrı kontrol edebilmem için önce siparişinizi doğrulayalım.

Müşteri doğrulamayı tamamladıktan sonra bot, mağazadaki ürünlerle kargo kayıtlarını eşleştiriyor. Bu örnekte iki ayrı gönderi görünüyor.

**Bot** — Nevresim takımınız teslim edilmiş. Yastıklarınız ikinci pakette ve henüz dağıtıma çıkmamış. İkinci paketin takip bağlantısını görmek ister misiniz?

Mağaza sisteminde yalnızca siparişin genel durumu görünüyorsa bot hangi ürünün hangi pakette olduğunu bilemez. Bu durumda müşteriye ekibin gönderileri kontrol etmesi gerektiğini söyler ve destek seçeneğini sunar.

**Nasıl değerlendiririz?** Test siparişinde iki paketin durumunu farklı seçeriz. Müşteriye gösterilen ürünün, kargo durumunun ve takip bağlantısının aynı pakete ait olduğunu kontrol ederiz.

## Kutu eksik geldiyse depo ekibine ne iletilir?

*Temsili satış sonrası destek senaryosu*

Müşteri üç kavanoz sipariş etmiş, tek paket teslim almış ve kutudan iki kavanoz çıkmış. Mağazanın kayıtlarında ikinci bir gönderi görünmüyor. Destek ekibinin eksik ürünü araştırabilmesi için önce hangi ürünün kaç adet geldiğini öğrenmesi gerekiyor.

**Müşteri** — Siparişimde bir kavanoz eksik.

**Bot** — Siparişinizi doğruladık. Hangi üründen kaç adet teslim aldınız?

**Müşteri** — Üç adet vişne reçeli almıştım. İki tane çıktı.

Bot, talebi iletmeden önce müşteriye kısa bir özet gösterir.

> Vişne reçeli · Sipariş edilen 3 adet · Teslim aldığınızı belirttiğiniz 2 adet. Eksik ürün bildiriminizi depo ekibine ileteyim mi?

Müşteri onayladığında bot destek sisteminde kayıt açmayı dener. Sistem kayıt numarası döndürürse müşteri bu numarayla talebini takip edebilir. Yeniden gönderim veya ücret iadesi kararını mağaza ekibi verir.

Kayıt sırasında bağlantı kesilirse önce talebin sisteme ulaşıp ulaşmadığı kontrol edilir. Sonuç hâlâ belirsizse müşteri aynı bildirimi tekrar göndermeye zorlanmadan bir temsilciye yönlendirilir.

**Nasıl değerlendiririz?** Destek ekranında doğru siparişe bağlı tek bir kayıt ararız. Kayıtta müşterinin beyanı, sipariş miktarı ve incelemeyi üstlenecek ekip görülebilmelidir.

## Seçilen randevu saati dolarsa ne olur?

*Temsili güzellik salonu senaryosu*

Bir müşteri WhatsApp üzerinden cumartesi günü saç kesimi için uygun saatleri soruyor. Takvimde 14.00 ve 16.00 boş görünüyor. Müşteri yanıt verene kadar salon görevlisi 14.00’ü başka birine ayırıyor.

**Müşteri** — Saat ikiyi seçiyorum.

**Bot** — 14.00 az önce doldu. Cumartesi 16.00 hâlâ uygun. Bu saati ayırmamı ister misiniz?

Müşteri yeni saati kabul ettiğinde bot takvime kayıt isteği gönderir. Takvim kaydı doğruladığında müşteriye hizmet adıyla birlikte kesinleşen gün ve saat bildirilir. Takvim yanıt vermezse bot randevunun henüz doğrulanamadığını açıklar ve salonla görüşme seçeneği sunar.

**Nasıl değerlendiririz?** Aynı saati iki kişinin seçtiği bir deneme yaparız. Takvimde kaç kayıt oluştuğunu ve her kişinin hangi mesajı aldığını karşılaştırırız.

## WhatsApp bot projesinde sonuçları nasıl ölçeriz?

Her görev için önce tamamlanma koşulunu belirleriz. Örneğin mağaza ekibinin eksik ürün bildirimini almasıyla müşterinin eksik ürüne kavuşması iki ayrı aşamadır. Bu ayrım, hangi işin botta tamamlandığını ve hangisinin ekipten yanıt beklediğini görmenizi sağlar.

| Görev | Neyi sayarız? | Hangi kayıtla kontrol ederiz? |
| --- | --- | --- |
| Paket takibi | Doğru paketin durumunu gösterebildiğimiz sorgular | Ürün ve gönderi eşleştirmesi |
| Eksik ürün bildirimi | Doğru ekibe ulaşan benzersiz talepler | Destek kaydı ve ekip ataması |
| Randevu | Seçilen saat için kesinleşen rezervasyonlar | Takvim kaydı ve müşteriye iletilen onay |

Bir oran paylaştığımızda hesaplamaya hangi görüşmelerin girdiğini de açıklarız. Örneğin yalnızca doğrulamayı geçen kişileri sayarsak doğrulama adımında takılan müşteriler görünmez. Bu yüzden sorguya başlayanları, doğrulamayı geçenleri ve doğru paket bilgisine ulaşanları aynı dönem için ayrı ayrı inceleriz.

## Sizin müşterileriniz en çok nerede bekliyor?

Sık gelen bir WhatsApp mesajını kişisel bilgileri çıkararak paylaşın. Ekibinizin bugün hangi ekrana baktığını ve müşteriye ne zaman “İşleminiz tamamlandı” diyebildiğini anlatın. İlk görüşmede bu örnek üzerinden botun üstlenebileceği işi ve sonucu nasıl kontrol edeceğimizi belirleyelim.

Diğer kullanım alanlarını [WhatsApp Bot Geliştirme](/tr/hizmetler/whatsapp-bots) sayfasında, deneme ve yayına geçiş adımlarını [çalışma sürecimizde](/tr/hizmetler/whatsapp-bots/surec) inceleyebilirsiniz.
