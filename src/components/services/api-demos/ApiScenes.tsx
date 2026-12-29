'use client';

import type { ReactNode } from 'react';
import { Scene, Node, Flow, type WIconName } from '../workflow-demos/WfScenes';

// Scroll-in explanatory scenes for the API Entegrasyonu pages: node-and-connector diagrams that build up when
// scrolled into view (the Scene wrapper handles that). Representative wording only: no client names, results or prices.

const Lane = ({ title, children }: { title: string; children: ReactNode }) => <div className="rounded-xl border border-heritage-sand bg-white/70 p-3"><p className="mb-2 text-xs font-semibold text-gray-600">{title}</p><div className="space-y-2">{children}</div></div>;

/* ---------------------------------------------------------------- overview */

export function ApiNeedScene() {
  return <Scene title="Mevcut bağlantı yeterli mi, yeni bir API mi gerekir?" note="Karar, yazılımlarınızın hangi işlemlere izin verdiğine bakılarak verilir.">
    <div className="grid gap-3 @2xl:grid-cols-3">
      <Lane title="Yazılımlar API sunuyor"><Node icon="link" title="Hazır bağlantı" sub="Kurulum ve test kapsamı buna göre belirlenir" tone="ok" /><Node icon="api" title="Eksik işlem varsa" sub="İki sistem arasında veri dönüştüren bağlantı" /></Lane>
      <Lane title="Yazılımınızı açmak istiyorsunuz"><Node icon="lock" title="Özel API" sub="Bayi yalnızca kendi siparişlerini görür" tone="ok" /><Node icon="doc" title="Kullanım kılavuzu" sub="Örnek istek, yanıt ve hata açıklamaları" /></Lane>
      <Lane title="API yok"><Node icon="doc" title="Dosya aktarımı" sub="Örneğin günlük XML ile ürün güncellemesi" /><Node icon="clock" title="Anlık stok gerekiyorsa" sub="Yöntemin uygunluğu ayrıca değerlendirilir" tone="warn" /></Lane>
    </div>
  </Scene>;
}

export function ApiFailureScene() {
  return <Scene title="Yanıt gelmediğinde sipariş hemen yeniden gönderilmez" note="Karşı sistem sorgulamaya izin vermiyorsa sonuç belirsiz kalır ve işlem incelemeye ayrılır.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Sipariş gönderilir" sub="Yanıt mağazaya ulaşmaz" />,
      <Node key="2" icon="search" title="Kayıt var mı?" sub="ERP’de aynı sipariş kodu sorgulanır" tone="ok" />,
      <Node key="3" icon="retry" title="Kayıt yoksa" sub="Yalnızca eksik aktarım yeniden denenir" />,
    ]} />
    <div className="mt-3 grid gap-2 @lg:grid-cols-2">
      <Node icon="check" title="Kayıt varsa" sub="İkinci kayıt açılmaz, durum eşitlenir" tone="ok" />
      <Node icon="flag" title="Sonuç belirsizse" sub="Sorumlu kişiye kontrol işi düşer" tone="human" />
    </div>
  </Scene>;
}

/* ---------------------------------------------------------------- features */

export function ApiCrmMatchScene() {
  return <Scene title="Ortak e-postadan gelen talep hangi teklife ait?" note="Aynı şirketin birden fazla açık teklifi olabilir; kural, CRM’inize göre belirlenir.">
    <Flow nodes={[
      <Node key="1" icon="mail" title="Mesaj gelir" sub="“Miktarı artırabilir miyiz?”" />,
      <Node key="2" icon="merge" title="Şirket ve teklif numarası" sub="İkisi de ayrı kontrol edilir" tone="ok" />,
      <Node key="3" icon="user" title="Teklif belirsizse" sub="Miktarlar korunur, satış ekibi seçer" tone="human" />,
    ]} />
  </Scene>;
}

export function ApiShipmentStatusScene() {
  const steps: [WIconName, string, string][] = [['tag', 'Etiket basıldı', 'Müşteriye henüz “Yola çıktı” gitmez'], ['truck', 'Taşıyıcı teslim aldı', 'Mağazada durum güncellenir'], ['bell', 'Müşteri bildirimi', 'Teslim aşamalarına göre gider']];
  return <Scene title="Kargo durumu mağazaya hangi sırayla yansır?" note="Aşamalar kullandığınız kargo firmasının sunduğu kayıtlara göre eşleştirilir.">
    <Flow nodes={steps.map(([icon, title, sub], i) => <Node key={title} icon={icon} title={title} sub={sub} tone={i === 1 ? 'ok' : 'n'} />)} />
  </Scene>;
}

