// Legal pages and the About page. DRAFT texts: have them reviewed by a lawyer before going live.
// Company values come from brand.js; a line (or " · " part of a line) whose value is not set
// there yet is left out, so no [placeholder] ever shows on the site.
import { BRAND, isSet, companyName } from "./brand.js";
import { pick } from "../core/i18n.js";

export const LEGAL_UPDATED = "2026-12-14";

const VALUES = () => ({
  company: [companyName(), true],
  brand: [BRAND.name, true],
  email: [BRAND.email, true],
  phone: [BRAND.phone, isSet(BRAND.phone)],
  address: [pick(BRAND.address), isSet(BRAND.address)],
  mersis: [BRAND.mersis, isSet(BRAND.mersis)],
  kep: [BRAND.kep, isSet(BRAND.kep)],
});
const fill = (s) => {
  const v = VALUES();
  const missing = (part) => [...part.matchAll(/\{(\w+)\}/g)].some(([, k]) => v[k] && !v[k][1]);
  const lines = s.split("\n");
  return lines
    .map((line) => line.split(" · ").filter((part) => !missing(part)).join(" · "))
    .filter((line, i) => line !== "" || lines[i] === "") // drop lines that lost every part
    .join("\n")
    .replace(/\{(\w+)\}/g, (m, k) => (v[k] ? v[k][0] : m));
};

