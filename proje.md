# Fatih Bilgin | Kişisel web sitesi

## Amaç

fatihbilgin.com.tr alan adı üzerinden Fatih Bilgin'in yazılım geliştirme uzmanlığını, hizmetlerini ve geliştirdiği oyun/uygulama/yazılımları sunan Türkçe kişisel portföy sitesi.

## Mimari ve yayınlama

- Saf HTML, CSS ve JavaScript kullanılır. Derleme, paket yöneticisi veya sunucu gerektirmez.
- GitHub Pages üzerinden yayınlanır. Depo: `DevAppAndGameStudio/devappandgamestudio.github.io`.
- Yayın kaynağı: `main` dalı, kök dizin. `CNAME` dosyası özel alan adını içerir. `.nojekyll` statik dosyaların doğrudan yayınlanmasını sağlar.
- Alan adı: `fatihbilgin.com.tr`. GitHub Pages için DNS kayıtları ayrıca alan adı sağlayıcısından ayarlanır.
- İletişim bölümünde Fatih Bilgin'in telefon numarası ve WhatsApp sohbet bağlantısı yer alır. Sayfanın sağ alt köşesindeki sabit WhatsApp butonu da aynı bağlantıyı kullanır. GitHub profil adresi ziyaretçilere gösterilmez.

## Dosya yapısı

| Dosya veya dizin | Sorumluluk |
| --- | --- |
| `index.html` | Ana sayfa; tanıtım, hakkımda, dört hizmet, portföy, iletişim |
| `assets/style.css` | Duyarlı koyu tema, bileşenler, açılış ve kaydırma animasyonları |
| `assets/site.js` | Mobil menü, animasyonlar, proje listesi, kategori filtreleri |
| `assets/projects.js` | Proje veri doğrulama, güvenli bağlantı, ortak görsel ve DOM yardımcıları |
| `uygulama/index.json` | Proje kayıtlarının merkezi veri dosyası |
| `oyun/` | Oyunlara ait dosyalar, görseller ve web oyunları |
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
  "tags": ["Unity", "C#"],
  "links": [{"label": "Google Play", "url": "https://play.google.com/"}]
}
```

Kategoriler `oyun`, `uygulama`, `web` ve `yazilim` değerleridir. Görseller `uygulama/` veya `oyun/` dizinine yüklenebilir veya HTTPS görsel adresi kullanılabilir. Oyunlar portföye `oyun` kategorisiyle yönetim panelinden eklenir. Tarayıcı oyunları ayrı alt dizinler halinde `oyun/` altında saklanabilir. Detay adresi `/uygulama/?id=benzersiz-kimlik` biçimindedir. İlk yayın boş proje listesiyle yapılır, gerçek projeler yönetim panelinden girilir.

## Yönetim

1. `/yonetim/` adresini doğrudan aç. Ana sayfada yönetim paneli bağlantısı yer almaz.
2. Depo için Contents okuma/yazma izni olan bir GitHub erişim anahtarı gir.
3. Proje alanlarını doldur ve kaydet. Düzenleme/silme de aynı panelden yapılabilir.
4. GitHub Pages yayını yeni commit sonrasında otomatik güncellenir.

Yönetim paneli statik bir sayfadır. Yetkilendirmeyi GitHub API yapar. Anahtar sadece sayfa açıkken bellekte tutulur ve repoya yazılmaz. Anahtarları kaynak koduna, JSON verisine veya commit mesajlarına ekleme. Her güncelleme dosyanın son SHA değerini kullanır. GitHub çakışma bildirirse listeyi yenile ve kayıtları kontrol et.

## Yerel geliştirme

```sh
python3 -m http.server 8000
```

Tarayıcıda `http://localhost:8000` adresini aç. Proje verileri fetch ile yüklendiğinden HTTP sunucusu kullan.

## Sonraki çalışmalar

- Gerçek uygulama ve oyun kayıtlarını ekle.
- İstenilen profil fotoğrafı, sosyal ağ ve doğrulanmış iletişim bilgilerini ekle.
- Alan adı DNS yönlendirmesini tamamla ve HTTPS durumunu doğrula.
- Tasarım dilini ve statik GitHub Pages mimarisini koru; değişiklikleri bu dosyada güncelle.
