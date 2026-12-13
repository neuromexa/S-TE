# Expo — tasarım sistemi

Expo, restoran, kafe, otel ve konut projelerine **toptan** masa, sandalye ve oturma
grupları satar. Site bir katalog ve teklif aracıdır: ürün öne çıkar, arayüz onu taşır.
His: **güvenilir, malzeme odaklı, canlı ama sakin**. Sayfa açık (krem) kalır;
yapıyı derin zümrüt, eylemi canlı terrakota taşır.

> Marka adı ve logo geçicidir (`src/content/brand.js`). Logo gelince renkler bu tabloya göre kontrol edilmeli.

## Renk

| Token | Değer | Rol |
|---|---|---|
| `--bg` | `#fbf8f3` | Sayfa zemini (krem) |
| `--paper` | `#fffdf9` | Kart, form, açılır menü zemini |
| `--surface` | `#f1eae0` | Yumuşak bantlar, başlık geçişleri, 3B zemini |
| `--stone` | `#e8dfd2` | Görsel arka planları |
| `--line` / `--line-strong` | `#e4dacb` / `#cfc2af` | Kenarlık / input kenarı |
| `--ink` | `#18201c` | Ana metin, altbilgi zemini |
| `--mute` | `#5b635d` | İkincil metin (krem üstünde 5.9:1) |
| `--primary` | `#1f4a3a` | **Yapı rengi**: koyu bantlar, seçili durum, teklif butonu, linkler (krem üstünde 9.4:1) |
| `--primary-tint` | `#dce8e1` | Seçili nav/çip zemini |
| `--accent` | `#c2562b` | **Eylem rengi**: birincil buton dolgusu (beyaz metin 4.5:1), CTA bandı, ikon vurgusu |
| `--accent-ink` | `#b44d24` | Krem üstünde terrakota metin (eyebrow, etiket; 4.9:1) |
| `--accent-on-dark` | `#f0a27c` | Yeşil/koyu zemin üstünde terrakota metin (4.8:1) |
| `--ok` / `--err` | `#2f6b4a` / `#b03a2e` | Başarı / hata |

Kurallar:
- Sayfa başına **bir** terrakota birincil buton grubu; diğerleri hayalet (ghost) ya da link.
- Koyu yeşil bant (`.band.dark`) bölüm vurgusu içindir, ardışık iki koyu bant olmaz.
- Terrakota metin her zaman `--accent-ink` (krem) veya `--accent-on-dark` (koyu) ile yazılır; `--accent` metin rengi değildir.
- Altın (ürün metali) yalnız 3B sahnede; arayüz rengi değildir.

## Tipografi

- **Başlık:** Instrument Serif 400 (h1, h2, kategori ve mekân adları).
- **Gövde ve arayüz:** Instrument Sans 400/500/600/700.
- Yazı tipleri siteyle birlikte sunulur (`@fontsource`), Google'a istek gitmez.
- Ölçek: 13 (eyebrow, büyük harf, +0.09em) · 16 (gövde) · 17–19 (lead) · 21 (h3) · 32–46 (h2) · 42–72 (h1).

## Boşluk ve şekil

- Bölüm dikey boşluğu `clamp(56px,7vw,104px)`; içerik genişliği 1280px, yan boşluk `max(4vw,18px)`.
- Yarıçap: 12 (input) · 20 (kart) · 26–32 (görsel, iletişim kartı) · 999 (buton, çip).
- Gölge: `--shadow` (öne çıkan kart, açılır menü), `--shadow-s` (yüzen kontroller).

## Bileşenler

- **Header:** solda logo, ortada menü (Mobilya açılır alt menüsü), sağda dil + teklif listesi. 1040px altında hamburger ve tam ekran menü.
- **Butonlar:** `.btn.accent` (terrakota), `.btn.ghost`, `.btn.primary` (yeşil), koyu zeminde `.btn.light` / `.btn.outline-light`.
- **Ürün kartı:** kâğıt zemin, kenarlık, üstte kategori (eyebrow), renk noktaları.
- **Çipler:** kategori ve mekân seçimleri; seçili çip yeşil dolgu.
- **Altbilgi:** `--ink` zemin, 5 sütun (marka, ürünler, kurumsal, yasal, iletişim).
- **Yasal sayfalar:** solda sabit yasal menü, üstte taslak uyarısı (`.notice`).

## Görsel

- Ürün görselleri kendi 3B modellerimizden üretilmiş renderlardır (`public/renders`).
- Mekân görselleri (`room-*.webp`) oda tasarlayıcıdaki dört mekândan üretilir.
- İkonlar: tek set, 1.75px çizgi, yuvarlak uç (`src/core/dom.js`). Emoji yok.