const PAGES = {
  "/kvkk": {
    key: "legal.kvkk",
    tr: `Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) madde 10 uyarınca, {brand} web sitesini ziyaret eden ve formlar aracılığıyla bizimle iletişime geçen kişileri bilgilendirmek amacıyla hazırlanmıştır.

## 1. Veri sorumlusu

{company} (“Şirket”)
Adres: {address}
MERSİS: {mersis}
E-posta: {email} · KEP: {kep}

## 2. İşlenen kişisel veriler

- **Kimlik:** ad, soyad.
- **İletişim:** e-posta adresi, telefon numarası, şehir/ülke.
- **Müşteri işlem:** firma adı, talep türü, mesaj içeriği, teklif listesindeki ürün ve seçenekler, tahmini adet.
- **İşlem güvenliği:** sunucu kayıtları (IP adresi, tarih-saat, tarayıcı bilgisi) — barındırma hizmeti tarafından teknik olarak tutulur.

## 3. İşleme amaçları

- Teklif, numune, bayilik ve diğer taleplerinizin alınması ve yanıtlanması,
- Teklif ve sözleşme süreçlerinin yürütülmesi,
- İletişim faaliyetlerinin yürütülmesi,
- Bilgi güvenliği süreçlerinin yürütülmesi ve hukuki yükümlülüklerin yerine getirilmesi.

## 4. Hukuki sebepler

Kişisel verileriniz KVKK madde 5/2 kapsamında; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (c), hukuki yükümlülüğün yerine getirilmesi (ç) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla Şirketin meşru menfaati (f) hukuki sebeplerine dayanılarak işlenir.

## 5. Aktarım

Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak; web sitesinin barındırma hizmetini ve form e-postalarının iletimini sağlayan hizmet sağlayıcılarına aktarılabilir. Bu hizmet sağlayıcıların sunucuları yurt dışında bulunabilir; yurt dışına aktarım KVKK madde 9’daki şartlara uygun olarak yapılır. Kullanılan hizmet sağlayıcıları: web sitesi barındırma için Vercel Inc. (ABD), form e-postalarının iletimi için Resend (ABD). Ayrıca talep halinde yetkili kamu kurum ve kuruluşlarına aktarım yapılabilir.

## 6. Toplama yöntemi

Kişisel verileriniz, web sitesindeki iletişim ve teklif formları aracılığıyla elektronik ortamda toplanır.

## 7. Haklarınız

KVKK madde 11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK madde 7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.

## 8. Başvuru

Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak yukarıdaki adrese yazılı olarak, KEP adresimize veya sistemimizde kayıtlı e-posta adresinizden {email} adresine iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`,
    en: `This notice is provided under Article 10 of the Turkish Personal Data Protection Law No. 6698 (“KVKK”) to inform visitors of the {brand} website and people who contact us through its forms.

## 1. Data controller

{company} (“Company”)
Address: {address}
Trade registry (MERSİS): {mersis}
Email: {email}

## 2. Personal data processed

- **Identity:** first name, last name.
- **Contact:** email address, phone number, city/country.
- **Customer transaction:** company name, request type, message, products and options in the quote list, estimated quantity.
- **Security:** server logs (IP address, date and time, browser details) kept technically by the hosting provider.

## 3. Purposes

- Receiving and answering your quote, sample, dealership and other requests,
- Carrying out quotation and contract processes,
- Communication,
- Information security and compliance with legal obligations.

## 4. Legal grounds

Your data is processed under KVKK Article 5/2: it is directly related to concluding or performing a contract (c), necessary to meet legal obligations (ç), and necessary for the Company’s legitimate interests provided your fundamental rights are not harmed (f).

## 5. Transfers

Limited to the purposes above, your data may be transferred to the providers that host the website and deliver form emails. Their servers may be located abroad; such transfers follow KVKK Article 9. The providers used are Vercel Inc. (USA) for website hosting and Resend (USA) for delivering form emails. Data may also be shared with authorised public bodies on request.

## 6. Collection method

Data is collected electronically through the contact and quote forms on the website.

## 7. Your rights

Under KVKK Article 11 you may ask whether your data is processed, request information about it, learn the purpose and whether it is used accordingly, know the third parties it is transferred to in Türkiye or abroad, ask for correction, deletion or destruction, ask that these steps are notified to third parties, object to a result against you arising solely from automated analysis, and claim compensation for damage caused by unlawful processing.

## 8. How to apply

Send your request in writing to the address above, via registered electronic mail (KEP) or from your registered email address to {email}. Requests are answered free of charge within 30 days at the latest.`,
  },

  "/gizlilik": {
    key: "legal.privacy",
    tr: `Bu politika, {brand} web sitesinde kişisel bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için [KVKK Aydınlatma Metni](/kvkk)’ni inceleyin.

## Topladığımız bilgiler

- Formlarda kendi isteğinizle paylaştığınız bilgiler (ad, firma, e-posta, telefon, şehir, mesaj, teklif listesi).
- Sitenin çalışması için tarayıcınızda tutulan tercihler (dil, teklif listesi, oda düzeni). Bu bilgiler cihazınızda kalır, bize gönderilmez.
- Barındırma hizmetinin teknik olarak tuttuğu sunucu kayıtları.

## Bilgileri nasıl kullanırız

Bilgilerinizi yalnızca talebinizi yanıtlamak, teklif hazırlamak ve sizinle iletişim kurmak için kullanırız. Bilgilerinizi satmaz, reklam amacıyla üçüncü kişilerle paylaşmayız.

## Saklama süresi

Form bilgileri, talebin sonuçlanması ve ilgili mevzuatta öngörülen süreler boyunca saklanır; süre sonunda silinir, yok edilir veya anonim hâle getirilir. Sözleşmeye dönüşmeyen talepler en geç iki yıl içinde silinir; sözleşmeye dönüşen talepler ve ticari yazışmalar Türk Ticaret Kanunu’nun öngördüğü süre (on yıl) boyunca saklanır.

## Güvenlik

Site HTTPS ile şifreli olarak sunulur. Bilgilerinize yetkisiz erişimi önlemek için makul teknik ve idari tedbirler alınır.

## Üçüncü taraf bağlantılar

Site, harita veya sosyal medya gibi başka sitelere bağlantılar içerebilir. Bu sitelerin gizlilik uygulamalarından sorumlu değiliz.

## Değişiklikler

Bu politika gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır.

## İletişim

Sorularınız için: {email}`,
    en: `This policy explains how personal information is collected, used and protected on the {brand} website. For details on personal data processing, see the [Personal Data Notice](/kvkk).

## What we collect

- Information you choose to share in our forms (name, company, email, phone, city, message, quote list).
- Preferences kept in your browser so the site works (language, quote list, room layout). They stay on your device and are not sent to us.
- Server logs kept technically by the hosting provider.

## How we use it

We use your information only to answer your request, prepare quotes and contact you. We do not sell it or share it with third parties for advertising.

## Retention

Form data is kept until the request is concluded and for the periods required by law, then deleted, destroyed or anonymised. Requests that do not lead to a contract are deleted within two years at the latest; requests that do, and business correspondence, are kept for the period set by the Turkish Commercial Code (ten years).

## Security

The site is served encrypted over HTTPS. Reasonable technical and organisational measures are taken against unauthorised access.

## Third-party links

The site may link to other sites such as maps or social media. We are not responsible for their privacy practices.

## Changes

This policy may be updated when needed. The current version is always published on this page.

## Contact

Questions: {email}`,
  },

  "/cerez-politikasi": {
    key: "legal.cookies",
    tr: `Bu sayfa, {brand} web sitesinin tarayıcınızda hangi bilgileri sakladığını açıklar.

## Reklam ve izleme çerezi kullanmıyoruz

Sitede reklam, pazarlama veya ziyaretçi takibi amaçlı çerez ya da üçüncü taraf analiz aracı bulunmamaktadır. Yazı tipleri de sitenin kendi sunucusundan yüklenir.

## Zorunlu tarayıcı depolaması

Sitenin çalışması için tarayıcınızın yerel depolamasında (localStorage) yalnızca şu bilgiler tutulur:

- **neopruva-lang:** seçtiğiniz dil (Türkçe / İngilizce).
- **neopruva-list3:** teklif listenize eklediğiniz ürünler ve seçenekleri.
- **neopruva-room4:** mekân planlayıcıda kurduğunuz yerleşim.
- **neopruva-roomimg:** teklif listesinde gösterilen oda görüntüsü.
- **neopruva-cookie-ok:** bu bilgilendirmeyi kapattığınız.

Bu bilgiler yalnızca cihazınızda kalır, bize gönderilmez ve siz silene kadar saklanır.

## Nasıl silebilirim?

Tarayıcınızın ayarlarından bu site için “site verilerini” silebilirsiniz. Bu durumda dil seçiminiz, teklif listeniz ve oda düzeniniz sıfırlanır.

## Gelecekte

Siteye analiz veya pazarlama aracı eklenirse bu politika güncellenecek ve gerekli durumlarda onayınız istenecektir.`,
    en: `This page explains what the {brand} website stores in your browser.

## No advertising or tracking cookies

The site uses no advertising, marketing or visitor-tracking cookies and no third-party analytics. Fonts are also served from the site itself.

## Essential browser storage

To work, the site keeps only the following in your browser’s local storage:

- **neopruva-lang:** the language you chose (Turkish / English).
- **neopruva-list3:** the pieces and options in your quote list.
- **neopruva-room4:** the layout you built in the space planner.
- **neopruva-roomimg:** the room image shown in the quote list.
- **neopruva-cookie-ok:** that you closed this notice.

This information stays on your device, is not sent to us and is kept until you delete it.

## How to delete it

Clear the “site data” for this site in your browser settings. Your language, quote list and room layout will then be reset.

## In the future

If analytics or marketing tools are added, this policy will be updated and your consent asked for where required.`,
  },

  "/kullanim-kosullari": {
    key: "legal.terms",
    tr: `Bu web sitesini kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.

## Site içeriği

Sitedeki ürün görselleri, 3B modeller, ölçüler ve açıklamalar bilgilendirme amaçlıdır. Renkler ekran ayarlarına göre farklı görünebilir; ürünler zaman içinde önceden haber verilmeksizin değiştirilebilir.

## Fiyat ve teklif

Sitede fiyat yayımlanmaz ve sitede satış yapılmaz. Teklif listesi ve formlar bağlayıcı bir sipariş değildir; fiyat, teslim süresi ve koşullar yazılı teklif ve sözleşme ile belirlenir.

## Fikri mülkiyet

Sitedeki metin, görsel, logo, tasarım ve yazılımların hakları {company}’ye veya lisans verenlerine aittir. İzinsiz kopyalanamaz, çoğaltılamaz ve ticari amaçla kullanılamaz. Yer tutucu 3B modeller ilgili lisans sahiplerinin lisansları kapsamında kullanılmaktadır.

## Kullanıcı yükümlülükleri

Formlarda doğru bilgi vermeyi, siteyi hukuka aykırı amaçlarla kullanmamayı ve sitenin işleyişini bozacak girişimlerde bulunmamayı kabul edersiniz.

## Sorumluluğun sınırlandırılması

Site “olduğu gibi” sunulur. Kesintisiz veya hatasız çalışacağı garanti edilmez. Siteden bağlantı verilen üçüncü taraf sitelerin içeriğinden sorumlu değiliz.

## Uygulanacak hukuk

Bu koşullar Türk hukukuna tabidir. Uyuşmazlıklarda Şirket merkezinin bulunduğu yer mahkemeleri ve icra daireleri yetkilidir.

## İletişim

{company} · {address} · {email}`,
    en: `By using this website you accept the following terms.

## Site content

Product images, 3D models, sizes and descriptions are for information. Colours may look different depending on screen settings, and products may change without notice.

## Prices and quotes

No prices are published and nothing is sold on the site. The quote list and forms are not binding orders; prices, lead times and terms are set by a written quote and contract.

## Intellectual property

Rights to the texts, images, logo, design and software belong to {company} or its licensors. They may not be copied, reproduced or used commercially without permission. Placeholder 3D models are used under their owners’ licences.

## Your obligations

You agree to give accurate information in forms, not to use the site for unlawful purposes and not to interfere with its operation.

## Limitation of liability

The site is provided “as is”. Uninterrupted or error-free operation is not guaranteed. We are not responsible for third-party sites linked from it.

## Governing law

These terms are governed by Turkish law. The courts and enforcement offices where the Company has its registered seat have jurisdiction.

## Contact

{company} · {address} · {email}`,
  },

  "/teslimat-ve-iade": {
    key: "legal.delivery",
    tr: `Bu koşullar, kurumsal (toptan) siparişler için genel çerçeveyi açıklar. Her siparişin kesin koşulları yazılı teklif ve sözleşmede belirtilir; sözleşme hükümleri bu sayfadan önce gelir.

## Sipariş

Siparişler, yazılı teklifin onaylanması ve teklifte belirtilen ödeme koşullarının yerine getirilmesi ile kesinleşir. Onaydan sonra yapılan ölçü, renk veya adet değişiklikleri teslim süresini ve fiyatı etkileyebilir.

## Teslim süresi

Teslim süresi ürüne, adede ve seçeneklere göre değişir ve teklifte belirtilir. Öngörülemeyen gecikmelerde sizi en kısa sürede bilgilendiririz.

## Teslimat

- Teslim yeri, şekli ve nakliye bedeli teklifte belirtilir.
- Ürünler korumalı ambalajla sevk edilir. Yerinde kurulum hizmeti verilecekse teklifte ayrıca belirtilir.
- Teslimat sırasında ürünleri sipariş listesiyle karşılaştırın; dış hasar varsa teslim belgesine not düşün ve fotoğraflayın.

## Hasar ve eksik bildirimi

Taşıma kaynaklı hasar veya eksikleri teslimattan itibaren en geç iki gün içinde (Türk Ticaret Kanunu md. 23), fotoğraflarıyla birlikte {email} adresine bildirin.

## İade ve değişim

- Siparişe özel üretilen (ölçü, renk, kumaş seçimi yapılmış) ürünlerde ayıp dışında iade kabul edilmez.
- Standart ürünlerde iade ve değişim koşulları teklifte belirtilir.
- Ayıplı ürünlerde onarım, değişim veya bedel iadesi seçenekleri sözleşme ve ilgili mevzuat çerçevesinde uygulanır.

## Garanti

Garanti kapsamı ve süresi ürün ve sözleşmeye göre belirlenir. Hatalı kullanım, uygun olmayan temizlik ürünleri ve olağan aşınma garanti kapsamı dışındadır. Garanti süresi teklifte ve sipariş onayında yazılı olarak belirtilir.

## Tüketiciler

Nihai tüketici olarak alışveriş yapıyorsanız, 6502 sayılı Tüketicinin Korunması Hakkında Kanun’dan doğan haklarınız saklıdır.`,
    en: `These terms set out the general framework for business (wholesale) orders. Each order’s exact terms are stated in the written quote and contract, which take precedence over this page.

## Orders

Orders are confirmed by approving the written quote and meeting the payment terms stated in the quote. Changes to sizes, colours or quantities after approval may affect lead time and price.

## Lead time

Lead time depends on the product, quantity and options and is stated in the quote. We will inform you promptly of any unforeseen delay.

## Delivery

- Delivery place, method and shipping cost are stated in the quote.
- Goods are shipped in protective packaging. Where on-site installation is offered, it is stated separately in the quote.
- On delivery, compare the goods with the order list; note any visible damage on the delivery document and photograph it.

## Reporting damage or shortages

Report transport damage or missing items within two days of delivery at the latest (Turkish Commercial Code, Art. 23), with photos, to {email}.

## Returns and exchanges

- Made-to-order pieces (with chosen sizes, colours or fabrics) cannot be returned except for defects.
- Return and exchange terms for standard pieces are stated in the quote.
- For defective goods, repair, replacement or refund applies under the contract and applicable law.

## Warranty

Warranty scope and period depend on the product and contract. Misuse, unsuitable cleaning products and normal wear are not covered. The warranty period is stated in writing in the quote and the order confirmation.

## Consumers

If you buy as a consumer, your rights under Turkish Consumer Protection Law No. 6502 are reserved.`,
  },

  "/hakkimizda": {
    key: "nav.about",
    about: true,
    tr: `Adımız iki kelimeden geliyor. **Neo** yeni demek: bugünün ticaretini yeni bir yaklaşımla yapıyoruz. **Pruva**, geminin suyu yaran, yolu açan ucu. Logomuzdaki iki parça bir yapbozun parçaları gibi birbirine oturur; bir yanda üretici, öbür yanda müşteri. Bizim işimiz ikisini eksiksiz eşleştirmek.

Mobilyada bu, doğru masayı, doğru sandalyeyi ve doğru kumaşı doğru projeyle buluşturmak demek. Siteyi de satın alma ve proje ekipleri için kurduk: modelleri 3B inceleyip seçeneklerini belirleyebilir, mekân planlayıcıda yerleşimi görebilir ve hepsini adetleriyle tek bir teklif listesinde bize gönderebilirsiniz.

## Ne yapıyoruz

Restoran, kafe, otel ve konut projelerine toptan yemek takımı, sandalye ve oturma grubu tedarik ediyoruz. Tabla, metal rengi, kumaş ve ölçü seçenekleriyle her projeye uygun çözümler hazırlıyoruz.

## Nasıl çalışıyoruz

1. Ürünleri sitemizde 3B inceleyin, seçeneklerini belirleyin.
2. Ürünleri teklif listesine ekleyin ya da mekân planlayıcıda yerleşiminizi kurun.
3. Adet, teslim yeri ve proje takviminizi iletin; yazılı proje teklifi hazırlayalım.
4. Onayınızla üretim planlanır, teslimat projenize göre ayarlanır.

## Önem verdiklerimiz

- **Malzeme:** ticari kullanıma uygun kumaş ve yüzey seçenekleri.
- **Esneklik:** projeye göre seçenek ve ölçü uyarlaması.
- **Açıklık:** fiyat, teslim süresi ve koşulların yazılı teklifte net olarak belirtilmesi.

## Bize ulaşın

Bir projeniz mi var? [Teklif listenizi](/teklif) oluşturun ya da [iletişim sayfamızdan](/iletisim) yazın; size özel teklifle dönelim.`,
    en: `Our name joins two words. **Neo** means new: we do today’s trade with a new approach. **Pruva** is Turkish for the bow of a ship, the point that cuts the water and opens the way. The two pieces of our logo fit together like a puzzle: the maker on one side, the buyer on the other. Our job is to match them perfectly.

In furniture that means bringing the right table, the right chair and the right fabric to the right project. We built this site for buyers and project teams: inspect the models in 3D, specify their options, see the layout in the space planner and send everything to us, with quantities, in a single quote list.

## What we do

We supply dining sets, chairs and seating wholesale for restaurant, café, hotel and residential projects. With options for tops, metal finishes, fabrics and sizes, we prepare solutions to suit each project.

## How we work

1. Inspect the pieces in 3D on our site and set their options.
2. Add pieces to the quote list, or build your layout in the space planner.
3. Send us quantities, the delivery address and your timeline; we prepare a written project quote.
4. Once you approve, production is scheduled and delivery is planned around your project.

## What matters to us

- **Materials:** fabric and surface options suited to commercial use.
- **Flexibility:** options and sizes adapted to the project.
- **Clarity:** prices, lead times and terms stated clearly in a written quote.

## Get in touch

Have a project? Build your [quote list](/teklif) or write to us from the [contact page](/iletisim) and we will come back with a quote.`,
  },
};

export const legalDoc = (path) => {
  const d = PAGES[path];
  return d ? { ...d, body: (l) => fill(l === "en" ? d.en : d.tr) } : null;
};
export const LEGAL_PATHS = Object.keys(PAGES);
