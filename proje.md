# Fatih Bilgin | Kişisel web sitesi

## Amaç

fatihbilgin.com.tr alan adı üzerinden Fatih Bilgin'in yazılım geliştirme uzmanlığını, hizmetlerini ve geliştirdiği oyun/uygulama/yazılımları sunan Türkçe kişisel portföy sitesi. Bu dosya sonraki konuşmalarda yapılan kararları, mimariyi ve yayın durumunu hatırlamak için güncel tutulur.

## Ana sayfanın içeriği ve tasarımı

- Marka: Fatih Bilgin / `fb.`. Yazılım Geliştirme Uzmanı tanıtımı, hakkımda, hizmetler, portföy ve iletişim bölümleri bulunur.
- Hizmetler: Web Sitesi, E-Ticaret, Mobil Uygulama / Oyun ve Kişiye Özel Yazılım Geliştirme.
- Görsel dil: koyu gri arka plan, yeşil vurgu rengi, büyük başlıklar, FB monogramı, animasyonlu açılış ve kaydırma geçişleri. Mobil menü ve küçük ekranlara uygun kart yerleşimleri vardır. Hareket azaltma tercihi desteklenir.
- Portföyde tüm projeler, oyunlar, uygulamalar, web ve yazılım kategori filtreleri yer alır. İlk oyun kaydı olarak SkyArc – Uçuş Simülatörü eklendi.
- İletişim numarası: `0539 987 79 07`. Telefon bağlantısı `tel:+905399877907`, WhatsApp sohbet bağlantısı `https://wa.me/905399877907`. İletişim bölümünde WhatsApp butonu ve sağ alt köşede sabit WhatsApp butonu bulunur.
- Kullanıcının isteğiyle GitHub profil bağlantısı ve ana sayfadaki Yönetim bağlantısı kaldırıldı. Yönetim paneli doğrudan adresinden açılır.

## Mimari ve yayınlama

- Saf HTML, CSS ve JavaScript kullanılır. Derleme, paket yöneticisi veya sunucu gerektirmez.
- GitHub Pages üzerinden yayınlanır. Depo: `DevAppAndGameStudio/devappandgamestudio.github.io`.
- Yayın kaynağı: `main` dalı, kök dizin. `CNAME` dosyası özel alan adını içerir. `.nojekyll` statik dosyaların doğrudan yayınlanmasını sağlar.
- Alan adı: `fatihbilgin.com.tr`. Alan adı HostLAB'da tescilli, DNS yönetimi Cloudflare'da, statik site barındırması GitHub Pages'te yapılır.
- Depo adresi: `https://github.com/DevAppAndGameStudio/devappandgamestudio.github.io`. Varsayılan Pages adresi `https://devappandgamestudio.github.io/` özel alan adı bağlıyken ona yönlenir.
- GitHub Pages her güncelleme sonrası otomatik derleme ve dağıtım çalıştırır. Yerel değişiklikleri commit ve push ile `main` dalına gönder, yayımlanan son sürümü kontrol et.
- Yönetim paneli GitHub'a doğrudan commit yapabildiği için yeni yerel değişikliklerden önce `git pull --ff-only` ile uzak `main` dalını eşitle.

## Alan adı, DNS ve HTTPS

HostLAB'daki nameserver adresleri Cloudflare'ın verdiği adreslerle değiştirildi:

- `arya.ns.cloudflare.com`
- `bill.ns.cloudflare.com`

Cloudflare DNS Records altında site için beş kayıt bulunur. `@`, `fatihbilgin.com.tr` ana alan adını belirtir.

| Tür | Ad | Hedef |
| --- | --- | --- |
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |
| CNAME | www | `devappandgamestudio.github.io` |

Mevcut e-posta ve FTP kayıtlarının eski sunucu üzerindeki hedefleri korunarak web yönlendirmesi ayrıldı. İleride e-posta hizmeti kurulacaksa MX, SPF, DKIM ve DMARC kayıtlarını seçilen sağlayıcının talimatlarına göre düzenle.

### Son doğrulanan yayın durumu (24 Aralık 2026)

- Cloudflare alan adı doğrulaması tamamlandı, nameserver geçişi başarıyla gerçekleşti.
- GitHub Pages özel alan adı olarak `fatihbilgin.com.tr` bağlı ve yayın durumu `built`.
- GitHub Pages'in doğrudan SSL sertifikası henüz hazırlanmamış durumda. Kullanıcının isteğiyle geçici olarak dört A kaydı ve www CNAME kaydı Cloudflare'da `Proxied`, Cloudflare Universal SSL aktif ve şifreleme modu `Full` olarak kullanılıyor.
- `https://fatihbilgin.com.tr/` adresinde gerçek portföyün açıldığı ve HTTP 200 yanıtı verdiği doğrulandı. Cloudflare ön taraf için geçerli HTTPS sağlar; geçici Full modu kaynak sunucunun sertifikasını doğrulamaz.
- GitHub'ın geçerli sertifikası hazır olduğunda GitHub Pages ayarlarında `Enforce HTTPS` etkinleştirilecek, ardından web sitesine ait beş Cloudflare kaydı `DNS only` durumuna döndürülecek. HTTPS, HTTP yönlendirmesi ve yönetim sayfası tekrar doğrulanacak. Otomatik takip bu bekleyen iş için etkin.
- Proxy açıkken GitHub sertifika doğrulaması gecikebilir; gerekirse kullanıcıyla DNS Only moduna dönme kararı verilerek sertifika hazırlığı sürdürülecek.
- Bu durum tarihli bir kayıt olup güncel SSL ve DNS durumunu gerektiğinde canlı servisten yeniden sorgula.

