/* =========================================================
   Store data: categories, products, blog posts.
   To add a product, copy any object and change the fields.
   ========================================================= */

/* Lifestyle photos: free Unsplash stock, only shots with no branded packaging. */
const PHOTO = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const SPA = "1512290923902-8a9f81dc236c";      // facial massage
const CITRUS = "1505944270255-72b8c68c6a70";   // face among orange slices
const RITUAL = "1590439471364-192aa70c0b53";   // towel, brush, soap

/* Product packshots are drawn, not photographed: stock product photos show other brands' labels. */
const DARK = "#33402f";
const LABEL = (x, y, w, h, text) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fbf7f1"/>
  <text x="200" y="${y + h / 2 - 2}" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="3" fill="${DARK}">LUMEA</text>
  <text x="200" y="${y + h / 2 + 16}" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="1" fill="#6b6f66">${text.toUpperCase()}</text>`;
const SHAPES = {
  dropper: (c, t) => `<rect x="183" y="128" width="34" height="78" rx="17" fill="${DARK}"/><rect x="172" y="200" width="56" height="34" rx="4" fill="${DARK}"/>
    <rect x="140" y="230" width="120" height="200" rx="18" fill="${c}"/>${LABEL(150, 290, 100, 90, t)}`,
  pump: (c, t) => `<rect x="170" y="136" width="70" height="16" rx="6" fill="${DARK}"/><rect x="232" y="140" width="36" height="8" rx="3" fill="${DARK}"/>
    <rect x="193" y="150" width="14" height="40" fill="${DARK}"/><rect x="172" y="186" width="56" height="28" rx="4" fill="${DARK}"/>
    <rect x="135" y="210" width="130" height="220" rx="22" fill="${c}"/>${LABEL(148, 280, 104, 96, t)}`,
  tube: (c, t) => `<rect x="148" y="118" width="104" height="16" rx="2" fill="${c}" opacity=".75"/><path d="M150 134 H250 L236 384 H164 Z" fill="${c}"/>
    <rect x="166" y="382" width="68" height="48" rx="6" fill="${DARK}"/>${LABEL(160, 200, 80, 100, t)}`,
  jar: (c, t) => `<rect x="104" y="282" width="192" height="48" rx="12" fill="${DARK}"/>
    <rect x="110" y="322" width="180" height="108" rx="20" fill="${c}"/>${LABEL(132, 340, 136, 70, t)}`,
  box: (c, t) => `<rect x="100" y="222" width="200" height="208" rx="6" fill="${c}"/><rect x="190" y="222" width="20" height="208" fill="${DARK}" opacity=".85"/>
    <ellipse cx="180" cy="214" rx="24" ry="12" fill="${DARK}"/><ellipse cx="220" cy="214" rx="24" ry="12" fill="${DARK}"/>${LABEL(126, 288, 148, 80, t)}`,
};
const PACK = (shape, color, text) => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#f3ece2"/>
  <circle cx="200" cy="270" r="150" fill="${color}" opacity=".22"/><ellipse cx="200" cy="434" rx="110" ry="10" fill="#000" opacity=".08"/>
  ${SHAPES[shape](color, text)}</svg>`);

const IMG = (id, w = 800) => (id.startsWith("data:") ? id : PHOTO(id, w));

const CATEGORIES = [
  { id: "cleansers",    name: "Cleansers",     hint: "Soft and gentle",     img: PACK("pump", "#a9bba0", "Cleanser") },
  { id: "toners",       name: "Toners",        hint: "Balance and freshness", img: PACK("pump", "#9fbcc4", "Toner") },
  { id: "serums",       name: "Serums",        hint: "Targeted care",       img: PACK("dropper", "#c9803f", "Serum") },
  { id: "moisturizers", name: "Moisturizers",  hint: "Deep hydration",      img: PACK("jar", "#e2cfb4", "Day cream") },
  { id: "sun",          name: "Sun care",      hint: "Every single day",    img: PACK("tube", "#e7c36d", "SPF 50") },
  { id: "masks",        name: "Masks",         hint: "Detox and glow",      img: PACK("jar", "#6f7468", "Clay mask") },
  { id: "sets",         name: "Sets",          hint: "Ready-made rituals",  img: PACK("box", "#d9a7a0", "Gift set") },
];

