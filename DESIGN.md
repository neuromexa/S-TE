# Expo — tasarım sistemi

Expo, otel, restoran ve bayilere **toptan** yemek masası, sandalye ve döşemelik
kumaş satar. Site bir katalog ve teklif aracıdır: ürün öne çıkar, arayüz geri çekilir.
His: **güvenilir, malzeme odaklı, sakin premium**. Renkler ürünlerin kendi
malzemelerinden (traverten, mermer, ceviz, kadife) alınır; pastel/lila dönemi kapandı.

> Not: Bu yön gerçek site örnekleriyle karşılaştırılmadan, markanın amacı ve ürün
> malzemelerinden türetildi.

## Renk

| Token | Değer | Rol |
|---|---|---|
| `--bg` | `#ffffff` | Sayfa zemini |
| `--surface` | `#f7f4ef` | Bantlar, kartlar, 3B görüntüleyici zemini |
| `--stone` | `#efe8de` | Koleksiyon/başlık zemini (traverten tonu) |
| `--line` | `#e6dfd5` | Kenarlık, ayırıcı |
| `--line-strong` | `#d6ccbe` | Input kenarı, kesik çizgi |
| `--ink` | `#1d1a17` | Ana metin, koyu buton (17.3:1) |
| `--mute` | `#6b635a` | İkincil metin (5.9:1) |
| `--primary` | `#2e4a3f` | **Tek eylem rengi**: link, seçili durum, odak halkası, birincil buton (9.7:1) |
| `--primary-hover` | `#243b32` | Birincil buton hover |
| `--primary-tint` | `#e3ebe6` | Seçili nav/çip zemini |
| `--accent` | `#a5552f` | Kil/terrakota. Yalnızca küçük vurgu: ürün kodu, etiket, rozet (5.3:1) |
| `--ok` | `#356e49` | Başarı ("Listeye eklendi", tamamlanan adım) |
| `--warn` | `#8a5d0f` | Uyarı |
| `--err` | `#b03a2e` | Hata, zorunlu alan |

Kurallar: Altın (ürün metali) arayüz rengi değildir, kontrastı yetersizdir. Gradyan yalnızca
beyazdan `--surface`'a çok yumuşak geçiş olarak. Mor/lila kullanılmaz.
Ürün satırı zeminleri (`df` haritası) `--surface`/`--stone` ailesinden sıcak nötrlerdir.

## Tipografi

- **Başlık:** Instrument Serif 400 (h1, h2, büyük ürün adı). Malzeme/katalog hissi.
- **Gövde ve arayüz:** Instrument Sans 400/500/600.
- Ölçek: 14 · 16 (gövde) · 19 (lead) · 22 (h3) · 30–40 (h2) · 40–64 (h1); satır yüksekliği gövdede 1.55, başlıkta 1.05.
- Satır uzunluğu en fazla ~64ch. Serif başlıkta harf aralığı `-0.01em`, sans başlıkta `-0.02em`.

## Boşluk

4 tabanlı ölçek: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 88. Bölüm dikey boşluğu `clamp(48px,6vw,88px)`.
İçerik genişliği 1280px, yan boşluk `max(4vw,16px)`.

## Şekil ve derinlik

- Yarıçap: 8 (küçük kontrol) · 12 (input) · 18 (kart, `--r`) · 24 (görüntüleyici) · 999 (buton, çip).
- Gölge: yalnız biri, `--shadow: 0 18px 40px -18px rgba(40,30,20,.28)` (sürüklenen öğe, açılır panel). Kartlar gölgesiz, kenarlıklı.

## Bileşenler

- **Butonlar:** birincil `--ink` dolgu, beyaz metin; ikincil beyaz zemin + `--ink` kenar; sessiz: altı çizili link. Hover: 1px yukarı; focus: 2px `--primary` halka; disabled: %60 opaklık.
- **Linkler:** `--ink` metin, `--primary` alt çizgi (2px, 4px offset).
- **Input:** 48px yükseklik, `--line-strong` kenar, focus'ta `--primary`.
- **Nav:** sessiz metin; aktif öğe `--primary-tint` zemin + `--ink` metin.
- **Kart / ürün satırı:** `--surface` veya `--stone` zemin, 18px köşe, gölgesiz.
- **Seçenek çipleri ve renk örnekleri:** seçili olan `--ink` halka.
- **Altbilgi:** `--surface` zemin, `--mute` metin.

## Görsel ve ikon

- Ürün görselleri: kendi 3B modellerimizden üretilmiş stüdyo renderları, sıcak nötr zemin, yumuşak gölge. Etkileşimli 3B yalnız ürün sayfasında.
- İkonlar: tek set, 1.75px çizgi kalınlığında, yuvarlak uçlu çizgi ikonlar. Emoji yok.