## Dosya yapısı

| Dosya veya dizin | Sorumluluk |
| --- | --- |
| `index.html` | Ana sayfa; tanıtım, hakkımda, dört hizmet, portföy, iletişim |
| `assets/style.css` | Duyarlı koyu tema, bileşenler, açılış ve kaydırma animasyonları |
| `assets/site.js` | Mobil menü, animasyonlar, proje listesi, kategori filtreleri |
| `assets/projects.js` | Proje veri doğrulama, güvenli bağlantı, ortak görsel ve DOM yardımcıları |
| `uygulama/index.json` | Proje kayıtlarının merkezi veri dosyası |
| `uygulama/skyarc/` | SkyArc oyununun bağımsız tanıtım sitesi, çok dilli gizlilik politikası ve görselleri |
| `oyun/` | Oyunlara ait dosyalar, görseller ve web oyunları; klasör GitHub'da `.gitkeep` ile tutuluyor |
| `uygulama/index.html` | URL'deki id ile proje detay sayfası |
| `assets/detail.js` | Proje detay sayfası davranışları |
| `yonetim/index.html` | Proje ekleme, düzenleme ve silme yönetim paneli |
| `assets/admin.js` | GitHub Contents API bağlantısı, veri okuma ve commit |
| `assets/subpage.css` | Detay ve yönetim sayfaları stilleri |

## Proje kayıt formatı

```json
{
  "id": "benzersiz-kimlik",
  "title": "Proje adı",
  "category": "oyun",
  "description": "Kısa tanıtım",
  "details": "Detaylı tanıtım",
  "image": "uygulama/gorsel.png",
  "page": "uygulama/ornek/",
  "tags": ["Unity", "C#"],
  "links": [{"label": "Google Play", "url": "https://play.google.com/"}]
}
```

Kategoriler `oyun`, `uygulama`, `web` ve `yazilim` değerleridir. Görseller `uygulama/` veya `oyun/` dizinine yüklenebilir veya HTTPS görsel adresi kullanılabilir. Oyunlar portföye `oyun` kategorisiyle yönetim panelinden eklenir. Tarayıcı oyunları ayrı alt dizinler halinde `oyun/` altında saklanabilir. İsteğe bağlı `page` alanı doldurulursa portföy kartı doğrudan özel tanıtım sayfasını açar; diğer projeler `/uygulama/?id=benzersiz-kimlik` biçimindeki ortak detay sayfasını kullanır.

### SkyArc

SkyArc oyununun `ucak` projesindeki `website/` klasörü 24 Aralık 2026'da `uygulama/skyarc/` altına kopyalandı. Tanıtım sayfası, çok dilli `gizlilik.html`, stil dosyası ve tüm oyun görselleri birlikte tutulur. Ana portföyde `skyarc` kimliğiyle Oyunlar kategorisinde görünür ve oyun kartı `uygulama/skyarc/` adresini açar.

- Tanıtım: `https://fatihbilgin.com.tr/uygulama/skyarc/`
- Gizlilik politikası: `https://fatihbilgin.com.tr/uygulama/skyarc/gizlilik.html`
- App Store ve Google Play bağlantıları, kaynak SkyArc tanıtım sayfasından alındı.

## Yönetim

1. `/yonetim/` adresini doğrudan aç. Ana sayfada yönetim paneli bağlantısı yer almaz.
2. Depo için Contents okuma/yazma izni olan bir GitHub erişim anahtarı gir.
3. Proje alanlarını doldur ve kaydet. Düzenleme/silme de aynı panelden yapılabilir.
4. GitHub Pages yayını yeni commit sonrasında otomatik güncellenir.

Yönetim paneli statik bir sayfadır. Yetkilendirmeyi GitHub API yapar. Anahtar sadece sayfa açıkken bellekte tutulur ve repoya yazılmaz. Anahtarları kaynak koduna, JSON verisine veya commit mesajlarına ekleme. Her güncelleme dosyanın son SHA değerini kullanır. GitHub çakışma bildirirse listeyi yenile ve kayıtları kontrol et.

Yönetim panelinin doğrudan adresi `https://fatihbilgin.com.tr/yonetim/` şeklindedir. GitHub'ın doğrudan geçerli SSL sertifikası tamamlanana kadar geçici Cloudflare Full modu üzerinden erişim anahtarı girmeme kararı alınmıştır.

## Yerel geliştirme

```sh
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Proje verileri fetch ile yüklendiğinden HTTP sunucusu kullan.

## Sonraki çalışmalar

- SkyArc dışındaki gerçek uygulama ve oyun kayıtlarını ekle.
- Gerçek oyun ve uygulamalara ait proje açıklamaları, kapak görselleri, mağaza bağlantıları ve varsa tarayıcı oyun dosyalarını ekle.
- GitHub Pages'in kendi SSL sertifikasını doğrula ve geçici Cloudflare proxy kullanımından doğrudan GitHub HTTPS yayınına geç.
- Kullanıcı `info@fatihbilgin.com.tr` adresinden e-posta gönderip almak istiyor. Ayrı e-posta barındırma hizmeti olarak Zoho Mail görüşüldü; henüz posta kutusu kurulmadı. GitHub Pages statik web barındırması sağlar, posta kutusu ayrı hizmet olmalıdır.
- Tasarım dilini ve statik GitHub Pages mimarisini koru. Sonraki değişikliklerde bu dosyayı güncel tut.
