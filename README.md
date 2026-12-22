# Neopruva — toptan mobilya sitesi

Restoran, kafe, otel ve konut projeleri için toptan masa, sandalye ve oturma grupları.
Vite + three.js. 3B yalnızca ürün sayfasında ve oda tasarlayıcıda yüklenir; diğer sayfalar
hazır görsellerle hızlı açılır.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ (+ sitemap.xml, robots.txt)
npm test         # tüm sayfaları tarar, 9 etkileşim akışını ve bakım sayfasını dener (Playwright)
```

## Bakım modu ("Back soon" sayfası) ve Vercel

Ürünler hazır olana kadar canlı sitede tek dilli (İngilizce) bir bakım sayfası açılır
(`src/maintenance.js`): uçuşan, imleçten kaçan mobilyalar, iletişim ve footer. Her adres bu sayfayı gösterir.

- **Varsayılan: açık.** Vercel'e bağladığınızda hiçbir ayar yapmadan bakım sayfası yayına çıkar.
- **Gerçek siteyi açmak:** Vercel → Project → Settings → Environment Variables →
  `VITE_MAINTENANCE` = `off` ekleyin, sonra Deployments → son sürüm → Redeploy.
  Bakıma geri dönmek için değişkeni silip yeniden yayınlayın.
- **Bakımdayken gerçek siteye bakmak:** adresin sonuna `?preview=1` ekleyin (o tarayıcı hatırlar),
  `?preview=0` ile bakım sayfasına dönün. Bu bir şifre değildir; adresi bilen herkes bakabilir.
- `npm run dev` gerçek siteyi açar; bakım sayfasını görmek için `VITE_MAINTENANCE=on npm run dev`.
- Bakımdayken `sitemap.xml` yalnızca ana sayfayı listeler.

Vercel'e bağlama: Vercel → Add New → Project → GitHub'dan bu depoyu seçin → Deploy.
Ayarlar `vercel.json`'da hazır (Vite, `npm run build`, `dist`). Alan adı: Project → Settings → Domains.

## Sayfalar

| Adres | İçerik |
|---|---|
| `/` | Ana sayfa (kategoriler, öne çıkanlar, oda tasarlayıcı tanıtımı, nasıl çalışır, blog, teklif bandı) |
| `/mobilya`, `/mobilya/<kategori>` | Ürün listesi (alt menüler `src/data.js` → `CATS`) |
| `/urun/<id>` | 3B ürün sayfası: kumaş, tabla, metal, kişi sayısı, mekân |
| `/oda?mekan=restoran\|kafe\|otel-lobisi\|ev` | Oda tasarlayıcı (bilgisayar/tablet; telefonda mekân galerisi) |
| `/teklif` | Teklif listesi ve form |
| `/blog`, `/blog/<yazı>` | Blog |
| `/iletisim` | İletişim (`?talep=sample` ile numune talebi seçili açılır) |
| `/hakkimizda`, `/kvkk`, `/gizlilik`, `/cerez-politikasi`, `/kullanim-kosullari`, `/teslimat-ve-iade` | Kurumsal ve yasal sayfalar |

Temiz adresler (History API) kullanılır; sunucu bilinmeyen yolları `index.html`'e yönlendirmelidir:
Site Vercel'de yayında; ayarlar `vercel.json`'da. (Bilgi: `public/_redirects` eski Netlify önizlemesinden kaldı, kullanılmıyor.)

## Neyi nereden değiştiririm?

- **Marka adı, logo, telefon, e-posta, adres, sosyal medya, MERSİS/KEP, alan adı:** `src/content/brand.js`.
  Doldurulmamış (yer tutucu) alanlar sitede gizlenir; doldurunca kendiliğinden görünür.
- **Yasal metinler ve Hakkımızda:** `src/content/legal.js` (şirket bilgileri `brand.js`'ten gelir; yayından önce hukukçuya okutulması önerilir)
- **Blog yazısı ekleme:** `src/content/blog/` içine yeni bir `.md` dosyası (biçim `src/content/blog.js` başında). Türkçe metin, ardından `===EN===` ve İngilizce metin.
- **Arayüz metinleri (TR/EN):** `src/core/i18n.js`
- **Renkler ve tasarım kuralları:** `src/css/site.css` başı ve `DESIGN.md`
- **Mekânlar (restoran, kafe, lobi, ev):** `src/rooms.js`; hazır düzenler `src/pages/room.js` → `PRESETS`

## Ürün ekleme (ör. Meshy ile üretilen GLB)

1. Modeli `public/models/<Ad>.glb` olarak koyun (mümkünse sıkıştırılmış, birkaç MB altında).
2. `src/data.js` → `tt` içine ürün girin: `model: "<Ad>"`, `fab: /<kumaş alacak malzeme adı>/i`,
   `cat` (`oturma` ya da `yemek-takimlari` veya yeni bir `CATS` kaydı), `code`, `name`, `own` (renkler), `dims`, `type`, `mat`, `desc`.
3. Katalog görsellerini üretin: `npm run dev` açıkken `npm run render`.
4. Mekân görsellerini yenilemek için: `npm run render:rooms`.

## Mekân görselleri (gerçekçi render)

Ana sayfadaki ve telefondaki oda görselleri (`public/renders/room-*.webp`) Blender'ın
**Cycles** motoruyla, ışığın gerçekten sektiği bir ışın izleme (path tracing) ile üretilir.
Oda tasarlayıcıdaki sahne hazır mobilyalarıyla glTF olarak dışa aktarılır ve
`scripts/cycles-room.py` ile render edilir.

1. Bir kez: `pip install bpy` (Blender'ın Python paketi; Python 3.13 ister).
2. `npm run dev` açıkken: `npm run render:rooms`
   (bpy başka bir Python'daysa: `BLENDER_PY=/yol/python npm run render:rooms`).
3. Hızlı deneme: `SAMPLES=32 ONLY=cafe npm run render:rooms`. Kamera ve ışık ayarları
   `scripts/render-rooms.cjs` başındaki `SHOT` / `PER_ROOM` içinde.

Sitedeki canlı (etkileşimli) oda ise tarayıcıda çizilir: köşe gölgesi (ambient occlusion),
odanın kendisinden alınan yansıma haritası, kabartma dokular, yuvarlatılmış kenarlar ve
gerçekten ışık veren lambalar kullanır. Köşe gölgesi yalnızca fare kullanan (masaüstü)
cihazlarda açılır; `?nofx` ile kapatılabilir.

## Teklif formu (Vercel)

Project → Settings → Environment Variables:

| Değişken | Açıklama |
|---|---|
| `RESEND_API_KEY` | resend.com API anahtarı |
| `CONTACT_TO` | Taleplerin gideceği adres(ler), virgülle |
| `CONTACT_FROM` | Gönderen, ör. `Neopruva <teklif@neopruva.com>` (Resend'de doğrulanmış alan adı) |

Anahtar yoksa ve `CONTACT_TO` tanımlıysa form ziyaretçinin e-posta uygulamasını hazır mesajla açar.
Resend değişkenleri girilmediyse form, ziyaretçinin e-posta uygulamasını hazır mesajla açar.

## Kod yapısı

```
src/main.js            açılış: yazı tipleri, stiller, sayfa yönlendirmeleri
src/core/              router, dil, katalog yardımcıları, three.js'i tembel yükleme
src/components/        header, footer, çerez bildirimi, kart ve form
src/pages/             her sayfa ayrı modül
src/content/           marka, blog, yasal metinler
src/engine.js          three.js görüntüleyici ve oda tasarlayıcı
src/rooms.js           döşenmiş mekânlar
src/dining.js          yemek takımı modelleri
api/contact.js         Vercel e-posta fonksiyonu
```
