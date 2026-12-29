'use client';

import type { ReactNode } from 'react';
import { Scene, Node, Flow, type WIconName } from '../workflow-demos/WfScenes';

// Scroll-in explanatory scenes for the API Entegrasyonu pages: node-and-connector diagrams that build up when
// scrolled into view (the Scene wrapper handles that). Representative wording only: no client names, results or prices.

const Lane = ({ title, children }: { title: string; children: ReactNode }) => <div className="rounded-xl border border-heritage-sand bg-white/70 p-3"><p className="mb-2 text-xs font-semibold text-gray-600">{title}</p><div className="space-y-2">{children}</div></div>;

/* ---------------------------------------------------------------- overview */

export function ApiNeedScene() {
  return <Scene title="Mevcut bağlantı yeterli mi, yeni bir API mi gerekir?" note="Karar, yazılımlarınızın hangi işlemlere izin verdiğine bakılarak verilir.">
    <div className="grid gap-3 md:grid-cols-3">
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
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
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
    <div className="grid gap-3 md:grid-cols-2">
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
    <div className="grid gap-3 md:grid-cols-3">
      <Lane title="PakSoft"><Node icon="api" title="Geliştirme ve test" sub="Teklifte ayrı kalem" tone="human" /></Lane>
      <Lane title="Mağaza, ERP, kargo sağlayıcısı"><Node icon="layers" title="Ek modül, limit, abonelik" sub="Gerekirse doğrudan sağlayıcıya" /></Lane>
      <Lane title="Altyapı"><Node icon="server" title="Ayrı sunucu gerekiyorsa" sub="Barındırma gideri belirtilir" /></Lane>
    </div>
  </Scene>;
}

