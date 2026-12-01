/* ==========================================================================
   NEPTUNE™ — ORBITAL STREETWEAR & COSMIC ARCHIVE E-COMMERCE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const FREE_SHIPPING_THRESHOLD = 95000;
  const TRANSFER_DISCOUNT_PERCENT = 15;

  const INVENTORY_STORAGE_KEY = 'neptune_inventory_v6';
  const BAG_STORAGE_KEY = 'neptune_bag_v4';
  const WISHLIST_STORAGE_KEY = 'neptune_wishlist_v4';
  const CUSTOMER_STORAGE_KEY = 'neptune_customer_v4';

  const CATEGORIES_BY_GENDER = {
    all: [
      { id: 'all', name: 'Toda la Colección' },
      { id: 'remeras', name: 'Remeras & Tops' },
      { id: 'hoodies', name: 'Hoodies & Buzos' },
      { id: 'pantalones', name: 'Pantalones & Denim' },
      { id: 'camperas', name: 'Camperas & Abrigos' },
      { id: 'accesorios', name: 'Accesorios' }
    ],
    hombre: [
      { id: 'all', name: 'Todo Hombre' },
      { id: 'remeras', name: 'Remeras Boxy' },
      { id: 'hoodies', name: 'Hoodies 450 GSM' },
      { id: 'pantalones', name: 'Jeans & Cargos' },
      { id: 'camperas', name: 'Camperas & Abrigos' }
    ],
    mujer: [
      { id: 'all', name: 'Todo Mujer' },
      { id: 'remeras', name: 'Tops & Baby Tees' },
      { id: 'hoodies', name: 'Hoodies Crop' },
      { id: 'pantalones', name: 'Parachute & Wide Leg' },
      { id: 'camperas', name: 'Camperas Bomber' }
    ],
    accesorios: [
      { id: 'all', name: 'Todos los Accesorios' },
      { id: 'accesorios', name: 'Gorras & Bags' }
    ]
  };

  // INITIAL FACTORY CATALOG WITH REAL STOCK BY SIZE & COLOR VARIANT IMAGES
  const DEFAULT_PRODUCTS = [
    {
        "id": "nep-1",
        "sku": "NEP-0401",
        "name": "REMERA BOXY \"TRITON ORBIT\" 280 GSM",
        "category": "remeras",
        "categoryLabel": "Remeras Boxy 280 GSM",
        "price": 34000,
        "oldPrice": null,
        "img": "assets/remera_boxy_eclipse.jpg?v=4",
        "badge": "ORBITAL 04",
        "colors": [
            "Negro Espacial",
            "Azul Neptuno",
            "Gris Lunar"
        ],
        "colorImages": {
            "Negro Espacial": "assets/remera_boxy_eclipse.jpg?v=4",
            "Azul Neptuno": "assets/remera_boxy_eclipse_blue.jpg?v=4",
            "Gris Lunar": "assets/remera_boxy_eclipse_grey.jpg?v=4"
        },
        "colorHex": {
            "Negro Espacial": "#14161B",
            "Azul Neptuno": "#183A76",
            "Gris Lunar": "#5F6A7A"
        },
        "stock": {
            "S": 4,
            "M": 6,
            "L": 2,
            "XL": 0
        },
        "desc": "Confeccionada en jersey de algodón peinado 24/1 pesado (280 gsm). Calce boxy cuadrado con hombros caídos, cuello rib cerrado de 3 cm y emblema del planeta Neptuno en el pecho.",
        "gender": "hombre"
    },
    {
        "id": "nep-2",
        "sku": "NEP-0402",
        "name": "REMERA OVERSIZE \"NEBULA BACK-PRINT\" 300 GSM",
        "category": "remeras",
        "categoryLabel": "Back-Print 300 GSM",
        "price": 38500,
        "oldPrice": 44000,
        "img": "assets/remera_acid_wash.jpg?v=4",
        "badge": "13% OFF",
        "colors": [
            "Negro Vintage",
            "Azul Cobalto",
            "Gris Meteorito"
        ],
        "colorImages": {
            "Negro Vintage": "assets/remera_acid_wash.jpg?v=4",
            "Azul Cobalto": "assets/remera_acid_wash_blue.jpg?v=4",
            "Gris Meteorito": "assets/remera_acid_wash_grey.jpg?v=4"
        },
        "colorHex": {
            "Negro Vintage": "#16181D",
            "Azul Cobalto": "#173672",
            "Gris Meteorito": "#4D5460"
        },
        "stock": {
            "S": 3,
            "M": 5,
            "L": 3,
            "XL": 2
        },
        "desc": "Jersey pesado de 300 gsm pre-lavado con estampa trasera maxi \"NEPTUNE EXPEDITION VIII\", planeta Neptuno con anillos orbitales, órbita de Tritón y coordenadas astronómicas.",
        "gender": "hombre"
    },
    {
        "id": "nep-3",
        "sku": "NEP-0403",
        "name": "HOODIE CANGURO \"EVENT HORIZON\" 450 GSM",
        "category": "hoodies",
        "categoryLabel": "Hoodies 450 GSM",
        "price": 68000,
        "oldPrice": 78000,
        "img": "assets/hoodie_void_black.jpg?v=4",
        "badge": "BEST SELLER",
        "colors": [
            "Negro Abisal",
            "Azul Cósmico",
            "Gris Lunar"
        ],
        "colorImages": {
            "Negro Abisal": "assets/hoodie_void_black.jpg?v=4",
            "Azul Cósmico": "assets/hoodie_void_black_blue.jpg?v=4",
            "Gris Lunar": "assets/hoodie_void_black_dark.jpg?v=4"
        },
        "colorHex": {
            "Negro Abisal": "#111317",
            "Azul Cósmico": "#1A335E",
            "Gris Lunar": "#4B5563"
        },
        "stock": {
            "S": 2,
            "M": 5,
            "L": 3,
            "XL": 1
        },
        "desc": "Frisa pesada ultra-densa de 450 gsm (100% algodón) con maxi-estampa trasera \"NEPTUNE ORBITAL ARCHIVE — 30.1 AU\". Capucha doble forrada estructurada sin cordones, hombros caídos y bolsillo canguro amplio.",
        "gender": "hombre"
    },
    {
        "id": "nep-4",
        "sku": "NEP-0404",
        "name": "BUZO CREWNECK \"VOYAGER ARCHIVE\" 420 GSM",
        "category": "hoodies",
        "categoryLabel": "Crewnecks 420 GSM",
        "price": 62000,
        "oldPrice": null,
        "img": "assets/crewneck_archive_cream.jpg?v=4",
        "badge": "ORBITAL 04",
        "colors": [
            "Crema Lunar",
            "Azul Abisal",
            "Negro Espacial"
        ],
        "colorImages": {
            "Crema Lunar": "assets/crewneck_archive_cream.jpg?v=4",
            "Azul Abisal": "assets/crewneck_archive_cream_blue.jpg?v=4",
            "Negro Espacial": "assets/crewneck_archive_cream_dark.jpg?v=4"
        },
        "colorHex": {
            "Crema Lunar": "#F3EFE0",
            "Azul Abisal": "#192C54",
            "Negro Espacial": "#181A1D"
        },
        "stock": {
            "S": 4,
            "M": 4,
            "L": 0,
            "XL": 3
        },
        "desc": "Buzo cuello redondo en frisa pesada 420 gsm con textura suave, rib cerrado y emblema planetario NEPTUNE™ bordado con alta definición en el pecho.",
        "gender": "hombre"
    },
    {
        "id": "nep-5",
        "sku": "NEP-0405",
        "name": "PANTALÓN PARACHUTE CARGO \"ORBITAL TACTICAL\"",
        "category": "pantalones",
        "categoryLabel": "Pantalones & Parachute",
        "price": 64500,
        "oldPrice": null,
        "img": "assets/pantalon_parachute_cargo.jpg?v=4",
        "badge": "NUEVO",
        "colors": [
            "Negro Carbón",
            "Verde Rover",
            "Gris Grafito"
        ],
        "colorImages": {
            "Negro Carbón": "assets/pantalon_parachute_cargo.jpg?v=4",
            "Verde Rover": "assets/pantalon_parachute_cargo_olive.jpg?v=4",
            "Gris Grafito": "assets/pantalon_parachute_cargo_black.jpg?v=4"
        },
        "colorHex": {
            "Negro Carbón": "#121417",
            "Verde Rover": "#3D483A",
            "Gris Grafito": "#4A5260"
        },
        "stock": {
            "S": 3,
            "M": 6,
            "L": 5,
            "XL": 2
        },
        "desc": "Pantalón parachute en nylon ripstop técnico ultra-resistente y liviano. Bolsillos 3D cargo con solapa en muslos, cintura elastizada con cordón técnico y tancas regulables en botamangas.",
        "gender": "hombre"
    },
    {
        "id": "nep-6",
        "sku": "NEP-0406",
        "name": "JEAN CARPENTER BAGGY \"ASTEROID DENIM\" 14 OZ",
        "category": "pantalones",
        "categoryLabel": "Denim Pesado 14 Oz",
        "price": 72000,
        "oldPrice": 82000,
        "img": "assets/jean_carpenter_baggy.jpg?v=4",
        "badge": "12% OFF",
        "colors": [
            "Azul Lavado Classic",
            "Índigo Dark",
            "Negro Washed"
        ],
        "colorImages": {
            "Azul Lavado Classic": "assets/jean_carpenter_baggy.jpg?v=4",
            "Índigo Dark": "assets/jean_carpenter_baggy_blue.jpg?v=4",
            "Negro Washed": "assets/jean_carpenter_baggy_ice.jpg?v=4"
        },
        "colorHex": {
            "Azul Lavado Classic": "#3C6496",
            "Índigo Dark": "#1B315A",
            "Negro Washed": "#2A2C30"
        },
        "stock": {
            "S": 2,
            "M": 4,
            "L": 4,
            "XL": 2
        },
        "desc": "Denim 100% algodón rígido de 14 onzas en calce skater baggy pierna ancha. Detalle de presilla carpenter portamartillo, bolsillos utilitarios reforzados y parche de cuero NEPTUNE™ en cintura.",
        "gender": "hombre"
    },
    {
        "id": "nep-7",
        "sku": "NEP-0407",
        "name": "CAMPERA PUFFER \"DEEP SPACE\" TÉRMICA",
        "category": "camperas",
        "categoryLabel": "Outerwear Térmico",
        "price": 115000,
        "oldPrice": 135000,
        "img": "assets/campera_puffer_north.jpg?v=4",
        "badge": "15% OFF",
        "colors": [
            "Negro Obsidiana",
            "Azul Glaciar",
            "Gris Titanio"
        ],
        "colorImages": {
            "Negro Obsidiana": "assets/campera_puffer_north.jpg?v=4",
            "Azul Glaciar": "assets/campera_puffer_north_blue.jpg?v=4",
            "Gris Titanio": "assets/campera_puffer_north_slate.jpg?v=4"
        },
        "colorHex": {
            "Negro Obsidiana": "#121316",
            "Azul Glaciar": "#1E3A75",
            "Gris Titanio": "#4F5868"
        },
        "stock": {
            "S": 2,
            "M": 3,
            "L": 2,
            "XL": 1
        },
        "desc": "Campera puffer térmica acolchada de corte boxy moderno con cuello alto protector y relleno térmico premium. Tejido exterior mate repelente al agua y parche circular bordado NEPTUNE™ en el pecho.",
        "gender": "hombre"
    },
    {
        "id": "nep-8",
        "sku": "NEP-0408",
        "name": "CAMPERA VARSITY \"ASTRONAUT CLUB\" EDITION",
        "category": "camperas",
        "categoryLabel": "Edición Limitada",
        "price": 128000,
        "oldPrice": null,
        "img": "assets/campera_varsity_club.jpg?v=4",
        "badge": "EDICIÓN LIMITADA",
        "colors": [
            "Azul / Mangas Crema",
            "Negro / Mangas Crema"
        ],
        "colorImages": {
            "Azul / Mangas Crema": "assets/campera_varsity_club.jpg?v=4",
            "Negro / Mangas Crema": "assets/campera_varsity_club_black.jpg?v=4"
        },
        "colorHex": {
            "Azul / Mangas Crema": "#182C55",
            "Negro / Mangas Crema": "#121316"
        },
        "stock": {
            "S": 1,
            "M": 2,
            "L": 2,
            "XL": 1
        },
        "desc": "Chaqueta universitaria de lujo con cuerpo de paño de lana premium y mangas de cuero vegano texturado crema. Puños y cuello de rib a rayas y parche de toalla chenille de alta densidad NEPTUNE en el pecho.",
        "gender": "hombre"
    },
    {
        "id": "nep-9",
        "sku": "NEP-0409",
        "name": "GORRA DAD HAT \"VOYAGER\" 6-PANEL",
        "category": "accesorios",
        "categoryLabel": "Headwear",
        "price": 24000,
        "oldPrice": null,
        "img": "assets/gorra_dad_hat.jpg?v=4",
        "badge": "ORBITAL 04",
        "colors": [
            "Negro Lavado",
            "Azul Marino",
            "Verde Militar"
        ],
        "colorImages": {
            "Negro Lavado": "assets/gorra_dad_hat.jpg?v=4",
            "Azul Marino": "assets/gorra_dad_hat_blue.jpg?v=4",
            "Verde Militar": "assets/gorra_dad_hat_black.jpg?v=4"
        },
        "colorHex": {
            "Negro Lavado": "#1A1C20",
            "Azul Marino": "#1E325A",
            "Verde Militar": "#3B4738"
        },
        "stock": {
            "ÚNICO": 8
        },
        "desc": "Gorra dad hat desestructurada de 6 paneles en sarga de algodón washed suave. Visera semicurva con costuras reforzadas, cierre metálico regulable y bordado 3D de alta densidad del planeta Neptuno con anillos.",
        "gender": "accesorios"
    },
    {
        "id": "nep-10",
        "sku": "NEP-0410",
        "name": "BANDOLERA CROSSBODY \"MODULE\" CORDURA",
        "category": "accesorios",
        "categoryLabel": "Bags & Utility",
        "price": 32000,
        "oldPrice": null,
        "img": "assets/crossbody_bag_cordura.jpg?v=4",
        "badge": "IMPERMEABLE",
        "colors": [
            "Negro Táctico",
            "Azul Orbital",
            "Gris Titanio"
        ],
        "colorImages": {
            "Negro Táctico": "assets/crossbody_bag_cordura.jpg?v=4",
            "Azul Orbital": "assets/crossbody_bag_cordura_blue.jpg?v=4",
            "Gris Titanio": "assets/crossbody_bag_cordura_grey.jpg?v=4"
        },
        "colorHex": {
            "Negro Táctico": "#14161A",
            "Azul Orbital": "#1E3666",
            "Gris Titanio": "#4A5362"
        },
        "stock": {
            "ÚNICO": 5
        },
        "desc": "Bandolera táctica de transporte cruzado en cordura balística resistente al agua. Compartimento frontal con cierre termosellado estanco, correa de nylon militar regulable con hebilla cobra de liberación rápida y badge de goma NEPTUNE™.",
        "gender": "accesorios"
    },
    {
        "id": "nep-w1",
        "sku": "NEP-W01",
        "name": "BABY TEE FITTED \"NEPTUNE 1989\" 240 GSM",
        "gender": "mujer",
        "category": "remeras",
        "categoryLabel": "Baby Tee Fitted 240 GSM",
        "price": 29500,
        "oldPrice": 34000,
        "img": "assets/neptune_crop_tee_white.jpg",
        "badge": "NUEVO DROP",
        "colors": [
            "Blanco Lunar",
            "Negro Abisal",
            "Azul Cobalto"
        ],
        "colorImages": {
            "Blanco Lunar": "assets/neptune_crop_tee_white.jpg",
            "Negro Abisal": "assets/neptune_crop_tee_black.jpg",
            "Azul Cobalto": "assets/neptune_crop_tee_blue.jpg"
        },
        "colorHex": {
            "Blanco Lunar": "#F8FAFC",
            "Negro Abisal": "#0D1117",
            "Azul Cobalto": "#1D4ED8"
        },
        "stock": {
            "S": 5,
            "M": 7,
            "L": 4,
            "XL": 2
        },
        "desc": "Baby tee de silueta 90s confeccionada en rib de algodón peinado con spandex para un calce ceñido y confortable. Estampa frontal en serigrafía al agua del emblema cósmico Neptune con tipografía vintage."
    },
    {
        "id": "nep-w2",
        "sku": "NEP-W02",
        "name": "REMERA OVERSIZE FEMME \"ASTRONOMICAL MAP\"",
        "gender": "mujer",
        "category": "remeras",
        "categoryLabel": "Remera Oversize 280 GSM",
        "price": 36000,
        "oldPrice": null,
        "img": "assets/neptune_oversize_tee_femme_lavender.jpg",
        "badge": "DROP 04",
        "colors": [
            "Lavanda Cósmica",
            "Gris Meteorito",
            "Negro Vintage"
        ],
        "colorImages": {
            "Lavanda Cósmica": "assets/neptune_oversize_tee_femme_lavender.jpg",
            "Gris Meteorito": "assets/neptune_oversize_tee_femme_grey.jpg",
            "Negro Vintage": "assets/neptune_oversize_tee_femme_black.jpg"
        },
        "colorHex": {
            "Lavanda Cósmica": "#C4B5FD",
            "Gris Meteorito": "#64748B",
            "Negro Vintage": "#1E293B"
        },
        "stock": {
            "S": 6,
            "M": 8,
            "L": 5,
            "XL": 1
        },
        "desc": "Remera de calce oversize relajado confeccionada en jersey pesado 24/1 teñida en tono pastel lavanda cósmica. Gran estampa trasera de archivo astronómico con órbitas de satélites naturales y coordenadas espaciales."
    },
    {
        "id": "nep-w3",
        "sku": "NEP-W03",
        "name": "HOODIE CROP \"STELLAR ECLIPSE\" 420 GSM",
        "gender": "mujer",
        "category": "hoodies",
        "categoryLabel": "Hoodie Crop 420 GSM",
        "price": 64000,
        "oldPrice": 72000,
        "img": "assets/neptune_hoodie_crop_cream.jpg",
        "badge": "11% OFF",
        "colors": [
            "Crema Espacial",
            "Azul Abisal",
            "Negro Carbón"
        ],
        "colorImages": {
            "Crema Espacial": "assets/neptune_hoodie_crop_cream.jpg",
            "Azul Abisal": "assets/neptune_hoodie_crop_navy.jpg",
            "Negro Carbón": "assets/neptune_hoodie_crop_black.jpg"
        },
        "colorHex": {
            "Crema Espacial": "#F1ECE4",
            "Azul Abisal": "#0F1E3D",
            "Negro Carbón": "#18181B"
        },
        "stock": {
            "S": 4,
            "M": 6,
            "L": 3,
            "XL": 1
        },
        "desc": "Hoodie recortado a la cintura con terminación al corte (raw hem). Frisa premium de 420 GSM ultra abrigada y suave, hombros caídos y capucha estructurada doble capa. Logotipo Neptune bordado en hilo cian en el pecho."
    },
    {
        "id": "nep-w4",
        "sku": "NEP-W04",
        "name": "PANTALÓN PARACHUTE \"NEBULA LOW-RISE\"",
        "gender": "mujer",
        "category": "pantalones",
        "categoryLabel": "Parachute Pants Ripstop",
        "price": 62000,
        "oldPrice": null,
        "img": "assets/neptune_parachute_pants_women.jpg",
        "badge": "TRENDING",
        "colors": [
            "Gris Plata",
            "Azul Neptuno",
            "Negro Táctico"
        ],
        "colorImages": {
            "Gris Plata": "assets/neptune_parachute_pants_women.jpg",
            "Azul Neptuno": "assets/neptune_parachute_pants_women_blue.jpg",
            "Negro Táctico": "assets/neptune_parachute_pants_women_black.jpg"
        },
        "colorHex": {
            "Gris Plata": "#CBD5E1",
            "Azul Neptuno": "#1E3A8A",
            "Negro Táctico": "#0F172A"
        },
        "stock": {
            "S": 5,
            "M": 6,
            "L": 4,
            "XL": 0
        },
        "desc": "Pantalón parachute ultra liviano en nylon ripstop técnico hidro-repelente. Calce balloon relajado con tancas elásticas ajustables en cintura y tobillos para modular la silueta de tiro medio o bajo."
    },
    {
        "id": "nep-w5",
        "sku": "NEP-W05",
        "name": "JEAN WIDE LEG \"COSMIC BLUE\" 13 OZ",
        "gender": "mujer",
        "category": "pantalones",
        "categoryLabel": "Denim Baggy 13 oz",
        "price": 69000,
        "oldPrice": 78000,
        "img": "assets/neptune_wide_leg_jeans_women.jpg",
        "badge": "12% OFF",
        "colors": [
            "Celeste Lavado",
            "Azul Índigo"
        ],
        "colorImages": {
            "Celeste Lavado": "assets/neptune_wide_leg_jeans_women.jpg",
            "Azul Índigo": "assets/neptune_wide_leg_jeans_women_indigo.jpg"
        },
        "colorHex": {
            "Celeste Lavado": "#93C5FD",
            "Azul Índigo": "#1E3A5F"
        },
        "stock": {
            "S": 3,
            "M": 7,
            "L": 4,
            "XL": 1
        },
        "desc": "Denim rígido 100% algodón de 13 oz con lavado vintage celeste y sutiles desgastes. Tiro medio-alto con caída recta amplia wide leg, remaches grabados y parche de cuero sintético Neptune en cintura trasera."
    },
    {
        "id": "nep-w6",
        "sku": "NEP-W06",
        "name": "CAMPERA BOMBER CROP \"ORBITAL BOMBER\"",
        "gender": "mujer",
        "category": "camperas",
        "categoryLabel": "Bomber Jacket Crop",
        "price": 118000,
        "oldPrice": null,
        "img": "assets/neptune_crop_bomber_women.jpg",
        "badge": "EDICIÓN LIMITADA",
        "colors": [
            "Negro Satén",
            "Verde Espacial"
        ],
        "colorImages": {
            "Negro Satén": "assets/neptune_crop_bomber_women.jpg",
            "Verde Espacial": "assets/neptune_crop_bomber_women_olive.jpg"
        },
        "colorHex": {
            "Negro Satén": "#090D16",
            "Verde Espacial": "#365314"
        },
        "stock": {
            "S": 2,
            "M": 4,
            "L": 3,
            "XL": 0
        },
        "desc": "Campera estilo bomber de vuelo en satén técnico con relleno térmico siliconado y forrería interior contrastada. Cuello, puños y bajo en rib elástico de alta densidad. Bolsillo en manga izquierda con parche espacial Neptune."
    }
];

  // APPLICATION STATE
  let products = [];
  let state = {
    selectedGender: 'all',
    selectedCategory: 'all',
    selectedSizeFilter: 'all',
    sortBy: 'featured',
    searchQuery: '',
    wishlist: [],
    bag: [],
    appliedCoupon: null,
    postalCode: '2900',
    selectedShippingId: 'correo_domicilio',
    paymentMethod: 'tarjeta',
    // Current Modal Product state
    modalProduct: null,
    modalColor: '',
    modalSize: '',
    modalQty: 1,
    cardSelectedColors: {},
    // Size Calculator state
    calcHeight: 176,
    calcWeight: 74,
    calcFit: 'regular',
    calcRecommendedSize: 'L',
    sizeGuideTab: 'tops'
  };

  const SHIPPING_METHODS = [
    { id: 'correo_domicilio', name: 'Correo Argentino a Domicilio', baseCost: 5800, eta: '3 a 5 días hábiles', freeEligible: true },
    { id: 'andreani_sucursal', name: 'Punto de Retiro Andreani', baseCost: 3900, eta: '2 a 4 días hábiles', freeEligible: true },
    { id: 'moto_flash', name: 'Envío Moto Flash (24 hs)', baseCost: 4500, eta: 'Llega mañana', freeEligible: true },
    { id: 'retiro_showroom', name: 'Retiro en Showroom Neptune™', baseCost: 0, eta: 'Listo en 2 horas', freeEligible: true }
  ];

  // =========================================================================
  // HELPERS & FORMATTING
  // =========================================================================
  function formatMoney(amount) {
    return '$' + Math.round(amount).toLocaleString('es-AR');
  }

  function getTransferPrice(listPrice) {
    return Math.round(listPrice * (1 - TRANSFER_DISCOUNT_PERCENT / 100));
  }

  function getTotalProductStock(prod) {
    return Object.values(prod.stock).reduce((sum, val) => sum + (parseInt(val, 10) || 0), 0);
  }

  function getQtyInBag(productId, size) {
    return state.bag
      .filter(item => item.productId === productId && item.size === size)
      .reduce((sum, item) => sum + item.qty, 0);
  }

  // =========================================================================
  // STORAGE PERSISTENCE
  // =========================================================================
  function loadInventory() {
    try {
      const saved = localStorage.getItem(INVENTORY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          products = parsed;
        }
      }
    } catch (e) {
      console.warn('Error loading inventory:', e);
    }
    if (!Array.isArray(products) || products.length === 0) {
      products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    }

    // Sync live catalog from Node.js backend (/api/products)
    fetch('/api/products')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.success && Array.isArray(data.products) && data.products.length > 0) {
          products = data.products;
          saveInventory();
          updateGenderCounters();
          renderCatalog();
          renderLookbook();
          if (state.pdpProduct) {
            const refreshed = products.find(p => p.id === state.pdpProduct.id);
            if (refreshed) {
              state.pdpProduct = refreshed;
              renderPdp();
            }
          }
        }
      })
      .catch(() => {});
  }

  function saveInventory() {
    try {
      localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.warn('Error saving inventory:', e);
    }
  }

  function loadWishlist() {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) state.wishlist = JSON.parse(saved) || [];
    } catch (e) {
      state.wishlist = [];
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch (e) { }
  }

  function loadBag() {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (!saved) return;
      const data = JSON.parse(saved);
      if (Array.isArray(data.bag)) state.bag = data.bag;
      if (data.appliedCoupon) state.appliedCoupon = data.appliedCoupon;
      if (data.postalCode) state.postalCode = data.postalCode;
      if (data.selectedShippingId) state.selectedShippingId = data.selectedShippingId;
      if (data.paymentMethod) state.paymentMethod = data.paymentMethod;
    } catch (e) {
      console.warn('Error loading bag:', e);
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify({
        bag: state.bag,
        appliedCoupon: state.appliedCoupon,
        postalCode: state.postalCode,
        selectedShippingId: state.selectedShippingId,
        paymentMethod: state.paymentMethod
      }));
    } catch (e) { }
  }

  function loadCustomer() {
    try {
      const saved = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (!saved) return;
      const c = JSON.parse(saved);
      const nameEl = document.getElementById('checkout-name');
      const phoneEl = document.getElementById('checkout-phone');
      const addrEl = document.getElementById('checkout-address');
      if (nameEl && c.name) nameEl.value = c.name;
      if (phoneEl && c.phone) phoneEl.value = c.phone;
      if (addrEl && c.address) addrEl.value = c.address;
    } catch (e) { }
  }

  function saveCustomer() {
    try {
      const nameEl = document.getElementById('checkout-name');
      const phoneEl = document.getElementById('checkout-phone');
      const addrEl = document.getElementById('checkout-address');
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify({
        name: nameEl ? nameEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        address: addrEl ? addrEl.value.trim() : ''
      }));
    } catch (e) { }
  }

  // =========================================================================
  // RENDER CATEGORIES & CATALOG
  // =========================================================================
  const categoryPillsContainer = document.getElementById('category-pills');
  const productsGrid = document.getElementById('products-grid');
  const resultsCountLabel = document.getElementById('results-count-label');
  const btnResetFilters = document.getElementById('btn-reset-filters');

  function renderCategoryPills() {
    if (!categoryPillsContainer) return;
    const catList = CATEGORIES_BY_GENDER[state.selectedGender] || CATEGORIES_BY_GENDER.all;
    categoryPillsContainer.innerHTML = catList.map(cat => `
      <button type="button" class="cat-pill ${state.selectedCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        ${cat.name}
      </button>
    `).join('');

    categoryPillsContainer.querySelectorAll('.cat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedCategory = btn.getAttribute('data-cat');
        renderCategoryPills();
        renderCatalog();
      });
    });
  }

  function setCatalogFilter(gender, category = 'all') {
    state.selectedGender = gender;
    state.selectedCategory = category;

    // Update active class on gender tabs
    document.querySelectorAll('.gender-tab').forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('data-gender') === gender);
    });

    renderCategoryPills();
    renderCatalog();
  }

  function setGenderFilter(gender) {
    setCatalogFilter(gender, 'all');
  }

  function updateGenderCounters() {
    const totalAll = products.length;
    const totalMen = products.filter(p => p.gender === 'hombre').length;
    const totalWomen = products.filter(p => p.gender === 'mujer').length;
    const totalAcc = products.filter(p => p.gender === 'accesorios').length;

    const countAllEl = document.getElementById('count-all');
    const countMenEl = document.getElementById('count-men');
    const countWomenEl = document.getElementById('count-women');
    const countAccEl = document.getElementById('count-acc');

    if (countAllEl) countAllEl.textContent = totalAll;
    if (countMenEl) countMenEl.textContent = totalMen;
    if (countWomenEl) countWomenEl.textContent = totalWomen;
    if (countAccEl) countAccEl.textContent = totalAcc;

    const dropAll = document.getElementById('dropdown-all-count');
    const dropMen = document.getElementById('dropdown-men-count');
    const dropWomen = document.getElementById('dropdown-women-count');
    if (dropAll) dropAll.textContent = totalAll;
    if (dropMen) dropMen.textContent = totalMen;
    if (dropWomen) dropWomen.textContent = totalWomen;
  }

  function renderCatalog() {
    if (!productsGrid) return;

    let filtered = products.filter(p => {
      const matchGender = state.selectedGender === 'all' || p.gender === state.selectedGender;
      const matchCat = state.selectedCategory === 'all' || p.category === state.selectedCategory;

      let matchSearch = true;
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase().trim();
        const words = q.split(/\s+/);
        matchSearch = words.every(w => {
          if (w === 'mujer' || w === 'femenino' || w === 'chica') return p.gender === 'mujer';
          if (w === 'hombre' || w === 'masculino' || w === 'chico') return p.gender === 'hombre';
          if (w === 'jean' || w === 'jeans') return p.category === 'pantalones' || p.name.toLowerCase().includes('jean');
          if (w === 'pantalon' || w === 'pantalones') return p.category === 'pantalones';
          if (w === 'remera' || w === 'remeras') return p.category === 'remeras';
          if (w === 'buzo' || w === 'buzos' || w === 'hoodie' || w === 'hoodies') return p.category === 'hoodies';
          if (w === 'campera' || w === 'camperas' || w === 'bomber' || w === 'puffer') return p.category === 'camperas';
          if (w === 'accesorio' || w === 'accesorios' || w === 'gorra' || w === 'bag') return p.category === 'accesorios';
          return p.name.toLowerCase().includes(w) ||
                 p.desc.toLowerCase().includes(w) ||
                 p.categoryLabel.toLowerCase().includes(w) ||
                 p.gender.toLowerCase().includes(w);
        });
      }

      let matchSize = true;
      if (state.selectedSizeFilter !== 'all') {
        const sizeStock = p.stock[state.selectedSizeFilter];
        matchSize = typeof sizeStock === 'number' && sizeStock > 0;
      }

      let matchSale = true;
      if (state.sortBy === 'sale') {
        matchSale = Boolean(p.oldPrice && p.oldPrice > p.price);
      }

      return matchGender && matchCat && matchSearch && matchSize && matchSale;
    });

    // Sort
    if (state.sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    // Update results count & reset button visibility
    if (resultsCountLabel) {
      resultsCountLabel.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'prenda' : 'prendas'}`;
    }
    const hasActiveFilter = state.selectedCategory !== 'all' || state.selectedSizeFilter !== 'all' || state.sortBy !== 'featured' || state.searchQuery !== '';
    if (btnResetFilters) {
      btnResetFilters.style.display = hasActiveFilter ? 'inline-block' : 'none';
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; background: var(--bg-card); border-radius: 16px; border: 1px solid var(--border-color);">
          <p style="font-size: 1.05rem; font-weight: 800; margin-bottom: 6px; color: #F8FAFC;">No encontramos prendas con esos filtros.</p>
          <p style="font-size: 0.86rem; color: var(--text-muted); margin-bottom: 14px;">Probá cambiando el talle seleccionado o limpiando la búsqueda.</p>
          <button type="button" class="btn-primary-dark" id="empty-reset-btn">Ver toda la colección</button>
        </div>
      `;
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);
      return;
    }

    productsGrid.innerHTML = filtered.map(p => {
      const isFav = state.wishlist.includes(p.id);
      const transferPrice = getTransferPrice(p.price);
      const installmentVal = Math.round(p.price / 6);
      const activeColor = state.cardSelectedColors[p.id] || p.colors[0];
      const displayImg = (p.colorImages && p.colorImages[activeColor]) || p.img;
      const totalStock = Object.values(p.stock || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);

      const swatchesHtml = (p.colors && p.colors.length > 0) ? `
        <div class="card-swatches-dots" title="Cambiar color en vista previa">
          ${p.colors.map(col => `
            <button type="button" class="card-color-dot ${col === activeColor ? 'active' : ''}"
                    data-card-color="${col}" data-prod-id="${p.id}"
                    style="background: ${(p.colorHex && p.colorHex[col]) || '#38BDF8'};"
                    title="${col}" aria-label="Color ${col}"></button>
          `).join('')}
        </div>
      ` : '';

      const sizesHudHtml = `
        <div class="card-sizes-hud">
          ${Object.entries(p.stock || {}).map(([sz, qty]) => `
            <span class="hud-size-chip ${qty > 0 ? 'in-stock' : 'out-stock'}" title="${qty > 0 ? `Talle ${sz}: ${qty} disp.` : `Talle ${sz}: Agotado`}">${sz}</span>
          `).join('')}
        </div>
      `;

      const discountPercent = (p.oldPrice && p.oldPrice > p.price)
        ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
        : null;

      const discountBadge = discountPercent ? `
        <span class="badge-discount-subtle sale">-${discountPercent}% OFF</span>
      ` : (p.badge ? `
        <span class="badge-discount-subtle">${p.badge}</span>
      ` : '');

      return `
        <article class="garment-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.name}">
          <!-- Top Micro-Telemetry Header -->
          <div class="card-telemetry-bar">
            <span class="telemetry-code">${p.sku || 'NEP-04'} // ${(p.categoryLabel || p.category).toUpperCase()}</span>
            <span class="telemetry-status" title="${totalStock} unidades en archivo">
              <span class="telemetry-dot ${totalStock > 0 ? 'online' : 'out'}"></span>
              ${totalStock > 0 ? 'STOCK' : 'AGOTADO'}
            </span>
          </div>

          <!-- Full-Bleed Studio Image Stage + HUD Brackets -->
          <div class="garment-img-box">
            <span class="hud-bracket tl" aria-hidden="true"></span>
            <span class="hud-bracket tr" aria-hidden="true"></span>
            <span class="hud-bracket bl" aria-hidden="true"></span>
            <span class="hud-bracket br" aria-hidden="true"></span>

            <img src="${displayImg}" alt="${p.name}" class="garment-img" loading="lazy">
            ${discountBadge}

            <button type="button" class="card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${p.id}" title="Guardar en Favoritos" aria-label="Favoritos">
              <i data-lucide="heart" style="width: 15px; height: 15px;"></i>
            </button>

            <!-- Hover Glass HUD: Color Swatches & Live Sizes -->
            <div class="card-hover-hud">
              ${swatchesHtml}
              ${sizesHudHtml}
            </div>
          </div>

          <!-- Floating Glass Capsule Body -->
          <div class="garment-body">
            <h3 class="garment-title">${p.name}</h3>

            <div class="card-pricing-box">
              <div class="card-price-main-row">
                <div class="card-price-row">
                  <span class="card-price-current">${formatMoney(p.price)}</span>
                  ${p.oldPrice ? `<span class="card-price-old">${formatMoney(p.oldPrice)}</span>` : ''}
                </div>
                <span class="card-transfer-pill" title="15% OFF pagando por Transferencia o Efectivo">
                  ${formatMoney(transferPrice)} <small>Transf.</small>
                </span>
              </div>

              <div class="card-footer-expand">
                <span class="card-installments">6x ${formatMoney(installmentVal)} sin interés</span>
                <span class="card-explore-cta">
                  <span>EXPLORAR</span>
                  <i data-lucide="arrow-up-right" style="width: 13px; height: 13px;"></i>
                </span>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Card Click -> Open Dedicated Product Detail Page
    productsGrid.querySelectorAll('.garment-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-fav-btn') || e.target.closest('.card-color-dot')) return;
        const id = card.getAttribute('data-id');
        navigateToProduct(id);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.card-fav-btn') || e.target.closest('.card-color-dot')) return;
          e.preventDefault();
          const id = card.getAttribute('data-id');
          navigateToProduct(id);
        }
      });
    });

    // Interactive Color Swatch Click on Card (Preview color without leaving catalog)
    productsGrid.querySelectorAll('.card-color-dot').forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const prodId = dot.getAttribute('data-prod-id');
        const colorName = dot.getAttribute('data-card-color');
        if (prodId && colorName) {
          state.cardSelectedColors[prodId] = colorName;
          renderCatalog();
        }
      });
    });

    // Favorite Button Click
    productsGrid.querySelectorAll('.card-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-fav-id');
        toggleWishlist(id);
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  function resetAllFilters() {
    state.selectedGender = 'all';
    state.selectedCategory = 'all';
    state.selectedSizeFilter = 'all';
    state.sortBy = 'featured';
    state.searchQuery = '';
    const sInput = document.getElementById('search-input');
    const szSelect = document.getElementById('filter-size-select');
    const sortSelect = document.getElementById('sort-select');
    document.querySelectorAll('.gender-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-gender') === 'all'));
    if (sInput) sInput.value = '';
    if (szSelect) szSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'featured';
    renderCategoryPills();
    renderCatalog();
  }

  document.getElementById('search-input')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim();
    renderCatalog();
  });

  document.getElementById('filter-size-select')?.addEventListener('change', (e) => {
    state.selectedSizeFilter = e.target.value;
    renderCatalog();
  });

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  btnResetFilters?.addEventListener('click', resetAllFilters);

  // Grid View Mode Switcher (3x Editorial vs 4x Compacta)
  document.querySelectorAll('.view-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cols = btn.getAttribute('data-cols') || '3';
      document.querySelectorAll('.view-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (productsGrid) {
        productsGrid.classList.toggle('cols-3', cols === '3');
        productsGrid.classList.toggle('cols-4', cols === '4');
      }
    });
  });

  // Hero Featured Card Trigger
  document.getElementById('hero-featured-trigger')?.addEventListener('click', () => {
    const featured = products.find(p => p.id === 'nep-1') || products[0];
    if (featured) navigateToProduct(featured.id);
  });

  // =========================================================================
  // DEDICATED PRODUCT DETAIL PAGE (PDP) - HIGH-END STREETWEAR ARCHITECTURE
  // =========================================================================
  const heroSection = document.getElementById('hero-section');
  const catalogSection = document.getElementById('catalogo-section');
  const lookbookSection = document.getElementById('lookbook-section');
  const pdpSection = document.getElementById('product-page-section');
  const checkoutSection = document.getElementById('checkout-page-section');
  const btnBackToCatalog = document.getElementById('btn-back-to-catalog');
  const pdpCrumbHome = document.getElementById('pdp-crumb-home');
  const pdpCrumbCat = document.getElementById('pdp-crumb-cat');
  const pdpCrumbTitle = document.getElementById('pdp-crumb-title');
  const pdpThumbStrip = document.getElementById('pdp-thumb-strip');
  const pdpMainImg = document.getElementById('pdp-main-img');
  const pdpBadgePill = document.getElementById('pdp-badge-pill');
  const pdpWishlistBtn = document.getElementById('pdp-wishlist-btn');
  const pdpCategoryLabel = document.getElementById('pdp-category-label');
  const pdpSku = document.getElementById('pdp-sku');
  const pdpTitle = document.getElementById('pdp-title');
  const pdpPriceOld = document.getElementById('pdp-price-old');
  const pdpPriceCurrent = document.getElementById('pdp-price-current');
  const pdpInstallmentVal = document.getElementById('pdp-installment-val');
  const pdpTransferPrice = document.getElementById('pdp-transfer-price');
  const pdpColorName = document.getElementById('pdp-color-name');
  const pdpColorsRow = document.getElementById('pdp-colors-row');
  const pdpSizeName = document.getElementById('pdp-size-name');
  const pdpSizesRow = document.getElementById('pdp-sizes-row');
  const pdpStockStatus = document.getElementById('pdp-stock-status');
  const pdpQtyMinus = document.getElementById('pdp-qty-minus');
  const pdpQtyPlus = document.getElementById('pdp-qty-plus');
  const pdpQtyDisplay = document.getElementById('pdp-qty-display');
  const pdpBtnAdd = document.getElementById('pdp-btn-add');
  const pdpBtnAddText = document.getElementById('pdp-btn-add-text');
  const pdpBtnAddPrice = document.getElementById('pdp-btn-add-price');
  const pdpSpecsBullets = document.getElementById('pdp-specs-bullets');
  const pdpDescParagraph = document.getElementById('pdp-desc-paragraph');
  const pdpRelatedGrid = document.getElementById('pdp-related-grid');
  const pdpCpInput = document.getElementById('pdp-cp-input');
  const pdpBtnCalcCp = document.getElementById('pdp-btn-calc-cp');
  const pdpCpResults = document.getElementById('pdp-cp-results');
  const pdpBtnSizeGuide = document.getElementById('pdp-btn-size-guide');

  function navigateToProduct(productId, pushHistory = true) {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    state.pdpProduct = prod;
    state.pdpColor = state.cardSelectedColors[prod.id] || prod.colors[0] || 'Único';
    state.pdpQty = 1;

    // Pick first available size with stock > 0
    const availableSizes = Object.entries(prod.stock).filter(([, stk]) => stk > 0);
    state.pdpSize = availableSizes.length > 0 ? availableSizes[0][0] : Object.keys(prod.stock)[0];

    // Toggle views
    if (heroSection) heroSection.style.display = 'none';
    if (catalogSection) catalogSection.style.display = 'none';
    if (lookbookSection) lookbookSection.style.display = 'none';
    if (checkoutSection) checkoutSection.style.display = 'none';
    if (pdpSection) pdpSection.style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pushHistory) {
      window.location.hash = `/producto/${prod.id}`;
    }

    renderPdp();
    updateBagUI();
  }

  function navigateToCatalog(pushHistory = true) {
    state.pdpProduct = null;
    if (heroSection) heroSection.style.display = 'block';
    if (catalogSection) catalogSection.style.display = 'block';
    if (lookbookSection) lookbookSection.style.display = 'block';
    if (pdpSection) pdpSection.style.display = 'none';
    if (checkoutSection) checkoutSection.style.display = 'none';

    if (pushHistory) {
      window.location.hash = '/';
    }

    renderCatalog();
    updateBagUI();
    if (window.lucide) lucide.createIcons();
  }

  function navigateToCheckout(pushHistory = true) {
    state.pdpProduct = null;
    if (cartDrawer) cartDrawer.classList.remove('active');
    if (floatingBagBar) floatingBagBar.style.display = 'none';
    if (heroSection) heroSection.style.display = 'none';
    if (catalogSection) catalogSection.style.display = 'none';
    if (lookbookSection) lookbookSection.style.display = 'none';
    if (pdpSection) pdpSection.style.display = 'none';
    if (checkoutSection) checkoutSection.style.display = 'block';

    if (pushHistory) {
      window.location.hash = '/checkout';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateBagUI();
    if (window.lucide) lucide.createIcons();
  }

  btnBackToCatalog?.addEventListener('click', () => navigateToCatalog(true));
  document.getElementById('btn-checkout-back')?.addEventListener('click', () => navigateToCatalog(true));
  document.getElementById('btn-checkout-empty-back')?.addEventListener('click', () => navigateToCatalog(true));
  document.getElementById('btn-checkout-edit-bag')?.addEventListener('click', () => openCartDrawer());
  pdpCrumbHome?.addEventListener('click', (e) => { e.preventDefault(); navigateToCatalog(true); });
  pdpCrumbCat?.addEventListener('click', (e) => { e.preventDefault(); navigateToCatalog(true); });

  // Top header brand logo returns to catalog
  document.querySelector('.brand-logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateToCatalog(true);
  });

  function getProductSpecs(prod) {
    switch (prod.category) {
      case 'remeras':
        return [
          '100% algodón peinado pesado (280/300 GSM) hilado 24/1',
          'Cuello rib cerrado de 3 cm de alta densidad anti-deformación',
          'Calce boxy contemporáneo con hombros caídos y sisa amplia',
          'Estampa serigráfica de alta definición al agua y tacto cero',
          'Prenda pre-lavada y teñida mineralmente (no encoge ni destiñe)'
        ];
      case 'hoodies':
        return [
          'Frisa pesada ultra-densa de 420/450 GSM (100% algodón)',
          'Capucha doble estructurada sin cordones anti-viento',
          'Bolsillo canguro frontal espacioso con remaches y costuras reforzadas',
          'Puños y cintura en rib elastizado pesado de máxima retención',
          'Estampa serigráfica de archivo astronómico en serigrafía de relieve'
        ];
      case 'pantalones':
        return [
          'Nylon ripstop táctico hidro-repelente / Denim 14 oz rígido',
          'Bolsillos cargo utilitarios 3D con solapa y cierres termosellados',
          'Cintura elastizada con cordón técnico y tancas regulables en botamangas',
          'Costuras dobles y atraques de refuerzo en zonas de flexión'
        ];
      case 'camperas':
        return [
          'Tejido técnico exterior impermeable con relleno térmico ultra-liviano',
          'Forrería interior de satén suave de alta resistencia',
          'Cuello alto protector y cierres reforzados con solapa cortaviento',
          'Bordado y parches chenille exclusivos Neptune™'
        ];
      case 'accesorios':
        return [
          'Sarga de algodón peinado lavado / Cordura balística hidrófuga',
          'Cierres termosellados estancos y herrajes metálicos personalizados',
          'Correas ajustables de alta densidad militar',
          'Bordado 3D de alta densidad con relieve'
        ];
      default:
        return [
          'Materiales premium de alta resistencia',
          'Confección con estándares de calidad de archivo',
          'Cambios y devoluciones dentro de los 30 días'
        ];
    }
  }

  function renderPdp() {
    const prod = state.pdpProduct;
    if (!prod) return;

    // Breadcrumbs
    if (pdpCrumbTitle) pdpCrumbTitle.textContent = prod.name;
    if (pdpCrumbCat) pdpCrumbCat.textContent = prod.categoryLabel;

    // Header info
    if (pdpCategoryLabel) pdpCategoryLabel.textContent = prod.categoryLabel;
    if (pdpSku) pdpSku.textContent = `SKU: ${prod.sku}`;
    if (pdpTitle) pdpTitle.textContent = prod.name;

    // Pricing
    if (pdpPriceCurrent) pdpPriceCurrent.textContent = formatMoney(prod.price);
    if (pdpPriceOld) {
      if (prod.oldPrice) {
        pdpPriceOld.style.display = 'inline';
        pdpPriceOld.textContent = formatMoney(prod.oldPrice);
      } else {
        pdpPriceOld.style.display = 'none';
      }
    }
    if (pdpInstallmentVal) pdpInstallmentVal.textContent = formatMoney(Math.round(prod.price / 6));
    if (pdpTransferPrice) pdpTransferPrice.textContent = formatMoney(getTransferPrice(prod.price));

    // Badge
    if (pdpBadgePill) {
      if (prod.oldPrice) {
        pdpBadgePill.style.display = 'block';
        pdpBadgePill.textContent = 'OFERTA';
        pdpBadgePill.className = 'pdp-badge-pill';
      } else if (prod.badge) {
        pdpBadgePill.style.display = 'block';
        pdpBadgePill.textContent = prod.badge;
      } else {
        pdpBadgePill.style.display = 'none';
      }
    }

    // Wishlist Button
    if (pdpWishlistBtn) {
      const isFav = state.wishlist.includes(prod.id);
      pdpWishlistBtn.classList.toggle('active', isFav);
    }

    // Bullets & Description
    if (pdpSpecsBullets) {
      pdpSpecsBullets.innerHTML = getProductSpecs(prod).map(spec => `<li>${spec}</li>`).join('');
    }
    if (pdpDescParagraph) {
      pdpDescParagraph.textContent = prod.desc;
    }

    renderPdpGallery();
    renderPdpVariants();
    renderPdpRelated();

    if (window.lucide) lucide.createIcons();
  }

  function renderPdpGallery() {
    const prod = state.pdpProduct;
    if (!prod) return;

    const activeImg = (prod.colorImages && prod.colorImages[state.pdpColor]) || prod.img;
    if (pdpMainImg) {
      pdpMainImg.src = activeImg;
      pdpMainImg.alt = `${prod.name} - ${state.pdpColor}`;
    }

    if (pdpThumbStrip) {
      pdpThumbStrip.innerHTML = prod.colors.map(color => {
        const thumbImg = (prod.colorImages && prod.colorImages[color]) || prod.img;
        const isActive = state.pdpColor === color;
        return `
          <button type="button" class="pdp-thumb-btn ${isActive ? 'active' : ''}" data-color="${color}" title="Color: ${color}">
            <img src="${thumbImg}" alt="${color}">
          </button>
        `;
      }).join('');

      pdpThumbStrip.querySelectorAll('.pdp-thumb-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const color = btn.getAttribute('data-color');
          state.pdpColor = color;
          state.cardSelectedColors[prod.id] = color;
          renderPdpGallery();
          renderPdpVariants();
        });
      });
    }
  }

  function renderPdpVariants() {
    const prod = state.pdpProduct;
    if (!prod) return;

    if (pdpColorName) pdpColorName.textContent = state.pdpColor;
    if (pdpColorsRow) {
      pdpColorsRow.innerHTML = prod.colors.map(color => {
        const hex = (prod.colorHex && prod.colorHex[color]) || '#38BDF8';
        const isActive = state.pdpColor === color;
        return `
          <button type="button" class="pdp-color-btn ${isActive ? 'active' : ''}" data-color="${color}" style="background: ${hex};" title="${color}" aria-label="${color}"></button>
        `;
      }).join('');

      pdpColorsRow.querySelectorAll('.pdp-color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.pdpColor = btn.getAttribute('data-color');
          state.cardSelectedColors[prod.id] = state.pdpColor;
          renderPdpGallery();
          renderPdpVariants();
        });
      });
    }

    // Sizes
    if (pdpSizeName) pdpSizeName.textContent = state.pdpSize;
    if (pdpSizesRow) {
      pdpSizesRow.innerHTML = Object.entries(prod.stock).map(([size, count]) => {
        const inBag = getQtyInBag(prod.id, size);
        const rem = Math.max(0, count - inBag);
        const isOut = rem <= 0;
        const isActive = state.pdpSize === size;
        return `
          <button type="button" class="pdp-size-btn ${isActive ? 'active' : ''} ${isOut ? 'out' : ''}" data-size="${size}" ${isOut ? 'disabled' : ''}>
            ${size}
          </button>
        `;
      }).join('');

      pdpSizesRow.querySelectorAll('.pdp-size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.pdpSize = btn.getAttribute('data-size');
          state.pdpQty = 1;
          renderPdpVariants();
        });
      });
    }

    // Stock feedback
    const rawStock = prod.stock[state.pdpSize] || 0;
    const inBag = getQtyInBag(prod.id, state.pdpSize);
    const available = Math.max(0, rawStock - inBag);

    if (state.pdpQty > available && available > 0) state.pdpQty = available;
    if (pdpQtyDisplay) pdpQtyDisplay.textContent = available > 0 ? state.pdpQty : 0;

    if (pdpStockStatus) {
      if (available <= 0) {
        pdpStockStatus.className = 'pdp-stock-status out';
        pdpStockStatus.textContent = inBag > 0
          ? `Ya tenés todas las unidades (${rawStock}) de talle ${state.pdpSize} en tu bolsa.`
          : `Talle ${state.pdpSize} sin stock por el momento.`;
      } else if (available <= 2) {
        pdpStockStatus.className = 'pdp-stock-status low';
        pdpStockStatus.textContent = `Últimas ${available} unidades disponibles en talle ${state.pdpSize}. Despacho en 24 hs.`;
      } else {
        pdpStockStatus.className = 'pdp-stock-status available';
        pdpStockStatus.textContent = `Stock disponible en talle ${state.pdpSize} (${available} unidades para entrega inmediata).`;
      }
    }

    // Add button state & total price
    if (pdpBtnAdd) {
      if (available <= 0) {
        pdpBtnAdd.disabled = true;
        if (pdpBtnAddText) pdpBtnAddText.textContent = 'SIN STOCK DISPONIBLE';
        if (pdpBtnAddPrice) pdpBtnAddPrice.textContent = '';
      } else {
        pdpBtnAdd.disabled = false;
        if (pdpBtnAddText) pdpBtnAddText.textContent = 'AGREGAR AL CARRITO';
        if (pdpBtnAddPrice) pdpBtnAddPrice.textContent = formatMoney(prod.price * state.pdpQty);
      }
    }
  }

  pdpQtyMinus?.addEventListener('click', () => {
    if (state.pdpQty > 1) {
      state.pdpQty--;
      renderPdpVariants();
    }
  });

  pdpQtyPlus?.addEventListener('click', () => {
    if (!state.pdpProduct) return;
    const rawStock = state.pdpProduct.stock[state.pdpSize] || 0;
    const available = Math.max(0, rawStock - getQtyInBag(state.pdpProduct.id, state.pdpSize));
    if (state.pdpQty < available) {
      state.pdpQty++;
      renderPdpVariants();
    }
  });

  pdpWishlistBtn?.addEventListener('click', () => {
    if (!state.pdpProduct) return;
    toggleWishlist(state.pdpProduct.id);
    pdpWishlistBtn.classList.toggle('active', state.wishlist.includes(state.pdpProduct.id));
  });

  pdpBtnSizeGuide?.addEventListener('click', () => {
    openSizeCalculator();
  });

  pdpBtnAdd?.addEventListener('click', () => {
    const prod = state.pdpProduct;
    if (!prod) return;

    const rawStock = prod.stock[state.pdpSize] || 0;
    const available = Math.max(0, rawStock - getQtyInBag(prod.id, state.pdpSize));
    if (available <= 0) return;

    const existing = state.bag.find(
      item => item.productId === prod.id && item.size === state.pdpSize && item.color === state.pdpColor
    );

    if (existing) {
      existing.qty = Math.min(rawStock, existing.qty + state.pdpQty);
    } else {
      state.bag.push({
        productId: prod.id,
        size: state.pdpSize,
        color: state.pdpColor,
        qty: state.pdpQty
      });
    }

    renderPdpVariants();
    updateBagUI();
    showStoreToast(
      `${prod.name} agregada`,
      `Talle ${state.pdpSize} · ${state.pdpColor} (${state.pdpQty} ${state.pdpQty > 1 ? 'unidades' : 'unidad'})`,
      true
    );
  });

  // PDP Postal Code Calculator
  pdpBtnCalcCp?.addEventListener('click', () => {
    const cp = pdpCpInput?.value.trim();
    if (!cp || !pdpCpResults) return;

    pdpCpResults.style.display = 'flex';
    pdpCpResults.innerHTML = `
      <div class="pdp-shipping-opt">
        <div>
          <strong>Correo Argentino a Domicilio</strong>
          <span style="display:block;font-size:0.72rem;color:var(--text-muted);">Entrega en 3 a 5 días hábiles a CP ${cp}</span>
        </div>
        <strong>$5.800</strong>
      </div>
      <div class="pdp-shipping-opt">
        <div>
          <strong>Punto Andreani / Sucursal</strong>
          <span style="display:block;font-size:0.72rem;color:var(--text-muted);">Retiro express en 2 a 4 días hábiles</span>
        </div>
        <strong>$3.900</strong>
      </div>
      <div class="pdp-shipping-opt">
        <div>
          <strong>Envío Express CABA y GBA</strong>
          <span style="display:block;font-size:0.72rem;color:var(--text-muted);">Llega mañana antes de las 18 hs</span>
        </div>
        <strong>$4.500</strong>
      </div>
    `;
  });

  function renderPdpRelated() {
    if (!pdpRelatedGrid || !state.pdpProduct) return;
    const related = products
      .filter(p => p.id !== state.pdpProduct.id)
      .slice(0, 4);

    pdpRelatedGrid.innerHTML = related.map(p => {
      const isFav = state.wishlist.includes(p.id);
      const transferPrice = getTransferPrice(p.price);
      const installmentVal = Math.round(p.price / 6);
      const activeColor = state.cardSelectedColors[p.id] || p.colors[0];
      const displayImg = (p.colorImages && p.colorImages[activeColor]) || p.img;
      const totalStock = getTotalProductStock(p);

      return `
        <article class="garment-card" data-id="${p.id}" tabindex="0">
          <div class="card-hud-topbar">
            <span class="card-hud-sku">${p.sku} // ${p.categoryLabel.toUpperCase()}</span>
            <span class="card-hud-status ${totalStock === 0 ? 'out' : (totalStock <= 4 ? 'low' : 'in')}">
              <span class="status-dot"></span>
              ${totalStock === 0 ? 'AGOTADO' : (totalStock <= 4 ? `ÚLTIMAS ${totalStock}` : 'EN STOCK')}
            </span>
          </div>
          <div class="garment-img-box">
            <span class="hud-corner tl"></span>
            <span class="hud-corner tr"></span>
            <span class="hud-corner bl"></span>
            <span class="hud-corner br"></span>
            <img src="${displayImg}" alt="${p.name}" class="garment-img" loading="lazy">
            ${p.oldPrice ? '<span class="badge-discount-subtle sale">OFERTA</span>' : (p.badge ? `<span class="badge-discount-subtle">${p.badge}</span>` : '')}
            <button type="button" class="card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${p.id}" title="Favoritos">
              <i data-lucide="heart" style="width: 15px; height: 15px;"></i>
            </button>
          </div>
          <div class="garment-body">
            <h3 class="garment-title">${p.name}</h3>
            <div class="card-pricing-box">
              <div class="card-price-row">
                <span class="card-price-current">${formatMoney(p.price)}</span>
                ${p.oldPrice ? `<span class="card-price-old">${formatMoney(p.oldPrice)}</span>` : ''}
                <span class="card-transfer-tag">${formatMoney(transferPrice)} Transf.</span>
              </div>
              <div class="card-footer-meta">
                <span class="card-installments">6x <strong>${formatMoney(installmentVal)}</strong> sin interés</span>
                <span class="card-cta-arrow">EXPLORAR ↗</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    pdpRelatedGrid.querySelectorAll('.garment-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-fav-btn')) return;
        const id = card.getAttribute('data-id');
        navigateToProduct(id);
      });
    });

    pdpRelatedGrid.querySelectorAll('.card-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.getAttribute('data-fav-id'));
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  // Hash-based Deep Linking Routing
  function handleHashRoute() {
    const hash = window.location.hash || '';
    if (hash === '#/checkout') {
      navigateToCheckout(false);
      return;
    }
    if (hash.startsWith('#/producto/')) {
      const id = hash.replace('#/producto/', '').split('?')[0];
      const prod = products.find(p => p.id === id);
      if (prod) {
        navigateToProduct(prod.id, false);
        return;
      }
    }
    navigateToCatalog(false);
  }
  window.addEventListener('hashchange', handleHashRoute);

  // =========================================================================
  // INTERACTIVE SIZE RECOMMENDER ("¿CUÁL ES MI TALLE?")
  // =========================================================================
  const sizeCalcModal = document.getElementById('size-calculator-modal');
  const calcHeightInput = document.getElementById('calc-height');
  const calcWeightInput = document.getElementById('calc-weight');
  const calcHeightVal = document.getElementById('calc-height-val');
  const calcWeightVal = document.getElementById('calc-weight-val');
  const calcRecBadge = document.getElementById('calc-recommended-size');
  const calcResultTitle = document.getElementById('calc-result-title');
  const calcResultDesc = document.getElementById('calc-result-desc');
  const btnApplySizeLetter = document.getElementById('btn-apply-size-letter');
  const btnApplyRecommendedSize = document.getElementById('btn-apply-recommended-size');
  const sizeGuideTable = document.getElementById('size-guide-table');

  const SIZE_GUIDE_DATA = {
    tops: {
      columns: ['Talle', 'Ancho (Axila a Axila)', 'Largo Total', 'Altura Ref.'],
      rows: [
        { size: 'S', vals: ['56 cm', '70 cm', '160–171 cm'] },
        { size: 'M', vals: ['59 cm', '72 cm', '170–178 cm'] },
        { size: 'L', vals: ['62 cm', '75 cm', '176–185 cm'] },
        { size: 'XL', vals: ['65 cm', '78 cm', '183–198 cm'] }
      ]
    },
    bottoms: {
      columns: ['Talle', 'Equiv. Numérica', 'Cintura', 'Largo Pierna'],
      rows: [
        { size: 'S', vals: ['38 / 40', '38–40 cm', '102 cm'] },
        { size: 'M', vals: ['40 / 42', '41–43 cm', '104 cm'] },
        { size: 'L', vals: ['42 / 44', '44–46 cm', '106 cm'] },
        { size: 'XL', vals: ['46 / 48', '47–49 cm', '108 cm'] }
      ]
    },
    women: {
      columns: ['Talle', 'Ancho Prenda', 'Largo (Crop / Top)', 'Cintura / Jean'],
      rows: [
        { size: 'S', vals: ['45 cm', '46 cm', '34–36 (64 cm)'] },
        { size: 'M', vals: ['48 cm', '48 cm', '36–38 (68 cm)'] },
        { size: 'L', vals: ['51 cm', '50 cm', '38–40 (72 cm)'] },
        { size: 'XL', vals: ['54 cm', '52 cm', '40–42 (76 cm)'] }
      ]
    }
  };

  function renderSizeGuideTable() {
    const activeTab = SIZE_GUIDE_DATA[state.sizeGuideTab] ? state.sizeGuideTab : 'tops';
    const data = SIZE_GUIDE_DATA[activeTab];

    document.querySelectorAll('#size-guide-tabs .sg-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sg-tab') === activeTab);
    });

    if (!sizeGuideTable) return;
    const thead = sizeGuideTable.querySelector('thead');
    const tbody = sizeGuideTable.querySelector('tbody');

    if (thead) {
      thead.innerHTML = `<tr>${data.columns.map(col => `<th>${col}</th>`).join('')}</tr>`;
    }
    if (tbody) {
      tbody.innerHTML = data.rows.map(r => `
        <tr data-row-size="${r.size}" class="${r.size === state.calcRecommendedSize ? 'highlight-row' : ''}">
          <td><strong>${r.size}</strong></td>
          ${r.vals.map(v => `<td>${v}</td>`).join('')}
        </tr>
      `).join('');
    }
  }

  document.querySelectorAll('#size-guide-tabs .sg-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sizeGuideTab = btn.getAttribute('data-sg-tab') || 'tops';
      renderSizeGuideTable();
    });
  });

  function openSizeCalculator() {
    if (state.pdpProduct) {
      if (state.pdpProduct.category === 'pantalones') {
        state.sizeGuideTab = 'bottoms';
      } else if (state.pdpProduct.gender === 'mujer') {
        state.sizeGuideTab = 'women';
      } else {
        state.sizeGuideTab = 'tops';
      }
    }
    calculateRecommendedSize();
    renderSizeGuideTable();
    sizeCalcModal?.classList.add('active');
  }

  ['nav-btn-size-guide', 'btn-open-size-calc-top', 'hero-btn-size-calc', 'modal-btn-size-helper', 'footer-btn-size'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', openSizeCalculator);
  });

  document.getElementById('close-size-modal')?.addEventListener('click', () => {
    sizeCalcModal?.classList.remove('active');
  });

  function calculateRecommendedSize() {
    const h = state.calcHeight;
    const w = state.calcWeight;
    const fit = state.calcFit;

    // Score formula combining height and weight
    let score = (h - 150) * 0.45 + (w - 50) * 0.55;
    if (fit === 'slim') score -= 6;
    if (fit === 'oversize') score += 7;

    let rec = 'M';
    if (score < 16) rec = 'S';
    else if (score < 27) rec = 'M';
    else if (score < 39) rec = 'L';
    else rec = 'XL';

    state.calcRecommendedSize = rec;

    const fitNames = {
      slim: 'Calce Al Cuerpo / Estructurado',
      regular: 'Calce Boxy Clásico',
      oversize: 'Calce Extra Oversize Urbano'
    };

    if (calcHeightVal) calcHeightVal.textContent = `${h} cm`;
    if (calcWeightVal) calcWeightVal.textContent = `${w} kg`;
    if (calcRecBadge) calcRecBadge.textContent = rec;
    if (calcResultTitle) calcResultTitle.textContent = `Talle ${rec} — ${fitNames[fit]}`;
    if (calcResultDesc) calcResultDesc.textContent = `Para ${h} cm y ${w} kg, el talle ${rec} te asegura la caída de hombros y largo exactos.`;
    if (btnApplySizeLetter) btnApplySizeLetter.textContent = rec;

    document.querySelectorAll('#size-guide-table tbody tr').forEach(row => {
      row.classList.toggle('highlight-row', row.getAttribute('data-row-size') === rec);
    });
  }

  calcHeightInput?.addEventListener('input', (e) => {
    state.calcHeight = parseInt(e.target.value, 10);
    calculateRecommendedSize();
  });

  calcWeightInput?.addEventListener('input', (e) => {
    state.calcWeight = parseInt(e.target.value, 10);
    calculateRecommendedSize();
  });

  document.querySelectorAll('.fit-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fit-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.calcFit = btn.getAttribute('data-fit');
      calculateRecommendedSize();
    });
  });

  btnApplyRecommendedSize?.addEventListener('click', () => {
    const rec = state.calcRecommendedSize;
    sizeCalcModal?.classList.remove('active');

    // If PDP is currently open, select that recommended size
    if (state.pdpProduct) {
      if (state.pdpProduct.stock[rec] !== undefined && state.pdpProduct.stock[rec] > 0) {
        state.pdpSize = rec;
        renderPdpVariants();
      }
    } else {
      // Otherwise filter the store catalog by the user's recommended size!
      state.selectedSizeFilter = rec;
      const szSelect = document.getElementById('filter-size-select');
      if (szSelect) szSelect.value = rec;
      renderCatalog();
      document.getElementById('catalogo-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // =========================================================================
  // WISHLIST / FAVORITOS
  // =========================================================================
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  const wishlistBadge = document.getElementById('wishlist-count-badge');
  const wishlistContainer = document.getElementById('wishlist-items-container');

  function toggleWishlist(productId) {
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter(id => id !== productId);
    } else {
      state.wishlist.push(productId);
    }
    saveWishlist();
    updateWishlistUI();
    renderCatalog();
  }

  function updateWishlistUI() {
    if (wishlistBadge) {
      if (state.wishlist.length > 0) {
        wishlistBadge.style.display = 'flex';
        wishlistBadge.textContent = state.wishlist.length;
      } else {
        wishlistBadge.style.display = 'none';
      }
    }

    if (!wishlistContainer) return;
    if (state.wishlist.length === 0) {
      wishlistContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <p style="font-weight: 700; margin-bottom: 6px;">Todavía no guardaste favoritos.</p>
          <p style="font-size: 0.82rem;">Tocá el corazón ♥ en cualquier prenda del catálogo para guardarla acá.</p>
        </div>
      `;
      return;
    }

    const favProducts = state.wishlist.map(id => products.find(p => p.id === id)).filter(Boolean);
    wishlistContainer.innerHTML = favProducts.map(p => `
      <div class="bag-item-card">
        <img src="${p.img}" alt="${p.name}" class="bag-item-img">
        <div class="bag-item-info">
          <div class="bag-item-title">${p.name}</div>
          <div class="bag-item-variant">${formatMoney(p.price)} • <span style="color:#34D399;font-weight:700;">${formatMoney(getTransferPrice(p.price))} Transf.</span></div>
          <div style="display: flex; gap: 8px; margin-top: 8px;">
            <button type="button" class="btn-dark-sm fav-open-prod" data-id="${p.id}" style="padding: 5px 12px; font-size: 0.76rem;">Elegir Talle</button>
            <button type="button" class="btn-reset-link fav-remove-btn" data-id="${p.id}" style="font-size: 0.76rem;">Quitar</button>
          </div>
        </div>
      </div>
    `).join('');

    wishlistContainer.querySelectorAll('.fav-open-prod').forEach(btn => {
      btn.addEventListener('click', () => {
        const prod = products.find(p => p.id === btn.getAttribute('data-id'));
        wishlistDrawer?.classList.remove('active');
        if (prod) navigateToProduct(prod.id);
      });
    });

    wishlistContainer.querySelectorAll('.fav-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleWishlist(btn.getAttribute('data-id'));
      });
    });
  }

  document.getElementById('btn-open-wishlist')?.addEventListener('click', () => {
    updateWishlistUI();
    wishlistDrawer?.classList.add('active');
  });

  document.getElementById('close-wishlist-drawer')?.addEventListener('click', () => {
    wishlistDrawer?.classList.remove('active');
  });

  // =========================================================================
  // SHOPPING BAG, SHIPPING CALCULATOR & CHECKOUT
  // =========================================================================
  const cartDrawer = document.getElementById('cart-drawer');
  const headerCartBadge = document.getElementById('header-cart-badge');
  const floatingBagBar = document.getElementById('floating-bag-bar');
  const bagBarCount = document.getElementById('bag-bar-count');
  const bagBarTotal = document.getElementById('bag-bar-total');
  const bagBarShippingHint = document.getElementById('bag-bar-shipping-hint');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const miniCartFooter = document.getElementById('mini-cart-footer');
  const miniCartCountLabel = document.getElementById('mini-cart-count-label');
  const miniCartSubtotal = document.getElementById('mini-cart-subtotal');
  const miniCartTransferHint = document.getElementById('mini-cart-transfer-hint');
  const checkoutEmptyState = document.getElementById('checkout-empty-state');
  const checkoutMainGrid = document.getElementById('checkout-main-grid');
  const checkoutSummaryItems = document.getElementById('checkout-summary-items');
  const checkoutItemsCount = document.getElementById('checkout-items-count');
  const shippingProgressText = document.getElementById('shipping-progress-text');
  const shippingProgressFill = document.getElementById('shipping-progress-fill');
  const shippingOptionsList = document.getElementById('shipping-options-list');
  const cpInput = document.getElementById('cp-input');

  // Subtle Non-Intrusive Toast Notification
  const storeToast = document.getElementById('store-toast');
  const storeToastTitle = document.getElementById('store-toast-title');
  const storeToastSub = document.getElementById('store-toast-sub');
  const storeToastOpenCart = document.getElementById('store-toast-open-cart');
  let toastHideTimer = null;

  function hideStoreToast() {
    if (toastHideTimer) clearTimeout(toastHideTimer);
    storeToast?.classList.remove('visible');
  }

  function showStoreToast(title, subtitle = '', showCartBtn = true) {
    if (!storeToast) return;
    if (storeToastTitle) storeToastTitle.textContent = title;
    if (storeToastSub) storeToastSub.textContent = subtitle;
    if (storeToastOpenCart) storeToastOpenCart.style.display = showCartBtn ? 'inline-flex' : 'none';
    storeToast.classList.add('visible');
    if (toastHideTimer) clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => {
      storeToast.classList.remove('visible');
    }, 4500);
  }

  storeToastOpenCart?.addEventListener('click', () => {
    hideStoreToast();
    openCartDrawer();
  });
  document.getElementById('store-toast-close')?.addEventListener('click', hideStoreToast);

  function openCartDrawer() {
    hideStoreToast();
    cartDrawer?.classList.add('active');
    if (floatingBagBar) floatingBagBar.style.display = 'none';
  }

  function closeCartDrawer() {
    cartDrawer?.classList.remove('active');
    const totalCount = state.bag.reduce((s, i) => s + i.qty, 0);
    const isCheckoutOpen = checkoutSection && checkoutSection.style.display !== 'none';
    if (floatingBagBar && totalCount > 0 && !isCheckoutOpen) {
      floatingBagBar.style.display = 'flex';
    }
  }

  document.getElementById('btn-open-cart')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-drawer')?.addEventListener('click', closeCartDrawer);
  document.getElementById('btn-continue-shopping-footer')?.addEventListener('click', closeCartDrawer);
  document.getElementById('btn-go-checkout')?.addEventListener('click', () => {
    if (state.bag.length === 0) return;
    navigateToCheckout(true);
  });
  floatingBagBar?.addEventListener('click', openCartDrawer);

  function renderCheckoutSummaryItems() {
    if (!checkoutSummaryItems) return;
    const totalItems = state.bag.reduce((sum, item) => sum + item.qty, 0);
    if (checkoutItemsCount) {
      checkoutItemsCount.textContent = `${totalItems} ${totalItems === 1 ? 'prenda' : 'prendas'}`;
    }

    checkoutSummaryItems.innerHTML = state.bag.map(item => {
      const prod = products.find(p => p.id === item.productId);
      if (!prod) return '';
      const itemImg = (prod.colorImages && prod.colorImages[item.color]) || prod.img;
      return `
        <div class="checkout-mini-item">
          <div class="checkout-mini-thumb">
            <img src="${itemImg}" alt="${prod.name}">
            <span class="checkout-mini-qty">${item.qty}</span>
          </div>
          <div class="checkout-mini-info">
            <div class="checkout-mini-title">${prod.name}</div>
            <div class="checkout-mini-meta">Talle ${item.size} · ${item.color}</div>
          </div>
          <div class="checkout-mini-price">${formatMoney(prod.price * item.qty)}</div>
        </div>
      `;
    }).join('');
  }

  function updateBagUI() {
    // Clean invalid items or clamp quantities to current stock
    state.bag = state.bag.filter(item => {
      const prod = products.find(p => p.id === item.productId);
      if (!prod) return false;
      const maxStock = prod.stock[item.size] || 0;
      if (maxStock <= 0) return false;
      if (item.qty > maxStock) item.qty = maxStock;
      return true;
    });

    saveBag();

    const totalItems = state.bag.reduce((sum, item) => sum + item.qty, 0);
    const listSubtotal = state.bag.reduce((sum, item) => {
      const prod = products.find(p => p.id === item.productId);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);
    const isCheckoutOpen = checkoutSection && checkoutSection.style.display !== 'none';

    if (headerCartBadge) headerCartBadge.textContent = totalItems;
    if (miniCartCountLabel) {
      miniCartCountLabel.textContent = `${totalItems} ${totalItems === 1 ? 'prenda' : 'prendas'}`;
    }
    if (miniCartSubtotal) miniCartSubtotal.textContent = formatMoney(listSubtotal);
    if (miniCartTransferHint) {
      miniCartTransferHint.textContent = totalItems > 0
        ? `Hasta ${formatMoney(getTransferPrice(listSubtotal))} por transferencia (15% OFF) · Envío en el siguiente paso.`
        : 'El envío y los descuentos se calculan en el paso siguiente.';
    }

    // Free Shipping Progress Bar
    const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - listSubtotal);
    const progressPct = Math.min(100, Math.round((listSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

    if (shippingProgressFill) shippingProgressFill.style.width = `${progressPct}%`;
    if (shippingProgressText) {
      if (listSubtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingProgressText.innerHTML = `<strong>¡Tenés ENVÍO GRATIS a todo el país!</strong>`;
      } else {
        shippingProgressText.innerHTML = `Agregá <strong>${formatMoney(remainingForFree)}</strong> más para tener <strong>ENVÍO GRATIS</strong>`;
      }
    }

    if (totalItems > 0) {
      if (!cartDrawer?.classList.contains('active') && !isCheckoutOpen && floatingBagBar) {
        floatingBagBar.style.display = 'flex';
      } else if (isCheckoutOpen && floatingBagBar) {
        floatingBagBar.style.display = 'none';
      }
      if (bagBarCount) bagBarCount.textContent = totalItems;
      if (bagBarTotal) bagBarTotal.textContent = formatMoney(listSubtotal);
      if (bagBarShippingHint) {
        bagBarShippingHint.textContent = remainingForFree === 0
          ? '¡Envío gratis desbloqueado!'
          : `Faltan ${formatMoney(remainingForFree)} para Envío Gratis`;
      }
      if (miniCartFooter) miniCartFooter.style.display = 'flex';
      if (checkoutEmptyState) checkoutEmptyState.style.display = 'none';
      if (checkoutMainGrid) checkoutMainGrid.style.display = 'grid';
    } else {
      if (floatingBagBar) floatingBagBar.style.display = 'none';
      if (miniCartFooter) miniCartFooter.style.display = 'none';
      if (checkoutEmptyState) checkoutEmptyState.style.display = 'flex';
      if (checkoutMainGrid) checkoutMainGrid.style.display = 'none';
    }

    renderBagItems();
    renderCheckoutSummaryItems();
    renderShippingOptions(listSubtotal);
    updateCheckoutSummary(listSubtotal);
  }

  function renderBagItems() {
    if (!cartItemsContainer) return;

    if (state.bag.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <p style="font-weight: 800; font-size: 1rem; margin-bottom: 6px;">Tu bolsa de compra está vacía.</p>
          <p style="font-size: 0.84rem;">Explorá el Drop 04 y elegí tu talle ideal.</p>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = state.bag.map((item, idx) => {
      const prod = products.find(p => p.id === item.productId);
      if (!prod) return '';
      const maxStock = prod.stock[item.size] || 1;
      const itemImg = (prod.colorImages && prod.colorImages[item.color]) || prod.img;

      return `
        <div class="bag-item-card">
          <img src="${itemImg}" alt="${prod.name}" class="bag-item-img">
          <div class="bag-item-info">
            <div class="bag-item-title">${prod.name}</div>
            <div class="bag-item-variant">
              Talle: <strong>${item.size}</strong> • Color: <strong>${item.color}</strong>
              <span style="display:block; font-size:0.72rem; color:var(--text-light);">Stock máx. talle ${item.size}: ${maxStock} u.</span>
            </div>
            <div class="bag-item-bottom">
              <div class="bag-qty-box">
                <button type="button" class="bag-qty-btn" data-action="minus" data-idx="${idx}">-</button>
                <span style="font-size: 0.85rem; font-weight: 800;">${item.qty}</span>
                <button type="button" class="bag-qty-btn" data-action="plus" data-idx="${idx}">+</button>
              </div>
              <div style="text-align: right;">
                <strong style="font-size: 0.95rem;">${formatMoney(prod.price * item.qty)}</strong>
                <button type="button" class="btn-reset-link bag-remove-btn" data-idx="${idx}" style="display:block; font-size: 0.74rem;">Eliminar</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    cartItemsContainer.querySelectorAll('.bag-qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const action = btn.getAttribute('data-action');
        const bagItem = state.bag[idx];
        if (!bagItem) return;
        const prod = products.find(p => p.id === bagItem.productId);
        const maxStock = prod ? (prod.stock[bagItem.size] || 1) : 1;

        if (action === 'minus') {
          if (bagItem.qty > 1) bagItem.qty--;
          else state.bag.splice(idx, 1);
        } else if (action === 'plus') {
          if (bagItem.qty < maxStock) {
            bagItem.qty++;
          } else {
            alert(`Solo quedan ${maxStock} unidades en stock del talle ${bagItem.size}.`);
          }
        }
        updateBagUI();
      });
    });

    cartItemsContainer.querySelectorAll('.bag-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        state.bag.splice(idx, 1);
        updateBagUI();
      });
    });
  }

  function renderShippingOptions(listSubtotal) {
    if (!shippingOptionsList) return;
    const isFreeUnlocked = listSubtotal >= FREE_SHIPPING_THRESHOLD;
    const cp = (state.postalCode || '2900').trim();

    shippingOptionsList.innerHTML = SHIPPING_METHODS.map(method => {
      const finalCost = (isFreeUnlocked && method.freeEligible) ? 0 : method.baseCost;
      const isSelected = state.selectedShippingId === method.id;

      return `
        <label class="ship-option-label ${isSelected ? 'selected' : ''}">
          <div style="display: flex; align-items: center; gap: 8px;">
            <input type="radio" name="shipping_method" value="${method.id}" ${isSelected ? 'checked' : ''}>
            <div>
              <strong style="display: block;">${method.name} ${cp ? `(CP ${cp})` : ''}</strong>
              <span style="font-size: 0.73rem; color: var(--text-muted);">${method.eta}</span>
            </div>
          </div>
          <strong style="color: ${finalCost === 0 ? '#34D399' : '#F8FAFC'};">
            ${finalCost === 0 ? 'GRATIS' : formatMoney(finalCost)}
          </strong>
        </label>
      `;
    }).join('');

    shippingOptionsList.querySelectorAll('input[name="shipping_method"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        state.selectedShippingId = e.target.value;
        const addrGroup = document.getElementById('checkout-address-group');
        if (addrGroup) {
          addrGroup.style.display = state.selectedShippingId === 'retiro_showroom' ? 'none' : 'block';
        }
        updateBagUI();
      });
    });
  }

  document.getElementById('btn-calc-shipping')?.addEventListener('click', () => {
    const val = cpInput ? cpInput.value.trim() : '';
    if (!val) {
      alert('Ingresá tu Código Postal para calcular las opciones de envío.');
      return;
    }
    state.postalCode = val;
    updateBagUI();
  });

  // =========================================================================
  // RICH PAYMENT METHOD SELECTOR & CARD FORMATTER
  // =========================================================================
  const cardPaymentForm = document.getElementById('card-payment-form');
  const drawerAliasBox = document.getElementById('drawer-alias-box');
  const cardNumberInput = document.getElementById('card-number');
  const cardBrandBadge = document.getElementById('card-brand-badge');
  const cardExpiryInput = document.getElementById('card-expiry');
  const cardCvvInput = document.getElementById('card-cvv');
  const cardInstallmentsSelect = document.getElementById('card-installments');
  const checkoutBtnLabel = document.getElementById('checkout-btn-label');
  const checkoutBtnIcon = document.getElementById('checkout-btn-icon');
  const btnConfirmOrderWa = document.getElementById('btn-confirm-order-wa');

  function setupPaymentMethodSelector() {
    document.querySelectorAll('.pay-method-card').forEach(card => {
      card.addEventListener('click', () => {
        const method = card.getAttribute('data-method');
        if (!method) return;
        state.paymentMethod = method;

        document.querySelectorAll('.pay-method-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        if (cardPaymentForm) cardPaymentForm.style.display = method === 'tarjeta' ? 'block' : 'none';
        if (drawerAliasBox) drawerAliasBox.style.display = method === 'transferencia' ? 'block' : 'none';
        if (btnConfirmOrderWa) btnConfirmOrderWa.style.display = (method === 'transferencia' || method === 'efectivo') ? 'flex' : 'none';

        updateBagUI();
        if (window.lucide) lucide.createIcons();
      });
    });
  }
  setupPaymentMethodSelector();

  // Card Input Auto-formatter & Brand Detection
  cardNumberInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    // Format in blocks of 4
    e.target.value = val.replace(/(\d{4})(?=\d)/g, '$1 ').trim();

    // Detect card brand
    if (cardBrandBadge) {
      if (/^4/.test(val)) {
        cardBrandBadge.textContent = 'Visa';
        cardBrandBadge.style.color = '#38BDF8';
      } else if (/^(5[1-5]|2[2-7])/.test(val)) {
        cardBrandBadge.textContent = 'Mastercard';
        cardBrandBadge.style.color = '#F59E0B';
      } else if (/^3[47]/.test(val)) {
        cardBrandBadge.textContent = 'Amex';
        cardBrandBadge.style.color = '#10B981';
      } else if (/^(50|58|60|67)/.test(val)) {
        cardBrandBadge.textContent = 'Cabal';
        cardBrandBadge.style.color = '#A78BFA';
      } else {
        cardBrandBadge.textContent = 'Tarjeta';
        cardBrandBadge.style.color = '#94A3B8';
      }
    }
  });

  cardExpiryInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 2) {
      e.target.value = val.slice(0, 2) + '/' + val.slice(2);
    } else {
      e.target.value = val;
    }
  });

  cardCvvInput?.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  // Coupon Handler
  const couponInput = document.getElementById('coupon-input');
  const couponFeedback = document.getElementById('coupon-feedback');

  document.getElementById('btn-apply-coupon')?.addEventListener('click', () => {
    const code = couponInput ? couponInput.value.trim().toUpperCase() : '';
    if (code === 'LOOK15' || code === 'COMBO15') {
      state.appliedCoupon = { code, percent: 15 };
      if (couponFeedback) {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = '#34D399';
        couponFeedback.textContent = `¡Cupón ${code} (15% OFF Combo Lookbook) aplicado!`;
      }
    } else if (code === 'NEPTUNE10' || code === 'COSMOS10' || code === 'DROP10' || code === 'VIP10') {
      state.appliedCoupon = { code, percent: 10 };
      if (couponFeedback) {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = '#34D399';
        couponFeedback.textContent = `¡Cupón ${code} (10% OFF Club VIP) aplicado!`;
      }
    } else if (!code) {
      state.appliedCoupon = null;
      if (couponFeedback) couponFeedback.style.display = 'none';
    } else {
      if (couponFeedback) {
        couponFeedback.style.display = 'block';
        couponFeedback.style.color = '#FB7185';
        couponFeedback.textContent = 'Código no válido. Probá con NEPTUNE10 o LOOK15.';
      }
    }
    saveBag();
    updateBagUI();
  });

  function updateCheckoutSummary(listSubtotal) {
    const isTransferOrCash = state.paymentMethod === 'transferencia' || state.paymentMethod === 'efectivo';
    const transferDiscount = isTransferOrCash ? Math.round(listSubtotal * (TRANSFER_DISCOUNT_PERCENT / 100)) : 0;

    const afterTransfer = listSubtotal - transferDiscount;
    const couponDiscount = state.appliedCoupon ? Math.round(afterTransfer * (state.appliedCoupon.percent / 100)) : 0;

    const shipObj = SHIPPING_METHODS.find(m => m.id === state.selectedShippingId) || SHIPPING_METHODS[0];
    const isFreeShipping = listSubtotal >= FREE_SHIPPING_THRESHOLD && shipObj.freeEligible;
    const shippingCost = isFreeShipping ? 0 : shipObj.baseCost;

    const finalTotal = Math.max(0, listSubtotal - transferDiscount - couponDiscount + shippingCost);

    const sumSubtotal = document.getElementById('sum-subtotal');
    const sumTransferRow = document.getElementById('sum-transfer-row');
    const sumTransferDiscount = document.getElementById('sum-transfer-discount');
    const sumCouponRow = document.getElementById('sum-coupon-row');
    const sumCouponDiscount = document.getElementById('sum-coupon-discount');
    const sumShippingName = document.getElementById('sum-shipping-name');
    const sumShippingCost = document.getElementById('sum-shipping-cost');
    const sumTotal = document.getElementById('sum-total');
    const sumInstallmentNote = document.getElementById('sum-installment-note');

    if (sumSubtotal) sumSubtotal.textContent = formatMoney(listSubtotal);

    if (sumTransferRow && sumTransferDiscount) {
      sumTransferRow.style.display = transferDiscount > 0 ? 'flex' : 'none';
      sumTransferDiscount.textContent = `-${formatMoney(transferDiscount)}`;
    }

    if (sumCouponRow && sumCouponDiscount) {
      sumCouponRow.style.display = couponDiscount > 0 ? 'flex' : 'none';
      const labelSpan = sumCouponRow.querySelector('span:first-child');
      if (labelSpan && state.appliedCoupon) {
        labelSpan.textContent = `Cupón ${state.appliedCoupon.code} (${state.appliedCoupon.percent}% OFF)`;
      }
      sumCouponDiscount.textContent = `-${formatMoney(couponDiscount)}`;
    }

    if (sumShippingName) sumShippingName.textContent = shipObj.name;
    if (sumShippingCost) sumShippingCost.textContent = shippingCost === 0 ? 'GRATIS' : formatMoney(shippingCost);
    if (sumTotal) sumTotal.textContent = formatMoney(finalTotal);

    // Dynamic installments update in card form
    if (cardInstallmentsSelect) {
      const cuota3 = Math.round(finalTotal / 3);
      const cuota6 = Math.round(finalTotal / 6);
      cardInstallmentsSelect.options[0].text = `1 pago de ${formatMoney(finalTotal)} (Precio Lista)`;
      cardInstallmentsSelect.options[1].text = `3 cuotas sin interés de ${formatMoney(cuota3)}`;
      cardInstallmentsSelect.options[2].text = `6 cuotas sin interés de ${formatMoney(cuota6)} (Recomendado)`;
    }

    // Dynamic CTA button label based on active payment method
    if (checkoutBtnLabel) {
      if (state.paymentMethod === 'tarjeta') {
        checkoutBtnLabel.textContent = `Pagar con Tarjeta ${formatMoney(finalTotal)}`;
      } else if (state.paymentMethod === 'mercadopago') {
        checkoutBtnLabel.textContent = `Pagar con Mercado Pago ${formatMoney(finalTotal)}`;
      } else if (state.paymentMethod === 'transferencia') {
        checkoutBtnLabel.textContent = `Generar Orden de Transferencia ${formatMoney(finalTotal)}`;
      } else if (state.paymentMethod === 'efectivo') {
        checkoutBtnLabel.textContent = `Confirmar Pedido (Showroom) ${formatMoney(finalTotal)}`;
      }
    }

    if (sumInstallmentNote) {
      if (state.paymentMethod === 'tarjeta' || state.paymentMethod === 'mercadopago') {
        sumInstallmentNote.style.display = 'block';
        sumInstallmentNote.innerHTML = `Podés abonar en <strong>6 cuotas sin interés de ${formatMoney(finalTotal / 6)}</strong>`;
      } else {
        sumInstallmentNote.style.display = 'none';
      }
    }
  }

  // Copy Alias Functionality
  async function copyAlias(btn, textSpan) {
    const alias = 'neptune.streetwear.mp';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(alias);
      } else {
        const t = document.createElement('textarea');
        t.value = alias;
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
      }
      if (textSpan) textSpan.textContent = '¡Copiado! ✓';
      if (btn) btn.style.background = '#10B981';
      setTimeout(() => {
        if (textSpan) textSpan.textContent = 'Copiar Alias';
        if (btn) btn.style.background = '#0284C7';
      }, 2500);
    } catch (e) {
      alert(`Alias: ${alias}`);
    }
  }

  document.getElementById('btn-copy-alias-drawer')?.addEventListener('click', () => {
    copyAlias(document.getElementById('btn-copy-alias-drawer'), document.getElementById('btn-copy-alias-drawer-text'));
  });

  document.getElementById('btn-copy-alias-modal')?.addEventListener('click', () => {
    copyAlias(document.getElementById('btn-copy-alias-modal'), document.getElementById('btn-copy-alias-modal-text'));
  });

  ['checkout-name', 'checkout-phone', 'checkout-address'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', saveCustomer);
  });

  // =========================================================================
  // INTERACTIVE STORE OWNER ADMIN PANEL ("MODO DUEÑO")
  // =========================================================================
  const adminModal = document.getElementById('admin-modal');
  const adminStockTbody = document.getElementById('admin-stock-tbody');
  const adminKpiUnits = document.getElementById('admin-kpi-units');
  const adminKpiValue = document.getElementById('admin-kpi-value');
  const adminKpiLow = document.getElementById('admin-kpi-low');

  function openAdminModal() {
    renderAdminTable();
    fetchAdminOrders();
    adminModal?.classList.add('active');
    if (window.lucide) lucide.createIcons();
  }

  // Admin Navigation Tabs
  const adminTabStock = document.getElementById('admin-tab-stock');
  const adminTabOrders = document.getElementById('admin-tab-orders');
  const adminViewStock = document.getElementById('admin-view-stock');
  const adminViewOrders = document.getElementById('admin-view-orders');
  const adminOrdersCountBadge = document.getElementById('admin-orders-count-badge');
  const adminOrdersTbody = document.getElementById('admin-orders-tbody');

  adminTabStock?.addEventListener('click', () => {
    adminTabStock.classList.add('active');
    adminTabOrders?.classList.remove('active');
    if (adminViewStock) adminViewStock.style.display = 'block';
    if (adminViewOrders) adminViewOrders.style.display = 'none';
  });

  adminTabOrders?.addEventListener('click', () => {
    adminTabOrders.classList.add('active');
    adminTabStock?.classList.remove('active');
    if (adminViewStock) adminViewStock.style.display = 'none';
    if (adminViewOrders) adminViewOrders.style.display = 'block';
    fetchAdminOrders();
  });

  document.getElementById('btn-refresh-admin-orders')?.addEventListener('click', fetchAdminOrders);

  async function fetchAdminOrders() {
    if (!adminOrdersTbody) return;
    adminOrdersTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 20px; color: var(--text-muted);">Cargando órdenes del backend Node.js...</td></tr>`;
    try {
      const res = await fetch('/api/admin/orders');
      if (!res.ok) throw new Error('Error al cargar órdenes');
      const data = await res.json();
      const orders = data.orders || [];

      if (adminOrdersCountBadge) adminOrdersCountBadge.textContent = orders.length;

      if (orders.length === 0) {
        adminOrdersTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 30px; color: var(--text-muted);">Aún no hay pedidos registrados. ¡Hacé una compra de prueba en el checkout!</td></tr>`;
        return;
      }

      adminOrdersTbody.innerHTML = orders.map(o => {
        const dateStr = new Date(o.createdAt).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
        const isPaid = o.paymentStatus === 'approved' || o.status === 'PAGADO';
        return `
          <tr>
            <td>
              <strong style="color: var(--accent-neptune); font-family: monospace;">#${o.id}</strong>
            </td>
            <td style="font-size: 0.76rem; color: var(--text-muted);">${dateStr}</td>
            <td>
              <strong>${o.customer?.name || 'Cliente'}</strong>
              <span style="display:block; font-size: 0.72rem; color: var(--text-muted);">${o.customer?.phone || ''}</span>
            </td>
            <td style="font-size: 0.78rem;">${o.paymentMethod || 'Tarjeta'}</td>
            <td><strong>${formatMoney(o.pricing?.total || 0)}</strong></td>
            <td>
              <span style="font-size: 0.72rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; background: ${isPaid ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${isPaid ? '#34D399' : '#F59E0B'};">
                ${isPaid ? 'PAGADO' : 'PENDIENTE'}
              </span>
            </td>
            <td>
              <a href="/order-success.html?orderId=${o.id}&status=${o.paymentStatus}" target="_blank" class="btn-dark-sm" style="text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                <span>Ver Recibo</span>
                <i data-lucide="external-link" style="width: 12px; height: 12px;"></i>
              </a>
            </td>
          </tr>
        `;
      }).join('');
      if (window.lucide) lucide.createIcons();
    } catch (err) {
      console.warn('Error al buscar órdenes:', err);
      adminOrdersTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 20px; color: var(--accent-crimson);">No se pudo conectar con el endpoint /api/admin/orders.</td></tr>`;
    }
  }

  ['btn-open-admin', 'nav-btn-admin', 'footer-btn-admin', 'mobile-btn-admin'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'admin.html';
    });
  });

  document.getElementById('close-admin-modal')?.addEventListener('click', () => {
    adminModal?.classList.remove('active');
  });

  function renderAdminTable() {
    if (!adminStockTbody) return;

    let totalUnits = 0;
    let totalValuation = 0;
    let criticalCount = 0;

    products.forEach(p => {
      Object.values(p.stock).forEach(qty => {
        const n = parseInt(qty, 10) || 0;
        totalUnits += n;
        totalValuation += n * p.price;
        if (n <= 1) criticalCount++;
      });
    });

    if (adminKpiUnits) adminKpiUnits.textContent = `${totalUnits} u.`;
    if (adminKpiValue) adminKpiValue.textContent = formatMoney(totalValuation);
    if (adminKpiLow) adminKpiLow.textContent = `${criticalCount} talles`;

    adminStockTbody.innerHTML = products.map(p => {
      const sizeInputsHtml = Object.entries(p.stock).map(([sz, count]) => `
        <label class="admin-size-box">
          <strong>${sz}:</strong>
          <input type="number" min="0" max="99" class="admin-stock-input" data-prod-id="${p.id}" data-size="${sz}" value="${count}">
        </label>
      `).join('');

      return `
        <tr>
          <td>
            <strong>${p.name}</strong>
            <span style="display:block;font-size:0.72rem;color:var(--text-muted);">${p.sku}</span>
          </td>
          <td>
            <input type="number" min="1000" step="500" class="admin-price-input" data-prod-id="${p.id}" value="${p.price}">
          </td>
          <td>
            <div class="admin-sizes-wrap">
              ${sizeInputsHtml}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.getElementById('btn-save-admin')?.addEventListener('click', () => {
    document.querySelectorAll('.admin-price-input').forEach(inp => {
      const id = inp.getAttribute('data-prod-id');
      const prod = products.find(p => p.id === id);
      const val = parseInt(inp.value, 10);
      if (prod && !isNaN(val) && val > 0) {
        prod.price = val;
      }
    });

    document.querySelectorAll('.admin-stock-input').forEach(inp => {
      const id = inp.getAttribute('data-prod-id');
      const sz = inp.getAttribute('data-size');
      const prod = products.find(p => p.id === id);
      const val = Math.max(0, parseInt(inp.value, 10) || 0);
      if (prod && sz) {
        prod.stock[sz] = val;
      }
    });

    saveInventory();
    renderCatalog();
    updateBagUI();
    adminModal?.classList.remove('active');
  });

  document.getElementById('btn-reset-stock')?.addEventListener('click', () => {
    products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    saveInventory();
    renderAdminTable();
    renderCatalog();
    updateBagUI();
  });

  // =========================================================================
  // WHATSAPP & NODE.JS FULL-STACK CHECKOUT PROCESSOR
  // =========================================================================
  function formatArgentinePhone(phone) {
    if (!phone) return '';
    let digits = phone.replace(/[^0-9]/g, '');
    if (digits.startsWith('0')) digits = digits.slice(1);
    if (!digits.startsWith('54')) digits = '549' + digits;
    else if (digits.startsWith('54') && !digits.startsWith('549')) digits = '549' + digits.slice(2);
    return digits;
  }

  // Processing Modal Helpers
  const processingModal = document.getElementById('payment-processing-modal');
  const processingTitle = document.getElementById('processing-title');
  const processingStatusText = document.getElementById('processing-status-text');
  const processingProgressBar = document.getElementById('processing-progress-bar');

  function showProcessingModal(title, text, progress = 30) {
    if (processingTitle) processingTitle.textContent = title;
    if (processingStatusText) processingStatusText.textContent = text;
    if (processingProgressBar) processingProgressBar.style.width = `${progress}%`;
    if (processingModal) processingModal.style.display = 'flex';
  }

  function hideProcessingModal() {
    if (processingModal) processingModal.style.display = 'none';
  }

  // Main Checkout Trigger (Card / Mercado Pago / Transfer / Cash)
  document.getElementById('btn-process-checkout')?.addEventListener('click', async () => {
    if (state.bag.length === 0) {
      alert('Tu bolsa de compra está vacía.');
      return;
    }

    const nameInput = document.getElementById('checkout-name');
    const emailInput = document.getElementById('checkout-email');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const address = addressInput ? addressInput.value.trim() : '';

    if (!name) {
      alert('Por favor ingresá tu Nombre y Apellido.');
      nameInput?.focus();
      return;
    }
    if (!email || !email.includes('@')) {
      alert('Por favor ingresá un Correo Electrónico válido para enviarte el comprobante.');
      emailInput?.focus();
      return;
    }
    if (!phone) {
      alert('Por favor ingresá tu número de WhatsApp.');
      phoneInput?.focus();
      return;
    }
    if (state.selectedShippingId !== 'retiro_showroom' && !address) {
      alert('Por favor ingresá tu Dirección de entrega.');
      addressInput?.focus();
      return;
    }

    saveCustomer();

    // Calculate Final Totals
    const listSubtotal = state.bag.reduce((sum, item) => {
      const prod = products.find(p => p.id === item.productId);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);

    const isTransferOrCash = state.paymentMethod === 'transferencia' || state.paymentMethod === 'efectivo';
    const transferDiscount = isTransferOrCash ? Math.round(listSubtotal * (TRANSFER_DISCOUNT_PERCENT / 100)) : 0;
    const afterTransfer = listSubtotal - transferDiscount;
    const couponDiscount = state.appliedCoupon ? Math.round(afterTransfer * (state.appliedCoupon.percent / 100)) : 0;

    const shipObj = SHIPPING_METHODS.find(m => m.id === state.selectedShippingId) || SHIPPING_METHODS[0];
    const isFreeShipping = listSubtotal >= FREE_SHIPPING_THRESHOLD && shipObj.freeEligible;
    const shippingCost = isFreeShipping ? 0 : shipObj.baseCost;
    const finalTotal = Math.max(0, listSubtotal - transferDiscount - couponDiscount + shippingCost);

    const itemsPayload = state.bag.map(item => {
      const prod = products.find(p => p.id === item.productId);
      return {
        id: prod ? prod.id : item.productId,
        name: prod ? prod.name : 'Prenda Neptune',
        price: prod ? prod.price : 0,
        quantity: item.qty,
        size: item.size,
        color: item.color,
        img: (prod && prod.colorImages && prod.colorImages[item.color]) || (prod ? prod.img : '')
      };
    });

    const customerPayload = {
      name,
      email,
      phone,
      address,
      postalCode: state.postalCode
    };

    const shippingPayload = {
      method: shipObj.name,
      cost: shippingCost
    };

    const pricingPayload = {
      subtotal: listSubtotal,
      discount: transferDiscount + couponDiscount,
      total: finalTotal
    };

    // =======================================================================
    // 1. CREDIT/DEBIT CARD ONLINE GATEWAY FLOW
    // =======================================================================
    if (state.paymentMethod === 'tarjeta') {
      const cardNum = cardNumberInput ? cardNumberInput.value.replace(/\s+/g, '') : '';
      const cardHolder = document.getElementById('card-holder')?.value.trim();
      const cardExp = cardExpiryInput ? cardExpiryInput.value.trim() : '';
      const cardCvv = cardCvvInput ? cardCvvInput.value.trim() : '';
      const cardDni = document.getElementById('card-dni')?.value.trim();
      const cardInst = cardInstallmentsSelect ? cardInstallmentsSelect.value : '6';

      if (!cardNum || cardNum.length < 15) {
        alert('Ingresá un número de tarjeta válido (15 o 16 dígitos).');
        cardNumberInput?.focus();
        return;
      }
      if (!cardHolder) {
        alert('Ingresá el nombre del titular tal como figura en el plástico.');
        document.getElementById('card-holder')?.focus();
        return;
      }
      if (!cardExp || !cardExp.includes('/') || cardExp.length < 5) {
        alert('Ingresá la fecha de vencimiento en formato MM/AA.');
        cardExpiryInput?.focus();
        return;
      }
      if (!cardCvv || cardCvv.length < 3) {
        alert('Ingresá el código de seguridad (CVV) de 3 o 4 dígitos.');
        cardCvvInput?.focus();
        return;
      }
      if (!cardDni || cardDni.length < 7) {
        alert('Ingresá el DNI del titular para facturación.');
        document.getElementById('card-dni')?.focus();
        return;
      }

      showProcessingModal('Verificando Tarjeta...', 'Validando formato de tarjeta y token de seguridad...', 35);

      setTimeout(() => {
        showProcessingModal('Procesando Pago Bancario...', 'Conectando con la pasarela bancaria en Node.js...', 75);
      }, 500);

      let orderCreated = null;
      let receiptUrl = null;

      try {
        const response = await fetch('/api/checkout/process-card', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            card: {
              cardNumber: cardNum,
              cardHolder,
              expiryDate: cardExp,
              cvv: cardCvv,
              dni: cardDni,
              installments: cardInst
            },
            customer: customerPayload,
            shipping: shippingPayload,
            items: itemsPayload,
            pricing: pricingPayload
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            orderCreated = data.order;
            receiptUrl = data.receiptUrl;
          }
        }
      } catch (err) {
        console.warn('Backend API no disponible (modo hosting estático / Netlify), ejecutando simulación local:', err);
      }

      // Fallback: If backend is not available (e.g. Netlify Drop static hosting), simulate seamlessly
      if (!orderCreated) {
        const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        orderCreated = {
          id: `NEP-${dateStr}-${randomNum}`,
          createdAt: new Date().toISOString(),
          status: 'PAGADO',
          paymentMethod: `Tarjeta (terminada en ${cardNum.slice(-4)})`,
          paymentStatus: 'approved',
          paymentId: `PAY-MP-${Date.now()}`,
          authorizationCode: `AUT-${Math.floor(100000 + Math.random() * 900000)}`,
          customer: customerPayload,
          shipping: shippingPayload,
          items: itemsPayload,
          pricing: {
            ...pricingPayload,
            installments: `${cardInst} cuota${Number(cardInst) > 1 ? 's' : ''}`
          }
        };
        receiptUrl = `order-success.html?orderId=${orderCreated.id}&status=approved`;
      }

      // Persist in localStorage for client-side receipt & tracker rendering
      saveOrderToLocalHistory(orderCreated);

      showProcessingModal('¡Pago Aprobado con Éxito!', 'Generando comprobante oficial y deduciendo inventario...', 100);

      // Deduct stock locally
      state.bag.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (prod && prod.stock[item.size] !== undefined) {
          prod.stock[item.size] = Math.max(0, prod.stock[item.size] - item.qty);
        }
      });
      saveInventory();

      // Clear cart
      state.bag = [];
      state.appliedCoupon = null;
      saveBag();
      updateBagUI();

      setTimeout(() => {
        hideProcessingModal();
        window.location.href = receiptUrl;
      }, 600);
      return;
    }

    // =======================================================================
    // 2. MERCADO PAGO CHECKOUT PRO FLOW
    // =======================================================================
    if (state.paymentMethod === 'mercadopago') {
      showProcessingModal('Generando Checkout Mercado Pago...', 'Creando preferencia de cobro en el backend...', 50);

      let redirectUrl = null;
      try {
        const response = await fetch('/api/checkout/preference', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer: customerPayload,
            shipping: shippingPayload,
            items: itemsPayload,
            pricing: pricingPayload
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            redirectUrl = data.initPoint || data.sandboxInitPoint;
          }
        }
      } catch (err) {
        console.warn('API Mercado Pago offline, usando fallback local:', err);
      }

      const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const fallbackOrderId = `NEP-${dateStr}-${randomNum}`;

      const mpOrder = {
        id: fallbackOrderId,
        createdAt: new Date().toISOString(),
        status: 'PAGADO',
        paymentMethod: 'Mercado Pago Checkout Oficial',
        paymentStatus: 'approved',
        paymentId: `PAY-MP-${Date.now()}`,
        authorizationCode: `AUT-${Math.floor(100000 + Math.random() * 900000)}`,
        customer: customerPayload,
        shipping: shippingPayload,
        items: itemsPayload,
        pricing: pricingPayload
      };
      saveOrderToLocalHistory(mpOrder);

      showProcessingModal('Redirigiendo a Mercado Pago...', 'Iniciando portal de pago seguro...', 100);

      // Clear cart
      state.bag = [];
      state.appliedCoupon = null;
      saveBag();
      updateBagUI();

      setTimeout(() => {
        hideProcessingModal();
        window.location.href = redirectUrl || `order-success.html?orderId=${fallbackOrderId}&status=approved&gateway=mercadopago`;
      }, 600);
      return;
    }

    // =======================================================================
    // 3. TRANSFERENCIA / EFECTIVO (MANUAL ORDER WITH 15% OFF)
    // =======================================================================
    showProcessingModal('Registrando Orden...', 'Creando orden en el sistema...', 60);

    let manualOrder = null;
    let manualReceiptUrl = null;

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: customerPayload,
          shipping: shippingPayload,
          items: itemsPayload,
          pricing: pricingPayload,
          paymentMethod: state.paymentMethod
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          manualOrder = data.order;
          manualReceiptUrl = data.receiptUrl;
        }
      }
    } catch (err) {
      console.warn('API orders offline, usando fallback local:', err);
    }

    if (!manualOrder) {
      const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      manualOrder = {
        id: `NEP-${dateStr}-${randomNum}`,
        createdAt: new Date().toISOString(),
        status: 'PENDIENTE',
        paymentMethod: state.paymentMethod === 'transferencia' ? 'Transferencia Bancaria (15% OFF)' : 'Efectivo en Showroom',
        paymentStatus: 'pending',
        customer: customerPayload,
        shipping: shippingPayload,
        items: itemsPayload,
        pricing: pricingPayload
      };
      manualReceiptUrl = `order-success.html?orderId=${manualOrder.id}&status=pending`;
    }

    saveOrderToLocalHistory(manualOrder);

    showProcessingModal('¡Orden Registrada!', 'Redirigiendo a tu comprobante de compra...', 100);

    // Clear cart
    state.bag = [];
    state.appliedCoupon = null;
    saveBag();
    updateBagUI();

    setTimeout(() => {
      hideProcessingModal();
      window.location.href = manualReceiptUrl;
    }, 500);
  });

  function saveOrderToLocalHistory(orderObj) {
    if (!orderObj || !orderObj.id) return;
    try {
      localStorage.setItem('neptune_latest_order', JSON.stringify(orderObj));
      const existing = JSON.parse(localStorage.getItem('neptune_local_orders_v1') || '[]');
      const filtered = Array.isArray(existing) ? existing.filter(o => o.id !== orderObj.id) : [];
      filtered.unshift(orderObj);
      localStorage.setItem('neptune_local_orders_v1', JSON.stringify(filtered.slice(0, 30)));
    } catch (e) { }
  }

  // Direct WhatsApp Button Alternative
  document.getElementById('btn-confirm-order-wa')?.addEventListener('click', () => {
    const name = document.getElementById('checkout-name')?.value.trim() || 'Cliente';
    const phone = document.getElementById('checkout-phone')?.value.trim() || '';
    const address = document.getElementById('checkout-address')?.value.trim() || '';
    const listSubtotal = state.bag.reduce((sum, item) => {
      const prod = products.find(p => p.id === item.productId);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);
    const transferDiscount = Math.round(listSubtotal * (TRANSFER_DISCOUNT_PERCENT / 100));
    const afterTransfer = listSubtotal - transferDiscount;
    const couponDiscount = state.appliedCoupon ? Math.round(afterTransfer * (state.appliedCoupon.percent / 100)) : 0;
    const shipObj = SHIPPING_METHODS.find(m => m.id === state.selectedShippingId) || SHIPPING_METHODS[0];
    const isFreeShipping = listSubtotal >= FREE_SHIPPING_THRESHOLD && shipObj.freeEligible;
    const shippingCost = isFreeShipping ? 0 : shipObj.baseCost;
    const finalTotal = Math.max(0, listSubtotal - transferDiscount - couponDiscount + shippingCost);

    const itemsLines = state.bag.map(item => {
      const prod = products.find(p => p.id === item.productId);
      return `• ${item.qty}x *${prod ? prod.name : 'Prenda'}* (Talle: ${item.size}, Color: ${item.color})`;
    }).join('\n');

    const methodLabel = state.paymentMethod === 'efectivo' ? 'EFECTIVO EN SHOWROOM' : 'TRANSFERENCIA BANCARIA';
    let waMsg = `*NEPTUNE™ STREETWEAR — PEDIDO (${methodLabel})*\n\n`;
    waMsg += `*Cliente:* ${name}\n*WhatsApp:* ${phone}\n`;
    waMsg += `*Entrega:* ${shipObj.name}${state.selectedShippingId !== 'retiro_showroom' && address ? ` (${address})` : ''}\n\n`;
    waMsg += `*Prendas:*\n${itemsLines}\n\n`;
    waMsg += `Subtotal: ${formatMoney(listSubtotal)}\n`;
    waMsg += `Descuento 15% OFF: -${formatMoney(transferDiscount)}\n`;
    if (couponDiscount > 0 && state.appliedCoupon) {
      waMsg += `Cupón ${state.appliedCoupon.code} (${state.appliedCoupon.percent}% OFF): -${formatMoney(couponDiscount)}\n`;
    }
    waMsg += `Envío: ${shippingCost === 0 ? 'GRATIS' : formatMoney(shippingCost)}\n`;
    waMsg += `*TOTAL A ABONAR: ${formatMoney(finalTotal)}*\n\n`;
    waMsg += `Adjunto mi comprobante para comenzar el envío. ¡Muchas gracias!`;

    const cleanPhone = formatArgentinePhone('+54 9 336 431-2691');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMsg)}`;
    window.open(waUrl, '_blank');
  });

  document.getElementById('btn-close-success-modal')?.addEventListener('click', () => {
    document.getElementById('order-success-modal')?.classList.remove('active');
  });

  // =========================================================================
  // INITIALIZE APP
  // =========================================================================
  loadInventory();
  loadWishlist();
  loadBag();
  loadCustomer();

  if (cpInput) cpInput.value = state.postalCode;
  document.querySelectorAll('.pay-method-card').forEach(c => {
    if (c.getAttribute('data-method') === state.paymentMethod) {
      c.classList.add('active');
      const r = c.querySelector('input[type="radio"]');
      if (r) r.checked = true;
    } else {
      c.classList.remove('active');
    }
  });
  if (cardPaymentForm) cardPaymentForm.style.display = state.paymentMethod === 'tarjeta' ? 'block' : 'none';
  if (drawerAliasBox) drawerAliasBox.style.display = state.paymentMethod === 'transferencia' ? 'block' : 'none';

  // Setup Gender Tabs Switcher
  document.querySelectorAll('.gender-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const g = tab.getAttribute('data-gender') || 'all';
      setGenderFilter(g);
    });
  });

  // =========================================================================
  // HEADER DROPDOWN MEGA-MENUS & MOBILE NAVIGATION
  // =========================================================================
  const dropdownItems = document.querySelectorAll('.nav-item-dropdown');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  function closeAllDropdowns() {
    dropdownItems.forEach(item => {
      item.classList.remove('is-open');
      const btn = item.querySelector('.nav-dropdown-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function closeMobileNavDrawer() {
    mobileNavDrawer?.classList.remove('active');
  }

  function applyDropdownSelection(gender, category) {
    closeAllDropdowns();
    closeMobileNavDrawer();

    // If currently on PDP or Checkout view, return to catalog view
    if ((pdpSection && pdpSection.style.display !== 'none') || (checkoutSection && checkoutSection.style.display !== 'none')) {
      navigateToCatalog(true);
    }

    setCatalogFilter(gender || 'all', category || 'all');

    const catSection = document.getElementById('catalogo-section');
    if (catSection) {
      catSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Setup desktop dropdown triggers (Click to toggle on desktop/tablets)
  dropdownItems.forEach(item => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = item.classList.contains('is-open');
      closeAllDropdowns();
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    item.addEventListener('mouseleave', () => {
      item.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close dropdowns on click outside or Escape
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      closeMobileNavDrawer();
    }
  });

  // Category links inside desktop dropdowns
  document.querySelectorAll('.dropdown-cat-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const g = link.getAttribute('data-gender') || 'all';
      const c = link.getAttribute('data-cat') || 'all';
      applyDropdownSelection(g, c);
    });
  });

  // Promo cards inside desktop dropdowns
  document.querySelectorAll('.dropdown-promo-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const g = card.getAttribute('data-gender') || 'all';
      const c = card.getAttribute('data-cat') || 'all';
      applyDropdownSelection(g, c);
    });
  });

  // Mobile Navigation Drawer Toggle & Links
  document.getElementById('btn-open-mobile-nav')?.addEventListener('click', () => {
    mobileNavDrawer?.classList.add('active');
  });

  document.getElementById('close-mobile-nav-drawer')?.addEventListener('click', closeMobileNavDrawer);

  // Mobile Accordions
  document.querySelectorAll('.mobile-acc-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const parentAcc = btn.closest('.mobile-nav-accordion');
      if (!parentAcc) return;
      const wasOpen = parentAcc.classList.contains('open');
      document.querySelectorAll('.mobile-nav-accordion').forEach(a => a.classList.remove('open'));
      if (!wasOpen) {
        parentAcc.classList.add('open');
      }
    });
  });

  // Mobile Accordion Category Links
  document.querySelectorAll('.mobile-acc-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const g = link.getAttribute('data-gender') || 'all';
      const c = link.getAttribute('data-cat') || 'all';
      applyDropdownSelection(g, c);
    });
  });

  // Mobile Direct Actions
  document.getElementById('mobile-btn-lookbook')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    if ((pdpSection && pdpSection.style.display !== 'none') || (checkoutSection && checkoutSection.style.display !== 'none')) {
      navigateToCatalog(true);
    }
    document.getElementById('lookbook-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('mobile-btn-track-order')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openOrderTracker('NEP-261104-1049');
  });

  document.getElementById('mobile-btn-auth')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openAuthModal();
  });

  document.getElementById('mobile-btn-vip')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openVipModal();
  });

  document.getElementById('mobile-btn-size-guide')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    document.getElementById('size-calculator-modal')?.classList.add('active');
  });

  document.getElementById('mobile-btn-admin')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    window.location.href = 'admin.html';
  });

  document.getElementById('mobile-btn-wishlist')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    updateWishlistUI();
    document.getElementById('wishlist-drawer')?.classList.add('active');
  });

  // =========================================================================
  // 1. SHOP THE LOOK — EDITORIAL LOOKBOOK INTERACTIVO (HOTSPOTS & 15% OFF)
  // =========================================================================
  const LOOKBOOK_OUTFITS = [
    {
      id: 'look-1',
      tag: 'LOOK 01 — MASCULINO',
      title: 'ORBITAL TACTICAL SET',
      subtitle: 'Total black urbano en sarga lavada, algodón pesado 280 gsm, cordura balística impermeable y ripstop técnico.',
      img: 'assets/lookbook_01_tactical.jpg',
      defaultSize: 'L',
      items: [
        { productId: 'nep-9', top: '10%', left: '50%', defaultColor: 'Negro Lavado' },
        { productId: 'nep-1', top: '28%', left: '58%', defaultColor: 'Negro Espacial' },
        { productId: 'nep-10', top: '37%', left: '45%', defaultColor: 'Negro Táctico' },
        { productId: 'nep-5', top: '63%', left: '58%', defaultColor: 'Negro Carbón' }
      ]
    },
    {
      id: 'look-2',
      tag: 'LOOK 02 — FEMME ARCHIVE',
      title: 'FEMME STELLAR ECLIPSE',
      subtitle: 'Silueta 90s combinando campera bomber crop de satén térmico, baby tee en rib peinado y jean wide leg celeste.',
      img: 'assets/lookbook_02_femme.jpg',
      defaultSize: 'M',
      items: [
        { productId: 'nep-w6', top: '35%', left: '63%', defaultColor: 'Negro Satén' },
        { productId: 'nep-w1', top: '29%', left: '50%', defaultColor: 'Blanco Lunar' },
        { productId: 'nep-w5', top: '62%', left: '44%', defaultColor: 'Celeste Lavado' }
      ]
    },
    {
      id: 'look-3',
      tag: 'LOOK 03 — EDICIÓN LIMITADA',
      title: 'ASTRONAUT VARSITY CLUB',
      subtitle: 'Chaqueta universitaria en paño y cuero crema sobre remera boxy 280 gsm y denim carpenter baggy 14 oz.',
      img: 'assets/lookbook_03_varsity.jpg',
      defaultSize: 'L',
      items: [
        { productId: 'nep-8', top: '29%', left: '56%', defaultColor: 'Azul / Mangas Crema' },
        { productId: 'nep-1', top: '37%', left: '47%', defaultColor: 'Negro Espacial' },
        { productId: 'nep-6', top: '63%', left: '56%', defaultColor: 'Azul Lavado Classic' }
      ]
    }
  ];

  const lookbookActiveHotspot = { 'look-1': 1, 'look-2': 0, 'look-3': 0 };
  const lookbookSelectedSizes = { 'look-1': 'L', 'look-2': 'M', 'look-3': 'L' };

  function renderLookbook() {
    const grid = document.getElementById('lookbook-grid');
    if (!grid) return;

    grid.innerHTML = LOOKBOOK_OUTFITS.map(look => {
      const resolvedItems = look.items.map((it, idx) => {
        const prod = products.find(p => p.id === it.productId) || DEFAULT_PRODUCTS.find(p => p.id === it.productId);
        return { ...it, idx, prod };
      }).filter(it => it.prod);

      const activeIdx = lookbookActiveHotspot[look.id] || 0;
      const activeEntry = resolvedItems[activeIdx] || resolvedItems[0];
      const activeProd = activeEntry.prod;
      const selectedSize = lookbookSelectedSizes[look.id] || look.defaultSize;

      const totalRegular = resolvedItems.reduce((sum, it) => sum + (it.prod.price || 0), 0);
      const totalCombo = Math.round(totalRegular * 0.85);

      return `
        <article class="lookbook-card" data-look-id="${look.id}">
          <div class="lookbook-img-stage">
            <img src="${look.img}" alt="${look.title}" loading="lazy">
            <div class="lookbook-top-overlay">
              <span class="look-number-tag">${look.tag}</span>
              <span class="look-discount-tag">COMBO -15% OFF</span>
            </div>

            ${resolvedItems.map((it, i) => `
              <button type="button" class="lookbook-hotspot ${i === activeIdx ? 'active' : ''}"
                      style="top: ${it.top}; left: ${it.left};"
                      data-look="${look.id}" data-idx="${i}"
                      title="${it.prod.name}">
                ${i + 1}
              </button>
            `).join('')}

            <div class="lookbook-floating-bubble">
              <div class="bubble-left">
                <img src="${activeProd.img}" alt="${activeProd.name}">
                <div class="bubble-text">
                  <span>PRENDA #${activeIdx + 1} SELECCIONADA</span>
                  <strong>${activeProd.name}</strong>
                  <em>${formatMoney(activeProd.price)} • ${activeEntry.defaultColor}</em>
                </div>
              </div>
              <button type="button" class="bubble-view-btn" data-open-prod="${activeProd.id}">
                Ver Ficha
              </button>
            </div>
          </div>

          <div class="lookbook-body">
            <div class="lookbook-card-head">
              <h3>${look.title}</h3>
              <p>${look.subtitle}</p>
            </div>

            <div class="lookbook-items-list">
              ${resolvedItems.map((it, i) => `
                <div class="lookbook-item-row ${i === activeIdx ? 'active' : ''}" data-look="${look.id}" data-idx="${i}">
                  <div class="look-row-left">
                    <span class="look-row-num">${i + 1}</span>
                    <span class="look-row-title">${it.prod.name}</span>
                  </div>
                  <div class="look-row-right">
                    <span class="look-row-price">${formatMoney(it.prod.price)}</span>
                    <button type="button" class="look-row-open-btn" data-open-prod="${it.prod.id}">Ver</button>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="lookbook-footer-box">
              <div class="look-size-price-row">
                <div class="look-size-pills">
                  <span>Talle:</span>
                  ${['S', 'M', 'L'].map(sz => `
                    <button type="button" class="look-size-btn ${selectedSize === sz ? 'active' : ''}"
                            data-look-size="${look.id}" data-sz="${sz}">${sz}</button>
                  `).join('')}
                </div>
                <div class="look-bundle-pricing">
                  <del>${formatMoney(totalRegular)}</del>
                  <strong>${formatMoney(totalCombo)}</strong>
                </div>
              </div>

              <button type="button" class="btn-buy-full-look" data-buy-look="${look.id}">
                <i data-lucide="shopping-bag" style="width: 16px; height: 16px;"></i>
                <span>Llevar Outfit Completo (${ resolvedItems.length } prendas • 15% OFF)</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();

    // Hotspot & Row Click Events
    grid.querySelectorAll('.lookbook-hotspot, .lookbook-item-row').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-prod]')) return;
        const lookId = el.getAttribute('data-look');
        const idx = parseInt(el.getAttribute('data-idx') || '0', 10);
        lookbookActiveHotspot[lookId] = idx;
        renderLookbook();
      });
    });

    // Open Single Product PDP
    grid.querySelectorAll('[data-open-prod]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pid = btn.getAttribute('data-open-prod');
        if (pid) navigateToProduct(pid);
      });
    });

    // Size selector for Outfit
    grid.querySelectorAll('[data-look-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lookId = btn.getAttribute('data-look-size');
        const sz = btn.getAttribute('data-sz') || 'M';
        lookbookSelectedSizes[lookId] = sz;
        renderLookbook();
      });
    });

    // Buy Full Outfit (15% OFF Combo)
    grid.querySelectorAll('[data-buy-look]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lookId = btn.getAttribute('data-buy-look');
        const look = LOOKBOOK_OUTFITS.find(l => l.id === lookId);
        if (!look) return;
        const chosenSize = lookbookSelectedSizes[lookId] || look.defaultSize;

        look.items.forEach(it => {
          const prod = products.find(p => p.id === it.productId);
          if (!prod) return;
          const targetSize = prod.stock['ÚNICO'] !== undefined ? 'ÚNICO' : (prod.stock[chosenSize] > 0 ? chosenSize : (Object.keys(prod.stock).find(k => prod.stock[k] > 0) || chosenSize));
          const targetColor = it.defaultColor || (prod.colors && prod.colors[0]) || 'Default';

          const existing = state.bag.find(b => b.productId === prod.id && b.size === targetSize && b.color === targetColor);
          if (existing) {
            existing.qty = Math.min(existing.qty + 1, prod.stock[targetSize] || 5);
          } else {
            state.bag.push({
              productId: prod.id,
              size: targetSize,
              color: targetColor,
              qty: 1
            });
          }
        });

        // Automatically activate LOOK15 (15% OFF Combo)
        state.appliedCoupon = { code: 'LOOK15', percent: 15 };
        if (couponInput) couponInput.value = 'LOOK15';
        if (couponFeedback) {
          couponFeedback.style.display = 'block';
          couponFeedback.style.color = '#34D399';
          couponFeedback.textContent = `¡Combo "${look.title}" cargado con 15% OFF (Cupón LOOK15)!`;
        }

        saveBag();
        updateBagUI();
        showStoreToast(
          `Outfit "${look.title}" agregado`,
          `Se activó 15% OFF automático con el cupón LOOK15`,
          true
        );
      });
    });
  }

  document.getElementById('nav-link-lookbook')?.addEventListener('click', (e) => {
    e.preventDefault();
    if ((pdpSection && pdpSection.style.display !== 'none') || (checkoutSection && checkoutSection.style.display !== 'none')) {
      navigateToCatalog(true);
    }
    document.getElementById('lookbook-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  // =========================================================================
  // 2. LIVE ORDER TRACKER ("RASTREADOR DE PEDIDOS EN TIEMPO REAL")
  // =========================================================================
  const FALLBACK_DEMO_ORDERS = [
    {
      id: 'NEP-261104-1049',
      createdAt: '2026-11-04T19:55:27.395Z',
      status: 'DESPACHADO',
      paymentMethod: 'Tarjeta Visa (6 cuotas sin interés)',
      paymentStatus: 'approved',
      customer: {
        name: 'Lucas Zambiazzo',
        email: 'lucas@neptune.com',
        phone: '+54 9 336 431-2691',
        address: 'Av. Savio 450, San Nicolás de los Arroyos (CP 2900)'
      },
      shipping: {
        method: 'Andreani Domicilio Express',
        trackingCode: 'AND-8849201-AR'
      },
      items: [
        { name: 'REMERA OVERSIZE "NEBULA BACK-PRINT" 300 GSM', quantity: 1, size: 'L', color: 'Azul Cobalto', price: 38500 },
        { name: 'GORRA DAD HAT "VOYAGER" 6-PANEL', quantity: 1, size: 'ÚNICO', color: 'Negro Lavado', price: 24000 }
      ],
      pricing: { total: 62500 }
    },
    {
      id: 'NEP-261109-3910',
      createdAt: '2026-11-09T16:20:00.000Z',
      status: 'EN_PREPARACION',
      paymentMethod: 'Transferencia Bancaria (15% OFF)',
      paymentStatus: 'approved',
      customer: {
        name: 'Lucas Zambiazzo',
        email: 'lucas@neptune.com',
        phone: '+54 9 336 431-2691',
        address: 'Av. Savio 450, San Nicolás de los Arroyos (CP 2900)'
      },
      shipping: {
        method: 'Correo Argentino Clásico',
        trackingCode: 'CA-440192837-AR'
      },
      items: [
        { name: 'HOODIE CANGURO "EVENT HORIZON" 450 GSM', quantity: 1, size: 'M', color: 'Negro Abisal', price: 68000 }
      ],
      pricing: { total: 57800 }
    }
  ];

  const orderTrackerModal = document.getElementById('order-tracker-modal');
  const trackerOrderInput = document.getElementById('tracker-order-input');
  const trackerResultContainer = document.getElementById('tracker-result-container');
  const trackerErrorMsg = document.getElementById('tracker-error-msg');

  async function findOrderByCode(code) {
    const cleanCode = (code || '').trim().toUpperCase().replace(/^#/, '');
    if (!cleanCode) return null;

    // 1. Try Node.js API
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(cleanCode)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.order) return data.order;
      }
    } catch (e) { /* Offline / Netlify fallback */ }

    // 2. Check localStorage saved orders
    try {
      const localOrders = JSON.parse(localStorage.getItem('neptune_local_orders_v1') || '[]');
      const foundLocal = localOrders.find(o => (o.id || '').toUpperCase() === cleanCode);
      if (foundLocal) return foundLocal;
    } catch (e) {}

    // 3. Check Demo Orders
    return FALLBACK_DEMO_ORDERS.find(o => o.id.toUpperCase() === cleanCode) || null;
  }

  function renderOrderInTracker(order) {
    if (!order) {
      if (trackerResultContainer) trackerResultContainer.style.display = 'none';
      if (trackerErrorMsg) trackerErrorMsg.style.display = 'flex';
      return;
    }

    if (trackerErrorMsg) trackerErrorMsg.style.display = 'none';
    if (trackerResultContainer) trackerResultContainer.style.display = 'block';

    const statusMap = {
      'PENDIENTE': { step: 1, headline: 'Orden recibida • Aguardando confirmación de pago' },
      'PAGADO': { step: 2, headline: 'Pago acreditado • Preparando tus prendas en depósito' },
      'EN_PREPARACION': { step: 2, headline: 'En control de calidad y empaque sellado NEPTUNE™' },
      'DESPACHADO': { step: 3, headline: '¡Tu paquete está en camino a tu domicilio!' },
      'ENTREGADO': { step: 4, headline: '¡Pedido entregado en destino con éxito!' }
    };

    const stInfo = statusMap[order.status] || statusMap['DESPACHADO'];
    const currentStep = stInfo.step;

    document.getElementById('trk-order-code').textContent = `#${order.id}`;
    document.getElementById('trk-status-headline').textContent = stInfo.headline;

    const dateFormatted = order.createdAt ? new Date(order.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Reciente';
    document.getElementById('trk-date-meta').textContent = `Orden registrada el ${dateFormatted} • Estado: ${order.status}`;

    const carrierMethod = order.shipping?.method || 'Andreani Domicilio Express';
    const rawTrackingCode = (order.shipping?.trackingCode || '').trim();
    const hasTrackingCode = Boolean(rawTrackingCode);
    document.getElementById('trk-carrier-name').textContent = carrierMethod;
    document.getElementById('trk-carrier-code').textContent = hasTrackingCode ? rawTrackingCode : 'Pendiente de despacho';
    document.getElementById('trk-dest-address').textContent = order.customer?.address || 'Dirección confirmada';

    const copyTrkBtn = document.getElementById('btn-copy-trk-code');
    if (copyTrkBtn) copyTrkBtn.style.display = hasTrackingCode ? 'inline-flex' : 'none';

    // Direct Official Carrier Portal Link (Andreani / Correo Argentino)
    const externalLink = document.getElementById('trk-carrier-external-link');
    const externalLabel = document.getElementById('trk-external-label');
    if (externalLink && externalLabel) {
      const lowerMethod = carrierMethod.toLowerCase();
      const upperCode = rawTrackingCode.toUpperCase();
      if (!hasTrackingCode || lowerMethod.includes('retiro') || lowerMethod.includes('showroom')) {
        externalLink.style.display = 'none';
      } else if (lowerMethod.includes('correo argentino') || upperCode.startsWith('CA-')) {
        externalLink.style.display = 'inline-flex';
        externalLink.href = 'https://www.correoargentino.com.ar/formularios/e-commerce';
        externalLabel.textContent = 'Seguir en Correo Argentino';
      } else {
        externalLink.style.display = 'inline-flex';
        externalLink.href = `https://www.andreani.com/#!/informacionEnvio/${encodeURIComponent(rawTrackingCode)}`;
        externalLabel.textContent = 'Seguir en Andreani';
      }
      if (window.lucide) lucide.createIcons();
    }

    // Update 4-step timeline visual states
    document.querySelectorAll('#trk-timeline-steps .trk-step').forEach(stepEl => {
      const s = parseInt(stepEl.getAttribute('data-step') || '1', 10);
      stepEl.classList.remove('completed', 'active');
      if (s < currentStep) {
        stepEl.classList.add('completed');
      } else if (s === currentStep) {
        stepEl.classList.add('active');
      }
    });

    // Items list
    const itemsListEl = document.getElementById('trk-items-list');
    if (itemsListEl) {
      itemsListEl.innerHTML = (order.items || []).map(it => `
        <div class="trk-item-row">
          <div>
            <strong style="display:block;color:#fff;">${it.quantity || 1}x ${it.name}</strong>
            <span style="font-size:0.72rem;color:var(--text-muted);">Talle: ${it.size || 'M'} • Color: ${it.color || 'Original'}</span>
          </div>
          <strong style="color:var(--accent-neptune);">${formatMoney((it.price || 0) * (it.quantity || 1))}</strong>
        </div>
      `).join('');
    }

    document.getElementById('trk-cust-name').textContent = order.customer?.name || 'Cliente NEPTUNE';
    document.getElementById('trk-cust-addr').textContent = order.customer?.address || 'Retiro en Showroom';
    document.getElementById('trk-pay-method').textContent = order.paymentMethod || 'Tarjeta / Mercado Pago';
    document.getElementById('trk-total-paid').textContent = formatMoney(order.pricing?.total || 0);
  }

  async function openOrderTracker(initialOrderId = 'NEP-261104-1049') {
    orderTrackerModal?.classList.add('active');
    if (trackerOrderInput && initialOrderId) {
      trackerOrderInput.value = initialOrderId;
      const order = await findOrderByCode(initialOrderId);
      renderOrderInTracker(order);
    }
  }

  document.getElementById('nav-btn-track-order')?.addEventListener('click', () => openOrderTracker('NEP-261104-1049'));
  document.getElementById('footer-btn-track')?.addEventListener('click', () => openOrderTracker('NEP-261104-1049'));
  document.getElementById('close-tracker-modal')?.addEventListener('click', () => orderTrackerModal?.classList.remove('active'));

  document.getElementById('btn-search-order-track')?.addEventListener('click', async () => {
    const code = trackerOrderInput?.value || '';
    const order = await findOrderByCode(code);
    renderOrderInTracker(order);
  });

  document.querySelectorAll('.tracker-demo-pill').forEach(pill => {
    pill.addEventListener('click', async () => {
      const code = pill.getAttribute('data-demo-order') || '';
      if (trackerOrderInput) trackerOrderInput.value = code;
      const order = await findOrderByCode(code);
      renderOrderInTracker(order);
    });
  });

  document.getElementById('btn-copy-trk-code')?.addEventListener('click', () => {
    const code = document.getElementById('trk-carrier-code')?.textContent || '';
    if (navigator.clipboard && code) {
      navigator.clipboard.writeText(code);
    }
  });

  // =========================================================================
  // 3. USER AUTHENTICATION, REGISTRATION & "MI CUENTA" PROFILE
  // =========================================================================
  const AUTH_USER_KEY = 'neptune_auth_user_v1';
  const userAuthModal = document.getElementById('user-auth-modal');
  const authGuestView = document.getElementById('auth-guest-view');
  const authProfileView = document.getElementById('auth-profile-view');
  const authFeedbackMsg = document.getElementById('auth-feedback-msg');

  let currentUser = null;
  try {
    const savedUser = localStorage.getItem(AUTH_USER_KEY);
    if (savedUser) currentUser = JSON.parse(savedUser);
  } catch (e) {}

  function getInitials(name) {
    return (name || 'NP').split(' ').filter(Boolean).slice(0, 2).map(n => n[0].toUpperCase()).join('');
  }

  function syncUserToCheckoutForm(user) {
    if (!user) return;
    const nameEl = document.getElementById('checkout-name');
    const emailEl = document.getElementById('checkout-email');
    const phoneEl = document.getElementById('checkout-phone');
    const addrEl = document.getElementById('checkout-address');
    if (nameEl && user.name) nameEl.value = user.name;
    if (emailEl && user.email) emailEl.value = user.email;
    if (phoneEl && user.phone) phoneEl.value = user.phone;
    if (addrEl && user.address) addrEl.value = user.address;
    if (cpInput && user.postalCode) {
      cpInput.value = user.postalCode;
      state.postalCode = user.postalCode;
    }
  }

  async function loadUserOrdersList(user) {
    const container = document.getElementById('prof-orders-list');
    if (!container || !user) return;

    let orders = [];
    try {
      const res = await fetch(`/api/orders/user/${encodeURIComponent(user.email)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.orders) orders = data.orders;
      }
    } catch (e) {}

    if (!orders.length && user.email.toLowerCase() === 'lucas@neptune.com') {
      orders = FALLBACK_DEMO_ORDERS;
    }

    if (!orders.length) {
      container.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 18px;">Aún no registrás pedidos con esta cuenta. ¡Aprovechá tu 10% OFF VIP en el catálogo!</p>`;
      return;
    }

    container.innerHTML = orders.map(ord => `
      <div class="prof-order-card">
        <div>
          <strong style="color: var(--accent-neptune); font-size: 0.88rem;">#${ord.id}</strong>
          <span style="display: block; font-size: 0.78rem; color: #fff; margin-top: 2px;">
            ${(ord.items || []).map(i => `${i.quantity || 1}x ${i.name}`).join(' + ')}
          </span>
          <span style="font-size: 0.72rem; color: var(--text-muted);">Estado: ${ord.status} • Total: ${formatMoney(ord.pricing?.total || 0)}</span>
        </div>
        <button type="button" class="btn-dark-sm" data-track-from-prof="${ord.id}">
          <i data-lucide="truck" style="width: 13px; height: 13px;"></i>
          <span>Rastrear Envío</span>
        </button>
      </div>
    `).join('');

    if (window.lucide) lucide.createIcons();

    container.querySelectorAll('[data-track-from-prof]').forEach(btn => {
      btn.addEventListener('click', () => {
        const oid = btn.getAttribute('data-track-from-prof');
        userAuthModal?.classList.remove('active');
        openOrderTracker(oid);
      });
    });
  }

  function updateAuthUI() {
    const btnAuth = document.getElementById('btn-open-auth');
    const userIcon = document.getElementById('header-user-icon');
    const userInitials = document.getElementById('header-user-initials');
    const modalTitle = document.getElementById('auth-modal-title');
    const adminUtilityBar = document.getElementById('admin-utility-bar');
    const mobileBtnAdmin = document.getElementById('mobile-btn-admin');
    const footerBtnAdmin = document.getElementById('footer-btn-admin');
    const adminAccessBox = document.getElementById('profile-admin-access-box');

    const isAdminRole = Boolean(
      currentUser && (currentUser.role === 'admin' || ['lucas@neptune.com', 'admin@neptune.com'].includes((currentUser.email || '').toLowerCase()))
    );

    if (adminUtilityBar) adminUtilityBar.style.display = isAdminRole ? 'block' : 'none';
    if (mobileBtnAdmin) mobileBtnAdmin.style.display = isAdminRole ? 'flex' : 'none';
    if (footerBtnAdmin) footerBtnAdmin.style.display = isAdminRole ? 'inline-flex' : 'none';
    if (adminAccessBox) adminAccessBox.style.display = isAdminRole ? 'flex' : 'none';

    if (currentUser) {
      btnAuth?.classList.add('logged-in');
      if (userIcon) userIcon.style.display = 'none';
      if (userInitials) {
        userInitials.style.display = 'inline';
        userInitials.textContent = getInitials(currentUser.name);
      }
      if (authGuestView) authGuestView.style.display = 'none';
      if (authProfileView) authProfileView.style.display = 'block';
      if (modalTitle) modalTitle.textContent = `Hola, ${currentUser.name.split(' ')[0]}`;

      document.getElementById('profile-avatar-initials').textContent = getInitials(currentUser.name);
      document.getElementById('profile-user-name').textContent = currentUser.name;
      document.getElementById('profile-user-email').textContent = currentUser.email;

      const editName = document.getElementById('prof-edit-name');
      const editPhone = document.getElementById('prof-edit-phone');
      const editAddr = document.getElementById('prof-edit-address');
      const editCp = document.getElementById('prof-edit-cp');
      if (editName) editName.value = currentUser.name || '';
      if (editPhone) editPhone.value = currentUser.phone || '';
      if (editAddr) editAddr.value = currentUser.address || '';
      if (editCp) editCp.value = currentUser.postalCode || '2900';

      syncUserToCheckoutForm(currentUser);
      loadUserOrdersList(currentUser);
    } else {
      btnAuth?.classList.remove('logged-in');
      if (userIcon) userIcon.style.display = '';
      if (userInitials) userInitials.style.display = 'none';
      if (authGuestView) authGuestView.style.display = 'block';
      if (authProfileView) authProfileView.style.display = 'none';
      if (modalTitle) modalTitle.textContent = 'Iniciar Sesión o Crear Cuenta';
    }
  }

  function setLoggedInUser(user) {
    currentUser = user;
    const isAdminRole = user && (user.role === 'admin' || ['lucas@neptune.com', 'admin@neptune.com'].includes((user.email || '').toLowerCase()));
    if (user && isAdminRole) {
      user.role = 'admin';
    }
    try {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      if (isAdminRole) {
        localStorage.setItem('neptune_admin_session_v1', JSON.stringify(user));
      } else {
        localStorage.removeItem('neptune_admin_session_v1');
      }
    } catch (e) {}
    updateAuthUI();
  }

  function openAuthModal() {
    updateAuthUI();
    userAuthModal?.classList.add('active');
  }

  document.getElementById('btn-open-auth')?.addEventListener('click', openAuthModal);
  document.getElementById('footer-btn-auth')?.addEventListener('click', openAuthModal);
  document.getElementById('close-auth-modal')?.addEventListener('click', () => userAuthModal?.classList.remove('active'));

  // Auth Tabs Switcher (Login vs Register)
  const tabBtnLogin = document.getElementById('tab-btn-login');
  const tabBtnRegister = document.getElementById('tab-btn-register');
  const formLogin = document.getElementById('form-user-login');
  const formRegister = document.getElementById('form-user-register');

  tabBtnLogin?.addEventListener('click', () => {
    tabBtnLogin.classList.add('active');
    tabBtnRegister?.classList.remove('active');
    if (formLogin) formLogin.style.display = 'block';
    if (formRegister) formRegister.style.display = 'none';
    if (authFeedbackMsg) authFeedbackMsg.style.display = 'none';
  });

  tabBtnRegister?.addEventListener('click', () => {
    tabBtnRegister.classList.add('active');
    tabBtnLogin?.classList.remove('active');
    if (formRegister) formRegister.style.display = 'block';
    if (formLogin) formLogin.style.display = 'none';
    if (authFeedbackMsg) authFeedbackMsg.style.display = 'none';
  });

  // 1-Click Demo Login ("Entrar como Dueño / Admin")
  document.getElementById('btn-instant-demo-login')?.addEventListener('click', () => {
    setLoggedInUser({
      id: 'usr-1001',
      name: 'Lucas Zambiazzo',
      email: 'lucas@neptune.com',
      phone: '+54 9 336 431-2691',
      address: 'Av. Savio 450, San Nicolás de los Arroyos',
      postalCode: '2900',
      role: 'admin',
      vipMember: true,
      vipCoupon: 'NEPTUNE10'
    });
  });

  // 1-Click Demo Login ("Entrar como Cliente")
  document.getElementById('btn-instant-customer-login')?.addEventListener('click', () => {
    setLoggedInUser({
      id: 'usr-1002',
      name: 'Mateo Fernández',
      email: 'cliente@gmail.com',
      phone: '+54 9 11 5492 8810',
      address: 'Av. Santa Fe 3200, Palermo, CABA',
      postalCode: '1425',
      role: 'customer',
      vipMember: true,
      vipCoupon: 'NEPTUNE10'
    });
  });

  // Login Form Submit
  formLogin?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value.trim() || '';
    const password = document.getElementById('login-password')?.value || '';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLoggedInUser(data.user);
        return;
      }
    } catch (err) {}

    // Fallback client-side auth for Netlify or demo
    if (email.toLowerCase() === 'lucas@neptune.com') {
      setLoggedInUser({
        id: 'usr-1001',
        name: 'Lucas Zambiazzo',
        email: 'lucas@neptune.com',
        phone: '+54 9 336 431-2691',
        address: 'Av. Savio 450, San Nicolás',
        postalCode: '2900',
        vipMember: true
      });
    } else {
      setLoggedInUser({
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: email.split('@')[0],
        email,
        phone: '',
        address: '',
        postalCode: '2900',
        vipMember: true
      });
    }
  });

  // Register Form Submit
  formRegister?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById('reg-name')?.value.trim() || 'Usuario Neptune',
      phone: document.getElementById('reg-phone')?.value.trim() || '',
      email: document.getElementById('reg-email')?.value.trim() || '',
      password: document.getElementById('reg-password')?.value || '',
      address: document.getElementById('reg-address')?.value.trim() || '',
      postalCode: document.getElementById('reg-cp')?.value.trim() || '2900'
    };

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        state.appliedCoupon = { code: 'NEPTUNE10', percent: 10 };
        saveBag();
        updateBagUI();
        setLoggedInUser(data.user);
        return;
      }
    } catch (err) {}

    // Fallback registration for Netlify
    state.appliedCoupon = { code: 'NEPTUNE10', percent: 10 };
    saveBag();
    updateBagUI();
    setLoggedInUser({
      id: `usr-${Date.now().toString().slice(-4)}`,
      ...payload,
      vipMember: true,
      vipCoupon: 'NEPTUNE10'
    });
  });

  // Profile Sub-tabs
  const profTabOrders = document.getElementById('prof-tab-orders');
  const profTabAddr = document.getElementById('prof-tab-address');
  const profTabVip = document.getElementById('prof-tab-vip');
  const profViewOrders = document.getElementById('prof-view-orders');
  const profViewAddr = document.getElementById('prof-view-address');
  const profViewVip = document.getElementById('prof-view-vip');

  function switchProfTab(activeBtn, activeView) {
    [profTabOrders, profTabAddr, profTabVip].forEach(b => b?.classList.remove('active'));
    [profViewOrders, profViewAddr, profViewVip].forEach(v => { if (v) v.style.display = 'none'; });
    activeBtn?.classList.add('active');
    if (activeView) activeView.style.display = 'block';
  }

  profTabOrders?.addEventListener('click', () => switchProfTab(profTabOrders, profViewOrders));
  profTabAddr?.addEventListener('click', () => switchProfTab(profTabAddr, profViewAddr));
  profTabVip?.addEventListener('click', () => switchProfTab(profTabVip, profViewVip));

  // Update Profile Form
  document.getElementById('form-update-profile')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    currentUser.name = document.getElementById('prof-edit-name')?.value.trim() || currentUser.name;
    currentUser.phone = document.getElementById('prof-edit-phone')?.value.trim() || '';
    currentUser.address = document.getElementById('prof-edit-address')?.value.trim() || '';
    currentUser.postalCode = document.getElementById('prof-edit-cp')?.value.trim() || '2900';

    try {
      await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentUser)
      });
    } catch (err) {}

    setLoggedInUser(currentUser);
    const fb = document.getElementById('prof-save-feedback');
    if (fb) {
      fb.style.display = 'block';
      setTimeout(() => { fb.style.display = 'none'; }, 3000);
    }
  });

  // Apply VIP 10% OFF from Profile
  document.getElementById('btn-apply-vip-from-profile')?.addEventListener('click', () => {
    state.appliedCoupon = { code: 'NEPTUNE10', percent: 10 };
    if (couponInput) couponInput.value = 'NEPTUNE10';
    saveBag();
    updateBagUI();
    userAuthModal?.classList.remove('active');
    showStoreToast('Cupón NEPTUNE10 activado', '10% OFF listo para aplicar en tu compra.', state.bag.length > 0);
  });

  // Logout
  document.getElementById('btn-logout-user')?.addEventListener('click', () => {
    currentUser = null;
    try {
      localStorage.removeItem(AUTH_USER_KEY);
      localStorage.removeItem('neptune_admin_session_v1');
    } catch (e) {}
    updateAuthUI();
  });

  // =========================================================================
  // 4. CLUB NEPTUNE VIP WELCOME POP-UP (10% OFF COUPON CAPTURE)
  // =========================================================================
  const vipClubModal = document.getElementById('vip-club-modal');
  const formVipSubscribe = document.getElementById('form-vip-subscribe');
  const vipUnlockedBox = document.getElementById('vip-unlocked-box');

  function openVipModal() {
    vipClubModal?.classList.add('active');
  }

  document.getElementById('btn-open-vip-modal')?.addEventListener('click', openVipModal);
  document.getElementById('close-vip-modal')?.addEventListener('click', () => {
    vipClubModal?.classList.remove('active');
    try { sessionStorage.setItem('neptune_vip_seen', '1'); } catch (e) {}
  });

  formVipSubscribe?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('vip-email-input')?.value.trim() || '';
    try {
      await fetch('/api/vip/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
    } catch (err) {}

    if (formVipSubscribe) formVipSubscribe.style.display = 'none';
    if (vipUnlockedBox) vipUnlockedBox.style.display = 'block';
    state.appliedCoupon = { code: 'NEPTUNE10', percent: 10 };
    if (couponInput) couponInput.value = 'NEPTUNE10';
    saveBag();
    updateBagUI();
  });

  document.getElementById('btn-apply-vip-modal-code')?.addEventListener('click', () => {
    state.appliedCoupon = { code: 'NEPTUNE10', percent: 10 };
    if (couponInput) couponInput.value = 'NEPTUNE10';
    saveBag();
    updateBagUI();
    vipClubModal?.classList.remove('active');
    showStoreToast('Cupón NEPTUNE10 activado', '10% OFF listo para aplicar en tu compra.', state.bag.length > 0);
  });

  // =========================================================================
  // 5. LEGAL POLICIES MODAL & BOTÓN DE ARREPENTIMIENTO (LEY 24.240)
  // =========================================================================
  const legalPoliciesModal = document.getElementById('legal-policies-modal');
  const regretModal = document.getElementById('regret-modal');

  function openLegalModal(tabName = 'cambios') {
    legalPoliciesModal?.classList.add('active');
    document.querySelectorAll('#legal-tabs-nav .auth-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-legal-tab') === tabName);
    });
    ['cambios', 'envios', 'terminos'].forEach(t => {
      const view = document.getElementById(`legal-view-${t}`);
      if (view) view.style.display = t === tabName ? 'block' : 'none';
    });
  }

  document.getElementById('footer-btn-changes')?.addEventListener('click', () => openLegalModal('cambios'));
  document.getElementById('footer-btn-terms')?.addEventListener('click', () => openLegalModal('terminos'));
  document.getElementById('close-legal-modal')?.addEventListener('click', () => legalPoliciesModal?.classList.remove('active'));

  document.querySelectorAll('#legal-tabs-nav .auth-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openLegalModal(btn.getAttribute('data-legal-tab') || 'cambios');
    });
  });

  // Botón de Arrepentimiento (Resolución 424/2020)
  document.getElementById('footer-btn-regret')?.addEventListener('click', () => {
    const form = document.getElementById('form-regret-request');
    const box = document.getElementById('regret-success-box');
    if (form) form.style.display = 'grid';
    if (box) box.style.display = 'none';
    regretModal?.classList.add('active');
  });

  document.getElementById('close-regret-modal')?.addEventListener('click', () => regretModal?.classList.remove('active'));

  document.getElementById('form-regret-request')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const orderId = (document.getElementById('regret-order-id')?.value || '').trim().toUpperCase().replace(/^#/, '');
    const name = (document.getElementById('regret-name')?.value || '').trim();
    const contact = (document.getElementById('regret-contact')?.value || '').trim();
    const reason = document.getElementById('regret-reason')?.value || 'Arrepentimiento de compra';

    const revCode = `REV-${Math.floor(1000 + Math.random() * 9000)}`;
    const codeDisplay = document.getElementById('regret-code-display');
    if (codeDisplay) codeDisplay.textContent = `TRÁMITE #${revCode} (ORDEN #${orderId})`;

    // If order exists on backend and user requested full cancellation, mark order status
    if (orderId && reason.includes('Reembolso')) {
      try {
        await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'CANCELADO' })
        });
      } catch (err) {}
    }

    const waText = `🪐 *SOLICITUD BOTÓN DE ARREPENTIMIENTO (LEY 24.240)*\n• Trámite: *#${revCode}*\n• Orden: *#${orderId}*\n• Cliente: ${name} (${contact})\n• Motivo: ${reason}`;
    const waLink = document.getElementById('regret-wa-link');
    if (waLink) {
      waLink.href = `https://wa.me/5493364312691?text=${encodeURIComponent(waText)}`;
    }

    const form = document.getElementById('form-regret-request');
    const box = document.getElementById('regret-success-box');
    if (form) form.style.display = 'none';
    if (box) box.style.display = 'block';
    if (window.lucide) lucide.createIcons();
  });

  // Listen for live changes made from admin.html in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === INVENTORY_STORAGE_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        if (Array.isArray(updated) && updated.length > 0) {
          products = updated;
          updateGenderCounters();
          renderCatalog();
          renderLookbook();
        }
      } catch (err) {}
    }
  });

  updateGenderCounters();
  renderCategoryPills();
  renderCatalog();
  renderLookbook();
  updateAuthUI();
  updateWishlistUI();
  updateBagUI();
  handleHashRoute();

});
