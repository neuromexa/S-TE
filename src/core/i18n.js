// Interface text in Turkish and English. Every entry is [tr, en].
import { store } from "./dom.js";

export const LANGS = ["tr", "en"];
let lang = store.get("expo-lang", "");
if (!LANGS.includes(lang)) lang = (navigator.language || "tr").slice(0, 2) === "en" ? "en" : "tr";

export const getLang = () => lang;
export const setLang = (l) => {
  lang = LANGS.includes(l) ? l : "tr";
  store.set("expo-lang", lang);
  document.documentElement.lang = lang;
};
const ix = () => (lang === "en" ? 1 : 0);

/** Pick the current language from a [tr, en, ...] pair. */
export const pick = (pair) => (Array.isArray(pair) ? (pair[ix()] ?? pair[0]) : pair);

/** Translate a key; {name} placeholders are filled from vars. */
export const t = (key, vars) => {
  const e = S[key];
  let s = e ? e[ix()] : key;
  if (vars) for (const k in vars) s = s.replaceAll("{" + k + "}", vars[k]);
  return s;
};

const S = {
  // navigation
  "nav.home": ["Ana sayfa", "Home"],
  "nav.furniture": ["Mobilya", "Furniture"],
  "nav.all": ["Tüm mobilyalar", "All furniture"],
  "nav.room": ["Odanı tasarla", "Design a room"],
  "nav.blog": ["Blog", "Journal"],
  "nav.contact": ["İletişim", "Contact"],
  "nav.about": ["Hakkımızda", "About us"],
  "nav.quote": ["Teklif listesi", "Quote list"],
  "nav.menu": ["Menüyü aç", "Open menu"],
  "nav.closeMenu": ["Menüyü kapat", "Close menu"],
  "nav.main": ["Ana menü", "Main menu"],
  "nav.skip": ["İçeriğe geç", "Skip to content"],

  // home
  "home.eye": ["Toptan mobilya · Restoran, kafe, otel, konut", "Wholesale furniture · Restaurants, cafés, hotels, homes"],
  "home.title": ["Mekânınız dolsun, *masalar* taşsın.", "Fill the room, let the *tables* talk."],
  "home.mqHome": ["Ev", "Home"],
  "home.mqWholesale": ["Toptan", "Wholesale"],
  "home.sticker": ["17 kumaş\n7 tabla", "17 fabrics\n7 tops"],
  "home.lead": ["Her ürünü 3B inceleyin; tablayı, metali ve kumaşı seçin, odanızda deneyin. Beğendiklerinizi tek bir teklif listesinde bize gönderin.", "Inspect every piece in 3D, choose the top, the metal and the fabric, and try it in your room. Send everything you like in one quote list."],
  "home.cta1": ["Mobilyaları incele", "Browse furniture"],
  "home.cta2": ["Odanı tasarla", "Design a room"],
  "home.f1": ["3B inceleme", "3D view"],
  "home.f2": ["Kumaş ve tabla seçimi", "Fabric and top options"],
  "home.f3": ["Tek listede teklif", "One list, one quote"],
  "home.cats": ["Koleksiyon", "Collection"],
  "home.catsLead": ["Kategoriler büyüdükçe burada yerini alacak.", "New categories will appear here as the range grows."],
  "home.featured": ["Öne çıkan ürünler", "Featured pieces"],
  "home.featuredAll": ["Tümünü gör", "See all"],
  "home.roomEye": ["Odanı tasarla", "Design a room"],
  "home.roomTitle": ["Ürünleri kendi mekânınızda görün.", "See the pieces in your own kind of space."],
  "home.roomLead": ["Restoran, kafe, otel lobisi ya da ev: bir mekân seçin, takımları yerleştirin, kumaşları değiştirin ve odanın tamamı için tek tıkla teklif alın.", "Restaurant, café, hotel lobby or home: pick a space, place the sets, change the fabrics and get a quote for the whole room in one click."],
  "home.roomGo": ["Oda tasarlayıcıyı aç", "Open the room designer"],
  "home.roomTry": ["Bu mekânda dene", "Try this space"],
  "home.roomDesk": ["Oda tasarlayıcı bilgisayar ve tablette çalışır.", "The room designer works on computers and tablets."],
  "home.howEye": ["Nasıl çalışır", "How it works"],
  "home.howTitle": ["Seçimden teslimata dört adım.", "Four steps from choice to delivery."],
  "home.s1t": ["Seçin", "Choose"],
  "home.s1": ["Ürünleri 3B inceleyin; tabla, metal, kumaş ve kişi sayısını belirleyin.", "Inspect pieces in 3D and set the top, metal, fabric and number of seats."],
  "home.s2t": ["Listeye ekleyin", "Add to your list"],
  "home.s2": ["Beğendiklerinizi teklif listesine ekleyin ya da odanızı kurup tamamını ekleyin.", "Add what you like to the quote list, or build a room and add all of it."],
  "home.s3t": ["Teklif alın", "Get a quote"],
  "home.s3": ["Adetleri ve projenizi yazın; fiyat ve teslim süresiyle size dönelim.", "Tell us quantities and your project; we reply with prices and lead times."],
  "home.s4t": ["Üretim ve teslimat", "Production and delivery"],
  "home.s4": ["Onayınızla üretim planlanır, teslimat projenize göre ayarlanır.", "Once you approve, production is scheduled and delivery is planned around your project."],
  "home.blogEye": ["Blog", "Journal"],
  "home.blogTitle": ["Mekân ve mobilya üzerine notlar", "Notes on spaces and furniture"],
  "home.blogAll": ["Tüm yazılar", "All articles"],
  "home.ctaTitle": ["Projeniz için teklif alın.", "Get a quote for your project."],
  "home.ctaLead": ["Restoran, kafe, otel ya da konut projeniz için ürün, adet ve kumaş tercihlerinizi yazın; size özel teklif hazırlayalım.", "Tell us the pieces, quantities and fabrics for your restaurant, café, hotel or residential project and we will prepare a quote."],
  "home.ctaBtn": ["İletişime geçin", "Contact us"],

  // catalogue
  "cat.title": ["Mobilya", "Furniture"],
  "cat.lead": ["Bir ürüne tıklayın: 3B çevirin, kumaşını ve tablasını değiştirin, farklı mekânlarda görün.", "Click a piece to turn it in 3D, change its fabric and top, and see it in different spaces."],
  "cat.all": ["Tümü", "All"],
  "cat.count": ["{n} ürün", "{n} pieces"],
  "cat.view": ["İncele", "View"],
  "cat.room": ["Odama ekle", "Add to my room"],
  "cat.colors": ["renk", "colours"],
  "cat.soon": ["Yeni ürünler yakında eklenecek.", "New pieces are coming soon."],

  // product
  "p.env": ["Mekân", "Space"],
  "p.fabric": ["Renk ve kumaş", "Colour and fabric"],
  "p.own": ["Bu modelin renkleri", "Colours of this model"],
  "p.other": ["Diğer kumaşlarımız", "Our other fabrics"],
  "p.orig": ["Orijinal", "Original"],
  "p.top": ["Tabla", "Table top"],
  "p.metal": ["Metal", "Metal"],
  "p.seats": ["Kişi sayısı", "Seats"],
  "p.code": ["Ürün kodu", "Product code"],
  "p.mat": ["Malzeme", "Material"],
  "p.dims": ["Ölçüler", "Dimensions"],
  "p.add": ["Teklif listesine ekle", "Add to quote list"],
  "p.added": ["Listeye eklendi", "Added to list"],
  "p.room": ["Odama ekle", "Add to my room"],
  "p.golist": ["Listeyi görüntüle", "View list"],
  "p.more": ["Diğer ürünler", "More pieces"],
  "p.note": ["Fiyatlar adet ve seçeneklere göre teklifle verilir.", "Prices are quoted by quantity and options."],
  seats: ["kişilik", "seats"],
  "d.table": ["Masa", "Table"],
  "d.chairs": ["sandalye", "chairs"],

  // viewer
  "v.drag": ["Sürükleyerek çevirin, kaydırarak yakınlaştırın", "Drag to turn, scroll to zoom"],
  "v.zin": ["Yakınlaştır", "Zoom in"],
  "v.zout": ["Uzaklaştır", "Zoom out"],
  "v.reset": ["Görünümü sıfırla", "Reset view"],
  "v.loading": ["3B model yükleniyor", "Loading 3D model"],

  // spaces
  "env.studio": ["Stüdyo", "Studio"],
  "env.restaurant": ["Restoran", "Restaurant"],
  "env.cafe": ["Kafe", "Café"],
  "env.lobby": ["Otel lobisi", "Hotel lobby"],
  "env.home": ["Ev yemek odası", "Home dining room"],
  "envd.restaurant": ["Lambri panel, sarkıt lambalar ve servis barı.", "Panelled walls, pendant lights and a service bar."],
  "envd.cafe": ["Tuğla duvar, açık raflar ve pastane vitrini.", "Brick wall, open shelves and a pastry counter."],
  "envd.lobby": ["Mermer zemin, kemerli nişler ve avize.", "Marble floor, arched niches and a chandelier."],
  "envd.home": ["Konsol, kitaplık, perdeler ve sıcak ahşap zemin.", "Sideboard, bookcase, curtains and a warm wood floor."],

  // room designer
  "b.title": ["Odanızı kurun, kumaşını seçin.", "Build your room, pick the fabric."],
  "b.lead": ["Bir mekân seçin, alttaki raftan ürün ekleyin, kumaşını değiştirin. Bitince odanın tamamı için tek tıkla teklif alın.", "Pick a space, add pieces from the shelf below and change their fabric. Then get a quote for the whole room in one click."],
  "b.s1": ["Mekân seçin", "Pick a space"],
  "b.s2": ["Ürün ekleyin", "Add pieces"],
  "b.s3": ["Kumaş seçin", "Pick fabric"],
  "b.tip0": ["Önce mekânınızı seçin.", "First, pick your space."],
  "b.tip1": ["Şimdi alttaki raftan bir ürün ekleyin.", "Now add a piece from the shelf below."],
  "b.tip2": ["Odadaki bir ürüne tıklayın ve kumaşını değiştirin.", "Click a piece in the room and change its fabric."],
  "b.tip3": ["Harika. Ürünleri sürükleyip taşıyabilir, sonra teklif alabilirsiniz.", "Great. Drag pieces to move them, then get your quote."],
  "b.quote": ["Bu oda için teklif al", "Get a quote for this room"],
  "b.reset": ["Odayı boşalt", "Clear room"],
  "b.tray": ["Ürün ekleyin: tıklayın ya da odaya sürükleyin", "Add a piece: click it or drag it into the room"],
  "b.rotl": ["Sola döndür", "Turn left"],
  "b.rotr": ["Sağa döndür", "Turn right"],
  "b.del": ["Kaldır", "Remove"],
  "b.page": ["Ürün sayfası", "Product page"],
  "b.close": ["Kapat", "Close"],
  "b.move": ["Ürünü sürükleyerek taşıyın", "Drag the piece to move it"],
  "b.orbit": ["Boş alanı sürükleyin: odayı çevirin", "Drag empty space to turn the room"],
  "b.n": ["ürün", "pieces"],
  "b.max": ["En fazla 10 ürün ekleyebilirsiniz.", "You can add up to 10 pieces."],
  "b.hide": ["Paneli gizle", "Hide panel"],
  "b.mobTitle": ["Oda tasarlayıcı geniş ekranda çalışır", "The room designer needs a larger screen"],
  "b.mobLead": ["Bilgisayarınızdan ya da tabletinizden açın. Telefonda her ürünü kendi sayfasında 3B inceleyebilir ve bu mekânlarda görebilirsiniz.", "Open it on a computer or tablet. On a phone you can inspect every piece in 3D on its own page and see it in these spaces."],

  // quote list
  "q.title": ["Teklif listesi", "Quote list"],
  "q.lead": ["Seçtiğiniz ürünler aşağıda. Adetleri ve projenizi yazın; fiyat ve teslim süresiyle dönelim.", "Your selected pieces are below. Tell us quantities and your project; we reply with prices and lead times."],
  "q.empty": ["Listeniz boş. Bir ürün sayfasında “Teklif listesine ekle”ye basın.", "Your list is empty. Press “Add to quote list” on a product page."],
  "q.browse": ["Mobilyalara göz atın", "Browse furniture"],
  "q.remove": ["Kaldır", "Remove"],
  "q.room": ["Kurduğunuz oda", "The room you built"],
  "q.prefill": ["Şu ürünler için teklif rica ediyorum:", "I would like a quote for:"],
  "q.pieces": ["{n} ürün", "{n} pieces"],

  // forms
  "f.type": ["Talep türü", "Request type"],
  "f.t.quote": ["Fiyat teklifi", "Price quote"],
  "f.t.sample": ["Numune kumaş", "Fabric samples"],
  "f.t.dealer": ["Bayilik", "Dealership"],
  "f.t.other": ["Diğer", "Other"],
  "f.name": ["Ad soyad", "Full name"],
  "f.company": ["Firma", "Company"],
  "f.email": ["E-posta", "Email"],
  "f.phone": ["Telefon", "Phone"],
  "f.city": ["Şehir / ülke", "City / country"],
  "f.qty": ["Tahmini adet", "Estimated quantity"],
  "f.qty0": ["Seçin", "Select"],
  "f.project": ["Proje türü", "Project type"],
  "f.msg": ["Mesajınız", "Your message"],
  "f.consent": ["Bilgilerimin bu talebi yanıtlamak için işlenmesini kabul ediyorum. {link}", "I agree that my details are processed to answer this request. {link}"],
  "f.consentLink": ["Aydınlatma metni", "Privacy notice"],
  "f.send": ["Gönder", "Send"],
  "f.sending": ["Gönderiliyor…", "Sending…"],
  "f.sent": ["Teşekkürler. Mesajınız bize ulaştı; en kısa sürede dönüş yapacağız.", "Thank you. Your message has reached us; we will get back to you shortly."],
  "f.req": ["Ad ve geçerli bir e-posta girin.", "Enter a name and a valid email."],
  "f.consentReq": ["Devam etmek için onay kutusunu işaretleyin.", "Please tick the consent box to continue."],
  "f.fail": ["Mesaj şu an gönderilemedi. Lütfen biraz sonra tekrar deneyin ya da e-posta ile yazın.", "The message could not be sent right now. Please try again shortly or write to us by email."],
  "f.mail": ["E-posta programınız hazır mesajla açıldı; göndermeniz yeterli.", "Your email app opened with the message ready; just press send."],
  "f.optional": ["isteğe bağlı", "optional"],

  // contact page
  "c.eye": ["İletişim", "Contact"],
  "c.title": ["Konuşalım.", "Let’s talk."],
  "c.lead": ["Fiyat teklifi, numune kumaş, bayilik ya da showroom ziyareti için bize ulaşın. Talebinizi inceleyip en kısa sürede dönüş yapıyoruz.", "Get in touch for a quote, fabric samples, a dealership or a showroom visit. We review every request and reply as soon as we can."],
  "c.phone": ["Telefon", "Phone"],
  "c.email": ["E-posta", "Email"],
  "c.whatsapp": ["WhatsApp", "WhatsApp"],
  "c.whatsappGo": ["Mesaj gönderin", "Send a message"],
  "c.address": ["Showroom", "Showroom"],
  "c.hours": ["Çalışma saatleri", "Opening hours"],
  "c.formTitle": ["Bize yazın", "Write to us"],
  "c.formLead": ["Formu doldurun; talebinizi doğru kişiye iletelim.", "Fill in the form and we will pass it to the right person."],
  "c.visitTitle": ["Showroom’u ziyaret edin", "Visit the showroom"],
  "c.visitLead": ["Kumaşlara dokunmak ve tablaları yakından görmek için randevu alarak showroom’umuza gelebilirsiniz.", "Book a visit to touch the fabrics and see the table tops up close."],
  "c.map": ["Harita, adres eklendiğinde burada görünecek.", "The map will appear here once the address is added."],
  "c.faqTitle": ["Sık sorulan sorular", "Frequently asked questions"],
  "c.quoteBox": ["Listenizde {n} ürün var.", "You have {n} pieces in your list."],
  "c.quoteGo": ["Teklif listesine git", "Go to quote list"],

  // blog
  "blog.title": ["Blog", "Journal"],
  "blog.lead": ["Restoran, kafe, otel ve ev için mobilya seçimi, malzemeler ve toptan sipariş üzerine yazılar.", "Articles on choosing furniture for restaurants, cafés, hotels and homes, on materials and on ordering wholesale."],
  "blog.read": ["Devamını oku", "Read more"],
  "blog.min": ["{n} dk okuma", "{n} min read"],
  "blog.back": ["Tüm yazılar", "All articles"],
  "blog.related": ["Diğer yazılar", "More articles"],
  "blog.share": ["Bağlantıyı kopyala", "Copy link"],
  "blog.copied": ["Bağlantı kopyalandı", "Link copied"],
  "blog.trOnly": ["Bu yazı yalnızca Türkçe olarak mevcut.", "This article is available in Turkish only."],
  "blog.cta": ["Yazıda geçen ürünleri 3B inceleyin", "Inspect the pieces in 3D"],

  // legal & footer
  "legal.draft": ["Bu metin taslaktır ve yer tutucu bilgiler içerir. Yayından önce hukuk danışmanınız tarafından gözden geçirilmelidir.", "This text is a draft with placeholder details. Have it reviewed by your legal adviser before publishing."],
  "legal.updated": ["Son güncelleme: {d}", "Last updated: {d}"],
  "legal.kvkk": ["KVKK Aydınlatma Metni", "Personal Data Notice (KVKK)"],
  "legal.privacy": ["Gizlilik Politikası", "Privacy Policy"],
  "legal.cookies": ["Çerez Politikası", "Cookie Policy"],
  "legal.terms": ["Kullanım Koşulları", "Terms of Use"],
  "legal.delivery": ["Teslimat ve İade", "Delivery and Returns"],
  "foot.lead": ["Restoran, kafe, otel ve konut projeleri için toptan masa, sandalye ve oturma grupları.", "Wholesale tables, chairs and seating for restaurants, cafés, hotels and homes."],
  "foot.products": ["Ürünler", "Products"],
  "foot.company": ["Kurumsal", "Company"],
  "foot.legal": ["Yasal", "Legal"],
  "foot.contact": ["İletişim", "Contact"],
  "foot.note": ["Marka adı, logo, ürün adları, kodlar ve ölçüler geçicidir.", "Brand name, logo, product names, codes and sizes are temporary."],
  "foot.credit": ["Kanepe ve sandalye modelleri yer tutucudur: Wayfair LLC, Eric Chadwick, Darmstadt Graphics Group, Fran Calvente (Khronos glTF örnek modelleri, CC BY 4.0).", "Sofa and chair models are placeholders: Wayfair LLC, Eric Chadwick, Darmstadt Graphics Group, Fran Calvente (Khronos glTF sample models, CC BY 4.0)."],
  "foot.rights": ["Tüm hakları saklıdır.", "All rights reserved."],
  "foot.top": ["Başa dön", "Back to top"],
  "cookie.text": ["Bu site yalnızca çalışması için gereken tarayıcı depolamasını kullanır (dil, teklif listesi, oda düzeni). Reklam ya da izleme çerezi yoktur.", "This site only uses the browser storage it needs to work (language, quote list, room layout). There are no advertising or tracking cookies."],
  "cookie.more": ["Çerez Politikası", "Cookie Policy"],
  "cookie.ok": ["Tamam", "OK"],

  // misc
  "nf.title": ["Sayfa bulunamadı", "Page not found"],
  "nf.lead": ["Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.", "The page you are looking for may have moved or been removed."],
  "nf.home": ["Ana sayfaya dön", "Back to the home page"],
};