const PRODUCTS = [
  {
    id: 1, cat: "cleansers", name: "Gentle Foaming Gel", volume: "150 ml",
    price: 18, oldPrice: null, rating: 4.8, reviews: 320, tag: "Bestseller",
    short: "Cleans without drying your skin.",
    desc: "A mild daily face wash with plant-based surfactants. It lifts dirt and leftover makeup and leaves the skin's natural barrier intact.",
    ingredients: ["Aloe vera", "Chamomile", "Panthenol", "Glycerin"],
    usage: "Massage a small amount onto damp skin for 30–60 seconds, then rinse with warm water. Morning and evening.",
    skin: ["All skin types", "Sensitive"],
    imgs: [PACK("pump", "#a9bba0", "Foaming gel"), RITUAL],
  },
  {
    id: 2, cat: "cleansers", name: "Cloud Micellar Water", volume: "250 ml",
    price: 12, oldPrice: 15, rating: 4.7, reviews: 214, tag: "-20%",
    short: "Takes off makeup in one swipe.",
    desc: "A clear micellar water with no alcohol and no fragrance. It dissolves makeup, waterproof mascara included, and leaves skin fresh, not tight.",
    ingredients: ["Micelles", "Cucumber water", "Allantoin"],
    usage: "Soak a cotton pad and wipe your face without rubbing. No need to rinse.",
    skin: ["All skin types"],
    imgs: [PACK("pump", "#cfe0e4", "Micellar"), RITUAL],
  },
  {
    id: 3, cat: "serums", name: "Vitamin C 15% Serum", volume: "30 ml",
    price: 29, oldPrice: null, rating: 4.9, reviews: 410, tag: "Bestseller",
    short: "Evens tone and brings back glow.",
    desc: "A stable vitamin C paired with ferulic acid and vitamin E. It fades dark spots and gives skin an even, healthy glow in 2–3 weeks.",
    ingredients: ["Vitamin C 15%", "Ferulic acid", "Vitamin E", "Orange water"],
    usage: "3–4 drops in the morning on clean skin, before moisturizer. Always follow with SPF.",
    skin: ["Dull skin", "Dark spots"],
    imgs: [PACK("dropper", "#c9803f", "Vitamin C"), CITRUS],
  },
  {
    id: 4, cat: "serums", name: "Niacinamide 10% Serum", volume: "30 ml",
    price: 24, oldPrice: null, rating: 4.8, reviews: 275, tag: null,
    short: "Refines pores and mattifies.",
    desc: "High-strength niacinamide with zinc keeps oil in check, makes pores look smaller and calms breakouts.",
    ingredients: ["Niacinamide 10%", "Zinc PCA", "Green tea extract"],
    usage: "2–3 drops morning and/or evening on clean skin.",
    skin: ["Oily skin", "Combination"],
    imgs: [PACK("dropper", "#a9bba0", "Niacinamide"), SPA],
  },
  {
    id: 5, cat: "serums", name: "Aqua Hyaluronic Serum", volume: "30 ml",
    price: 26, oldPrice: 32, rating: 4.9, reviews: 188, tag: "-19%",
    short: "Three types of hyaluronic acid.",
    desc: "Hyaluronic acid in three molecule sizes hydrates every layer of the skin, smooths fine lines and adds bounce.",
    ingredients: ["Hyaluronic acid", "Beta-glucan", "Panthenol"],
    usage: "Apply to slightly damp skin morning and evening, then moisturizer.",
    skin: ["Dry skin", "Dehydrated"],
    imgs: [PACK("dropper", "#9fbcc4", "Hyaluronic"), SPA],
  },
  {
    id: 6, cat: "moisturizers", name: "Glow Day Cream", volume: "50 ml",
    price: 32, oldPrice: null, rating: 4.9, reviews: 356, tag: "Bestseller",
    short: "Light texture, soft glow.",
    desc: "A weightless cream with ceramides and squalane. It strengthens the skin barrier, hydrates for 24 hours and makes a smooth base for makeup.",
    ingredients: ["Ceramides", "Squalane", "Shea butter", "Niacinamide"],
    usage: "Smooth over face and neck in the morning.",
    skin: ["All skin types"],
    imgs: [PACK("jar", "#e2cfb4", "Day cream"), SPA],
  },
  {
    id: 7, cat: "moisturizers", name: "Overnight Repair Cream", volume: "50 ml",
    price: 36, oldPrice: null, rating: 4.8, reviews: 142, tag: "New",
    short: "Repairs while you sleep.",
    desc: "A rich night cream with bakuchiol, a plant alternative to retinol. It refines texture and softens wrinkles without irritation.",
    ingredients: ["Bakuchiol", "Rosehip oil", "Peptides", "Ceramides"],
    usage: "In the evening, after serum, apply to face, neck and chest.",
    skin: ["Mature skin", "Dry"],
    imgs: [PACK("jar", "#b4a7c7", "Night cream"), SPA],
  },
  {
    id: 8, cat: "moisturizers", name: "Fresh Gel Cream", volume: "50 ml",
    price: 25, oldPrice: null, rating: 4.6, reviews: 97, tag: null,
    short: "Hydration without shine.",
    desc: "A cooling gel cream with cucumber and centella. It sinks in instantly and works well in hot weather and on oily skin.",
    ingredients: ["Centella asiatica", "Cucumber", "Hyaluronic acid"],
    usage: "Morning and evening on clean skin.",
    skin: ["Oily skin", "Combination"],
    imgs: [PACK("jar", "#bcd3b8", "Gel cream"), RITUAL],
  },
  {
    id: 9, cat: "sun", name: "SPF 50 Sun Fluid", volume: "50 ml",
    price: 22, oldPrice: null, rating: 4.9, reviews: 510, tag: "Bestseller",
    short: "Invisible daily protection.",
    desc: "A light broad-spectrum UVA/UVB fluid with no white cast. Sits well under makeup and doesn't clog pores.",
    ingredients: ["Modern UV filters", "Vitamin E", "Aloe vera"],
    usage: "Last step of your morning routine, 15 minutes before going out. Reapply every 2–3 hours in the sun.",
    skin: ["All skin types"],
    imgs: [PACK("tube", "#e7c36d", "SPF 50"), CITRUS],
  },
  {
    id: 10, cat: "sun", name: "City SPF 30 Cream", volume: "50 ml",
    price: 19, oldPrice: 24, rating: 4.7, reviews: 133, tag: "-21%",
    short: "Protection and hydration in one.",
    desc: "A moisturizing cream with everyday protection for city life. Guards against photoaging and blue light from screens.",
    ingredients: ["SPF 30", "Niacinamide", "Hyaluronic acid"],
    usage: "In the morning instead of your day cream.",
    skin: ["Normal", "Dry"],
    imgs: [PACK("tube", "#e9a98b", "SPF 30"), CITRUS],
  },
  {
    id: 11, cat: "masks", name: "Purifying Clay Mask", volume: "75 ml",
    price: 18, oldPrice: null, rating: 4.7, reviews: 164, tag: null,
    short: "A 10-minute pore detox.",
    desc: "White kaolin clay and charcoal draw out dirt from pores, mattify and smooth skin texture.",
    ingredients: ["Kaolin", "Bamboo charcoal", "Tea tree oil"],
    usage: "1–2 times a week for 10 minutes, then rinse with warm water.",
    skin: ["Oily skin", "Breakout-prone"],
    imgs: [PACK("jar", "#6f7468", "Clay mask"), RITUAL],
  },
  {
    id: 12, cat: "masks", name: "Beauty Sleep Mask", volume: "75 ml",
    price: 21, oldPrice: null, rating: 4.8, reviews: 121, tag: "New",
    short: "Wake up looking rested.",
    desc: "A leave-on overnight mask with peptides and lavender extract. It repairs skin and erases signs of tiredness.",
    ingredients: ["Peptides", "Lavender", "Squalane"],
    usage: "2–3 times a week as the last step of your evening routine. Don't rinse.",
    skin: ["All skin types"],
    imgs: [PACK("jar", "#b4a7c7", "Sleep mask"), SPA],
  },
  {
    id: 13, cat: "toners", name: "Centella Toner", volume: "200 ml",
    price: 17, oldPrice: null, rating: 4.8, reviews: 203, tag: null,
    short: "Calms redness.",
    desc: "An alcohol-free toner with centella asiatica and panthenol. It restores pH after cleansing and soothes irritation.",
    ingredients: ["Centella asiatica", "Panthenol", "Allantoin"],
    usage: "Pat in with your hands or a cotton pad after cleansing.",
    skin: ["Sensitive", "All skin types"],
    imgs: [PACK("pump", "#9fbcc4", "Centella"), RITUAL],
  },
  {
    id: 14, cat: "toners", name: "AHA Essence Toner", volume: "150 ml",
    price: 19, oldPrice: null, rating: 4.6, reviews: 88, tag: null,
    short: "Gentle exfoliation, smooth skin.",
    desc: "An essence with mild fruit acids. It renews skin, evens texture and helps your serums work better.",
    ingredients: ["Glycolic acid 5%", "Lactic acid", "Orange extract"],
    usage: "Evenings, 2–3 times a week after cleansing. SPF in the morning.",
    skin: ["Normal", "Combination"],
    imgs: [PACK("pump", "#e9a98b", "AHA essence"), CITRUS],
  },
  {
    id: 15, cat: "sets", name: "Morning Ritual Set", volume: "4 products",
    price: 69, oldPrice: 87, rating: 5.0, reviews: 76, tag: "-21%",
    short: "Gel, toner, vitamin C and SPF.",
    desc: "Everything for a good morning: foaming gel, centella toner, vitamin C serum and SPF 50 fluid in a gift box.",
    ingredients: ["Cleansing gel", "Toner", "Vitamin C serum", "SPF 50"],
    usage: "Use in order: cleanse → tone → serum → SPF.",
    skin: ["All skin types"],
    imgs: [PACK("box", "#d9a7a0", "Morning set"), CITRUS],
  },
  {
    id: 16, cat: "sets", name: "Travel Mini Set", volume: "5 minis",
    price: 39, oldPrice: null, rating: 4.9, reviews: 64, tag: "Gift",
    short: "Your favorites in mini size.",
    desc: "Five bestseller minis in a pouch. Great for travel or for getting to know the brand.",
    ingredients: ["Gel", "Toner", "Serum", "Cream", "Mask"],
    usage: "Lasts 2–3 weeks of daily use.",
    skin: ["All skin types"],
    imgs: [PACK("box", "#a9bba0", "Travel set"), RITUAL],
  },
];

