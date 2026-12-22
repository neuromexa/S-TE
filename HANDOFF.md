# Neopruva — devir notu (yeni sohbet için)

Bu dosyayı yeni sohbetin başında Claude'a ver: "HANDOFF.md'yi oku, kaldığımız yerden devam edelim."

## Durum özeti (22 Aralık 2026)

- **Canlı:** https://neopruva.com — **Vercel**'de, alan adı bağlı, SSL çalışıyor, `www` → ana adrese 307 yönlenir.
- **Şu an yayında olan: bakım sayfası** (İngilizce "Back soon"). Ürünler hazır olunca tam site açılacak.
- Tam siteye bakmak: `https://neopruva.com/?preview=1` (tarayıcı hatırlar), geri dönmek: `?preview=0`.
- Son teslim edilen sürüm: **v14**. Tüm testler (`npm test`) geçiyor; canlı sitede tarayıcıyla da kontrol edildi.

## Proje

- **Ne:** Neopruva — restoran, kafe, otel ve konut projelerine **toptan** masa, sandalye ve oturma grubu
  tedarik eden **B2B** site. Katalog + 3B ürün inceleme + mekân planlayıcı (oda tasarlayıcı) + teklif listesi.
- **Repo (Claude'un çalıştığı):** `neuromexa/S-TE`, çalışma dalı `claude/sharp-wright-b7vu1l` (`main` boş).
  **Bu repo Vercel'e bağlı değil.** Canlı siteyi kullanıcı kendisi yayınladı; Claude'un push'ları siteyi
  değiştirmez. Canlıdaki dosyalar v14 derlemesiyle birebir aynı (22 Aralık'ta kontrol edildi).
- **Dil:** Kullanıcıyla **Türkçe** konuşulur. Site TR/EN iki dillidir; bakım sayfası yalnızca İngilizce.
- **Teslim alışkanlığı:** Büyük turlardan sonra build + commit + push, ekran görüntüleri (masaüstü + iPhone 13)
  ve zip'ler: **`neopruva-site-vN.zip`** (= `git archive HEAD`, Vercel'e yüklenecek kaynak) ve yedek olarak
  `neopruva-netlify-vN.zip` (= `dist/`). Zip'ler `.gitignore`'da.

## Yayın: Vercel (resmi, kullanıcı yönetiyor)

- Yayını **kullanıcı kendisi** yapıyor (Claude'un GitHub bağlantısı üzerinden değil). Vercel kaynak kodu
  kendisi derliyor: `api/contact` fonksiyonu canlıda çalışıyor, yani hazır `dist` değil kaynak yükleniyor.
  Ayarlar `vercel.json`'da (framework vite, `npm run build`, `dist`, cache başlıkları, SPA rewrite).
- **Yeni sürüm akışı:** Claude değişikliği yapar, test eder, push'lar ve kaynak zip'ini
  (`neopruva-site-vN.zip`) verir → kullanıcı Vercel'e kendisi yükler/yayınlar. Push tek başına siteyi güncellemez.
- **Bakım modu:** üretim derlemesinde varsayılan **açık**. Tam siteyi herkese açmak için Vercel →
  Settings → Environment Variables → `VITE_MAINTENANCE` = `off` → Redeploy. Geri almak: değişkeni sil + Redeploy.
- Bakımdayken `sitemap.xml` yalnızca ana sayfayı listeler; `VITE_MAINTENANCE=off` ile 28 sayfa.
- **Alan adı DNS (GoDaddy):** A kaydı `@` → Vercel IP'si, `www` CNAME olduğu gibi bırakıldı.
  **MX (Google e-posta), TXT (google-site-verification, SPF) kayıtlarına dokunulmamalı.**
- **Teklif formu:** `api/contact.js` (Vercel function, Resend). Vercel'de `RESEND_API_KEY`, `CONTACT_TO`,
  `CONTACT_FROM` henüz girilmedi → form ziyaretçinin e-posta uygulamasını hazır mesajla açar (bilerek böyle).
- Bilgi: Netlify artık kullanılmıyor. `public/_redirects` dosyası zararsız diye duruyor; silinebilir.

## Teknoloji

- Vite 6 + vanilla JS (framework yok) + three.js 0.170.
- `src/main.js`: yalnızca fontları yükler, sonra **ya** `src/site.js` (tam site) **ya** `src/maintenance.js`.
  İki yükleyici bilerek bir nesnede ayrı fonksiyon: if/else yazılınca minifier birleştiriyor ve
  tam sitenin CSS'i yüklenmiyordu (önizlemede stilsiz site). Değiştirirken dikkat.
- `src/engine.js` (büyük, sıkıştırılmış/kurtarılmış three.js kodu) yalnızca ürün ve oda sayfalarında
  dinamik import ile yüklenir. Ana sayfa ve katalog hazır görsel kullanır.
- History API router: `src/core/router.js`. i18n: `src/core/i18n.js` içinde `[tr, en]` çiftleri, `t()` / `pick()`.
- Fontlar `@fontsource`: **Tilt Warp** (başlık), **Onest** (metin). `vite.config.js` ilk ekran fontlarını preload eder.

## Dosya haritası

| Yer | İçerik |
|---|---|
| `src/main.js` | Font importları + bakım/tam site seçimi, `?preview` anahtarı |
| `src/site.js` | Tam site: route'lar, meta etiketleri, canonical, 3B ön yükleme |
| `src/maintenance.js` + `src/css/maintenance.css` | Bakım sayfası (uçan/kaçan SVG mobilyalar, yakalama oyunu, iletişim, footer) |
| `src/pages/*.js` | home, catalog, product, room (mekân planlayıcı), quote, contact, blog, legal (+ hakkımızda, 404) |
| `src/components/layout.js` | Üst menü, footer, çerez bildirimi |
| `src/components/ui.js` | Ürün kartı, iletişim/teklif formu, `sectionHead` |
| `src/content/brand.js` | Marka, logo, iletişim, şirket bilgileri — **yer tutucular burada** |
| `src/content/legal.js` | KVKK, gizlilik, çerez, kullanım, teslimat-iade, hakkımızda |
| `src/content/blog/` + `blog.js` | Markdown rehber yazıları (menüde "Rehber") |
| `src/data.js`, `src/dining*.js` | Ürün verisi, yemek takımları, kumaşlar |
| `src/rooms.js` | Prosedürel mekânlar: restoran, kafe, otel lobisi, konut |
| `src/css/site.css` | Tam sitenin stili; token'lar `:root` içinde |
| `scripts/smoke.cjs`, `flows.cjs`, `maintenance.cjs` | Testler (`npm test`) |
| `scripts/sitemap.mjs` | Build sonrası `sitemap.xml` + `robots.txt` (bakım moduna duyarlı) |
| `scripts/render.cjs`, `render-rooms.cjs`, `cycles-room.py` | Ürün ve oda görselleri (Blender Cycles) |
| `DESIGN.md` / `README.md` | Tasarım sistemi / kullanım, ürün ekleme, Vercel ve bakım modu adımları |

## Tasarım: "Retro restoran" + Neopruva yeşilleri

- Kullanıcı jenerik "AI" görünümünü reddetti; retro restoran düzeni seçildi, marka gelince **"retro kalsın"** dedi.
- Renkler: krem `#FFF4E2` zemin, kakao `#2A1810` metin, Neopruva yeşili `--primary:#2e7d5b` (hero, bantlar),
  açık yeşil `--leaf:#5cc08f` (eski pembenin yerine), turuncu `#FF5B1F` aksiyon (üstünde koyu yazı),
  hardal `#F4B400`, vurgu sarısı `.hl #ffc933`, şeftali, nane.
- Kurumsal kimlikteki Archivo Black + Inter **kullanılmıyor**. Ayrıntılar `DESIGN.md`'de.
- **Logo:** tasarımcının güncel paketindeki yatay SVG'ler (`public/brand/`), olduğu gibi; renk/efekt değişmez.
  Yükseklik: menü 34 px, telefon 26 px, footer 44 px. Favicon seti + `site.webmanifest` + `og.jpg` paketten.

## Metinler: B2B (v14)

- "Odanı tasarla" → **Mekân planlayıcı**, Blog → **Rehber**, hero "Projeniz için toptan mobilya.",
  nasıl çalışır = ürün/seçenek → teklif listesi → yazılı teklif ve numune → üretim ve sevkiyat.
- Form: "Proje teklifi", adet aralıkları 1–20 / 20–100 / 100–500 / 500+, mesaj alanında yönlendirici örnek.
- SSS'ye ödeme koşulları ve parçalı sevkiyat eklendi (taahhüt değil, "teklifte belirtilir" dili).
- **Kural:** süre, minimum adet, fiyat, garanti gibi ticari taahhütler kullanıcı vermeden yazılmaz.

## Kalite

- `npm test`: 28 sayfa × masaüstü/telefon × TR/EN taraması + 9 etkileşim akışı + bakım sayfası/önizleme testi.
- Lighthouse: ana sayfa mobil 94/100/100/100, masaüstü 100; bakım sayfası mobil 99/100/100, masaüstü 100.
  Ürün sayfası mobil performansı 3B motoru yüzünden düşük ölçülüyor (GPU'suz ölçüm ortamı).
- Oda sayfası: önce Cycles fotoğrafı (~0,15 sn), canlı oda hazır olunca geçiş; GLB'ler önceden ısıtılır.

## Kullanıcıdan beklenenler

- `src/content/brand.js`: şirket unvanı, telefon, adres, çalışma saatleri, MERSİS, vergi dairesi, KEP,
  WhatsApp, sosyal medya. E-posta `info@neopruva.com` varsayıldı (Google e-posta kayıtları var, teyit edilmeli).
  Boş/yer tutucu alanlar sitede **gizlenir**, doldurulunca kendiliğinden görünür (bakım sayfası dahil).
- Gerçek ürünler (modeller, görseller, kodlar) — hazır olunca bakım modu kapatılacak.
- Yasal metinlerin hukukçu kontrolü.
- Resend ortam değişkenleri (teklif formunun doğrudan e-posta göndermesi için).

## Olası sonraki adımlar

- Gerçek ürünlerin eklenmesi (README → "Ürün ekleme"), katalog/ürün görsellerinin yeniden render'ı.
- İstenirse ileride Vercel'i bu GitHub reposuna bağlayıp push ile otomatik yayın kurulabilir (kullanıcı kararı).
- Gerçek PBR dokular (Poly Haven / ambientCG) bu ortamın ağ izninde kapalı; izin verilirse eklenebilir.

## Çalışma kuralları

- Commit sonuna: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` ve oturum linki.
- Sadece oturumun verdiği `claude/...` dalına push; PR istenmedikçe açılmaz.
  Push siteyi güncellemez; yayın için kaynak zip'i kullanıcıya verilir.
- Değişiklik sonrası: `npm test`, masaüstü + iPhone 13 ekran görüntüsü, `npm run build`, commit, push.
- Kullanıcının kişisel e-posta adresi gizli tutulur; siteye ya da dış servislere yazılmaz.
- Gerçek şirket bilgisi (telefon, MERSİS vb.) uydurulmaz.