/* ---------------------------------------------------------------- technologies */

export function ApiAccessScene() {
  return <Scene title="Aynı bağlantıda okuma ve yazma izni ayrı tanımlanır" note="Yöntem (API anahtarı, OAuth vb.) sağlayıcının desteklediği seçeneklere bağlıdır.">
    <div className="grid gap-3 @2xl:grid-cols-2">
      <Lane title="Okuma bağlantısı"><Node icon="order" title="Siparişleri okur" sub="Değişiklik yapamaz" tone="ok" /></Lane>
      <Lane title="Yazma bağlantısı"><Node icon="box" title="Stok miktarını günceller" sub="Yalnızca bu işleme yetkili" tone="human" /><Node icon="retry" title="Erişim yenilenirken" sub="Kimin yapacağı ve nasıl sınanacağı belgelenir" /></Lane>
    </div>
  </Scene>;
}

export function ApiVersionScene() {
  return <Scene title="Sağlayıcı API sürümünü değiştirdiğinde" note="Yayın sonrası sürüm takibi bakım kapsamına göre planlanır.">
    <Flow nodes={[
      <Node key="1" icon="doc" title="Sürüm duyurusu" sub="Değişen alanlar belirlenir" />,
      <Node key="2" icon="link" title="Eşleştirmelerle karşılaştırma" sub="Örneğin tek takip numarası yerine paket listesi" tone="ok" />,
      <Node key="3" icon="check" title="Tek ve çok paketli siparişle test" tone="human" />,
    ]} />
  </Scene>;
}

/* ---------------------------------------------------------------- process */

export function ApiMappingScene() {
  return <Scene title="İki mağaza aynı sipariş numarasını gönderirse" note="Eşleştirme kuralları iki sisteminize göre birlikte kararlaştırılır.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Mağaza A · 10482" sub="Mağaza kodu + numara" />,
      <Node key="2" icon="merge" title="Birleşik anahtar" sub="Dış sipariş referansı olarak yazılır" tone="ok" />,
      <Node key="3" icon="db" title="ERP’de iki ayrı kayıt" sub="Mağaza B · 10482 ile karışmaz" />,
    ]} />
  </Scene>;
}

export function ApiCutoverScene() {
  const steps: [WIconName, string, string, 'n' | 'ok' | 'warn' | 'human'][] = [
    ['flag', 'Geçiş sınırı', 'Eski yöntemle işlenen son sipariş belirlenir', 'n'],
    ['order', 'Sınırlı başlangıç', 'Tek mağaza ya da küçük sipariş grubu', 'ok'],
    ['search', 'Karşılaştırma', 'Numara, kalem ve tutarlar birlikte kontrol edilir', 'n'],
    ['stop', 'Sorun görülürse', 'Kapsam genişletilmez, yeni aktarımlar durdurulur', 'warn'],
  ];
  return <Scene title="Canlıya geçişte adım adım ilerleme" note="Bağlantıyı durdurmak ERP’de açılmış fişleri geri almaz; düzeltmeler ilgili birimin onayıyla yapılır.">
    <Flow nodes={steps.map(([icon, title, sub, t]) => <Node key={title} icon={icon} title={title} sub={sub} tone={t} />)} />
  </Scene>;
}

/* ---------------------------------------------------------------- portfolio */

export function ApiMobileScene() {
  return <Scene title="“Siparişlerim” ekranı hangi kayıtlardan oluşur?" note="Örnek senaryodur; alanlar uygulamanızın ihtiyacına göre belirlenir.">
    <Flow nodes={[
      <Node key="1" icon="user" title="Mobil uygulama" sub="Müşteri “Siparişlerim”i açar" />,
      <Node key="2" icon="api" title="Özel API" sub="Müşteri yalnızca kendi siparişini görür" tone="ok" />,
      <Node key="3" icon="layers" title="Tek sipariş görünümü" sub="Ürünler, paketler ve takip numaraları birlikte" tone="human" />,
    ]} />
  </Scene>;
}