/* Blog posts */
const POSTS = [
  {
    id: 1, title: "A 4-step skincare routine that works", date: "Nov 12, 2026", read: "5 min",
    img: RITUAL,
    text: [
      "A good routine doesn't have to be complicated. Four steps are enough: cleanse, tone, treat and protect.",
      "In the morning, wash with a gentle gel, apply toner and an antioxidant serum like vitamin C, then finish with sunscreen.",
      "In the evening, cleanse more thoroughly, especially if you wore SPF and makeup. After toner, use a repairing serum and a rich cream.",
      "The main rule is consistency. Even the most expensive products won't work if you use them once a week.",
    ],
  },
  {
    id: 2, title: "Vitamin C: what you need to know", date: "Nov 3, 2026", read: "4 min",
    img: CITRUS,
    text: [
      "Vitamin C is one of the best-studied antioxidants in skincare. It protects against free radicals, fades dark spots and supports collagen.",
      "Use it in the morning under sunscreen: the two boost each other.",
      "Keep the serum somewhere cool and dark. Vitamin C breaks down in light and air.",
    ],
  },
  {
    id: 3, title: "Why you need SPF in winter too", date: "Oct 27, 2026", read: "3 min",
    img: PACK("tube", "#e7c36d", "SPF 50"),
    text: [
      "UVA rays, the ones behind photoaging, pass through clouds and windows all year round.",
      "Snow reflects up to 80% of UV light, so protection matters most in the mountains and on long walks.",
      "Pick light fluids that don't weigh down your routine and sit well under makeup.",
    ],
  },
  {
    id: 4, title: "Niacinamide or acids: what's better for pores", date: "Oct 15, 2026", read: "6 min",
    img: PACK("dropper", "#a9bba0", "Niacinamide"),
    text: [
      "Niacinamide controls oil and strengthens the skin barrier. It suits almost everyone and rarely irritates.",
      "Acids (AHA and BHA) clear dead cells and unclog pores from the inside, but need care and daily SPF.",
      "The best option is to combine them: niacinamide in the morning, acids 2–3 evenings a week.",
    ],
  },
  {
    id: 5, title: "A spa night at home, step by step", date: "Oct 2, 2026", read: "5 min",
    img: SPA,
    text: [
      "Start with a warm shower to open your pores. Then a clay mask for 10 minutes.",
      "After rinsing, apply a hydrating serum and give yourself a light face massage.",
      "Finish with a sleep mask, put on your favorite music and go to bed early. Sleep is part of skincare too.",
    ],
  },
  {
    id: 6, title: "Clean beauty: myths and facts", date: "Sep 20, 2026", read: "7 min",
    img: PACK("jar", "#e2cfb4", "Day cream"),
    text: [
      "\"Natural\" doesn't always mean \"safe\", and \"synthetic\" doesn't automatically mean harmful.",
      "What matters more is whether a formula works and how well skin tolerates it, backed by tests.",
      "At Lumea we choose ingredients with proven effects, plant-based and lab-made, and every formula is checked by dermatologists.",
    ],
  },
];
