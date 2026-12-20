// Interface text in Turkish and English. Every entry is [tr, en].
import { store } from "./dom.js";

export const LANGS = ["tr", "en"];
let lang = store.get("neopruva-lang", "");
if (!LANGS.includes(lang)) lang = (navigator.language || "tr").slice(0, 2) === "en" ? "en" : "tr";

export const getLang = () => lang;
export const setLang = (l) => {
  lang = LANGS.includes(l) ? l : "tr";
  store.set("neopruva-lang", lang);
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
  "nav.room": ["Mekân planlayıcı", "Space planner"],
  "nav.blog": ["Rehber", "Insights"],
  "nav.contact": ["İletişim", "Contact"],
  "nav.about": ["Hakkımızda", "About us"],
  "nav.quote": ["Teklif listesi", "Quote list"],
  "nav.menu": ["Menüyü aç", "Open menu"],
  "nav.closeMenu": ["Menüyü kapat", "Close menu"],
  "nav.main": ["Ana menü", "Main menu"],
  "nav.skip": ["İçeriğe geç", "Skip to content"],

  // home
  "home.eye": ["Toptan ve proje mobilyası", "Wholesale and contract furniture"],
  "home.title": ["Projeniz için *toptan* mobilya.", "Furniture for your project, *wholesale*."],
  "home.mqHome": ["Konut", "Residential"],
  "home.mqWholesale": ["Toptan", "Wholesale"],
  "home.sticker": ["17 kumaş\n7 tabla", "17 fabrics\n7 tops"],
  "home.lead": ["Restoran, kafe, otel ve konut projelerine masa, sandalye ve oturma grubu tedarik ediyoruz. Modelleri 3B inceleyin, kumaş, tabla ve metali projenize göre belirleyin, adetlerle birlikte teklif isteyin.", "We supply tables, chairs and seating for restaurant, café, hotel and residential projects. Inspect each model in 3D, specify the fabric, top and metal for your project, and request a quote with your quantities."],
  "home.cta1": ["Kataloğu inceleyin", "Browse the catalogue"],
  "home.cta2": ["Mekân planlayıcı", "Space planner"],
  "home.f1": ["Proje bazlı fiyat", "Project pricing"],
  "home.f2": ["Kumaş, tabla ve metal seçenekleri", "Fabric, top and metal options"],
  "home.f3": ["Numune desteği", "Samples on request"],
  "home.cats": ["Ürün grupları", "Product groups"],
  "home.catsLead": ["Kategoriler büyüdükçe burada yerini alacak.", "New categories will appear here as the range grows."],
  "home.featured": ["Öne çıkan modeller", "Featured models"],
  "home.featuredAll": ["Tümünü gör", "See all"],
  "home.roomEye": ["Mekân planlayıcı", "Space planner"],
  "home.roomTitle": ["Ürünleri projenizin mekânında görün.", "See the pieces in your kind of venue."],
  "home.roomLead": ["Restoran, kafe, otel lobisi ya da konut: mekânı seçin, takımları yerleştirin, kumaşları değiştirin ve yerleşimin tamamını tek tıkla teklif listesine gönderin.", "Restaurant, café, hotel lobby or residential: pick a venue, place the sets, switch fabrics and send the whole layout to your quote list in one click."],
  "home.roomGo": ["Planlayıcıyı açın", "Open the space planner"],
  "home.roomTry": ["Bu mekânda deneyin", "Try this venue"],
  "home.roomDesk": ["Mekân planlayıcı bilgisayar ve tablette çalışır.", "The space planner works on computers and tablets."],
  "home.howEye": ["Nasıl çalışır", "How it works"],
  "home.howTitle": ["Tekliften sevkiyata dört adım.", "Four steps from quote to shipment."],
  "home.s1t": ["Ürün ve seçenekler", "Products and options"],
  "home.s1": ["Modelleri 3B inceleyin; tabla, metal, kumaş ve masa kapasitesini belirleyin.", "Inspect the models in 3D and specify the top, metal, fabric and table capacity."],
  "home.s2t": ["Teklif listesi", "Quote list"],
  "home.s2": ["Ürünleri listeye ekleyin ya da mekân planınızı olduğu gibi gönderin.", "Add pieces to your list, or send your space plan as it is."],
  "home.s3t": ["Teklif ve numune", "Quote and samples"],
  "home.s3": ["Adet, teslim yeri ve takviminize göre fiyat, teslim süresi ve ödeme koşullarını içeren yazılı teklif hazırlarız.", "We prepare a written quote with prices, lead time and payment terms based on your quantities, delivery address and schedule."],
  "home.s4t": ["Üretim ve sevkiyat", "Production and shipment"],
  "home.s4": ["Sipariş onayıyla üretim planlanır; sevkiyat proje takviminize göre, gerektiğinde partiler halinde yapılır.", "Production is scheduled once you confirm the order; shipments follow your project timeline, in batches if needed."],
  "home.blogEye": ["Rehber", "Insights"],
  "home.blogTitle": ["Satın alma ve mekân planlama rehberleri", "Guides for buyers and specifiers"],
  "home.blogAll": ["Tüm rehberler", "All guides"],
  "home.ctaTitle": ["Projeniz için teklif isteyin.", "Request a quote for your project."],
  "home.ctaLead": ["Ürünleri, adetleri, teslim yerini ve proje takviminizi yazın; proje bazlı fiyat ve teslim süresiyle dönelim.", "Send us the pieces, quantities, delivery address and project timeline, and we will come back with project pricing and lead times."],
  "home.ctaBtn": ["Teklif isteyin", "Request a quote"],

  // catalogue
  "cat.title": ["Ürün kataloğu", "Product catalogue"],
  "cat.lead": ["Her model 3B incelenebilir; kumaş, tabla ve metal projeye göre belirlenir. Fiyatlar adet ve seçeneklere göre teklifle verilir.", "Every model can be inspected in 3D; fabric, top and metal are specified per project. Prices are quoted by quantity and options."],
  "cat.all": ["Tümü", "All"],
  "cat.count": ["{n} model", "{n} models"],
  "cat.view": ["İncele", "View"],
  "cat.room": ["Planlayıcıya ekle", "Add to plan"],
  "cat.colors": ["renk", "colours"],
  "cat.soon": ["Yeni modeller yakında eklenecek.", "New models are coming soon."],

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
  "p.room": ["Planlayıcıya ekle", "Add to plan"],
  "p.golist": ["Listeyi görüntüle", "View list"],
  "p.more": ["Diğer modeller", "More models"],
  "p.note": ["Fiyatlar adet, seçenek ve teslim yerine göre teklifle verilir. Kumaş ve yüzey numunesi talep edebilirsiniz.", "Prices are quoted by quantity, options and delivery address. Fabric and finish samples are available on request."],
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
  "env.home": ["Konut yemek alanı", "Residential dining"],
  "envd.restaurant": ["Lambri panel, sarkıt lambalar ve servis barı.", "Panelled walls, pendant lights and a service bar."],
  "envd.cafe": ["Tuğla duvar, açık raflar ve pastane vitrini.", "Brick wall, open shelves and a pastry counter."],
  "envd.lobby": ["Mermer zemin, kemerli nişler ve avize.", "Marble floor, arched niches and a chandelier."],
  "envd.home": ["Konsol, kitaplık, perdeler ve sıcak ahşap zemin.", "Sideboard, bookcase, curtains and a warm wood floor."],

  // room designer
  "b.title": ["Mekânı planlayın, seçenekleri deneyin.", "Plan the venue, try the options."],
  "b.lead": ["Bir mekân seçin, alttaki raftan ürün ekleyin, kumaşını değiştirin. Bitince yerleşimin tamamını teklif listesine gönderin.", "Pick a venue, add pieces from the shelf below and change their fabric. Then send the whole layout to your quote list."],
  "b.s1": ["Mekân seçin", "Pick a space"],
  "b.s2": ["Ürün ekleyin", "Add pieces"],
  "b.s3": ["Kumaş seçin", "Pick fabric"],
  "b.tip0": ["Önce mekânınızı seçin.", "First, pick your space."],
  "b.tip1": ["Şimdi alttaki raftan bir ürün ekleyin.", "Now add a piece from the shelf below."],
  "b.tip2": ["Odadaki bir ürüne tıklayın ve kumaşını değiştirin.", "Click a piece in the room and change its fabric."],
  "b.tip3": ["Ürünleri sürükleyerek yerleştirin, sonra teklif isteyin.", "Drag pieces into place, then request your quote."],
  "b.quote": ["Bu yerleşim için teklif iste", "Request a quote for this layout"],
  "b.reset": ["Mekânı boşalt", "Clear layout"],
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
  "b.mobTitle": ["Mekân planlayıcı geniş ekranda çalışır", "The space planner needs a larger screen"],
  "b.mobLead": ["Bilgisayarınızdan ya da tabletinizden açın. Telefonda her ürünü kendi sayfasında 3B inceleyebilir ve bu mekânlarda görebilirsiniz.", "Open it on a computer or tablet. On a phone you can inspect every piece in 3D on its own page and see it in these spaces."],

  // quote list
  "q.title": ["Teklif listesi", "Quote list"],
  "q.lead": ["Seçtiğiniz ürünler aşağıda. Adetleri, teslim yerini ve proje takviminizi yazın; fiyat, teslim süresi ve ödeme koşullarıyla dönelim.", "Your selected pieces are below. Add quantities, the delivery address and your project timeline; we reply with prices, lead times and payment terms."],
  "q.empty": ["Listeniz boş. Bir ürün sayfasında “Teklif listesine ekle”ye basın.", "Your list is empty. Press “Add to quote list” on a product page."],
  "q.browse": ["Kataloğa göz atın", "Browse the catalogue"],
  "q.remove": ["Kaldır", "Remove"],
  "q.room": ["Planladığınız mekân", "Your planned layout"],
  "q.prefill": ["Aşağıdaki ürünler için proje teklifi rica ediyoruz:", "We would like a project quote for:"],
  "q.pieces": ["{n} ürün", "{n} pieces"],

  // forms
  "f.type": ["Talep türü", "Request type"],
  "f.t.quote": ["Proje teklifi", "Project quote"],
  "f.t.sample": ["Numune kumaş", "Fabric samples"],
  "f.t.dealer": ["Bayilik", "Dealership"],
  "f.t.other": ["Diğer", "Other"],
  "f.name": ["Ad soyad", "Full name"],
  "f.company": ["Firma / kurum", "Company"],
  "f.email": ["E-posta", "Email"],
  "f.phone": ["Telefon", "Phone"],
  "f.city": ["Şehir / ülke", "City / country"],
  "f.qty": ["Tahmini toplam adet", "Estimated total quantity"],
  "f.qty0": ["Seçin", "Select"],
  "f.project": ["Proje türü", "Project type"],
  "f.msg": ["Mesajınız", "Your message"],
  "f.msgPh": ["Ürünler, adetler, teslim yeri, istenen teslim tarihi…", "Pieces, quantities, delivery address, required delivery date…"],
  "f.consent": ["Bilgilerimin bu talebi yanıtlamak için işlenmesini kabul ediyorum. {link}", "I agree that my details are processed to answer this request. {link}"],
  "f.consentLink": ["Aydınlatma metni", "Privacy notice"],
  "f.send": ["Gönder", "Send"],
  "f.sending": ["Gönderiliyor…", "Sending…"],
  "f.sent": ["Teşekkürler. Talebiniz bize ulaştı; satış ekibimiz en kısa sürede dönüş yapacak.", "Thank you. Your request has reached us; our sales team will get back to you shortly."],
  "f.req": ["Ad ve geçerli bir e-posta girin.", "Enter a name and a valid email."],
  "f.consentReq": ["Devam etmek için onay kutusunu işaretleyin.", "Please tick the consent box to continue."],
  "f.fail": ["Mesaj şu an gönderilemedi. Lütfen biraz sonra tekrar deneyin ya da e-posta ile yazın.", "The message could not be sent right now. Please try again shortly or write to us by email."],
  "f.mail": ["E-posta programınız hazır mesajla açıldı; göndermeniz yeterli.", "Your email app opened with the message ready; just press send."],
  "f.optional": ["isteğe bağlı", "optional"],

  // contact page
  "c.eye": ["İletişim", "Contact"],
  "c.title": ["Satış ekibimize ulaşın.", "Talk to our sales team."],
  "c.lead": ["Proje teklifi, toplu sipariş, numune kumaş, bayilik ya da showroom randevusu için yazın. Her talebi inceleyip doğru kişiye yönlendiriyoruz.", "Write to us for a project quote, a volume order, fabric samples, a dealership or a showroom appointment. We review every request and pass it to the right person."],
  "c.phone": ["Telefon", "Phone"],
  "c.email": ["E-posta", "Email"],
  "c.whatsapp": ["WhatsApp", "WhatsApp"],
  "c.whatsappGo": ["Mesaj gönderin", "Send a message"],
  "c.address": ["Showroom", "Showroom"],
  "c.hours": ["Çalışma saatleri", "Opening hours"],
  "c.formTitle": ["Bize yazın", "Write to us"],
  "c.formLead": ["Formu doldurun; talebinizi ilgili satış temsilcisine iletelim.", "Fill in the form and we will pass it to the right sales contact."],
  "c.visitTitle": ["Showroom’u ziyaret edin", "Visit the showroom"],
  "c.visitLead": ["Kumaşları ve tablaları yakından görmek için randevuyla showroom’umuza gelin; proje ekibinizle birlikte toplantı ayarlayalım.", "Book a visit to see the fabrics and tops up close; we can set up a meeting with your project team."],
  "c.map": ["Harita, adres eklendiğinde burada görünecek.", "The map will appear here once the address is added."],
  "c.faqTitle": ["Sık sorulan sorular", "Frequently asked questions"],
  "c.quoteBox": ["Listenizde {n} ürün var.", "You have {n} pieces in your list."],
  "c.quoteGo": ["Teklif listesine git", "Go to quote list"],

  // blog
  "blog.title": ["Rehber", "Insights"],
  "blog.lead": ["Restoran, kafe, otel ve konut projelerinde mobilya seçimi, malzemeler ve toptan satın alma üzerine rehberler.", "Guides on specifying furniture for restaurants, cafés, hotels and residential projects, on materials and on buying wholesale."],
  "blog.read": ["Devamını oku", "Read more"],
  "blog.min": ["{n} dk okuma", "{n} min read"],
  "blog.back": ["Tüm rehberler", "All guides"],
  "blog.related": ["Diğer rehberler", "More guides"],
  "blog.share": ["Bağlantıyı kopyala", "Copy link"],
  "blog.copied": ["Bağlantı kopyalandı", "Link copied"],
  "blog.trOnly": ["Bu yazı yalnızca Türkçe olarak mevcut.", "This article is available in Turkish only."],
  "blog.cta": ["Yazıda geçen modelleri 3B inceleyin", "Inspect the models in 3D"],

  // legal & footer
  "legal.updated": ["Son güncelleme: {d}", "Last updated: {d}"],
  "legal.kvkk": ["KVKK Aydınlatma Metni", "Personal Data Notice (KVKK)"],
  "legal.privacy": ["Gizlilik Politikası", "Privacy Policy"],
  "legal.cookies": ["Çerez Politikası", "Cookie Policy"],
  "legal.terms": ["Kullanım Koşulları", "Terms of Use"],
  "legal.delivery": ["Teslimat ve İade", "Delivery and Returns"],
  "foot.lead": ["Restoran, kafe, otel ve konut projeleri için toptan masa, sandalye ve oturma grupları.", "Wholesale tables, chairs and seating for restaurant, café, hotel and residential projects."],
  "foot.products": ["Katalog", "Catalogue"],
  "foot.company": ["Kurumsal", "Company"],
  "foot.legal": ["Yasal", "Legal"],
  "foot.contact": ["İletişim", "Contact"],
  "foot.note": ["Ürün adları, kodları ve ölçüleri geçicidir.", "Product names, codes and sizes are provisional."],
  "foot.credit": ["Kanepe ve sandalye modelleri yer tutucudur: Wayfair LLC, Eric Chadwick, Darmstadt Graphics Group, Fran Calvente (Khronos glTF örnek modelleri, CC BY 4.0).", "Sofa and chair models are placeholders: Wayfair LLC, Eric Chadwick, Darmstadt Graphics Group, Fran Calvente (Khronos glTF sample models, CC BY 4.0)."],
  "foot.rights": ["Tüm hakları saklıdır.", "All rights reserved."],
  "foot.top": ["Başa dön", "Back to top"],
  "cookie.text": ["Bu site yalnızca çalışması için gereken tarayıcı depolamasını kullanır (dil, teklif listesi, mekân planı). Reklam ya da izleme çerezi yoktur.", "This site only uses the browser storage it needs to work (language, quote list, space plan). There are no advertising or tracking cookies."],
  "cookie.more": ["Çerez Politikası", "Cookie Policy"],
  "cookie.ok": ["Tamam", "OK"],

  // misc
  "nf.title": ["Sayfa bulunamadı", "Page not found"],
  "nf.lead": ["Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.", "The page you are looking for may have moved or been removed."],
  "nf.home": ["Ana sayfaya dön", "Back to the home page"],
};
