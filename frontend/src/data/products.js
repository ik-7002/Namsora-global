// Product catalogue for Namsora Global.
// Prices are in INR. Variant prices are maintained per selectable option.

const products = [
  {
    "id": "vh-signature-blocks",
    "name": "Van Houten Professional Signature Chocolate Blocks",
    "category": "Chocolate",
    "subcategory": "Van Houten",
    "brand": "Van Houten",
    "image": "van-houten-signature-chocolate-blocks.webp",
    "description": "Professional chocolate blocks for baking, moulding and desserts.",
    "variants": [
      { "label": "Dark Chocolate 55% · 1 kg", "regularPrice": 1669, "salePrice": 1395 },
      { "label": "White Couverture · 1 kg", "regularPrice": 1228, "salePrice": 1150 },
      { "label": "Dark Chocolate 46.5% · 1 kg", "regularPrice": 1032, "salePrice": 960 },
      { "label": "Milk Chocolate · 1 kg", "salePrice": 1100 }
    ]
  },
  {
    "id": "vh-compound-assorted",
    "name": "Van Houten Professional Compound — Dark, Milk & White",
    "category": "Chocolate",
    "subcategory": "Van Houten",
    "brand": "Van Houten",
    "image": "van-houten-compound-dark-milk-white.webp",
    "description": "Classic compound chocolate in dark, milk and white varieties.",
    "variants": [
      { "label": "Dark", "regularPrice": 210, "salePrice": 150 },
      { "label": "Milk", "regularPrice": 205, "salePrice": 165 },
      { "label": "White", "regularPrice": 246, "salePrice": 170 }
    ]
  },
  {
    "id": "vh-signature-dark-1kg",
    "name": "Van Houten Signature Dark Compound — 1 kg",
    "category": "Chocolate",
    "subcategory": "Van Houten",
    "brand": "Van Houten",
    "image": "van-houten-signature-dark-compound-1kg.webp",
    "regularPrice": 490,
    "salePrice": 390,
    "price": 390,
    "description": "Dark compound chocolate for professional baking."
  },
  {
    "id": "vh-semi-sweet-1kg",
    "name": "Van Houten Signature Dark Compound — Semi Sweet, 1 kg",
    "category": "Chocolate",
    "subcategory": "Van Houten",
    "brand": "Van Houten",
    "image": "van-houten-semi-sweet-dark-compound.webp",
    "price": 470,
    "description": "Semi-sweet dark compound for bakery and dessert applications.",
    "regularPrice": 528,
    "salePrice": 470
  },
  {
    "id": "morde-slab-500g",
    "name": "Morde Chocolate Slab — Dark, Milk & White, 500 g",
    "category": "Chocolate",
    "subcategory": "Morde",
    "brand": "Morde",
    "image": "morde-chocolate-slab.webp",
    "description": "Morde chocolate slabs in dark, milk and white varieties.",
    "variants": [
      { "label": "Dark", "regularPrice": 408, "salePrice": 350 },
      { "label": "Milk", "regularPrice": 480, "salePrice": 410 },
      { "label": "White", "regularPrice": 588, "salePrice": 500 }
    ]
  },
  {
    "id": "morde-compound-bars",
    "name": "Morde Compound Bar — Milk, Dark & White, 500 g",
    "category": "Chocolate",
    "subcategory": "Morde",
    "brand": "Morde",
    "image": "morde-compound-bar-varieties.webp",
    "description": "Compound chocolate bars for baking and confectionery.",
    "variants": [
      { "label": "Milk", "regularPrice": 218, "salePrice": 180 },
      { "label": "Dark", "regularPrice": 199, "salePrice": 165 },
      { "label": "White", "regularPrice": 232, "salePrice": 190 }
    ]
  },
  {
    "id": "morde-flavoured-compound",
    "name": "Morde Professional Flavoured Compound, 500 g",
    "category": "Chocolate",
    "subcategory": "Morde",
    "brand": "Morde",
    "image": "morde-flavoured-compound.webp",
    "price": 235,
    "description": "Flavoured compound chocolate for creative dessert recipes.",
    "variants": [
      {
        "label": "Pista",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Mango",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Strawberry",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Orange",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Pineapple",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Rose",
        "regularPrice": 258,
        "salePrice": 235
      },
      {
        "label": "Kulfi",
        "regularPrice": 258,
        "salePrice": 235
      }
    ]
  },
  {
    "id": "nutella-spread",
    "name": "Nutella Hazelnut with Cocoa Spread",
    "category": "Chocolate",
    "subcategory": "Other Chocolate",
    "brand": "Nutella",
    "image": "nutella-hazelnut-cocoa-spread.webp",
    "description": "Hazelnut and cocoa spread for desserts and bakery use.",
    "variants": [
      { "label": "350 g", "regularPrice": 399, "salePrice": 367.08 },
      { "label": "180 g", "regularPrice": 255, "salePrice": 202.05 },
      { "label": "750 g", "regularPrice": 879, "salePrice": 747.15 }
    ]
  },
  {
    "id": "malas-fruit-crush",
    "name": "Mala's Fruit Crush Syrup",
    "category": "Fruit Filling",
    "subcategory": "Fruit Crush",
    "brand": "Mala's",
    "image": "malas-fruit-crush-syrup.webp",
    "price": 75,
    "description": "Fruit crush syrup for beverages and dessert preparations.",
    "variants": [
      {
        "label": "Blackcurrant · 250 ml",
        "regularPrice": 85,
        "salePrice": 75
      },
      {
        "label": "Pineapple · 250 ml",
        "regularPrice": 100,
        "salePrice": 90
      },
      {
        "label": "Mango · 250 ml",
        "regularPrice": 93,
        "salePrice": 85
      },
      {
        "label": "Strawberry · 250 ml",
        "regularPrice": 93,
        "salePrice": 85
      },
      {
        "label": "Blueberry · 250 ml",
        "regularPrice": 117,
        "salePrice": 110
      },
      {
        "label": "Orange · 250 ml",
        "regularPrice": 85,
        "salePrice": 75
      },
      {
        "label": "Rasmalai · 250 ml",
        "regularPrice": 94,
        "salePrice": 85
      },
      {
        "label": "Butterscotch · 250 ml",
        "regularPrice": 85,
        "salePrice": 75
      },
      {
        "label": "Mango · 750 ml",
        "regularPrice": 185,
        "salePrice": 170
      },
      {
        "label": "Blackcurrant · 750 ml",
        "regularPrice": 185,
        "salePrice": 170
      },
      {
        "label": "Strawberry · 750 ml",
        "regularPrice": 185,
        "salePrice": 170
      },
      {
        "label": "Blueberry · 750 ml",
        "regularPrice": 325,
        "salePrice": 295
      },
      {
        "label": "Pineapple · 750 ml",
        "regularPrice": 225,
        "salePrice": 200
      }
    ]
  },
  {
    "id": "fruit-raspberry",
    "name": "Mala's Raspberry Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-raspberry-fruit-filling.webp",
    "price": 610,
    "description": "Raspberry fruit filling for cakes, pastries and desserts.",
    "regularPrice": 650,
    "salePrice": 610
  },
  {
    "id": "fruit-cherry",
    "name": "Mala's Cherry Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-cherry-fruit-filling.webp",
    "price": 450,
    "description": "Cherry fruit filling for cakes, pastries and desserts.",
    "regularPrice": 500,
    "salePrice": 450
  },
  {
    "id": "fruit-mango",
    "name": "Mala's Mango Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-mango-fruit-filling.webp",
    "price": 360,
    "description": "Mango fruit filling for cakes, pastries and desserts.",
    "regularPrice": 400,
    "salePrice": 360
  },
  {
    "id": "fruit-strawberry",
    "name": "Mala's Strawberry Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-strawberry-fruit-filling.webp",
    "price": 360,
    "description": "Strawberry fruit filling for cakes, pastries and desserts.",
    "regularPrice": 400,
    "salePrice": 360
  },
  {
    "id": "fruit-blueberry",
    "name": "Mala's Blueberry Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-blueberry-fruit-filling.webp",
    "price": 450,
    "description": "Blueberry fruit filling for cakes, pastries and desserts.",
    "regularPrice": 500,
    "salePrice": 450
  },
  {
    "id": "fruit-orange",
    "name": "Mala's Orange Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-orange-fruit-filling.webp",
    "price": 360,
    "description": "Orange fruit filling for cakes, pastries and desserts.",
    "regularPrice": 400,
    "salePrice": 360
  },
  {
    "id": "fruit-pineapple",
    "name": "Mala's Pineapple Fruit Filling — 1 kg",
    "category": "Fruit Filling",
    "subcategory": "Mala's Fruit Filling",
    "brand": "Mala's",
    "image": "malas-pineapple-fruit-filling.webp",
    "price": 330,
    "description": "Pineapple fruit filling for cakes, pastries and desserts.",
    "regularPrice": 370,
    "salePrice": 330
  },
  {
    "id": "fab-001",
    "name": "Paan Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/paan-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-002",
    "name": "Orange Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/orange-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-003",
    "name": "Butterscotch Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/butterscotch-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-004",
    "name": "Rose Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/rose-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-005",
    "name": "Premium Rasmalai Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-rasmalai-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-006",
    "name": "Coffee Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/coffee-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-007",
    "name": "Mix Fruit Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/mix-fruit-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-008",
    "name": "Premium Toasted Coconut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-toasted-coconut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-009",
    "name": "Caramel Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/caramel-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-010",
    "name": "Mango Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/mango-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-011",
    "name": "Strawberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/strawberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-012",
    "name": "Vintage Vanilla No. 1 Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vintage-vanilla-no-1-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-013",
    "name": "Lemon Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/lemon-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-014",
    "name": "Pineapple Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/pineapple-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-015",
    "name": "Saffron Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/saffron-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-016",
    "name": "Premium Cookies & Cream (Oreo) Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cookies-and-cream-oreo-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-017",
    "name": "Gondhoraj Lime Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/gondhoraj-lime-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-018",
    "name": "Fresh Raspberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/fresh-raspberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-019",
    "name": "Cranberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/cranberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-020",
    "name": "Vanilla No. 1 Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-no-1-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-021",
    "name": "Tender Coconut Premium Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/tender-coconut-premium-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-022",
    "name": "Black Currant Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/black-currant-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-023",
    "name": "Chocolate Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/chocolate-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-024",
    "name": "Coconut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/coconut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-025",
    "name": "Hazelnut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/hazelnut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-026",
    "name": "Red Chilli Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/red-chilli-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-027",
    "name": "Premium Tiramisu Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-tiramisu-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-028",
    "name": "Premium Filter Coffee Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-filter-coffee-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-029",
    "name": "Premium Kesar Pista Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-kesar-pista-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-030",
    "name": "Premium Pistachio Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-pistachio-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-031",
    "name": "Premium Pineapple Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-pineapple-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-032",
    "name": "Premium Madagascar Vanilla Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-madagascar-vanilla-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-033",
    "name": "Bubblegum Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/bubblegum-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-034",
    "name": "Premium Creamy Vanilla Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-creamy-vanilla-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-035",
    "name": "Vanilla Classic Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-classic-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-036",
    "name": "Karachi Biscuit Premium Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/karachi-biscuit-premium-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-037",
    "name": "Banana Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/banana-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-038",
    "name": "Cashew Nut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/cashew-nut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-039",
    "name": "Gulkand Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/gulkand-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-040",
    "name": "Garlic Butter Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/garlic-butter-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-041",
    "name": "Kachi Keri (Green Mango) Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/kachi-keri-green-mango-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-042",
    "name": "Premium Choco Hazelnut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-choco-hazelnut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-043",
    "name": "Premium Mango Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-mango-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-044",
    "name": "Premium Fruit & Nut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-fruit-and-nut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-045",
    "name": "Premium Cardamom (Kachi) Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cardamom-kachi-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-046",
    "name": "Premium White Rose Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-white-rose-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-047",
    "name": "Premium Blueberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-blueberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-048",
    "name": "Premium Orange Rind Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-orange-rind-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-049",
    "name": "Premium Alphonso Mango Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-alphonso-mango-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-050",
    "name": "Premium Mixed Spice Plum Cake Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-mixed-spice-plum-cake-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-051",
    "name": "Premium Cream Cheese Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cream-cheese-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-052",
    "name": "Natural Vanilla Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-vanilla-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-053",
    "name": "Natural Coffee Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-coffee-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-054",
    "name": "Natural Lime Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-lime-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-055",
    "name": "Natural Lemon Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-lemon-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-056",
    "name": "Natural Rosemary Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-rosemary-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-057",
    "name": "Natural Oregano Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-oregano-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-058",
    "name": "Natural Schezwan Extract",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-schezwan-extract.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-059",
    "name": "French Vanilla Super — Premium Creamy Vanilla Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/french-vanilla-super-premium-creamy-vanilla-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-060",
    "name": "Vanilla 2020 Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-2020-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-061",
    "name": "Vanilla 90 Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-90-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-062",
    "name": "Vanilla 90 Concentrated Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-90-concentrated-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-063",
    "name": "FAB Premium Speculoos (Biscuit Spread) Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/fab-premium-speculoos-biscuit-spread-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-064",
    "name": "Premium Rum & Raisin Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-rum-and-raisin-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-065",
    "name": "Premium White Rum Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-white-rum-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-066",
    "name": "Premium Almond Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-almond-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-067",
    "name": "Mint Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/mint-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-068",
    "name": "Rum Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/rum-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-069",
    "name": "Whisky Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/whisky-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-070",
    "name": "Key Lime Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/key-lime-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-071",
    "name": "Pizza Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/pizza-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-072",
    "name": "Kesar Elaichi Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/kesar-elaichi-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-073",
    "name": "Biryani Spice Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/biryani-spice-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-074",
    "name": "Premium Belgian Chocolate Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-belgian-chocolate-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-075",
    "name": "Premium Roasted Cashew Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-roasted-cashew-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-076",
    "name": "Premium Kirsch Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-kirsch-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-077",
    "name": "Premium Intense Irish Cream Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-intense-irish-cream-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-078",
    "name": "Premium Fresh Strawberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-fresh-strawberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-079",
    "name": "Premium Plum Cake Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-plum-cake-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-080",
    "name": "Premium Rich Butterscotch Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-rich-butterscotch-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-081",
    "name": "Premium Peanut Butter Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-peanut-butter-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-082",
    "name": "Premium Danish Butter Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-danish-butter-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-083",
    "name": "Premium Nutty Hazelnut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-nutty-hazelnut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-084",
    "name": "Premium Macadamia Nut Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-macadamia-nut-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-085",
    "name": "Premium Pandan Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-pandan-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-086",
    "name": "Premium Peach Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-peach-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-087",
    "name": "Premium Ispahan Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-ispahan-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-088",
    "name": "Premium Pina Colada Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-pina-colada-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-089",
    "name": "Premium Blueberry Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-blueberry-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-090",
    "name": "Premium Cardamom Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cardamom-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-091",
    "name": "Premium Chai Masala Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-chai-masala-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-092",
    "name": "Premium Passion Fruit Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-passion-fruit-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-093",
    "name": "Premium Vodka Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-vodka-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-094",
    "name": "Premium Irish Cream Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-irish-cream-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-095",
    "name": "Premium Caramelised Onion Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-caramelised-onion-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-096",
    "name": "Premium Curry Patta (Curry Leaves) Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-curry-patta-curry-leaves-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-097",
    "name": "Premium Ukadiche Modak Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-ukadiche-modak-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-098",
    "name": "Premium Kheer Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-kheer-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-099",
    "name": "Premium Green Chilli Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-green-chilli-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-100",
    "name": "Premium Cotton Candy Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cotton-candy-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-101",
    "name": "Premium Shahi Gulab Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-shahi-gulab-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-102",
    "name": "Premium Rajbhog Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-rajbhog-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-103",
    "name": "Premium Mathura Peda Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-mathura-peda-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-104",
    "name": "Premium Malai Kulfi Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-malai-kulfi-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-105",
    "name": "Premium Gulab Jamun Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-gulab-jamun-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-106",
    "name": "Premium Roasted Sweet Almond Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-roasted-sweet-almond-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-107",
    "name": "Premium Highland Malt Whisky Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-highland-malt-whisky-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-108",
    "name": "Premium Bourbon Whisky Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-bourbon-whisky-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-109",
    "name": "Premium Peppermint Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-peppermint-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-110",
    "name": "Premium Cinnamon Ceylon Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cinnamon-ceylon-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-111",
    "name": "Premium Orange Blossom Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-orange-blossom-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-112",
    "name": "Premium Lavender Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-lavender-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-113",
    "name": "Premium Ripe Banana Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-ripe-banana-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-114",
    "name": "Premium Lemon Rind Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-lemon-rind-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-115",
    "name": "Premium Thandai Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-thandai-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-116",
    "name": "Premium Red Velvet Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-red-velvet-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-117",
    "name": "Premium Indian Paan Beeda Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-indian-paan-beeda-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-118",
    "name": "Premium Parmesan Cheese Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-parmesan-cheese-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-119",
    "name": "Premium Honey Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-honey-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-120",
    "name": "Premium Kesar Badam Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-kesar-badam-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-121",
    "name": "Premium Apricot Premium Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-apricot-premium-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-122",
    "name": "Premium Basil (Indian Tulsi) Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-basil-indian-tulsi-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-123",
    "name": "Premium Jeera Biscuit Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-jeera-biscuit-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-124",
    "name": "Premium Mix Fruit Cake Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-mix-fruit-cake-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-125",
    "name": "Premium Green Apple Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-green-apple-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-126",
    "name": "Premium Kiwi Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-kiwi-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-127",
    "name": "Premium Lemongrass Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-lemongrass-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-128",
    "name": "Premium Spearmint Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-spearmint-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-129",
    "name": "Premium Cognac Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cognac-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-130",
    "name": "Sparkling White Wine Premium Water Soluble Essence",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/sparkling-white-wine-premium-water-soluble-essence.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-131",
    "name": "Premium Apple Pie Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-apple-pie-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-132",
    "name": "Premium Awain (Ajwain) Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-awain-ajwain-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-133",
    "name": "Premium Alpine Tonic Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-alpine-tonic-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-134",
    "name": "Premium Milk Masala Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-milk-masala-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-135",
    "name": "Premium Fruit Beer Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-fruit-beer-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-136",
    "name": "Premium Banana Cake Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-banana-cake-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-137",
    "name": "Premium Sharbat-e-Rooh (Shahi Sharbat) Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-sharbat-e-rooh-shahi-sharbat-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-138",
    "name": "Premium Black Currant Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-black-currant-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-139",
    "name": "Premium Divine Chocolate Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-divine-chocolate-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-140",
    "name": "Premium Fig Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-fig-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-141",
    "name": "Premium Maple Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-maple-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-142",
    "name": "Premium Strawberry Fresh Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-strawberry-fresh-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-143",
    "name": "Premium Red Grape Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-red-grape-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-144",
    "name": "Premium Tequila Water Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-tequila-water-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-145",
    "name": "Kewra Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/kewra-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-146",
    "name": "Vanilla Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/vanilla-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-147",
    "name": "Manchurian Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/manchurian-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-148",
    "name": "Hot Garlic Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/hot-garlic-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-149",
    "name": "Natural Strawberry Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-strawberry-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-150",
    "name": "Natural Pineapple Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-pineapple-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-151",
    "name": "Natural Vanilla Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/natural-vanilla-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-152",
    "name": "Premium Baked Cheesecake Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-baked-cheesecake-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  },
  {
    "id": "fab-153",
    "name": "Premium Cheddar Cheese Oil Soluble Flavour",
    "category": "FAB Flavours",
    "subcategory": "FAB Flavours",
    "brand": "FAB",
    "image": "fab-flavours/premium-cheddar-cheese-oil-soluble-flavour.webp",
    "description": "Professional flavouring for bakery, confectionery and dessert applications.",
    "status": "Enquire for Availability"
  }
];

export default products;
