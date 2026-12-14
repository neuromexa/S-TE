# Neopruva — devir notu (yeni sohbet için)

Bu dosyayı yeni sohbetin başında Claude'a ver: "HANDOFF.md'yi oku, kaldığımız yerden devam edelim."

## Proje

- **Ne:** "Neopruva" (marka adı, Aralık 2026 kurumsal kimlik paketiyle) — restoran, kafe, otel ve konut projelerine **toptan** masa,
  sandalye ve oturma grubu satan B2B site. Katalog + 3B ürün inceleme + oda tasarlayıcı + teklif listesi.
- **Repo:** `neuromexa/S-TE`, çalışma dalı `claude/sharp-wright-b7vu1l` (önceki dal: `claude/stoic-pascal-shz6v9`).
- **Dil:** Kullanıcıyla **Türkçe** konuşulur. Site TR/EN iki dillidir.
- **Yayın:** Vercel (asıl), Netlify (önizleme; `dist` klasörü zip'lenip yükleniyor).
- **Teslim alışkanlığı:** Her büyük turda iki zip üretilir ve kullanıcıya gönderilir:
  - `expo-netlify-vN.zip` = `dist/` içeriği (`npm run build` sonrası)
  - `expo-site-vN.zip` = `git archive HEAD` (kaynak)
  - Son sürüm: **v11**. Zip'ler `.gitignore`'da.

## Teknoloji

- Vite 6 + vanilla JS (framework yok) + three.js 0.170.
- `src/engine.js` (büyük, sıkıştırılmış/kurtarılmış kod) yalnızca ürün ve oda sayfalarında dinamik import ile yüklenir.
  Ana sayfa ve katalog sadece görsel kullanır (telefonda hızlı).
- History API router: `src/core/router.js`. SPA yönlendirmesi: `vercel.json` rewrite, `public/_redirects`.
- i18n: `src/core/i18n.js` içinde `[tr, en]` çiftleri, `t()` / `pick()`.
- Fontlar `@fontsource` ile siteyle birlikte gelir: **Tilt Warp** (başlık), **Onest** (metin).
- İletişim formu: `api/contact.js` (Vercel function, Resend ile mail). Ayarlı değilse 503 döner;
  dev sunucusu ve Netlify'da `/api/contact` yok → form hata mesajı gösterir (beklenen).

## Dosya haritası

| Yer | İçerik |
|---|---|
| `src/main.js` | Açılış, route'lar, font importları, meta etiketleri |
| `src/pages/*.js` | home, catalog, product, room (oda tasarlayıcı), quote, contact, blog, legal (+ hakkımızda, 404) |
| `src/components/layout.js` | Üst menü (ortalı, mobilde hamburger), footer, çerez bildirimi |
| `src/components/ui.js` | Ürün kartı, `sectionHead` |
| `src/content/brand.js` | Marka adı, slogan, logo yolları (`public/brand/`), iletişim bilgileri ([köşeli] olanlar yer tutucu) |
| `src/content/legal.js` | KVKK, gizlilik, çerez, kullanım, teslimat-iade, hakkımızda taslakları |
| `src/content/blog/` + `blog.js` | Markdown blog yazıları |
| `src/data.js`, `src/dining*.js` | Ürün verisi, 3B yemek takımları, kumaşlar |
| `src/rooms.js` | Prosedürel mekânlar: restoran, kafe, otel lobisi, ev |
| `src/css/site.css` | Tüm stil; token'lar `:root` içinde |
| `src/dev/render-hooks.js` | Sadece `?render=1` ile yüklenen render kancaları |
| `scripts/render.cjs` | Ürün katalog görselleri (`npm run render`) |
| `scripts/render-rooms.cjs` + `scripts/cycles-room.py` | Oda görselleri, Blender Cycles ile |
| `DESIGN.md` | Tasarım sistemi (Türkçe) |
| `README.md` | Kullanım, ürün ekleme, Resend ayarları, render adımları |

## Tasarım sistemi: "Retro restoran" (kullanıcı seçti)

Kullanıcı önceki tasarımı "AI kokan" bulup reddetti (Instrument Serif/Sans, yeşil+terrakota).
Üç yön sunuldu, **C · Retro restoran** seçildi. Ayrıntılar `DESIGN.md`'de.

- Renkler: krem `#FFF4E2` zemin, kakao `#2A1810` metin, turuncu `#FF5B1F` (üstünde **koyu** yazı),
  petrol `#0F6B5E`, pembe `#FFB4C8`, hardal `#F4B400`, şeftali `#FFE0C2`, nane `#CFE6DF`.
- Petrol hero bloğu + pembe daire + eğik hardal rozet, başlıkta `*kelime*` → hardal vurgu,
  eğik turuncu kayan şerit, renk bloklu kartlar (nth-child ile döner), hap butonlar,
  sert ofset gölge (`4px 4px 0 ink`), küçük harf turuncu "expo" logosu, kakao footer.
- Kullanıcı tercihleri: jenerik "AI" fontları ve renkleri istemiyor; vurucu, karakterli, ama **açık** (light) sayfa.

## Oda gerçekçiliği (son iş)

Kullanıcı "odalar neden her türlü yapay duruyor" dedi; A + B yapıldı:

- **B · Görseller (`public/renders/room-*.webp`):** Oda tasarlayıcı sahnesi glTF'e aktarılıp
  Blender Cycles ile ışın izleme yapılıyor. Çalıştırma:
  1. `pip install bpy` (Python 3.13; bu ortamda scratchpad'deki venv kullanıldı, yeni oturumda yeniden kurulmalı)
  2. `npm run dev` açıkken `npm run render:rooms` (`BLENDER_PY=/yol/python`, `SAMPLES=32`, `ONLY=cafe` seçenekleri)
  3. 4 oda ≈ 15 dk (128 örnek, 1200×800). Kamera/ışık: `scripts/render-rooms.cjs` → `SHOT`, `PER_ROOM`.
- **A · Canlı oda:** GTAO köşe gölgesi (sadece masaüstü, `?nofx` kapatır), odadan alınan yansıma haritası,
  canvas dokulardan normal map, yuvarlatılmış kutular, tavan, ışık veren lambalar, düşük ambient.
- Not: tarayıcı içi path tracer (three-gpu-pathtracer) SwiftShader'da malzemeleri karıştırdığı için bırakıldı.

## Marka (v11)

- Neopruva logo paketi: yatay SVG'ler `public/brand/`, favicon seti + `site.webmanifest` `public/` kökünde,
  paylaşım görseli `public/og.jpg`. Kurumsal kimlikteki yeşil palet / Archivo Black + Inter **kullanılmıyor**:
  kullanıcı "retro kalsın" dedi (DESIGN.md'de not var). Logo renkleri değiştirilmez, efekt eklenmez.
- Kimlik firmayı "dış ticaret · tedarik" diye anlatıyor; site metinleri mobilya odaklı kaldı (kullanıcıya soruldu, cevap yok).

## Oda sayfası hızı (v11)

- Açılışta odanın Cycles fotoğrafı (`room-*.webp`) anında gösterilir, canlı oda hazır olunca kaybolur.
- `core/three.js`: görüntüleyiciler tembel (oda sayfası ürün görüntüleyicisini kurmaz).
- `core/glb-cache.js`: odadaki ürünlerin GLB'leri motorla paralel indirilir, motor bu baytları kullanır.
- Masaüstünde motor boşta / link üzerine gelince önceden indirilir (`main.js`).
- Shader'lar `compileAsync` ile derlenir.

## Açık konular / olası sonraki adımlar

- Lobi aynası düzeltildi (pürüzsüz bronz ayna + render'da sadece yansımaların gördüğü ön duvar, `frontWall`).
- Restoran zeminindeki çizgi v11'de kontrol edildi, görünmüyor.
- 3B odaların iç renkleri (yeşil lambri vb.) bilerek eski paletle bırakıldı; ürün sayfası stüdyo zemini açık gri.
- Gerçek PBR dokular (Poly Haven / ambientCG) bu ortamın ağ izninde kapalı; izin verilirse eklenebilir.
- En gerçekçi seçenek: odaları Blender'da gerçek modellemek (3B tasarımcı gerekir).
- Bekleyen kullanıcı kararları: kalıcı marka adı ve logo, şirket bilgileri (`brand.js` yer tutucuları),
  yasal metinlerin hukukçu kontrolü, Resend ortam değişkenleri.

## Çalışma kuralları (önceki oturumdan)

- Commit sonuna şu satırlar eklendi:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` ve oturum linki.
- Sadece oturumun verdiği `claude/...` dalına push; PR açılmadı (istenmedikçe açılmaz).
- Değişiklik sonrası: masaüstü + iPhone 13 ekran görüntüsü kontrolü, `npx vite build`, commit, push, zip'ler.
- Kullanıcının e-posta adresi gizli tutulur; siteye ya da dış servislere yazılmaz.
