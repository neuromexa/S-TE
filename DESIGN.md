# Neopruva — tasarım sistemi (retro restoran)

Neopruva, restoran, kafe, otel ve konut projelerine **toptan** masa, sandalye ve oturma
grupları satar. His: **açık, cesur, el yapımı**. Krem kâğıt zemin, Neopruva yeşili bir blok,
aksiyon için sıcak turuncu, açık yeşil ve hardal renk blokları. Bir yazılım paneli değil,
eski bir restoran menüsü ya da baskı afiş gibi. Tüm değerler `src/css/site.css` içindeki
`:root` değişkenlerindedir; sayfalar ham hex değil, isimleri kullanır.

## Renk

| Token | Değer | Görev |
|---|---|---|
| `--bg` | `#fff4e2` krem | Sayfa zemini |
| `--paper` | `#fffaf1` | Form alanları, krem üstü kartlar |
| `--surface` | `#ffe9cc` | Yumuşak bölüm bantları |
| `--ink` | `#2a1810` kakao | Metin, kenarlıklar, ofset gölgeler, aktif menü, footer |
| `--mute` | `#6b5547` | İkincil metin (kremde 6.4:1) |
| `--primary` | `#2e7d5b` Neopruva yeşili (logodaki "pruva") | Hero bloğu, oda bandı, iletişim paneli, teklif butonu |
| `--accent` | `#ff5b1f` turuncu | Ana butonlar, kayan şerit, CTA bandı. **Üstündeki yazı her zaman kakao** (beyaz 3.1:1 ile geçmez) |
| `--accent-ink` | `#c23e0c` | Krem üstünde turuncu metin (4.8:1) |
| `--leaf` | `#5cc08f` açık yeşil (logo paleti; eskiden pembe `#ffb4c8`) | Renk bloğu, etiketler (eyebrow), daireler |
| `--mustard` | `#f4b400` | Renk bloğu, rozet, başlıktaki vurgu kelimesi, footer başlıkları |
| `--peach` | `#ffe0c2` | Renk bloğu |
| `--mint` | `#cfe6df` | Renk bloğu, açık SSS |

Kurallar: ürün, kategori, adım ve blog kartları `nth-child` ile açık yeşil → hardal → şeftali →
nane sırasıyla döner. Petrol üstünde hardal metin yalnızca büyük başlıklarda (3.5:1).
Gradyan yok.

## Yazı

- **Tilt Warp** (yalnız 400): h1–h3, kart başlıkları, kayan şerit, rozet, büyük sayılar.
- **Onest** 400/500/600/700: geri kalan her şey. Gövde 16px, giriş metni 17–19px.
- Ölçek: h1 `clamp(44px,6vw,88px)`, h2 `clamp(32px,3.6vw,52px)`, h3 22px, kart başlığı 26px.
- Başlık metnindeki `*kelime*` hardal vurguya (`<span class="hl">`) dönüşür (hero'da).
- İki font da `@fontsource` ile sitede barınır; Türkçe karakterler (latin-ext) dahildir.

## Biçim ve derinlik

- Köşe: kartlarda `--r` 28px; büyük bloklarda 40–48px; buton, çip ve alanlar hap (pill) biçiminde.
- Kenarlık: etkileşimli kart ve panellerde 2px kakao.
- Tek önemli gölge: sert ofset `--pop` (`4px 4px 0 kakao`). Üzerine gelince kart
  `translate(-3px,-3px)` kalkar ve gölge 6px olur. Kartlarda yumuşak bulanık gölge yok.

## Bileşenler

- **Butonlar**: `.btn.accent` turuncu + kakao yazı + ofset gölge (ana aksiyon); `.btn.primary`
  Neopruva yeşili; `.btn.light` koyu blok üstünde krem; `.btn` kakao çerçeve. En az 50px yükseklik.
- **Logo**: Neopruva kurumsal kimlik paketindeki çizgiye çevrilmiş yatay SVG (`public/brand/`);
  açık zeminde renkli, koyu zeminde negatif. Yatay logo tasarımcının güncel paketinden
  olduğu gibi alınır (Aralık 2026 güncellemesi: yazı ikona göre dikeyde ortalandı). Üst menüde 34 px, telefonda 26 px, alt bilgide 44 px yükseklik. Renkleri değiştirilmez, efekt eklenmez, en az 120 px genişlik.
  Sitenin düzeni retro restoran olarak kaldı (kullanıcı kararı, Aralık 2026). Renklerden yalnızca pembe ve
  petrol, logonun açık yeşili ve Neopruva yeşiliyle değiştirildi; Archivo Black / Inter fontları kullanılmıyor.
- **Üst menü**: solda logo, ortada menü, aktif öğe kakao hap,
  hardal aktifli TR/EN, turuncu sayaçlı yeşil teklif butonu.
- **Hero**: Neopruva yeşili yuvarlak blok, ürünün arkasında açık yeşil daire, eğik hardal rozet,
  yüzen krem ürün kartı. Altında eğik turuncu kayan şerit (azaltılmış harekette durur).
- **Eyebrow**: açık yeşil hap, büyük harf 13px kalın.
- **Footer**: kakao zemin, hardal Tilt Warp başlıklar, açık yeşil ikonlar.
- **Sayfa başlıkları**: sağ üst köşede bir açık yeşil ve bir hardal daire.

## Görsel

Ürün render'ları şeffaf zeminle renk bloklarının üstünde; oda render'ları krem başlık
kartıyla. İkonlar: `src/core/dom.js` içindeki çizgi seti. Emoji ve stok fotoğraf yok.
