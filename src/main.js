// Expo site application.
// Recovered from the original production bundle; short identifiers are kept from the
// minified build. Three.js names are aliased below to the identifiers used in this file.
import {
  DoubleSide as rn, RepeatWrapping as Cn, SRGBColorSpace as vt, PlaneGeometry as Dn,
  MeshStandardMaterial as pn, Box3 as Zt, Vector3 as T, Group as Et, Mesh as Te,
  BoxGeometry as In, CanvasTexture as Ps, CylinderGeometry as Hi, SphereGeometry as Va,
  InstancedMesh as Rs, Object3D as mt, Shape as Is, ShadowMaterial as Ga,
  ShapeGeometry as Ls, CircleGeometry as za, MeshBasicMaterial as It, WebGLRenderer as Ts,
  NeutralToneMapping as Sr, PCFSoftShadowMap as yl, Scene as bi, PMREMGenerator as gi,
  PerspectiveCamera as yt, HemisphereLight as Ns, DirectionalLight as yi, Color as Ee,
  MathUtils as qt, RingGeometry as Ha, Raycaster as Ka, Vector2 as ie, Plane as sn,
} from "three";
import { GLTFLoader as no } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder as Vd } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment as Bs } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls as ro } from "three/addons/controls/OrbitControls.js";
import { createDining, procFabric, TOPS as DT, METALS as DM, SIZES as DS, SETS as DSET } from "./dining.js";

  var Fr = ["tr", "en"],
    bo = {
      "nav.home": ["Ana sayfa", "Home", "Accueil", "Inicio"],
      "nav.f": ["Mobilya", "Furniture", "Mobilier", "Muebles"],
      "nav.t": ["Tekstil", "Textiles", "Textiles", "Textiles"],
      "nav.c": ["\u0130leti\u015Fim", "Contact", "Contact", "Contacto"],
      "nav.q": [
        "Teklif listesi",
        "Quote list",
        "Liste de devis",
        "Lista de presupuesto",
      ],
      "h.title": [
        "Projeniz i\xE7in mobilya ve kuma\u015F, 3D olarak.",
        "Furniture and fabrics for your project, in 3D.",
        "Mobilier et tissus pour votre projet, en 3D.",
        "Muebles y telas para tu proyecto, en 3D.",
      ],
      "h.lead": [
        "Otel, ofis ve konut projeleri i\xE7in \xFCretiyoruz. \xDCr\xFCnleri \xE7evirin, kuma\u015F\u0131n\u0131 de\u011Fi\u015Ftirin, farkl\u0131 ortamlarda g\xF6r\xFCn ve be\u011Fendiklerinize teklif isteyin.",
        "We make pieces for hotel, office and residential projects. Turn them, change the fabric, see them in different rooms and request a quote.",
        "Nous fabriquons pour l\u2019h\xF4tellerie, le bureau et le r\xE9sidentiel. Tournez, changez le tissu, voyez la pi\xE8ce dans diff\xE9rents d\xE9cors et demandez un devis.",
        "Fabricamos para hoteles, oficinas y viviendas. G\xEDralos, cambia la tela, m\xEDralos en distintos ambientes y pide presupuesto.",
      ],
      "h.cta1": [
        "Mobilyalar\u0131 g\xF6r",
        "See furniture",
        "Voir le mobilier",
        "Ver muebles",
      ],
      "h.cta2": [
        "Kuma\u015Flar\u0131 g\xF6r",
        "See fabrics",
        "Voir les tissus",
        "Ver telas",
      ],
      "h.try": [
        "Rengi de\u011Fi\u015Ftirin",
        "Change the colour",
        "Changez la couleur",
        "Cambia el color",
      ],
      "env.studio": ["St\xFCdyo", "Studio", "Studio", "Estudio"],
      "env.salon": ["Salon", "Living room", "Salon", "Sal\xF3n"],
      "env.lobby": [
        "Otel lobisi",
        "Hotel lobby",
        "Hall d\u2019h\xF4tel",
        "Lobby de hotel",
      ],
      "env.office": ["Ofis", "Office", "Bureau", "Oficina"],
      "v.drag": [
        "S\xFCr\xFCkleyerek \xE7evirin, kayd\u0131rarak yak\u0131nla\u015Ft\u0131r\u0131n",
        "Drag to turn, scroll to zoom",
        "Glissez pour tourner, molette pour zoomer",
        "Arrastra para girar, rueda para acercar",
      ],
      "v.zin": [
        "Yak\u0131nla\u015Ft\u0131r",
        "Zoom in",
        "Zoom avant",
        "Acercar",
      ],
      "v.zout": [
        "Uzakla\u015Ft\u0131r",
        "Zoom out",
        "Zoom arri\xE8re",
        "Alejar",
      ],
      "v.reset": [
        "G\xF6r\xFCn\xFCm\xFC s\u0131f\u0131rla",
        "Reset view",
        "R\xE9initialiser",
        "Restablecer",
      ],
      "v.loading": [
        "3D model y\xFCkleniyor",
        "Loading 3D model",
        "Chargement du mod\xE8le 3D",
        "Cargando modelo 3D",
      ],
      "col.title": [
        "Koleksiyonlar",
        "Collections",
        "Collections",
        "Colecciones",
      ],
      "col.f": [
        "Kanepe, berjer ve sandalyeler. Her par\xE7ay\u0131 istedi\u011Finiz kuma\u015Fla g\xF6r\xFCn.",
        "Sofas, armchairs and chairs. See each piece in the fabric you want.",
        "Canap\xE9s, fauteuils et chaises, dans le tissu de votre choix.",
        "Sof\xE1s, sillones y sillas, en la tela que quieras.",
      ],
      "col.t": [
        "Kadife, damask, \u015Fanjan ve desenli d\xF6\u015Femelikler. Kuma\u015F\u0131 mobilyan\u0131n \xFCzerinde deneyin.",
        "Velvet, damask, shot silk and patterned upholstery. Try each fabric on a piece.",
        "Velours, damass\xE9, soie changeante et motifs. Essayez le tissu sur un meuble.",
        "Terciopelo, damasco, seda tornasolada y estampados. Pru\xE9balos sobre un mueble.",
      ],
      "col.go": ["Koleksiyonu a\xE7", "Open collection", "Ouvrir", "Abrir"],
      "feat.title": [
        "\xD6ne \xE7\u0131kanlar",
        "Featured",
        "\xC0 la une",
        "Destacados",
      ],
      "feat.all": [
        "T\xFCm mobilyalar",
        "All furniture",
        "Tout le mobilier",
        "Todos los muebles",
      ],
      "card.view": ["3D incele", "View in 3D", "Voir en 3D", "Ver en 3D"],
      "card.colors": ["renk", "colours", "couleurs", "colores"],
      "f.title": ["Mobilya", "Furniture", "Mobilier", "Muebles"],
      "f.lead": [
        "Bir \xFCr\xFCne t\u0131klay\u0131n: 3D olarak \xE7evirin, kuma\u015F\u0131n\u0131 de\u011Fi\u015Ftirin, salonda, otel lobisinde ya da ofiste g\xF6r\xFCn.",
        "Click a product to turn it in 3D, change its fabric and see it in a living room, hotel lobby or office.",
        "Cliquez sur un produit : tournez-le en 3D, changez le tissu, voyez-le en salon, hall d\u2019h\xF4tel ou bureau.",
        "Haz clic en un producto: g\xEDralo en 3D, cambia la tela y m\xEDralo en sal\xF3n, lobby u oficina.",
      ],
      "t.title": ["Tekstil", "Textiles", "Textiles", "Textiles"],
      "t.lead": [
        "Bir kuma\u015Fa t\u0131klay\u0131n ve onu kanepe, sandalye ya da puf \xFCzerinde 3D olarak deneyin.",
        "Click a fabric and try it on a sofa, chair or pouf in 3D.",
        "Cliquez sur un tissu et essayez-le en 3D sur un canap\xE9, une chaise ou un pouf.",
        "Haz clic en una tela y pru\xE9bala en 3D sobre un sof\xE1, una silla o un puf.",
      ],
      "p.fabric": [
        "Renk ve kuma\u015F",
        "Colour and fabric",
        "Couleur et tissu",
        "Color y tela",
      ],
      "p.own": [
        "Bu modelin renkleri",
        "Colours of this model",
        "Couleurs de ce mod\xE8le",
        "Colores de este modelo",
      ],
      "p.other": [
        "Di\u011Fer kuma\u015Flar\u0131m\u0131z",
        "Our other fabrics",
        "Nos autres tissus",
        "Nuestras otras telas",
      ],
      "p.orig": ["Orijinal", "Original", "Original", "Original"],
      "p.env": ["Ortam", "Room", "D\xE9cor", "Ambiente"],
      "p.dims": ["\xD6l\xE7\xFCler", "Dimensions", "Dimensions", "Medidas"],
      "p.mat": ["Malzeme", "Material", "Mati\xE8re", "Material"],
      "p.code": [
        "\xDCr\xFCn kodu",
        "Product code",
        "R\xE9f\xE9rence",
        "Referencia",
      ],
      "p.add": [
        "Teklif listesine ekle",
        "Add to quote list",
        "Ajouter \xE0 la liste",
        "A\xF1adir a la lista",
      ],
      "p.added": [
        "Listeye eklendi",
        "Added to list",
        "Ajout\xE9 \xE0 la liste",
        "A\xF1adido a la lista",
      ],
      "p.golist": [
        "Listeyi g\xF6r\xFCnt\xFCle",
        "View list",
        "Voir la liste",
        "Ver lista",
      ],
      "p.on": ["\xDCzerinde dene", "Try it on", "Essayer sur", "Probar en"],
      "p.more": [
        "Di\u011Fer \xFCr\xFCnler",
        "More products",
        "Autres produits",
        "M\xE1s productos",
      ],
      "p.colors": ["Renkler", "Colours", "Couleurs", "Colores"],
      "on.cube": ["\xD6rnek k\xFCp", "Sample block", "Bloc", "Bloque"],
      "on.sofa": ["Kanepe", "Sofa", "Canap\xE9", "Sof\xE1"],
      "on.chair": ["Sandalye", "Chair", "Chaise", "Silla"],
      "on.pouf": ["Puf", "Pouf", "Pouf", "Puf"],
      "q.title": [
        "Teklif listesi",
        "Quote list",
        "Liste de devis",
        "Lista de presupuesto",
      ],
      "q.lead": [
        "Se\xE7ti\u011Finiz \xFCr\xFCnler a\u015Fa\u011F\u0131da. Adetleri ve projenizi yaz\u0131n; fiyat ve teslim s\xFCresiyle d\xF6nelim.",
        "Your selected items are below. Tell us quantities and your project; we will reply with prices and lead times.",
        "Vos articles sont ci-dessous. Indiquez quantit\xE9s et projet ; nous r\xE9pondons avec prix et d\xE9lais.",
        "Tus art\xEDculos est\xE1n abajo. Indica cantidades y proyecto; responderemos con precios y plazos.",
      ],
      "q.empty": [
        "Listeniz bo\u015F. Bir \xFCr\xFCn sayfas\u0131nda \u201CTeklif listesine ekle\u201Dye bas\u0131n.",
        "Your list is empty. Press \u201CAdd to quote list\u201D on a product page.",
        "Votre liste est vide. Appuyez sur \xAB Ajouter \xE0 la liste \xBB sur une fiche produit.",
        "Tu lista est\xE1 vac\xEDa. Pulsa \xABA\xF1adir a la lista\xBB en un producto.",
      ],
      "q.remove": ["Kald\u0131r", "Remove", "Retirer", "Quitar"],
      "c.title": [
        "Bize yaz\u0131n",
        "Write to us",
        "\xC9crivez-nous",
        "Escr\xEDbenos",
      ],
      "c.lead": [
        "Katalog, numune kuma\u015F ya da proje teklifi i\xE7in formu doldurun.",
        "Fill in the form for a catalogue, fabric samples or a project quote.",
        "Remplissez le formulaire pour un catalogue, des \xE9chantillons ou un devis.",
        "Rellena el formulario para cat\xE1logo, muestras de tela o presupuesto.",
      ],
      "q.name": ["Ad soyad", "Full name", "Nom complet", "Nombre completo"],
      "q.company": ["Firma", "Company", "Soci\xE9t\xE9", "Empresa"],
      "q.email": ["E-posta", "Email", "E-mail", "Correo"],
      "q.country": ["\xDClke", "Country", "Pays", "Pa\xEDs"],
      "q.msg": [
        "Mesaj\u0131n\u0131z",
        "Your message",
        "Votre message",
        "Tu mensaje",
      ],
      "q.send": ["G\xF6nder", "Send", "Envoyer", "Enviar"],
      "q.sent": [
        "Teşekkürler. Mesajınız bize ulaştı; en kısa sürede dönüş yapacağız.",
        "Thank you. Your message has reached us; we will get back to you shortly.",
      ],
      "q.req": [
        "Ad ve ge\xE7erli bir e-posta girin.",
        "Enter a name and a valid email.",
        "Indiquez un nom et un e-mail valide.",
        "Introduce un nombre y un correo v\xE1lido.",
      ],
      "q.prefill": [
        "\u015Eu \xFCr\xFCnler i\xE7in teklif rica ediyorum:",
        "I would like a quote for:",
        "Je souhaite un devis pour :",
        "Quisiera presupuesto para:",
      ],
      "foot.note": [
        "Expo ge\xE7ici marka ad\u0131d\u0131r. \xDCr\xFCn adlar\u0131, kodlar ve \xF6l\xE7\xFCler \xF6rnektir.",
        "Expo is a temporary brand name. Product names, codes and sizes are samples.",
        "Expo est un nom provisoire. Noms, r\xE9f\xE9rences et dimensions sont des exemples.",
        "Expo es un nombre provisional. Nombres, referencias y medidas son de ejemplo.",
      ],
      "foot.credit": [
        "Yemek takımları katalog fotoğraflarından kodla modellenmiştir. Kanepe, sandalye ve puf modelleri yer tutucudur: Wayfair LLC ve Eric Chadwick, Darmstadt Graphics Group, Fran Calvente; Khronos glTF örnek varlıkları, CC BY 4.0 ve CC0.",
        "Dining sets are modelled in code from the catalogue photos. Sofa, chair and pouf models are placeholders: Wayfair LLC and Eric Chadwick, Darmstadt Graphics Group, Fran Calvente; Khronos glTF sample assets, CC BY 4.0 and CC0.",
      ],
      "b.title": [
        "Odan\u0131z\u0131 kurun, kuma\u015F\u0131n\u0131 se\xE7in.",
        "Build your room, pick the fabric.",
        "Composez votre pi\xE8ce, choisissez le tissu.",
        "Monta tu espacio, elige la tela.",
      ],
      "b.lead": [
        "Bir oda se\xE7in, alttaki raftan \xFCr\xFCn ekleyin, kuma\u015F\u0131n\u0131 de\u011Fi\u015Ftirin. Bitince bu oda i\xE7in tek t\u0131kla teklif al\u0131n.",
        "Pick a room, add pieces from the shelf below and change their fabric. Then get a quote for the whole room in one click.",
        "Choisissez une pi\xE8ce, ajoutez des meubles depuis l\u2019\xE9tag\xE8re et changez leur tissu. Puis demandez un devis pour la pi\xE8ce en un clic.",
        "Elige un espacio, a\xF1ade piezas desde la estanter\xEDa y cambia su tela. Luego pide presupuesto para todo con un clic.",
      ],
      "b.s1": [
        "Oda se\xE7in",
        "Pick a room",
        "Choisir la pi\xE8ce",
        "Elige espacio",
      ],
      "b.s2": [
        "\xDCr\xFCn ekleyin",
        "Add pieces",
        "Ajouter des meubles",
        "A\xF1ade piezas",
      ],
      "b.s3": [
        "Kuma\u015F se\xE7in",
        "Pick fabric",
        "Choisir le tissu",
        "Elige tela",
      ],
      "b.quote": [
        "Bu oda i\xE7in teklif al",
        "Get a quote for this room",
        "Devis pour cette pi\xE8ce",
        "Presupuesto de este espacio",
      ],
      "b.reset": [
        "Oday\u0131 bo\u015Falt",
        "Clear room",
        "Vider la pi\xE8ce",
        "Vaciar",
      ],
      "b.tray": [
        "\xDCr\xFCn ekleyin: t\u0131klay\u0131n ya da odaya s\xFCr\xFCkleyin",
        "Add a piece: click it or drag it into the room",
        "Ajoutez un meuble : cliquez ou glissez-le dans la pi\xE8ce",
        "A\xF1ade una pieza: haz clic o arr\xE1strala al espacio",
      ],
      "b.rotl": [
        "Sola d\xF6nd\xFCr",
        "Turn left",
        "Tourner \xE0 gauche",
        "Girar a la izquierda",
      ],
      "b.rotr": [
        "Sa\u011Fa d\xF6nd\xFCr",
        "Turn right",
        "Tourner \xE0 droite",
        "Girar a la derecha",
      ],
      "b.del": ["Kald\u0131r", "Remove", "Retirer", "Quitar"],
      "b.page": [
        "\xDCr\xFCn sayfas\u0131",
        "Product page",
        "Fiche produit",
        "Ficha",
      ],
      "b.close": ["Kapat", "Close", "Fermer", "Cerrar"],
      "b.tip0": [
        "\xD6nce odan\u0131z\u0131 se\xE7in.",
        "First, pick your room.",
        "Choisissez d\u2019abord votre pi\xE8ce.",
        "Primero elige tu espacio.",
      ],
      "b.tip1": [
        "\u015Eimdi alttaki raftan bir \xFCr\xFCn ekleyin.",
        "Now add a piece from the shelf below.",
        "Ajoutez maintenant un meuble depuis l\u2019\xE9tag\xE8re.",
        "Ahora a\xF1ade una pieza desde la estanter\xEDa.",
      ],
      "b.tip2": [
        "Odadaki bir \xFCr\xFCne t\u0131klay\u0131n ve kuma\u015F\u0131n\u0131 de\u011Fi\u015Ftirin.",
        "Click a piece in the room and change its fabric.",
        "Cliquez sur un meuble et changez son tissu.",
        "Haz clic en una pieza y cambia su tela.",
      ],
      "b.tip3": [
        "Harika. \xDCr\xFCnleri s\xFCr\xFCkleyip ta\u015F\u0131yabilir, sonra teklif alabilirsiniz.",
        "Great. Drag pieces to move them, then get your quote.",
        "Parfait. D\xE9placez les meubles, puis demandez votre devis.",
        "Genial. Arrastra para moverlas y pide tu presupuesto.",
      ],
      "b.move": [
        "\xDCr\xFCn\xFC s\xFCr\xFCkleyerek ta\u015F\u0131y\u0131n",
        "Drag the piece to move it",
        "Glissez pour d\xE9placer",
        "Arrastra para mover",
      ],
      "b.orbit": [
        "Bo\u015F alan\u0131 s\xFCr\xFCkleyin: oday\u0131 \xE7evirin",
        "Drag empty space to turn the room",
        "Glissez le vide pour tourner la pi\xE8ce",
        "Arrastra el vac\xEDo para girar",
      ],
      "b.n": ["\xFCr\xFCn", "pieces", "meubles", "piezas"],
      "b.max": [
        "En fazla 10 \xFCr\xFCn ekleyebilirsiniz.",
        "You can add up to 10 pieces.",
        "Jusqu\u2019\xE0 10 meubles.",
        "Hasta 10 piezas.",
      ],
      "q.room": [
        "Kurdu\u011Funuz oda",
        "The room you built",
        "La pi\xE8ce compos\xE9e",
        "Tu espacio",
      ],
      pouf: [
        "\u015Eanjan puf",
        "Shot silk pouf",
        "Pouf soie changeante",
        "Puf de seda",
      ],
      "r.view": ["3D incele", "View in 3D", "Voir en 3D", "Ver en 3D"],
      "r.room": [
        "Odama ekle",
        "Add to my room",
        "Ajouter \xE0 ma pi\xE8ce",
        "A\xF1adir a mi espacio",
      ],
      "r.roomT": [
        "Kanepe olarak odama ekle",
        "Add as a sofa to my room",
        "Ajouter en canap\xE9 \xE0 ma pi\xE8ce",
        "A\xF1adir como sof\xE1 a mi espacio",
      ],
      "r.hover": [
        "Fareyle \xFCzerine gelin, \xFCr\xFCn size d\xF6ns\xFCn",
        "Hover and the piece turns to you",
        "Survolez, la pi\xE8ce se tourne vers vous",
        "Pasa el rat\xF3n y la pieza se gira hacia ti",
      ],
      "home.rail": [
        "Koleksiyondan",
        "From the collection",
        "De la collection",
        "De la colecci\xF3n",
      ],
      w140: ["En 140 cm", "Width 140 cm", "Laize 140 cm", "Ancho 140 cm"],
      "nav.d": ["Yemek takımları", "Dining sets"],
      "d.title": ["Yemek takımları", "Dining sets"],
      "d.lead": [
        "2025 koleksiyonu. Masayı ve sandalyeleri 3D çevirin; tablayı, metal rengini, kumaşı ve kişi sayısını seçin.",
        "The 2025 collection. Turn the table and chairs in 3D; choose the top, the metal finish, the fabric and the number of seats.",
      ],
      "col.d": [
        "Masa ve sandalyeleriyle komple takımlar. Tablayı, metali ve kumaşı siz seçin.",
        "Complete sets of table and chairs. You choose the top, the metal and the fabric.",
      ],
      "p.top": ["Tabla", "Table top"],
      "p.metal": ["Metal", "Metal"],
      "p.seats": ["Kişi sayısı", "Seats"],
      seats: ["kişilik", "seats"],
      "d.table": ["Masa", "Table"],
      "d.chairs": ["sandalye", "chairs"],
      "q.consent": [
        "Bilgilerimin bu talebi yanıtlamak için kullanılmasını kabul ediyorum.",
        "I agree that my details are used to answer this request.",
      ],
      "q.consentReq": [
        "Devam etmek için onay kutusunu işaretleyin.",
        "Please tick the consent box to continue.",
      ],
      "q.sending": ["Gönderiliyor…", "Sending…"],
      "q.fail": [
        "Mesaj şu an gönderilemedi. Lütfen biraz sonra tekrar deneyin.",
        "The message could not be sent right now. Please try again shortly.",
      ],
      "q.mail": [
        "E-posta programınız hazır mesajla açıldı; göndermeniz yeterli.",
        "Your email app opened with the message ready; just press send.",
      ],
    },
    Be = (i, e, t, n) => [i, e, t, n],
    Yt = {
      sand: { proc: !0, hex: "#c4a283", name: Be("Kum beji kadife", "Sand velvet") },
      blush: { proc: !0, hex: "#d6b8a8", name: Be("Pudra keten", "Blush linen") },
      taupe: { proc: !0, hex: "#8a7f78", name: Be("Vizon kadife", "Taupe velvet") },
      boucle: { proc: !0, boucle: !0, hex: "#ebe3d4", name: Be("Krem bukle", "Cream bouclé") },
      sage: { proc: !0, boucle: !0, hex: "#a3a89a", name: Be("Adaçayı bukle", "Sage bouclé") },
      noir: { proc: !0, hex: "#2b2b30", name: Be("Antrasit kadife", "Charcoal velvet") },
      champagne: {
        from: "GlamVelvetSofa",
        mat: /champagne/i,
        hex: "#d8c3a2",
        name: Be(
          "\u015Eampanya kadife",
          "Champagne velvet",
          "Velours champagne",
          "Terciopelo champ\xE1n",
        ),
      },
      palepink: {
        from: "GlamVelvetSofa",
        mat: /palepink/i,
        hex: "#e8c4c0",
        name: Be(
          "Pudra kadife",
          "Blush velvet",
          "Velours rose poudr\xE9",
          "Terciopelo rosa",
        ),
      },
      gray: {
        from: "GlamVelvetSofa",
        mat: /gray/i,
        hex: "#9a9ca2",
        name: Be(
          "Gri kadife",
          "Grey velvet",
          "Velours gris",
          "Terciopelo gris",
        ),
      },
      navy: {
        from: "GlamVelvetSofa",
        mat: /navy/i,
        hex: "#2e3755",
        name: Be(
          "Lacivert kadife",
          "Navy velvet",
          "Velours marine",
          "Terciopelo marino",
        ),
      },
      black: {
        from: "GlamVelvetSofa",
        mat: /black/i,
        hex: "#2a2a2e",
        name: Be(
          "Siyah kadife",
          "Black velvet",
          "Velours noir",
          "Terciopelo negro",
        ),
      },
      mango: {
        from: "SheenChair",
        mat: /mango/i,
        hex: "#e3a548",
        name: Be(
          "Mango kadife",
          "Mango velvet",
          "Velours mangue",
          "Terciopelo mango",
        ),
      },
      peacock: {
        from: "SheenChair",
        mat: /peacock/i,
        hex: "#246670",
        name: Be(
          "Tavusku\u015Fu kadife",
          "Peacock velvet",
          "Velours paon",
          "Terciopelo pavo real",
        ),
      },
      damask: {
        from: "ChairDamaskPurplegold",
        mat: /fabric/i,
        hex: "#6a3fa0",
        name: Be(
          "Mor-alt\u0131n damask",
          "Purple-gold damask",
          "Damass\xE9 violet et or",
          "Damasco morado y oro",
        ),
      },
      paisley: {
        from: "SheenWoodLeatherSofa",
        mat: /paisley/i,
        hex: "#c9955a",
        name: Be("Buta desenli", "Paisley", "Cachemire", "Cachemir"),
      },
      striped: {
        from: "SheenWoodLeatherSofa",
        mat: /striped/i,
        hex: "#a8774b",
        name: Be("\xC7ubuklu", "Striped", "Ray\xE9", "Rayas"),
      },
      silk: {
        from: "SpecularSilkPouf",
        mat: /silk/i,
        hex: "#b84f78",
        name: Be(
          "\u015Eanjan ipek",
          "Shot silk",
          "Soie changeante",
          "Seda tornasolada",
        ),
      },
    },
    tt = {
      lune: {
        kind: "f",
        code: "EX-M01",
        name: "Lune",
        model: "GlamVelvetSofa",
        fab: /fabric/i,
        own: ["champagne", "palepink", "gray", "navy", "black"],
        dims: "218 \xD7 103 \xD7 79 cm",
        type: Be(
          "\xDC\xE7 ki\u015Filik kanepe",
          "Three-seat sofa",
          "Canap\xE9 trois places",
          "Sof\xE1 de tres plazas",
        ),
        mat: Be(
          "Kadife d\xF6\u015Feme, metal ayak",
          "Velvet upholstery, metal feet",
          "Velours, pieds m\xE9tal",
          "Terciopelo, patas de metal",
        ),
        desc: Be(
          "Yumu\u015Fak kavisli, derin oturumlu kadife kanepe. Lobi ve oturma alanlar\u0131 i\xE7in.",
          "A softly curved, deep-seated velvet sofa for lobbies and lounges.",
          "Canap\xE9 en velours aux courbes douces et \xE0 l\u2019assise profonde, pour halls et salons.",
          "Sof\xE1 de terciopelo de curvas suaves y asiento profundo, para lobbies y salones.",
        ),
      },
      orbit: {
        kind: "f",
        code: "EX-M02",
        name: "Orbit",
        model: "SheenChair",
        fab: /fabric/i,
        own: ["mango", "peacock"],
        dims: "82 \xD7 57 \xD7 69 cm",
        type: Be(
          "Kadife sandalye",
          "Velvet chair",
          "Chaise en velours",
          "Silla de terciopelo",
        ),
        mat: Be(
          "Kadife d\xF6\u015Feme, masif ah\u015Fap",
          "Velvet upholstery, solid wood",
          "Velours, bois massif",
          "Terciopelo, madera maciza",
        ),
        desc: Be(
          "Kapitone s\u0131rtl\u0131, ah\u015Fap ayakl\u0131 sandalye. Restoran ve lounge alanlar\u0131 i\xE7in.",
          "Button-backed chair on wooden legs, for restaurants and lounges.",
          "Chaise capitonn\xE9e sur pieds bois, pour restaurants et lounges.",
          "Silla capiton\xE9 con patas de madera, para restaurantes y lounges.",
        ),
      },
      saray: {
        kind: "f",
        code: "EX-M03",
        name: "Saray",
        model: "ChairDamaskPurplegold",
        fab: /fabric/i,
        own: ["damask"],
        dims: "83 \xD7 57 \xD7 69 cm",
        type: Be(
          "Damask sandalye",
          "Damask chair",
          "Chaise damass\xE9e",
          "Silla de damasco",
        ),
        mat: Be(
          "Jakarl\u0131 damask, ah\u015Fap ayak",
          "Jacquard damask, wooden legs",
          "Damass\xE9 jacquard, pieds bois",
          "Damasco jacquard, patas de madera",
        ),
        desc: Be(
          "Klasik damask desenle kaplanm\u0131\u015F kapitone sandalye. Otel ve restoranlar i\xE7in.",
          "Button-backed chair in classic damask, for hotels and restaurants.",
          "Chaise capitonn\xE9e en damass\xE9 classique, pour h\xF4tels et restaurants.",
          "Silla capiton\xE9 en damasco cl\xE1sico, para hoteles y restaurantes.",
        ),
      },
      atlas: {
        kind: "f",
        code: "EX-M04",
        name: "Atlas",
        model: "SheenWoodLeatherSofa",
        fab: /paisley|striped/i,
        own: [],
        orig: !0,
        dims: "272 \xD7 92 \xD7 112 cm",
        type: Be(
          "D\xF6rt ki\u015Filik kanepe",
          "Four-seat sofa",
          "Canap\xE9 quatre places",
          "Sof\xE1 de cuatro plazas",
        ),
        mat: Be(
          "Deri ve oyma ah\u015Fap, desenli minderler",
          "Leather and carved wood, patterned cushions",
          "Cuir et bois sculpt\xE9, coussins \xE0 motifs",
          "Piel y madera tallada, cojines estampados",
        ),
        desc: Be(
          "Oyma ah\u015Fap detayl\u0131 deri kanepe. Minder kuma\u015Flar\u0131n\u0131 koleksiyonumuzdan se\xE7ebilirsiniz.",
          "Leather sofa with carved wood details. Choose the cushion fabrics from our collection.",
          "Canap\xE9 en cuir aux d\xE9tails sculpt\xE9s. Choisissez les tissus des coussins.",
          "Sof\xE1 de piel con detalles tallados. Elige las telas de los cojines.",
        ),
      },
      travertino: {
        kind: "f",
        cat: "d",
        set: "travertino",
        code: "EX-Y01",
        name: "Travertino",
        own: ["sand", "blush", "taupe", "sage"],
        dims: "d",
        type: Be("Yemek takımı", "Dining set"),
        mat: Be("Travertin desenli tabla, ahşap ayak, kadife sandalye", "Travertine-look top, wood pedestals, velvet chairs"),
        desc: Be("Travertin desenli tabla, çift ahşap ayak ve altın çubuk detayı. Sırtı kapitone, kadife döşemeli sandalyeler.", "Travertine-look top on twin wood pedestals with a gold rod detail. Velvet chairs with a button-tufted back."),
      },
      kafes: {
        kind: "f",
        cat: "d",
        set: "kafes",
        code: "EX-Y02",
        name: "Kafes",
        own: ["blush", "sand", "boucle"],
        dims: "d",
        type: Be("Yemek takımı", "Dining set"),
        mat: Be("Lake tabla, metal kafes ayak, keten sandalye", "Lacquer top, metal lattice base, linen chairs"),
        desc: Be("Kenarı altın fitilli krem lake tabla, kavisli çapraz ayak ve kafes detayı. Yüksek oval sırtlı, tutamaklı sandalyeler.", "Cream lacquer top with a gold edge on a curved cross base with lattice. Tall oval-back chairs with a small handle."),
      },
      nero: {
        kind: "f",
        cat: "d",
        set: "nero",
        code: "EX-Y03",
        name: "Nero",
        own: ["taupe", "sand", "noir"],
        dims: "d",
        type: Be("Yemek takımı", "Dining set"),
        mat: Be("Mermer görünümlü tabla, yivli lake kaide, kadife sandalye", "Marble-look top, fluted lacquer plinth, velvet chairs"),
        desc: Be("Parlak kahve mermer tabla, yivli siyah etek ve merkezi kaide. Kapitone sırtlı, ince altın ayaklı sandalyeler.", "Glossy brown marble top, fluted black apron and a central plinth. Tufted-back chairs on slim gold legs."),
      },
      lina: {
        kind: "f",
        cat: "d",
        set: "lina",
        code: "EX-Y04",
        name: "Lina",
        own: ["boucle", "sage", "sand"],
        dims: "d",
        type: Be("Yemek takımı", "Dining set"),
        mat: Be("Ceviz tabla, lake panel ayak, masif ahşap sandalye", "Walnut top, lacquer panel legs, solid wood chairs"),
        desc: Be("Açık ceviz tabla, beyaz panel ayaklar. Masif ahşap çerçeveli, bukle döşemeli sandalyeler.", "Light walnut top on white panel legs. Solid wood frame chairs upholstered in bouclé."),
      },
      gece: {
        kind: "f",
        cat: "d",
        set: "gece",
        code: "EX-Y05",
        name: "Gece",
        own: ["noir", "taupe", "navy"],
        dims: "d",
        type: Be("Yemek takımı", "Dining set"),
        mat: Be("Seramik mermer tabla, metal ayak, kadife sandalye", "Ceramic marble top, metal base, velvet chairs"),
        desc: Be("Siyah-altın damarlı mermer tabla, metal sehpa ayak. Dikey dikişli, oval sırtlı kadife sandalyeler.", "Black and gold veined marble top on a metal trestle base. Channel-stitched, round-back velvet chairs."),
      },
      velour: {
        kind: "t",
        code: "EX-T01",
        name: "Velour",
        own: [
          "champagne",
          "palepink",
          "gray",
          "navy",
          "black",
          "mango",
          "peacock",
        ],
        dims: "w140",
        type: Be(
          "D\xF6\u015Femelik kadife",
          "Upholstery velvet",
          "Velours d\u2019ameublement",
          "Terciopelo de tapicer\xEDa",
        ),
        mat: Be(
          "Kadife dokuma",
          "Velvet weave",
          "Tissage velours",
          "Tejido de terciopelo",
        ),
        desc: Be(
          "I\u015F\u0131\u011Fa g\xF6re ton de\u011Fi\u015Ftiren yo\u011Fun t\xFCyl\xFC kadife. Yedi renkte.",
          "Dense-pile velvet that shifts tone with the light. In seven colours.",
          "Velours dense qui change de ton avec la lumi\xE8re. En sept couleurs.",
          "Terciopelo denso que cambia de tono con la luz. En siete colores.",
        ),
      },
      damask: {
        kind: "t",
        code: "EX-T02",
        name: "Damask",
        own: ["damask"],
        dims: "w140",
        type: Be(
          "Jakarl\u0131 damask",
          "Jacquard damask",
          "Damass\xE9 jacquard",
          "Damasco jacquard",
        ),
        mat: Be(
          "Jakar dokuma",
          "Jacquard weave",
          "Tissage jacquard",
          "Tejido jacquard",
        ),
        desc: Be(
          "Mor zemin \xFCzerine alt\u0131n tonlu klasik damask motifi.",
          "Classic damask motif in gold tones on a purple ground.",
          "Motif damass\xE9 classique or sur fond violet.",
          "Motivo de damasco cl\xE1sico en tonos dorados sobre fondo morado.",
        ),
      },
      sanjan: {
        kind: "t",
        code: "EX-T03",
        name: "\u015Eanjan",
        own: ["silk"],
        dims: "w140",
        type: Be(
          "\u015Eanjan ipek",
          "Shot silk",
          "Soie changeante",
          "Seda tornasolada",
        ),
        mat: Be(
          "\u0130pek g\xF6r\xFCn\xFCml\xFC \u015Fanjan dokuma",
          "Silk-look shot weave",
          "Tissage changeant effet soie",
          "Tejido tornasolado efecto seda",
        ),
        desc: Be(
          "Atk\u0131 ve \xE7\xF6zg\xFCs\xFC farkl\u0131 renkte; bakt\u0131\u011F\u0131n\u0131z a\xE7\u0131ya g\xF6re renk de\u011Fi\u015Ftirir.",
          "Warp and weft in different colours, so it changes colour with the angle.",
          "Cha\xEEne et trame de couleurs diff\xE9rentes : la couleur change selon l\u2019angle.",
          "Urdimbre y trama de colores distintos: cambia de color seg\xFAn el \xE1ngulo.",
        ),
      },
      buta: {
        kind: "t",
        code: "EX-T04",
        name: "Buta",
        own: ["paisley"],
        dims: "w140",
        type: Be(
          "Buta desenli d\xF6\u015Femelik",
          "Paisley upholstery",
          "Tissu cachemire",
          "Tapicer\xEDa de cachemir",
        ),
        mat: Be(
          "Jakar dokuma",
          "Jacquard weave",
          "Tissage jacquard",
          "Tejido jacquard",
        ),
        desc: Be(
          "Geleneksel buta motifinin s\u0131cak tonlu yorumu.",
          "A warm-toned take on the traditional paisley motif.",
          "Une version chaleureuse du motif cachemire traditionnel.",
          "Una versi\xF3n c\xE1lida del motivo cachemir tradicional.",
        ),
      },
      cubuklu: {
        kind: "t",
        code: "EX-T05",
        name: "\xC7ubuklu",
        own: ["striped"],
        dims: "w140",
        type: Be(
          "\xC7ubuklu d\xF6\u015Femelik",
          "Striped upholstery",
          "Tissu ray\xE9",
          "Tapicer\xEDa de rayas",
        ),
        mat: Be(
          "Pamuklu g\xF6r\xFCn\xFCml\xFC dokuma",
          "Cotton-look weave",
          "Tissage effet coton",
          "Tejido efecto algod\xF3n",
        ),
        desc: Be(
          "Toprak tonlar\u0131nda ince \xE7ubuklu, sa\xE7akl\u0131 d\xF6\u015Femelik.",
          "Fine earth-tone stripes with a fringed edge.",
          "Fines rayures terre avec franges.",
          "Rayas finas en tonos tierra con flecos.",
        ),
      },
    };
  var ph = matchMedia("(prefers-reduced-motion: reduce)").matches,
    Lx = new no().setMeshoptDecoder(Vd),
    qd = {},
    vh = {},
    yh = new Set();
  function oo(i) {
    return (
      qd[i] ||
      (qd[i] = new Promise((e, t) =>
        Lx.load(
          `models/${i}.${window.EXPO_EXT || "glb"}`,
          e,
          (n) => {
            n.total && ((vh[i] = n.loaded / n.total), yh.forEach((s) => s(i)));
          },
          t,
        ),
      ))
    );
  }
  var mh = {};
  async function Mh(i) {
    if (mh[i]) return mh[i];
    if (Yt[i].proc) return (mh[i] = procFabric(Yt[i]));
    let e = Yt[i],
      n = await (await oo(e.from)).parser.getDependencies("material");
    return (mh[i] = n.find((s) => e.mat.test(s.name)));
  }
  var gh = {},
    Dx = (i) => Yt[i].from === "GlamVelvetSofa" || Yt[i].from === "SheenChair";
  async function Jd(i) {
    if (gh[i]) return gh[i];
    let e = (await Mh(i)).clone();
    return (
      (e.aoMap = null),
      Dx(i) &&
        ((e.map = null),
        (e.roughnessMap = null),
        e.color.set(Yt[i].hex),
        (e.roughness = 0.85)),
      (e.needsUpdate = !0),
      (gh[i] = e)
    );
  }
  var bh = {};
  async function Nx(i) {
    if (bh[i]) return bh[i];
    let e = (await Jd(i)).clone();
    e.side = rn;
    let t =
      Yt[i].from === "GlamVelvetSofa" || Yt[i].from === "SheenChair" ? 3 : 1;
    i === "damask" &&
      ((e.sheen = 0),
      (e.sheenColorMap = null),
      (e.metalness = 0),
      (e.metalnessMap = null),
      (e.specularColorMap = null));
    for (let n of [
      "map",
      "normalMap",
      "roughnessMap",
      "metalnessMap",
      "aoMap",
      "sheenColorMap",
      "sheenRoughnessMap",
      "specularColorMap",
      "specularIntensityMap",
    ])
      if (e[n]) {
        let s = e[n].clone();
        ((s.wrapS = s.wrapT = Cn),
          s.repeat.multiplyScalar(t),
          (s.needsUpdate = !0),
          (e[n] = s));
      }
    return (bh[i] = e);
  }
  var _h = {};
  async function Qd(i) {
    if (_h[i]) return _h[i];
    let e = await Mh(i),
      t = e.map && e.map.image,
      n = document.createElement("canvas");
    n.width = n.height = 96;
    let s = n.getContext("2d");
    if (
      ((s.fillStyle = "#" + e.color.getHexString(vt)),
      s.fillRect(0, 0, 96, 96),
      t)
    )
      try {
        s.globalCompositeOperation = "multiply";
        let r = Math.min(t.width, t.height) * (e.map.repeat.x > 2 ? 0.5 : 0.35);
        s.drawImage(t, 0, 0, r, r, 0, 0, 96, 96);
      } catch {}
    return (_h[i] = n.toDataURL("image/jpeg", 0.85));
  }
  function ao(i, e, t) {
    let n = Math.sign(i) || 1,
      s = Math.abs(i) - e;
    if (s <= 0) return [i, 0, 0];
    let r = (t * Math.PI) / 2;
    if (s < r) {
      let a = s / t;
      return [n * (e + t * Math.sin(a)), t * (1 - Math.cos(a)), s];
    }
    return [n * (e + t), t + (s - r), s];
  }
  var xh = null;
  function Ux() {
    if (xh) return xh;
    let i = 2.3,
      e = 0.7,
      t = 0.726,
      n = new Dn(i, i, 110, 110),
      s = n.attributes.position;
    for (let r = 0; r < s.count; r++) {
      let a = s.getX(r),
        o = -s.getY(r) + 0.1,
        [c, , l] = ao(a, e / 2, 0.03),
        [h, , u] = ao(o, e / 2, 0.03),
        d = ao(a, e / 2, 0.03)[1],
        p = ao(o, e / 2, 0.03)[1],
        g = t - Math.max(d, p);
      if (
        (l > 0 &&
          (c +=
            Math.sign(c) *
            (0.012 + 0.028 * (0.5 + 0.5 * Math.sin(o * 11 + 0.7))) *
            Math.min(1, l / 0.12)),
        u > 0 &&
          (h +=
            Math.sign(h) *
            (0.012 + 0.028 * (0.5 + 0.5 * Math.sin(a * 11))) *
            Math.min(1, u / 0.12)),
        g < 0.004)
      ) {
        let b = 0.004 - g;
        ((g = 0.004),
          u > l
            ? (h += Math.sign(h) * b * 0.9)
            : (c += Math.sign(c) * b * 0.9));
      }
      s.setXYZ(r, c, g, h);
    }
    return (n.computeVertexNormals(), (xh = n));
  }
  var jd = new pn({ color: 16184825, roughness: 0.85 });
  function Yd(i, e, t, n) {
    e.traverse((o) => {
      o.isMesh && ((o.castShadow = !0), (o.receiveShadow = !0));
    });
    let s = new Zt().setFromObject(e),
      r = s.getCenter(new T()),
      a = s.getSize(new T());
    return (
      (e.position.x -= r.x),
      (e.position.z -= r.z),
      (e.position.y -= s.min.y),
      Object.assign(i.userData, {
        w: a.x,
        h: a.y,
        d: a.z,
        r: a.length() / 2,
        setFabric: n,
        fabMeshes: t,
      }),
      i
    );
  }
  async function Ei(i) {
    let e = new Et(),
      t = new Et();
    if ((e.add(t), i === "cube")) {
      t.add(new Te(new In(0.7, 0.72, 0.7).translate(0, 0.36, 0), jd));
      let o = new Te(Ux(), jd);
      return (
        t.add(o),
        (t.rotation.y = -0.5),
        Yd(e, t, [o], async (c) => {
          o.material = await Nx(c);
        })
      );
    }
    if (tt[i] && tt[i].cat === "d") {
      let d = createDining(tt[i].set);
      t.add(d.root);
      let setF = async (fid) => {
          d.setFabric(fid && Yt[fid] ? await Jd(fid) : null);
        },
        fit = () => (t.position.set(0, 0, 0), Yd(e, t, d.fab, setF));
      fit();
      e.userData.opts = d.opts;
      e.userData.setOpts = (o) => {
        d.setOpts(o) && fit();
      };
      return e;
    }
    let n = i === "pouf" ? { model: "SpecularSilkPouf", fab: /silk/i } : tt[i],
      r = (await oo(n.model)).scene.clone(!0);
    t.add(r);
    let a = [];
    return (
      r.traverse((o) => {
        o.isMesh &&
          n.fab.test(o.material.name) &&
          ((o.userData.orig = o.material), a.push(o));
      }),
      Yd(e, t, a, async (o) => {
        if (o === "orig") {
          a.forEach((l) => {
            l.material = l.userData.orig;
          });
          return;
        }
        let c = Yt[o].from === n.model ? await Mh(o) : await Jd(o);
        a.forEach((l) => {
          l.material = c;
        });
      })
    );
  }
  function Cr(i, e, t) {
    let n = document.createElement("canvas");
    return ((n.width = i), (n.height = e), t(n.getContext("2d"), i, e), n);
  }
  function Pr(i, e = 1, t = 1) {
    let n = new Ps(i);
    return (
      (n.colorSpace = vt),
      (n.wrapS = n.wrapT = Cn),
      n.repeat.set(e, t),
      (n.anisotropy = 8),
      n
    );
  }
  var Kd = 9,
    rt = () => (Kd = (Kd * 16807) % 2147483647) / 2147483647,
    Nn = {},
    Ox = () =>
      Nn.p ||
      (Nn.p = Pr(
        Cr(1024, 1024, (i, e, t) => {
          let n = ["#e2c9a6", "#dcc19c", "#e7d0ae", "#d8bc95"];
          for (let s = 0; s < t; s += 64) {
            let r = -rt() * 300;
            for (; r < e; ) {
              let a = 260 + rt() * 240;
              ((i.fillStyle = n[(rt() * 4) | 0]), i.fillRect(r, s, a, 64));
              for (let o = 0; o < 7; o++) {
                ((i.strokeStyle = `rgba(120,85,50,${0.04 + rt() * 0.06})`),
                  (i.lineWidth = 1 + rt() * 2),
                  i.beginPath());
                let c = s + 6 + rt() * 52;
                (i.moveTo(r, c),
                  i.bezierCurveTo(
                    r + a * 0.3,
                    c + rt() * 6 - 3,
                    r + a * 0.7,
                    c + rt() * 6 - 3,
                    r + a,
                    c,
                  ),
                  i.stroke());
              }
              ((i.fillStyle = "rgba(110,80,50,.25)"),
                i.fillRect(r, s, 2, 64),
                (r += a));
            }
            ((i.fillStyle = "rgba(110,80,50,.22)"), i.fillRect(0, s, e, 2));
          }
        }),
        4,
        4,
      )),
    Fx = () =>
      Nn.m ||
      (Nn.m = Pr(
        Cr(1024, 1024, (i, e, t) => {
          ((i.fillStyle = "#f5f3f1"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 26; n++) {
            ((i.strokeStyle = `rgba(150,140,140,${0.06 + rt() * 0.12})`),
              (i.lineWidth = 0.6 + rt() * 2.2),
              i.beginPath());
            let s = rt() * e,
              r = 0;
            for (i.moveTo(s, r); r < t; )
              ((s += (rt() - 0.45) * 60),
                (r += 30 + rt() * 40),
                i.lineTo(s, r));
            i.stroke();
          }
          ((i.strokeStyle = "rgba(200,195,195,.5)"), (i.lineWidth = 2));
          for (let n = 0; n <= e; n += 256)
            (i.beginPath(),
              i.moveTo(n, 0),
              i.lineTo(n, t),
              i.stroke(),
              i.beginPath(),
              i.moveTo(0, n),
              i.lineTo(e, n),
              i.stroke());
        }),
        3,
        3,
      )),
    kx = () =>
      Nn.c ||
      (Nn.c = Pr(
        Cr(512, 512, (i, e, t) => {
          ((i.fillStyle = "#e9e9ec"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 4e3; n++)
            ((i.fillStyle = `rgba(90,90,100,${rt() * 0.05})`),
              i.beginPath(),
              i.arc(rt() * e, rt() * t, rt() * 3, 0, 6.3),
              i.fill());
        }),
        6,
        6,
      )),
    Bx = () =>
      Nn.pl ||
      (Nn.pl = Pr(
        Cr(512, 512, (i, e, t) => {
          ((i.fillStyle = "#fff"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 2200; n++)
            ((i.fillStyle = `rgba(120,110,100,${rt() * 0.035})`),
              i.beginPath(),
              i.arc(rt() * e, rt() * t, 1 + rt() * 5, 0, 6.3),
              i.fill());
        }),
        5,
        2,
      )),
    zx = () =>
      Nn.a ||
      (Nn.a = Pr(
        Cr(400, 500, (i) => {
          ((i.fillStyle = "#faf7f2"),
            i.fillRect(0, 0, 400, 500),
            (i.fillStyle = "#c9bdf0"),
            i.beginPath(),
            i.arc(230, 190, 95, 0, 6.3),
            i.fill(),
            (i.fillStyle = "#f2c6bd"),
            i.fillRect(70, 260, 170, 170),
            (i.fillStyle = "#b9d6bf"),
            i.beginPath(),
            i.moveTo(180, 440),
            i.lineTo(330, 440),
            i.lineTo(330, 300),
            i.closePath(),
            i.fill());
        }),
      )),
    Lt = (i, e = 0.9, t) => new pn({ color: i, roughness: e, map: t || null });
  function Nt(i, e, t, n, s, r, a = !0) {
    let o = new Te(new Dn(e, t), n);
    return (
      o.position.fromArray(s),
      o.rotation.set(...r),
      (o.receiveShadow = a),
      i.add(o),
      o
    );
  }
  function Tr(i, e, t, n, s = !0) {
    let r = new Te(new In(...e), t);
    return (
      r.position.fromArray(n),
      (r.castShadow = s),
      (r.receiveShadow = !0),
      i.add(r),
      r
    );
  }
  function Rr(i, e, t, n = 1) {
    let s = new Et(),
      r = new Te(new Hi(0.2, 0.16, 0.42, 40), Lt("#f3efe9", 0.7));
    ((r.position.y = 0.21), (r.castShadow = !0), s.add(r));
    let a = Lt("#9dbf9a", 0.65),
      o = new Va(1, 10, 6);
    o.scale(0.1, 0.014, 0.04);
    let c = new Rs(o, a, 110);
    c.castShadow = !0;
    let l = new mt();
    for (let u = 0; u < 110; u++) {
      let d = rt() * 6.3,
        p = rt() * 0.36,
        g = 0.6 + rt() * 0.9;
      (l.position.set(Math.cos(d) * p, g, Math.sin(d) * p),
        l.rotation.set(rt() - 0.5, rt() * 6.3, rt() - 0.5),
        l.scale.setScalar(0.8 + rt() * 0.6),
        l.updateMatrix(),
        c.setMatrixAt(u, l.matrix));
    }
    s.add(c);
    let h = new Te(new Hi(0.012, 0.016, 1.1, 6), Lt("#7b6a58"));
    ((h.position.y = 0.9),
      s.add(h),
      s.position.set(e, 0, t),
      s.scale.setScalar(n),
      i.add(s));
  }
  function Hx(i, e) {
    let t = new Is();
    return (
      t.moveTo(-i / 2, 0),
      t.lineTo(-i / 2, e - i / 2),
      t.absarc(0, e - i / 2, i / 2, Math.PI, 0, !0),
      t.lineTo(i / 2, 0),
      t.lineTo(-i / 2, 0),
      t
    );
  }
  function $d(i, e, t) {
    let n = new Is();
    return (
      n.moveTo(-i / 2 + t, -e / 2),
      n.lineTo(i / 2 - t, -e / 2),
      n.quadraticCurveTo(i / 2, -e / 2, i / 2, -e / 2 + t),
      n.lineTo(i / 2, e / 2 - t),
      n.quadraticCurveTo(i / 2, e / 2, i / 2 - t, e / 2),
      n.lineTo(-i / 2 + t, e / 2),
      n.quadraticCurveTo(-i / 2, e / 2, -i / 2, e / 2 - t),
      n.lineTo(-i / 2, -e / 2 + t),
      n.quadraticCurveTo(-i / 2, -e / 2, -i / 2 + t, -e / 2),
      n
    );
  }
  var ef = ["studio", "salon", "lobby", "office"];
  function Vx(i) {
    let e = new Et(),
      t = {
        bg: "#f5f2fb",
        az: null,
        lift: 0,
        key: [-3, 6, 4],
        ki: 3,
        hi: 1.1,
        env: 0.95,
        back: -2.6,
      };
    if (i === "studio") {
      let c = new Te(new Dn(60, 60), new Ga({ opacity: 0.16 }));
      ((c.rotation.x = -Math.PI / 2), (c.receiveShadow = !0), e.add(c));
      let l = new Te(new Hi(1.9, 1.95, 0.08, 96), Lt("#ebe4f8", 0.85));
      return (
        (l.position.y = 0.04),
        (l.receiveShadow = !0),
        e.add(l),
        (t.pod = l),
        (t.lift = 0.08),
        { g: e, ...t }
      );
    }
    let n = t.back,
      s = 10,
      r = 3.3,
      a = 8,
      o = (c) => Lt(c, 0.95, Bx());
    if (i === "salon") {
      ((t.bg = "#eef3ee"),
        Nt(
          e,
          s,
          a - n,
          Lt("#ffffff", 0.6, Ox()),
          [0, 0, (n + a) / 2],
          [-Math.PI / 2, 0, 0],
        ),
        Nt(e, s, r, o("#dfeadf"), [0, r / 2, n], [0, 0, 0]),
        Nt(
          e,
          a - n,
          r,
          o("#f5f4f0"),
          [-s / 2, r / 2, (n + a) / 2],
          [0, Math.PI / 2, 0],
        ),
        Nt(
          e,
          a - n,
          r,
          o("#f5f4f0"),
          [s / 2, r / 2, (n + a) / 2],
          [0, -Math.PI / 2, 0],
        ));
      let c = new Te(new Ls($d(3.4, 2.4, 0.3)), Lt("#f2d9d4", 1));
      ((c.rotation.x = -Math.PI / 2),
        c.position.set(0, 0.006, 0.3),
        (c.receiveShadow = !0),
        e.add(c));
      let l = new Et();
      (Tr(l, [0.9, 1.12, 0.04], Lt("#d9c3a2", 0.6), [0, 0, 0], !1),
        Nt(
          l,
          0.8,
          1.02,
          Lt("#ffffff", 0.9, zx()),
          [0, 0, 0.021],
          [0, 0, 0],
          !1,
        ),
        l.position.set(-2.4, 1.65, n + 0.03),
        e.add(l),
        Rr(e, 2.9, n + 0.6, 1.1),
        Rr(e, -3.9, n + 0.7, 0.9),
        Tr(e, [1.4, 0.5, 0.42], Lt("#f1ece4", 0.7), [-2.4, 0.25, n + 0.25]),
        (t.key = [3, 5, 4]),
        (t.ki = 2.8));
    } else if (i === "lobby") {
      t.bg = "#fbefec";
      let c = Lt("#ffffff", 0.22, Fx());
      (Nt(e, s, a - n, c, [0, 0, (n + a) / 2], [-Math.PI / 2, 0, 0]),
        Nt(e, s, r + 0.6, o("#f5e1dc"), [0, (r + 0.6) / 2, n], [0, 0, 0]),
        Nt(
          e,
          a - n,
          r + 0.6,
          o("#f8ece9"),
          [-s / 2, (r + 0.6) / 2, (n + a) / 2],
          [0, Math.PI / 2, 0],
        ),
        Nt(
          e,
          a - n,
          r + 0.6,
          o("#f8ece9"),
          [s / 2, (r + 0.6) / 2, (n + a) / 2],
          [0, -Math.PI / 2, 0],
        ));
      for (let h of [-3, 0, 3]) {
        let u = new Te(new Ls(Hx(1.9, 3), 40), Lt("#efcfc8", 1));
        (u.position.set(h, 0, n + 0.005), (u.receiveShadow = !0), e.add(u));
      }
      for (let h of [-1.5, 1.5]) {
        let u = new Te(new Hi(0.16, 0.16, r + 0.6, 40), Lt("#fbf8f6", 0.5));
        (u.position.set(h * 1, (r + 0.6) / 2, n + 0.25),
          (u.castShadow = !0),
          (u.receiveShadow = !0),
          e.add(u));
      }
      let l = new Te(new za(1.9, 80), Lt("#e7e0f6", 1));
      ((l.rotation.x = -Math.PI / 2),
        l.position.set(0, 0.006, 0.3),
        (l.receiveShadow = !0),
        e.add(l),
        Rr(e, -4.1, n + 0.7, 1.25),
        Rr(e, 4.1, n + 0.7, 1.25),
        (t.key = [-2.5, 6, 3]),
        (t.ki = 2.6),
        (t.env = 0.9));
    } else {
      ((t.bg = "#edf2f8"),
        Nt(
          e,
          s,
          a - n,
          Lt("#ffffff", 0.75, kx()),
          [0, 0, (n + a) / 2],
          [-Math.PI / 2, 0, 0],
        ));
      let c = o("#fbfbfc");
      (Nt(e, 2.2, r, c, [-3.9, r / 2, n], [0, 0, 0]),
        Nt(e, 2.2, r, c, [3.9, r / 2, n], [0, 0, 0]),
        Nt(e, 5.6, 0.5, c, [0, 0.25, n], [0, 0, 0]),
        Nt(e, 5.6, 0.5, c, [0, r - 0.25, n], [0, 0, 0]),
        Nt(
          e,
          5.6,
          r - 1,
          new It({ color: "#e6eff9" }),
          [0, r / 2, n - 0.3],
          [0, 0, 0],
          !1,
        ));
      let l = Lt("#f2f2f4", 0.5);
      for (let u = 0; u <= 4; u++)
        Tr(e, [0.06, r - 1, 0.08], l, [-2.8 + u * 1.4, r / 2, n], !1);
      for (let u of [0.5, r / 2, r - 0.5])
        Tr(e, [5.6, 0.06, 0.08], l, [0, u, n], !1);
      (Nt(
        e,
        a - n,
        r,
        o("#e6ecf3"),
        [-s / 2, r / 2, (n + a) / 2],
        [0, Math.PI / 2, 0],
      ),
        Nt(
          e,
          a - n,
          r,
          o("#e6ecf3"),
          [s / 2, r / 2, (n + a) / 2],
          [0, -Math.PI / 2, 0],
        ),
        Tr(e, [1.8, 0.62, 0.45], Lt("#dccbb2", 0.6), [-3.6, 0.31, n + 0.6]),
        Rr(e, 3.8, n + 0.7, 1.15));
      let h = new Te(new Ls($d(3.2, 2.2, 0.08)), Lt("#d9e6f3", 1));
      ((h.rotation.x = -Math.PI / 2),
        h.position.set(0, 0.006, 0.3),
        (h.receiveShadow = !0),
        e.add(h),
        (t.key = [2, 5.5, 2]),
        (t.ki = 2.6),
        (t.env = 0.9));
    }
    return ((t.az = [-0.85, 0.85]), (t.lift = 0.008), { g: e, ...t });
  }
  var tf = [],
    qi = class {
      constructor(e = {}) {
        ((this.o = e), (this.anims = []), (this.vis = !0));
        let t = (this.R = new Ts({
          antialias: !0,
          alpha: !!e.transparent,
          preserveDrawingBuffer: !1,
        }));
        (t.setPixelRatio(Math.min(devicePixelRatio || 1, e.offscreen ? 1 : 2)),
          (t.toneMapping = Sr),
          (t.shadowMap.enabled = !0),
          (t.shadowMap.type = yl));
        let n = (this.S = new bi());
        ((n.environment = new gi(t).fromScene(new Bs(), 0.04).texture),
          (this.cam = new yt(32, 1, 0.05, 80)),
          (this.hemi = new Ns(16777215, 14275556, 0.9)),
          n.add(this.hemi));
        let s = (this.key = new yi(16775923, 2.2));
        if (
          ((s.castShadow = !0),
          s.shadow.mapSize.set(2048, 2048),
          Object.assign(s.shadow.camera, {
            left: -4,
            right: 4,
            top: 4,
            bottom: -4,
            near: 0.5,
            far: 25,
          }),
          (s.shadow.bias = -3e-4),
          (s.shadow.normalBias = 0.02),
          (s.shadow.radius = 4),
          n.add(s),
          (this.holder = new Et()),
          n.add(this.holder),
          (this.envs = {}),
          (this.envName = null),
          !e.offscreen)
        ) {
          let r = (this.ctl = new ro(this.cam, t.domElement));
          (Object.assign(r, {
            enableDamping: !0,
            dampingFactor: 0.08,
            enablePan: !1,
            rotateSpeed: 0.8,
            zoomSpeed: 0.7,
            minPolarAngle: Math.PI * 0.18,
            maxPolarAngle: Math.PI * 0.48,
          }),
            (r.autoRotate = !!e.auto),
            (r.autoRotateSpeed = 0.7),
            r.addEventListener("start", () => {
              ((r.autoRotate = !1), (this.fly = null));
            }),
            (this.ro = new ResizeObserver(() => this.resize())),
            (this.io = new IntersectionObserver((a) => {
              this.vis = a[0].isIntersecting;
            })),
            (t.domElement.className = "gl"));
        }
        tf.push(this);
      }
      mount(e) {
        this.el !== e &&
          ((this.el = e),
          e.prepend(this.R.domElement),
          this.ro.disconnect(),
          this.ro.observe(e),
          this.io.disconnect(),
          this.io.observe(e),
          this.resize());
      }
      resize() {
        if (!this.el) return;
        let e = this.el.clientWidth || 1,
          t = this.el.clientHeight || 1;
        (this.R.setSize(e, t, !1),
          (this.cam.aspect = e / t),
          this.cam.updateProjectionMatrix());
      }
      setEnv(e, t) {
        if (this.envName === e) return;
        ((this.envName = e), this.env && this.S.remove(this.env.g));
        let n = (this.env = this.envs[e] || (this.envs[e] = Vx(e)));
        (this.S.add(n.g),
          this.o.transparent || (this.S.background = new Ee(n.bg)),
          (this.S.environmentIntensity = n.env),
          (this.hemi.intensity = n.hi),
          (this.key.intensity = n.ki),
          this.key.position.fromArray(n.key),
          this.ctl &&
            (n.az
              ? ((this.ctl.minAzimuthAngle = n.az[0]),
                (this.ctl.maxAzimuthAngle = n.az[1]))
              : ((this.ctl.minAzimuthAngle = -1 / 0),
                (this.ctl.maxAzimuthAngle = 1 / 0))),
          this.obj && ((this.obj.position.y = n.lift), this.frame()),
          t && n.pod && !ph
            ? (n.pod.scale.set(0.01, 1, 0.01),
              this.anim(0.9, (s) => {
                let r = 1 - Math.pow(1 - s, 3);
                n.pod.scale.set(r, 1, r);
              }))
            : n.pod && n.pod.scale.set(1, 1, 1));
      }
      anim(e, t, n) {
        this.anims.push({ t: 0, dur: ph ? 0.001 : e, fn: t, done: n });
      }
      show(e, t, n) {
        let s = this.obj;
        if (((this.obj = e), n)) {
          (s && s !== e && this.holder.remove(s),
            e.position.set(0, this.env ? this.env.lift : 0, 0),
            (e.rotation.y = 0),
            e.scale.setScalar(1),
            this.holder.add(e),
            this.frame(!1, !0));
          return;
        }
        (s &&
          s !== e &&
          this.anim(
            0.25,
            (a) => s.scale.setScalar(1 - 0.25 * a),
            () => {
              (this.holder.remove(s), s.scale.setScalar(1));
            },
          ),
          e.position.set(0, this.env ? this.env.lift : 0, 0),
          (e.rotation.y = 0),
          this.holder.add(e));
        let r = e.position.y;
        (e.scale.setScalar(0.86),
          (e.position.y = r + 0.6),
          (e.rotation.y = -1.1),
          (e.visible = !0),
          this.anim(t ? 1.4 : 1, (a) => {
            let o = 1 + 2.2 * Math.pow(a - 1, 3) + 1.2 * Math.pow(a - 1, 2);
            ((e.position.y = r + 0.6 * (1 - Math.min(1, a * 1.25)) ** 2),
              e.scale.setScalar(0.86 + 0.14 * o),
              (e.rotation.y = -1.1 * (1 - a) ** 3));
          }),
          this.frame(t));
      }
      pulse() {
        let e = this.obj;
        e &&
          this.anim(0.45, (t) =>
            e.scale.setScalar(1 + Math.sin(t * Math.PI) * 0.03),
          );
      }
      frame(e, t) {
        let n = this.obj;
        if (!n) return;
        let s = n.userData,
          r = this.env ? this.env.lift : 0,
          a = qt.degToRad(this.cam.fov),
          o = Math.atan(Math.tan(a / 2) * this.cam.aspect),
          c =
            Math.max(
              (s.r / Math.sin(a / 2)) * 0.9,
              (s.w * 0.62) / Math.tan(o) + s.d,
            ) *
            (this.o.far || 1) *
            (this.env && this.env.az ? 1.55 : 1),
          l = new T(0, r + s.h * 0.42, 0),
          h = new T(0.5, 0.36, 1).normalize(),
          u = l.clone().addScaledVector(h, c);
        ((this.home = { pos: u, tgt: l, dist: c }),
          this.ctl &&
            ((this.ctl.minDistance = Math.max(0.5, c * 0.35)),
            (this.ctl.maxDistance =
              c * (this.env && this.env.az ? 1.15 : 1.8))));
        let d = e ? l.clone().add(new T(-c * 0.9, c * 0.55, c * 1.4)) : null;
        if (!this.ctl || t) {
          (this.cam.position.copy(u),
            this.cam.lookAt(l),
            this.ctl && (this.ctl.target.copy(l), (this.fly = null)));
          return;
        }
        this.flyTo(u, l, d, e ? 1.8 : 1);
      }
      flyTo(e, t, n, s = 1) {
        let r = n || this.cam.position.clone(),
          a = this.ctl.target.clone();
        (n && this.cam.position.copy(n),
          (this.fly = {
            p0: r,
            c0: a,
            p1: e,
            c1: t,
            t: 0,
            dur: ph ? 0.01 : s,
          }));
      }
      zoom(e) {
        let t = this.ctl,
          n = this.cam.position.clone().sub(t.target),
          s = qt.clamp(n.length() * e, t.minDistance, t.maxDistance);
        this.flyTo(
          t.target.clone().add(n.setLength(s)),
          t.target.clone(),
          null,
          0.5,
        );
      }
      reset() {
        this.home && this.flyTo(this.home.pos, this.home.tgt, null, 0.9);
      }
      tick(e) {
        for (let t of this.anims)
          ((t.t = Math.min(1, t.t + e / t.dur)),
            t.fn(t.t),
            t.t >= 1 && t.done && t.done());
        if (((this.anims = this.anims.filter((t) => t.t < 1)), this.fly)) {
          let t = this.fly;
          t.t = Math.min(1, t.t + e / t.dur);
          let n = 1 - Math.pow(1 - t.t, 3);
          (this.cam.position.lerpVectors(t.p0, t.p1, n),
            this.ctl.target.lerpVectors(t.c0, t.c1, n),
            t.t >= 1 && (this.fly = null));
        }
        (this.extraRot !== void 0 &&
          this.obj &&
          (this.holder.rotation.y +=
            (this.extraRot - this.holder.rotation.y) * 0.08),
          this.ctl.update(),
          this.R.render(this.S, this.cam));
      }
      snap(e, t = 560, n = 420) {
        (this.R.setSize(t, n, !1),
          (this.cam.aspect = t / n),
          this.cam.updateProjectionMatrix(),
          this.holder.add(e),
          e.position.set(0, this.env ? this.env.lift : 0, 0),
          (this.obj = e),
          this.frame(),
          this.R.render(this.S, this.cam));
        let s = this.R.domElement.toDataURL("image/png");
        return (this.holder.remove(e), (this.obj = null), s);
      }
    },
    Zd = performance.now();
  function nf(i) {
    let e = Math.min(0.05, (i - Zd) / 1e3);
    if (((Zd = i), !document.hidden))
      for (let t of tf)
        t.ctl &&
          t.el &&
          t.vis &&
          t.el.isConnected &&
          t.el.offsetParent !== null &&
          t.tick(e);
    requestAnimationFrame(nf);
  }
  requestAnimationFrame(nf);
  var Gx = matchMedia("(prefers-reduced-motion: reduce)").matches,
    Ai = { x: 4.2, z0: -2.2, z1: 3.2 },
    co = class extends qi {
      constructor() {
        (super({}),
          (this.items = []),
          (this.sel = null),
          (this.onChange = () => {}),
          (this.onSelect = () => {}),
          (this.cam.fov = 40),
          this.cam.updateProjectionMatrix());
        let e = (this.ring = new Te(
          new Ha(0.92, 1, 64),
          new It({
            color: 7035858,
            transparent: !0,
            opacity: 0.85,
            depthWrite: !1,
          }),
        ));
        ((e.rotation.x = -Math.PI / 2),
          (e.visible = !1),
          this.S.add(e),
          (this.ray = new Ka()),
          (this.v2 = new ie()),
          (this.floor = new sn(new T(0, 1, 0), 0)),
          (this.home = { pos: new T(0, 2.75, 6.1), tgt: new T(0, 0.45, -0.4) }),
          this.cam.position.copy(this.home.pos),
          this.ctl.target.copy(this.home.tgt),
          (this.ctl.autoRotate = !1));
        let t = this.R.domElement,
          n = null,
          s = null;
        (t.addEventListener("pointerdown", (a) => {
          n = { x: a.clientX, y: a.clientY };
          let o = this.pick(a.clientX, a.clientY);
          if (o) {
            this.select(o);
            let c = this.floorAt(a.clientX, a.clientY);
            ((s = {
              o,
              dx: c ? o.position.x - c.x : 0,
              dz: c ? o.position.z - c.z : 0,
              moved: !1,
            }),
              (this.ctl.enabled = !1),
              t.setPointerCapture(a.pointerId));
          }
        }),
          t.addEventListener("pointermove", (a) => {
            if (s) {
              let o = this.floorAt(a.clientX, a.clientY);
              if (!o) return;
              ((s.moved = !0),
                (s.o.position.x = qt.clamp(o.x + s.dx, -Ai.x, Ai.x)),
                (s.o.position.z = qt.clamp(o.z + s.dz, Ai.z0, Ai.z1)));
              return;
            }
            t.style.cursor = this.pick(a.clientX, a.clientY) ? "move" : "grab";
          }));
        let r = (a) => {
          if (s) {
            ((this.ctl.enabled = !0),
              s.moved && this.onChange("move"),
              (s = null),
              (n = null));
            return;
          }
          (n &&
            Math.hypot(a.clientX - n.x, a.clientY - n.y) < 5 &&
            !this.pick(a.clientX, a.clientY) &&
            this.select(null),
            (n = null));
        };
        (t.addEventListener("pointerup", r),
          t.addEventListener("pointercancel", r));
      }
      frame() {}
      ndc(e, t) {
        let n = this.R.domElement.getBoundingClientRect();
        (this.v2.set(
          ((e - n.left) / n.width) * 2 - 1,
          -((t - n.top) / n.height) * 2 + 1,
        ),
          this.ray.setFromCamera(this.v2, this.cam));
      }
      pick(e, t) {
        this.ndc(e, t);
        let n = this.ray.intersectObjects(this.items, !0)[0];
        if (!n) return null;
        let s = n.object;
        for (; s && !this.items.includes(s); ) s = s.parent;
        return s;
      }
      floorAt(e, t) {
        this.ndc(e, t);
        let n = new T();
        return this.ray.ray.intersectPlane(this.floor, n) ? n : null;
      }
      inside(e, t) {
        let n = this.R.domElement.getBoundingClientRect();
        return e >= n.left && e <= n.right && t >= n.top && t <= n.bottom;
      }
      freeSpot() {
        let e = [
            [0, -1.2],
            [-2.2, 0.4],
            [2.2, 0.4],
            [0, 1.4],
            [-2.6, -1.4],
            [2.6, -1.4],
            [-1.2, 2.2],
            [1.2, 2.2],
          ],
          t = e[0],
          n = -1;
        for (let s of e) {
          let r = Math.min(
            ...this.items.map((a) =>
              Math.hypot(a.position.x - s[0], a.position.z - s[1]),
            ),
            99,
          );
          r > n && ((n = r), (t = s));
        }
        return t;
      }
      async add(e, t, n, s = !0) {
        let r = await Ei(e.key);
        (await r.userData.setFabric(e.fid),
          Object.assign(r.userData, { key: e.key, pid: e.pid, fid: e.fid }));
        let a = this.env ? this.env.lift : 0;
        return (
          r.position.set(
            qt.clamp(t, -Ai.x, Ai.x),
            a,
            qt.clamp(n, Ai.z0, Ai.z1),
          ),
          (r.rotation.y = e.r || 0),
          this.holder.add(r),
          this.items.push(r),
          s &&
            !Gx &&
            (r.scale.setScalar(0.7),
            this.anim(
              0.8,
              (o) => {
                let c = 1 - Math.pow(1 - o, 3);
                ((r.position.y =
                  a + (1 - c) * 1.4 + Math.sin(o * Math.PI) * 0.05),
                  r.scale.setScalar(
                    0.7 + 0.3 * (1 + 0.12 * Math.sin(o * Math.PI)),
                  ));
              },
              () => {
                ((r.position.y = a), r.scale.setScalar(1));
              },
            )),
          r
        );
      }
      remove(e) {
        e &&
          (this.sel === e && this.select(null),
          (this.items = this.items.filter((t) => t !== e)),
          this.anim(
            0.25,
            (t) => e.scale.setScalar(1 - t),
            () => this.holder.remove(e),
          ),
          this.onChange("remove"));
      }
      clear() {
        ([...this.items].forEach((e) => this.holder.remove(e)),
          (this.items = []),
          this.select(null));
      }
      rotateSel(e) {
        let t = this.sel;
        if (!t) return;
        let n = t.rotation.y,
          s = n + (e * Math.PI) / 4;
        this.anim(
          0.35,
          (r) => {
            t.rotation.y = n + (s - n) * (1 - Math.pow(1 - r, 3));
          },
          () => this.onChange("rotate"),
        );
      }
      async fabricSel(e) {
        let t = this.sel;
        t &&
          (await t.userData.setFabric(e),
          (t.userData.fid = e),
          this.anim(0.4, (n) =>
            t.scale.setScalar(1 + Math.sin(n * Math.PI) * 0.04),
          ),
          this.onChange("fabric"));
      }
      select(e) {
        ((this.sel = e), (this.ring.visible = !!e), this.onSelect(e));
      }
      setEnv(e, t) {
        super.setEnv(e, t);
        let n = this.env.lift;
        (this.items.forEach((s) => {
          s.position.y = n;
        }),
          (this.ctl.minPolarAngle = Math.PI * 0.2),
          (this.ctl.maxPolarAngle = Math.PI * 0.45),
          (this.ctl.minDistance = 3.2),
          (this.ctl.maxDistance = 9.2),
          (this.ctl.minAzimuthAngle = -0.75),
          (this.ctl.maxAzimuthAngle = 0.75));
      }
      state() {
        return this.items.map((e) => ({
          key: e.userData.key,
          pid: e.userData.pid,
          fid: e.userData.fid,
          x: +e.position.x.toFixed(2),
          z: +e.position.z.toFixed(2),
          r: +e.rotation.y.toFixed(3),
        }));
      }
      tick(e) {
        if (this.sel) {
          let t = this.sel.userData;
          this.ring.position.set(
            this.sel.position.x,
            (this.env ? this.env.lift : 0) + 0.012,
            this.sel.position.z,
          );
          let n = Math.max(t.w, t.d) * 0.62;
          this.ring.scale.setScalar(
            n * (1 + Math.sin(performance.now() / 300) * 0.02),
          );
        }
        super.tick(e);
      }
      shot(e = 960, t = 540) {
        let n = this.ring.visible;
        this.ring.visible = !1;
        let s = this.R.getSize(new ie()),
          r = this.R.getPixelRatio();
        (this.R.setPixelRatio(1),
          this.R.setSize(e, t, !1),
          (this.cam.aspect = e / t),
          this.cam.updateProjectionMatrix(),
          this.R.render(this.S, this.cam));
        let a = "";
        try {
          a = this.R.domElement.toDataURL("image/jpeg", 0.8);
        } catch {}
        return (
          this.R.setPixelRatio(r),
          this.R.setSize(s.x, s.y, !1),
          (this.cam.aspect = s.x / s.y),
          this.cam.updateProjectionMatrix(),
          (this.ring.visible = n),
          this.R.render(this.S, this.cam),
          a
        );
      }
    };
  var sf = matchMedia("(prefers-reduced-motion: reduce)").matches,
    lo = class {
      constructor() {
        let e = (this.canvas = document.createElement("canvas"));
        ((e.className = "slots"), document.body.appendChild(e));
        let t = (this.R = new Ts({ canvas: e, antialias: !0, alpha: !0 }));
        (t.setPixelRatio(Math.min(devicePixelRatio || 1, 2)),
          (t.toneMapping = Sr),
          (t.autoClear = !1),
          t.setClearColor(0, 0));
        let n = (this.S = new bi());
        ((n.environment = new gi(t).fromScene(new Bs(), 0.04).texture),
          (n.environmentIntensity = 0.6),
          n.add(new Ns(16777215, 14472936, 0.75)));
        let s = new yi(16775923, 2.1);
        (s.position.set(-3, 6, 5), n.add(s));
        let r = document.createElement("canvas");
        r.width = r.height = 128;
        let a = r.getContext("2d"),
          o = a.createRadialGradient(64, 64, 4, 64, 64, 62);
        (o.addColorStop(0, "rgba(40,30,70,.26)"),
          o.addColorStop(1, "rgba(40,30,70,0)"),
          (a.fillStyle = o),
          a.fillRect(0, 0, 128, 128),
          (this.blobTex = new Ps(r)),
          (this.list = []),
          (this.n = 0),
          (this.fly = null),
          (this.ptr = { x: 0, y: 0 }),
          addEventListener(
            "pointermove",
            (u) => {
              ((this.ptr.x = u.clientX), (this.ptr.y = u.clientY));
            },
            { passive: !0 },
          ));
        let c = () => {
          this.R.setSize(innerWidth, innerHeight, !1);
        };
        (addEventListener("resize", c), c());
        let l = performance.now(),
          h = (u) => {
            let d = Math.min(0.05, (u - l) / 1e3);
            ((l = u),
              document.hidden || this.render(d, u / 1e3),
              requestAnimationFrame(h));
          };
        requestAnimationFrame(h);
      }
      scan(e) {
        ((this.list = this.list.filter((t) =>
          t.el.isConnected ? !0 : (t.flying || this.S.remove(t.root), !1),
        )),
          e.querySelectorAll("[data-slot]").forEach((t) => {
            if (this.list.some((r) => r.el === t)) return;
            let n = {
              el: t,
              key: t.dataset.slot,
              fid: t.dataset.fid,
              root: new Et(),
              obj: null,
              hover: 0,
              hx: 0,
              spin: 0,
              a: 0,
              seed: Math.random() * 6,
            };
            ((n.root.position.x = (this.n++ % 40) * 40 + 40),
              this.S.add(n.root));
            let s = new Te(
              new Dn(1, 1),
              new It({ map: this.blobTex, transparent: !0, depthWrite: !1 }),
            );
            ((s.rotation.x = -Math.PI / 2),
              (s.position.y = 0.002),
              n.root.add(s),
              (n.blob = s),
              (n.cam = new yt(30, 1, 0.05, 60)),
              Ei(n.key).then(async (r) => {
                (await r.userData.setFabric(n.fid), (n.obj = r), n.root.add(r));
                let a = r.userData;
                s.scale.set(a.w * 1.25, a.d * 1.5, 1);
              }),
              t.addEventListener("pointerenter", () => {
                n.over = !0;
              }),
              t.addEventListener("pointerleave", () => {
                n.over = !1;
              }),
              this.list.push(n));
          }));
      }
      slotOf(e) {
        return this.list.find(
          (t) => t.el === e || t.el.contains(e) || e.contains(t.el),
        );
      }
      async setFabric(e, t) {
        let n = this.list.find((s) => s.el === e);
        !n ||
          !n.obj ||
          ((n.fid = t), await n.obj.userData.setFabric(t), (n.pulse = 0));
      }
      frameCam(e, t, n, s = 1) {
        let r = t.userData,
          a = qt.degToRad(e.fov),
          o = Math.atan(Math.tan(a / 2) * n),
          c =
            Math.max(
              (r.r / Math.sin(a / 2)) * 0.82,
              (r.w * 0.6) / Math.tan(o) + r.d * 0.8,
            ) * s,
          l = new T(0, r.h * 0.45, 0),
          h = new T(0.5, 0.36, 1).normalize();
        return { pos: l.clone().addScaledVector(h, c), tgt: l };
      }
      flyFrom(e, t, n) {
        let s = this.list.find((r) => r.el === e || r.el.contains(e));
        if (!s || !s.obj || sf) {
          n && n();
          return;
        }
        ((this.fly = {
          s,
          a: s.el.getBoundingClientRect(),
          toEl: t,
          t: 0,
          done: n,
        }),
          (s.flying = !0));
      }
      render(e, t) {
        let n = this.R,
          s = innerHeight;
        (n.setScissorTest(!1), n.clear(), n.setScissorTest(!0));
        let r = (a, o) => {
          if (o.bottom < 0 || o.top > s || o.width < 2 || !a.obj) return;
          let c = o.width,
            l = o.height,
            h = s - o.bottom;
          (n.setViewport(o.left, h, c, l),
            n.setScissor(o.left, h, c, l),
            (a.cam.aspect = c / l));
          let u = this.frameCam(
            a.cam,
            a.obj,
            c / l,
            a.el.dataset.zoom ? +a.el.dataset.zoom : 1,
          );
          (a.cam.position.copy(u.pos).add(a.root.position),
            a.cam.lookAt(u.tgt.clone().add(a.root.position)),
            a.cam.updateProjectionMatrix(),
            n.render(this.S, a.cam));
        };
        for (let a of this.list) {
          if (!a.obj) continue;
          let o = a.el.getBoundingClientRect(),
            c = o.bottom > 0 && o.top < s;
          a.hover += ((a.over ? 1 : 0) - a.hover) * Math.min(1, e * 6);
          let l = a.over
            ? qt.clamp(
                (this.ptr.x - (o.left + o.width / 2)) / (o.width / 2),
                -1,
                1,
              )
            : 0;
          ((a.hx += (l - a.hx) * Math.min(1, e * 5)),
            !sf && c && (a.a += e * 0.25 * (1 - a.hover)),
            (a.obj.rotation.y =
              -0.15 + Math.sin(a.a + a.seed) * 0.35 + a.hx * 0.7),
            (a.obj.position.y =
              a.hover * 0.06 * a.obj.userData.h +
              Math.sin(t * 1.6 + a.seed) * 0.006 * a.obj.userData.h),
            a.pulse !== void 0 &&
              ((a.pulse = Math.min(1, a.pulse + e * 2.5)),
              a.obj.scale.setScalar(1 + Math.sin(a.pulse * Math.PI) * 0.05),
              a.pulse >= 1 && (a.pulse = void 0)),
            !(this.fly && this.fly.s === a) && r(a, o));
        }
        if (this.fly) {
          let a = this.fly;
          a.t = Math.min(1, a.t + e / 0.9);
          let o = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2,
            c = typeof a.toEl == "function" ? a.toEl() : a.toEl,
            l = c && c.isConnected ? c.getBoundingClientRect() : a.a,
            h = {
              left: a.a.left + (l.left - a.a.left) * o,
              top: a.a.top + (l.top - a.a.top) * o,
              width: a.a.width + (l.width - a.a.width) * o,
              height: a.a.height + (l.height - a.a.height) * o,
            };
          if (
            ((h.bottom = h.top + h.height),
            (h.right = h.left + h.width),
            (a.s.obj.rotation.y = a.s.obj.rotation.y * (1 - o)),
            r(a.s, h),
            a.t >= 1)
          ) {
            let u = a.done;
            ((a.s.flying = !1),
              a.s.el.isConnected || this.S.remove(a.s.root),
              (this.fly = null),
              u && u());
          }
        }
      }
    };
  var je = (i, e = document) => e.querySelector(i),
    Gt = (i, e = document) => [...e.querySelectorAll(i)],
    Z = (i) =>
      String(i).replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    Un = {
      get(i, e) {
        try {
          let t = localStorage.getItem(i);
          return t ? JSON.parse(t) : e;
        } catch {
          return e;
        }
      },
      set(i, e) {
        try {
          localStorage.setItem(i, JSON.stringify(e));
        } catch {}
      },
    },
    ji = Un.get("expo-lang", "");
  if (!Fr.includes(ji)) {
    let i = (navigator.language || "tr").slice(0, 2);
    ji = Fr.includes(i) ? i : "tr";
  }
  var hf = () => Fr.indexOf(ji),
    ne = (i) => (bo[i] ? bo[i][hf()] : i),
    bn = (i) => i[hf()],
    Wx = (i) => (i.dims === "w140" ? ne("w140") : i.dims),
    Ti = (i) => (i === "orig" ? ne("p.orig") : bn(Yt[i].name)),
    Dr = (i) => Object.keys(tt).filter((e) => tt[e].kind === i),
    Dl = (c) =>
      Object.keys(tt).filter((k) =>
        c === "d" ? tt[k].cat === "d" : tt[k].kind === c && !tt[k].cat,
      ),
    seatTxt = (n) => n + " " + ne("seats"),
    dimTxt = (n) =>
      `${ne("d.table")} ${DS[n][0]} × ${DS[n][1]} × 76 cm · ${n} ${ne("d.chairs")}`,
    okTxt = (k) => {
      if (!k) return "";
      let [a, b, c] = k.split("|");
      return `, ${bn(DT[a].n)}, ${bn(DM[b].n)}, ${seatTxt(+c)}`;
    },
    Ht = Un.get("expo-list3", []),
    zs = {},
    fo = {},
    ii = new qi({ far: 1.05 }),
    wh = new qi({ offscreen: !0, transparent: !0 });
  wh.setEnv("studio");
  var rf = {};
  async function Xx(i, e) {
    let t = i + ":" + e;
    return rf[t] || (rf[t] = Ei(e));
  }
  var qx = [...Dr("f"), "pouf", ...Dr("t")];
  async function jx() {
    for (let i of qx)
      try {
        let e = i === "pouf" ? { kind: "x", own: ["silk"] } : tt[i],
          t = await Ei(e.kind === "f" ? i : e.kind === "x" ? "pouf" : "cube");
        (await t.userData.setFabric(e.orig ? "orig" : e.own[0]),
          (zs[i] = wh.snap(t)),
          Gt(`img[data-thumb="${i}"]`).forEach((n) => {
            ((n.src = zs[i]), n.closest(".ph")?.classList.add("ok"));
          }));
      } catch (e) {
        console.error(e);
      }
    for (let i of ["damask", "paisley", "striped"])
      try {
        ((fo[i] = await Qd(i)),
          Gt(`[data-sw="${i}"]`).forEach((e) => {
            e.style.backgroundImage = `url(${fo[i]})`;
          }));
      } catch {}
  }
  var Yx = (i) =>
      `<div class="chips" role="group" aria-label="${Z(ne("p.env"))}">${ef.map((e) => `<button data-env="${e}" class="${e === i ? "on" : ""}">${Z(ne("env." + e))}</button>`).join("")}</div>`,
    Kx = (i) => {
      let e = tt[i],
        t = (e.kind === "f" ? "#urun-" : "#kumas-") + i,
        n = e.own.length;
      return `<a class="card" href="${t}"><div class="ph ${zs[i] ? "ok" : ""} ${e.kind}"><img data-thumb="${i}" src="${zs[i] || ""}" alt="${Z(e.name)}"><span class="ld">${Z(ne("v.loading"))}</span></div>
    <div class="ct"><div><b>${Z(e.name)}</b><span>${Z(bn(e.type))}</span></div>
    <div class="dots">${e.own
      .slice(0, 5)
      .map((s) => `<i style="background:${Yt[s].hex}"></i>`)
      .join(
        "",
      )}${n > 1 ? `<small>${n} ${Z(ne("card.colors"))}</small>` : ""}</div></div></a>`;
    },
    Ir = (i, e) =>
      `<button class="swb${e ? " on" : ""}" data-f="${i}" data-sw="${i}" style="background-color:${i === "orig" ? "#e9e2d6" : Yt[i].hex};${fo[i] ? `background-image:url(${fo[i]})` : ""}" title="${Z(Ti(i))}" aria-label="${Z(Ti(i))}"></button>`,
    uf = (i = "") => `<form id="form" class="form" novalidate>
  <label><span>${Z(ne("q.name"))}</span><input id="fName" autocomplete="name" required></label>
  <label><span>${Z(ne("q.company"))}</span><input id="fCo" autocomplete="organization"></label>
  <label><span>${Z(ne("q.email"))}</span><input id="fMail" type="email" autocomplete="email" required></label>
  <label><span>${Z(ne("q.country"))}</span><input id="fCountry" autocomplete="country-name"></label>
  <label class="full"><span>${Z(ne("q.msg"))}</span><textarea id="fMsg">${Z(i)}</textarea></label>
  <label class="full chk"><input type="checkbox" id="fOk"><span>${Z(ne("q.consent"))}</span></label>
  <input class="hp" id="fHp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="full"><button class="btn dark" type="submit">${Z(ne("q.send"))}</button></div><p class="msg full" id="fOut" role="status"></p></form>`,
    wi = je("#view"),
    Th = new lo(),
    df = {
      travertino: "#f4ede4",
      kafes: "#f8ece8",
      nero: "#ece9e7",
      lina: "#eef1e8",
      gece: "#e9e9f0",
      lune: "#efe9fb",
      orbit: "#fdebe2",
      saray: "#e6eefa",
      atlas: "#e7f2e8",
      velour: "#f8e6ec",
      damask: "#ece8f8",
      sanjan: "#fbe8ee",
      buta: "#fbf1df",
      cubuklu: "#eff1e5",
    },
    ff = (i) => (tt[i].kind === "f" ? i : "cube"),
    Rh = (i) => (tt[i].orig ? "orig" : tt[i].own[0]),
    po = !1,
    ho = null,
    uo = null,
    ut = new co(),
    af = [
      { key: "travertino", pid: "travertino", fid: "sand" },
      { key: "kafes", pid: "kafes", fid: "blush" },
      { key: "nero", pid: "nero", fid: "taupe" },
      { key: "lina", pid: "lina", fid: "boucle" },
      { key: "gece", pid: "gece", fid: "noir" },
      { key: "lune", pid: "lune", fid: "champagne" },
      { key: "orbit", pid: "orbit", fid: "mango" },
      { key: "saray", pid: "saray", fid: "damask" },
      { key: "atlas", pid: "atlas", fid: "orig" },
      { key: "pouf", pid: "sanjan", fid: "silk" },
    ],
    $x = ["salon", "lobby", "office", "studio"],
    Vt = Un.get("expo-room", null);
  (!Vt || !Array.isArray(Vt.items)) &&
    (Vt = {
      env: "salon",
      items: [
        { key: "lune", pid: "lune", fid: "champagne", x: 0, z: -1.2, r: 0 },
      ],
      steps: {},
    });
  Vt.steps = Vt.steps || {};
  var of = !1,
    Nr = () => {
      ((Vt.items = ut.state()), Un.set("expo-room", Vt));
    },
    Zx = (i) =>
      i.userData.key === "pouf" ? ne("pouf") : tt[i.userData.pid].name,
    Jx = (i) =>
      i.userData.key === "pouf"
        ? bn(tt.sanjan.type)
        : bn(tt[i.userData.pid].type);
  function Lr() {
    let i = Vt.steps,
      e = [i.room, i.add, i.fab];
    Gt(".steps li").forEach((r, a) => r.classList.toggle("ok", !!e[a]));
    let t = i.room ? (i.add ? (i.fab ? 3 : 2) : 1) : 0,
      n = je("#btip");
    (n && (n.textContent = ne("b.tip" + t)),
      je(".bst .envs")?.classList.toggle("pulse", t === 0),
      je("#tray")?.classList.toggle("pulse", t === 1));
    let s = je("#bcount");
    s && (s.textContent = ut.items.length + " " + ne("b.n"));
  }
  function Sh(i) {
    (Vt.steps[i] ||
      ((Vt.steps[i] = !0),
      (i === "add" || i === "fab") && (Vt.steps.room = !0),
      Nr()),
      Lr());
  }
  function pf(i) {
    let e = je("#insp");
    if (!e) return;
    if (!i) {
      e.classList.remove("on");
      return;
    }
    let t = i.userData,
      n = t.key === "pouf" ? ["silk"] : tt[t.pid].own,
      s = [
        ...(t.pid === "atlas" ? ["orig"] : []),
        ...n,
        ...Object.keys(Yt).filter((a) => !n.includes(a)),
      ],
      r = t.key === "pouf" ? "#kumas-sanjan" : "#urun-" + t.pid;
    ((e.innerHTML = `<div class="ih"><div><b>${Z(Zx(i))}</b><span>${Z(Jx(i))}</span></div><button class="ix" data-a="close" aria-label="${Z(ne("b.close"))}">\xD7</button></div>
    <p class="isub">${Z(ne("p.fabric"))}: <em id="ifn">${Z(Ti(t.fid))}</em></p>
    <div class="sws">${s.map((a) => Ir(a, a === t.fid)).join("")}</div>
    <div class="ia"><button data-a="l" aria-label="${Z(ne("b.rotl"))}">\u27F2</button><button data-a="r" aria-label="${Z(ne("b.rotr"))}">\u27F3</button><button data-a="del">${Z(ne("b.del"))}</button><a href="${r}">${Z(ne("b.page"))}</a></div>
    <p class="imv">${Z(ne("b.move"))}</p>`),
      e.classList.add("on"));
  }
  ut.onSelect = (i) => pf(i);
  ut.onChange = (i) => {
    (Nr(), Lr());
  };
  async function Eh(i, e, t) {
    if (ut.items.length >= 10) {
      let s = je("#btip");
      s && (s.textContent = ne("b.max"));
      return;
    }
    e === void 0 && ([e, t] = ut.freeSpot());
    let n = await ut.add({ ...i, r: 0 }, e, t, !0);
    (ut.select(n), Sh("add"), Nr());
  }
  function Qx() {
    ((wi.innerHTML = `
  <section class="bld">
    <div class="bhead"><h1>${Z(ne("b.title"))}</h1><p>${Z(ne("b.lead"))}</p>
        <ol class="steps"><li>${Z(ne("b.s1"))}</li><li>${Z(ne("b.s2"))}</li><li>${Z(ne("b.s3"))}</li></ol>
        <p class="btip" id="btip" aria-live="polite"></p></div>
    <div class="bst" id="bvw">
      <div class="envs chips" role="group" aria-label="${Z(ne("p.env"))}">${$x.map((i) => `<button data-env="${i}" class="${i === Vt.env ? "on" : ""}">${Z(ne("env." + i))}</button>`).join("")}</div>
      <aside class="insp" id="insp"></aside>
      <p class="bhint">${Z(ne("b.orbit"))}</p>
      <div class="bact"><span id="bcount"></span><button class="btn" id="breset">${Z(ne("b.reset"))}</button><button class="btn dark" id="bquote">${Z(ne("b.quote"))}</button></div>
    </div>
    <div class="trayw"><p class="trl">${Z(ne("b.tray"))}</p>
      <div class="tray" id="tray">${af.map((i, e) => `<button class="ti" data-i="${e}"><span class="ph ${i.key === "pouf" ? "t" : "f"} ok"><img data-thumb="${i.key === "pouf" ? "pouf" : i.pid}" src="${zs[i.key === "pouf" ? "pouf" : i.pid] || ""}" alt="" draggable="false"></span><b>${Z(i.key === "pouf" ? ne("pouf") : tt[i.pid].name)}</b><small>${Z(bn(tt[i.pid].type))}</small></button>`).join("")}</div></div>
  </section>
  <section class="halls">
    <a class="hall wide" href="#yemek" style="--tint:#f4ede4"><span class="hw">${Z(ne("nav.d"))}</span><span class="hs" data-slot="travertino" data-fid="sand"></span><span class="hd">${Z(ne("col.d"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
    <a class="hall" href="#mobilya" style="--tint:#efe9fb"><span class="hw">${Z(ne("nav.f"))}</span><span class="hs" data-slot="lune" data-fid="champagne"></span><span class="hd">${Z(ne("col.f"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
    <a class="hall" href="#tekstil" style="--tint:#fbe8ee"><span class="hw">${Z(ne("nav.t"))}</span><span class="hs" data-slot="cube" data-fid="peacock"></span><span class="hd">${Z(ne("col.t"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
  </section>
  <section class="band"><div class="wrap"><div class="hrow"><h2>${Z(ne("home.rail"))}</h2><a class="lnk" href="#mobilya">${Z(ne("feat.all"))}</a></div>
    <div class="rail">${[...Dl("d"), ...Dl("f"), "velour", "damask"].map((i) => `<a class="ri" href="${tt[i].kind === "f" ? "#urun-" : "#kumas-"}${i}" data-fly="${i}" style="--tint:${df[i]}"><span class="rs" data-slot="${ff(i)}" data-fid="${Rh(i)}"></span><b>${Z(tt[i].name)}</b><small>${Z(bn(tt[i].type))}</small></a>`).join("")}</div></div></section>
  <section class="band" id="iletisim"><div class="wrap cgrid"><div><h2>${Z(ne("c.title"))}</h2><p class="lead">${Z(ne("c.lead"))}</p></div>${uf()}</div></section>`),
      ut.mount(je("#bvw")),
      of ||
        ((of = !0),
        ut.setEnv(Vt.env, !0),
        Vt.items.forEach((i, e) =>
          setTimeout(
            () => ut.add(i, i.x, i.z, !0).then(() => Lr()),
            350 + e * 180,
          ),
        )),
      pf(ut.sel),
      Lr(),
      je(".bst .envs").addEventListener("click", (i) => {
        let e = i.target.closest("[data-env]");
        e &&
          ((Vt.env = e.dataset.env),
          ut.setEnv(Vt.env),
          Gt(".bst .envs button").forEach((t) =>
            t.classList.toggle("on", t === e),
          ),
          Sh("room"),
          Nr());
      }),
      je("#insp").addEventListener("click", async (i) => {
        let e = i.target.closest("[data-f]"),
          t = i.target.closest("[data-a]")?.dataset.a;
        (e &&
          (Gt("#insp .swb").forEach((n) => n.classList.toggle("on", n === e)),
          (je("#ifn").textContent = Ti(e.dataset.f)),
          await ut.fabricSel(e.dataset.f),
          Sh("fab")),
          t === "l" && ut.rotateSel(1),
          t === "r" && ut.rotateSel(-1),
          t === "del" && ut.remove(ut.sel),
          t === "close" && ut.select(null));
      }),
      je("#breset").addEventListener("click", () => {
        (ut.clear(), Nr(), Lr());
      }),
      je("#bquote").addEventListener("click", () => {
        (ut.select(null),
          Un.set("expo-roomimg", ut.items.length ? ut.shot() : ""));
        for (let i of ut.items) {
          let e = i.userData,
            t =
              e.key === "pouf"
                ? { id: "sanjan", fid: e.fid, on: "pouf" }
                : { id: e.pid, fid: e.fid, on: null, ok: e.opts ? [e.opts.top, e.opts.met, e.opts.seats].join("|") : "" };
          Ht.some((n) => n.id === t.id && n.fid === t.fid && n.on === t.on && (n.ok || "") === t.ok) ||
            Ht.push({ ...t, img: zs[e.key === "pouf" ? "pouf" : e.pid] || "" });
        }
        (Un.set("expo-list3", Ht), mo(), (location.hash = "teklif"));
      }),
      Gt("#tray .ti").forEach((i) =>
        i.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return;
          let t = af[+i.dataset.i],
            n = e.clientX,
            s = e.clientY,
            r = null,
            a = !1,
            o = (h) => {
              (!r &&
                Math.hypot(h.clientX - n, h.clientY - s) > 8 &&
                h.pointerType === "mouse" &&
                ((r = i.querySelector("img").cloneNode()),
                (r.className = "ghost"),
                document.body.appendChild(r)),
                r &&
                  ((r.style.left = h.clientX + "px"),
                  (r.style.top = h.clientY + "px")));
            },
            c = (h) => {
              if (
                (removeEventListener("pointermove", o),
                removeEventListener("pointerup", c),
                removeEventListener("pointercancel", l),
                !a)
              ) {
                if (r) {
                  if ((r.remove(), ut.inside(h.clientX, h.clientY))) {
                    let u = ut.floorAt(h.clientX, h.clientY);
                    u && Eh(t, u.x, u.z);
                  }
                  return;
                }
                Math.hypot(h.clientX - n, h.clientY - s) < 8 && Eh(t);
              }
            },
            l = () => {
              ((a = !0),
                r && r.remove(),
                removeEventListener("pointermove", o),
                removeEventListener("pointerup", c));
            };
          (addEventListener("pointermove", o),
            addEventListener("pointerup", c),
            addEventListener("pointercancel", l));
        }),
      ));
  }
  function ev(i, e) {
    let t = tt[i],
      n = t.kind === "f",
      s = (n ? "#urun-" : "#kumas-") + i,
      r = [...(t.orig ? ["orig"] : []), ...t.own].slice(0, 7);
    return `<article class="row${e % 2 ? " rev" : ""}" style="--tint:${df[i]}"><div class="wrap rg">
    <div class="rtxt"><p class="code">${t.code}</p><h2 class="rname">${Z(t.name)}</h2><p class="rtype">${Z(bn(t.type))}</p><p class="rdesc">${Z(bn(t.desc))}</p>
      ${r.length > 1 ? `<div class="sws rsw" data-row="${i}">${r.map((a, o) => Ir(a, o === 0)).join("")}</div>` : ""}
      <div class="ra"><a class="btn dark" href="${s}" data-fly="${i}">${Z(ne("r.view"))}</a><button class="btn" data-room="${i}">${Z(ne(n ? "r.room" : "r.roomT"))}</button></div></div>
    <a class="rslot" href="${s}" data-fly="${i}" data-slot="${ff(i)}" data-fid="${Rh(i)}" aria-label="${Z(t.name)}"><span class="rhint">${Z(ne("r.hover"))}</span></a>
  </div></article>`;
  }
  function cf(i) {
    let e = i;
    ((wi.innerHTML = `<section class="phero"><div class="wrap"><h1 class="mega">${Z(ne(e + ".title"))}</h1><p class="lead">${Z(ne(e + ".lead"))}</p></div></section>
   ${Dl(e).map(ev).join("")}`),
      Gt(".rsw").forEach((t) =>
        t.addEventListener("click", (n) => {
          let s = n.target.closest("[data-f]");
          if (!s) return;
          Gt(".swb", t).forEach((a) => a.classList.toggle("on", a === s));
          let r = t.closest(".row").querySelector("[data-slot]");
          ((r.dataset.fid = s.dataset.f), Th.setFabric(r, s.dataset.f));
        }),
      ));
  }
  var Ie = { id: null, fid: null, env: "studio", on: "cube" };
  function tv(i) {
    let e = tt[i],
      t = e.kind === "f";
    Ie.id !== i &&
      (Ie = {
        id: i,
        fid: e.orig ? "orig" : e.own[0],
        env: Ie.env || "studio",
        on: Ie.on || "cube",
        opt: e.cat === "d" ? { top: DSET[e.set].top, met: DSET[e.set].met, seats: 6 } : null,
      });
    let n = Object.keys(Yt).filter((r) => !e.own.includes(r)),
      s = Ht.some(
        (r) => r.id === i && r.fid === Ie.fid && (t || r.on === Ie.on) && (r.ok || "") === okey(),
      ),
      dg = e.cat === "d",
      dHtml = dg
        ? `<div class="grp"><h4>${Z(ne("p.top"))}<em id="dtn">${Z(bn(DT[Ie.opt.top].n))}</em></h4><div class="sws">${Object.keys(DT).map((k) => `<button class="swb${k === Ie.opt.top ? " on" : ""}" data-top="${k}" style="background:${DT[k].css}" title="${Z(bn(DT[k].n))}" aria-label="${Z(bn(DT[k].n))}"></button>`).join("")}</div></div>
        ${e.set === "lina" ? "" : `<div class="grp"><h4>${Z(ne("p.metal"))}<em id="dmn">${Z(bn(DM[Ie.opt.met].n))}</em></h4><div class="sws">${Object.keys(DM).map((k) => `<button class="swb${k === Ie.opt.met ? " on" : ""}" data-met="${k}" style="background:${DM[k].css}" title="${Z(bn(DM[k].n))}" aria-label="${Z(bn(DM[k].n))}"></button>`).join("")}</div></div>`}
        <div class="grp"><h4>${Z(ne("p.seats"))}</h4><div class="seg s3">${[4, 6, 8].map((k) => `<button data-seats="${k}" class="${k === Ie.opt.seats ? "on" : ""}">${Z(seatTxt(k))}</button>`).join("")}</div></div>`
        : "";
    ((wi.innerHTML = `<section class="band pp"><div class="wrap">
    <nav class="crumbs"><a href="${e.cat === "d" ? "#yemek" : t ? "#mobilya" : "#tekstil"}">${Z(ne(e.cat === "d" ? "nav.d" : t ? "nav.f" : "nav.t"))}</a><span>/</span><span>${Z(e.name)}</span></nav>
    <div class="pg">
      <div class="vbox pvb${po ? " pending" : ""}"><div class="vw" id="pvw"><div class="vload" id="pload">${Z(ne("v.loading"))}</div></div>
        <div class="vt">${Yx(Ie.env)}</div>
        <div class="zoom"><button data-z="in" aria-label="${Z(ne("v.zin"))}">+</button><button data-z="out" aria-label="${Z(ne("v.zout"))}">\u2212</button><button data-z="reset" aria-label="${Z(ne("v.reset"))}">\u27F2</button></div>
        <p class="hint">${Z(ne("v.drag"))}</p></div>
      <aside class="panel">
        <p class="ty">${Z(bn(e.type))}</p><h1>${Z(e.name)}</h1><p class="desc">${Z(bn(e.desc))}</p>
        ${t ? "" : `<div class="grp"><h4>${Z(ne("p.on"))}</h4><div class="seg">${["cube", "sofa", "chair", "pouf"].map((r) => `<button data-on="${r}" class="${Ie.on === r ? "on" : ""}">${Z(ne("on." + r))}</button>`).join("")}</div></div>`}
        <div class="grp"><h4>${Z(ne(t ? "p.fabric" : "p.colors"))}<em id="fn">${Z(Ti(Ie.fid))}</em></h4>
          ${t && e.own.length ? `<p class="sub">${Z(ne("p.own"))}</p>` : ""}
          <div class="sws">${e.orig ? Ir("orig", Ie.fid === "orig") : ""}${e.own.map((r) => Ir(r, r === Ie.fid)).join("")}</div>
          ${t ? `<p class="sub">${Z(ne("p.other"))}</p><div class="sws">${n.map((r) => Ir(r, r === Ie.fid)).join("")}</div>` : ""}
        </div>
        ${dHtml}
        <dl class="spec"><div><dt>${Z(ne("p.code"))}</dt><dd>${e.code}</dd></div><div><dt>${Z(ne("p.mat"))}</dt><dd>${Z(bn(e.mat))}</dd></div><div><dt>${Z(ne("p.dims"))}</dt><dd id="ddims">${Z(dg ? dimTxt(Ie.opt.seats) : Wx(e))}</dd></div></dl>
        <button class="btn dark wide${s ? " ok" : ""}" id="add">${Z(ne(s ? "p.added" : "p.add"))}</button>
        <button class="btn wide" data-room="${i}">${Z(ne(t ? "r.room" : "r.roomT"))}</button>
        <a class="lnk" href="#teklif">${Z(ne("p.golist"))}</a>
      </aside></div>
    <div class="hrow" style="margin-top:clamp(48px,6vw,80px)"><h2>${Z(ne("p.more"))}</h2></div>
    <div class="grid">${Dl(e.cat || e.kind)
      .filter((r) => r !== i)
      .slice(0, 4)
      .map(Kx)
      .join("")}</div>
  </div></section>`),
      ii.mount(je("#pvw")),
      ii.setEnv(Ie.env),
      lf(!0),
      je(".pvb .chips").addEventListener("click", (r) => {
        let a = r.target.closest("[data-env]");
        a &&
          ((Ie.env = a.dataset.env),
          ii.setEnv(Ie.env),
          Gt(".pvb .chips button").forEach((o) =>
            o.classList.toggle("on", o === a),
          ));
      }),
      je(".zoom").addEventListener("click", (r) => {
        let a = r.target.closest("[data-z]")?.dataset.z;
        (a === "in" && ii.zoom(0.75),
          a === "out" && ii.zoom(1.3),
          a === "reset" && ii.reset());
      }),
      je(".panel").addEventListener("click", async (r) => {
        let dt = r.target.closest("[data-top]"),
          dm = r.target.closest("[data-met]"),
          dn = r.target.closest("[data-seats]");
        if (dt || dm || dn) {
          let q = dt || dm || dn,
            attr = dt ? "data-top" : dm ? "data-met" : "data-seats";
          (dt && (Ie.opt.top = dt.dataset.top),
            dm && (Ie.opt.met = dm.dataset.met),
            dn && (Ie.opt.seats = +dn.dataset.seats),
            Gt(`.panel [${attr}]`).forEach((l) => l.classList.toggle("on", l === q)),
            (je("#dtn").textContent = bn(DT[Ie.opt.top].n)),
            je("#dmn") && (je("#dmn").textContent = bn(DM[Ie.opt.met].n)),
            (je("#ddims").textContent = dimTxt(Ie.opt.seats)));
          let ob = await gf();
          (ob.userData.setOpts({ ...Ie.opt }), dn ? ii.frame() : ii.pulse(), Ah());
          return;
        }
        let a = r.target.closest("[data-f]"),
          o = r.target.closest("[data-on]");
        (a &&
          ((Ie.fid = a.dataset.f),
          Gt(".panel .swb").forEach((l) => l.classList.toggle("on", l === a)),
          (je("#fn").textContent = Ti(Ie.fid)),
          await (await gf()).userData.setFabric(Ie.fid),
          ii.pulse(),
          Ah()),
          o &&
            ((Ie.on = o.dataset.on),
            Gt(".panel [data-on]").forEach((c) =>
              c.classList.toggle("on", c === o),
            ),
            lf(!1),
            Ah()));
      }),
      je("#add").addEventListener("click", nv));
  }
  var mf = { cube: "cube", sofa: "lune", chair: "orbit", pouf: "pouf" },
    gf = () => {
      let i = tt[Ie.id];
      return Xx("p", i.kind === "f" ? Ie.id : mf[Ie.on]);
    };
  async function lf(i) {
    let e = Ie.id + Ie.on,
      t = await gf();
    (t.userData.setOpts && Ie.opt && t.userData.setOpts({ ...Ie.opt }),
      await t.userData.setFabric(Ie.fid),
      !(Ie.id + Ie.on !== e || !je("#pvw")) &&
        (je("#pload")?.remove(), (ii.obj !== t || i) && ii.show(t, !1, po)));
  }
  function okey() {
    return Ie.opt ? [Ie.opt.top, Ie.opt.met, Ie.opt.seats].join("|") : "";
  }
  function Ah() {
    let i = je("#add");
    if (!i) return;
    let e = tt[Ie.id].kind === "f",
      t = Ht.some(
        (n) => n.id === Ie.id && n.fid === Ie.fid && (e || n.on === Ie.on) && (n.ok || "") === okey(),
      );
    ((i.textContent = ne(t ? "p.added" : "p.add")),
      i.classList.toggle("ok", t));
  }
  async function nv() {
    let i = tt[Ie.id].kind === "f";
    if (
      Ht.some(
        (n) => n.id === Ie.id && n.fid === Ie.fid && (i || n.on === Ie.on) && (n.ok || "") === okey(),
      )
    ) {
      location.hash = "teklif";
      return;
    }
    let e = "";
    try {
      let n = await Ei(i ? Ie.id : mf[Ie.on]);
      (n.userData.setOpts && Ie.opt && n.userData.setOpts({ ...Ie.opt }),
        await n.userData.setFabric(Ie.fid),
        (e = wh.snap(n, 240, 180)));
    } catch {}
    (Ht.push({ id: Ie.id, fid: Ie.fid, on: i ? null : Ie.on, ok: okey(), img: e }),
      Un.set("expo-list3", Ht),
      mo(),
      Ah());
    let t = je("#count");
    (t.classList.remove("bump"), t.offsetWidth, t.classList.add("bump"));
  }
  function bf() {
    let i = Ht.map((t) => {
        let n = tt[t.id];
        return n
          ? `${n.code} ${n.name} (${Ti(t.fid)}${t.on ? ", " + ne("on." + t.on) : ""}${okTxt(t.ok)}): `
          : "";
      }).filter(Boolean),
      e = Un.get("expo-roomimg", "");
    ((wi.innerHTML = `<section class="band pp"><div class="wrap"><h1 style="margin-bottom:12px">${Z(ne("q.title"))}</h1><p class="lead">${Z(ne("q.lead"))}</p>${e && e.startsWith("data:image/") && Ht.length ? `<figure class="rimg"><img src="${e}" alt=""><figcaption>${Z(ne("q.room"))}</figcaption></figure>` : ""}
    <div class="cgrid" style="margin-top:32px"><div class="qlist">${
      Ht.length
        ? Ht.map((t, n) => {
            let s = tt[t.id];
            return s
              ? `<div class="qi"><img src="${t.img && t.img.startsWith("data:image/") ? t.img : ""}" alt=""><div><b>${Z(s.name)}</b><small>${Z(bn(s.type))}, ${Z(Ti(t.fid))}${t.on ? ", " + Z(ne("on." + t.on)) : ""}${Z(okTxt(t.ok))}</small></div><button data-rm="${n}">${Z(ne("q.remove"))}</button></div>`
              : "";
          }).join("")
        : `<p class="empty">${Z(ne("q.empty"))}</p>`
    }</div>
    ${uf(
      i.length
        ? ne("q.prefill") +
            `
` +
            i.join(`
`)
        : "",
    )}</div></div></section>`),
      Gt("[data-rm]").forEach((t) =>
        t.addEventListener("click", () => {
          (Ht.splice(+t.dataset.rm, 1),
            Un.set("expo-list3", Ht),
            mo(),
            bf(),
            _f());
        }),
      ));
  }
  function _f() {
    let i = je("#form");
    i &&
      i.addEventListener("submit", async (e) => {
        e.preventDefault();
        let o = je("#fOut"),
          nm = je("#fName").value.trim(),
          ml = je("#fMail").value.trim();
        if (!nm || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ml)) {
          o.textContent = ne("q.req");
          return;
        }
        if (!je("#fOk").checked) {
          o.textContent = ne("q.consentReq");
          return;
        }
        let b = i.querySelector("button[type=submit]"),
          body = {
            name: nm,
            email: ml,
            company: je("#fCo").value.trim(),
            country: je("#fCountry").value.trim(),
            message: je("#fMsg").value,
            website: je("#fHp").value,
            lang: ji,
          };
        ((b.disabled = !0), (o.textContent = ne("q.sending")));
        try {
          let r = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            }),
            d = await r.json().catch(() => ({}));
          if (r.ok) ((o.textContent = ne("q.sent")), i.reset());
          else if (d.to) {
            let sub = encodeURIComponent("Teklif talebi / Quote request: " + nm),
              txt = encodeURIComponent(
                `${body.message}\n\n${nm}\n${body.company}\n${body.country}\n${ml}`,
              );
            ((location.href = `mailto:${d.to}?subject=${sub}&body=${txt}`),
              (o.textContent = ne("q.mail")));
          } else o.textContent = ne("q.fail");
        } catch {
          o.textContent = ne("q.fail");
        }
        b.disabled = !1;
      });
  }
  function mo() {
    let i = je("#count");
    ((i.textContent = Ht.length), (i.hidden = !Ht.length));
  }
  function Ch(i) {
    let e = (location.hash.slice(1) || "anasayfa").toLowerCase(),
      [t, n] = e.split("-"),
      s = "home";
    t === "mobilya"
      ? (s = "f")
      : t === "yemek"
        ? (s = "d")
      : t === "tekstil"
        ? (s = "t")
        : t === "teklif"
          ? (s = "quote")
          : (t === "urun" || t === "kumas") && tt[n] && (s = "p:" + n);
    let r = s === uo;
    if (
      ((uo = s),
      s === "home"
        ? Qx()
        : s === "f"
          ? cf("f")
          : s === "d"
            ? cf("d")
          : s === "t"
            ? cf("t")
            : s === "quote"
              ? bf()
              : tv(n),
      _f(),
      Th.scan(wi),
      s === "home" && ho)
    ) {
      let a = ho;
      ((ho = null), setTimeout(() => Eh(a), 700));
    }
    (Gt(".nav a").forEach((a) =>
      a.classList.toggle(
        "on",
        a.dataset.r ===
          (s.startsWith("p:") ? tt[n].cat || (tt[n].kind === "f" ? "f" : "t") : s),
      ),
    ),
      t === "iletisim"
        ? ((uo = "home"),
          requestAnimationFrame(() =>
            je("#iletisim")?.scrollIntoView({ behavior: "smooth" }),
          ))
        : !i && !r && window.scrollTo(0, 0),
      wi.classList.remove("in"),
      wi.offsetWidth,
      wi.classList.add("in"));
  }
  addEventListener("hashchange", () => Ch(!1));
  function xf() {
    ((document.documentElement.lang = ji),
      Gt("[data-i]").forEach((i) => {
        i.textContent = ne(i.dataset.i);
      }),
      Gt(".langs button").forEach((i) =>
        i.classList.toggle("on", i.dataset.l === ji),
      ),
      (document.title = "Expo \u2014 " + ne("nav.f") + ", " + ne("nav.t")));
  }
  Gt(".langs button").forEach((i) =>
    i.addEventListener("click", () => {
      ((ji = i.dataset.l), Un.set("expo-lang", ji), xf());
      let e = scrollY;
      ((uo = null), Ch(!0), scrollTo(0, e));
    }),
  );
  addEventListener(
    "scroll",
    () => {
      je(".top").classList.toggle("sh", scrollY > 8);
    },
    { passive: !0 },
  );
  yh.add((i) => {
    let e = je("#pload") || je("#hload");
    e &&
      (e.textContent =
        ne("v.loading") + " " + Math.round((vh[i] || 0) * 100) + "%");
  });
  document.addEventListener("click", (i) => {
    let e = i.target.closest("[data-room]");
    if (e) {
      i.preventDefault();
      let n = e.dataset.room,
        s = tt[n],
        r = e.closest(".row"),
        a = r && r.querySelector("[data-slot]"),
        o = a ? a.dataset.fid : Ie.id === n ? Ie.fid : Rh(n);
      ((ho =
        s.kind === "f"
          ? { key: n, pid: n, fid: o }
          : { key: "lune", pid: "lune", fid: o }),
        (location.hash = "anasayfa"));
      return;
    }
    let t = i.target.closest("a[data-fly]");
    if (t && !i.metaKey && !i.ctrlKey) {
      i.preventDefault();
      let n = t.dataset.fly,
        s = t.matches("[data-slot]")
          ? t
          : t.closest(".row, .ri")?.querySelector("[data-slot]") ||
            t.querySelector("[data-slot]"),
        r = s ? s.dataset.fid : null;
      (r && (Ie = { id: n, fid: r, env: "studio", on: "cube" }),
        s &&
          ((po = !0),
          Th.flyFrom(
            s,
            () => je(".pvb"),
            () => {
              ((po = !1), je(".pvb")?.classList.remove("pending"));
            },
          )),
        (location.hash = t.getAttribute("href").slice(1)));
    }
  });
  xf();
  mo();
  Ch(!1);
  oo("GlamVelvetSofa").then(() => setTimeout(jx, 300));