/* ---------------------------------------------------------------- pricing */

export function ApiThirdPartyScene() {
  return <Scene title="Üçüncü taraf ücretleri kime ödenir?" note="Geçerli bedeli sağlayıcınızın hesabınıza ait teklifinden doğrulayabilirsiniz.">
    <div className="grid gap-3 @2xl:grid-cols-3">
      <Lane title="PakSoft"><Node icon="api" title="Geliştirme ve test" sub="Teklifte ayrı kalem" tone="human" /></Lane>
      <Lane title="Mağaza, ERP, kargo sağlayıcısı"><Node icon="layers" title="Ek modül, limit, abonelik" sub="Gerekirse doğrudan sağlayıcıya" /></Lane>
      <Lane title="Altyapı"><Node icon="server" title="Ayrı sunucu gerekiyorsa" sub="Barındırma gideri belirtilir" /></Lane>
    </div>
  </Scene>;
}


/* ---------------------------------------------------------------- round 2: remaining sections */

export function ApiManualDataScene() {
  return <Scene title="Elle taşınan her bilgi için esas alınan sistem seçilir" note="Örnekler temsilidir; hangi sistemin esas alınacağı sizin yazılımlarınıza göre belirlenir.">
    <div className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
      <Lane title="Sipariş ve muhasebe"><Node icon="order" title="Ödemesi onaylanan sipariş" sub="Ürün kodu, adet, indirim, teslimat bedeli" /><Node icon="doc" title="Muhasebe alanları" sub="Kısmi iptalde düzeltme kuralı baştan belirlenir" tone="ok" /></Lane>
      <Lane title="Stok ve ürün"><Node icon="box" title="Depoda ayrı renk kodları" sub="Her kod doğru seçenekle eşlenir" /><Node icon="check" title="Yalnızca ilgili seçenek" sub="Mavi ürünün miktarı güncellenir" tone="ok" /></Lane>
      <Lane title="Kargo takibi"><Node icon="truck" title="İki paket" sub="Her takip numarası kendi paketine bağlanır" /><Node icon="bell" title="Sipariş ekranı" sub="İkinci paketin yolda olduğu görünür" tone="ok" /></Lane>
      <Lane title="Satış ve müşteri"><Node icon="mail" title="Teklif talebi" sub="CRM’e aktarılır" /><Node icon="flag" title="Eşleşme belirsizse" sub="Satış ekibi kontrol eder" tone="human" /></Lane>
    </div>
  </Scene>;
}

export function ApiQuoteInfoScene() {
  return <Scene title="İlk görüşme için teknik belge gerekmez" note="Dört bilgi, uygun yöntemi seçmek için yeterli bir başlangıçtır.">
    <Flow nodes={[
      <Node key="1" icon="link" title="İki yazılımın adı" sub="Örneğin mağaza ve ERP" />,
      <Node key="2" icon="layers" title="Aktarılacak bilgiler" sub="Sipariş, stok, takip numarası…" />,
      <Node key="3" icon="clock" title="İşlem sayısı ve gecikme" sub="Günlük adet; en fazla ne kadar beklenebilir" />,
      <Node key="4" icon="check" title="Uygun yöntem" sub="Seçenekler birlikte karşılaştırılır" tone="ok" />,
    ]} />
    <p className="mt-3 text-xs text-gray-600">Formda parola, API anahtarı veya müşteri bilgisi paylaşılmaz.</p>
  </Scene>;
}

export function ApiDeliverablesScene() {
  return <Scene title="Proje sonunda ekibinize teslim edilenler" note="Teklifte belirlenen bağlantılar için hazırlanır; özel API geliştirilirse ek olarak belgelenir.">
    <div className="grid gap-3 @2xl:grid-cols-2">
      <Lane title="Her bağlantı için"><Node icon="merge" title="Alan eşleştirme tablosu" sub="Hangi alan hangi alana yazılır" /><Node icon="check" title="Örnek test sonuçları" sub="Beklenen ve gözlenen sonuç" tone="ok" /><Node icon="search" title="Bekleyen işlem kontrolü" sub="Takılan kaydı bulma adımları" /></Lane>
      <Lane title="Özel API geliştirildiyse"><Node icon="doc" title="Örnek istekler ve yanıtlar" sub="Teknik ekibiniz için" tone="human" /><Node icon="flag" title="Hata açıklamaları" sub="Hangi hatada ne yapılacağı" tone="human" /></Lane>
    </div>
  </Scene>;
}

