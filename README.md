# Lumina Furniture – 3D Yemek Takımları

`index.html`, Three.js (r170) ile çalışan tek dosyalık etkileşimli 3D showroom sayfasıdır.

- Model 01 – Travertin Kapitone (katalog s.3)
- Model 02 – Altın Kafes (katalog s.4)

## Siteye ekleme

Dosyayı sitenize yükleyip bir iframe ile gömebilirsiniz:

```html
<iframe src="/3d/index.html#model-01" style="width:100%;height:720px;border:0" loading="lazy"></iframe>
```

`#model-01` / `#model-02` ile sayfa doğrudan ilgili modelle açılır.

Model adları ve ölçüler (4/6/8 kişilik: 140×80, 180×90, 220×100 cm, yükseklik 76 cm) örnek değerlerdir;
`MODELS` ve `SIZES` dizilerinden güncellenebilir.

## Expo sitesi — geliştirme ve yayın

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

**Vercel:** depoyu Vercel'e bağlayın (Framework: Vite, ayarlar `vercel.json` içinde).
Teklif formunun e-posta göndermesi için Project → Settings → Environment Variables:

| Değişken | Açıklama |
|---|---|
| `RESEND_API_KEY` | resend.com API anahtarı |
| `CONTACT_TO` | Taleplerin gideceği adres(ler), virgülle |
| `CONTACT_FROM` | Gönderen, ör. `Expo <teklif@alanadiniz.com>` (Resend'de doğrulanmış alan adı) |

Anahtar girilmezse form, ziyaretçinin e-posta uygulamasını hazır mesajla açar (`CONTACT_TO` tanımlıysa).

- Kod yapısı: `src/data.js` (metinler, kumaşlar, ürünler), `src/main.js` (arayüz), `src/engine.js` (three.js; yalnız ürün ve oda sayfasında yüklenir), `src/dining.js` (yemek takımı modelleri)
- Anasayfa ve koleksiyon görselleri `public/renders/` içindeki hazır WebP'lerdir. Ürün veya kumaş değişince: `npm run dev` açıkken `node scripts/render.cjs`
- Tasarım kuralları ve renkler: `DESIGN.md`
- Test sayfası: `/lab/dining-test.html`