export function ApiExtraScopeScene() {
  return <Scene title="Ayrıca planlanan işler" note="Bunlar ilk bağlantı kapsamına otomatik girmez; ihtiyaç varsa teklifte ayrı gösterilir.">
    <div className="grid gap-2 @lg:grid-cols-2 @4xl:grid-cols-4">
      <Node icon="clock" title="Geçmiş kayıtların taşınması" sub="Önceki yılların siparişleri" />
      <Node icon="tag" title="Eksik ürün kodları" sub="Tek tek düzeltme çalışması" />
      <Node icon="order" title="Yeni mağaza kurulumu" sub="Ayrı bağlantı olarak ele alınır" />
      <Node icon="search" title="Sürekli izleme" sub="İsterseniz ayrıca fiyatlandırılır" />
    </div>
    <div className="mt-2"><Node icon="coin" title="Sağlayıcının API paketi" sub="Ek paket gerekiyorsa geliştirme teklifinden ayrı gösterilir" tone="warn" /></div>
  </Scene>;
}

export function ApiPermissionDataScene() {
  return <Scene title="API sunmak her işlemin yapılabileceği anlamına gelmez" note="Teklif öncesi sağlayıcının belgeleri, hesabınızın izinleri ve örnek bir kayıt birlikte incelenir.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Siparişleri okuma" sub="Hesabınızda izin var" tone="ok" />,
      <Node key="2" icon="lock" title="Takip numarası yazma" sub="Yetki olmayabilir" tone="warn" />,
      <Node key="3" icon="flag" title="Eksik izin" sub="Sağlayıcıdan ne talep edileceği yazılır" tone="human" />,
    ]} />
  </Scene>;
}

export function ApiMonitorScene() {
  const rows: [WIconName, string, string][] = [['clock', 'Son başarılı stok güncellemesi', 'Mağazadaki miktar ne kadar güncel?'], ['tag', 'Eşleşmeyen ürün kodları', 'Hangi depo kartı kontrol edilmeli?'], ['order', 'Bekleyen en eski sipariş', 'Sevkiyat saatine yetişmeyen kayıt var mı?'], ['merge', 'Kaynak ve hedef farkı', 'Mağazada olup ERP’de olmayan sipariş hangisi?']];
  return <Scene title="Yanıt almak yetmez: sonuç ekibin sorusuna göre izlenir" note="İzlenecek bilgiler işlemin türüne göre seçilir; uyarı kuralları teklifte yazılır.">
    <div className="grid gap-2 @lg:grid-cols-2">{rows.map(([icon, title, sub], i) => <Node key={title} icon={icon} title={title} sub={sub} tone={i === 3 ? 'human' : 'n'} />)}</div>
  </Scene>;
}

export function ApiStartScene() {
  return <Scene title="İlk aşamada ne olur?" note="Elde edilen sonuç: ilk sürüme girecek işlemler, erişim ihtiyaçları ve sağlayıcıdan beklenen yanıtlar.">
    <Flow nodes={[
      <Node key="1" icon="user" title="İlk görüşme" sub="Programlar, günlük işlem sayısı, en sık aksayan adım" />,
      <Node key="2" icon="doc" title="Belge ve örnek kayıt" sub="Kişisel bilgilerden arındırılmış" />,
      <Node key="3" icon="api" title="Test hesabı" sub="Hangi alanlar okunabiliyor, hangileri yazılabiliyor" tone="ok" />,
      <Node key="4" icon="flag" title="Eksik izin" sub="Sağlayıcıdan talep edilecekler yazılır" tone="human" />,
    ]} />
  </Scene>;
}

export function ApiHandoverScene() {
  return <Scene title="Devirde ekibinizle birlikte uygulanan adımlar" note="Sağlayıcı bir API sürümünü değiştirdiğinde uyarlamayı kimin yapacağı teklifte belirlenir.">
    <Flow nodes={[
      <Node key="1" icon="search" title="Bekleyen kaydı bulma" sub="Takılan işlemi listeden bulursunuz" />,
      <Node key="2" icon="doc" title="Hata nedenini okuma" sub="Alan açıklamaları ve hata notları" />,
      <Node key="3" icon="retry" title="Düzeltme" sub="Kayıt düzeltilir" />,
      <Node key="4" icon="check" title="Sonucu doğrulama" sub="İki sistemde aynı kayıt görülür" tone="ok" />,
    ]} />
  </Scene>;
}

export function ApiHandoffTestScene() {
  return <Scene title="Aynı test siparişi üç yerde açılır" note="Fark çıkarsa kayıtlar üzerinden hangi sistemde ortaya çıktığı izlenir.">
    <div className="grid gap-2 @lg:grid-cols-3">
      <Node icon="order" title="Mağaza" sub="Ürün miktarları ve paket durumları" />
      <Node icon="db" title="ERP" sub="Aynı sipariş, aynı miktarlar" />
      <Node icon="user" title="Mobil uygulama" sub="Müşterinin gördüğü ekran" />
    </div>
    <div className="mt-2 grid gap-2 @lg:grid-cols-2">
      <Node icon="check" title="Teslim raporu" sub="Başlangıç verisi, beklenen davranış, gözlenen sonuç" tone="ok" />
      <Node icon="retry" title="Yeniden test adımları" sub="Sonraki güncellemede aynı senaryo denenebilir" tone="human" />
    </div>
  </Scene>;
}

export function ApiMaintenanceScene() {
  return <Scene title="Bakım için üç durumu ayrı sorun" note="Aylık ödeme, canlıya geçişten sonra hangi sorumlulukları PakSoft’tan istediğinize bağlıdır.">
    <div className="grid gap-2 @lg:grid-cols-3">
      <Node icon="stop" title="Teslim edilen işte hata" sub="Onaylı test senaryosu çalışmıyorsa hangi koşulda düzeltilir?" tone="warn" />
      <Node icon="api" title="Sağlayıcı değişikliği" sub="Yeni API sürümüne uyarlama bakım bedeline dahil mi?" tone="warn" />
      <Node icon="order" title="Yeni talep" sub="İkinci mağaza veya kargo firması yeniden fiyatlandırılır mı?" tone="warn" />
    </div>
    <div className="mt-2"><Node icon="bell" title="Düzenli izleme isterseniz" sub="Kontrol sıklığı, uyarı alacak kişiler ve müdahale saatleri ayrıca fiyatlandırılır" tone="human" /></div>
  </Scene>;
}

export function ApiScopeCompareScene() {
  return <Scene title="İki temsili kapsam: aynı mağaza ve ERP, farklı veri yönü" note="İkinci projede mağazadan ERP’ye de veri gittiği için iki ekibin doğrulayacağı işlem sayısı artar.">
    <div className="grid gap-3 @2xl:grid-cols-2">
      <Lane title="A · Takip numarası aktarımı"><Node icon="db" title="ERP" sub="Takip numarası" /><Node icon="truck" title="Mağaza" sub="İki paketin numaraları ayrı görünür" tone="ok" /></Lane>
      <Lane title="B · Sipariş, stok ve iade"><Node icon="order" title="Mağaza → ERP" sub="Sipariş ve iade talebi" /><Node icon="box" title="ERP → mağaza" sub="Stok ve gönderi bilgisi" /><Node icon="check" title="Kısmi iade" sub="Yalnızca ilgili ürünün stoğunu değiştirir" tone="ok" /></Lane>
    </div>
  </Scene>;
}

export function ApiQuoteWriteScene() {
  return <Scene title="İyi bir teklif talebinde neler yazar?" note="Örnek talebi kendi işinize göre uyarlayabilirsiniz.">
    <Flow nodes={[
      <Node key="1" icon="order" title="Bugünkü durum" sub="Mağaza, depolar, günlük sipariş sayısı" />,
      <Node key="2" icon="user" title="Elle yapılan iş" sub="Takip numaraları mağazaya elle giriliyor" />,
      <Node key="3" icon="flag" title="İlk aşama sınırı" sub="Yalnızca yeni gönderiler; iadeleri ekip yönetir" tone="ok" />,
    ]} />
  </Scene>;
}
